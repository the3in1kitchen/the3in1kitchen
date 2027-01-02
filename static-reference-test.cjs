'use strict';
// Verify local links and assets referenced by the generated publication.
// This check intentionally makes no requests to third-party sites.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const origin='https://the3in1kitchen.com';
const root=__dirname;
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>{
 if(e.name.startsWith('.')||e.name==='node_modules')return [];
 const file=path.join(dir,e.name);
 return e.isDirectory()?walk(file):e.isFile()&&file.endsWith('.html')?[file]:[];
});
const unescape=value=>value.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const missing=[];
let count=0;
const pages=walk(root);
for(const file of pages){
 const page=path.relative(root,file).split(path.sep).join('/');
 const base=origin+'/'+page;
 const html=fs.readFileSync(file,'utf8');
 for(const match of html.matchAll(/<(?:a|link|script|img|source|video)\b[^>]*>/gi)){
  for(const [,raw] of match[0].matchAll(/\b(?:href|src|poster)="([^"]+)"/gi)){
   let url;
   try{url=new URL(unescape(raw),base)}catch{missing.push(page+' invalid URL '+raw);continue}
   if(url.origin!==origin)continue;
   count++;
   const local=path.resolve(root,'.'+decodeURIComponent(url.pathname));
   if(!local.startsWith(root+path.sep)&&local!==root){missing.push(page+' invalid path '+raw);continue}
   try{
    const target=fs.statSync(local).isDirectory()?path.join(local,'index.html'):local;
    if(!fs.statSync(target).isFile())missing.push(page+' invalid target '+raw);
   }catch{missing.push(page+' missing '+raw)}
  }
 }
}
assert.deepEqual(missing,[]);
assert(pages.length>=900&&count>20000);
console.log('PASS '+pages.length+' HTML pages, '+count+' internal links and assets present');
