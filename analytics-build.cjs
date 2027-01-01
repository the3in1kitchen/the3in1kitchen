'use strict';
// Install the consent controls on public content routes; trust pages remain script-free after SEO generation.
function addAnalytics(html){
 if(html.includes('src="/analytics.js?v=31"'))return html;
 return html.replace('</head>','<link rel="stylesheet" href="/analytics.css?v=31"><script src="/analytics.js?v=31" defer></script></head>');
}
function buildAnalytics(urls,read,write){for(const u of urls){if(['/gizlilik/','/cerez/','/hakkimizda/','/iletisim/'].includes(u))continue;const file=u.slice(1)+(u.endsWith('/')?'index.html':'');const h=read(file);write(file,addAnalytics(h).trimEnd());}}
module.exports={addAnalytics,buildAnalytics};
