'use strict';
// Community-first UI. Remote reads use only the publishable key; all drafts
// remain explicitly local until auth, upload, moderation and sharing are tested.
const CLUB_ORIGIN='https://ishzryylfxlbmlbtfaqi.supabase.co';
const CLUB_DRAFT_KEY=KEY+'clubDraft';
const clubState={feed:null,challenges:null,feedError:false,challengeError:false,busy:false,requested:false};
let clubPhoto='',clubPhotoBusy=false,clubSearchOrigin='home';
const clubRecipeDetail=detail,clubOldResults=results,clubLegacyRender=render,clubLocalProfile=profile;
TXT.tr.explore='Ana sayfa';TXT.tr.homeLabel='Ana sayfa';
TXT.tr.siteDesc='Üç malzeme seç, tarifini bul. Mutfak günlüğü ve haftalık meydan okumalarla sosyal mutfak kulübüne katıl.';
const clubDate=value=>{const d=new Date(value);return Number.isFinite(d.valueOf())?new Intl.DateTimeFormat('tr-TR',{dateStyle:'medium',timeZone:'Europe/Istanbul'}).format(d):''};
const clubText=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const clubIngredients=v=>Array.isArray(v)&&v.length===3&&v.every(i=>clubText(i,60))&&new Set(v.map(normalize)).size===3;
const clubChallengeValid=c=>c&&clubText(c.title,100)&&clubText(c.description,600)&&clubText(c.slug,80)&&!!clubDate(c.opens_at)&&!!clubDate(c.closes_at)&&Date.parse(c.closes_at)>Date.parse(c.opens_at);
const clubPostValid=p=>p&&clubText(p.title,100)&&clubText(p.story,600)&&clubIngredients(p.ingredients)&&['question','cook'].includes(p.kind)&&clubText(p.club_members?.nickname,40)&&!!clubDate(p.created_at);
async function clubGet(resource,filter){
  if(CLUB_BACKEND.url!==CLUB_ORIGIN||!CLUB_BACKEND.key.startsWith('sb_publishable_'))throw Error('API config');
  const url=new URL('/rest/v1/'+resource,CLUB_ORIGIN);
  url.search=new URLSearchParams(filter).toString();
  const res=await fetch(url,{headers:{apikey:CLUB_BACKEND.key,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(9000)});
  if(!res.ok)throw Error('HTTP '+res.status);
  const data=await res.json();if(!Array.isArray(data)||data.length>30)throw Error('Invalid response');
  return data;
}
async function refreshClub(){
  if(clubState.busy)return;
  clubState.busy=true;clubState.requested=true;clubState.feedError=false;clubState.challengeError=false;
  updateClubSections();
  const [p,c]=await Promise.allSettled([
    clubGet('club_posts',{select:'id,member_id,kind,title,story,ingredients,minutes,difficulty,created_at,club_members(nickname)',state:'eq.approved',order:'created_at.desc',limit:'20'}),
    clubGet('club_challenges',{select:'id,slug,title,description,opens_at,closes_at',published:'eq.true',order:'opens_at.desc',limit:'10'})
  ]);
  if(p.status==='fulfilled'&&p.value.every(clubPostValid))clubState.feed=p.value;
  else clubState.feedError=true;
  if(c.status==='fulfilled'&&c.value.every(clubChallengeValid))clubState.challenges=c.value;
  else clubState.challengeError=true;
  clubState.busy=false;
  updateClubSections();
}
function updateClubSections(){
  if(!['home','challenge'].includes(currentRoute))return;
  const challenge=document.getElementById('club-challenge-content'),feed=document.getElementById('club-feed-content');
  if(challenge)challenge.innerHTML=clubChallenge();
  if(feed)feed.innerHTML=clubFeed();
  if(!challenge&&!feed)render();
}
const clubNav=(route,text,cls='secondary')=>'<button type="button" class="'+cls+'" data-go="'+route+'">'+text+'</button>';
function clubChallengeCard(c){
  const now=Date.now(),future=Date.parse(c.opens_at)>now,closed=Date.parse(c.closes_at)<=now;
  return '<article class="club-challenge"><div class="club-challenge-copy"><span class="club-pill">'+icon('award')+' '+(future?'Planlanan tema':closed?'Geçmiş tema':'Planlanan tema')+'</span><h2>'+esc(c.title)+'</h2><p>'+esc(c.description)+'</p><div class="club-challenge-date">'+icon('calendar')+' '+esc(clubDate(c.opens_at))+' – '+esc(clubDate(c.closes_at))+'</div><p class="club-small">Katılım ve oylama henüz açık değil. Başlangıç duyurusu ayrıca yapılacak.</p></div><img src="./food-2.webp" alt="Muzlu yulaf pankek sunumu; editoryal ilham görseli"></article>';
}
function clubChallenge(){
  if(clubState.challengeError&&!clubState.challenges)return '<section class="club-empty"><h3>Meydan okuma yüklenemedi</h3><p>Bağlantını kontrol edip tekrar dene.</p><button class="secondary" data-club-refresh>Yenile</button></section>';
  if(!clubState.challenges)return '<section class="club-empty" role="status">Meydan okuma yükleniyor…</section>';
  const c=clubState.challenges.find(x=>Date.parse(x.closes_at)>Date.now())||clubState.challenges[0];
  return c?clubChallengeCard(c):'<section class="club-empty"><h3>Yeni meydan okuma hazırlanıyor</h3><p>İlk temamız burada duyurulacak.</p></section>';
}
function clubPost(p){
  const kind=p.kind==='question'?'Dolabımı kurtar':'Mutfak günlüğü';
  const diff={easy:'Kolay',medium:'Orta',hard:'Zor'}[p.difficulty];
  return '<article class="club-post"><div class="club-post-head"><div class="club-avatar" aria-hidden="true">'+esc(p.club_members.nickname.trim().slice(0,1).toLocaleUpperCase('tr-TR'))+'</div><div><strong>'+esc(p.club_members.nickname)+'</strong><small>'+esc(clubDate(p.created_at))+' · '+kind+'</small></div></div><h3>'+esc(p.title)+'</h3><div class="club-tags">'+p.ingredients.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div><p class="club-story">'+esc(p.story)+'</p>'+(Number.isInteger(p.minutes)&&p.minutes>0?'<div class="club-small">'+icon('clock')+' '+p.minutes+' dk'+(diff?' · '+diff:'')+'</div>':'')+'</article>';
}
function clubFeed(){
  if(clubState.feedError&&!clubState.feed)return '<section class="club-empty"><h3>Akışa bağlanılamadı</h3><p>Tarif keşfi ve cihazındaki taslaklar çalışmaya devam eder.</p><button type="button" class="secondary" data-club-refresh>Tekrar dene</button></section>';
  if(!clubState.feed)return '<section class="club-empty" role="status">Mutfak günlüğü yükleniyor…</section>';
  if(!clubState.feed.length)return '<section class="club-empty club-welcome"><div class="club-empty-icon">'+icon('chef')+'</div><h3>İlk soru seninki olabilir.</h3><p>Henüz yayımlanmış gönderi yok. Üç malzemenle bir soru sor; onaylanan fikirler burada görünür.</p>'+clubNav('compose','Üç malzemeyle soru sor','primary')+'</section>';
  return '<div class="club-posts">'+clubState.feed.map(clubPost).join('')+'</div>';
}
function clubHome(){
  const picks=['domatesli-peynirli-yumurta','muzlu-yulaf-pankek','feslegenli-peynirli-makarna'].map(id=>RECIPES.find(r=>r.id===id)).filter(Boolean);
  return '<section class="club-intro home-intro"><div><h1>3 Malzeme, <em>Sınırsız İlham.</em></h1><p>Elindeki malzemelerle bugün ne pişireceğini keşfet.</p></div><div class="home-intro-count"><strong>'+RECIPES.length+'</strong> tarif <span aria-hidden="true">·</span> <strong>'+ARTICLES.length+'</strong> makale</div></section>'+
  '<section class="club-home-search" aria-label="Üç malzeme ile tarif bul">'+searchForm()+'</section>'+
  '<section class="home-picks"><div class="section-head"><div><h2>Bugün ne pişirelim?</h2><p>Editörün seçimi · temsili yemek görselleri</p></div>'+clubNav('discover',RECIPES.length+' tarifi keşfet','secondary')+'</div>'+grid(picks)+'</section>'+
  articleTeaser()+'<p class="home-archive-link"><a href="./mutfak-defteri/">'+ARTICLES.length+' mutfak makalesi</a></p>'+
  '<section class="home-community"><div class="club-section-head"><div><h2>Mutfak günlüğü</h2><p>Üç malzemenle soru sor, topluluktan ilham al. Sorular ve yanıtlar yayın öncesi incelenir.</p></div><button class="club-refresh" type="button" data-club-refresh aria-label="Akışı yenile">'+icon('shuffle')+'</button></div><div id="club-feed-content">'+clubFeed()+'</div><div class="home-challenge-teaser"><div><h3>Haftanın meydan okuması</h3><p>Yeni temayı keşfet. Katılım ve oylama henüz açık değil.</p></div>'+clubNav('challenge','Meydan okumayı gör','secondary')+'</div></section>';
}
function clubDiscover(){
  const filtered=RECIPES.filter(r=>(category==='all'||r.cat===category)&&dietOK(r)).sort((a,b)=>Number(favorites.has(b.id))-Number(favorites.has(a.id)));
  const initial=filtered.slice(0,showAll?Math.max(24,shownRecipes):12);
  return '<section class="club-discover"><h1>Tarif keşfi</h1><p>Toplulukta paylaşacağın tabağa ilham bul. Arşivde '+RECIPES.length+' üç malzemeli tarif var.</p>'+searchForm()+'</section><section class="recipe-library" id="catalog"><div class="section-head"><h2>Tarif koleksiyonu</h2><a class="secondary" href="./tarif/">Süre ve malzemeye göre ara</a></div>'+filterBar()+cuisineSelect()+(initial.length?grid(initial):empty('Bu filtreye uygun tarif yok.','Filtrelerini değiştirmeyi dene.',false))+(filtered.length>initial.length?'<div class="catalog-more">'+btn('Daha fazla tarif','catalog-next')+'</div>':'')+'</section><section class="club-archive"><h3>Mutfak defteri</h3><p>Teknikler ve malzeme bilgileri</p><a class="secondary" href="./mutfak-defteri/">Makale arşivi · '+ARTICLES.length+' yazı</a></section>';
}
function validClubDraft(d){
  if(!d||!['question','cook'].includes(d.kind)||!clubText(d.title,100)||d.title.trim().length<3||!clubText(d.story,600)||d.story.trim().length<3||!clubIngredients(d.ingredients))return false;
  if(d.kind==='question')return d.photo===''&&d.minutes===null&&d.difficulty==='';
  return Number.isInteger(d.minutes)&&d.minutes>=1&&d.minutes<=360&&['easy','medium','hard'].includes(d.difficulty)&&typeof d.photo==='string'&&d.photo.length<=650000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.photo);
}
function readClubDraft(){const d=read('clubDraft',null);return validClubDraft(d)?d:null}
function clubCompose(){
  const d=readClubDraft();const kind=d?.kind||'cook';if(!clubPhoto&&d?.photo)clubPhoto=d.photo;
  return '<section class="club-compose"><div class="club-section-head"><div><h1>Gönderi taslağı</h1><p>Bu taslak yalnızca bu cihazda saklanır. Topluluğa henüz gönderilmeyecek.</p></div></div><form id="club-compose-form"><label>Gönderi türü<select name="kind" id="club-kind"><option value="cook" '+(kind==='cook'?'selected':'')+'>Pişirdiğim tabak</option><option value="question" '+(kind==='question'?'selected':'')+'>Dolabımı kurtar · soru</option></select></label><fieldset class="club-form-step" id="club-cook-fields" '+(kind==='question'?'hidden':'')+'><legend>1. Tabağının fotoğrafı</legend><label class="club-upload">'+icon('camera')+' <span>Fotoğraf seç veya çek</span><input type="file" id="club-photo" accept="image/jpeg,image/png,image/webp" capture="environment"></label><img id="club-photo-preview" alt="Seçtiğin yemek fotoğrafı" class="club-photo-preview" '+(clubPhoto?'src="'+esc(clubPhoto)+'"':'hidden')+'><p id="club-photo-status" role="status">Fotoğraf cihazında küçültülür; sunucuya gönderilmez.</p><div class="club-form-grid"><label>Süre (dakika)<input name="minutes" type="number" min="1" max="360" value="'+esc(d?.minutes??15)+'"></label><label>Zorluk<select name="difficulty">'+[['easy','Kolay'],['medium','Orta'],['hard','Zor']].map(([v,l])=>'<option value="'+v+'" '+((d?.difficulty||'easy')===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label></div></fieldset><fieldset class="club-form-step"><legend>2. Üç malzeme</legend><div class="club-form-grid ingredients">'+[0,1,2].map(i=>'<label>'+ (i+1)+'. malzeme<input required maxlength="60" name="ingredient'+i+'" value="'+esc(d?.ingredients[i]||'')+'" placeholder="Örn. '+['Yumurta','Lor','Bayat ekmek'][i]+'"></label>').join('')+'</div></fieldset><fieldset class="club-form-step"><legend>3. Hikâyen veya sorun</legend><label>Başlık<input name="title" required maxlength="100" value="'+esc(d?.title||'')+'"></label><label>Püf noktan veya sorun<textarea name="story" required maxlength="600" rows="3">'+esc(d?.story||'')+'</textarea></label></fieldset><button class="primary" type="submit">Taslağı cihazıma kaydet</button><p id="club-draft-status" class="status" role="status"></p></form></section>';
}
async function clubCompress(file){
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>15*1024*1024)throw Error('Fotoğraf JPEG, PNG veya WebP olmalı; en fazla 15 MB.');
  const bitmap=await createImageBitmap(file);
  try{
    if(bitmap.width*bitmap.height>40e6||bitmap.width<1||bitmap.height<1)throw Error('Görüntü boyutu desteklenmiyor.');
    const canvas=document.createElement('canvas'),ratio=Math.min(1,1000/Math.max(bitmap.width,bitmap.height));
    canvas.width=Math.max(1,Math.round(bitmap.width*ratio));canvas.height=Math.max(1,Math.round(bitmap.height*ratio));
    const ctx=canvas.getContext('2d');if(!ctx)throw Error('Fotoğraf işlenemedi.');
    ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
    const compressed=canvas.toDataURL('image/jpeg',0.75);if(compressed.length>650000||!compressed.startsWith('data:image/jpeg;base64,'))throw Error('Fotoğrafı küçültüp yeniden dene.');
    return compressed;
  }finally{bitmap.close()}
}
function clubProfile(){
  return '<section class="club-profile-banner"><div class="club-avatar">'+icon('user')+'</div><div><h1>Mutfak kimliğin</h1><p>E-posta doğrulama altyapısı hazır. Genel profil ve cihazlar arası giriş henüz test aşamasında.</p></div></section>'+(readClubDraft()?'<section class="club-side"><h3>Cihazındaki gönderi taslağı</h3><p>'+esc(readClubDraft().title)+'</p>'+clubNav('compose','Taslağı düzenle')+'</section>':'')+clubLocalProfile().replace('data-go="submit"','data-go="compose"').replace('Kendi tarifimi ekle','Gönderi taslağı hazırla');
}
results=function(){return clubOldResults().split('<section class="extra-panel"><h3>İnternetten daha fazla fikir bul</h3>')[0].replace('data-go="home"','data-go="'+clubSearchOrigin+'"')};
detail=function(id){return clubRecipeDetail(id)
 .replace(/<label class="secondary">Planlayıcıya ekle[\s\S]*?<\/label>/,'')
 .replace(/<button[^>]*data-extra="market-missing"[^>]*>[\s\S]*?<\/button>/g,'')
 .replace(/<button[^>]*data-go="markets"[^>]*>[\s\S]*?<\/button>/g,'')
 .replace(/<a[^>]*href="https:\/\/www\.youtube\.com\/results[^"]*"[^>]*>[\s\S]*?<\/a>/g,'')
 .replace('Malzemeler ve alışveriş','Malzemeler ve paylaşım')};
render=function(){
  lang='tr';
  applySharedPortions();
  const requested=siteRoute();
  const supported=['home','discover','challenge','compose','profile','favorites','results','submit'];
  const route=supported.includes(requested)||requested.startsWith('recipe/')?requested:'home';
  if(['favorites','results','submit'].includes(route)||route.startsWith('recipe/')){clubLegacyRender();return}
  currentRoute=route;if(['home','discover'].includes(route))lastList=route;
  applyPageLanguage();
  document.querySelectorAll('nav [data-go]').forEach(el=>el.setAttribute('aria-current',el.dataset.go===route?'page':'false'));
  const content=route==='home'?clubHome():route==='discover'?clubDiscover():route==='challenge'?'<div class="club-section-head"><h1>Meydan okumalar</h1></div><div id="club-challenge-content">'+clubChallenge()+'</div>':route==='compose'?clubCompose():clubProfile();
  app.innerHTML=content+'<p id="live-status" class="status" role="status">'+esc(notice)+'</p>';
  if(['home','challenge'].includes(route)&&!clubState.requested)void refreshClub();
};
document.addEventListener('click',e=>{if(e.target.closest('[data-club-refresh]'))void refreshClub()});
document.addEventListener('change',async e=>{
  if(e.target.id==='club-kind'){const f=document.getElementById('club-cook-fields');if(f)f.hidden=e.target.value==='question';return}
  if(e.target.id!=='club-photo')return;
  const f=e.target.files?.[0];if(!f)return;const status=document.getElementById('club-photo-status');
  const scope=typeof accountScope==='function'?accountScope():null;clubPhotoBusy=true;clubPhoto='';const preview=document.getElementById('club-photo-preview');if(preview){preview.hidden=true;preview.removeAttribute('src')}
  if(status)status.textContent='Fotoğraf hazırlanıyor…';
  try{const compressed=await clubCompress(f);if(scope!==null&&scope!==accountScope())return;clubPhoto=compressed;if(preview){preview.src=clubPhoto;preview.hidden=false}if(status)status.textContent='Fotoğraf hazır; cihazında kalacak.'}
  catch(err){if(status)status.textContent=String(err.message||'Fotoğraf hazırlanamadı.')}
  finally{if(scope===null||scope===accountScope())clubPhotoBusy=false}
});
document.addEventListener('input',e=>{
  if(!['home','discover'].includes(currentRoute)||!e.target.closest('#search-form'))return;
  const match=/^ingredient([0-2])$/.exec(e.target.name||'');
  if(match)query[Number(match[1])]=String(e.target.value||'').slice(0,60);
});
document.addEventListener('submit',e=>{
  if(e.target.id==='search-form'){if(['home','discover'].includes(currentRoute))clubSearchOrigin=currentRoute;return}
  if(e.target.id!=='club-compose-form')return;
  e.preventDefault();const f=new FormData(e.target),kind=String(f.get('kind')||''),result=document.getElementById('club-draft-status');
  const d={kind,title:String(f.get('title')||'').trim(),story:String(f.get('story')||'').trim(),ingredients:[0,1,2].map(i=>String(f.get('ingredient'+i)||'').trim()),minutes:kind==='cook'?Number(f.get('minutes')):null,difficulty:kind==='cook'?String(f.get('difficulty')||''):'',photo:kind==='cook'?clubPhoto:''};
  if(clubPhotoBusy||!validClubDraft(d)){if(result)result.textContent='Üç farklı malzeme, başlık ve kısa açıklama gir. Tabak taslağında fotoğraf, süre ve zorluk da gerekli.';return}
  try{if(typeof accountStoreDraft==='function')accountStoreDraft(d);else localStorage.setItem(CLUB_DRAFT_KEY,JSON.stringify(d));if(result)result.textContent='Taslak bu cihazda kaydedildi. Henüz yayımlanmadı.'}
  catch{if(result)result.textContent='Taslak kaydedilemedi. Tarayıcı depolama alanını kontrol et.'}
});
const clubNavIcons={home:'home',discover:'search',compose:'plus',challenge:'award',profile:'chef'};
document.querySelectorAll('.club-bottom-nav button[data-go]').forEach(b=>{const span=b.querySelector('span');if(span)span.innerHTML=icon(clubNavIcons[b.dataset.go]);});
render();

// Native disclosure keeps language destinations available without JavaScript.
const siteLanguageMenu=document.getElementById('site-language-menu');
if(siteLanguageMenu){
  const toggle=siteLanguageMenu.querySelector('summary');
  document.addEventListener('click',e=>{
    if(!siteLanguageMenu.open)return;
    if(!siteLanguageMenu.contains(e.target)||e.target.closest?.('.language-popover a'))siteLanguageMenu.open=false;
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&siteLanguageMenu.open){
      siteLanguageMenu.open=false;toggle.focus();e.preventDefault();
    }
  });
  window.addEventListener('hashchange',()=>{siteLanguageMenu.open=false});
}
