'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {RECIPES}=require('../content-audit.cjs').loadCatalog();
const ctx=vm.createContext({});for(const f of ['recipes.js','catalog.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const recipeAllergenLabels=vm.runInContext('recipeAllergenLabels',ctx);
const {data,names,allergen,dirs,url}=require('./recipes.cjs');
const {strings}=require('./build.cjs');
const get=p=>fs.readFileSync(p.replace(/^\//,''),'utf8'),check=(n,f)=>{f();console.log('PASS',n)},base='https://the3in1kitchen.com';
check('exact translated selection, not extra recipes or fake full interface coverage',()=>{
 assert.equal(Object.keys(data).length,48);
 for(const [i,lang] of ['es','pt'].entries()){
  const h=get(dirs[lang]+'index.html');
  assert(h.includes('<html lang="'+lang+'">'));
  assert(h.includes(strings[lang].scope));
  assert.equal((h.match(/class="en-recipe-link"/g)||[]).length,48);
  for(const [id,trans] of Object.entries(data)){
   const r=RECIPES.find(r=>r.id===id),d=trans[lang],page=get(url(lang,id));
   assert(r&&d.title&&d.qty.length===3&&d.steps.length===r.steps.en.length);
   assert(page.includes(d.title)&&page.includes(strings[lang].idea)&&page.includes(strings[lang].check));
   for(const [j,item] of r.items.entries()){assert(page.includes(names[item][i]+' — '+d.qty[j]),id);}
   for(const a of recipeAllergenLabels(r,'en'))assert(page.includes(allergen[a][i]),id);
   for(const step of d.steps)assert(page.includes(step),id);
   assert(!page.includes('<iframe'));
  }
 }
});
check('reciprocal exact-language canonical/hreflang only for translated recipes',()=>{
 const paths=id=>['/tarif/'+id+'.html','/en/recipes/'+id+'.html',url('es',id),url('pt',id)];
 for(const r of RECIPES){
  if(!data[r.id]){for(const p of paths(r.id).slice(0,2))assert(!get(p).includes('hreflang="es"'));continue;}
  for(const p of paths(r.id)){
   const h=get(p);
   assert(h.includes('rel="canonical" href="'+base+p+'"'));
   for(const [i,l] of ['tr','en','es','pt'].entries())assert(h.includes('hreflang="'+l+'" href="'+base+paths(r.id)[i]+'"'));
  }
 }
});
check('localized filters preserve exact matching, distinct ingredients, cuisine and reset',()=>{
 for(const lang of ['es','pt']){
  const t=strings[lang],cards=[{dataset:{ingredients:'egg cheese tomato',cuisine:t.origins[0]}},{dataset:{ingredients:'egg banana oats',cuisine:t.origins[1]}}],fields=[{value:''},{value:''},{value:''}],status={},cuisine={value:''},events={},group={querySelectorAll:()=>cards};
  const filter={dataset:{distinct:t.distinct,empty:t.empty,match:t.match,one:t.one},querySelectorAll:()=>fields,addEventListener:(n,fn)=>events[n]=fn};
  vm.runInNewContext(get('locales/search.js'),{document:{getElementById:id=>({'locale-filter':filter,'locale-cuisine':cuisine,'locale-results':status}[id]),querySelectorAll:s=>s==='.en-recipe-link'?cards:[group]},queueMicrotask:f=>f()});
  const submit=()=>events.submit({preventDefault(){}});
  fields[0].value='egg';submit();assert.equal(status.textContent,'2 '+t.match);
  fields[1].value='cheese';fields[2].value='tomato';submit();assert(!cards[0].hidden&&cards[1].hidden);assert.equal(status.textContent,t.one);
  cuisine.value=t.origins[1];submit();assert.equal(status.textContent,t.empty);
  fields[2].value='egg';submit();assert.equal(status.textContent,t.distinct);
  fields.forEach(f=>f.value='');cuisine.value='';events.reset();assert(cards.every(c=>!c.hidden)&&!group.hidden);
 }
});
check('both selection indexes linked and included in sitemap with all 96 real pages',()=>{
 const h=get('index.html'),s=get('sitemap.xml');
 for(const lang of ['es','pt']){assert(h.includes('href=".'+dirs[lang]+'"'));const links=[...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).filter(u=>u.startsWith(base+dirs[lang]));assert.equal(links.length,49);assert.equal(new Set(links).size,49);for(const l of links)assert(fs.existsSync(l.slice(base.length+1)+(l.endsWith('/')?'index.html':'')));}
});
check('all 12 new illustrated recipes are available in Spanish and Brazilian Portuguese',()=>{
 const rs=RECIPES.filter(r=>r.batch==='v6');assert.equal(rs.length,12);
 for(const r of rs){assert(data[r.id]);for(const [lang,caption] of [['es','Presentación ilustrativa creada con IA'],['pt','Apresentação ilustrativa criada com IA']]){const h=get(url(lang,r.id));assert(h.includes(caption));assert(h.includes('href="https://the3in1kitchen.com'+url(lang,r.id)+'"'));}}
});
