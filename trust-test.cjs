const fs=require('node:fs'),assert=require('node:assert/strict');
const pages=['gizlilik','cerez','hakkimizda','iletisim'];
const root=fs.readFileSync('index.html','utf8'),sitemap=fs.readFileSync('sitemap.xml','utf8'),auth=fs.readFileSync('account.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
for(const p of pages){
 const html=fs.readFileSync(p+'/index.html','utf8');
 assert(html.includes('https://the3in1kitchen.com/'+p+'/'));
 assert(!/<script\b/i.test(html));assert(!/<iframe\b/i.test(html));
 assert(root.includes('./'+p+'/'));assert(sitemap.includes('https://the3in1kitchen.com/'+p+'/'));
 assert(html.includes('/gizlilik/')&&html.includes('/iletisim/'));
}
assert(fs.readFileSync('gizlilik/index.html','utf8').includes('Oğuz Ersin'));
assert(fs.readFileSync('gizlilik/index.html','utf8').includes('the3in1kitchen@gmail.com'));
assert(auth.includes('Gizlilik ve kişisel veri açıklamasını'));assert(auth.includes('reklam veya pazarlama izni değildir'));
assert(root.includes('community.js?v=27'));assert(sw.includes('community.js?v=27'));assert(fs.readFileSync('gizlilik/index.html','utf8').includes('yayın öncesi moderasyon'));
assert(root.includes('frame-src \'none\''));
console.log('PASS all four trust pages, public owner identity, support links, no trackers/iframes, signup disclosure, moderated text community disclosed');
