'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try {
  for(const width of [320,1280]){
   const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   page.setDefaultTimeout(5000);
   await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copied=t}}});
    Object.defineProperty(navigator,'share',{value:async data=>{window.shared=data.text;window.sharedUrl=data.url}});
   });
   await page.route('**/*',route=>{
    const u=new URL(route.request().url());
    if(u.hostname!=='localhost')return route.fulfill({json:[],headers:{'access-control-allow-origin':'*'}});
    const f=u.pathname==='/'?'index.html':u.pathname.slice(1);
    return fs.existsSync(f)?route.fulfill({path:f}):route.abort();
   });
   await page.goto('https://localhost/#recipe/firinda-citir-patates');
   await page.selectOption('[data-base-portions]','2');
   await page.selectOption('#portion-count','4');
   const action=name=>page.locator('[data-extra="'+name+'"]').first().click();
   await action('ingredients');
   const copied=await page.evaluate(()=>window.copied);
   assert.equal(copied.split('\n').length,3);
   for(const amount of ['800 g','2 yemek kaşığı','1 çay kaşığı']){
    assert(copied.includes(amount));
    assert((await page.locator('article.detail').innerText()).includes(amount));
   }
   await action('share-detail');
   const shared=await page.evaluate(()=>window.shared);
   assert(shared.includes(copied)&&shared.includes('4 kişilik'));
   const whatsapp=await page.locator('a[href^="https://wa.me/"]').evaluateAll(links=>links.map(a=>new URL(a.href).searchParams.get('text')));
   assert(whatsapp.includes(shared));
   const url=shared.split('\n').pop();
   assert.equal(url,'https://the3in1kitchen.com/#recipe/firinda-citir-patates?servings=4&base=2');
   await page.locator('[data-share="firinda-citir-patates"]').click();
   assert.equal(await page.evaluate(()=>window.sharedUrl),url);
   await page.evaluate(()=>{query=['patates','',''];pantryMode=false;render()});
   await action('missing');
   assert.equal(await page.evaluate(()=>window.copied),copied.split('\n').slice(1).join('\n'));
   await page.evaluate(()=>{pantryMode=true;render()});
   await action('missing');
   assert.equal(await page.evaluate(()=>window.copied),'Tüm malzemeler hazır');
   assert.equal(await page.locator('[data-extra="market-missing"]').count(),0);
   await page.selectOption('#portion-count','6');
   await action('ingredients');
   const six=await page.evaluate(()=>window.copied);
   assert(six.includes('1.200 g')&&six.includes('3 yemek kaşığı')&&six.includes('1,5 çay kaşığı'));
   await page.goto(url.replace('the3in1kitchen.com','localhost'));
   await page.waitForFunction(()=>document.querySelector('#portion-count')?.value==='4');
   assert.equal(await page.locator('[data-base-portions]').inputValue(),'2');
   assert((await page.locator('article.detail').innerText()).includes('800 g'));
   await page.reload();
   assert.equal(await page.locator('#portion-count').inputValue(),'4');
   assert.equal(await page.locator('[data-base-portions]').inputValue(),'2');
   await page.selectOption('#portion-count','8');
   await action('ingredients');
   assert((await page.evaluate(()=>window.copied)).includes('1.600 g'));
   assert.equal(await page.locator('#portion-count').inputValue(),'8');
   await page.goto('https://localhost/#recipe/armut-sut-tarcin?servings=20&base=1');
   assert.equal(await page.locator('#portion-count').inputValue(),'20');
   assert.equal(await page.locator('[data-base-portions]').inputValue(),'1');
   await page.goBack();
   await page.waitForFunction(()=>document.querySelector('#portion-count')?.value==='4');
   assert.equal(await page.locator('[data-base-portions]').inputValue(),'2');
   assert.deepEqual(errors,[]);
   console.log('PASS portion controls, copy, share, WhatsApp URL and pantry',width);
   await page.close();
  }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
