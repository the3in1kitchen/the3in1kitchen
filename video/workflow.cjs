'use strict';
// Offline planning and editorial release gate. Does not generate, upload, or claim to
// verify videos. A human reviewer must actually watch and independently check each file.
const crypto=require('node:crypto'), fs=require('node:fs'), path=require('node:path');
const {loadCatalog}=require('../content-audit.cjs');
const DATA=loadCatalog(path.join(__dirname,'..'));
const V='realistic-ai-motion-v1';
const ID=/^[A-Za-z0-9_-]{11}$/;
const ISO=/^\d{4}-\d{2}-\d{2}$/;
const date=x=>typeof x==='string'&&ISO.test(x)&&!isNaN(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const text=(x,max=300)=>typeof x==='string'&&x.trim().length>0&&x.length<=max;
const recipe=id=>DATA.RECIPES.find(x=>x.id===id);
function fingerprint(r){
 if(!r)throw Error('Unknown recipe');
 return crypto.createHash('sha256').update(JSON.stringify({id:r.id,items:r.items,qty:r.qty,steps:r.steps,title:r.title,min:r.min,servings:r.servings??null})).digest('hex');
}
function plan(r){
 const ingredients=r.items.map((id,i)=>({id,tr:DATA.INGREDIENTS[id][0],en:DATA.INGREDIENTS[id][1],amountTR:r.qty.tr[i],amountEN:r.qty.en[i]}));
 const shots=[{durationSeconds:4,action:'Establish exact three ingredients on a clean counter. Use moving hands; no extra food, garnish, spices or oil unless specified.'},...r.steps.en.map((step,i)=>({durationSeconds:Math.max(4,Math.floor(24/r.steps.en.length)),action:step,captionTR:r.steps.tr[i],captionEN:step})),{durationSeconds:4,action:'Show the actual finished dish from this same preparation; motion such as a real cut, lift, or serving movement. No additional toppings.'}];
 return {recipeId:r.id,recipeFingerprint:fingerprint(r),state:'awaiting_video_provider',format:{aspect:'9:16',width:1080,height:1920,fps:30,targetSeconds:shots.reduce((a,b)=>a+b.durationSeconds,0)},titleTR:r.title.tr,titleEN:r.title.en,ingredients,actualRecipeMinutes:r.min,shots,providerPrompt:['Photorealistic realistic moving cooking demonstration, vertical 9:16. Consistent same countertop, hands, cookware, food and proportions across all shots. Each action must visibly happen in time; no static image zoom, slideshow or template animation. No extra ingredients. Process water only where recipe explicitly uses it. Show safe food handling and fully cooked result whenever required. Never substitute ingredients or make unsafe shortcuts. Follow recipe measurements, steps and time. Represent long cooking with an explicit edit and accurate on-screen time; do not imply a 30-second cooking time. No baked-in text or logos; captions added in post. No generated or existing music unless rights are cleared.','Ingredients: '+ingredients.map(x=>x.amountEN+' '+x.en).join('; '),...r.steps.en].join('\n'),disclosureTR:'Yapay zekâ ile oluşturulmuş temsili pişirme videosu. Fiziksel mutfak denemesi doğrulanmadı.',disclosureEN:'AI-generated illustrative cooking video. Physical kitchen testing has not been verified.',recipeURL:'https://the3in1kitchen.com/tarif/'+r.id+'.html'};
}
// Registry contains only completed, human-reviewed records; unknown/stale entries fail builds.
function validateRegistry(records){
 const errors=[], seen=new Set(), videos=new Set();
 if(!Array.isArray(records))return ['Registry must be an array'];
 for(const [i,v] of records.entries()){
  if(!v||typeof v!=='object'){errors.push('Invalid record '+i);continue}
  const p=v.recipeId||i, r=recipe(v.recipeId), require=(condition,label)=>{if(!condition)errors.push(p+': '+label)};
  require(!!r,'known recipe required'); require(!seen.has(v.recipeId),'duplicate recipe');seen.add(v.recipeId);
  require(r&&v.recipeFingerprint===fingerprint(r),'stale recipe version');
  require(v.status==='approved_public'&&v.standard===V,'publication and motion standard required');
  require(text(v.provider,80)&&text(v.providerModel,100),'real video provider and model');
  require(typeof v.mediaSha256==='string'&&/^[a-f0-9]{64}$/.test(v.mediaSha256),'video file fingerprint');
  require(v.motionType==='photorealistic_generated_motion','not slideshow/pan-zoom');
  require(v.width===1080&&v.height===1920&&Number.isInteger(v.fps)&&v.fps>=24&&v.fps<=60&&typeof v.durationSeconds==='number'&&v.durationSeconds>=20&&v.durationSeconds<=45,'vertical moving file specification');
  require(v.review?.wholeVideoWatched===true&&v.review?.exactIngredients===true&&v.review?.accurateSteps===true&&v.review?.physicallyPlausible===true&&v.review?.safeHandling===true&&v.review?.noStaticSubstitute===true&&v.review?.captionsAccurate===true,'complete human review checklist');
  require(v.review?.approvedByOwner===true&&date(v.review?.date)&&text(v.review?.reviewRef,150),'owner approval evidence');
  require(v.rights?.commercialVideo===true&&v.rights?.audioClear===true&&v.rights?.syntheticDisclosure===true&&text(v.rights?.evidenceRef,150),'commercial, audio rights and disclosure');
  require(v.youtube?.public===true&&v.youtube?.channelOwnershipVerified===true&&v.youtube?.playbackVerified===true&&date(v.youtube?.checkedOn)&&ID.test(v.youtube?.id||''),'independently verified public owned YouTube video');
  if(typeof v.youtube?.id==='string'){require(!videos.has(v.youtube.id),'same video assigned to multiple recipes');videos.add(v.youtube.id)}
  require(v.youtube?.url==='https://www.youtube.com/watch?v='+v.youtube?.id,'canonical YouTube URL');
  for(const [key,pattern] of Object.entries({instagram:/^https:\/\/www\.instagram\.com\/reel\/[A-Za-z0-9_-]+\/$/,pinterest:/^https:\/\/www\.pinterest\.com\/pin\/\d+\/$/,facebook:/^https:\/\/www\.facebook\.com\/reel\/\d+\/$/})){
   if(v[key])require(v[key].verified===true&&v[key].public===true&&date(v[key].checkedOn)&&pattern.test(v[key].url||''),'unverified '+key+' link');
  }
 }
 return errors;
}
function registry(file=path.join(__dirname,'registry.json')){
 const records=JSON.parse(fs.readFileSync(file,'utf8')),errors=validateRegistry(records);
 if(errors.length)throw Error(errors.join('\n'));
 return records;
}
function publicRecord(id,records=registry()){
 const v=records.find(x=>x.recipeId===id);
 return v?{id:v.youtube.id,url:v.youtube.url}:null;
}
if(require.main===module){
 const [cmd,arg]=process.argv.slice(2);
 if(cmd==='plan') {
  const r=recipe(arg); if(!r)throw Error('Unknown recipe '+arg);
  console.log(JSON.stringify(plan(r),null,2));
 }else if(cmd==='queue'){
  const approved=new Set(registry().map(x=>x.recipeId));
  console.log(JSON.stringify(DATA.RECIPES.filter(x=>!approved.has(x.id)).map(plan),null,2));
 }else if(cmd==='validate'){
  const records=registry(); console.log(JSON.stringify({recipes:DATA.RECIPES.length,verifiedPublished:records.length,awaitingProduction:DATA.RECIPES.length-records.length}));
 }else throw Error('Usage: node video/workflow.cjs plan RECIPE_ID | queue | validate');
}
module.exports={recipe,fingerprint,plan,validateRegistry,registry,publicRecord,V};
