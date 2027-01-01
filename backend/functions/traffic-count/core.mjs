// Purpose-limited anonymous aggregate endpoint. The publishable key is not secret.
// Never accept or forward a user JWT, account identifier or arbitrary string.
const PROJECT='https://ishzryylfxlbmlbtfaqi.supabase.co';
const ORIGIN='https://the3in1kitchen.com';
export const PUBLIC_KEY='sb_publishable_bRFRNW_ze9fsC5gizQhjSg_MTgR_F64';
const languages=new Set(['tr','en','es','pt']);
const pages=new Set(['home','catalog','recipe','journal','article']);
const sources=new Set(['direct','search','social','internal','other']);
const MAX_BODY=256;
function valid(x){
 return x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join('|')==='consent|language|page|source|v|visit'&&x.v===1&&x.consent===true&&languages.has(x.language)&&pages.has(x.page)&&sources.has(x.source)&&typeof x.visit==='boolean';
}
async function readLimited(req){
 if(Number(req.headers.get('content-length')||0)>MAX_BODY||!req.body)return null;
 const reader=req.body.getReader(),chunks=[];let length=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>MAX_BODY){await reader.cancel();return null;}chunks.push(value);}
 const data=new Uint8Array(length);let pos=0;for(const c of chunks){data.set(c,pos);pos+=c.byteLength;}
 return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(data));}catch{return null;}
}
export function createHandler({env=(name)=>Deno.env.get(name),outgoing=fetch}={}){
 return async req=>{
  const origin=req.headers.get('origin'),headers={'Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
  if(origin!==ORIGIN)return new Response(null,{status:403,headers});
  Object.assign(headers,{'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'apikey, content-type','Access-Control-Max-Age':'3600'});
  const respond=status=>new Response(null,{status,headers});
  if(req.method==='OPTIONS')return respond(204);
  if(req.method!=='POST')return respond(405);
  if(req.headers.get('apikey')!==PUBLIC_KEY||req.headers.get('authorization'))return respond(401);
  if(!req.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return respond(415);
  const v=await readLimited(req);if(!valid(v))return respond(400);
  const project=env('SUPABASE_URL'),service=env('SUPABASE_SERVICE_ROLE_KEY');
  if(project!==PROJECT||!service)return respond(503);
  try{
   const result=await outgoing(project+'/rest/v1/rpc/record_private_traffic',{
    method:'POST',headers:{apikey:service,authorization:'Bearer '+service,'content-type':'application/json'},
    body:JSON.stringify({p_language:v.language,p_page_group:v.page,p_source_group:v.source,p_visit_start:v.visit})
   });
   if(!result.ok)return respond(503);
   // Never expose counts, caps, individual data, errors, or server credentials.
   // 204 also at the cap; client intentionally does not retry.
   if(typeof (await result.json())!=='boolean')return respond(503);
   return respond(204);
  }catch{return respond(503);}
 };
}
