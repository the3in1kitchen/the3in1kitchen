'use strict';
const filter=document.getElementById('en-filter');
if(filter){
 const fields=[...filter.querySelectorAll('[data-en-ingredient]')],cuisine=document.getElementById('en-cuisine'),status=document.getElementById('en-results');
 const cards=[...document.querySelectorAll('.en-recipe-link')],categories=[...document.querySelectorAll('.en-category')];
 const query=document.getElementById('archive-term');
 const extras=[document.getElementById('archive-category'),document.getElementById('archive-time')].filter(Boolean);
 const advanced=extras.length===2&&globalThis.recipeAdvancedFilter?.(extras);
 const textFilter=query && globalThis.recipeTextFilter?.(query,cards);
 if(query && !textFilter)query.closest('label').hidden=true;
 function apply(){
  const matchesExtra=advanced ? advanced() : () => true;
  const matchesText=textFilter ? textFilter() : () => true;
  const values=fields.map(x=>x.value).filter(Boolean),selected=new Set(values);
  if(selected.size!==values.length){status.textContent='Choose different ingredients.';for(const c of cards)c.hidden=true;for(const s of categories)s.hidden=true;return}
  let count=0;
  for(const card of cards){const ingredients=card.dataset.ingredients.split(' ');const match=matchesText(card)&&matchesExtra(card)&&values.every(x=>ingredients.includes(x))&&(!cuisine.value||(card.dataset.cuisine===cuisine.value||card.dataset.cuisineGroup===cuisine.value));card.hidden=!match;if(match)count++}
  for(const category of categories)category.hidden=![...category.querySelectorAll('.en-recipe-link')].some(c=>!c.hidden);
  status.textContent=count?count+' matching recipe'+(count===1?'':'s')+'.':'No recipes match. Try different words or change the filters.';
 }
 filter.addEventListener('submit',event=>{event.preventDefault();apply()});
 filter.addEventListener('reset',()=>setTimeout(apply,0));
 globalThis.bindRecipeReturn?.(filter, [...fields, cuisine, ...(textFilter ? [query] : []), ...(advanced ? extras : [])], cards, apply);
 filter.hidden = false;
}
