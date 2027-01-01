/* 3in1Kitchen first-party, opt-in coarse visit counts. No third-party analytics.
 * The private server sees only 4 languages, 5 public page groups, 5 source groups,
 * a boolean visit start and consent version. No identifier, email, URL or query.
 * The 30-minute inactivity marker stays inside this browser tab.
 */
(function(){
'use strict';
const ORIGIN='https://the3in1kitchen.com', API='https://ishzryylfxlbmlbtfaqi.supabase.co/functions/v1/traffic-count';
const KEY='sb_publishable_bRFRNW_ze9fsC5gizQhjSg_MTgR_F64';
const PREF='the3in1kitchen.traffic-consent.v1',LAST='the3in1kitchen.traffic-last.v1';
const TTL=180*86400000,IDLE=30*60000;
const messages={
 tr:{title:'Siteyi geliştirmemize yardımcı ol',body:'İstersen yalnızca toplam ziyaret ve sayfa görüntüleme ölçümüne izin ver. Hesap kimliğin, aramaların, tam bağlantılar veya kişisel profil bilgilerin ölçüme alınmaz. Sonuçlar herkese açık değildir.',yes:'Ölçüme izin ver',no:'İzin verme',settings:'Ziyaret ölçümü ayarları',privacy:'Gizlilik bilgileri',close:'Kapat',signal:'Tarayıcındaki gizlilik sinyali nedeniyle ziyaret ölçümü kapalı.',storage:'Tarayıcı tercihi kaydedilemiyor; ölçüm kapalı.'},
 en:{title:'Help improve the website',body:'You can allow aggregate visit and page-view measurement. Account IDs, searches, full URLs and personal profile details are not included. Results are not public.',yes:'Allow measurement',no:'Do not allow',settings:'Visit measurement settings',privacy:'Privacy information',close:'Close',signal:'Visit measurement is off because of your browser privacy signal.',storage:'Your preference could not be saved; measurement is off.'},
 es:{title:'Ayúdanos a mejorar el sitio',body:'Puedes permitir la medición agregada de visitas y páginas vistas. No incluye identidades de cuenta, búsquedas, URL completas ni datos personales del perfil. Los resultados no son públicos.',yes:'Permitir medición',no:'No permitir',settings:'Preferencias de medición',privacy:'Privacidad (turco)',close:'Cerrar',signal:'La medición está desactivada por la señal de privacidad de tu navegador.',storage:'No se pudo guardar la preferencia; la medición está desactivada.'},
 pt:{title:'Ajude a melhorar o site',body:'Você pode permitir a contagem agregada de visitas e páginas vistas. Identificadores de conta, pesquisas, URLs completas e dados pessoais do perfil não são incluídos. Os resultados não são públicos.',yes:'Permitir medição',no:'Não permitir',settings:'Preferências de medição',privacy:'Privacidade (turco)',close:'Fechar',signal:'A medição está desativada devido ao sinal de privacidade do navegador.',storage:'Não foi possível salvar a preferência; a medição está desativada.'}
};
function classifyPage(loc,lang){
 if(loc.origin!==ORIGIN||loc.search||!messages[lang])return null;
 const p=loc.pathname,h=loc.hash||'';
 if(p==='/'||p==='/index.html'){
  if(!h||h==='#home')return {page:'home',key:'home'};
  if(h==='#results')return {page:'catalog',key:'results'};
  if(/^#recipe\/[a-z0-9-]+$/.test(h))return {page:'recipe',key:h.slice(1)};
  return null; // account, recovery, settings, drafts, private routes never count
 }
 // The local navigation key is used only for deduplication; never transmitted.
 if(h)return null;
 if(p==='/tarif/'||p==='/en/recipes/'||p==='/es/recetas/'||p==='/pt/receitas/')return {page:'catalog',key:p};
 if(/^\/(?:tarif|en\/recipes|es\/recetas|pt\/receitas)\/[a-z0-9-]+\.html$/.test(p))return {page:'recipe',key:p};
 if(p==='/mutfak-defteri/')return {page:'journal',key:p};
 if(/^\/mutfak-defteri\/[a-z0-9-]+\.html$/.test(p))return {page:'article',key:p};
 return null;
}
function classifySource(raw){
 if(!raw)return 'direct';
 try{const u=new URL(raw);if(!['https:','http:'].includes(u.protocol))return 'other';const h=u.hostname.toLowerCase();if(h==='the3in1kitchen.com'||h==='www.the3in1kitchen.com')return 'internal';
 if(/^(?:www\.)?(?:google\.(?:com|com\.tr|es|pt|com\.br|co\.uk|de|fr)|bing\.com|duckduckgo\.com|search\.yahoo\.com|yandex\.(?:com|com\.tr|ru))$/.test(h))return 'search';
 if(/^(?:www\.|m\.|l\.|lm\.)?(?:youtube\.com|youtu\.be|instagram\.com|facebook\.com|pinterest\.(?:com|com\.tr|es|pt)|tiktok\.com|threads\.net|x\.com|twitter\.com|t\.co|reddit\.com)$/.test(h))return 'social';
 return 'other';}catch{return 'other';}
}
function parsePreference(raw,now){
 try{const v=JSON.parse(raw);return v&&['yes','no'].includes(v.choice)&&Number.isFinite(v.at)&&v.at<=now&&now-v.at<TTL?v.choice:null;}catch{return null;}
}
function privacySignal(nav){return nav.globalPrivacyControl===true||nav.doNotTrack==='1'||nav.doNotTrack==='yes';}
function visitStart(previous,now){const t=Number(previous);return !previous||!Number.isFinite(t)||t>now||now-t>=IDLE;}
function init(w,d){
 const footer=d.querySelector('footer');if(!footer||w.location.origin!==ORIGIN)return;
 const activeLanguage=()=>messages[d.documentElement.lang]?d.documentElement.lang:'tr';
 let panel=null,lastKey=null,attempted=false,closed=false;
 const settings=d.createElement('button');settings.type='button';settings.className='traffic-settings';settings.textContent=messages[activeLanguage()].settings;footer.append(settings);
 const read=()=>{try{return parsePreference(w.localStorage.getItem(PREF),Date.now());}catch{return null;}};
 const remove=()=>{if(panel){panel.remove();panel=null;}};
 function update(){
  if(privacySignal(w.navigator)||read()!=='yes')return;
  const language=activeLanguage(),route=classifyPage(w.location,language);
  if(!route){lastKey=null;return;}
  const current=language+':'+route.key;
  if(current===lastKey)return;
  const now=Date.now();let visit;
  // A browser that blocks tab storage is not counted; no surrogate ID or cookie.
  try{visit=visitStart(w.sessionStorage.getItem(LAST),now);w.sessionStorage.setItem(LAST,String(now));}catch{return;}
  lastKey=current;attempted=true;
  const payload={v:1,consent:true,language,page:route.page,source:classifySource(d.referrer),visit};
  // No current user JWT, query, path, raw referrer, IP or account data in the body.
  // Never send credentials or referrer. Failure is silent and never retried.
  try{w.fetch(API,{method:'POST',headers:{apikey:KEY,'content-type':'application/json'},body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true}).catch(()=>{});}catch{}
 }
 function show(){
  remove();const lang=activeLanguage(),t=messages[lang],privacy=privacySignal(w.navigator);
  panel=d.createElement('section');panel.className='traffic-panel';panel.setAttribute('aria-label',t.settings);
  const strong=d.createElement('strong');strong.textContent=t.title;panel.append(strong);
  const body=d.createElement('p');body.textContent=privacy?t.signal:t.body;panel.append(body);
  const actions=d.createElement('div');actions.className='traffic-actions';
  function choice(value){
   try{w.localStorage.setItem(PREF,JSON.stringify({choice:value,at:Date.now()}));}
   catch{body.textContent=t.storage;closed=true;return;}
   if(value==='no'){try{w.sessionStorage.removeItem(LAST);}catch{}lastKey=null;}
   remove();closed=true;
   if(value==='yes')update();
  }
  const button=(label,action)=>{const b=d.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',action);actions.append(b);};
  if(!privacy){button(t.yes,()=>choice('yes'));button(t.no,()=>choice('no'));}
  else button(t.close,remove);
  const a=d.createElement('a');a.href='/gizlilik/';a.textContent=t.privacy;if(lang!=='tr')a.lang='tr';actions.append(a);panel.append(actions);
  // Inline, nonmodal; never conceals search/form controls on small screens.
  const main=d.querySelector('main');if(main)main.before(panel);else d.body.prepend(panel);
 }
 settings.addEventListener('click',show);
 // The notice appears once before measuring, and the decision can be changed by footer.
 if(!privacySignal(w.navigator)&&!read()&&classifyPage(w.location,activeLanguage()))show();
 if(read()==='yes')update();
 w.addEventListener('hashchange',()=>{if(read()==='yes')update();else if(!closed&&!panel&&!privacySignal(w.navigator)&&!read()&&classifyPage(w.location,activeLanguage()))show();});
 w.addEventListener('storage',e=>{if(e.key!==PREF)return;if(read()!=='yes'){lastKey=null;try{w.sessionStorage.removeItem(LAST);}catch{}}else if(!attempted)update();});
 // Page restoration from the browser cache counts as a new page presentation.
 w.addEventListener('pageshow',e=>{if(e.persisted){lastKey=null;update();}});
}
const testExports={classifyPage,classifySource,parsePreference,privacySignal,visitStart,init,PREF,LAST,TTL,IDLE};
if(typeof module==='object'&&module.exports)module.exports=testExports;
else init(window,document);
})();
