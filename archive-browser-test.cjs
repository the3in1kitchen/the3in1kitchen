'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{}),headless:true});
 try{
 for(const width of [320,390,1280]){
 const page=await b.newPage({hasTouch:width<500,viewport:{width,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',route=>{
 const path=new URL(route.request().url()).pathname;
 
 if(!/^\/((tarif|mutfak-defteri)\/([a-z0-9-]+\.html)?|[a-z-]+\.(js|css)|[a-z0-9-]+\.(webp|png))$/.test(path))return route.abort();
 const file='.'+path+(path.endsWith('/')?'index.html':'');
 return fs.existsSync(file)?route.fulfill({path:file}):route.abort();
 });
 for(const [url,selector,n,term,topic] of [['tarif/','.listing>a',320,'yogurt','Atıştırmalık'],['mutfak-defteri/','.journal-list>a',90,'armut','Mutfak teknikleri']]){
 await page.goto('https://localhost/'+url);
 const visible=page.locator(selector+':visible'),input=page.locator('[name=term]');
 assert.equal(await visible.count(),n);
 await input.fill(term);const count=await visible.count();assert(count>0&&count<n);
 await page.selectOption('[name=topic]',{label:topic});assert(await visible.count()>0);
 if(n===320){await page.selectOption('[name=limit]','15');assert(await visible.count()>0);assert(await visible.evaluateAll(nodes=>nodes.every(x=>Number(x.dataset.minutes)<=15)))}
 let selectedCuisine='';
 if(n===320){
  const first=visible.first();
  selectedCuisine=await first.getAttribute('data-cuisine-group')||await first.getAttribute('data-origin');
  await page.selectOption('[name=cuisine]',selectedCuisine);
  assert(await visible.count()>0);
  assert(await visible.evaluateAll((nodes,c)=>nodes.every(x=>x.dataset.origin===c||x.dataset.cuisineGroup===c),selectedCuisine));
 }
 const jump=page.locator('[data-archive] button[type=submit]');
 if(width<500)await jump.tap();else await input.press('Enter');
 assert(await visible.first().evaluate(el=>document.activeElement===el));
 const filtered=await visible.count(),card=visible.last();
 await card.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
 const href=await card.getAttribute('href'),top=(await card.boundingBox()).y;
 if(width<500)await card.tap();else await card.press('Enter');
 await page.waitForURL('https://localhost'+href);
 assert(await page.locator('article h1').isVisible());
 await page.goBack();
 await page.waitForFunction(h=>document.activeElement.getAttribute('href')===h,href,{timeout:3000});
 assert.equal(page.url(),'https://localhost/'+url);
 assert.equal(await input.inputValue(),term);
 assert.equal(await page.inputValue('[name=topic]'),topic);
 if(n===320){assert.equal(await page.inputValue('[name=limit]'),'15');assert.equal(await page.inputValue('[name=cuisine]'),selectedCuisine)}
 assert.equal(await visible.count(),filtered);
 assert(Math.abs((await card.boundingBox()).y-top)<3);
 await input.fill('zzzz987654');assert(!await jump.isVisible());assert.equal(await visible.count(),0);assert(await page.locator('[data-empty]').isVisible());
 await page.click('[type=reset]');await page.waitForFunction(n=>document.querySelector("output").textContent.startsWith(n+" "),n);assert.equal(await visible.count(),n);
 if(n===320)assert.equal(await page.inputValue('[name=cuisine]'),'');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 console.log('PASS',url,width);
 }
 await page.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
