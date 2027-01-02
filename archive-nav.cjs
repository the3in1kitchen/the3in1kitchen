'use strict';
// Keep each archive's language menu native and crawlable. Partial language
// collections link to their real archive; they are not marked as full app translations.
const destinations={tr:'/tarif/',en:'/en/recipes/',pt:'/pt/receitas/',es:'/es/recetas/'};
const names={tr:'Türkçe',en:'English',pt:'Português',es:'Español'};
const labels={
 tr:{nav:'Arşiv menüsü',language:'Dil seçimi',scope:'Diğer dillerde tarif arşivleri'},
 en:{nav:'Recipe navigation',language:'Choose language',scope:'Recipe collections in other languages'},
 pt:{nav:'Navegação de receitas',language:'Escolher idioma',scope:'Coleções de receitas em outros idiomas'},
 es:{nav:'Navegación de recetas',language:'Elegir idioma',scope:'Colecciones de recetas en otros idiomas'}
};
const globe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></svg>';
function archiveHeader(lang,kind='recipe'){
 const t=labels[lang],journal=lang==='tr'&&kind==='journal';
 if(!t)throw Error('Unsupported archive language: '+lang);
 const active=journal?'/mutfak-defteri/':destinations[lang];
 const options=Object.keys(destinations).map(l=>{
  const selected=l===lang,href=selected?active:destinations[l];
  return '<a href="'+href+'" lang="'+l+'" hreflang="'+(l==='pt'?'pt-BR':l)+'"'+(selected?' aria-current="true"':'')+'><span>'+names[l]+'</span>'+(selected?'<span class="archive-language-check" aria-hidden="true">✓</span>':'')+'</a>';
 }).join('');
 const menu='<details class="archive-language-menu"><summary class="archive-language-trigger" aria-label="'+t.language+' ('+names[lang]+')" title="'+t.language+'">'+globe+'</summary><div class="archive-language-popover"><p class="archive-language-heading">'+t.language+'</p>'+options+'<p class="archive-language-note">'+t.scope+'</p></div></details>';
 const nav=lang==='tr'?'<div class="archive-primary-links"><a href="/tarif/"'+(!journal?' aria-current="page"':'')+'>Tarifler</a><a href="/mutfak-defteri/"'+(journal?' aria-current="page"':'')+'>Mutfak defteri</a><a class="archive-find" href="/#home">Tarif bul</a></div>':'';
 return '<header class="archive-header"><nav aria-label="'+t.nav+'"><a class="brand" href="'+(lang==='tr'?'/':destinations[lang])+'"><img src="/icon-192.png" width="42" height="42" alt="">the<strong>3in1</strong>kitchen</a>'+nav+menu+'</nav></header>';
}
function withArchiveNavigation(html,lang,kind='recipe'){
 let count=0;
 const out=html.replace(/<header>.*?<\/header>/s,()=>{count++;return archiveHeader(lang,kind)});
 if(count!==1)throw Error('Archive header missing for '+lang);
 const queryStyle=lang==='tr'?'':'<link rel="stylesheet" href="/archive-text.css?v=52">';
 return out.replace('</head>',queryStyle+'<link rel="stylesheet" href="/archive-nav.css?v=44"><script defer src="/archive-nav.js?v=44"></script></head>');
}
module.exports={destinations,names,archiveHeader,withArchiveNavigation};
