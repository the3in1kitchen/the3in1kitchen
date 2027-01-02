// Local real-Chromium visual and input-flow test. Supabase HTTP is intercepted
// with explicit fixtures; this deliberately does not claim live public posting.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const root=process.env.CLUB_TEST_URL||'http://127.0.0.1:8765';
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 try{
 for(const size of [{width:1440,height:900},{width:390,height:844}]){
  const page=await browser.newPage({viewport:size,isMobile:size.width<500,deviceScaleFactor:1});
  page.setDefaultTimeout(6000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://ishzryylfxlbmlbtfaqi.supabase.co/rest/v1/**',async route=>{
    const data=route.request().url().includes('club_challenges')?[{id:'test',slug:'ilk-3-malzeme-meydan-okumasi',title:'Üç malzemeyle yaratıcı bir tabak',description:'Evdeki üç malzemeyle kendine özgü bir tabak oluştur.',opens_at:'2027-01-04T06:00:00Z',closes_at:'2027-01-08T20:59:00Z'}]:[];
    await route.fulfill({json:data,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey'}});
  });
  await page.goto(root,{waitUntil:'domcontentloaded'});await page.getByText('Henüz yayımlanmış gönderi yok.',{exact:false}).waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'),'tr');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');
  await page.screenshot({path:path.join('/tmp','club-home-'+size.width+'.png'),fullPage:true});
  await page.locator('.club-welcome').getByText('Üç malzemeyle soru sor',{exact:true}).click();await page.locator('.local-draft summary').click();await page.locator('#club-compose-form').waitFor();
  const start=Date.now();await page.locator('#club-photo').setInputFiles(path.resolve('food-1.webp'));await page.getByText('Fotoğraf hazır; cihazında kalacak.').waitFor();
  console.log('Photo compression '+size.width+': '+(Date.now()-start)+' ms (local only)');
  for(const [key,value] of Object.entries({ingredient0:'Yumurta',ingredient1:'Lor',ingredient2:'Ekmek',title:'Deneme tabağı',story:'Tavada hazırladım.'}))await page.locator('[name="'+key+'"]').fill(value);
  await page.locator('#club-compose-form button[type=submit]').click();
  await page.getByText('Taslak bu cihazda kaydedildi. Henüz yayımlanmadı.').waitFor();
  await page.screenshot({path:path.join('/tmp','club-compose-'+size.width+'.png'),fullPage:true});
  await page.goto(root+'/#profile');await page.getByText('Cihazındaki gönderi taslağı: Deneme tabağı',{exact:true}).waitFor();
  await page.goto(root+'/#discover');await page.getByRole('heading',{name:'Tarif keşfi',exact:true}).waitFor();
  assert.equal(await page.locator('.recipe-card').count(),12);
  await page.goto(root+'/#recipe/domatesli-peynirli-yumurta');await page.getByRole('heading',{name:'Domatesli peynirli yumurta'}).waitFor();
  assert.equal(await page.getByText('Yakındaki marketler',{exact:true}).count(),0);
  assert.deepEqual(errors,[]);
  await page.close();console.log('PASS browser '+size.width+'x'+size.height);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
