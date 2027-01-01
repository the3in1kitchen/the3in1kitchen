'use strict';
// Public identity and moderated text questions. Never store credentials or
// moderator privileges locally; the database independently authorizes every write.
const communityState={scope:'',loaded:false,loading:false,busy:false,member:null,posts:[],moderator:false,queueMembers:[],queuePosts:[],answers:[],queueAnswers:[],message:'',error:''};
const communityStatusLabel={pending:'Onay bekliyor',approved:'Yayında',rejected:'Onaylanmadı'};
const communityUUID=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
const communityAliasValid=m=>m&&communityUUID(m.id)&&clubText(m.nickname,40)&&['pending','approved','rejected'].includes(m.state);
const hasContactText=value=>/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(String(value))||/(?:\+?\d[ ()-]*){10,}/.test(String(value));
const communityQuestionValid=d=>d&&clubText(d.title,100)&&d.title.trim().length>=3&&clubText(d.story,600)&&d.story.trim().length>=3&&clubIngredients(d.ingredients);
const communityAnswerValid=a=>a&&communityUUID(a.id)&&communityUUID(a.post_id)&&clubText(a.body,600)&&['pending','approved','rejected'].includes(a.state);
const communityRowValid=p=>p&&communityUUID(p.id)&&p.kind==='question'&&communityQuestionValid(p)&&['pending','approved','rejected'].includes(p.state);
function communityReset(){
 const scope=accountScope();
 if(communityState.scope!==scope)Object.assign(communityState,{scope,loaded:false,loading:false,busy:false,member:null,posts:[],moderator:false,queueMembers:[],queuePosts:[],answers:[],queueAnswers:[],message:'',error:''});
 return scope;
}
const communityCurrent=scope=>scope===accountScope()&&scope===communityState.scope&&accountActive();
const communityError=error=>error?.code==='P0001'?'Günlük gönderi sınırına ulaştın. Yarın tekrar dene.':error?.code==='23505'?'Zaten bir mutfak kimliğin var. Yenile ve tekrar dene.':error?.code==='42501'?'Bu işlemi yapma iznin yok veya hesabın henüz doğrulanmadı.':'Bağlantı kurulamadı. Verini kontrol et ve tekrar dene.';
function communityPaint(){
 const el=document.getElementById('community-panel');
 if(el)el.innerHTML=communityPanel();
}
async function communityLoad(force=false){
 const scope=communityReset();
 if(!accountActive()||!accountClient||communityState.loading||(!force&&communityState.loaded))return;
 communityState.loading=true;communityState.error='';communityPaint();
 try{
  const [mine,moderator]=await Promise.all([accountClient.rpc('club_my_member'),accountClient.rpc('club_is_moderator')]);
  if(mine.error||moderator.error)throw mine.error||moderator.error;
  if(!Array.isArray(mine.data)||mine.data.length>1||(mine.data[0]&&!communityAliasValid(mine.data[0]))||typeof moderator.data!=='boolean')throw Error('bad response');
  const alias=mine.data[0]||null,isMod=moderator.data;
  let posts=[],queueMembers=[],queuePosts=[],answers=[],queueAnswers=[];
  if(alias){
   const r=await accountClient.from('club_posts').select('id,kind,title,story,ingredients,state,created_at').eq('member_id',alias.id).eq('kind','question').order('created_at',{ascending:false}).limit(30);
   if(r.error)throw r.error;if(!Array.isArray(r.data)||!r.data.every(communityRowValid))throw Error('bad response');posts=r.data;
   const ar=await accountClient.from('club_answers').select('id,post_id,body,state,created_at,club_posts(title)').eq('member_id',alias.id).order('created_at',{ascending:false}).limit(30);
   if(ar.error)throw ar.error;if(!Array.isArray(ar.data)||!ar.data.every(communityAnswerValid))throw Error('bad answers');answers=ar.data;
  }
  if(isMod){
   const [profiles,approvedProfiles,pending,approved,pendingAnswers,approvedAnswers]=await Promise.all([
    accountClient.from('club_members').select('id,nickname,bio,state,created_at').eq('state','pending').order('created_at',{ascending:true}).limit(30),
    accountClient.from('club_members').select('id,nickname,bio,state,created_at').eq('state','approved').order('created_at',{ascending:false}).limit(20),
    accountClient.from('club_posts').select('id,kind,title,story,ingredients,state,created_at,club_members(id,nickname,state)').eq('kind','question').eq('state','pending').order('created_at',{ascending:true}).limit(30),
    accountClient.from('club_posts').select('id,kind,title,story,ingredients,state,created_at,club_members(id,nickname,state)').eq('kind','question').eq('state','approved').order('created_at',{ascending:false}).limit(20),
    accountClient.from('club_answers').select('id,post_id,body,state,created_at,club_members(id,nickname,state),club_posts(id,title,state,club_members(state))').eq('state','pending').order('created_at',{ascending:true}).limit(30),
    accountClient.from('club_answers').select('id,post_id,body,state,created_at,club_members(id,nickname,state),club_posts(id,title,state,club_members(state))').eq('state','approved').order('created_at',{ascending:false}).limit(20)
   ]);
   if(profiles.error||approvedProfiles.error||pending.error||approved.error||pendingAnswers.error||approvedAnswers.error)throw profiles.error||approvedProfiles.error||pending.error||approved.error||pendingAnswers.error||approvedAnswers.error;
   if(![profiles.data,approvedProfiles.data].every(rows=>Array.isArray(rows)&&rows.every(communityAliasValid))||![pending.data,approved.data].every(rows=>Array.isArray(rows)&&rows.every(p=>communityRowValid(p)&&communityAliasValid(p.club_members))))throw Error('bad queue');
   queueMembers=[...profiles.data,...approvedProfiles.data];queuePosts=[...pending.data,...approved.data];
   if(![pendingAnswers.data,approvedAnswers.data].every(rows=>Array.isArray(rows)&&rows.every(a=>communityAnswerValid(a)&&communityAliasValid(a.club_members)&&a.club_posts&&clubText(a.club_posts.title,100))))throw Error('bad answer queue');
   queueAnswers=[...pendingAnswers.data,...approvedAnswers.data];
  }
  if(!communityCurrent(scope))return;
  Object.assign(communityState,{member:alias,moderator:isMod,posts,answers,queueMembers,queuePosts,queueAnswers,loaded:true});
 }catch(error){if(communityCurrent(scope))communityState.error=communityError(error)}
 finally{if(communityCurrent(scope)){communityState.loading=false;communityPaint()}}
}
function communityBtn(action,label,id='',primary=false,disabled=false){
 return '<button type="button" class="'+(primary?'primary':'secondary')+'" data-community-action="'+action+'"'+(id?' data-community-id="'+esc(id)+'"':'')+((communityState.busy||disabled)?' disabled':'')+'>'+esc(label)+'</button>';
}
function communityAliasForm(){
 const name=String(read('nickname','')||'').slice(0,40);
 return '<form id="community-alias-form"><label>Herkese açık mutfak adın<input name="nickname" minlength="2" maxlength="40" required value="'+esc(name)+'" placeholder="Örn. Mutfak Kaşifi"></label><label>Kısa tanıtım (isteğe bağlı)<textarea name="bio" maxlength="160" rows="2"></textarea></label><label class="account-consent"><input type="checkbox" name="consent" required> Takma adım ve tanıtımım onaylandıktan sonra herkese açık olabilir. E-posta adresim gösterilmez.</label><button class="primary" type="submit" '+(communityState.busy?'disabled':'')+'>Mutfak kimliğimi oluştur</button></form>';
}
function communityQuestionForm(){
 const draft=readClubDraft(),values=draft?.kind==='question'?draft:null;
 return '<form id="community-question-form"><div class="club-form-grid ingredients">'+[0,1,2].map(i=>'<label>'+ (i+1)+'. malzeme<input name="ingredient'+i+'" required maxlength="60" value="'+esc(values?.ingredients[i]||String(query[i]||'').slice(0,60))+'" placeholder="'+['Yumurta','Peynir','Ekmek'][i]+'"></label>').join('')+'</div><label>Başlık<input name="title" minlength="3" maxlength="100" required value="'+esc(values?.title||'')+'" placeholder="Bu üç malzemeyle ne yapabilirim?"></label><label>Sorun veya hikâyen<textarea name="story" minlength="3" maxlength="600" required rows="3">'+esc(values?.story||'')+'</textarea></label><label class="account-consent"><input name="consent" type="checkbox" required> Sorumu toplulukta paylaşmak istiyorum. Onaydan sonra herkes görebilir; kişisel bilgilerimi yazmadım.</label><button class="primary" type="submit" '+(communityState.busy?'disabled':'')+'>Onaya gönder</button><p class="club-small">Günde en fazla 5 soru. Fotoğraflı tabak paylaşımı henüz açılmadı.</p></form>';
}
function communityQuestionCard(p,moderation=false){
 const allow=moderation&&p.state==='pending'&&p.club_members?.state==='approved';
 return '<article class="community-record"><div class="community-record-head"><strong>'+esc(p.title)+'</strong><span class="community-state">'+esc(communityStatusLabel[p.state])+'</span></div>'+(moderation?'<p class="club-small">'+esc(p.club_members.nickname)+' · '+esc(communityStatusLabel[p.club_members.state])+'</p>':'')+'<div class="club-tags">'+p.ingredients.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><p>'+esc(p.story)+'</p><div class="account-link-row">'+(moderation?(p.state==='pending'?communityBtn('approve-post','Yayımla',p.id,true,!allow):'')+communityBtn('reject-post',p.state==='approved'?'Yayından kaldır':'Reddet',p.id):communityBtn('delete-post','Soruyu sil',p.id))+'</div>'+(moderation&&p.state==='pending'&&!allow?'<small>Önce profil onaylanmalı.</small>':'')+'</article>';
}
function communityAnswerCard(a,moderation=false){
 const canApprove=a.club_members?.state==='approved'&&a.club_posts?.state==='approved'&&a.club_posts?.club_members?.state==='approved';
 return '<article class="community-record"><div class="community-record-head"><strong>'+esc(a.club_posts?.title||'Topluluk sorusu')+'</strong><span class="community-state">'+esc(communityStatusLabel[a.state])+'</span></div>'+(moderation?'<p class="club-small">'+esc(a.club_members.nickname)+' · '+esc(communityStatusLabel[a.club_members.state])+'</p>':'')+'<p>'+esc(a.body)+'</p><div class="account-link-row">'+(moderation?(a.state==='pending'?communityBtn('approve-answer','Yayımla',a.id,true,!canApprove):'')+communityBtn('reject-answer',a.state==='approved'?'Yayından kaldır':'Reddet',a.id):communityBtn('delete-answer','Yanıtı sil',a.id))+'</div></article>';
}
function communityModerator(){
 const {queueMembers,queuePosts,queueAnswers}=communityState;
 return '<section class="community-moderator"><h2>İçerik onayı</h2><p class="club-small">Sadece yetkili yöneticiye görünür. Kişisel bilgi, spam, hakaret veya uygunsuz içerik içeren gönderileri yayımlama.</p><h3>Bekleyen kimlikler ve son onaylananlar ('+queueMembers.length+')</h3>'+(queueMembers.length?queueMembers.map(m=>'<article class="community-record"><strong>'+esc(m.nickname)+'</strong><p>'+esc(m.bio||'Tanıtım yok')+'</p><div class="account-link-row">'+(m.state==='pending'?communityBtn('approve-member','Onayla',m.id,true):'')+communityBtn('reject-member',m.state==='approved'?'Yayından kaldır':'Reddet',m.id)+'</div></article>').join(''):'<p class="club-small">Bekleyen kimlik yok.</p>')+'<h3>Bekleyen sorular ve son yayımlananlar</h3>'+(queuePosts.length?queuePosts.map(p=>communityQuestionCard(p,true)).join(''):'<p class="club-small">İncelenecek soru yok.</p>')+'<h3>Bekleyen yanıtlar ve son yayımlananlar</h3>'+(queueAnswers.length?queueAnswers.map(a=>communityAnswerCard(a,true)).join(''):'<p class="club-small">İncelenecek yanıt yok.</p>')+'</section>';
}
function communityPanel(){
 communityReset();
 if(!accountActive())return '<section class="club-side community-live"><h2>Dolabımı kurtar</h2><p>Üç malzemenle topluluğa soru sor. Ücretsiz, e-posta doğrulamalı hesabınla katıl.</p>'+clubNav('profile','Giriş yap veya üye ol','primary')+'</section>';
 const s=communityState;
 if(!s.loaded)return '<section class="club-side community-live"><h2>Topluluk kimliğin</h2><p role="status">'+esc(s.error||'Topluluk bilgileri yükleniyor…')+'</p>'+(s.error?communityBtn('refresh','Tekrar dene'):'')+'</section>';
 const m=s.member,compose=currentRoute==='compose';
 let content='<section class="club-side community-live"><div class="club-section-head"><div><h2>'+(compose?'Dolabımı kurtar':'Herkese açık mutfak kimliğin')+'</h2><p>'+(compose?'Üç malzemenle topluluktan fikir iste.':'Özel hesabından ayrı bir topluluk takma adı.')+'</p></div>'+communityBtn('refresh','Yenile')+'</div><p id="community-status" role="status">'+esc(s.error||s.message)+'</p>';
 if(!m)content+=communityAliasForm();
 else{
   content+='<div class="community-record"><div class="community-record-head"><strong>'+esc(m.nickname)+'</strong><span class="community-state">'+esc(communityStatusLabel[m.state])+'</span></div>'+(m.bio?'<p>'+esc(m.bio)+'</p>':'')+(m.state==='rejected'?'<p>Kimliğin onaylanmadı. Yeni bir kimlik oluşturmadan önce mevcut kimliği kaldırabilirsin.</p>':'<p class="club-small">'+(m.state==='pending'?'Kimliğin ve gönderilerin yayın öncesi incelenecek.':'Kimliğin toplulukta görülebilir.')+'</p>')+communityBtn('delete-member','Topluluk kimliğimi kaldır',m.id)+'</div>';
   if(m.state!=='rejected')content+=compose?communityQuestionForm():clubNav('compose','Üç malzemeyle soru sor','primary');
   content+='<h3>Sorularım</h3>'+(s.posts.length?s.posts.map(p=>communityQuestionCard(p)).join(''):'<p class="club-small">Henüz soru göndermedin.</p>')+'<h3>Yanıtlarım</h3>'+(s.answers.length?s.answers.map(a=>communityAnswerCard(a)).join(''):'<p class="club-small">Henüz yanıt göndermedin.</p>');
 }
 content+='</section>';
 if(s.moderator&&!compose)content+=communityModerator();
 return content;
}
function communityBusy(on,message=''){
 communityState.busy=on;communityState.message=message;communityState.error='';
 const status=document.getElementById('community-status');if(status)status.textContent=message;
 const panel=document.getElementById('community-panel');if(panel)panel.querySelectorAll('form button[type="submit"], [data-community-action]').forEach(b=>{if(on&&!b.disabled){b.dataset.communityWasEnabled='1';b.disabled=true}});
}
async function communitySubmit(e){
 const form=e.target;if(!['community-alias-form','community-question-form'].includes(form.id))return;
 e.preventDefault();const scope=communityReset();if(!accountActive()||!accountClient||communityState.busy||!communityState.loaded)return;
 const f=new FormData(form);const isAlias=form.id==='community-alias-form';if(!f.get('consent'))return;
 let payload;
 if(isAlias){
   const nickname=String(f.get('nickname')||'').trim(),bio=String(f.get('bio')||'').trim();
   if(nickname.length<2||nickname.length>40||bio.length>160||nickname.includes('@')||hasContactText(nickname)||hasContactText(bio)||communityState.member){communityState.message='Geçerli bir takma ad gir; e-posta adresi kullanma.';communityPaint();return}
   payload={nickname,bio};
 }else{
   const m=communityState.member;if(!m||m.state==='rejected')return;
   payload={member_id:m.id,kind:'question',title:String(f.get('title')||'').trim(),story:String(f.get('story')||'').trim(),ingredients:[0,1,2].map(i=>String(f.get('ingredient'+i)||'').trim())};
   if(!communityQuestionValid(payload)||[payload.title,payload.story,...payload.ingredients].some(hasContactText)){const status=document.getElementById('community-status');if(status)status.textContent='Üç farklı malzeme ve en az üç karakterli başlık/açıklama gerekli; iletişim bilgisi paylaşma.';return}
 }
 communityBusy(true,'Gönderiliyor…');
 try{
   const table=isAlias?'club_members':'club_posts',r=await accountClient.from(table).insert(payload).select('id,state').single();
   if(r.error)throw r.error;if(!communityUUID(r.data?.id)||r.data?.state!=='pending')throw Error('Unexpected state');
   if(!communityCurrent(scope))return;
   communityState.message=isAlias?'Mutfak kimliğin oluşturuldu. Sorunu da şimdi gönderebilirsin.':'Sorun onaya gönderildi. Onaylanana kadar sadece sen ve yönetici görebilir.';
   await communityLoad(true);
 }catch(error){if(communityCurrent(scope)){communityState.message=communityError(error);const status=document.getElementById('community-status');if(status)status.textContent=communityState.message;communityState.error=communityState.message}}
 finally{if(communityCurrent(scope)){communityState.busy=false;const panel=document.getElementById('community-panel');if(panel)panel.querySelectorAll('form button[type="submit"]').forEach(b=>b.disabled=false);const status=document.getElementById('community-status');if(status)status.textContent=communityState.error||communityState.message; if(communityState.loaded&&!communityState.error)communityPaint();else panel?.querySelectorAll('[data-community-was-enabled]').forEach(b=>{b.disabled=false;delete b.dataset.communityWasEnabled});}}
}
async function communityAction(e){
 const b=e.target.closest?.('[data-community-action]');if(!b)return;
 const scope=communityReset(),a=b.dataset.communityAction,id=b.dataset.communityId;
 if(!accountActive()||!accountClient||communityState.busy)return;
 if(a==='refresh'){await communityLoad(true);return}
 if(!communityUUID(id))return;
 const isMember=['approve-member','reject-member','delete-member'].includes(a),isAnswer=['approve-answer','reject-answer','delete-answer'].includes(a),isDelete=['delete-member','delete-post','delete-answer'].includes(a);
 const table=isMember?'club_members':isAnswer?'club_answers':'club_posts',m=communityState.member;
 let target;
 if(isDelete){
  target=isMember&&m?.id===id?m:!isMember?(isAnswer?communityState.answers:communityState.posts).find(p=>p.id===id):null;
  if(!target||!window.confirm(isMember?'Topluluk kimliğin ve ona ait tüm gönderiler silinsin mi? Özel hesabın ve favorilerin korunur.':isAnswer?'Bu yanıt kalıcı olarak silinsin mi?':'Bu soru ve altındaki yanıtlar kalıcı olarak silinsin mi?'))return;
 }else{
  if(!communityState.moderator||!['approve-member','reject-member','approve-post','reject-post','approve-answer','reject-answer'].includes(a))return;
  target=(isMember?communityState.queueMembers:isAnswer?communityState.queueAnswers:communityState.queuePosts).find(p=>p.id===id);if(!target)return;
  if(a==='approve-post'&&target.club_members?.state!=='approved')return;
  if(a==='approve-answer'&&(target.club_members?.state!=='approved'||target.club_posts?.state!=='approved'||target.club_posts?.club_members?.state!=='approved'))return;
 }
 communityBusy(true,'İşleniyor…');
 try{
  let q;
  if(isDelete)q=accountClient.from(table).delete().eq('id',id).eq('state',target.state);
  else{
   q=accountClient.from(table).update({state:a.startsWith('approve')?'approved':'rejected'}).eq('id',id).eq('state',target.state);
   if(isMember)q=q.eq('nickname',target.nickname).eq('bio',target.bio||'');
  }
  const r=await q.select('id').maybeSingle();if(r.error)throw r.error;if(r.data?.id!==id)throw Error('changed');
  if(!communityCurrent(scope))return;
  communityState.message=isDelete?'Silindi.':a.startsWith('approve')?'Onaylandı.':'Yayından kaldırıldı veya onaylanmadı.';
  await communityLoad(true);void refreshClub();
 }catch(error){if(communityCurrent(scope))communityState.message=communityError(error)}
 finally{if(communityCurrent(scope)){communityState.busy=false;communityPaint()}}
}
const originalCommunityCompose=clubCompose,originalCommunityProfile=clubProfile,originalCommunityRender=render,originalCommunityPost=clubPost;
const communitySlot=()=>'<div id="community-panel">'+communityPanel()+'</div>';
clubCompose=function(){return communitySlot()+'<details class="club-side local-draft"><summary>Fotoğraflı tabak veya soru taslağı (cihazında)</summary>'+originalCommunityCompose()+'</details>'};
clubProfile=function(){const html=originalCommunityProfile();if(!accountActive())return html;return html.replace('</section>','</section>'+communitySlot())};
clubPost=function(p){
 const answers=p.kind==='question'&&communityUUID(p.id)?'<details class="community-answers" data-question-id="'+esc(p.id)+'"><summary>Yanıtlar ve öneriler</summary><div class="community-answer-content" role="status">Yanıtlar yükleniyor…</div></details>':'';
 return originalCommunityPost(p).replace('</article>',answers+'<a class="community-report" href="mailto:the3in1kitchen@gmail.com?subject='+encodeURIComponent('Topluluk gönderisi bildirimi '+String(p.id||''))+'">İçeriği bildir</a></article>');
};
// Real appreciation counts from the private aggregate RPC. No fake or local increments.
const reactionLabels={thanks:'Eline Sağlık',creative:'Yaratıcı Dokunuş'};
function communityReactionValid(r){
 return r&&communityUUID(r.answer_id)&&Number.isSafeInteger(r.thanks)&&r.thanks>=0&&Number.isSafeInteger(r.creative)&&r.creative>=0&&typeof r.can_react==='boolean'&&(r.mine===null||['thanks','creative'].includes(r.mine));
}
async function communityReactionSummary(postId){
 if(!accountClient||!communityUUID(postId))return null;
 try{
  const r=await accountClient.rpc('club_answer_reaction_summary',{p_post_id:postId});
  if(r.error||!Array.isArray(r.data)||r.data.length>20||!r.data.every(communityReactionValid)||new Set(r.data.map(x=>x.answer_id)).size!==r.data.length)return null;
  return new Map(r.data.map(x=>[x.answer_id,x]));
 }catch{return null}
}
function communityReactionControls(row){
 if(!communityReactionValid(row))return '<small class="club-small">Tepkiler şu anda yüklenemedi.</small>';
 const enabled=accountActive()&&communityState.member?.state==='approved'&&row.can_react;
 return '<div class="community-reaction-row" data-reaction-answer="'+esc(row.answer_id)+'">'+Object.entries(reactionLabels).map(([kind,label])=>enabled?'<button type="button" class="secondary community-reaction" data-reaction-kind="'+kind+'" aria-pressed="'+String(row.mine===kind)+'">'+label+' <strong>'+row[kind]+'</strong></button>':'<span class="community-reaction-count">'+label+' <strong>'+row[kind]+'</strong></span>').join('')+'</div><small data-reaction-status role="status"></small>';
}
async function communityReactionAction(e){
 const b=e.target.closest?.('button[data-reaction-kind]');if(!b)return;
 const wrap=b.closest('[data-reaction-answer]'),slot=b.closest('[data-reaction-slot]'),details=b.closest('details[data-question-id]');
 const id=wrap?.dataset.reactionAnswer,postId=details?.dataset.questionId,kind=b.dataset.reactionKind,scope=communityReset();
 if(!accountActive()||!accountClient||communityState.member?.state!=='approved'||!communityUUID(id)||!communityUUID(postId)||!Object.hasOwn(reactionLabels,kind)||!slot||slot.dataset.busy==='1')return;
 const desired=b.getAttribute('aria-pressed')==='true'?null:kind;
 const status=slot.querySelector('[data-reaction-status]');
 slot.dataset.busy='1';for(const x of slot.querySelectorAll('button'))x.disabled=true;
 if(status)status.textContent='Kaydediliyor…';
 try{
  const r=await accountClient.rpc('club_set_answer_reaction',{p_answer_id:id,p_kind:desired});
  if(r.error)throw r.error;
  if(r.data!==(desired||'none'))throw Error('unexpected reaction');
  if(!communityCurrent(scope)||!slot.isConnected)return;
  const summary=await communityReactionSummary(postId);
  if(!communityCurrent(scope)||!slot.isConnected)return;
  slot.innerHTML=communityReactionControls(summary?.get(id));
 }catch(error){if(communityCurrent(scope)&&status)status.textContent=error?.code==='P0001'?'Günlük tepki sınırına ulaştın. Mevcut tepkin geri alınabilir.':communityError(error)}
 finally{slot.dataset.busy='0';for(const x of slot.querySelectorAll('button'))x.disabled=false}
}
async function communityExpandAnswers(details){
 const id=details.dataset.questionId,el=details.querySelector('.community-answer-content');if(!communityUUID(id)||!el)return;
 el.textContent='Yanıtlar yükleniyor…';const scope=communityReset();
 try{
  const rows=await clubGet('club_answers',{select:'id,post_id,body,state,created_at,club_members(nickname)',post_id:'eq.'+id,state:'eq.approved',order:'created_at.desc',limit:'20'});
  if(!rows.every(a=>communityAnswerValid(a)&&clubText(a.club_members?.nickname,40)))throw Error('bad public answers');
  if(accountActive()&&!communityState.loaded)await communityLoad();
  if(scope!==accountScope()||!details.isConnected)return;
  const m=communityState.member,post=clubState.feed?.find(p=>p.id===id);
  const reactions=rows.length?await communityReactionSummary(id):null;
  if(scope!==accountScope()||!details.isConnected)return;
  const list=rows.length?rows.map(a=>'<div class="community-record"><strong>'+esc(a.club_members.nickname)+'</strong><p>'+esc(a.body)+'</p><div data-reaction-slot>'+communityReactionControls(reactions?.get(a.id))+'</div><a class="community-report" href="mailto:the3in1kitchen@gmail.com?subject='+encodeURIComponent('Topluluk yanıtı bildirimi '+a.id)+'">Yanıtı bildir</a></div>').join(''):'<p class="club-small">Henüz onaylanmış yanıt yok.</p>';
  el.innerHTML=list+(rows.length===20?'<p class="club-small">Son 20 onaylı yanıt gösteriliyor.</p>':'')+(!accountActive()?clubNav('profile','Yanıt vermek için giriş yap'):!m||m.state==='rejected'?clubNav('profile','Önce mutfak kimliğini oluştur'):post?.member_id===m.id?'<p class="club-small">Bu soru sana ait.</p>':'<form data-community-answer-form="'+esc(id)+'"><label>Senin fikrin<textarea name="body" required minlength="3" maxlength="600" rows="3" placeholder="Bu malzemelerle ne önerirsin?"></textarea></label><label class="account-consent"><input name="consent" type="checkbox" required> Yanıtım onaylanınca herkese açık olabilir.</label><button class="primary" type="submit">Yanıtı onaya gönder</button><p class="club-small" data-answer-status role="status"></p></form>');
 }catch{if(scope===accountScope()&&details.isConnected)el.textContent='Yanıtlar yüklenemedi. Kapatıp yeniden açarak dene.'}
}
async function communityAnswerSubmit(e){
 const form=e.target,id=form.dataset?.communityAnswerForm;if(!communityUUID(id))return;e.preventDefault();
 const scope=communityReset(),m=communityState.member;if(!accountActive()||!m||m.state==='rejected'||!accountClient||form.dataset.busy==='1')return;
 const f=new FormData(form),body=String(f.get('body')||'').trim(),status=form.querySelector('[data-answer-status]'),btn=form.querySelector('button[type="submit"]');
 if(!f.get('consent')||body.length<3||body.length>600||hasContactText(body)){if(status)status.textContent='Yanıt 3–600 karakter olmalı; kişisel iletişim bilgisi ekleme.';return;}
 form.dataset.busy='1';if(btn)btn.disabled=true;if(status)status.textContent='Gönderiliyor…';
 try{
  const r=await accountClient.from('club_answers').insert({post_id:id,member_id:m.id,body}).select('id,state').single();
  if(r.error)throw r.error;if(!communityUUID(r.data?.id)||r.data.state!=='pending')throw Error('state');
  if(!communityCurrent(scope)||!form.isConnected)return;
  form.reset();if(status)status.textContent='Yanıtın onaya gönderildi. Onaydan önce herkese açık değildir.';communityState.loaded=false;
 }catch(error){if(communityCurrent(scope)&&status)status.textContent=communityError(error)}
 finally{form.dataset.busy='0';if(btn)btn.disabled=false}
}
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.matches?.('details[data-question-id]'))void communityExpandAnswers(e.target)},true);
document.addEventListener('submit',communityAnswerSubmit);
render=function(){communityReset();originalCommunityRender();if(['profile','compose'].includes(currentRoute)&&accountActive())void communityLoad()};
document.addEventListener('submit',communitySubmit);
document.addEventListener('click',communityAction);
document.addEventListener('click',communityReactionAction);
render();
