/* answer log + plain-text report for copy/paste into any messenger */
window.FY=window.FY||{};
FY.log=function(m,q,a,r,ok){const L=FY.store.get('log',[]);L.push({t:Date.now(),m,q,a,r,ok:ok?1:0});FY.store.set('log',L)};
FY.report=function(){
 const L=FY.store.get('log',[]).filter(x=>!x.sent),d=t=>new Date(t).toISOString().slice(0,10),name=FY.store.get('name','—');
 if(!L.length)return 'FY Students | '+name+' | no new answers';
 const by={};L.forEach(x=>{const s=by[x.m]=by[x.m]||{n:0,ok:0};s.n++;s.ok+=x.ok});
 let o=['FY Students | '+name+' | '+d(L[0].t)+' → '+d(L[L.length-1].t)];
 Object.keys(by).forEach(m=>{const s=by[m];o.push(m+': '+s.ok+'/'+s.n+' ('+Math.round(s.ok/s.n*100)+'%)')});
 const bad=L.filter(x=>!x.ok);
 if(bad.length){o.push('Mistakes:');bad.forEach(x=>o.push('- '+x.m+' | '+x.q+' | '+x.a+' → '+x.r))}
 return o.join('\n')};
FY.markSent=function(){FY.store.set('log',FY.store.get('log',[]).map(x=>(x.sent=1,x)))};
FY.copy=async function(t){try{await navigator.clipboard.writeText(t);return 1}catch(e){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();let ok=0;try{ok=document.execCommand('copy')}catch(x){}a.remove();return ok}};
/* UI block for Settings: FY.reportUI(containerElement) */
FY.reportUI=function(el){
 el.innerHTML='<h3>Report for teacher</h3><input id="rn" placeholder="Name or code" value="'+FY.store.get('name','').replace(/"/g,'&quot;')+'"><textarea id="rt" rows="8" style="width:100%;margin:8px 0" readonly></textarea><button class="btn pr" id="rc">Copy</button> <button class="btn" id="rm">Mark as sent</button> <small id="rs"></small>';
 const f=()=>el.querySelector('#rt').value=FY.report();f();
 el.querySelector('#rn').oninput=e=>{FY.store.set('name',e.target.value);f()};
 el.querySelector('#rc').onclick=async()=>{el.querySelector('#rs').textContent=(await FY.copy(FY.report()))?'Copied — paste into a messenger':'Select the text and copy manually'};
 el.querySelector('#rm').onclick=()=>{FY.markSent();f();el.querySelector('#rs').textContent='Cleared'}};
