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
 const {term,topic,limit,cuisine}=form.elements;
 const status=form.querySelector('output'),empty=form.querySelector('[data-empty]');
 const jump=document.createElement('button');
 jump.type='submit';
 jump.className='cta';
 jump.textContent=recipe?'İlk tarife geç':'İlk yazıya geç';
 jump.style.cssText='min-height:46px;border:0;cursor:pointer;justify-content:center';
 form.querySelector('.archive-fields').append(jump);
 function apply(){
  const terms=normalize(term.value).split(' ').filter(Boolean);
  let count=0,first=null;
  for(const {section,cards} of groups){
   let visible=0;
   for(const c of cards){
    const ok=(!topic.value||topic.value===c.category)&&(!limit?.value||c.minutes<=Number(limit.value))&&(!cuisine?.value||c.link.dataset.origin===cuisine.value||c.link.dataset.cuisineGroup===cuisine.value)&&terms.every(t=>c.text.includes(t));
    c.link.hidden=!ok;if(ok){visible++;if(!first)first=c.link;}
   }
   section.hidden=!visible;count+=visible;
  }
  status.textContent=count+(recipe?' tarif':' yazı');empty.hidden=count!==0;
  jump.style.display=first?'':'none';
  return first;
 }
 form.addEventListener('input',apply);
 form.addEventListener('change',apply);
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const first=apply();
  if(first){
   first.focus({preventScroll:true});
   first.scrollIntoView({block:'center'});
  }
 });
 form.addEventListener('reset',()=>setTimeout(()=>{apply();term.focus()}));
 // Scope return state to this history entry. Keep search text out of URLs.
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const link=e.target.closest?.(recipe?'.listing>a':'.journal-list>a');
  if(!link||link.target||link.hidden)return;
  const archiveReturn={kind:form.dataset.archive,term:term.value,topic:topic.value,
   limit:limit?.value,cuisine:cuisine?.value,href:link.href,top:link.getBoundingClientRect().top};
  try{history.replaceState({...history.state,archiveReturn},'')}catch{/* Native back navigation still works. */}
 });
 window.addEventListener('pageshow',()=>{
  const {archiveReturn:saved,...rest}=history.state||{};
  if(!saved||saved.kind!==form.dataset.archive){apply();return}
  try{history.replaceState(rest,'')}catch{}
  // Browser form and scroll restoration can run after pageshow.
  setTimeout(()=>{
   term.value=saved.term;
   topic.value=saved.topic;
   if(limit)limit.value=saved.limit;
   if(cuisine)cuisine.value=saved.cuisine||'';
   apply();
   const card=groups.flatMap(g=>g.cards).find(c=>c.link.href===saved.href&&!c.link.hidden);
   if(!card)return;
   card.link.focus({preventScroll:true});
   const top=saved.top>=0&&saved.top<innerHeight?saved.top:innerHeight/3;
   window.scrollBy({top:card.link.getBoundingClientRect().top-top,behavior:'instant'});
  },0);
 });
 form.hidden=false;apply();
})();
