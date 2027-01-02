'use strict';
(()=>{
 const form=document.querySelector('[data-archive]');
 if(!form)return;
 const recipe=form.dataset.archive==='recipe';
 const normalize=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim();
 const groups=Array.from(document.querySelectorAll(recipe?'.index-section':'.journal-list'),section=>({
  section,cards:Array.from(section.querySelectorAll('a'),link=>({
   link,text:normalize(Array.from(link.querySelectorAll('span,strong,small,h2,p'),n=>n.textContent).join(' ')),
   category:(recipe?section.querySelector('h2'):link.querySelector('span')).textContent,
   minutes:recipe?Number(link.dataset.minutes):0
  }))
 }));
 const {term,topic,limit}=form.elements;
 const status=form.querySelector('output'),empty=form.querySelector('[data-empty]');
 function apply(){
  const terms=normalize(term.value).split(' ').filter(Boolean);
  let count=0;
  for(const {section,cards} of groups){
   let visible=0;
   for(const c of cards){
    const ok=(!topic.value||topic.value===c.category)&&(!limit?.value||c.minutes<=Number(limit.value))&&terms.every(t=>c.text.includes(t));
    c.link.hidden=!ok;if(ok)visible++;
   }
   section.hidden=!visible;count+=visible;
  }
  status.textContent=count+(recipe?' tarif':' yazı');empty.hidden=count!==0;
 }
 form.addEventListener('input',apply);
 form.addEventListener('change',apply);
 form.addEventListener('submit',e=>{e.preventDefault();apply()});
 form.addEventListener('reset',()=>queueMicrotask(()=>{apply();term.focus()}));
 window.addEventListener('pageshow',apply);
 form.hidden=false;apply();
})();
