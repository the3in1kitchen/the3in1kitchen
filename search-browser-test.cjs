'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 for(const width of [320,1280]){
  const page=await browser.newPage({viewport:{width,height:1000},serviceWorkers:'block'});
  await page.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.hostname!=='localhost')return route.fulfill({json:[],headers:{'access-control-allow-origin':'*'}});
   const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
   return fs.existsSync(file)?route.fulfill({path:file}):route.abort();
  });
  page.setDefaultTimeout(4000);
  await page.goto('https://localhost/#discover');
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.selectOption('#search-cuisine','Türkiye ve yöreleri');
  await page.reload();
  await page.waitForSelector('#search-cuisine');
  assert.equal(await page.inputValue('#search-cuisine'),'Türkiye ve yöreleri');
  assert(await page.evaluate(()=>{const regions=new Set(RECIPES.filter(dietOK).map(r=>r.origin));return regions.size>=5&&[...regions].every(v=>v.startsWith('Türkiye'))}));
  for(const [i,v] of ['Yumurta','Peynir','Domates'].entries())
   await page.fill('#search-form [name=ingredient'+i+']',v);
  await page.selectOption('#portion-count','8');
  await page.selectOption('#search-cuisine','Asya mutfakları');
  assert(await page.evaluate(()=>new Set(RECIPES.filter(dietOK).map(r=>r.origin)).size===5));
  await page.click('.search-submit');
  const action=page.locator('[data-extra="all-cuisines"]');
  await action.waitFor();
  assert.equal(await page.inputValue('#cuisine'),'Asya mutfakları');
  await page.evaluate(()=>{excluded.add('egg');render()});
  assert.equal(await action.count(),0);
  await page.evaluate(()=>{excluded.delete('egg');kcalTarget=1;kcalMode='max';render()});
  assert.equal(await action.count(),0);
  await page.evaluate(()=>{kcalTarget=null;excluded.add('basil');render()});
  await action.click();
  assert.equal(await page.inputValue('#cuisine'),'all');
  assert.equal(await page.inputValue('#portion-count'),'8');
  assert(await page.evaluate(()=>excluded.has('basil')));
  assert(await page.locator('.recipe-card').first().innerText().then(t=>/domatesli peynirli yumurta/i.test(t)));
  assert.equal(await action.count(),0);
  await page.goto('https://localhost/#compose');
  await page.locator('.local-draft summary').click();
  await page.fill('#club-compose-form [name=ingredient0]','Patates');
  await page.goto('https://localhost/#discover');
  assert.equal(await page.inputValue('#search-form [name=ingredient0]'),'Yumurta');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS cuisine fallback and independent forms',width);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
