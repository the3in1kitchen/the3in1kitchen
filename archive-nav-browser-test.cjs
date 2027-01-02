'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const {destinations}=require('./archive-nav.cjs');
const preview=process.env.ARCHIVE_NAV_PREVIEW;
const pages=[...Object.entries(destinations),['tr','/mutfak-defteri/']];
async function intercept(page){
 await page.route('**/*',r=>{
  const url=new URL(r.request().url());
  if(url.hostname!=='localhost')return r.abort();
  const file=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'');
  return fs.existsSync(file)&&fs.statSync(file).isFile()?r.fulfill({path:file}):r.abort();
 });
}
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  for(const width of [320,390,768,1280]){
   const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));await intercept(page);
   for(const [lang,url] of pages){
    await page.goto('https://localhost'+url);
    const menu=page.locator('.archive-language-menu'),toggle=menu.locator('summary'),pop=menu.locator('.archive-language-popover');
    const box=await toggle.boundingBox();assert.equal(box.width,46);assert.equal(box.height,46);
    const brand=await page.locator('.archive-header .brand').boundingBox();
    assert(Math.abs(brand.y+brand.height/2-box.y-box.height/2)<1);
    assert(brand.x+brand.width<=box.x);
    const navButtons=await page.locator('.archive-primary-links a').evaluateAll(nodes=>nodes.map(n=>({height:n.offsetHeight,y:n.getBoundingClientRect().y})));
    assert(navButtons.every(n=>n.height===46));if(width>680)assert(navButtons.every(n=>Math.abs(n.y-box.y)<1));
    if(lang!=='tr'){
     const actions=await page.locator('.en-filter .actions button').evaluateAll(nodes=>nodes.map(n=>({h:n.offsetHeight,y:n.getBoundingClientRect().y})));
     assert(actions.every(a=>a.h===46&&Math.abs(a.y-actions[0].y)<1));
     const fields=await page.locator('.en-fields select').evaluateAll(nodes=>nodes.map(n=>({height:n.offsetHeight,left:n.getBoundingClientRect().left,width:n.offsetWidth})));
     assert(fields.every(f=>f.height===46));
     if(width<=480)assert(fields.every(f=>Math.abs(f.left-fields[0].left)<1&&f.width===fields[0].width));

     const cuisine=page.locator('#en-cuisine,#locale-cuisine');
     assert(await cuisine.locator('option[value=group-turkiye]').count());
     assert.equal(await cuisine.locator('option[value=group-asia]').count(),1);
     await cuisine.selectOption('group-turkiye');await page.locator('.en-filter button[type=submit]').click();
     const visible=page.locator('.en-recipe-link:visible');
     assert.equal(await visible.count(),lang==='en'?13:11);
     assert(await visible.evaluateAll(nodes=>nodes.every(n=>n.dataset.cuisineGroup==='group-turkiye')));
     await cuisine.selectOption('group-asia');await page.locator('.en-filter button[type=submit]').click();
     assert.equal(await visible.count(),lang==='en'?11:10);
     assert(await visible.evaluateAll(nodes=>nodes.every(n=>n.dataset.cuisineGroup==='group-asia')));

     await page.locator('.en-filter button[type=reset]').click();await page.waitForFunction(n=>document.querySelectorAll('.en-recipe-link:not([hidden])').length===n,lang==='en'?320:80,{timeout:5000});
    }
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await toggle.click();assert(await pop.isVisible());
    const pb=await pop.boundingBox();assert(pb.x>=0&&pb.x+pb.width<=width);
    assert.equal(await menu.locator('a[aria-current=true]').getAttribute('lang'),lang);
    assert.equal(await menu.locator('a').count(),4);
    if(preview&&((width===1280&&lang==='en')||(width===390&&lang==='pt')))await page.screenshot({path:path.join(preview,'3in1Kitchen-'+lang+'-arsiv.png')});
    await page.keyboard.press('Escape');assert(!await pop.isVisible());assert(await toggle.evaluate(el=>el===document.activeElement));
    await toggle.click();await page.mouse.click(4,4);assert(!await pop.isVisible());
    await toggle.click();const next=lang==='es'?'tr':'es';await menu.locator('a[lang='+next+']').click();
    await page.waitForURL('https://localhost'+destinations[next]);
    assert.equal(await page.locator('html').getAttribute('lang'),next);
    assert.deepEqual(errors,[]);
    console.log('PASS archive header, switch and filters',url,width);
   }
   await page.close();
  }
  const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:850}});await intercept(nojs);
  await nojs.goto('https://localhost/en/recipes/');
  await nojs.locator('.archive-language-trigger').click();
  await nojs.locator('.archive-language-popover a[lang=pt]').click();await nojs.waitForURL('https://localhost/pt/receitas/');
  assert.equal(await nojs.locator('.en-recipe-link').count(),80);
  console.log('PASS native menu and public recipe links without JavaScript');
  await nojs.close();
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
