'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const archivePaths=['tarif/','en/recipes/','es/recetas/','pt/receitas/','mutfak-defteri/'];
const recipePaths=archivePaths.map(dir=>dir+fs.readdirSync(dir).find(name=>name!=='index.html'&&name.endsWith('.html')));
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const page=await browser.newPage({serviceWorkers:'block'});
  const errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file='.'+u.pathname+(u.pathname.endsWith('/')?'index.html':'');
   return u.hostname==='localhost'&&fs.existsSync(file)&&fs.statSync(file).isFile()?route.fulfill({path:file}):route.abort();
  });
  for(const file of [...archivePaths,...recipePaths]){
   await page.goto('https://localhost/'+file);
   for(const width of [320,360,390,430,431,480,680,681,760,768,1280]){
    await page.setViewportSize({width,height:880});
    const findings=await page.evaluate(()=>{
     const issues=[];
     if(document.documentElement.scrollWidth>innerWidth)issues.push('horizontal overflow');
     const links=[...document.querySelectorAll('header nav a, header summary, footer>a')].filter(el=>el.offsetWidth&&!el.closest('details:not([open]) .archive-language-popover'));
     const boxes=links.map(el=>el.getBoundingClientRect());
     boxes.forEach((box,i)=>{
      const label=links[i].textContent.trim()||links[i].getAttribute('aria-label')||'menu';
      if(innerWidth<=760&&(box.height<43.9||box.width<43.9))issues.push('small control: '+label);
      if(box.left<-.5||box.right>innerWidth+.5)issues.push('outside viewport: '+label);
      if(boxes.slice(i+1).some(k=>Math.min(k.right,box.right)>Math.max(k.left,box.left)+1&&Math.min(k.bottom,box.bottom)>Math.max(k.top,box.top)+1))issues.push('overlap: '+label);
     });
     return issues;
    });
    assert.deepEqual(findings,[],file+' @ '+width);
   }
   assert.deepEqual(errors,[]);
   console.log('PASS navigation tap size and layout across 11 widths',file);
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
