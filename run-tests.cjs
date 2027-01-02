'use strict';
// Run with: node run-tests.cjs  (or --unit to omit Chromium tests).
// Browser tests need Playwright and Chromium; CHROMIUM_PATH may point to a local Chromium.
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const {spawn}=require('node:child_process');
const root=__dirname;
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json','.xml':'application/xml'};
function localServer(){
 return http.createServer((req,res)=>{
  try{
   if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return}
   const url=new URL(req.url,'http://127.0.0.1');
   const file=path.resolve(root,'.'+decodeURIComponent(url.pathname)+(url.pathname.endsWith('/')?'index.html':''));
   if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile()){res.writeHead(404).end();return}
   res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream','cache-control':'no-store'});
   if(req.method==='HEAD'){res.end();return}
   fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res);
  }catch{res.writeHead(404).end()}
 });
}
function runTest(file,env){
 return new Promise(resolve=>{
  const child=spawn(process.execPath,[file],{cwd:root,env,stdio:['ignore','pipe','pipe']});
  let pending='',checks=0,done=false;
  const lines=data=>{
   process.stdout.write(data);
   pending+=data.toString();
   const rows=pending.split('\n');pending=rows.pop();
   checks+=rows.filter(line=>line.startsWith('PASS ')).length;
  };
  child.stdout.on('data',lines);
  child.stderr.pipe(process.stderr);
  const timer=setTimeout(()=>{console.error('Test timeout:',file);child.kill('SIGKILL')},180000);
  const finish=(code)=>{if(done)return;done=true;clearTimeout(timer);resolve({file,code,checks})};
  child.on('error',error=>{console.error(error.message);finish(1)});
  child.on('close',code=>finish(code===0?0:1));
 });
}
(async()=>{
 const unitOnly=process.argv.includes('--unit');
 const files=[...fs.readdirSync(root).filter(f=>f.endsWith('-test.cjs')||f==='test.cjs'), 'locales/test.cjs','video/workflow-test.cjs'].sort();
 const selected=files.filter(f=>!unitOnly||!f.endsWith('browser-test.cjs')&&f!=='layout-test.cjs');
 const env={...process.env};
 if(env.CHROMIUM_PATH)env.CHROME_BIN=env.CHROMIUM_PATH;
 let server;
 try{
  if(!unitOnly){
   require.resolve('playwright');
   server=localServer();
   await new Promise((resolve,reject)=>{server.on('error',reject);server.listen(0,'127.0.0.1',resolve)});
   env.CLUB_TEST_URL='http://127.0.0.1:'+server.address().port;
  }
  const results=[];
  for(const file of selected){
   console.log('\nRunning '+file);
   results.push(await runTest(file,env));
  }
  const failed=results.filter(r=>r.code!==0);
  console.log('\nTest files: '+(results.length-failed.length)+'/'+results.length+' passed. PASS lines: '+results.reduce((n,r)=>n+r.checks,0));
  if(failed.length){console.error('Failed: '+failed.map(r=>r.file).join(', '));process.exitCode=1}
 }finally{if(server)await new Promise(resolve=>server.close(resolve))}
})().catch(error=>{console.error(error.message);process.exitCode=1});
