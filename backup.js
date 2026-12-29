'use strict';
// Local, versioned profile backup. No account credentials, photos or third-party uploads.
const BACKUP_SCHEMA='3in1kitchen-profile';
const BACKUP_VERSION=1;
const BACKUP_KEYS=['favorites','plan','cooked','dietPreferences','excludedIngredients','drafts','nickname'];
const BACKUP_DIETS=['vegetarian','vegan','gluten','dairy','egg','nuts','soy','fish','sesame','quick'];
const BACKUP_LIMIT=1024*1024;
const plainRecord=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const validText=(v,max)=>typeof v==='string'&&v.length<=max;
function validateKitchenBackup(value,recipeSet,ingredientSet){
 const fail=()=>{throw Error('Invalid or unsupported 3in1Kitchen backup');};
 if(!plainRecord(value)||value.schema!==BACKUP_SCHEMA||value.version!==BACKUP_VERSION||!plainRecord(value.data))fail();
 const d=value.data;
 if(Object.keys(d).some(k=>!BACKUP_KEYS.includes(k))||BACKUP_KEYS.some(k=>!Object.hasOwn(d,k)))fail();
 const ids=(arr,set)=>{if(!Array.isArray(arr)||arr.length>set.size||arr.some(x=>typeof x!=='string'||!set.has(x)))fail();return [...new Set(arr)];};
 const favorites=ids(d.favorites,recipeSet),excludedIngredients=ids(d.excludedIngredients,ingredientSet);
 const dietPreferences=ids(d.dietPreferences,new Set(BACKUP_DIETS));
 if(!Array.isArray(d.plan)||d.plan.length!==7||d.plan.some(x=>x!==''&&!recipeSet.has(x)))fail();
 if(!plainRecord(d.cooked)||Object.keys(d.cooked).length>recipeSet.size)fail();
 const cooked={};for(const [id,time] of Object.entries(d.cooked)){
  if(!recipeSet.has(id)||!Number.isSafeInteger(time)||time<=0)fail();cooked[id]=time;
 }
 if(!Array.isArray(d.drafts)||d.drafts.length>50)fail();
 const drafts=d.drafts.map(x=>{
  if(!plainRecord(x)||!validText(x.title,80)||!x.title.trim()||
   !Array.isArray(x.items)||x.items.length!==3||x.items.some(s=>!validText(s,80)||!s.trim())||
   new Set(x.items.map(s=>s.trim().toLocaleLowerCase('tr'))).size!==3||
   !Array.isArray(x.steps)||x.steps.length!==3||x.steps.some(s=>!validText(s,300)||!s.trim()))fail();
  return {title:x.title,items:[...x.items],steps:[...x.steps]};
 });
 if(!validText(d.nickname,40))fail();
 return {favorites,plan:[...d.plan],cooked,dietPreferences,excludedIngredients,drafts,nickname:d.nickname};
}
function mergeKitchenBackup(current,incoming){
 const union=(a,b)=>[...new Set([...a,...b])];
 const cooked={...current.cooked};
 for(const [k,v] of Object.entries(incoming.cooked))cooked[k]=Math.max(cooked[k]||0,v);
 const drafts=[...current.drafts],seen=new Set(drafts.map(x=>JSON.stringify(x)));
 let skippedDrafts=0;
 for(const draft of incoming.drafts){const k=JSON.stringify(draft);if(seen.has(k))continue;if(drafts.length>=50){skippedDrafts++;continue;}drafts.push(draft);seen.add(k);}
 let planConflicts=0;
 const plan=current.plan.map((v,i)=>{if(v&&incoming.plan[i]&&v!==incoming.plan[i])planConflicts++;return v||incoming.plan[i];});
 return {data:{favorites:union(current.favorites,incoming.favorites),plan,cooked,
  dietPreferences:union(current.dietPreferences,incoming.dietPreferences),
  excludedIngredients:union(current.excludedIngredients,incoming.excludedIngredients),
  drafts,nickname:current.nickname||incoming.nickname},planConflicts,skippedDrafts};
}
function backupEnvelope(data){return {schema:BACKUP_SCHEMA,version:BACKUP_VERSION,exportedAt:new Date().toISOString(),data};}
function persistKitchenBackup(storage,prefix,data){
 const previous=new Map(BACKUP_KEYS.map(k=>[k,storage.getItem(prefix+k)])),written=[];
 try{
  for(const key of BACKUP_KEYS){storage.setItem(prefix+key,JSON.stringify(data[key]));written.push(key);}
 }catch(error){
  let rollbackFailed=false;for(const key of written.reverse())try{const old=previous.get(key);old===null?storage.removeItem(prefix+key):storage.setItem(prefix+key,old);}catch{rollbackFailed=true;}
  if(rollbackFailed)throw Error('Backup write failed; rollback incomplete. Keep your original backup.');
  throw error;
 }
}
function backupPanel(){
 const tr=lang==='tr';
 return '<section class="extra-panel"><h3>'+(tr?'Mutfak verilerimi yedekle':'Back up my kitchen')+'</h3><p>'+
 (tr?'Favorilerini, haftalık planını, pişirme geçmişini, beslenme tercihlerini, takma adını ve tarif taslaklarını bir JSON dosyasına kaydet. Fotoğraflar ve yorumlar bu dosyada bulunmaz.':'Save favorites, weekly plan, cooking history, food preferences, nickname and recipe drafts to a JSON file. Photos and reviews are not included.')+
 '</p><button class="primary" id="backup-export" type="button">'+(tr?'Yedeği indir':'Download backup')+
 '</button><form id="backup-import"><label>'+(tr?'Daha önce indirdiğin yedek (.json)':'Previously downloaded backup (.json)')+
 '<input id="backup-file" type="file" accept=".json,application/json" required></label><button class="secondary" type="submit">'+(tr?'Yedeği birleştir':'Merge backup')+
 '</button></form><p class="notice">'+(tr?'Aktarım mevcut favorileri korur; dolu plan günlerinin üzerine yazmaz. Tercihler birleştirilir. Dosyanı özel tut. Hesapla giriş yaptıysan birleştirdiğin profil verileri hesabına eşitlenir.':'Import preserves existing favorites and does not overwrite occupied plan days. Preferences are merged. Keep your file private. When signed in, merged profile data syncs to your account.')+
 '</p><p class="status" id="backup-status" role="status"></p></section>';
}
function liveBackupData(){
 const recipes=recipeIds,ingredients=new Set(Object.keys(INGREDIENTS));
 const cookedData={};for(const [k,v] of Object.entries(cooked))if(recipes.has(k)&&Number.isSafeInteger(v)&&v>0)cookedData[k]=v;
 return validateKitchenBackup(backupEnvelope({
  favorites:[...favorites],plan:[...plan],cooked:cookedData,
  dietPreferences:[...diet].filter(x=>BACKUP_DIETS.includes(x)),
  excludedIngredients:[...excluded].filter(x=>ingredients.has(x)),
  drafts:drafts.slice(0,50).map(x=>({title:x.title,items:x.items,steps:x.steps})),
  nickname:String(read('nickname','')||'').slice(0,40)
 }),recipes,ingredients);
}
if(typeof document!=='undefined'){
 const backupMessage=s=>{const el=document.getElementById('backup-status');if(el)el.textContent=s;};
 document.addEventListener('click',e=>{
  if(e.target.id!=='backup-export')return;
  try{
   const json=JSON.stringify(backupEnvelope(liveBackupData()),null,2);
   const url=URL.createObjectURL(new Blob([json],{type:'application/json'})),a=document.createElement('a');
   a.href=url;a.download='3in1kitchen-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
   backupMessage(lang==='tr'?'Yedek hazırlandı. Dosyayı güvenli bir yerde sakla.':'Backup prepared. Keep the file somewhere safe.');
  }catch{backupMessage(lang==='tr'?'Yedek oluşturulamadı.':'Unable to create backup.');}
 });
 document.addEventListener('submit',async e=>{
  if(e.target.id!=='backup-import')return;e.preventDefault();
  const file=document.getElementById('backup-file')?.files?.[0];
  if(!file||file.size>BACKUP_LIMIT){backupMessage(lang==='tr'?'En fazla 1 MB geçerli JSON yedeği seç.':'Choose a valid JSON backup up to 1 MB.');return;}
  try{
   const scope=typeof accountScope==='function'?accountScope():null;const incoming=validateKitchenBackup(JSON.parse(await file.text()),recipeIds,new Set(Object.keys(INGREDIENTS)));if(scope!==null&&scope!==accountScope())return;
   const result=mergeKitchenBackup(liveBackupData(),incoming);
   if(typeof accountActive==='function'&&accountActive())accountPersistBackup(result.data);else persistKitchenBackup(localStorage,KEY,result.data);
   favorites=new Set(result.data.favorites);plan=result.data.plan;cooked=result.data.cooked;
   diet=new Set(result.data.dietPreferences);excluded=new Set(result.data.excludedIngredients);drafts=result.data.drafts;
   render();
   backupMessage(lang==='tr'?'Yedek birleştirildi. Korunan dolu plan günleri: '+result.planConflicts+'. Kapasite nedeniyle eklenmeyen taslak: '+result.skippedDrafts+'.':'Backup merged. Occupied plan days preserved: '+result.planConflicts+'. Drafts not added due to capacity: '+result.skippedDrafts+'.');
  }catch{backupMessage(lang==='tr'?'Yedek okunamadı veya kayıt başarısız oldu. Orijinal dosyayı sakla.':'Backup could not be read or saved. Keep the original file.');}
 });
}
if(typeof module!=='undefined')module.exports={validateKitchenBackup,mergeKitchenBackup,backupEnvelope,persistKitchenBackup};
