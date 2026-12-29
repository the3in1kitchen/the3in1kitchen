// Production-script-order tests for the community shell. HTTP responses mocked.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const sources=['recipes','catalog','app','config','backup','extras','icons','articles','premium','club-config','club'];
function load(hash='',options={}){
  const items=new Map(),calls=[],handlers={},winHandlers={},elements=new Map(['app','language','year','live-status','club-draft-status'].map(id=>[id,{innerHTML:'',textContent:'',value:'',dataset:{},focus(){}}]));
  const loc={hash,href:'https://the3in1kitchen.com/'+hash};
  if(options.language)items.set('the3in1kitchen.v1.lang',JSON.stringify(options.language));
  const ctx={localStorage:{getItem:k=>items.get(k)??null,setItem:(k,v)=>items.set(k,String(v)),removeItem:k=>items.delete(k)},document:{documentElement:{},title:'',getElementById:id=>elements.get(id)||null,querySelectorAll:()=>[],querySelector:()=>({content:'',focus(){}}),addEventListener:(k,v)=>{const prior=handlers[k];handlers[k]=e=>{if(prior)prior(e);return v(e)}}},window:{addEventListener:(k,v)=>winHandlers[k]=v,scrollTo(){}},location:loc,CSS:{escape:s=>s},FormData:class{constructor(form){this.form=form}get(k){return this.form.values[k]}},navigator:{clipboard:{writeText:async()=>{}}},URL,URLSearchParams,AbortSignal,console,Date,Math,fetch:async(url,opts)=>{calls.push({url:String(url),opts});if(options.fail)throw Error('network');const data=String(url).includes('/club_challenges')?options.challenges||[]:options.posts||[];return {ok:true,json:async()=>data}}};
  vm.createContext(ctx);
  for(const name of sources)vm.runInContext(fs.readFileSync(name+'.js','utf8'),ctx,{filename:name+'.js'});
  return {items,calls,handlers,ctx,loc,html:()=>elements.get('app').innerHTML,go:route=>{loc.hash='#'+route;winHandlers.hashchange()},run:s=>vm.runInContext(s,ctx),elements};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));
const sampleChallenge={id:'c',slug:'ilk-meydan-okuma',title:'Üç malzemeyle yaratıcı bir tabak',description:'Üç malzemeyle ilham ver.',opens_at:'2027-01-04T06:00:00Z',closes_at:'2027-01-08T20:59:00Z'};
const check=(name,fn)=>{fn();console.log('PASS',name)};
(async()=>{
 const s=load('',{language:'en',challenges:[sampleChallenge]});await settle();
 check('home shows real empty feed and scheduled theme, no invented members or users',()=>{assert(s.html().includes('Henüz yayımlanmış gönderi yok'));assert(s.html().includes('Üç malzemeyle yaratıcı bir tabak'));assert(s.html().includes('Mutfak günlüğü'));assert(s.html().includes('Editörün seçimi'));assert(s.html().includes('id="search-form"'));assert(s.html().indexOf('id="search-form"')<s.html().indexOf('id="club-challenge-content"'));assert(s.html().includes("203 tarifi keşfet"));assert(s.html().includes("40 mutfak makalesi"));assert(!s.html().includes('Yakındaki marketler'));assert(!s.html().includes('Haftalık plan'));assert.equal(s.ctx.document.documentElement.lang,'tr')});
 check('home search submits three ingredients and returns to home',()=>{
   s.handlers.submit({target:{id:'search-form',values:{ingredient0:'Patates',ingredient1:'Havuç',ingredient2:'Tereyağı'}},preventDefault(){}});
   assert.equal(s.loc.hash,'#results');s.go('results');assert(s.html().includes('Tereyağlı patates ve havuç'));assert(s.html().includes('class="back" data-go="home"'));s.go('home');
 });
 const before=s.html();
 s.elements.set('club-challenge-content',{innerHTML:''});s.elements.set('club-feed-content',{innerHTML:''});
 s.handlers.input({target:{name:'ingredient0',value:'Yumurta',closest:()=>true}});
 await s.run('refreshClub()');
 check('refresh leaves search form and typed ingredients intact',()=>{assert.equal(s.html(),before);assert.equal(s.run('query[0]'),'Yumurta');assert(s.elements.get('club-challenge-content').innerHTML.includes('Üç malzemeyle yaratıcı bir tabak'));assert(s.elements.get('club-feed-content').innerHTML.includes('Henüz yayımlanmış gönderi yok'))});
 check('public read requests only, exact HTTPS origin and publishable key, no credentials',()=>{assert.equal(s.calls.length,4);for(const c of s.calls){assert(c.url.startsWith('https://ishzryylfxlbmlbtfaqi.supabase.co/rest/v1/club_'));assert(c.opts.headers.apikey.startsWith('sb_publishable_'));assert(!c.opts.headers.Authorization);assert(!c.opts.body);assert(!c.url.includes('owner_id'));}});
 check('discover keeps catalog, search, pagination and archive',()=>{s.go('discover');assert(s.html().includes('id="search-form"'));assert.equal((s.html().match(/class="recipe-card"/g)||[]).length,12);assert(s.html().includes('Makale arşivi'))});
 check('search results no external AI panel and recipe detail no commercial or planner links',()=>{s.run('query=["yumurta","peynir","domates"]');s.go('results');assert(s.html().includes('Tam eşleşen tarifler'));assert(!s.html().includes('ChatGPT'));s.go('recipe/domatesli-peynirli-yumurta');assert(s.html().includes('Domatesli peynirli yumurta'));assert(!s.html().includes('data-go="markets"'));assert(!s.html().includes('Planlayıcıya ekle'));assert(!s.html().includes('market-missing'))});
 check('retired routes return to club home without deleting stored local plan',()=>{s.items.set('the3in1kitchen.v1.plan','["klasik-krep"]');s.go('markets');assert(s.html().includes('Mutfak günlüğü'));assert.equal(s.items.get('the3in1kitchen.v1.plan'),'["klasik-krep"]');s.go('planner');assert(s.html().includes('Mutfak günlüğü'))});
 check('compose clearly states local-only and displays 3 steps',()=>{s.go('compose');assert(s.html().includes('Topluluğa henüz gönderilmeyecek'));assert(s.html().includes('1. Tabağının fotoğrafı'));assert(s.html().includes('2. Üç malzeme'));assert(s.html().includes('3. Hikâyen veya sorun'))});
 check('question draft validation rejects duplicates and invalid photo, accepts correct draft',()=>{assert(s.run('validClubDraft({kind:"question",title:"Soru",story:"Ne yapayım?",ingredients:["yumurta","süt","ekmek"],minutes:null,difficulty:"",photo:""})'));assert(!s.run('validClubDraft({kind:"question",title:"Soru",story:"Ne yapayım?",ingredients:["yumurta"," YUMURTA ","ekmek"],minutes:null,difficulty:"",photo:""})'));assert(!s.run('validClubDraft({kind:"cook",title:"Tabak",story:"Püf noktam",ingredients:["a","b","c"],minutes:15,difficulty:"easy",photo:"https://example.invalid/a.jpg"})'))});
 check('question submission persists one honest local draft',()=>{const result=s.handlers.submit({target:{id:'club-compose-form',values:{kind:'question',title:'Dolabı kurtar',story:'Üç malzemeyle ne yapabilirim?',ingredient0:'Yumurta',ingredient1:'Lor',ingredient2:'Ekmek'}},preventDefault(){}});assert(JSON.parse(s.items.get('the3in1kitchen.v1.clubDraft')).title==='Dolabı kurtar');assert(s.elements.get('club-draft-status').textContent.includes('Henüz yayımlanmadı'));s.go('profile');assert(s.html().includes('Dolabı kurtar'));assert(s.html().includes('test aşamasında'))});
 const e=load('',{fail:true});await settle();
 check('network failure is distinct from real empty feed',()=>{assert(e.html().includes('Akışa bağlanılamadı'));assert(!e.html().includes('Henüz yayımlanmış gönderi yok'));assert(e.html().includes('Tekrar dene'))});
 const p=load('',{posts:[{kind:'question',title:'<script>alert(1)</script>',story:'<img src=x onerror=alert(1)>',ingredients:['yumurta','lor','ekmek'],club_members:{nickname:'<b>Kullanıcı</b>'},created_at:'2026-12-29T12:00:00Z'}]});await settle();
 check('remote content escaped; public questions render real fields',()=>{assert(p.html().includes('&lt;script&gt;'));assert(p.html().includes('&lt;img src=x'));assert(!p.html().includes('<script>alert'));assert(!p.html().includes('<img src=x'));assert(p.html().includes('Dolabımı kurtar'))});
 check('new nav and PWA asset versions aligned; public key only',()=>{const h=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8'),nav=h.slice(h.indexOf('<header>'),h.indexOf('</nav></header>'));assert(!nav.includes('data-go="markets"'));assert(!nav.includes('data-go="planner"'));assert(!nav.includes('value="en"'));for(const [,file] of h.matchAll(/(?:src|href)="(\.\/[^"]+\?v=\d+)"/g))assert(sw.includes("'"+file+"'"),file);assert(!fs.readFileSync('club-config.js','utf8').includes('sk-'));assert(sw.includes('v17.0-verified-accounts'))});
 console.log('All 13 club checks passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
