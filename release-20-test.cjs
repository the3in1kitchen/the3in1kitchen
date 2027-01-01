'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {RECIPES,INGREDIENTS,ARTICLES}=require('./content-audit.cjs').loadCatalog();
const ctx=vm.createContext({});
for(const f of ['recipes.js','catalog.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx);
const run=s=>vm.runInContext(s,ctx);
const c=(name,fn)=>{fn();console.log('PASS',name)};
c('exact canonical labels distinguish cheese and feta; black pepper is not bell pepper',()=>{
 assert.equal(run('createIngredientIndex(INGREDIENTS).get("peynir")'),'cheese');
 assert.equal(run('createIngredientIndex(INGREDIENTS).get("beyaz peynir")'),'feta');
 assert.equal(run('createIngredientIndex(INGREDIENTS).get("feta")'),'feta');
 assert.equal(run('createIngredientIndex(INGREDIENTS).get("karabiber")'),undefined);
 assert.equal(run('createIngredientIndex(INGREDIENTS).get("bell pepper")'),'pepper');
});
c('misspelled ingredients receive suggestions, not silent matches',()=>{
 assert.equal(run('createIngredientIndex(INGREDIENTS).has("domats")'),false);
 assert.deepEqual(Array.from(run('ingredientSuggestions("domats",createIngredientIndex(INGREDIENTS),INGREDIENTS)')),["Domates"]);
 assert.equal(run('ingredientSuggestions("<script>alert(1)</script>",createIngredientIndex(INGREDIENTS),INGREDIENTS).length'),0);
});
c('shared portions and allergens cover all recipes',()=>{
 for(const r of RECIPES){assert(Number.isInteger(run('suggestedServings(RECIPES.find(r=>r.id==='+JSON.stringify(r.id)+'))')));}
 assert(run('recipeAllergenLabels({items:["couscous","egg","oil"]}).includes("Buğday")'));
 assert(run('recipeAllergenLabels({items:["chocolate"]})[0].includes("içerebilir")'));
});
c('all recipe pages regenerated with actual title, ingredients, portion, and trust links',()=>{
 for(const r of RECIPES){
  const h=fs.readFileSync('tarif/'+r.id+'.html','utf8');
  assert(h.includes('recipe-facts'),r.id);assert(h.includes('Fiziksel mutfak denemesi doğrulanmadı'),r.id);
  assert(h.includes('/gizlilik/')&&h.includes('/iletisim/'),r.id);
  for(const id of r.items){assert(h.includes(INGREDIENTS[id][0]),r.id);}
  assert(h.includes('https://the3in1kitchen.com/tarif/'+r.id+'.html'),r.id);
  assert(!h.includes('<iframe'),r.id);assert(!h.includes('youtube.com/results'),r.id);
 }
});
c('all article pages have current trust links and canonical URL',()=>{
 for(const a of ARTICLES){const h=fs.readFileSync('mutfak-defteri/'+a.id+'.html','utf8');assert(h.includes('/gizlilik/')&&h.includes('/iletisim/'));assert(h.includes('https://the3in1kitchen.com/mutfak-defteri/'+a.id+'.html'));}
});
c('sitemap includes all recipes, articles, four trust pages and no duplicate URLs',()=>{
 const xml=fs.readFileSync('sitemap.xml','utf8');
 const urls=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.equal(urls.length,RECIPES.length*2+ARTICLES.length+8+2*(Object.keys(require("./locales/recipes.cjs").data).length+1));
 assert.equal(urls.length,new Set(urls).size);
 for(const u of urls){const rel=u.replace('https://the3in1kitchen.com/','');assert(fs.existsSync(rel.endsWith('/')||!rel?rel+'index.html':rel),u);}
});
