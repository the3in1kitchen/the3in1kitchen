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
 const ctx={localStorage:{getItem:k=>existing.get(k)??null,setItem:(k,v)=>existing.set(k,String(v)),removeItem:k=>existing.delete(k)},document:{documentElement:{},title:'',getElementById:id=>elements.get(id)||null,querySelectorAll:()=>[],querySelector:()=>({content:'',focus(){}}),addEventListener:(k,v)=>handlers[k]=v},window:{addEventListener:(k,v)=>winHandlers[k]=v,scrollTo(){}},location,CSS:{escape:s=>s},FormData:class{constructor(form){this.form=form}get(k){return this.form.values[k]}},navigator:{clipboard:{writeText:async()=>{}}},URL,console,Date,Math};
 vm.createContext(ctx);vm.runInContext(dataCode+'\n'+appCode,ctx);
 return {ctx,html:()=>elements.get('app').innerHTML,run:s=>vm.runInContext(s,ctx),render:()=>winHandlers.hashchange(),handlers,location,elements};
}
const s=load();
const check=(name,fn)=>{fn();console.log('PASS',name)};
check('24 unique three-ingredient recipes, bilingual titles, quantities and steps',()=>{const d=s.run('({RECIPES,INGREDIENTS})');assert.equal(d.RECIPES.length,24);assert.equal(new Set(d.RECIPES.map(r=>r.id)).size,24);for(const r of d.RECIPES){assert.equal(r.items.length,3);assert.equal(new Set(r.items).size,3);assert(r.items.every(i=>i in d.INGREDIENTS));for(const l of ['tr','en']){assert(r.title[l]);assert.equal(r.qty[l].length,3);assert(r.steps[l].length>=3)}}});
check('home renders 24 recipe cards and a search form',()=>{assert.equal((s.html().match(/class="recipe-card"/g)||[]).length,24);assert(s.html().includes('id="search-form"'))});
check('Turkish search normalizes case, accents and whitespace; full matches first',()=>{s.run('query=[" YUMURTA ","PEYNİR","domates"]');const m=s.run('matching()');assert.equal(m[0].r.id,'domatesli-peynirli-yumurta');assert.equal(m[0].hits,3);assert(m.some(x=>x.hits===2));s.location.hash='#results';s.render();assert(s.html().includes('Tam eşleşen tarifler'));assert(s.html().includes('Eksik malzemeli öneriler'))});
check('English aliases, partial match and no-match cases',()=>{s.run('query=["eggs","cheese","tomatoes"]');assert.equal(s.run('matching()[0].hits'),3);s.run('query=["muz","",""]');assert(s.run('matching()').every(r=>r.missing.length===2));s.run('query=["no-such-ingredient","",""]');assert.equal(s.run('matching().length'),0)});
check('untrusted search text is escaped in markup',()=>{s.run('query=["<img src=x onerror=alert(1)>","",""]');s.render();assert(!s.html().includes('<img src=x'));assert(s.html().includes('&lt;img'))});
check('recipe deep links display three ingredients and directions',()=>{s.location.hash='#recipe/domatesli-peynirli-yumurta';s.render();assert(s.html().includes('Domatesli peynirli yumurta'));assert.equal((s.html().match(/<li>/g)||[]).length,6)});
check('favorite persists and can be removed',()=>{s.run('toggleFavorite("domatesli-peynirli-yumurta")');const fresh=load('#favorites');assert(fresh.html().includes('Domatesli peynirli yumurta'));fresh.run('toggleFavorite("domatesli-peynirli-yumurta")');assert(fresh.html().includes('Henüz favori tarifin yok.'))});
check('planner day change persists; shopping list has exactly expected ingredients',()=>{s.handlers.change({target:{dataset:{planDay:'0'},value:'domatesli-peynirli-yumurta'}});const fresh=load('#planner');assert(fresh.html().includes('value="domatesli-peynirli-yumurta" selected'));const list=fresh.run('shoppingItems()');assert.equal(list.length,3);assert(list.some(x=>x.includes('Yumurta')));assert(list.some(x=>x.includes('Peynir')));assert(list.some(x=>x.includes('Domates')));fresh.handlers.change({target:{dataset:{planDay:'0'},value:''}});assert.equal(fresh.run('shoppingItems().length'),0)});
check('language change persists and renders translated recipe',()=>{s.handlers.change({target:{id:'language',value:'en',dataset:{}}});const fresh=load('#recipe/domatesli-peynirli-yumurta');assert(fresh.html().includes('Tomato &amp; cheese eggs'));assert.equal(fresh.ctx.document.documentElement.lang,'en')});
check('category filters and surprise navigation',()=>{s.location.hash='#home';s.run('category="dessert";render()');assert.equal((s.html().match(/class="recipe-card"/g)||[]).length,5);s.handlers.click({target:{closest:()=>({dataset:{action:'surprise'}})}});assert(s.location.hash.startsWith('#recipe/'))});
check('broken saved values and invalid route are safe',()=>{const bad=new Map([['the3in1kitchen.v1.favorites','"bad"'],['the3in1kitchen.v1.plan','{"oops":1}'],['the3in1kitchen.v1.lang','"invalid"']]);const fresh=load('#recipe/invalid',bad);assert(fresh.html().includes('Tarif bulunamadı.'));assert.equal(fresh.run('favorites.size'),0);assert.equal(fresh.run('plan.length'),7)});
console.log('All 11 checks passed.');
