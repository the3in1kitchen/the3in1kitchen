'use strict';
const fs=require('node:fs'),path=require('node:path');
const {registry,publicRecord}=require('./workflow.cjs');
function renderVideo(id,settings=JSON.parse(fs.readFileSync(path.join(__dirname,'embed-config.json'),'utf8')),records=registry()){
 if(!settings.enabled)return '';
 if(settings.privacyNoticeReviewed!==true||settings.livePlaybackVerified!==true)throw Error('Embedding requires privacy and playback review');
 const record=publicRecord(id,records);if(!record)return '';
 if(!/^[A-Za-z0-9_-]{11}$/.test(record.id))throw Error('Invalid embedded video ID');
 return '<section class="recipe-video" aria-labelledby="recipe-video-heading"><h2 id="recipe-video-heading">Tarif videosu</h2><p class="small">Yapay zekâ ile oluşturulmuş temsili pişirme videosu. Fiziksel mutfak denemesi doğrulanmadı.</p><p class="small">Oynatıcıyı açtığında YouTube ile bağlantı kurulur ve teknik veriler aktarılabilir.</p><button type="button" class="cta" data-kitchen-video="'+record.id+'">YouTube oynatıcısını aç</button><p><a href="'+record.url+'" target="_blank" rel="noopener noreferrer">YouTube’da izle</a></p><div class="recipe-video-player" hidden></div><script src="/video/player.js" defer></script></section>';
}
module.exports={renderVideo};
