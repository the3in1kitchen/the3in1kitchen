'use strict';
document.addEventListener('click',event=>{
 const button=event.target.closest('button[data-kitchen-video]');
 if(!button)return;
 const id=button.dataset.kitchenVideo;
 if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;
 const container=button.closest('.recipe-video')?.querySelector('.recipe-video-player');
 if(!container||container.querySelector('iframe'))return;
 const frame=document.createElement('iframe');
 frame.title='3in1Kitchen tarif videosu';
 frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=0&rel=0';
 frame.width='360';frame.height='640';
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.allow='encrypted-media; picture-in-picture; fullscreen';
 frame.allowFullscreen=true;
 frame.style.maxWidth='100%';frame.style.aspectRatio='9/16';frame.style.height='auto';frame.style.border='0';
 container.append(frame);container.hidden=false;button.hidden=true;
 frame.focus();
});
