'use strict';
(()=>{
 const menu=document.querySelector('.archive-language-menu');
 if(!menu)return;
 const summary=menu.querySelector('summary');
 document.addEventListener('click',e=>{
  if(menu.open&&(!menu.contains(e.target)||e.target.closest?.('.archive-language-popover a')))menu.open=false;
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.open){menu.open=false;summary.focus();e.preventDefault()}
 });
 window.addEventListener('pageshow',()=>{menu.open=false});
})();
