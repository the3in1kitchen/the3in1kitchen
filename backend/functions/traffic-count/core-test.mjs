import assert from 'node:assert/strict';
import {createHandler,PUBLIC_KEY} from './core.mjs';
const origin='https://the3in1kitchen.com',project='https://ishzryylfxlbmlbtfaqi.supabase.co';
const v={v:1,consent:true,language:'tr',page:'home',source:'direct',visit:true};
let calls=[];
const env=k=>({SUPABASE_URL:project,SUPABASE_SERVICE_ROLE_KEY:'test-service-server-only'})[k];
const h=createHandler({env,outgoing:async(url,options)=>{calls.push({url,options});return Response.json(true);}});
function req(body=v,extra={},method='POST'){return new Request(project+'/functions/v1/traffic-count',{method,headers:{origin,apikey:PUBLIC_KEY,'content-type':'application/json',...extra},...(method==='POST'?{body:JSON.stringify(body)}:{})});}
const test=async(name,fn)=>{calls=[];await fn();console.log('PASS',name)};
await test('only coarse allowed fields forwarded; no account token or data',async()=>{const r=await h(req());assert.equal(r.status,204);assert.equal(await r.text(),'');assert.equal(calls.length,1);assert.equal(calls[0].url,project+'/rest/v1/rpc/record_private_traffic');assert.deepEqual(JSON.parse(calls[0].options.body),{p_language:'tr',p_page_group:'home',p_source_group:'direct',p_visit_start:true});assert(!r.headers.get('authorization'));});
await test('exact site origin and public project key, no bearer token accepted',async()=>{for(const e of [{origin:'https://evil.example'},{apikey:'wrong'},{authorization:'Bearer private-user-token'}]){assert([401,403].includes((await h(req(v,e))).status));}assert.equal(calls.length,0);});
await test('CORS preflight only exact origin, read methods rejected',async()=>{const r=await h(req(v,{},'OPTIONS'));assert.equal(r.status,204);assert.equal(r.headers.get('Access-Control-Allow-Origin'),origin);assert.equal((await h(req(v,{},'GET'))).status,405);assert.equal(calls.length,0);});
await test('denies missing consent, arbitrary pages, sources, URLs and IDs',async()=>{for(const x of [{...v,consent:false},{...v,language:'xx'},{...v,page:'profile'},{...v,source:'https://secret.example/path'},{...v,userId:'id'},{...v,referrer:'some URL'},{...v,visit:1},{...v,v:2}])assert.equal((await h(req(x))).status,400);assert.equal(calls.length,0);});
await test('caps raw request body and content type',async()=>{assert.equal((await h(req({...v,huge:'a'.repeat(260)}))).status,400);assert.equal((await h(req(v,{'content-type':'text/plain'}))).status,415);assert.equal(calls.length,0);});
await test('cap response contains no private data; server error fails without retry',async()=>{let n=0;const capped=createHandler({env,outgoing:async()=>{n++;return Response.json(false)}});assert.equal((await capped(req())).status,204);assert.equal(n,1);const failed=createHandler({env,outgoing:async()=>{n++;return new Response(null,{status:500})}});assert.equal((await failed(req())).status,503);assert.equal(n,2);});
