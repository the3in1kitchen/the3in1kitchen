import assert from 'node:assert/strict';
import {createHandler,makeRequest,outputCheck,MODEL,MAX_OUTPUT} from './core.mjs';
const origin='https://the3in1kitchen.com',project='https://ishzryylfxlbmlbtfaqi.supabase.co';
const uid='b2e21f13-539f-4dcd-bb39-adf99dcdb791',input={consent:true,language:'tr',title:'Yumurta',ingredients:['Yumurta','Peynir','Domates'],steps:['Domatesi 4 dakika pişir.','Peynir ve yumurtayı ekle.','Yumurta tamamen pişene kadar karıştır.']};
const output={title:'Peynirli yumurta',steps:['Domatesi 4 dakika pişir.','Peyniri ve yumurtayı ekle.','Yumurtayı tamamen pişene kadar karıştır.']};
const token='Bearer mock.token.0000000000000000000000000000';
const env={KITCHEN_AI_ENABLED:'true',SUPABASE_URL:project,SUPABASE_ANON_KEY:'mock-anon',SUPABASE_SERVICE_ROLE_KEY:'mock-service',OPENAI_API_KEY:'mock-api'};
const req=(v=input,more={})=>new Request(origin+'/polish',{method:'POST',headers:{Origin:origin,Authorization:token,'Content-Type':'application/json',...more},body:JSON.stringify(v)});
const response=(body,status=200)=>Response.json(body,{status});
const modelResponse={status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify(output)}]}]};
function fixture(opts={}){
 const calls=[];
 const handler=createHandler({env:k=>opts.disabled&&k==='KITCHEN_AI_ENABLED'?undefined:env[k],fetcher:async(url,init)=>{
  calls.push([url,init]);
  if(url.endsWith('/auth/v1/user'))return response(opts.user??{id:uid,email_confirmed_at:'2027-01-01T00:00:00Z',email:'private@example.test'},opts.authStatus??200);
  if(url.endsWith('/reserve_kitchen_ai_slot'))return response(opts.quota??'ok',opts.quotaStatus??200);
  if(url==='https://api.openai.com/v1/responses')return response(opts.model??modelResponse,opts.modelStatus??200);
  throw Error('unexpected destination');
 }});
 return {handler,calls};
}
const test=async(name,fn)=>{await fn();console.log('PASS',name)};
await test('off by default even with key; no auth, quota or model calls',async()=>{const f=fixture({disabled:true});assert.equal((await f.handler(req())).status,503);assert.equal(f.calls.length,0)});
await test('exact origin, method and restrictive CORS',async()=>{const f=fixture();assert.equal((await f.handler(req(input,{origin:'https://evil.example'}))).status,403);const r=await f.handler(new Request(origin,{method:'OPTIONS',headers:{origin}}));assert.equal(r.status,204);assert.equal(r.headers.get('access-control-allow-origin'),origin);assert.equal(f.calls.length,0)});
await test('consent, three unique ingredients, no personal contacts or extra input fields',async()=>{for(const v of [{...input,consent:false},{...input,ingredients:['egg','egg','tomato']},{...input,title:'foo@bar.com'},{...input,photo:'img'},{...input,steps:['a'.repeat(4000)]},{...input,steps:['+90 555 123 4567']}]){const f=fixture();assert.equal((await f.handler(req(v))).status,400);assert.equal(f.calls.length,0)}});
await test('auth rejected or unverified; no privileged quota or model request',async()=>{for(const opt of [{authStatus:401},{user:{id:uid,email_confirmed_at:null}},{user:{id:uid,email_confirmed_at:'yes',is_anonymous:true}}]){const f=fixture(opt);assert([401,403].includes((await f.handler(req())).status));assert.equal(f.calls.length,1)}});
await test('all atomic quota failure states fail closed before OpenAI',async()=>{for(const opt of [{quota:'user_limit'},{quota:'daily_limit'},{quota:'monthly_limit'},{quota:'invalid'},{quotaStatus:500}]){const f=fixture(opt);const r=await f.handler(req());assert([429,503].includes(r.status));assert.equal(f.calls.length,2)}});
await test('verified member, exact service-only quota then single constrained request without private identity',async()=>{const f=fixture();const r=await f.handler(req());assert.equal(r.status,200);assert.equal(f.calls.length,3);assert.equal(JSON.parse(f.calls[1][1].body).p_user_id,uid);assert.equal(f.calls[1][1].headers.authorization,'Bearer mock-service');const model=JSON.parse(f.calls[2][1].body);assert.equal(model.model,MODEL);assert.equal(model.max_output_tokens,MAX_OUTPUT);assert.equal(model.store,false);assert.deepEqual(model.tools,[]);assert(!JSON.stringify(model).includes(uid));assert(!JSON.stringify(model).includes('private@example.test'));assert(!JSON.stringify(model).includes(token));const s=(await r.json()).suggestion;assert.deepEqual(s.ingredients,input.ingredients);assert(s.requiresMemberReview&&s.aiGeneratedSuggestion)});
await test('failclosed for refusals, incomplete, different numeric measurements, extra fields, safety and unescaped contact',async()=>{for(const model of [{status:'incomplete',output:[]},{status:'completed',output:[{type:'message',role:'assistant',content:[{type:'refusal',refusal:'No'}]}]},{status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({...output,steps:['Domatesi 9 dakika pişir.',...output.steps.slice(1)]})}]}]},{status:'completed',output:[{type:'message',role:'assistant',content:[{type:'output_text',text:JSON.stringify({...output,extra:'x'})}]}]}]){const f=fixture({model});assert.equal((await f.handler(req())).status,422);assert.equal(f.calls.length,3)}assert.equal(outputCheck({...output,title:'<script>bad</script>'},input),null)});
await test('provider errors have generic response, no automatic retry',async()=>{const f=fixture({modelStatus:429});const r=await f.handler(req());assert.equal(r.status,502);assert.equal(f.calls.length,3);assert.deepEqual(await r.json(),{error:'assistant_unavailable'})});
