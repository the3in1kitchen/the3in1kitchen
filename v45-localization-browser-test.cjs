'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const {data,url}=require('./locales/recipes.cjs');
const recipes=['trabzon-kuymak','japonya-onigiri','tofu-hindistan-cevizi-kurkuma','tayland-mango-pirinc','patlican-tahin-sarimsak','karpuz-limon-nane',...require('./locales/v51-recipes.cjs').map(row=>row[0])];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  for(const width of [320,1280]){
   const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
   page.setDefaultTimeout(6000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',r=>{
    const u=new URL(r.request().url());if(u.hostname!=='localhost')return r.abort();
    const f=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
    return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({path:f}):r.abort();
   });
   for(const id of recipes){
    await page.goto('https://localhost/en/recipes/'+id+'.html');
    for(const lang of ['es','pt']){
     const target=url(lang,id);
     await page.locator('a[lang='+lang+'][href="'+target+'"]').first().click();
     await page.waitForURL('https://localhost'+target);
     assert.equal(await page.locator('html').getAttribute('lang'),lang);
     assert.equal(await page.locator('article h1').textContent(),data[id][lang].title);
     assert.equal(await page.locator('.ingredients li').count(),3);
     assert.equal(await page.locator('.steps li').count(),3);
     assert(await page.locator('.recipe-facts').isVisible());
     assert(await page.locator('[data-recipe-energy]').isVisible());
     assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await page.locator('header a[lang=tr]').click();await page.waitForURL('https://localhost/tarif/'+id+'.html');
    assert.equal(await page.locator('html').getAttribute('lang'),'tr');
    assert.deepEqual(errors,[]);
    console.log('PASS four-language recipe traversal',id,width);
   }
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
