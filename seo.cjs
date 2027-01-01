'use strict';
// Deterministic SEO enhancement for the prerendered, static HTML.
// All marked-up values are also visible to readers. Missing food images remain
// missing; a brand/logo or another dish must never be substituted for Recipe.image.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {data:translations,names:localizedNames,url:localizedURL}=require('./locales/recipes.cjs');
const BASE='https://the3in1kitchen.com';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const locale={tr:'tr_TR',en:'en_US',es:'es_ES',pt:'pt_BR'};
const note={
 tr:{energy:n=>'Yaklaşık '+n+' kcal / kişi. Malzeme miktarı ve tahmini porsiyondan hesaplanır; markaya, miktara ve hazırlamaya göre değişebilir.',unknown:'Porsiyon başı enerji için güvenilir bir tahmin mevcut değil.'},
 en:{energy:n=>'Approximately '+n+' kcal per serving, estimated from ingredient amounts and suggested servings. Brands, quantities and preparation may change this value.',unknown:'A reliable energy estimate per serving is not available.'},
 es:{energy:n=>'Aproximadamente '+n+' kcal por porción, según las cantidades y las porciones sugeridas. Puede variar con la marca, las cantidades y la preparación.',unknown:'No se dispone de una estimación fiable de energía por porción.'},
 pt:{energy:n=>'Aproximadamente '+n+' kcal por porção, estimadas pelas quantidades e porções sugeridas. A marca, as quantidades e o preparo podem alterar esse valor.',unknown:'Não há uma estimativa confiável de energia por porção.'}
};
function energyEstimator(){
 // Reuse the precise existing client estimator without running browser code.
 // Fail closed if the extraction boundaries change; tests check parity.
 const source=fs.readFileSync(path.join(__dirname,'extras.js'),'utf8'),start=source.indexOf('const kcal100='),end=source.indexOf('let kcalTarget=',start);
 if(start<0||end<=start)throw Error('Nutrition estimator extraction boundary missing');
 return vm.runInNewContext(source.slice(start,end)+'\nrecipeKcal');
}
const jsonld=o=>'<script type="application/ld+json">'+JSON.stringify(o).replace(/</g,'\\u003c')+'</script>';
function replaceSchema(h,obj){
 const re=/<script type="application\/ld\+json">[\s\S]*?<\/script>/;
 return re.test(h)?h.replace(re,()=>jsonld(obj)):h.replace('</head>',()=>jsonld(obj)+'</head>');
}
function getMeta(h,key,kind='name'){
 const m=h.match(new RegExp('<meta\\s+'+kind+'="'+key+'"\\s+content="([^"]*)"[^>]*>'));
 return m?.[1]??'';
}
const decode=s=>s.replace(/&(amp|lt|gt|quot|#39|apos);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'",apos:"'"}[k]));
function completeMeta(h,url,lang){
 const title=h.match(/<title>([^<]+)<\/title>/)?.[1],desc=getMeta(h,'description');
 if(!title||!desc)throw Error('Missing title/description '+url);
 const values={'og:title':title,'og:description':desc,'og:url':esc(BASE+url),'og:type':'website','og:site_name':'3in1Kitchen','og:locale':locale[lang]};
 const missing=Object.entries(values).filter(([k])=>!getMeta(h,k,'property')).map(([k,v])=>'<meta property="'+k+'" content="'+v+'">').join('');
 return missing?h.replace('</head>',()=>missing+'</head>'):h;
}
function addRecipeSchema(h,r,lang,url,image,suggestedServings,recipeKcal,INGREDIENTS){
 const current=h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
 const previous=current?JSON.parse(current[1]):{};
 const lc=translations[r.id]?.[lang],li=lang==='es'?0:1;
 const title=lc?lc.title:r.title[lang],qty=lc?lc.qty:r.qty[lang],steps=lc?lc.steps:r.steps[lang];
 const ingredients=r.items.map((id,i)=>(lc?localizedNames[id][li]:INGREDIENTS[id][lang==='tr'?0:1])+' — '+qty[i]);
 const servings=suggestedServings(r),kcal=recipeKcal(r),per=kcal===null?null:Math.round(kcal/servings/10)*10;
 const description=decode(getMeta(h,'description'));
 const schema={
  '@context':'https://schema.org','@type':'Recipe',name:title,description,
  author:{'@type':'Organization',name:'3in1Kitchen',url:BASE+'/'},url:BASE+url,mainEntityOfPage:BASE+url,inLanguage:lang,
  totalTime:'PT'+r.min+'M',recipeYield:String(servings),recipeIngredient:ingredients,
  recipeInstructions:steps.map((text,i)=>({'@type':'HowToStep',position:i+1,text})),
  ...(previous.recipeCategory?{recipeCategory:previous.recipeCategory}:{}),
  ...(image?{image:[BASE+'/'+image]}:{}),
  ...(per===null?{}:{nutrition:{'@type':'NutritionInformation',calories:per+' kcal'}})
 };
 // The category is always printed in the first recipe kicker.
 if(!schema.recipeCategory){const k=h.match(/<span class="kicker">([^<]+)<\/span>/);if(!k)throw Error('Missing category '+url);schema.recipeCategory=decode(k[1].split(' · ')[0]);}
 const visible='<p class="small" data-recipe-energy>'+esc(per===null?note[lang].unknown:note[lang].energy(per))+'</p>';
 h=h.replace('</div><div class="recipe-columns">',()=>'</div>'+visible+'<div class="recipe-columns">');
 if(!h.includes('data-recipe-energy'))throw Error('Nutrition note not inserted '+url);
 return replaceSchema(h,schema);
}
function listSchema(h,url,lang,urls){
 return replaceSchema(h,{'@context':'https://schema.org','@type':'ItemList',url:BASE+url,inLanguage:lang,numberOfItems:urls.length,itemListElement:urls.map((u,i)=>({'@type':'ListItem',position:i+1,url:BASE+u}))});
}
function enhanceSEO({RECIPES,ARTICLES,INGREDIENTS,suggestedServings},imageIds,urls,read,write){
 const recipeKcal=energyEstimator(),byPath=new Map(),known=[];
 for(const r of RECIPES){
  const idx=imageIds.indexOf(r.id),image=idx>=0?'food-'+(idx+1)+'.webp':null;
  for(const [lang,url] of [['tr','/tarif/'+r.id+'.html'],['en','/en/recipes/'+r.id+'.html'],...(translations[r.id]?[['es',localizedURL('es',r.id)],['pt',localizedURL('pt',r.id)]]:[])])byPath.set(url,{r,lang,image});
  if(image)known.push(r.id);
 }
 const allPaths={'/tarif/':RECIPES.map(r=>'/tarif/'+r.id+'.html'),'/en/recipes/':RECIPES.map(r=>'/en/recipes/'+r.id+'.html'),'/es/recetas/':RECIPES.filter(r=>translations[r.id]).map(r=>localizedURL('es',r.id)),'/pt/receitas/':RECIPES.filter(r=>translations[r.id]).map(r=>localizedURL('pt',r.id)),'/mutfak-defteri/':ARTICLES.map(a=>'/mutfak-defteri/'+a.id+'.html')};
 for(const url of urls){
  const file=url.slice(1)+(url.endsWith('/')?'index.html':'');
  let h=read(file);
  const lang=h.match(/<html lang="([a-z]{2})"/)?.[1];
  if(!locale[lang])throw Error('Unknown HTML language '+url);
  const entry=byPath.get(url);
  h=completeMeta(h,url,lang);
  if(entry)h=addRecipeSchema(h,entry.r,entry.lang,url,entry.image,suggestedServings,recipeKcal,INGREDIENTS);
  else if(allPaths[url])h=listSchema(h,url,lang,allPaths[url]);
  else if(url==='/'){
   const website={'@context':'https://schema.org','@type':'WebSite',name:'3in1Kitchen',alternateName:'the3in1kitchen',url:BASE+'/',inLanguage:'tr'};
   h=replaceSchema(h,website);
   h=h.replace("<noscript>Tarifleri görmek için JavaScript'i etkinleştirin.</noscript>",'<noscript><h1>3 Malzeme, Sınırsız İlham.</h1><p>JavaScript olmadan da tarifleri ve makaleleri okuyabilirsin.</p><p><a href="./tarif/">Tarif koleksiyonu</a> · <a href="./mutfak-defteri/">Mutfak defteri</a></p></noscript>');
  }
  // Allergen list punctuation on translated pages.
  if(lang==='es'||lang==='pt')h=h.replace(/(Revisa las etiquetas:|Confira os rótulos:)<\/strong> ([^<]+?) (Los ingredientes de|Os ingredientes de)/,(_m,a,b,c)=>a+'</strong> '+b.replace(/\.$/,'')+'. '+c);
  write(file,h.trimEnd());
 }
 return {recipePages:byPath.size,images:known.length};
}
module.exports={enhanceSEO,energyEstimator};
