'use strict';
const form=document.getElementById('locale-filter');
if(form){
 const fields=[...form.querySelectorAll('[data-ingredient]')],cuisine=document.getElementById('locale-cuisine'),status=document.getElementById('locale-results');
 const cards=[...document.querySelectorAll('.en-recipe-link')],groups=[...document.querySelectorAll('.en-category')];
 const query=document.getElementById('archive-term');
 const extras=[document.getElementById('archive-category'),document.getElementById('archive-time')].filter(Boolean);
 const advanced=extras.length===2&&globalThis.recipeAdvancedFilter?.(extras);
 const textFilter=query && globalThis.recipeTextFilter?.(query,cards);
 if(query && !textFilter)query.closest('label').hidden=true;
 function apply(){
  const matchesExtra=advanced ? advanced() : () => true;
  const matchesText=textFilter ? textFilter() : () => true;
  const selected=fields.map(f=>f.value).filter(Boolean),duplicate=new Set(selected).size!==selected.length;
  let count=0;
  for(const card of cards){const ids=card.dataset.ingredients.split(' ');const match=matchesText(card)&&matchesExtra(card)&&!duplicate&&selected.every(id=>ids.includes(id))&&(!cuisine.value||(cuisine.value===card.dataset.cuisine||cuisine.value===card.dataset.cuisineGroup));card.hidden=!match;if(match)count++}
  for(const group of groups)group.hidden=![...group.querySelectorAll('.en-recipe-link')].some(card=>!card.hidden);
  status.textContent=duplicate?form.dataset.distinct:count===1?form.dataset.one:count?count+' '+form.dataset.match:form.dataset.empty;
 }
 form.addEventListener('submit',e=>{e.preventDefault();apply()});
 form.addEventListener('reset',()=>setTimeout(apply,0));
 globalThis.bindRecipeReturn?.(form, [...fields, cuisine, ...(textFilter ? [query] : []), ...(advanced ? extras : [])], cards, apply);
 form.hidden = false;
}
