// Dependency-free unit and render tests. Run: node test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const dataCode=fs.readFileSync(path.join(__dirname,'recipes.js'),'utf8');
const appCode=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const store=new Map();
function load(hash='',existing=store){
 const elements=new Map(['app','language','year','live-status','search-status'].map(id=>[id,{innerHTML:'',textContent:'',value:'',dataset:{},focus(){}}]));
 const handlers={};const winHandlers={};const location={hash,href:'https://the3in1kitchen.com/'+hash};
 const ctx={localStorage:{getItem:k=>existing.get(k)??null,setItem:(k,v)=>existing.set(k,String(v)),removeItem:k=>existing.delete(k)},document:{documentElement:{},title:'',getElementById:id=>elements.get(id)||null,querySelectorAll:()=>[],querySelector:()=>({content:'',focus(){}}),addEventListener:(k,v)=>{const prior=handlers[k];handlers[k]=e=>{if(prior)prior(e);return v(e)}}},window:{addEventListener:(k,v)=>winHandlers[k]=v,scrollTo(){}},location,CSS:{escape:s=>s},FormData:class{constructor(form){this.form=form}get(k){return this.form.values[k]}},navigator:{clipboard:{writeText:async()=>{}}},URL,console,Date,Math};
 vm.createContext(ctx);vm.runInContext(dataCode,ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'catalog.js'),'utf8'),ctx);vm.runInContext(appCode,ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'config.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'extras.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'icons.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'articles.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'premium.js'),'utf8'),ctx);
 return {ctx,html:()=>elements.get('app').innerHTML,run:s=>vm.runInContext(s,ctx),render:()=>winHandlers.hashchange(),handlers,location,elements};
}
const s=load();
const check=(name,fn)=>{fn();console.log('PASS',name)};
check('at least 122 unique three-ingredient recipes, bilingual titles, quantities and steps',()=>{const d=s.run('({RECIPES,INGREDIENTS})');assert(d.RECIPES.length>=122);assert.equal(new Set(d.RECIPES.map(r=>r.id)).size,d.RECIPES.length);for(const r of d.RECIPES){assert.equal(r.items.length,3);assert.equal(new Set(r.items).size,3);assert(r.items.every(i=>i in d.INGREDIENTS));for(const l of ['tr','en']){assert(r.title[l]);assert.equal(r.qty[l].length,3);assert(r.steps[l].length>=3)}}});
check('home renders 12 recipe cards and a search form',()=>{assert.equal((s.html().match(/class="recipe-card"/g)||[]).length,12);assert(s.html().includes('id="search-form"'))});
check('Turkish search normalizes case, accents and whitespace; full matches first',()=>{s.run('query=[" YUMURTA ","PEYNİR","domates"]');const m=s.run('matching()');assert.equal(m[0].r.id,'domatesli-peynirli-yumurta');assert.equal(m[0].hits,3);assert(m.some(x=>x.hits===2));s.location.hash='#results';s.render();assert(s.html().includes('Tam eşleşen tarifler'));assert(s.html().includes('Eksik malzemeli öneriler'))});
check('English aliases, partial match and no-match cases',()=>{s.run('query=["eggs","cheese","tomatoes"]');assert.equal(s.run('matching()[0].hits'),3);s.run('query=["muz","",""]');assert(s.run('matching()').every(r=>r.missing.length===2));s.run('query=["no-such-ingredient","",""]');assert(s.run('matching().length')>0);assert(s.run('matching().every(x=>x.missing.length===3)'))});
check('untrusted search text is escaped in markup',()=>{s.run('query=["<img src=x onerror=alert(1)>","",""]');s.render();assert(!s.html().includes('<img src=x'));assert(s.html().includes('&lt;img'))});
check('recipe deep links display three ingredients and directions',()=>{s.location.hash='#recipe/domatesli-peynirli-yumurta';s.render();assert(s.html().includes('Domatesli peynirli yumurta'));assert((s.html().match(/<li>/g)||[]).length>=6);assert(s.html().includes('Pişirme modu'))});
check('favorite persists and can be removed',()=>{s.run('toggleFavorite("domatesli-peynirli-yumurta")');const fresh=load('#favorites');assert(fresh.html().includes('Domatesli peynirli yumurta'));fresh.run('toggleFavorite("domatesli-peynirli-yumurta")');assert(fresh.html().includes('Henüz favori tarifin yok.'))});
check('planner day change persists; shopping list has exactly expected ingredients',()=>{s.handlers.change({target:{dataset:{planDay:'0'},value:'domatesli-peynirli-yumurta'}});const fresh=load('#planner');assert(fresh.html().includes('value="domatesli-peynirli-yumurta" selected'));const list=fresh.run('shoppingItems()');assert.equal(list.length,3);assert(list.some(x=>x.includes('Yumurta')));assert(list.some(x=>x.includes('Peynir')));assert(list.some(x=>x.includes('Domates')));fresh.handlers.change({target:{dataset:{planDay:'0'},value:''}});assert.equal(fresh.run('shoppingItems().length'),0)});
check('language change persists and renders translated recipe',()=>{s.handlers.change({target:{id:'language',value:'en',dataset:{}}});const fresh=load('#recipe/domatesli-peynirli-yumurta');assert(fresh.html().includes('Tomato &amp; cheese eggs'));assert.equal(fresh.ctx.document.documentElement.lang,'en')});
check('category filters and surprise navigation',()=>{s.location.hash='#home';s.run('category="dessert";render()');assert((s.html().match(/class="recipe-card"/g)||[]).length>0);s.handlers.click({target:{closest:()=>({dataset:{action:'surprise'}})}});assert(s.location.hash.startsWith('#recipe/'))});
check('broken saved values and invalid route are safe',()=>{const bad=new Map([['the3in1kitchen.v1.favorites','"bad"'],['the3in1kitchen.v1.plan','{"oops":1}'],['the3in1kitchen.v1.lang','"invalid"']]);const fresh=load('#recipe/invalid',bad);assert(fresh.html().includes('Tarif bulunamadı.'));assert.equal(fresh.run('favorites.size'),0);assert.equal(fresh.run('plan.length'),7)});
check('classic pancake search exact match',()=>{s.run('query=["yumurta","un","süt"];diet.clear();');assert(s.run('matching().some(x=>x.r.id==="klasik-krep"&&x.hits===3)'))});
check('combined diet preferences constrain all results',()=>{s.run('diet=new Set(["vegan","gluten","nuts"]);query=["yumurta","süt","un"]');assert(s.run('matching().every(x=>dietOK(x.r)&&!x.r.items.some(i=>animal.has(i)||dairy.has(i)||gluten.has(i)||dietExcluded.nuts.has(i)||i==="egg"||i==="honey"))'));s.run('diet.clear()')});
check('all extra screens render safely',()=>{for(const route of ['markets','scan','daily','profile','submit','guide','chefs']){s.location.hash='#'+route;s.render();assert(s.html().length>300)}})
check('markets link real providers, profile local, image photo and share controls',()=>{s.location.hash='#markets';s.render();assert(s.html().includes('https://getir.com/'));s.location.hash='#recipe/klasik-krep';s.render();assert(s.html().includes('id="meal-photo"'));assert(s.html().includes('https://wa.me/'));assert(s.html().includes('timer-display'));assert(s.html().includes('market-missing'))})
check('photo cards and vector icons replace emoji artwork',()=>{s.location.hash='#home';s.run('category="all";diet.clear();excluded.clear();cuisine="all";lang="tr"');s.render();assert(s.html().includes('food-1.webp'));assert(s.html().includes('line-icon'));assert(s.html().includes('editorial-hero'))});
check('custom personal ingredient exclusions apply to catalog and results',()=>{s.run('excluded.add("egg");query=["yumurta","un","süt"];diet.clear()');assert(s.run('matching().every(x=>!x.r.items.includes("egg"))'));s.run('excluded.clear()')});
check('market retains recipe-specific missing ingredient quantities',()=>{s.run('marketSelection=[{id:"milk",qty:"220 ml"}];marketTitle="Krep"');s.location.hash='#markets';s.render();assert(s.html().includes('220 ml'));assert(s.html().includes('Eksik listesini kopyala'));});
check('approved slogan appears in Turkish and English on home and custom routes',()=>{
 const fresh=load('#home',new Map());
 assert(fresh.html().includes('3 Malzeme,<br><em>Sınırsız İlham.</em>'));
 assert(fresh.ctx.document.title.includes('3 Malzeme, Sınırsız İlham.'));
 fresh.location.hash='#profile';fresh.render();
 assert(fresh.html().includes('E-posta doğrulamalı hesaplar henüz etkin değil.'));
 fresh.handlers.change({target:{id:'language',value:'en',dataset:{}}});
 assert(fresh.ctx.document.title.includes('3 Ingredients, Endless Inspiration.'));
 assert(fresh.html().includes('Email-verified accounts are not yet available.'));
 fresh.location.hash='#home';fresh.render();
 assert(fresh.html().includes('3 Ingredients,<br><em>Endless Inspiration.</em>'));
});
check('static brand metadata and service-worker resource versions agree',()=>{
 const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
 const sw=fs.readFileSync(path.join(__dirname,'sw.js'),'utf8');
 assert(html.includes('3 Malzeme, Sınırsız İlham.'));
 for(const [,asset] of html.matchAll(/(?:src|href)="(\.\/[^"]+\?v=\d+)"/g))assert(sw.includes("'"+asset+"'"),asset);
});
const {loadCatalog,audit,assertCatalog}=require('./content-audit.cjs');
check('catalog audit passes and reports real language coverage',()=>{
 const result=audit(loadCatalog());assert(result.ok,result.errors.join('; '));
 assert(result.summary.recipeCount>=122);assert(result.summary.articleCount>=20);
 assert.deepEqual(result.summary.recipeLocales,['tr','en']);
 assert.deepEqual(result.summary.articleLocales,['tr']);
});
check('audit rejects duplicate IDs, four ingredients, missing translation and invalid article links',()=>{
 const data=loadCatalog(),r=data.RECIPES[0],a=data.ARTICLES[0];
 data.RECIPES=[...data.RECIPES];data.ARTICLES=[...data.ARTICLES];
 data.RECIPES.push({...r,items:[...r.items,'salt'],title:{tr:r.title.tr}});
 data.ARTICLES.push({...a,recipe:'missing-recipe'});
 const result=audit(data);assert(!result.ok);
 for(const message of ['duplicate ID','three distinct','missing en title','unknown linked recipe'])
 assert(result.errors.some(e=>e.includes(message)),message);
 assert.throws(()=>assertCatalog(data),/Content validation failed/);
});
console.log('All 22 checks passed.');
