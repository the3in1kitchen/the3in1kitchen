'use strict';
// Verified private accounts. Official pinned Supabase client, tab-scoped session.
// Guest data never enters a member account without an explicit import action.
const ACCOUNT_STORAGE_KEY='the3in1kitchen.auth.v1';
const member={user:null,data:null,revision:null,dirty:false,saving:false,conflict:false,error:'',timer:null,epoch:0};
const accountUI={mode:'login',email:'',message:'',busy:false,initializing:true};
const guestRead=read,guestSave=save;
const accountLocalKey=key=>KEY+'member.'+member.user.id+'.'+key;
const accountActive=()=>!!(member.user&&member.data);
const accountScope=()=>accountActive()?'member:'+member.user.id+':'+member.epoch:'guest:'+member.epoch;
let accountClient=null;
const accountBlank=()=>({favorites:[],plan:Array(7).fill(''),cooked:{},dietPreferences:[],excludedIngredients:[],drafts:[],nickname:''});
const accountValidate=data=>validateKitchenBackup(backupEnvelope(data),recipeIds,new Set(Object.keys(INGREDIENTS)));
const accountClone=value=>JSON.parse(JSON.stringify(value));
const accountEmail=value=>{const e=String(value||'').trim().toLowerCase();return e.length<=254&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)?e:''};
const accountPassword=value=>typeof value==='string'&&Array.from(value).length>=6&&/[A-Z]/.test(value)&&/[a-z]/.test(value)&&/[0-9]/.test(value)&&/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?`~]/.test(value)&&new TextEncoder().encode(value).length<=72;
const accountOTP=value=>/^\d{6,10}$/.test(String(value||'').trim());
const accountStatus=()=>member.conflict?'Başka bir cihazdaki değişiklik nedeniyle eşitleme durdu.':member.error|| (member.saving?'Hesabına kaydediliyor…':member.dirty?'Kaydedilmemiş değişiklikler var.':'Hesabınla eşitlendi.');
function accountStatusNow(){
  const msg=document.getElementById('account-sync-status');if(msg)msg.textContent=accountStatus();
  const nav=document.getElementById('account-nav-status');if(nav)nav.textContent=accountActive()?(member.dirty||member.error?'Profilim · !':'Profilim'):'Giriş / Üye ol';
  const retry=document.getElementById('account-sync-retry');if(retry)retry.hidden=!member.dirty||member.conflict||member.saving;
  const conflict=document.getElementById('account-conflict');if(conflict)conflict.hidden=!member.conflict;
}
function accountRefreshProfile(){if(currentRoute==='profile')render();else accountStatusNow()}
function accountLoadGlobals(data){
  favorites=new Set(data.favorites);plan=[...data.plan];cooked=accountClone(data.cooked);
  diet=new Set(data.dietPreferences);excluded=new Set(data.excludedIngredients);drafts=accountClone(data.drafts);
  // Other data stays in an account-specific on-device namespace, never uploaded.
  mealPhotos=safeObject(read('mealPhotos',{}));votes=safeObject(read('votes',{}));views=safeObject(read('views',{}));checks=safeObject(read('checks',{}));
  cuisine=String(read('cuisine','all')||'all');if(!RECIPES.some(r=>r.origin===cuisine))cuisine='all';
  clubPhoto='';clubPhotoBusy=false;if(photoUrl){URL.revokeObjectURL(photoUrl);photoUrl=null}notice='';stepIndex=0;stepRecipe='';
}
function accountGuestData(){
  const out=accountBlank();
  for(const k of BACKUP_KEYS)out[k]=guestRead(k,out[k]);
  try{return accountValidate(out)}catch{
    const clean=accountBlank();clean.favorites=Array.isArray(out.favorites)?out.favorites.filter(x=>recipeIds.has(x)):[];return clean;
  }
}
read=function(key,fallback){
  if(!accountActive()||key==='lang')return guestRead(key,fallback);
  if(BACKUP_KEYS.includes(key))return accountClone(member.data[key]);
  try{const raw=localStorage.getItem(accountLocalKey(key));return raw===null?fallback:JSON.parse(raw)}catch{return fallback}
};
function accountMarkDirty(){member.dirty=true;member.error='';clearTimeout(member.timer);member.timer=setTimeout(()=>void accountFlush(),350);accountStatusNow()}
save=function(key,value){
  if(!accountActive()||key==='lang')return guestSave(key,value);
  if(BACKUP_KEYS.includes(key)){
    try{member.data=accountValidate({...member.data,[key]:accountClone(value)});accountMarkDirty()}catch{member.error='Bu değişiklik geçerli değil; hesaba gönderilmedi.';accountStatusNow()}
  }else{
    try{localStorage.setItem(accountLocalKey(key),JSON.stringify(value))}catch{storageAvailable=false;setNotice('Bu cihazda kayıt yapılamadı.')}
  }
};
function accountStoreLocal(key,data){localStorage.setItem(accountActive()?accountLocalKey(key):KEY+key,JSON.stringify(data))}
function accountStoreDraft(d){accountStoreLocal('clubDraft',d)}
function accountPersistBackup(data){member.data=accountValidate(data);accountMarkDirty()}
const clubIdentity={loaded:false,busy:false,row:null,error:'',message:''};
function resetClubIdentity(){Object.assign(clubIdentity,{loaded:false,busy:false,row:null,error:'',message:''})}
const clubIdentityFields='id,nickname,bio,state,created_at';
function validClubIdentity(r){
 return !!r&&typeof r.id==='string'&&/^[0-9a-f-]{36}$/i.test(r.id)&&typeof r.nickname==='string'&&r.nickname.length>=2&&r.nickname.length<=40&&typeof r.bio==='string'&&r.bio.length<=160&&['pending','approved','rejected'].includes(r.state);
}
async function loadClubIdentity(){
 if(!accountActive()||!accountClient)return;
 const scope=accountScope();clubIdentity.busy=true;clubIdentity.error='';
 try{
  const result=await accountClient.rpc('my_club_member');
  if(scope!==accountScope())return;
  if(result.error||!Array.isArray(result.data)||result.data.length>1||result.data.some(r=>!validClubIdentity(r)))throw Error('identity');
  clubIdentity.row=result.data[0]||null;clubIdentity.loaded=true;
 }catch{if(scope===accountScope()){clubIdentity.loaded=false;clubIdentity.error='Topluluk profilin yüklenemedi. Tekrar dene.'}}
 finally{if(scope===accountScope()){clubIdentity.busy=false;accountRefreshProfile()}}
}
function clubIdentityPanel(){
 const row=clubIdentity.row;
 let content='<h3>Topluluk kimliğin</h3><p>Özel hesabından ayrı, yalnızca onayınla toplulukta kullanılacak takma ad ve kısa açıklama.</p>';
 if(clubIdentity.busy&&!clubIdentity.loaded)return '<section class="club-side">'+content+'<p role="status">Profil sorgulanıyor…</p></section>';
 if(!clubIdentity.loaded)return '<section class="club-side">'+content+'<p role="status">'+esc(clubIdentity.error||'Profil henüz yüklenmedi.')+'</p>'+accountBtn('Yenile','club-identity-refresh')+'</section>';
 if(row&&row.state!=='pending'){
  const approved=row.state==='approved';
  return '<section class="club-side">'+content+'<p><strong>'+esc(row.nickname)+'</strong> · '+(approved?'Onaylandı':'Onaylanmadı')+'</p><p>'+esc(row.bio)+'</p><p class="notice">'+(approved?'Topluluk kimliğin görünür. Gönderi paylaşımı henüz açılmadı.':'Yeniden inceleme için destek adresine ulaşabilirsin.')+'</p>'+accountBtn('Durumu yenile','club-identity-refresh')+'</section>';
 }
 return '<section class="club-side">'+content+(row?'<p class="notice">Onay bekliyor. Başvurun herkese açık değil.</p>':'')+'<form id="club-identity-form"><label>Topluluk takma adı<input name="nickname" minlength="2" maxlength="40" required value="'+esc(row?.nickname||'')+'"></label><label>Kısa tanıtım (isteğe bağlı)<textarea name="bio" maxlength="160" rows="3">'+esc(row?.bio||'')+'</textarea></label><label class="account-consent"><input type="checkbox" name="consent" required> Bu takma ad ve açıklamanın moderatör onayından sonra herkese açık olmasını istiyorum.</label><button class="primary" type="submit" '+(clubIdentity.busy?'disabled':'')+'>'+(row?'Başvuruyu güncelle':'İncelemeye gönder')+'</button></form><p role="status">'+esc(clubIdentity.error||clubIdentity.message)+'</p>'+accountBtn('Durumu yenile','club-identity-refresh')+'</section>';
}
async function submitClubIdentity(e){
 if(e.target.id!=='club-identity-form')return;e.preventDefault();
 if(!accountActive()||!clubIdentity.loaded||clubIdentity.busy||clubIdentity.row&&clubIdentity.row.state!=='pending')return;
 const f=new FormData(e.target),nickname=String(f.get('nickname')||'').trim(),bio=String(f.get('bio')||'').trim();
 if(!f.get('consent')||nickname.length<2||nickname.length>40||bio.length>160||/[\x00-\x1f\x7f]/.test(nickname)){clubIdentity.error='Geçerli takma ad, açıklama ve paylaşım onayı gerekli.';accountRefreshProfile();return}
 const scope=accountScope(),row=clubIdentity.row;clubIdentity.busy=true;clubIdentity.error='';clubIdentity.message='';
 const button=e.target.querySelector?.('button[type="submit"]');if(button)button.disabled=true;
 try{
  const q=accountClient.from('club_members');
  const result=await (row?q.update({nickname,bio}).eq('id',row.id).eq('state','pending'):q.insert({nickname,bio})).select(clubIdentityFields).maybeSingle();
  if(scope!==accountScope())return;
  if(result.error||!validClubIdentity(result.data)||result.data.state!=='pending')throw Error('save');
  clubIdentity.row=result.data;clubIdentity.message='Başvurun kaydedildi. Yayın için moderatör onayı gerekiyor.';
 }catch{if(scope===accountScope())clubIdentity.error='Başvuru kaydedilemedi. Durumu yenileyip tekrar dene.'}
 finally{if(scope===accountScope()){clubIdentity.busy=false;accountRefreshProfile()}}
}
document.addEventListener('submit',submitClubIdentity);
function accountResetMember(){
  resetClubIdentity();
  clearTimeout(member.timer);member.epoch++;member.user=null;member.data=null;member.revision=null;member.dirty=false;member.saving=false;member.conflict=false;member.error='';
  accountLoadGlobals(accountGuestData());accountStatusNow();
}
async function accountGetRow(id){
  const response=await accountClient.from('kitchen_profiles').select('snapshot,revision').eq('user_id',id).maybeSingle();
  if(response.error)throw Error('read');
  if(!response.data)return null;
  if(!Number.isSafeInteger(response.data.revision)||response.data.revision<1)throw Error('revision');
  return {data:accountValidate(response.data.snapshot),revision:response.data.revision};
}
async function accountActivate(){
  const epoch=++member.epoch;
  const u=await accountClient.auth.getUser();
  if(epoch!==member.epoch)return false;
  if(u.error||!u.data.user?.email_confirmed_at){throw Error('verified')}
  const user=u.data.user;
  let row=await accountGetRow(user.id);
  if(!row){
    const first=await accountClient.from('kitchen_profiles').insert({user_id:user.id,snapshot:accountBlank()}).select('snapshot,revision').single();
    if(first.error){
      if(first.error.code!=='23505')throw Error('create');
      row=await accountGetRow(user.id);
      if(!row)throw Error('read');
    }else row={data:accountValidate(first.data.snapshot),revision:first.data.revision};
  }
  if(epoch!==member.epoch)return false;
  if(!Number.isSafeInteger(row.revision)||row.revision<1)throw Error('revision');
  member.user={id:user.id,email:user.email||''};member.data=row.data;member.revision=row.revision;member.dirty=false;member.conflict=false;member.error='';
  accountLoadGlobals(member.data);accountStatusNow();resetClubIdentity();void loadClubIdentity();return true;
}
async function accountFlush(){
  clearTimeout(member.timer);
  if(!accountActive()||!member.dirty||member.saving||member.conflict)return !member.dirty;
  member.saving=true;accountStatusNow();
  const epoch=member.epoch,id=member.user.id,revision=member.revision,newData=accountClone(member.data);
  try{
    const result=await accountClient.from('kitchen_profiles').update({snapshot:newData}).eq('user_id',id).eq('revision',revision).select('revision').maybeSingle();
    if(epoch!==member.epoch)return false;
    if(result.error){member.error='Bağlantı kurulamadı. Değişiklikler bu oturumda bekliyor.';return false}
    if(!result.data){member.conflict=true;member.error='';return false}
    if(!Number.isSafeInteger(result.data.revision)||result.data.revision<=revision){member.error='Eşitleme doğrulanamadı. Tekrar dene.';return false}
    member.revision=result.data.revision;member.dirty=JSON.stringify(member.data)!==JSON.stringify(newData);member.error='';
    if(member.dirty)member.timer=setTimeout(()=>void accountFlush(),350);
    return !member.dirty;
  }catch{if(epoch===member.epoch)member.error='Bağlantı kurulamadı. Değişiklikler bu oturumda bekliyor.';return false}
  finally{if(epoch===member.epoch){member.saving=false;accountStatusNow()}}
}
function accountSessionFlag(on){try{on?sessionStorage.setItem(ACCOUNT_STORAGE_KEY+'.recovery','1'):sessionStorage.removeItem(ACCOUNT_STORAGE_KEY+'.recovery')}catch{}}
function accountRecoveryFlag(){try{return sessionStorage.getItem(ACCOUNT_STORAGE_KEY+'.recovery')==='1'}catch{return false}}
function accountSetMode(mode,msg=''){accountUI.mode=mode;accountUI.message=msg;accountRefreshProfile()}
const accountSafeError=err=>err?.code==='over_email_send_rate_limit'||err?.status===429?'Çok fazla istek gönderildi. Biraz bekleyip tekrar dene.':err?.code==='email_not_confirmed'?'E-posta adresini doğrula. Doğrulama kodu ekranını kullan.':'İşlem tamamlanamadı. Bilgilerini kontrol edip tekrar dene.';
const accountBtn=(label,action,primary=false)=>'<button type="button" class="'+(primary?'primary':'secondary')+'" data-account-action="'+action+'">'+esc(label)+'</button>';
function accountEmailInput(){return '<label>E-posta adresi<input type="email" name="email" autocomplete="email" maxlength="254" required value="'+esc(accountUI.email)+'" placeholder="ornek@eposta.com"></label>'}
function accountPwInput(newPassword){return '<label>'+ (newPassword?'Yeni şifre':'Şifre')+'<input name="password" type="password" autocomplete="'+(newPassword?'new-password':'current-password')+'" '+(newPassword?'minlength="6"':'')+' maxlength="72" required></label>'}
function accountPrivacy(){return '<details class="account-privacy"><summary>Verilerin nasıl kullanılır?</summary><p>E-posta adresin ve şifrenin güvenli özeti Supabase Auth tarafından hesap doğrulama ve giriş için işlenir. Doğrulama ve sıfırlama e-postaları Resend ile gönderilir. Favorilerin, pişirme geçmişin, takma adın, tercihlerin ve tarif taslakların hesabına özel kaydedilir. Fotoğraflar, kişisel yorumlar ve topluluk taslağı bu cihazda kalır; e-posta adresin topluluğa açıklanmaz. Oturumu tarayıcı sekmesi açık olduğu sürece saklarız. Hesap/veri silme ve destek talepleri için <a href="mailto:the3in1kitchen@gmail.com">the3in1kitchen@gmail.com</a>.</p></details>'}
function accountForm(){
  const m=accountUI.mode,labels={login:'Giriş yap',signup:'Üye ol',verify:'E-postanı doğrula',forgot:'Şifremi unuttum',recovery:'Sıfırlama kodu',newpass:'Yeni şifre belirle'},code=m==='verify'||m==='recovery';
  if(!accountClient||accountUI.initializing)return '<section class="account-card"><h2>Hesabım</h2><p role="status">'+(accountUI.initializing?'Üyelik bağlantısı hazırlanıyor…':'Üyelik hizmeti şu anda kullanılamıyor. Tarifleri misafir olarak keşfedebilirsin.')+'</p></section>';
  return '<section class="account-card"><h2>'+labels[m]+'</h2><p>'+ (m==='login'?'Favorilerine her cihazdan ulaş.':m==='signup'?'Ücretsiz mutfak hesabını oluştur. En az 6 karakter: büyük harf, küçük harf, rakam ve sembol içeren benzersiz şifre seç.':code?'E-postana gönderilen tek kullanımlık kodu gir. Gelen kutusu ve spam klasörünü kontrol et.':m==='forgot'?'E-posta adresine şifre sıfırlama kodu iste.':'En az 6 karakter: büyük harf, küçük harf, rakam ve sembol içeren yeni şifre belirle.')+'</p><form id="account-form" data-mode="'+m+'">'+(m==='newpass'?'':accountEmailInput())+(['login','signup','newpass'].includes(m)?accountPwInput(m!=='login'):'')+(code?'<label>Doğrulama kodu<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required></label>':'')+((m==='signup'||m==='newpass')?'<label>Şifreyi tekrar gir<input name="confirmation" type="password" autocomplete="new-password" minlength="6" maxlength="72" required></label>':'')+(m==='signup'?'<label class="account-consent"><input type="checkbox" name="privacy" required> Verilerimin aşağıda açıklandığı şekilde hesap hizmeti için kullanılacağını anladım.</label>':'')+'<button class="primary" type="submit" '+(accountUI.busy?'disabled':'')+'>'+esc(labels[m])+'</button></form><p class="status" role="status" id="account-message">'+esc(accountUI.message)+'</p><div class="account-link-row">'+(m==='login'?accountBtn('Ücretsiz üye ol','signup')+accountBtn('Şifremi unuttum','forgot')+accountBtn('E-posta kodum var','verify')+accountBtn('Sıfırlama kodum var','recovery'):m==='verify'?accountBtn('Kodu tekrar gönder','resend')+accountBtn('Giriş ekranı','login'):m==='recovery'?accountBtn('Yeni kod iste','forgot')+accountBtn('Giriş ekranı','login'):m==='newpass'?accountBtn('Vazgeç ve çık','cancel-recovery'):accountBtn('Giriş ekranı','login'))+'</div>'+accountPrivacy()+'</section>';
}
function accountProfile(){
 const draft=readClubDraft(),name=String(read('nickname','')||'').slice(0,40),active=accountActive();
 const summary='<section class="club-side"><h2>'+ (active?'Mutfak kimliğin':'Misafir mutfağın')+'</h2><p>'+ (active?'Bu istatistikler özel hesabına aittir.':'Bu cihazdaki misafir verilerin hesap verilerinden ayrı tutulur.')+'</p><form id="profile-form"><label>Takma ad<input name="nickname" maxlength="40" value="'+esc(name)+'" placeholder="Mutfak adın"></label><button class="secondary">Kaydet</button></form><div class="stat-grid"><div><strong>'+favorites.size+'</strong>Favori</div><div><strong>'+Object.keys(cooked).length+'</strong>Pişirilen</div><div><strong>'+drafts.length+'</strong>Tarif taslağı</div></div><div class="tool-row">'+clubNav('favorites','Favoriler')+clubNav('compose','Gönderi taslağı hazırla')+'</div>'+ (draft?'<p>Cihazındaki gönderi taslağı: '+esc(draft.title)+'</p>':'')+'</section>';
 if(!active)return accountForm()+(accountRecoveryFlag()||accountUI.mode==='newpass'?'':summary+backupPanel());
 return '<section class="account-card"><div class="club-profile-banner"><div class="club-avatar">'+icon('user')+'</div><div><h1>'+esc(name||'Mutfak kimliğin')+'</h1><p>'+esc(member.user.email)+' · E-posta doğrulandı</p></div></div><p id="account-sync-status" role="status">'+esc(accountStatus())+'</p><button class="secondary" id="account-sync-retry" type="button" data-account-action="sync" '+(!member.dirty||member.conflict?'hidden':'')+'>Tekrar eşitle</button><div id="account-conflict" '+(!member.conflict?'hidden':'')+'><p>Bu cihazdaki değişiklikleri yedekleyebilirsin. Daha yeni bulut sürümünü yüklemek bekleyen değişiklikleri kaldırır.</p>'+accountBtn('Bulut sürümünü yükle','reload')+'</div><p class="status" role="status">'+esc(accountUI.message)+'</p><div class="account-link-row">'+accountBtn('Misafir favorilerimi içe aktar','import-guest')+accountBtn('Çıkış yap','logout')+'</div>'+accountPrivacy()+'</section>'+clubIdentityPanel()+summary+backupPanel()+'<section class="club-side"><h3>Beslenme tercihlerin</h3>'+dietBar()+'</section>';
}
clubProfile=accountProfile;
const accountPreviousRender=render;
render=function(){accountPreviousRender();accountStatusNow()};
async function accountSubmit(e){
 const form=e.target;if(form.id!=='account-form')return;e.preventDefault();
 if(accountUI.busy||!accountClient)return;
 const mode=form.dataset.mode;if(mode!==accountUI.mode)return;
 const f=new FormData(form),email=accountEmail(f.get('email')),password=String(f.get('password')||''),code=String(f.get('code')||'').trim();
 if(mode!=='newpass'&&!email){accountUI.message='Geçerli e-posta adresi gir.';accountRefreshProfile();return}
 if(mode!=='newpass')accountUI.email=email;
 if((mode==='signup'||mode==='newpass')&&(!accountPassword(password)||password!==String(f.get('confirmation')||''))){accountUI.message='Şifre en az 6 karakter, büyük harf, küçük harf, rakam ve sembol içermeli; iki alan eşleşmeli.';accountRefreshProfile();return}
 if(mode==='signup'&&!f.get('privacy'))return;
 if((mode==='verify'||mode==='recovery')&&!accountOTP(code)){accountUI.message='E-postandaki geçerli sayısal kodu gir.';accountRefreshProfile();return}
 accountUI.busy=true;accountUI.message='İşlem sürüyor…';const button=form.querySelector?.('button[type="submit"]');if(button)button.disabled=true;const status=document.getElementById('account-message');if(status)status.textContent=accountUI.message;
 // Do not retain password or OTP in UI state, URLs or storage.
 try{
  let response;
  if(mode==='signup'){
    response=await accountClient.auth.signUp({email,password});if(response.error)throw response.error;
    if(response.data.session){await accountClient.auth.signOut();throw Error('verification required')}
    accountUI.mode='verify';accountUI.message='Kod isteği gönderildi. E-postanı kontrol et.';
  }else if(mode==='verify'){
    response=await accountClient.auth.verifyOtp({email,token:code,type:'signup'});if(response.error)throw response.error;
    await accountActivate();accountUI.mode='login';accountUI.message='E-posta doğrulandı. Mutfağına hoş geldin!';
  }else if(mode==='login'){
    response=await accountClient.auth.signInWithPassword({email,password});if(response.error)throw response.error;
    accountSessionFlag(false);await accountActivate();accountUI.message='Hoş geldin!';
  }else if(mode==='forgot'){
    response=await accountClient.auth.resetPasswordForEmail(email);if(response.error)throw response.error;
    accountUI.mode='recovery';accountUI.message='Adres uygunsa sıfırlama kodu gönderildi.';
  }else if(mode==='recovery'){
    accountSessionFlag(true);response=await accountClient.auth.verifyOtp({email,token:code,type:'recovery'});
    if(response.error){accountSessionFlag(false);throw response.error}
    if(!response.data.session)throw Error('recovery session');
    accountUI.mode='newpass';accountUI.message='Kod doğrulandı. Yeni şifreni belirle.';
  }else if(mode==='newpass'){
    if(!accountRecoveryFlag())throw Error('recovery');
    response=await accountClient.auth.updateUser({password});if(response.error)throw response.error;
    const out=await accountClient.auth.signOut({scope:'global'});if(out.error)throw out.error;
    accountSessionFlag(false);accountResetMember();accountUI.mode='login';accountUI.message='Şifren yenilendi. Yeni şifrenle giriş yap.';
  }
 }catch(error){
   if(mode==='login'||mode==='verify'){try{await accountClient.auth.signOut({scope:'local'})}catch{}if(accountActive())accountResetMember()}
   accountUI.message=accountSafeError(error);
 }finally{accountUI.busy=false;accountRefreshProfile()}
}
async function accountAction(e){
 const target=e.target.closest?.('[data-account-action]');if(!target||accountUI.busy||!accountClient)return;
 const a=target.dataset.accountAction;
 if(a==='club-identity-refresh'){if(!clubIdentity.busy)await loadClubIdentity();return}
 if(['login','signup','verify','forgot','recovery'].includes(a)){accountSetMode(a);return}
 accountUI.busy=true;
 try{
  if(a==='resend'){
    const email=accountEmail(document.querySelector('#account-form input[name="email"]')?.value||accountUI.email);
    if(!email){accountUI.message='Önce e-posta adresini yaz.';return}
    accountUI.email=email;const res=await accountClient.auth.resend({type:'signup',email});if(res.error)throw res.error;accountUI.message='Kod isteği gönderildi.';
  }else if(a==='cancel-recovery'){
    const out=await accountClient.auth.signOut({scope:'local'});if(out.error)throw out.error;
    accountSessionFlag(false);accountResetMember();accountUI.mode='login';accountUI.message='Şifre yenileme iptal edildi.';
  }else if(a==='sync'){await accountFlush();}
  else if(a==='import-guest'&&accountActive()){
    const guest=accountGuestData();member.data=accountValidate({...member.data,favorites:[...new Set([...member.data.favorites,...guest.favorites])]});favorites=new Set(member.data.favorites);accountMarkDirty();accountUI.message='Misafir favorilerin birleştirildi. Diğer misafir verilerin ayrı kaldı.';
  }else if(a==='reload'&&accountActive()&&member.conflict){
    if(!window.confirm('Bekleyen değişiklikler kaldırılacak. Buluttaki son sürümü yüklemek istiyor musun?'))return;
    const row=await accountGetRow(member.user.id);if(!row)throw Error('read');
    member.data=row.data;member.revision=row.revision;member.dirty=false;member.conflict=false;member.error='';accountLoadGlobals(member.data);accountUI.message='Bulut sürümü yüklendi.';
  }else if(a==='logout'&&accountActive()){
    if(member.saving){accountUI.message='Eşitleme bitince tekrar çıkış yap.';return}
    if(member.dirty&&!(await accountFlush())){
      if(!window.confirm('Eşitlenmemiş değişikliklerin var. Bunları kaybetmeden çıkmak için önce yedeğini indir. Yine de çıkmak istiyor musun?'))return;
    }
    const out=await accountClient.auth.signOut({scope:'local'});if(out.error)throw out.error;
    accountSessionFlag(false);accountResetMember();accountUI.mode='login';accountUI.email='';accountUI.message='Oturum kapatıldı. Misafir mutfağın ayrı kaldı.';
  }
 }catch(error){accountUI.message=accountSafeError(error)}
 finally{accountUI.busy=false;accountRefreshProfile()}
}
document.addEventListener('submit',accountSubmit);
document.addEventListener('click',accountAction);
window.addEventListener('beforeunload',e=>{if(accountActive()&&member.dirty){e.preventDefault();e.returnValue=''}});
async function accountInit(){
 try{
  if(typeof supabase==='undefined'||location.protocol!=='https:'||CLUB_BACKEND.url!==CLUB_ORIGIN||!CLUB_BACKEND.key.startsWith('sb_publishable_'))throw Error('unavailable');
  // Session scoped to this browser tab. Direct code entry avoids sensitive URL tokens.
  accountClient=supabase.createClient(CLUB_BACKEND.url,CLUB_BACKEND.key,{auth:{persistSession:true,storage:sessionStorage,storageKey:ACCOUNT_STORAGE_KEY,autoRefreshToken:true,detectSessionInUrl:false,flowType:'pkce'}});
  accountClient.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'&&accountActive()){accountResetMember();accountRefreshProfile()}});
  const initial=await accountClient.auth.getSession();
  if(initial.error)throw initial.error;
  if(initial.data.session){
    if(accountRecoveryFlag()){accountUI.mode='newpass';accountUI.message='Yeni şifreni belirle.'}
    else await accountActivate();
  }else accountSessionFlag(false);
 }catch{if(accountClient){try{await accountClient.auth.signOut({scope:'local'})}catch{}}accountResetMember();accountUI.message='Hesap bağlantısı kurulamadı. Yeniden giriş yapabilirsin.'}
 finally{accountUI.initializing=false;accountRefreshProfile()}
}
void accountInit();

