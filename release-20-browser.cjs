'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox'],headless:true});
 try{
  for(const width of [390,768,1440]){
   const page=await browser.newPage({viewport:{width,height:844},isMobile:width<500,deviceScaleFactor:1});
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   // No live auth/community side effects during local automated browser tests.
   await page.route('https://ishzryylfxlbmlbtfaqi.supabase.co/**',r=>r.fulfill({json:[],headers:{'access-control-allow-origin':'*'}}));
   await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
   await page.getByRole('heading',{name:'3 Malzeme, Sınırsız İlham.'}).waitFor();
   const noOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
   assert(await noOverflow(),'home overflow '+width);
   await page.locator('input[name=ingredient0]').fill('yumurta');
   await page.locator('input[name=ingredient1]').fill('peynir');
   await page.locator('input[name=ingredient2]').fill('domates');
   await page.getByRole('button',{name:/Tarif bul/}).first().click();
   await page.getByText('Tam eşleşen tarifler',{exact:true}).waitFor();
   assert.equal(await page.getByText('Domatesli peynirli yumurta',{exact:true}).count(),1);
   assert(await noOverflow(),'results overflow '+width);
   await page.goto('http://127.0.0.1:8765/#home');
   await page.locator('input[name=ingredient0]').fill('domats');
   await page.locator('input[name=ingredient1]').fill('');
   await page.locator('input[name=ingredient2]').fill('');
   await page.getByRole('button',{name:/Tarif bul/}).first().click();
   await page.getByText(/Şunu mu demek istedin/).waitFor();
   assert.equal(await page.locator('.recipe-card').count(),0);
   await page.goto('http://127.0.0.1:8765/tarif/domatesli-peynirli-yumurta.html');
   await page.locator('.recipe-facts').waitFor();assert(await noOverflow(),'static recipe overflow '+width);
   assert.equal(await page.locator('iframe').count(),0);
   await page.screenshot({path:'/tmp/3in1-v20-recipe-'+width+'.png',fullPage:true});
   await page.goto('http://127.0.0.1:8765/'); await page.getByRole('heading',{name:'3 Malzeme, Sınırsız İlham.'}).waitFor();
   await page.screenshot({path:'/tmp/3in1-v20-home-'+width+'.png',fullPage:false});
   assert.deepEqual(errors,[]);await page.close();console.log('PASS Chromium '+width+' px: home, search, unknown, recipe');
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
