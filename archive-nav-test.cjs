'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const {destinations,names,archiveHeader}=require('./archive-nav.cjs');
const {RECIPES}=require('./content-audit.cjs').loadCatalog();
const {data}=require('./locales/recipes.cjs');
for(const [lang,href,kind] of [...Object.entries(destinations).map(([l,h])=>[l,h,'recipe']),['tr','/mutfak-defteri/','journal']]){
 const page=fs.readFileSync(href.slice(1)+'index.html','utf8');
 const header=archiveHeader(lang,kind);
 assert(page.includes(header));
 assert.equal((header.match(/class="archive-language-trigger"/g)||[]).length,1);
 assert.equal((header.match(/aria-current="true"/g)||[]).length,1);
 for(const [l,url] of Object.entries(destinations)){
  assert(header.includes('href="'+(lang===l?href:url)+'" lang="'+l+'"'));
  assert(header.includes('>'+names[l]+'</span>'));
  assert(fs.existsSync(url.slice(1)+'index.html'));
 }
 assert(page.includes('/archive-nav.css?v=44')&&page.includes('/archive-nav.js?v=44'));
 assert(!page.match(/<footer>.*?Español \(selección\).*?<\/footer>/s));
 console.log('PASS generated language navigation',href);
}
for(const lang of ['en','pt','es']){
 const page=fs.readFileSync(destinations[lang].slice(1)+'index.html','utf8');
 const cards=[...page.matchAll(/data-cuisine-group="([^"]*)" data-category="([^"]+)" data-minutes="(\d+)" href="([^"]+)"/g)];
 assert.equal(cards.length,lang==='en'?RECIPES.length:Object.keys(data).length);
 for(const group of ['group-turkiye','group-asia']){
  const expected=group==='group-turkiye'?r=>r.origin.startsWith('Türkiye'):r=>['Doğu Asya esintisi','Hindistan esintisi','Japonya esintisi','Kore esintisi','Tayland esintisi','Asya mutfağı esintisi'].includes(r.origin);
  const count=RECIPES.filter(r=>(lang==='en'||data[r.id])&&expected(r)).length;
  assert.equal(cards.filter(c=>c[1]===group).length,count);
  assert.equal(page.includes('value="'+group+'"'),count>0);
 }
 for(const card of cards){
  const r=RECIPES.find(x=>card[4]===destinations[lang]+x.id+'.html');
  assert(r&&card[2]===r.cat&&Number(card[3])===r.min,card[4]);
 }
 console.log('PASS actual cuisine, category and duration metadata',lang);
}
