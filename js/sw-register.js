/* офлайн-режим выключен, пока студент сам не включит его кнопкой на главной */
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol)){
 const KEY='fy:offline',on=()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}};
 const enable=()=>navigator.serviceWorker.register('./sw.js').then(r=>{
  r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)dispatchEvent(new Event('fy-update'))})})});
 const disable=async()=>{for(const r of await navigator.serviceWorker.getRegistrations())if(r.scope===new URL('./',location.href).href)await r.unregister();
  if(window.caches)for(const k of await caches.keys())if(k.startsWith('fy-'))await caches.delete(k)};
 const b=document.createElement('button');b.className='m-btn';b.style.cssText='position:fixed;left:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:50';
 const draw=()=>{b.textContent=on()?'Офлайн включён · выключить':'Включить офлайн';b.hidden=!['','#','#home'].includes(location.hash)};
 b.onclick=async()=>{const v=!on();b.disabled=true;try{await(v?enable():disable());localStorage.setItem(KEY,v?'1':'0')}catch(e){alert('Не удалось изменить офлайн-режим.')}b.disabled=false;draw()};
 addEventListener('hashchange',draw);document.body.appendChild(b);draw();
 (on()?enable():disable()).catch(()=>{});
}
