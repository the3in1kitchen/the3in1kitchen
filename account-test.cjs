// Mocked SDK/browser integration, plus pinned dependency and cache checks.
// Actual OTP and REST persistence exercised separately against hosted test account.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const guestFavorite='domatesli-peynirli-yumurta',memberFavorite='patates-havuc-tereyagi';
const key='the3in1kitchen.v1.',uid='41b84e0b-5c45-4269-a910-111111111111';
const blank=()=>({favorites:[],plan:Array(7).fill(''),cooked:{},dietPreferences:[],excludedIngredients:[],drafts:[],nickname:''});
function setup(){
 const rows=new Map(),local=new Map([[key+'favorites',JSON.stringify([guestFavorite])],[key+'nickname',JSON.stringify('Misafir')]]),session=new Map(),callbacks={},handlers={},windows={},calls=[],elements=new Map(['app','year','language','account-nav-status','live-status','account-sync-status','account-message','club-draft-status','account-sync-retry','account-conflict'].map(id=>[id,{innerHTML:'',textContent:'',value:'',focus(){},dataset:{}}]));
 const storage=m=>({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)});
 let authUser=null,recovering=false;const user={id:uid,email:'test@example.test',email_confirmed_at:'2026-12-29T10:00:00Z'};
 function authEvent(event){callbacks.auth?.(event,authUser?{user:authUser}:null)}
 const auth={
  getSession:async()=>({data:{session:authUser?{user:authUser}:null},error:null}),
  getUser:async()=>({data:{user:authUser},error:null}),
  onAuthStateChange:fn=>{callbacks.auth=fn;return {}},
  signUp:async({email,password})=>{calls.push(['signup',email,password.length]);return {data:{session:null,user:{email}},error:null}},
  verifyOtp:async({email,token,type})=>{calls.push(['verify',email,token.length,type]);authUser=user;recovering=type==='recovery';authEvent('SIGNED_IN');return {data:{session:{user},user},error:null}},
  signInWithPassword:async({email})=>{calls.push(['login',email]);authUser=user;authEvent('SIGNED_IN');return {data:{session:{user},user},error:null}},
  signOut:async()=>{authUser=null;authEvent('SIGNED_OUT');return {error:null}},
  resetPasswordForEmail:async email=>{calls.push(['reset',email]);return {error:null}},
  updateUser:async()=>{assert(recovering);calls.push(['password-change']);return {error:null}},
  resend:async()=>({error:null})
 };
 class Query{
  constructor(){this.ids={};this.action='read';this.value=null}
  select(){return this}eq(k,v){this.ids[k]=v;return this}insert(v){this.action='insert';this.value=v;return this}update(v){this.action='update';this.value=v;return this}
  async single(){return this.maybeSingle()}
  async maybeSingle(){
   if(!authUser)return {error:{code:'42501'},data:null};
   const id=this.value?.user_id||this.ids.user_id;assert.equal(id,authUser.id);
   if(this.action==='insert'){if(rows.has(id))return {error:{code:'23505'}};rows.set(id,{snapshot:JSON.parse(JSON.stringify(this.value.snapshot)),revision:1})}
   if(this.action==='update'){const old=rows.get(id);if(!old||old.revision!==this.ids.revision)return {error:null,data:null};rows.set(id,{snapshot:JSON.parse(JSON.stringify(this.value.snapshot)),revision:old.revision+1})}
   return {data:rows.has(id)?JSON.parse(JSON.stringify(rows.get(id))):null,error:null}
  }
 }
 const identities=new Map();
 class ClubQuery {
  constructor(){this.action='read';this.filters={};this.value=null}
  insert(v){this.action='insert';this.value=v;return this}
  update(v){this.action='update';this.value=v;return this}
  eq(k,v){this.filters[k]=v;return this}
  select(fields){assert.equal(fields,'id,nickname,bio,state,created_at');return this}
  async maybeSingle(){
   if(!authUser)return {error:{code:'42501'},data:null};
   const old=identities.get(authUser.id);
   if(this.action==='insert'){assert(!old);assert.deepEqual(Object.keys(this.value).sort(),['bio','nickname']);identities.set(authUser.id,{id:'00000000-0000-4000-9000-000000000001',nickname:this.value.nickname,bio:this.value.bio,state:'pending',created_at:'2026-12-29T12:00:00Z'})}
   else if(this.action==='update'){assert.equal(this.filters.id,old.id);assert.equal(this.filters.state,'pending');if(old.state!=='pending')return {data:null,error:null};Object.assign(old,this.value)}
   return {data:identities.get(authUser.id)||null,error:null};
  }
 }
 const client={auth,async rpc(name){assert.equal(name,'my_club_member');return authUser?{data:identities.has(authUser.id)?[identities.get(authUser.id)]:[],error:null}:{data:null,error:{code:'42501'}}},from(name){if(name==='club_members')return new ClubQuery();assert.equal(name,'kitchen_profiles');return new Query()}};
 const loc={hash:'#profile',href:'https://the3in1kitchen.com/#profile',protocol:'https:'};
 const ctx={localStorage:storage(local),sessionStorage:storage(session),location:loc,document:{documentElement:{},title:'',getElementById:id=>elements.get(id)||null,querySelectorAll:()=>[],querySelector:()=>({content:'',focus(){}}),addEventListener:(k,v)=>{const prior=handlers[k];handlers[k]=e=>{if(prior)prior(e);return v(e)}}},window:{addEventListener:(k,v)=>windows[k]=v,scrollTo(){},confirm:()=>true},CSS:{escape:s=>s},FormData:class{constructor(form){this.form=form}get(k){return this.form.values[k]}},navigator:{clipboard:{writeText:async()=>{}}},URL,URLSearchParams,AbortSignal,TextEncoder,console,Date,Math,setTimeout:()=>1,clearTimeout(){},fetch:async()=>({ok:true,json:async()=>[]}),supabase:{createClient(url,k,options){assert(url.startsWith('https://'));assert(k.startsWith('sb_publishable_'));assert.equal(options.auth.storage,ctx.sessionStorage);assert.equal(options.auth.detectSessionInUrl,false);assert.equal(options.auth.flowType,'pkce');return client}}};
 vm.createContext(ctx);
 for(const name of ['recipes','catalog','app','config','backup','extras','icons','articles','premium','club-config','club','account'])vm.runInContext(fs.readFileSync(name+'.js','utf8'),ctx,{filename:name+'.js'});
 const run=s=>vm.runInContext(s,ctx);
 return {local,session,rows,identities,calls,run,html:()=>elements.get('app').innerHTML,submit:values=>handlers.submit({target:{id:'account-form',dataset:{mode:run('accountUI.mode')},values,querySelector:()=>({disabled:false})},preventDefault(){}}),action:action=>handlers.click({target:{closest:q=>q==='[data-account-action]'?{dataset:{accountAction:action}}:null}})};
}
const settle=()=>new Promise(r=>setImmediate(r));
(async()=>{
 const s=setup();await settle();
 assert(s.html().includes('Ücretsiz üye ol'));assert(s.html().includes('Sıfırlama kodum var'));assert(s.run("accountPassword('Aa1!bc')"));assert(!s.run("accountPassword('aa1!bc')"));assert(!s.run("accountPassword('AA1!BC')"));assert(!s.run("accountPassword('Aa1234')"));assert(!s.run("accountPassword('Aa1!b')"));assert(s.html().includes('Misafir mutfağın'));console.log('PASS guest UI and isolated guest state');
 s.run("accountSetMode('signup')");await s.submit({email:'test@example.test',password:'123',confirmation:'123',privacy:'on'});assert.equal(s.calls.length,0);console.log('PASS weak password rejected');
 await s.submit({email:'test@example.test',password:'Long-example-1!',confirmation:'Long-example-1!',privacy:'on'});assert.equal(s.run('accountUI.mode'),'verify');assert(!s.run('accountActive()'));assert(s.html().includes('E-postanı doğrula'));console.log('PASS signup requires verification, 8-digit input supported');
 await s.submit({email:'test@example.test',code:'12345678'});assert(s.run('accountActive()'));assert(s.html().includes('E-posta doğrulandı'));assert.equal(s.run('favorites.size'),0);assert.equal(s.rows.size,1);assert.equal(JSON.parse(s.local.get(key+'favorites'))[0],guestFavorite);console.log('PASS verified account creates private blank snapshot; guest untouched');
 await settle();assert(s.html().includes('Topluluk kimliğin'));assert(s.html().includes('İncelemeye gönder'));assert.equal(s.identities.size,0);
 const clubSubmit=(values)=>s.run("submitClubIdentity({target:{id:'club-identity-form',values:"+JSON.stringify(values)+",querySelector:()=>({disabled:false})},preventDefault(){}})");
 await clubSubmit({nickname:'Ornek Şef',bio:'Mutfak meraklısı'});assert.equal(s.identities.size,0);console.log('PASS social profile requires explicit separate consent');
 await clubSubmit({nickname:'Ornek Şef',bio:'Mutfak meraklısı',consent:'on'});assert.equal(s.identities.get(uid).state,'pending');assert(s.html().includes('Onay bekliyor'));assert(!s.html().includes('Topluluk kimliğin görünür'));console.log('PASS public identity submission is pending only');
 await clubSubmit({nickname:'Yeni Şef',bio:'<script>no</script>',consent:'on'});assert.equal(s.identities.get(uid).nickname,'Yeni Şef');assert(s.html().includes('&lt;script&gt;no&lt;/script&gt;'));console.log('PASS editable pending identity, escaped text');
 s.identities.get(uid).state='approved';await s.run('loadClubIdentity()');assert(s.html().includes('Onaylandı'));assert(!s.html().includes('club-identity-form'));assert(s.html().includes('Gönderi paylaşımı henüz açılmadı'));console.log('PASS approved identity cannot self-edit; publishing remains disabled');
 s.run("toggleFavorite('"+memberFavorite+"')");await s.run('accountFlush()');assert.deepEqual(s.rows.get(uid).snapshot.favorites,[memberFavorite]);assert.equal(s.rows.get(uid).revision,2);assert.equal(JSON.parse(s.local.get(key+'favorites'))[0],guestFavorite);console.log('PASS member save revision and guest isolation');
 s.run("save('nickname','Şef')");await s.run('accountFlush()');assert.equal(s.rows.get(uid).snapshot.nickname,'Şef');
 s.run("accountStoreLocal('mealPhotos',{sample:'data:image/jpeg;base64,abc'})");assert(s.local.has(key+'member.'+uid+'.mealPhotos'));assert(!s.local.has(key+'mealPhotos'));console.log('PASS local-only photo namespace and private nickname');
 await s.action('import-guest');await s.run('accountFlush()');assert.equal(s.rows.get(uid).snapshot.favorites.length,2);console.log('PASS explicit guest favorites import');
 const external=s.rows.get(uid);s.rows.set(uid,{snapshot:{...external.snapshot,nickname:'Diğer cihaz'},revision:external.revision+1});s.run("save('nickname','Bu cihaz')");await s.run('accountFlush()');assert(s.run('member.conflict'));assert.equal(s.rows.get(uid).snapshot.nickname,'Diğer cihaz');await s.action('reload');assert.equal(s.run("read('nickname','')"),'Diğer cihaz');console.log('PASS multi-device stale revision rejected and explicit refresh');
 await s.action('logout');assert(!s.run('accountActive()'));assert.equal(s.run('favorites.size'),1);assert(s.run("favorites.has('"+guestFavorite+"')"));assert.equal(s.run("read('nickname','')"),'Misafir');assert(!s.run("read('mealPhotos',{}).sample"));assert(!s.run('clubIdentity.loaded'));assert.equal(s.run('clubIdentity.row'),null);assert(!s.html().includes('Yeni Şef'));console.log('PASS logout restores guest and clears account state');
 await s.submit({email:'test@example.test',password:'Long-example-1!'});assert(s.run('accountActive()'));assert.equal(s.run('favorites.size'),2);await settle();assert(s.html().includes('Onaylandı'));console.log('PASS second login restores cloud favorites and own identity');
 await s.action('logout');s.run("accountSetMode('forgot')");await s.submit({email:'test@example.test'});assert.equal(s.run('accountUI.mode'),'recovery');await s.submit({email:'test@example.test',code:'87654321'});assert.equal(s.run('accountUI.mode'),'newpass');assert(!s.run('accountActive()'));await s.submit({password:'New-example-2!',confirmation:'New-example-2!'});assert.equal(s.run('accountUI.mode'),'login');assert(!s.run('accountRecoveryFlag()'));assert(s.calls.some(c=>c[0]==='password-change'));console.log('PASS recovery code, new password, sign out');
 const h=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
 assert(h.includes('Content-Security-Policy'));assert(h.includes('no-referrer'));assert(h.includes('supabase-2.121.0.js?v=19'));assert(sw.includes("'./account.js?v=19'"));assert(sw.includes("if(url.search||!root)return"));
 const sha=crypto.createHash('sha256').update(fs.readFileSync('vendor/supabase-2.121.0.js')).digest('hex');assert.equal(sha,'4ec3b7e87b1e41c3b11e62ff3a5a066bb8f35cc18a9f06ea97e03ed58952b782');console.log('PASS pinned SDK checksum and CSP / cache safeguards');
 console.log('All 16 account checks passed.');
})().catch(e=>{console.error(e);process.exitCode=1});

