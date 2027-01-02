'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {RECIPES}=require('./content-audit.cjs').loadCatalog();
const rows=[...require('./locales/v45-recipes.cjs'),...require('./locales/v51-recipes.cjs')];
const {data,names,allergen,url}=require('./locales/recipes.cjs');
const ctx=vm.createContext({});
for(const f of ['recipes.js','catalog.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const sourceAllergenLabels=vm.runInContext('recipeAllergenLabels',ctx);
const ids=rows.map(row=>row[0]);
assert.equal(ids.length,40);assert.equal(new Set(ids).size,40);
assert.equal(Object.keys(data).length,88);
const numbers=s=>(s.replace(/½/g,'1/2').match(/\d+(?:[.,/]\d+)*/g)||[]).map(n=>n.replace(',','.'));
const units={
 en:[[/\btbsp\b/,'tbsp'],[/\btsp\b/,'tsp'],[/\bml\b/,'ml'],[/\bg\b/,'g'],[/\bcloves?\b/,'clove'],[/\bsheets?\b/,'sheet'],[/\bleaves\b/,'leaf']],
 es:[[/\bcucharaditas?\b/,'tsp'],[/\bcucharadas?\b/,'tbsp'],[/\bml\b/,'ml'],[/\bg\b/,'g'],[/\bdientes?\b/,'clove'],[/\bhojas?\b/,'leaf_or_sheet']],
 pt:[[/\bcolher(?:es)? de chá/,'tsp'],[/\bcolher(?:es)? de sopa\b/,'tbsp'],[/\bml\b/,'ml'],[/\bg\b/,'g'],[/\bdentes?\b/,'clove'],[/\bfolhas?\b/,'leaf_or_sheet']]
};
const unit=(s,l)=>units[l].find(([pattern])=>pattern.test(s))?.[1]||'count';
const modifiers=[
 [/\bcooked\b/,/cocid[oa]s?/,/cozid[oa]s?/],
 [/\bdrained\b/,/escurrid[oa]s?/,/escorrid[oa]s?/],
 [/\bfirm\b/,/firme/,/firme/],
 [/\bmelting\b/,/que funda/,/que derreta/],
 [/\bseedless\b/,/sin semillas/,/sem sementes/],
 [/\bgrated\b/,/rallad[oa]/,/ralad[oa]/],
 [/\bsmall\b/,/pequeñ[oa]/,/pequen[oa]/],
 [/\blarge\b/,/grande/,/grande/],
 [/\bripe\b/,/madur[oa]/,/madur[oa]/]
];
const read=f=>fs.readFileSync(f,'utf8');
for(const id of ids){
 const r=RECIPES.find(x=>x.id===id), d=data[id];assert(r&&d&&r.items.length===3,id);
 for(const [j,lang] of ['es','pt'].entries()){
  const t=d[lang];assert.equal(t.qty.length,3,id);assert.equal(t.steps.length,r.steps.en.length,id);
  for(let i=0;i<3;i++){
   assert(names[r.items[i]]?.[j],id+' missing name '+r.items[i]);
   assert.deepEqual(numbers(t.qty[i]),numbers(r.qty.en[i]),id+' quantity '+lang+' '+i);
   const expected=unit(r.qty.en[i],'en'),actual=unit(t.qty[i],lang);
   assert(expected===actual||(['leaf','sheet'].includes(expected)&&actual==='leaf_or_sheet'),id+' unit '+lang+' '+i);
   for(const m of modifiers)if(m[0].test(r.qty.en[i]))assert(m[j+1].test(t.qty[i]),id+' descriptor '+lang+' '+i);
  }
  for(let i=0;i<r.steps.en.length;i++)assert.deepEqual(numbers(t.steps[i]),numbers(r.steps.en[i]),id+' numeric instruction '+lang+' '+i);
  const html=read(url(lang,id).slice(1));
  for(const label of sourceAllergenLabels(r,'en'))assert(html.includes(allergen[label][j]),id+' allergen '+lang);
  assert(html.includes('hreflang="tr" href="https://the3in1kitchen.com/tarif/'+id+'.html"'));
  assert(html.includes('hreflang="en" href="https://the3in1kitchen.com/en/recipes/'+id+'.html"'));
 }
 console.log('PASS bilingual quantities, units, modifiers, steps and allergy labels',id);
}
