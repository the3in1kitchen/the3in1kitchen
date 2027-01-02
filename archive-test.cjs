'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
for(const [folder,kind,total,q,category] of [['tarif','recipe',320,'YOGURT','Atıştırmalık'],['mutfak-defteri','journal',90,'armut','Mutfak teknikleri']]){
 const html=read(folder+'/index.html');
 assert(html.includes('data-archive="'+kind+'"'));assert(html.includes('archive.js?v=42'));
 const groups=Array.from(html.matchAll(kind==='recipe'?/<section class="index-section"><h2>(.*?)<\/h2>(.*?)<\/section>/gs:/<div class="journal-list">()(.*?)<\/main>/gs),([,heading,body])=>{
  const links=Array.from(body.matchAll(/<a ([^>]*)>(.*?)<\/a>/gs),([,attrs,h])=>{
   const nodes=Array.from(h.matchAll(/<(span|strong|small|h2|p)>(.*?)<\/\1>/g),([,tag,textContent])=>({tag,textContent}));
   return {querySelectorAll:()=>nodes,querySelector:tag=>nodes.find(n=>n.tag===tag),dataset:{minutes:attrs.match(/data-minutes="(\d+)"/)?.[1],origin:attrs.match(/data-origin="([^"]*)"/)?.[1],cuisineGroup:attrs.match(/data-cuisine-group="([^"]*)"/)?.[1]}};
  });
  return {links,querySelector:()=>({textContent:heading}),querySelectorAll:()=>links};
 });
 const term={value:'',focus(){}},topic={value:''},limit=kind==='recipe'?{value:''}:undefined;
 const cuisine=kind==='recipe'?{value:''}:undefined;
 const jump={style:{}},listeners={},status={},empty={},form={elements:{term,topic,limit,cuisine},dataset:{archive:kind},querySelector:k=>k==='output'?status:k==='.archive-fields'?{append:b=>assert.equal(b,jump)}:empty,addEventListener:(k,f)=>listeners[k]=f};
 vm.runInNewContext(read('archive.js'),{document:{addEventListener(){},createElement:()=>jump,querySelector:()=>form,querySelectorAll:()=>groups},window:{addEventListener(){}},setTimeout:f=>f()});
 const visible=()=>groups.flatMap(x=>x.links).filter(x=>!x.hidden);
 assert.equal(visible().length,total);term.value=q;listeners.input();const match=visible().length;assert(match>0&&match<total);
 topic.value=category;listeners.change();assert(visible().length>0);
 if(limit){limit.value='15';listeners.change();assert(visible().length>0&&visible().every(x=>Number(x.dataset.minutes)<=15));}
 if(cuisine){
  term.value=topic.value=limit.value='';
  cuisine.value='Asya mutfakları';listeners.change();
  assert(visible().length>0&&visible().every(x=>x.dataset.cuisineGroup===cuisine.value));
  assert(new Set(visible().map(x=>x.dataset.origin)).size===5);
  cuisine.value='Türkiye ve yöreleri';listeners.change();
  assert(visible().length>0&&visible().every(x=>x.dataset.origin.startsWith('Türkiye')));
  cuisine.value='İtalya esintisi';listeners.change();
  assert(visible().length>0&&visible().every(x=>x.dataset.origin===cuisine.value));
 }
 term.value='zzzz987654';listeners.input();assert.equal(visible().length,0);assert.equal(empty.hidden,false);assert.equal(jump.style.display,'none');
 term.value=topic.value='';if(limit)limit.value='';if(cuisine)cuisine.value='';listeners.reset();assert.equal(visible().length,total);assert(empty.hidden);assert.equal(jump.style.display,'');
 console.log('PASS archive interaction against generated HTML',kind,total);
}
