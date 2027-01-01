'use strict';
// Client acceptance tests. Mocked SDK responses are separate from hosted RLS tests.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ids={a:'11111111-1111-4111-9111-111111111111',b:'22222222-2222-4222-9222-222222222222',p:'33333333-3333-4333-9333-333333333333',answer:'44444444-4444-4444-9444-444444444444'};
const now='2027-01-01T12:00:00Z';
let active=false,scope='guest:0',alias=null,moderator=false,posts=[],answers=[],writes=[],panels=new Map(),publicAnswers=[],publicPosts=[],reactionRows=[],reactionCalls=[];
const blank={innerHTML:'',textContent:'',querySelectorAll:()=>[]},elements=new Map([['community-panel',blank],['community-status',{textContent:''}]]);
const clone=x=>JSON.parse(JSON.stringify(x));
class Q{
 constructor(table){this.table=table;this.filters={};this.operation='read'}
 select(){return this} eq(k,v){this.filters[k]=v;return this} order(){return this}limit(){return this}
 insert(v){this.operation='insert';this.value=clone(v);return this}update(v){this.operation='update';this.value=clone(v);return this}delete(){this.operation='delete';return this}
 rows(){const a=this.table==='club_members'?alias?[alias]:[]:this.table==='club_posts'?posts:answers;return a.filter(x=>Object.entries(this.filters).every(([k,v])=>x[k]===v));}
 then(resolve,reject){return Promise.resolve({data:clone(this.rows()),error:null}).then(resolve,reject)}
 async single(){if(this.operation==='insert'){
  writes.push([this.table,this.value]);const next={...this.value,id:this.table==='club_members'?ids.a:this.table==='club_posts'?ids.p:ids.answer,state:'pending',created_at:now};
  if(this.table==='club_members')alias=next;else if(this.table==='club_posts')posts.push(next);else answers.push(next);return {data:{id:next.id,state:'pending'},error:null}
 }throw Error('unexpected operation')}
 async maybeSingle(){const row=this.rows()[0];if(!row)return {data:null,error:null};if(this.operation==='update'){Object.assign(row,this.value);writes.push([this.table,this.value]);return {data:{id:row.id},error:null}}if(this.operation==='delete'){writes.push([this.table,'delete']);if(this.table==='club_members')alias=null;else if(this.table==='club_posts')posts=posts.filter(p=>p.id!==row.id);else answers=answers.filter(a=>a.id!==row.id);return {data:{id:row.id},error:null}}return {data:clone(row),error:null}}
}
const context={console,accountScope:()=>scope,accountActive:()=>active,accountClient:{rpc:async(n,args)=>{if(n==='club_answer_reaction_summary')return {data:clone(reactionRows),error:null};if(n==='club_set_answer_reaction'){reactionCalls.push(clone(args));reactionRows=[{answer_id:ids.answer,thanks:args.p_kind==='thanks'?1:0,creative:args.p_kind==='creative'?1:0,mine:args.p_kind,can_react:true}];return {data:args.p_kind||'none',error:null}}return {data:n==='club_my_member'?alias?[clone(alias)]:[]:moderator,error:null}},from:n=>new Q(n)},clubText:(v,n)=>typeof v==='string'&&v.trim().length>0&&v.length<=n,clubIngredients:v=>Array.isArray(v)&&v.length===3&&new Set(v.map(x=>x.trim().toLowerCase())).size===3&&v.every(x=>typeof x==='string'&&x.trim().length>0&&x.length<=60),read:()=>'',readClubDraft:()=>null,query:['','',''],currentRoute:'profile',clubNav:(route,label)=>'<button data-go="'+route+'">'+label+'</button>',esc:s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),clubCompose:()=>'<section>Local draft</section>',clubProfile:()=>'<section>Private profile</section>',render:()=>{},refreshClub:async()=>{},clubPost:p=>'<article><h3>'+p.title+'</h3></article>',clubGet:async()=>clone(publicAnswers),clubState:{feed:publicPosts},document:{getElementById:id=>elements.get(id)||null,addEventListener(){}},window:{confirm:()=>true},FormData:class{constructor(form){this.form=form}get(k){return this.form.values[k]}},URL,Date,encodeURIComponent};
vm.createContext(context);vm.runInContext(fs.readFileSync('community.js','utf8'),context);const run=s=>vm.runInContext(s,context);
const form=(id,values,extra={})=>({id,values,dataset:{},isConnected:true,querySelector:()=>({textContent:'',disabled:false}),reset(){},...extra});
const submit=(id,values,extra)=>context.communitySubmit({target:form(id,values,extra),preventDefault(){}});
(async()=>{
 assert(run("communityPanel().includes('Giriş yap veya üye ol')"));assert(!run('communityPanel().includes("community-question-form")'));console.log('PASS guest must authenticate before public submission');
 active=true;scope='member:a:1';await context.communityLoad();
 assert(run('communityPanel().includes("community-alias-form")'));assert(!run('communityPanel().includes("community-question-form")'));
 await submit('community-alias-form',{nickname:'Şef',bio:'Merhaba'});assert.equal(writes.length,0);
 await submit('community-alias-form',{nickname:'test@domain.com',bio:'Hello',consent:'on'});assert.equal(writes.length,0);
 await submit('community-alias-form',{nickname:'Mutfak Şefi',bio:'Tarif fikirleri',consent:'on'});assert.equal(writes.length,1);assert.equal(alias.state,'pending');assert(!('owner_id' in writes[0][1]));console.log('PASS alias consent, contact protection, pending state and no public owner ID');
 context.currentRoute='compose';
 const valid={title:'Ne pişirebilirim?',story:'Öneri bekliyorum',ingredient0:'Yumurta',ingredient1:'Peynir',ingredient2:'Domates',consent:'on'};
 await submit('community-question-form',{...valid,ingredient2:'Yumurta'});assert.equal(writes.length,1);
 await submit('community-question-form',{...valid,story:'Mail me a@b.com'});assert.equal(writes.length,1);
 await submit('community-question-form',valid);assert.equal(writes.length,2);assert.equal(posts[0].state,'pending');assert.equal(posts[0].member_id,ids.a);assert.equal(posts[0].kind,'question');console.log('PASS validated three-ingredient question; pending, no photo write');
 assert(run('communityPanel().includes("Onay bekliyor")'));assert(!run('communityPanel().includes("İçerik onayı")'));
 const otherPost={id:ids.b,member_id:ids.b,kind:'question',title:'Another question',story:'Help',ingredients:['A','B','C'],state:'approved',created_at:now,club_members:{nickname:'Başka üye'}};
 publicPosts.push(otherPost);
 publicAnswers=[{id:ids.answer,post_id:ids.b,body:'<img src=x onerror=alert(1)>',state:'approved',created_at:now,club_members:{nickname:'Bir üye'}}];
 reactionRows=[{answer_id:ids.answer,thanks:4,creative:2,mine:null,can_react:false}];
 const el={innerHTML:'',textContent:''};await context.communityExpandAnswers({dataset:{questionId:ids.b},querySelector:()=>el,isConnected:true});assert(el.innerHTML.includes('&lt;img'));assert(!el.innerHTML.includes('<img src=x'));assert(el.innerHTML.includes('data-community-answer-form'));assert(el.innerHTML.includes('Eline Sağlık <strong>4</strong>'));assert(!el.innerHTML.includes('data-reaction-kind'));
 const answerForm=form('',{body:'Tavada pişir.',consent:'on'},{dataset:{communityAnswerForm:ids.b}});
 await context.communityAnswerSubmit({target:answerForm,preventDefault(){}});assert.equal(writes.length,3);assert.equal(answers[0].state,'pending');console.log('PASS answer display escaping and moderated response submission');
 await context.communityAction({target:{closest:()=>({dataset:{communityAction:'approve-post',communityId:ids.p}})}});assert.equal(writes.length,3);console.log('PASS non-moderator UI cannot send approval write');
 // Approved alias and actual RPC result, not local or optimistic counts.
 alias.state='approved';await context.communityLoad(true);
 reactionRows=[{answer_id:ids.answer,thanks:0,creative:0,mine:null,can_react:true}];
 await context.communityExpandAnswers({dataset:{questionId:ids.b},querySelector:()=>el,isConnected:true});assert(el.innerHTML.includes('data-reaction-kind="thanks"'));assert(el.innerHTML.includes('aria-pressed="false"'));
 const status={textContent:''},button={dataset:{reactionKind:'thanks'},disabled:false,getAttribute:()=>pressed?'true':'false'},slot={dataset:{},isConnected:true,innerHTML:'',querySelector:()=>status,querySelectorAll:()=>[button]},wrap={dataset:{reactionAnswer:ids.answer}},details={dataset:{questionId:ids.b}};let pressed=false;
 button.closest=selector=>selector==='[data-reaction-answer]'?wrap:selector==='[data-reaction-slot]'?slot:details;
 await context.communityReactionAction({target:{closest:()=>button}});assert.equal(reactionCalls.length,1);assert.equal(reactionCalls[0].p_kind,'thanks');assert(slot.innerHTML.includes('aria-pressed="true"'));assert(slot.innerHTML.includes('Eline Sağlık <strong>1</strong>'));
 pressed=true;await context.communityReactionAction({target:{closest:()=>button}});assert.equal(reactionCalls.length,2);assert.equal(reactionCalls[1].p_kind,null);assert(slot.innerHTML.includes('Eline Sağlık <strong>0</strong>'));console.log('PASS server-backed reaction and withdrawal; no optimistic count');
 reactionRows=[{answer_id:ids.answer,thanks:-1,creative:0,mine:null,can_react:true}];assert.equal(await context.communityReactionSummary(ids.b),null);console.log('PASS malformed aggregate fails closed');
 active=false;scope='guest:2';assert(run('communityPanel().includes("Giriş yap veya üye ol")'));assert.equal(run('communityState.member'),null);assert.equal(run('communityState.posts.length'),0);console.log('PASS logout clears all community client state');
 active=true;scope='member:b:3';alias=null;posts=[];answers=[];moderator=true;context.currentRoute='profile';await context.communityLoad();assert(run('communityPanel().includes("İçerik onayı")'));console.log('PASS authorized moderator queue loaded, independent of public alias');
})().catch(e=>{console.error(e);process.exitCode=1});
