'use strict';
// Stable group values are shared by filter options and cards. Human-readable
// cuisine names remain language-specific and country-level matches stay exact.
const groupLabels={
 'Türkiye ve yöreleri':{value:'group-turkiye',en:'Türkiye and its regions',es:'Turquía y sus regiones',pt:'Turquia e suas regiões'},
 'Asya mutfakları':{value:'group-asia',en:'Asian cuisines',es:'Cocinas de Asia',pt:'Cozinhas da Ásia'}
};
function archiveCuisineGroups(lang,recipes,cuisineGroups){
 const supported=[...cuisineGroups].map(([name,matches])=>({matches,...groupLabels[name]}))
  .filter(g=>g[lang]&&new Set(recipes.filter(r=>g.matches(r.origin)).map(r=>r.origin)).size>1);
 return {
  options:supported.map(g=>({value:g.value,label:g[lang]})),
  group:r=>supported.find(g=>g.matches(r.origin))?.value||''
 };
}
module.exports={archiveCuisineGroups};
