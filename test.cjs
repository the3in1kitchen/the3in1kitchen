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
 vm.createContext(ctx);vm.runInContext(dataCode,ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'catalog.js'),'utf8'),ctx);vm.runInContext(appCode,ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'config.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'backup.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'extras.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'icons.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'articles.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'premium.js'),'utf8'),ctx);
 return {ctx,html:()=>elements.get('app').innerHTML,run:s=>vm.runInContext(s,ctx),render:()=>winHandlers.hashchange(),handlers,location,elements};
}
const s=load();
let passed=0;
const check=(name,fn)=>{fn();passed++;console.log('PASS',name)};
check('at least 122 unique three-ingredient recipes, bilingual titles, quantities and steps',()=>{const d=s.run('({RECIPES,INGREDIENTS})');assert(d.RECIPES.length>=122);assert.equal(new Set(d.RECIPES.map(r=>r.id)).size,d.RECIPES.length);for(const r of d.RECIPES){assert.equal(r.items.length,3);assert.equal(new Set(r.items).size,3);assert(r.items.every(i=>i in d.INGREDIENTS));for(const l of ['tr','en']){assert(r.title[l]);assert.equal(r.qty[l].length,3);assert(r.steps[l].length>=3)}}});
check('home renders 12 recipe cards and a search form',()=>{assert.equal((s.html().match(/class="recipe-card"/g)||[]).length,12);assert(s.html().includes('id="search-form"'))});
check('Turkish search normalizes case, accents and whitespace; full matches first',()=>{s.run('query=[" YUMURTA ","PEYNİR","domates"]');const m=s.run('matching()');assert.equal(m[0].r.id,'domatesli-peynirli-yumurta');assert.equal(m[0].hits,3);assert(m.some(x=>x.hits===2));s.location.hash='#results';s.render();assert(s.html().includes('Tam eşleşen tarifler'));assert(s.html().includes('Eksik malzemeli öneriler'))});
check('English aliases, partial match and no-match cases',()=>{s.run('query=["eggs","cheese","tomatoes"]');assert.equal(s.run('matching()[0].hits'),3);s.run('query=["muz","",""]');assert(s.run('matching()').every(r=>r.missing.length===2));s.run('query=["no-such-ingredient","",""]');assert.equal(s.run('matching().length'),0)});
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
const {validateKitchenBackup,mergeKitchenBackup,backupEnvelope,persistKitchenBackup}=require('./backup.js');
const catalog=loadCatalog(),rids=new Set(catalog.RECIPES.map(r=>r.id)),iids=new Set(Object.keys(catalog.INGREDIENTS));
const [r1,r2,r3]=[...rids];
const freshBackup=()=>({favorites:[],plan:Array(7).fill(''),cooked:{},dietPreferences:[],excludedIngredients:[],drafts:[],nickname:''});
const validate=data=>validateKitchenBackup(backupEnvelope(data),rids,iids);
check('profile displays real local backup and import controls in both languages',()=>{
 const fresh=load('#profile',new Map());assert(fresh.html().includes('id="backup-export"'));assert(fresh.html().includes('id="backup-import"'));
 assert(fresh.html().includes('Fotoğraflar ve yorumlar bu dosyada bulunmaz.'));
 fresh.handlers.change({target:{id:'language',value:'en',dataset:{}}});
 assert(fresh.html().includes('Download backup'));assert(fresh.html().includes('Merge backup'));
});
check('backup format round trips selected profile fields without account credentials',()=>{
 const d=freshBackup();d.favorites=[r1];d.plan[2]=r2;d.nickname='Oğuz';d.cooked[r3]=123;
 const restored=validateKitchenBackup(JSON.parse(JSON.stringify(backupEnvelope(d))),rids,iids);
 assert.deepEqual(restored,d);assert(!JSON.stringify(backupEnvelope(d)).includes('password'));
});
check('merge preserves occupied plan days and nickname; unions favorites and preferences',()=>{
 const a=freshBackup(),b=freshBackup();a.favorites=[r1];b.favorites=[r2];a.plan[0]=r1;b.plan[0]=r2;b.plan[1]=r3;
 a.nickname='Existing';b.nickname='Imported';a.cooked[r1]=50;b.cooked[r1]=100;a.dietPreferences=['vegan'];b.dietPreferences=['soy'];
 const m=mergeKitchenBackup(validate(a),validate(b)).data;
 assert.deepEqual(m.favorites,[r1,r2]);assert.deepEqual(m.plan.slice(0,2),[r1,r3]);assert.equal(m.nickname,'Existing');assert.equal(m.cooked[r1],100);assert.deepEqual(m.dietPreferences,['vegan','soy']);
 assert.equal(mergeKitchenBackup(validate(a),validate(b)).planConflicts,1);
});
check('invalid backup versions, IDs, unexpected keys and malformed drafts are rejected',()=>{
 const d=freshBackup();assert.throws(()=>validateKitchenBackup({...backupEnvelope(d),version:999},rids,iids));
 assert.throws(()=>validate({...d,favorites:['unknown']}));assert.throws(()=>validate({...d,password:'secret'}));
 assert.throws(()=>validate({...d,plan:[r1]}));assert.throws(()=>validate({...d,drafts:[{title:'Test',items:['x','x','y'],steps:['a','b','c']}]}));
 assert.throws(()=>validate({...d,cooked:JSON.parse('{"__proto__":1}')}));
});
check('merge avoids duplicate drafts and reports capacity limits without dropping current drafts',()=>{
 const mk=i=>({title:'Draft '+i,items:['a','b','c'],steps:['a','b','c']});
 const a=freshBackup(),b=freshBackup();a.drafts=Array.from({length:50},(_,i)=>mk(i));b.drafts=[mk(0),mk(51)];
 const m=mergeKitchenBackup(validate(a),validate(b));assert.equal(m.data.drafts.length,50);assert.equal(m.skippedDrafts,1);
});
check('backup persistence writes only selected local keys and rolls back on storage failure',()=>{
 const map=new Map([['prefix.favorites','["old"]'],['prefix.mealPhotos','unchanged']]);
 let failing=true;
 const storage={getItem:k=>map.get(k)??null,setItem(k,v){if(failing&&k==='prefix.cooked')throw Error('quota');map.set(k,v)},removeItem:k=>map.delete(k)};
 const d=freshBackup();d.favorites=[r1];
 assert.throws(()=>persistKitchenBackup(storage,'prefix.',d));assert.equal(map.get('prefix.favorites'),'["old"]');assert(!map.has('prefix.plan'));
 failing=false;persistKitchenBackup(storage,'prefix.',d);assert.equal(map.get('prefix.mealPhotos'),'unchanged');assert.deepEqual(JSON.parse(map.get('prefix.favorites')),[r1]);
});
check('pilot has exactly 20 new unique three-ingredient recipes and five new articles',()=>{
 const data=loadCatalog(),pilot=data.RECIPES.filter(r=>r.pilot&&!r.batch);
 assert.equal(pilot.length,20);assert(data.RECIPES.length>=142);assert(data.ARTICLES.length>=25);
 assert.equal(audit(data).summary.duplicateCombinationGroupsForReview.length,0);
 for(const r of pilot){assert(r.items.every(i=>i in data.INGREDIENTS));assert.equal(r.items.length,3);}
});
check('pilot recipes disclose that kitchen testing is unverified in both languages',()=>{
 const fresh=load('#recipe/kabak-tahin-limon',new Map());assert(fresh.html().includes('Mutfakta fiziksel deneme henüz doğrulanmadı.'));
 fresh.handlers.change({target:{id:'language',value:'en',dataset:{}}});assert(fresh.html().includes('Physical kitchen testing is not yet verified.'));
});
check('expansion adds 61 distinct recipes and 15 articles, all bilingual and audited',()=>{
 const data=loadCatalog(),v3=data.RECIPES.filter(r=>r.batch==='v3');
 assert(data.RECIPES.length>=203);assert(data.ARTICLES.length>=40);assert.equal(v3.length,61);
 for(const r of v3){assert.equal(r.items.length,3);assert.equal(new Set(r.items).size,3);assert(r.pilot);assert.equal(r.qty.tr.length,3);assert.equal(r.qty.en.length,3);assert(r.steps.tr.length>=3&&r.steps.en.length>=3);}
 assert.equal(audit(data).summary.duplicateCombinationGroupsForReview.length,0);
});


check('catalog contains approximate calorie data where supported; unknown values are not treated as zero',()=>{assert.equal(s.run('RECIPES.filter(r=>recipeKcal(r)!==null).length'),315);assert.equal(s.run("recipeKcal(RECIPES.find(r=>r.id==='cilek-mascarpone-cikolata'))"),null);assert.equal(s.run("recipeKcal(RECIPES.find(r=>r.id==='domatesli-peynirli-yumurta'))"),330)});
check('calorie thresholds combine with dietary and cuisine filters',()=>{s.run("kcalTarget=400;kcalMode='max';cuisine='all';diet.clear();excluded.clear()");assert(s.run('RECIPES.filter(dietOK).length')>0);assert(s.run('RECIPES.filter(dietOK).every(r=>recipeKcal(r)/basePortions(r)<=400)'));s.run("kcalMode='min'");assert(s.run('RECIPES.filter(dietOK).every(r=>recipeKcal(r)/basePortions(r)>=400)'));s.run("kcalMode='near';cuisine=origins.it");assert(s.run('RECIPES.filter(dietOK).every(r=>r.origin===origins.it&&Math.abs(recipeKcal(r)/basePortions(r)-400)<=60)'));s.run("kcalTarget=null;cuisine='all'")});
check('portion scaling works for one, two, four, six and custom counts',()=>{s.run("lang='tr';people=4");assert.equal(s.run("scaledQuantity(RECIPES.find(r=>r.id==='domatesli-peynirli-yumurta'),1)"),'200 g');s.run("people=6");assert.equal(s.run("scaledQuantity(RECIPES.find(r=>r.id==='domatesli-peynirli-yumurta'),0)"),'12 adet');s.run("people=1");assert.equal(s.run("scaledQuantity(RECIPES.find(r=>r.id==='domatesli-peynirli-yumurta'),1)"),'50 g');s.run("people=12");assert.equal(s.run("scaledQuantity(RECIPES.find(r=>r.id==='domatesli-peynirli-yumurta'),0)"),'24 adet');s.run("people=1");});
check('search form and recipe details expose serving controls, cuisine and kcal',()=>{s.location.hash='#home';s.render();assert(s.html().includes('data-people'));assert(s.html().includes('search-cuisine'));assert(s.html().includes('data-kcal-target'));s.location.hash='#recipe/domatesli-peynirli-yumurta';s.render();assert(s.html().includes('data-base-portions'));assert(s.html().includes('330 kcal'));});
check('strict is default and pantry mode only considers explicitly agreed pantry ingredients',()=>{
 s.run("cuisine='all';kcalTarget=null;diet.clear();excluded.clear();pantryMode=false;query=['patates','','']");
 let x=s.run("matching().find(x=>x.r.id==='firinda-citir-patates')");assert.equal(x.missing.length,2);assert.equal(x.pantryUsed.length,0);
 s.run('pantryMode=true');x=s.run("matching().find(x=>x.r.id==='firinda-citir-patates')");assert.equal(x.missing.length,0);assert.deepEqual(Array.from(x.pantryUsed).sort(),['oil','salt']);
 assert(!s.run("pantryIDs.has('pepper')"));assert(s.run("matching().every(x=>x.hits>0)"));
 s.run("excluded.add('oil')");assert(!s.run("matching().some(x=>x.r.id==='firinda-citir-patates')"));s.run("excluded.clear();pantryMode=false");
});
check('pantry mode does not falsely complete unrelated recipes',()=>{
 s.run("query=['unknown ingredient','',''];pantryMode=true;diet.clear();excluded.clear();cuisine='all'");
 assert(s.run("matching().every(x=>x.hits===0&&x.missing.length===3&&x.pantryUsed.length===0)"));s.run('pantryMode=false');
});
check('portion buttons and pantry explain the rules without requiring a user account',()=>{
 s.location.hash='#home';s.render();assert(s.html().includes('data-pantry-mode'));assert(s.html().includes('data-portion-delta="1"'));assert(s.html().includes('Kaç kişilik?'));assert(s.html().includes('3 malzeme + kilerim'));
});

check('editorial v4: 53 new recipes with explicit portions and 20 related technique articles',()=>{
 const d=loadCatalog(),rs=d.RECIPES.filter(r=>r.batch==='v4'),as=d.ARTICLES.filter(a=>a.batch==='v4');
 assert.equal(rs.length,53);assert.equal(as.length,20);assert.equal(d.RECIPES.length,320);assert.equal(d.ARTICLES.length,90);
 for(const r of rs){assert(Number.isInteger(r.servings)&&r.servings>=1);assert(r.pilot);assert(r.qty.tr.every(q=>/^\d+ g/.test(q)));assert.equal(r.steps.tr.length,3);assert.equal(r.steps.en.length,3);if(r.items.includes('chicken'))assert(r.steps.tr.join(' ').includes('74°C'));}
 assert.equal(audit(d).summary.duplicateCombinationGroupsForReview.length,0);
 for(const a of as){assert(rs.some(r=>r.id===a.recipe));assert(a.body.join(' ').length>330)}
});

check('editorial v5: 44 new unique recipes and 20 original technique articles',()=>{
 const d=loadCatalog(),rs=d.RECIPES.filter(r=>r.batch==='v5'),as=d.ARTICLES.filter(a=>a.batch==='v5');
 assert.equal(rs.length,44);assert.equal(as.length,20);assert.equal(d.RECIPES.length,320);assert.equal(d.ARTICLES.length,90);
 for(const r of rs){assert(r.pilot&&Number.isInteger(r.servings));assert(r.qty.tr.every(q=>/^\d+ g/.test(q)));assert.equal(r.steps.tr.length,3);assert.equal(r.steps.en.length,3);if(r.items.includes('chicken'))assert(r.steps.tr.join(' ').includes('74°C'));}
 assert.equal(audit(d).summary.duplicateCombinationGroupsForReview.length,0);
 for(const a of as){assert(rs.some(r=>r.id===a.recipe));assert(a.body.join(' ').length>330)}
});
check('unknown prepared sauce excludes strict ingredient filters and nutrition estimate',()=>{
 const r="RECIPES.find(r=>r.id==='makarna-sos-mantar')";
 assert.equal(s.run('recipeKcal('+r+')'),null);assert(s.run('recipeAllergenLabels('+r+').some(x=>x.includes("etiketi"))'));
 s.run("diet=new Set(['vegan']);kcalTarget=null;excluded.clear()");assert.equal(s.run('dietOK('+r+')'),false);s.run('diet.clear()');
});
check('v6: 12 unique bilingual recipes and six linked Turkish technique guides',()=>{
 const d=loadCatalog(),rs=d.RECIPES.filter(r=>r.batch==='v6'),as=d.ARTICLES.filter(a=>a.batch==='v6');
 assert.equal(rs.length,12);assert.equal(as.length,6);assert.equal(new Set(as.map(a=>a.recipe)).size,6);
 for(const r of rs){assert(r.pilot&&r.servings>0);assert.equal(new Set(r.items).size,3);for(const lang of ['tr','en']){assert.equal(r.qty[lang].length,3);assert.equal(r.steps[lang].length,3);assert(r.steps[lang].every(x=>x.length>20));}assert(r.steps.tr.join()!==r.steps.en.join());}
 for(const a of as){assert(rs.some(x=>x.id===a.recipe));assert(a.body.join(' ').length>450)}
 assert.equal(audit(d).summary.duplicateCombinationGroupsForReview.length,0);
});
check('v7: 8 unique bilingual recipes and four linked Turkish technique guides',()=>{
 const d=loadCatalog(),rs=d.RECIPES.filter(r=>r.batch==='v7'),as=d.ARTICLES.filter(a=>a.batch==='v7');
 assert.equal(rs.length,8);assert.equal(as.length,4);assert.equal(new Set(as.map(a=>a.recipe)).size,4);
 for(const r of rs){assert(r.pilot&&r.servings>0);assert.equal(new Set(r.items).size,3);for(const lang of ['tr','en']){assert.equal(r.qty[lang].length,3);assert.equal(r.steps[lang].length,3);assert(r.steps[lang].every(x=>x.length>20));}assert(r.steps.tr.join()!==r.steps.en.join());}
 for(const a of as){assert(rs.some(x=>x.id===a.recipe));assert(a.body.join(' ').length>450)}
 assert.equal(audit(d).summary.duplicateCombinationGroupsForReview.length,0);
});
check('portion output handles fractions, pinches, overrides, and pantry-aware missing quantities',()=>{
 const kitchen=load('#recipe/armut-sut-tarcin', new Map());
 const run=kitchen.run;
 run("lang='en';people=4;for(const id of ['armut-sut-tarcin','armut-tarcin-yulaf','tereyagli-mantar'])portionOverrides.set(id,2)");
 assert.equal(run("scaledQuantity(RECIPES.find(r=>r.id==='armut-sut-tarcin'),2)"),'0.5 tsp');
 assert.equal(run("scaledQuantity(RECIPES.find(r=>r.id==='armut-tarcin-yulaf'),1)"),'1 tsp');
 assert.equal(run("scaledQuantity(RECIPES.find(r=>r.id==='tereyagli-mantar'),2)"),'2 pinches');
 run("people=1");
 assert.equal(run("scaledQuantity(RECIPES.find(r=>r.id==='armut-sut-tarcin'),2)"),'0.125 tsp');
 run("lang='tr';people=4;query=['patates','',''];pantryMode=true;portionOverrides.set('firinda-citir-patates',2)");
 assert.equal(run("portionText(RECIPES.find(r=>r.id==='firinda-citir-patates'),true)"),'');
 run("pantryMode=false");
 const text=run("portionText(RECIPES.find(r=>r.id==='firinda-citir-patates'),true)");
 assert.equal(text.split('\n').length,2);
 assert(text.includes('2 yemek kaşığı')&&text.includes('1 çay kaşığı'));
});
check('every catalog quantity scales numerically for 1 through 20 servings in TR and EN',()=>{
 const kitchen=load('',new Map());
 const values=kitchen.run(`(()=>{
  const out=[];
  for(lang of ['tr','en']) for(const r of RECIPES) for(people=1;people<=20;people++)
    r.items.forEach((id,i)=>out.push([r.id,lang,r.qty[lang][i],people,basePortions(r),scaledQuantity(r,i)]));
  return out;
 })()`);
 const amount=(text,lang)=>{
  const first=text.split(' ')[0];
  const fixed={'½':0.5,'¼':0.25,'Yarım':0.5,'Çeyrek':0.25,'Bir':1,'A':1,'1/2':0.5,'1/4':0.25};
  return fixed[first]??Number(lang==='tr'?first.replaceAll('.','').replace(',','.'):first.replaceAll(',',''));
 };
 for(const [id,lang,source,n,base,shown] of values){
  const expected=amount(source,lang)*n/base,actual=amount(shown,lang);
  assert(Number.isFinite(actual)&&Math.abs(expected-actual)<=0.005001,[id,lang,source,n,base,shown,expected].join(' | '));
  if(n===base)assert.equal(shown,source);
 }
 assert.equal(values.length,kitchen.run('RECIPES.length')*2*20*3);
 console.log('Verified quantity cases',values.length);
});
check('shared recipe fragments validate servings, original portions and recipe identifier',()=>{
 const k=load('#recipe/firinda-citir-patates?servings=4&base=2',new Map());
 assert.equal(k.run('people'),4);
 assert.equal(k.run("basePortions(RECIPES.find(r=>r.id==='firinda-citir-patates'))"),2);
 assert(k.html().includes('800 g'));
 for(const hash of ['#recipe/firinda-citir-patates?servings=0&base=2','#recipe/firinda-citir-patates?servings=21&base=2','#recipe/firinda-citir-patates?servings=4&base=-1','#recipe/nonexistent?servings=4&base=2','#recipe/firinda-citir-patates?servings=4&base=2&email=test','#recipe/firinda-citir-patates?servings=4&base=2&base=1','#reset-password?servings=4&base=2']){
  assert.equal(k.run('sharedRecipeRoute('+JSON.stringify(hash)+')'),null,hash);
 }
 k.run('people=8');k.render();assert.equal(k.run('people'),8);
 k.location.hash='#home';k.render();
 k.location.hash='#recipe/firinda-citir-patates?servings=6&base=3';k.render();
 assert.equal(k.run('people'),6);
 assert.equal(k.run("basePortions(RECIPES.find(r=>r.id==='firinda-citir-patates'))"),3);
});
console.log('All '+passed+' checks passed.');
