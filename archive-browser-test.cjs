'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),headless:true});
 try{
 for(const width of [360,1280]){
 const page=await b.newPage({viewport:{width,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{
 const path=new URL(route.request().url()).pathname;
 if(!/^\/(tarif\/|mutfak-defteri\/|[a-z-]+\.(js|css)|[a-z0-9-]+\.(webp|png))$/.test(path))return route.abort();
 const file='.'+path+(path.endsWith('/')?'index.html':'');
 return fs.existsSync(file)?route.fulfill({path:file}):route.abort();
 });
 for(const [url,selector,n,term,topic] of [['tarif/','.listing>a',312,'yogurt','Atıştırmalık'],['mutfak-defteri/','.journal-list>a',86,'armut','Mutfak teknikleri']]){
 await page.goto('https://localhost/'+url);
 const visible=page.locator(selector+':visible'),input=page.locator('[name=term]');
 assert.equal(await visible.count(),n);
 await input.fill(term);const count=await visible.count();assert(count>0&&count<n);
 await page.selectOption('[name=topic]',{label:topic});assert(await visible.count()>0);
 if(n===312){await page.selectOption('[name=limit]','15');assert(await visible.count()>0);assert(await visible.evaluateAll(nodes=>nodes.every(x=>Number(x.dataset.minutes)<=15)))}
 await input.fill('zzzz987654');assert.equal(await visible.count(),0);assert(await page.locator('[data-empty]').isVisible());
 await page.click('[type=reset]');await page.waitForFunction(n=>document.querySelector("output").textContent.startsWith(n+" "),n);assert.equal(await visible.count(),n);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 console.log('PASS',url,width);
 }
 await page.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
