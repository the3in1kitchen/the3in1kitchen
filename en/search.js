'use strict';
const filter=document.getElementById('en-filter');
if(filter){
 const fields=[...filter.querySelectorAll('[data-en-ingredient]')],cuisine=document.getElementById('en-cuisine'),status=document.getElementById('en-results');
 const cards=[...document.querySelectorAll('.en-recipe-link')],categories=[...document.querySelectorAll('.en-category')];
 function apply(){
  const values=fields.map(x=>x.value).filter(Boolean),selected=new Set(values);
  if(selected.size!==values.length){status.textContent='Choose different ingredients.';for(const c of cards)c.hidden=true;for(const s of categories)s.hidden=true;return}
  let count=0;
  for(const card of cards){const ingredients=card.dataset.ingredients.split(' ');const match=values.every(x=>ingredients.includes(x))&&(!cuisine.value||(card.dataset.cuisine===cuisine.value||card.dataset.cuisineGroup===cuisine.value));card.hidden=!match;if(match)count++}
  for(const category of categories)category.hidden=![...category.querySelectorAll('.en-recipe-link')].some(c=>!c.hidden);
  status.textContent=count?count+' matching recipe'+(count===1?'':'s')+'.':'No recipes match every selected ingredient. Try removing an ingredient or changing the cuisine.';
 }
 filter.addEventListener('submit',event=>{event.preventDefault();apply()});
 filter.addEventListener('reset',()=>setTimeout(apply,0));
 globalThis.bindRecipeReturn?.(filter, [...fields, cuisine], cards, apply);
 filter.hidden = false;
}
