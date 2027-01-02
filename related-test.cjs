'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs');
const {RECIPES:r,ARTICLES:a}=require('./content-audit.cjs').loadCatalog();
const {links,related}=require('./related.cjs').buildRelations(r,a);
const read=f=>fs.readFileSync(f,'utf8');
for(const x of a){
 const h=read('mutfak-defteri/'+x.id+'.html');
 const picks=related(x);
 assert.equal(new Set(picks.map(y=>y.id)).size,3);
 for(const y of picks){assert.notEqual(x.id,y.id);assert(h.includes('href="/mutfak-defteri/'+y.id+'.html"'))}
 if(!x.recipe)continue;
 assert(h.includes('href="/tarif/'+x.recipe+'.html"'));
 const back=read('tarif/'+x.recipe+'.html');
 assert(back.includes('href="/mutfak-defteri/'+x.id+'.html"'),x.id);
}
console.log('PASS all linked articles and recipes have reciprocal anchors');
console.log('PASS three different recommendations excluding each article itself');
for(const x of r)assert.equal(read('tarif/'+x.id+'.html').includes('aria-label="İlgili mutfak yazıları"'),a.some(y=>y.recipe===x.id));
console.log('PASS guide blocks only appear for editorially linked recipes');
