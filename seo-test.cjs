'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const {RECIPES,ARTICLES,INGREDIENTS}=require('./content-audit.cjs').loadCatalog();
const {data,names,url}=require('./locales/recipes.cjs');
const {energyEstimator}=require('./seo.cjs');
const base='https://the3in1kitchen.com',s=fs.readFileSync('sitemap.xml','utf8'),paths=[...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].slice(base.length));
const get=u=>fs.readFileSync(u.slice(1)+(u.endsWith('/')?'index.html':''),'utf8');
const check=(name,fn)=>{fn();console.log('PASS',name)};
const schema=h=>JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const getTag=(h,k,kind='name')=>h.match(new RegExp('<meta '+kind+'="'+k+'" content="([^"]*)"'))?.[1];
const title=h=>h.match(/<title>([^<]+)<\/title>/)?.[1];
const ctx=vm.createContext({});for(const f of ['recipes.js','catalog.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);const servings=vm.runInContext('suggestedServings',ctx),energy=energyEstimator();
const images=['domatesli-peynirli-yumurta','muzlu-yulaf-pankek','cikolatali-mini-kek','feslegenli-peynirli-makarna','firinda-citir-patates','muzlu-smoothie','elmali-yulaf','muzlu-fistik-ezmesi','avokadolu-tost','salatalik-yogurt','limonlu-nohut','havuclu-yogurt','tahinli-fistikli-armut','elmali-havuc-seritleri','kimyonlu-pancar-ezmesi','bademli-limonlu-brokoli','zencefilli-kabak-corbasi','findikli-karnabahar-puresi','pirasali-kremali-mantar','bezelyeli-peynirli-makarna','naneli-salatalikli-kinoa','cilekli-bademli-yulaf','susamli-hurma-lokmalari','mor-lahana-portakal-susam'];
check('all sitemap paths are unique self-canonical static pages with unique nonempty titles/descriptions and Open Graph',()=>{
 const titles=new Set(),descs=new Set();
 for(const u of paths){
  const h=get(u),t=title(h),d=getTag(h,'description');assert(t&&d,u);assert(!titles.has(t),'Duplicate title '+u);assert(!descs.has(d),'Duplicate description '+u);titles.add(t);descs.add(d);
  assert.equal([...h.matchAll(/<link rel="canonical" href="([^"]+)"/g)].length,1,u);
  assert(h.includes('rel="canonical" href="'+base+u+'"'),u);
  for(const k of ['og:title','og:description','og:type','og:url','og:site_name','og:locale'])assert(getTag(h,k,'property'),u+' '+k);
  assert.equal(getTag(h,'og:url','property'),base+u,u);
  assert(!/noindex|nofollow/i.test(getTag(h,'robots')||''),u);
 }
 assert.equal(paths.length,new Set(paths).size);
});
check('all 816 distinct translated recipe pages provide exact JSON-LD title, ingredients, steps, duration, yield and language',()=>{
 let count=0,withImage=0,withNutrition=0;
 for(const r of RECIPES)for(const [lang,u] of [['tr','/tarif/'+r.id+'.html'],['en','/en/recipes/'+r.id+'.html'],...(data[r.id]?[['es',url('es',r.id)],['pt',url('pt',r.id)]]:[])]){
  count++;const h=get(u),j=schema(h),d=data[r.id]?.[lang],q=d?d.qty:r.qty[lang],steps=d?d.steps:r.steps[lang],name=d?d.title:r.title[lang];
  assert.equal(j['@type'],'Recipe');assert.equal(j.name,name);assert.equal(j.inLanguage,lang);assert.equal(j.url,base+u);assert.equal(j.totalTime,'PT'+r.min+'M');assert.equal(j.recipeYield,String(servings(r)));
  assert.equal(j.recipeIngredient.length,3);for(let i=0;i<3;i++){const label=d?names[r.items[i]][lang==='es'?0:1]:INGREDIENTS[r.items[i]][lang==='tr'?0:1];assert.equal(j.recipeIngredient[i],label+' — '+q[i]);}
  assert.deepEqual(j.recipeInstructions.map(x=>x.text),Array.from(steps));assert(j.recipeCategory);
  const k=energy(r);
  if(k===null){assert(!j.nutrition);assert(h.includes('data-recipe-energy'));}
  else {withNutrition++;let per=Math.round(k/servings(r)/10)*10;assert.equal(j.nutrition.calories,per+' kcal');assert(h.includes('data-recipe-energy')&&h.includes(per+' kcal'));}
  if(images.includes(r.id)){withImage++;assert.deepEqual(j.image,[base+'/food-'+(images.indexOf(r.id)+1)+'.webp']);assert(fs.existsSync(j.image[0].slice(base.length+1)));}
  else assert(!j.image,'False image '+u);
  assert(!j.aggregateRating&&!j.review&&!j.video,'Invented optional metadata '+u);
 }
 assert.equal(count,816);assert.equal(withImage,96);assert.equal(withNutrition,800);
});
check('all separate recipes and articles reachable with ordinary HTML anchors from their public archive',()=>{
 for(const [index,paths] of [['/tarif/',RECIPES.map(r=>'/tarif/'+r.id+'.html')],['/en/recipes/',RECIPES.map(r=>'/en/recipes/'+r.id+'.html')],['/es/recetas/',Object.keys(data).map(id=>url('es',id))],['/pt/receitas/',Object.keys(data).map(id=>url('pt',id))],['/mutfak-defteri/',ARTICLES.map(a=>'/mutfak-defteri/'+a.id+'.html')]]){
  const h=get(index),j=schema(h);assert.equal(j['@type'],'ItemList');assert.equal(j.numberOfItems,paths.length);
  assert.deepEqual(new Set(j.itemListElement.map(i=>i.url)),new Set(paths.map(u=>base+u)));
  for(const p of paths)assert(h.includes('href="'+p+'"'),p);
 }
 const home=get('/');assert(home.includes('href="./tarif/"')&&home.includes('href="./mutfak-defteri/"'));assert.equal(schema(home)['@type'],'WebSite');
});
check('robots allows critical URLs and references only the canonical sitemap',()=>{const r=fs.readFileSync('robots.txt','utf8');assert(r.includes('User-agent: *')&&r.includes('Allow: /'));assert(!/^Disallow:\s*\S+/m.test(r));assert(r.includes('Sitemap: '+base+'/sitemap.xml'));});
check('new AI images have accurate attribution, correct files and recipe-specific markup',()=>{
 const ids=images.slice(12);assert.equal(ids.length,12);
 const hashes=new Set();
 const crypto=require('node:crypto');
 for(const [i,id] of ids.entries()){
  const file='food-'+(i+13)+'.webp',bytes=fs.readFileSync(file);
  assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.toString('ascii',8,12),'WEBP');
  assert(bytes.length<150000&&bytes.length>1000);
  hashes.add(crypto.createHash('sha256').update(bytes).digest('hex'));
  const tr=get('/tarif/'+id+'.html'),en=get('/en/recipes/'+id+'.html');
  assert(tr.includes('Yapay zekâ ile oluşturulmuş temsili yemek sunumu'));assert(en.includes('AI-generated illustrative food presentation'));
  for(const h of [tr,en]){assert(h.includes('src="/'+file+'"'));assert.equal(getTag(h,'og:image','property'),base+'/'+file);}
 }
 assert.equal(hashes.size,12);
});
