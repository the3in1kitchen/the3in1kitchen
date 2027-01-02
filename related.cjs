'use strict';
function buildRelations(recipes,articles){
 const byId=new Map(recipes.map(r=>[r.id,r]));
 const guides=new Map();
 const words=s=>new Set(s.toLocaleLowerCase('tr').match(/[\p{L}]{4,}/gu)?.filter(w=>!['için','gibi','nasıl','daha','olur','olan','mutfak','yemek','küçük','kadar','aynı'].includes(w))||[]);
 const tokens=new Map(articles.map(a=>[a.id,words(a.title+' '+a.desc)]));
 for(const a of articles){
  if(!a.recipe)continue;
  if(!byId.has(a.recipe))throw Error('Unknown recipe: '+a.recipe);
  if(!guides.has(a.recipe))guides.set(a.recipe,[]);
  guides.get(a.recipe).push(a);
 }
 function related(a){
  const ingredients=byId.get(a.recipe)?.items||[];
  const score=b=>{
   const shared=byId.get(b.recipe)?.items.filter(i=>ingredients.includes(i)).length||0;
   const overlap=[...tokens.get(a.id)].filter(w=>tokens.get(b.id).has(w)).length;
   return (a.recipe&&a.recipe===b.recipe?15:0)+shared*3+overlap*4+(a.category===b.category?2:0);
  };
  const start=articles.indexOf(a);
  return articles.slice(start+1).concat(articles.slice(0,start)).map(b=>[b,score(b)]).sort((x,y)=>y[1]-x[1]).slice(0,3).map(x=>x[0]);
 }
 function links(id,escape){
  const list=guides.get(id);
  return list?'<aside class="callout" aria-label="İlgili mutfak yazıları"><span>Mutfak Defteri’nden</span>'+list.map(a=>'<a href="/mutfak-defteri/'+a.id+'.html">'+escape(a.title)+'</a>').join('')+'</aside>':'';
 }
 return {links,related};
}
module.exports={buildRelations};
