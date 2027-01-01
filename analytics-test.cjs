'use strict';
const assert=require('node:assert/strict');
const a=require('./analytics.js');
function test(name,fn){fn();console.log('PASS '+name)}
const origin='https://the3in1kitchen.com';
function storage(map=new Map()){return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)}}
function fixture({lang='tr',path='/',hash='',search='',referrer='',navigator={},localStorage=storage(),sessionStorage=storage()}={}){
 class Element{
  constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.listeners={};}
  append(n){n.parent=this;this.children.push(n)}
  prepend(n){n.parent=this;this.children.unshift(n)}
  before(n){n.parent=this.parent;this.parent.children.splice(this.parent.children.indexOf(this),0,n)}
  remove(){if(this.parent)this.parent.children.splice(this.parent.children.indexOf(this),1)}
  setAttribute(k,v){this[k]=v}
  addEventListener(k,fn){this.listeners[k]=fn}
  click(){this.listeners.click?.()}
 }
 const root=new Element('body'),main=new Element('main'),footer=new Element('footer');root.append(main);root.append(footer);
 const document={body:root,documentElement:{lang},referrer,querySelector:t=>({main,footer}[t]),createElement:t=>new Element(t)};
 const calls=[],listeners={};
 const window={location:{origin,pathname:path,hash,search},navigator,localStorage,sessionStorage,fetch:(url,opts)=>{calls.push({url,opts,body:JSON.parse(opts.body)});return Promise.resolve({status:204})},addEventListener:(k,fn)=>{listeners[k]=fn}};
 a.init(window,document);
 const all=(node=root)=>[node,...node.children.flatMap(n=>all(n))];
 const click=text=>{const el=all().find(e=>e.tag==='button'&&e.textContent===text);assert.ok(el,text);el.click()};
 return {window,root,calls,listeners,all,click,localStorage,sessionStorage};
}
test('no collection without permission or after refusal',()=>{const f=fixture();assert.equal(f.calls.length,0);f.click('İzin verme');f.window.location.hash='#results';f.listeners.hashchange();assert.equal(f.calls.length,0);assert.equal(a.parsePreference(f.localStorage.getItem(a.PREF),Date.now()),'no')});
test('explicit consent sends only coarse data, without user credentials',()=>{const f=fixture({referrer:'https://www.google.com/search?q=private'});f.click('Ölçüme izin ver');assert.equal(f.calls.length,1);const c=f.calls[0];assert.deepEqual(c.body,{v:1,consent:true,language:'tr',page:'home',source:'search',visit:true});assert.equal(c.opts.credentials,'omit');assert.equal(c.opts.referrerPolicy,'no-referrer');assert.ok(!('authorization' in c.opts.headers));assert.ok(!c.opts.body.includes('private'))});
test('SPA navigation deduplicates and counts repeat visit after inactivity',()=>{const f=fixture();f.click('Ölçüme izin ver');f.listeners.hashchange();assert.equal(f.calls.length,1);f.window.location.hash='#results';f.listeners.hashchange();assert.equal(f.calls.length,2);assert.equal(f.calls[1].body.visit,false);f.sessionStorage.setItem(a.LAST,String(Date.now()-a.IDLE-1));f.window.location.hash='#recipe/omlet';f.listeners.hashchange();assert.equal(f.calls[2].body.visit,true);assert.equal(f.calls[2].body.page,'recipe')});
test('private and query routes excluded even with prior consent',()=>{const l=storage();l.setItem(a.PREF,JSON.stringify({choice:'yes',at:Date.now()}));for(const o of [{hash:'#account'},{hash:'#reset-password'},{path:'/gizlilik/'},{search:'?token=private'},{path:'/admin/'}])assert.equal(fixture({...o,localStorage:l}).calls.length,0)});
test('revoke consent from footer, then no additional counts',()=>{const f=fixture();f.click('Ölçüme izin ver');f.click('Ziyaret ölçümü ayarları');f.click('İzin verme');f.window.location.hash='#results';f.listeners.hashchange();assert.equal(f.calls.length,1);assert.equal(f.sessionStorage.getItem(a.LAST),null)});
test('browser privacy signals override consent',()=>{const l=storage();l.setItem(a.PREF,JSON.stringify({choice:'yes',at:Date.now()}));for(const n of [{globalPrivacyControl:true},{doNotTrack:'1'}]){const f=fixture({localStorage:l,navigator:n});assert.equal(f.calls.length,0);f.click('Ziyaret ölçümü ayarları');assert.ok(f.all().some(e=>e.textContent==='Kapat'));assert.ok(!f.all().some(e=>e.textContent==='Ölçüme izin ver'))}});
test('preference expires and blocked storage fails closed',()=>{assert.equal(a.parsePreference(JSON.stringify({choice:'yes',at:1}),1+a.TTL),null);const broken={getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}};const f=fixture({localStorage:broken});f.click('Ölçüme izin ver');assert.equal(f.calls.length,0);const g=fixture({sessionStorage:broken});g.click('Ölçüme izin ver');assert.equal(g.calls.length,0)});
test('language-specific consent controls and four catalog languages',()=>{for(const [lang,path,label] of [['tr','/tarif/omlet.html','Ölçüme izin ver'],['en','/en/recipes/omelette.html','Allow measurement'],['es','/es/recetas/tortilla.html','Permitir medición'],['pt','/pt/receitas/omelete.html','Permitir medição']]){const f=fixture({lang,path});f.click(label);assert.equal(f.calls[0].body.language,lang);assert.equal(f.calls[0].body.page,'recipe')}});
test('same tab across documents preserves session; new tab starts new visit',()=>{const f=fixture();f.click('Ölçüme izin ver');const g=fixture({path:'/tarif/',localStorage:f.localStorage,sessionStorage:f.sessionStorage});assert.equal(g.calls[0].body.visit,false);const h=fixture({path:'/tarif/',localStorage:f.localStorage});assert.equal(h.calls[0].body.visit,true)});
test('source allowlist never transmits arbitrary raw URLs',()=>{assert.equal(a.classifySource('https://www.instagram.com/private?token=secret'),'social');assert.equal(a.classifySource('https://fake-google.com/s'),'other');assert.equal(a.classifySource('https://the3in1kitchen.com/tarif/abc'),'internal')});
