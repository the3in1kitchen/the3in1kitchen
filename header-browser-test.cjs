'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const preview=process.env.HEADER_PREVIEW_DIR;
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 for(const width of [320,390,560,600,768,820,821,980,1280,1440]){
  const page=await browser.newPage({viewport:{width,height:width<821?850:960},serviceWorkers:'block'});
  page.setDefaultTimeout(5000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.hostname!=='localhost')return route.fulfill({json:[],headers:{'access-control-allow-origin':'*'}});
   const file=url.pathname.endsWith('/')?url.pathname.slice(1)+'index.html':url.pathname.slice(1);
   return fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.abort();
  });
  await page.goto('https://localhost/#home');await page.locator('.club-home-search').waitFor();
  const globe=page.locator('.language-trigger'),chef=page.locator('#account-nav-status');
  const gb=await globe.boundingBox();
  assert.equal(gb.width,46);assert.equal(gb.height,46);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal(await page.locator('footer a[hreflang],footer a[lang]').count(),0);
  assert.equal(await page.locator('footer a[href="./en/recipes/"], footer a[href="./es/recetas/"], footer a[href="./pt/receitas/"]').count(),0);
  if(width>=821){
   assert(await chef.isVisible());
   const boxes=await page.locator('.nav-links .nav-link,.desktop-compose,.chef-profile').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {h:r.height,y:r.y,x:r.x,right:r.right}}));
   assert(boxes.every(b=>b.h===46&&Math.abs(b.y-gb.y)<0.6));
   const nav=await page.locator('.nav-links').boundingBox();
   if(width>=980)assert(Math.abs(nav.x+nav.width/2-width/2)<1);
   assert(nav.x>=(await page.locator('.logo').boundingBox()).x+(await page.locator('.logo').boundingBox()).width);
   assert(nav.x+nav.width<=gb.x);
   assert.equal(await chef.getAttribute('aria-label'),'Giriş / Üye ol');
   assert.equal((await chef.textContent()).trim(),'');
   assert((await chef.locator('path').getAttribute('d')).startsWith('M7 14.2'));
   assert.equal(await page.locator('.nav-links .line-icon').count(),0);
  }else{
   assert(!await chef.isVisible());
   assert(await page.locator('.club-bottom-nav [data-go=profile] svg').isVisible());
   assert(await page.locator('.club-bottom-nav [data-go=compose]').isVisible());
  }
  if(preview&&(width===1280||width===390))await page.screenshot({path:path.join(preview,width===1280?'3in1Kitchen-masaustu.png':'3in1Kitchen-mobil.png')});
  await globe.click();
  const pop=page.locator('.language-popover');
  assert(await pop.isVisible());
  const pb=await pop.boundingBox();
  assert(pb.x>=0&&pb.x+pb.width<=width);
  assert.deepEqual(await pop.locator('a').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('lang'))),['tr','en','pt','es']);
  assert(await pop.locator('a[aria-current=true]').isVisible());
  if(preview&&width===1280)await page.screenshot({path:path.join(preview,'3in1Kitchen-dil-menusu.png')});
  await page.keyboard.press('Escape');
  assert(!await pop.isVisible());
  assert(await globe.evaluate(el=>el===document.activeElement));
  await globe.click();await page.mouse.click(5,5);
  assert(!await pop.isVisible());
  for(const [lang,url] of [['en','en/recipes/'],['pt','pt/receitas/'],['es','es/recetas/']]){
   await globe.click();await pop.locator('a[lang='+lang+']').click();
   await page.waitForURL('https://localhost/'+url);
   assert((await page.locator('html').getAttribute('lang')).startsWith(lang));
   await page.goto('https://localhost/#home');
  }
  await globe.click();await pop.locator('a[lang=tr]').click();
  assert(!await pop.isVisible());
  await page.locator('.club-home-search').waitFor();
  const profile=width>=821?chef:page.locator('.club-bottom-nav [data-go=profile]');
  await profile.click();await page.waitForURL('https://localhost/#profile');
  await page.locator('.account-card').waitFor();
  assert.equal(await chef.locator('svg').count(),1);
  assert.equal((await chef.textContent()).trim(),'');
  assert.deepEqual(errors,[]);
  console.log('PASS header controls and navigation',width);
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
