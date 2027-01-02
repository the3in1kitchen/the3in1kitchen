'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
 for(const width of [320,390,560,600,768,821,1050,1440]){
  const page=await browser.newPage({viewport:{width,height:1000},serviceWorkers:'block'});
  await page.route('**/*',route=>{
   const url=new URL(route.request().url());
   if(url.hostname!=='localhost')return route.fulfill({json:[],headers:{'access-control-allow-origin':'*'}});
   const file=url.pathname==='/'?'index.html':url.pathname.slice(1);
   return fs.existsSync(file)?route.fulfill({path:file}):route.abort();
  });
  for(const view of ['home','discover']){
   await page.goto('https://localhost/#'+view);
   await page.locator(view==='home'?'.club-home-search':'.club-discover').waitFor();
   await page.selectOption('#search-cuisine',{index:1});
   await page.click('[data-portion-delta="1"]');
   const form=page.locator('#search-form');
   const [a,b,c,label,minus,num,plus,region,cuisine,filters,submit]=await Promise.all(
    ['input[name=ingredient0]','input[name=ingredient1]','input[name=ingredient2]','[for=portion-count]','[data-portion-delta="-1"]','#portion-count','[data-portion-delta="1"]','.cuisine-select','#search-cuisine','summary','.search-submit'].map(s=>form.locator(s).first().boundingBox()));
   const close=(x,y)=>assert(Math.abs(x-y)<1.1,width+' '+view+' '+x+' vs '+y);
   for(const box of [a,b,c,minus,num,plus,cuisine])close(box.height,48);
   close(minus.y,num.y);close(plus.y,num.y);close(region.x,cuisine.x);
   close(label.x,minus.x);close(minus.x,submit.x);close(cuisine.x+cuisine.width,submit.x+submit.width);
   if(width>=600){close(label.y,region.y);close(num.y,cuisine.y)}
   else{close(cuisine.x,minus.x);assert(cuisine.y>num.y+48)}
   if(width>820){close(a.x,minus.x);close(b.x,cuisine.x);close(a.width,plus.x+plus.width-minus.x)}
   assert(filters.y>cuisine.y+48&&submit.y>filters.y+filters.height);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(process.env.LAYOUT_PREVIEW&&view==='home')await form.screenshot({path:'/tmp/form-'+width+'.png'});
   console.log('PASS',view,width);
  }
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
