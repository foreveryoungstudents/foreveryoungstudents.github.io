/* редактор Grammar Book: правки хранятся на этом устройстве (localStorage), копию можно скачать и загрузить */
(function(){
const S=FY.store,K='gedit',T=FY.data.grammar,O=JSON.parse(JSON.stringify(T)),cl=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const E=()=>{const e=S.get(K,{});return{over:e.over||{},extra:e.extra||[]}};
const put=e=>{try{localStorage.setItem('fy:'+K,JSON.stringify(e));return 1}catch(x){alert('Не удалось сохранить: память браузера заполнена или недоступна. Скачайте копию правок.');return 0}};
/* чистая структура: плоский список <p>/<h4>, из разметки остаются только b i em strong u code br и span.m-ex */
const INL=/^(B|STRONG|I|EM|U|CODE)$/,BLK=/^(P|H[1-6]|DIV|BLOCKQUOTE|UL|OL|LI|PRE|SECTION|ARTICLE|TABLE)$/,HB='p,h1,h2,h3,h4,h5,h6,div,blockquote,ul,ol,li,pre,section,article,table';
const isB=n=>n.nodeType==1&&BLK.test(n.tagName);
function inl(n,into){
 if(n.nodeType==3){into.appendChild(document.createTextNode(n.nodeValue.replace(/\u00a0/g,' ')));return}
 if(n.nodeType!=1)return;const t=n.tagName;
 if(t=='BR'){into.appendChild(document.createElement('br'));return}
 let to=into;if(INL.test(t)||t=='SPAN'&&n.classList.contains('m-ex')){to=document.createElement(t.toLowerCase());if(t=='SPAN')to.className='m-ex'}
 [...n.childNodes].forEach(c=>inl(c,to));
 if(to!==into&&(to.textContent!==''||to.querySelector('br')))into.appendChild(to)}
function norm(src){
 const out=document.createElement('div');let run=null,carry;
 const add=e=>{if(carry!==undefined&&e.tagName=='P'&&e.dataset.k===undefined){e.dataset.k=carry;carry=undefined}out.appendChild(e)};
 const flush=()=>{if(run){if(run.textContent.trim())add(run);run=null}};
 const walk=n=>[...n.childNodes].forEach(c=>{
  if(isB(c)){flush();
   if(c.querySelector(HB)){if(c.dataset.k!==undefined&&carry===undefined)carry=c.dataset.k;walk(c);flush()}
   else{const e=document.createElement(/^H[1-6]$/.test(c.tagName)?'h4':'p');if(c.dataset.k!==undefined)e.dataset.k=c.dataset.k;[...c.childNodes].forEach(x=>inl(x,e));if(e.textContent.trim())add(e)}}
  else{run=run||document.createElement('p');inl(c,run)}});
 walk(src);flush();return out}
function apply(){const e=E();T.length=0;O.forEach((c,i)=>T.push(cl(e.over[i]||c)));e.extra.forEach(c=>T.push(cl(c)))}
apply();
function save(n,c){const e=E();if(n<O.length)e.over[n]=c;else e.extra[n-O.length]=c;if(!put(e))return 0;apply();return 1}
const gp=FY.pages.grammar,NF=['+','?','−'],NM=['Утверждения','Вопросительные','Отрицательные'];
FY.pages.grammar=(m,id)=>{
 gp(m,id);
 const n=Math.max(0,Math.min(T.length-1,parseInt(id,10)||0)),c=T[n],e=E(),own=n<O.length,again=()=>FY.pages.grammar(m,n);
 const bar=document.createElement('details');bar.className='ge-bar';
 bar.innerHTML='<summary>✎ Редактировать</summary><div><button class="m-btn" data-a="text">Текст правил</button><button class="m-btn" data-a="ex">Задания</button><button class="m-btn" data-a="new">+ Новая глава</button>'
  +(c.custom?'<button class="m-btn" data-a="del">Удалить главу</button>':'')+(own&&e.over[n]?'<button class="m-btn" data-a="reset">Вернуть исходную главу</button>':'')
  +'<button class="m-btn" data-a="exp">Сохранить копию правок</button><button class="m-btn" data-a="imp">Загрузить правки</button><button class="m-btn" data-a="clr">Сбросить мои правки на этом устройстве</button><input type="file" accept=".json,application/json" hidden></div>';
 m.querySelector('.m-book').before(bar);
 const file=bar.querySelector('input');
 file.onchange=()=>{const f=file.files[0];file.value='';if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=JSON.parse(r.result);if(!d||typeof d.over!='object'||!Array.isArray(d.extra))throw 0;if(!confirm('Заменить текущие правки загруженными?'))return;put({over:d.over,extra:d.extra});apply();again()}catch(x){alert('Это не файл правок грамматики.')}};r.readAsText(f)};
 bar.onclick=ev=>{const a=ev.target.dataset.a;if(!a)return;
  if(a=='text')return editText(m,n,again);
  if(a=='ex')return editEx(m,n,again);
  if(a=='new'){const x=E();x.extra.push({t:'Новая тема',h:'',p:'<p>Напишите правило.</p>',x:[],r:{},custom:1});put(x);apply();location.hash='#grammar-'+(T.length-1);return}
  if(a=='del'){if(!confirm('Удалить главу «'+c.t+'»?'))return;const x=E();x.extra.splice(n-O.length,1);put(x);apply();location.hash='#grammar-'+Math.max(0,n-1);return}
  if(a=='reset'){if(!confirm('Вернуть исходный текст и задания этой главы? Ваши правки в ней пропадут.'))return;const x=E();delete x.over[n];put(x);apply();return again()}
  if(a=='exp'){const u=URL.createObjectURL(new Blob([JSON.stringify(E())],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download='grammar-edits.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return}
  if(a=='clr'){if(!confirm('Удалить все правки, сохранённые на этом устройстве? Останется общая версия учебника. Сначала сохраните копию правок.'))return;put({over:{},extra:[]});apply();location.hash='#grammar-0';return again()}
  if(a=='imp')file.click()}};
function editText(m,n,again){
 const c=cl(T[n]),pg=m.querySelector('.m-book .m-pg'),h3=pg.querySelector('h3'),sub=pg.querySelector(':scope>i'),pn=pg.querySelector('.m-pn');
 const body=document.createElement('div');body.className='ge-body';
 for(let x=sub.nextSibling;x&&x!==pn;){const nx=x.nextSibling;if(x.nodeType==1&&x.classList.contains('m-do'))x.remove();else body.appendChild(x);x=nx}
 /* ключ k = номер абзаца среди прямых <p> (так кнопки «Упражнение» привязаны в данных); ставим его ДО чистки структуры */
 [...body.children].filter(x=>x.tagName=='P').forEach((p,i)=>p.dataset.k=i);
 body.replaceChildren(...norm(body).childNodes);
 const lab=r=>r.b!==undefined?c.blocks&&c.blocks[r.b]||'блок '+(r.b+1):Array.isArray(r)?'задания: '+r.length:'';
 const refresh=()=>{const seen=new Set();[...body.children].forEach(p=>{p.removeAttribute('data-ex');const k=p.dataset.k;if(k===undefined)return;
  if(p.tagName=='P'&&c.r&&c.r[k]!==undefined&&!seen.has(k)){seen.add(k);p.dataset.ex=lab(c.r[k])}else if(p.tagName!='P'||seen.has(k))p.removeAttribute('data-k')})};
 refresh();
 [h3,sub,body].forEach(x=>x.contentEditable='true');body.setAttribute('role','textbox');
 [h3,sub].forEach(x=>{x.onkeydown=e=>{if(e.key=='Enter')e.preventDefault()};x.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain').replace(/\s+/g,' '))}});
 const tb=document.createElement('div');tb.className='ge-tb';
 tb.innerHTML='<button data-c="bold"><b>Ж</b></button><button data-c="italic"><i>К</i></button><button data-c="code">&lt;/&gt;</button><button data-c="p">Абзац</button><button data-c="h">Подзаголовок</button><button data-c="clear">Без формата</button><button data-c="up" title="Сдвинуть кнопку «Упражнение» к предыдущему абзацу">⇧ Упражнение</button><button data-c="dn" title="Сдвинуть кнопку «Упражнение» к следующему абзацу">⇩ Упражнение</button><span class="ge-ok"><button class="m-btn" data-c="save">Сохранить</button><button class="m-btn" data-c="cancel">Отмена</button></span>';
 sub.after(tb);tb.after(body);
 try{document.execCommand('defaultParagraphSeparator',false,'p')}catch(x){}
 const top=(nd,o)=>{if(nd===body)return body.childNodes[Math.min(o,body.childNodes.length-1)];while(nd&&nd.parentNode!==body)nd=nd.parentNode;return nd};
 /* абзац ⇄ подзаголовок: каждый выделенный блок меняется отдельно, без склейки (execCommand formatBlock склеивал абзацы и вкладывал <p> в <h4>) */
 function setBlock(k){const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0);if(!body.contains(r.commonAncestorContainer))return;
  const a=top(r.startContainer,r.startOffset),z=top(r.endContainer,Math.max(0,r.endOffset-(r.endContainer===body?1:0)));if(!a||!z)return;
  const l=[];for(let x=a;x;x=x.nextSibling){l.push(x);if(x===z)break}
  const els=l.filter(x=>x.nodeType==1&&/^(P|H4)$/.test(x.tagName));if(!els.length)return;
  const to=k=='h'?(els.every(x=>x.tagName=='H4')?'P':'H4'):'P';let skip=0;
  const made=els.map(x=>{if(x.tagName==to)return x;if(to=='H4'&&x.hasAttribute('data-ex')){skip++;return x}
   const e=document.createElement(to);if(x.dataset.k!==undefined)e.dataset.k=x.dataset.k;while(x.firstChild)e.appendChild(x.firstChild);x.replaceWith(e);return e});
  const q=document.createRange(),la=made[made.length-1];q.setStart(made[0],0);q.setEnd(la,la.childNodes.length);s.removeAllRanges();s.addRange(q);refresh();
  if(skip)alert('Абзац с кнопкой «Упражнение» остаётся абзацем. Сначала сдвиньте кнопку (⇧ / ⇩ Упражнение).')}
 /* сдвиг кнопки «Упражнение» к соседнему абзацу */
 function mv(d){const s=getSelection();let p=s.rangeCount?top(s.anchorNode,s.anchorOffset):null;
  if(!p||!body.contains(p)||!p.hasAttribute||!p.hasAttribute('data-ex'))return alert('Поставьте курсор в абзац с отметкой «▶ Упражнение».');
  let q=d<0?p.previousElementSibling:p.nextElementSibling;while(q&&(q.tagName!='P'||!q.textContent.trim()))q=d<0?q.previousElementSibling:q.nextElementSibling;
  if(!q)return;if(q.dataset.k===undefined){q.dataset.k=p.dataset.k;p.removeAttribute('data-k')}else{const t=p.dataset.k;p.dataset.k=q.dataset.k;q.dataset.k=t}
  refresh();const g=document.createRange();g.selectNodeContents(q);g.collapse(true);s.removeAllRanges();s.addRange(g);q.scrollIntoView({block:'nearest'})}
 body.oninput=refresh;
 body.onpaste=ev=>{ev.preventDefault();const cd=ev.clipboardData,h=cd.getData('text/html'),t=cd.getData('text/plain');let html;
  if(h){const d=document.createElement('div');d.innerHTML=h;const o=norm(d);o.querySelectorAll('[data-k]').forEach(x=>x.removeAttribute('data-k'));html=o.children.length==1&&o.firstChild.tagName=='P'?o.firstChild.innerHTML:o.innerHTML}
  else{const ls=t.split(/\r?\n/).filter(x=>x.trim());html=ls.length==1?esc(ls[0]):ls.map(x=>'<p>'+esc(x)+'</p>').join('')}
  document.execCommand('insertHTML',false,html);refresh()};
 tb.onmousedown=ev=>{if(ev.target.closest('button'))ev.preventDefault()};
 tb.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;const k=b.dataset.c,d=document;
  if(k=='bold'||k=='italic')d.execCommand(k);
  else if(k=='code'){const t=String(getSelection());if(t)d.execCommand('insertHTML',false,'<code>'+esc(t)+'</code>')}
  else if(k=='p'||k=='h')setBlock(k);
  else if(k=='up')mv(-1);else if(k=='dn')mv(1);
  else if(k=='clear')d.execCommand('removeFormat');
  else if(k=='cancel')again();
  else if(k=='save'){
   const w=norm(body),nr={},used=new Set();let j=0;
   [...w.children].forEach(x=>{if(x.tagName!='P'){x.removeAttribute('data-k');return}const k=x.dataset.k;if(k!==undefined&&c.r&&c.r[k]!==undefined&&!used.has(k)){nr[j]=c.r[k];used.add(k)}x.removeAttribute('data-k');j++});
   if(Object.keys(c.r||{}).some(k=>!used.has(k))&&!confirm('Абзац с кнопкой «Упражнение» удалён: эта кнопка пропадёт. Сохранить так?'))return;
   c.p=w.innerHTML;c.t=h3.textContent.trim()||c.t;c.h=sub.textContent.trim();c.r=nr;if(save(n,c))again()}};
 body.focus()}
function editEx(m,n,again){
 const c=cl(T[n]),pr=m.querySelector('.m-pr'),blk=!!c.blocks,tmp=document.createElement('div');tmp.innerHTML=c.p;
 const ps=[...tmp.children].filter(x=>x.tagName=='P').map((p,i)=>(i+1)+'. '+p.textContent.replace(/\s+/g,' ').trim().slice(0,40));
 const inv={};if(!blk)Object.entries(c.r||{}).forEach(([p,l])=>Array.isArray(l)&&l.forEach(i=>inv[i]=+p));
 const rows=c.x.map((r,i)=>blk?{s:r[0],a:r[1],o:r[2].join(', '),t:r[3],b:r[4],f:r[5],h:r[6]||''}:{s:r[0],a:r[1],o:r[2].join(', '),t:r[3],p:i in inv?inv[i]:''});
 const sel=(f,list,v)=>'<select data-f="'+f+'">'+list.map(([k,t])=>'<option value="'+k+'"'+(String(k)===String(v)?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select>';
 const draw=()=>{pr.innerHTML='<h3>Задания</h3><p class="ge-note">Пропуск в предложении — три подчёркивания <code>___</code>. Несколько верных ответов — через <code>|</code>, варианты на выбор — через запятую.</p><div class="ge-rows">'
  +rows.map((x,i)=>'<div class="ge-row" data-i="'+i+'"><label>Предложение<input data-f="s" value="'+esc(x.s)+'"></label><label>Верный ответ<input data-f="a" value="'+esc(x.a)+'"></label><label>Варианты на выбор<input data-f="o" value="'+esc(x.o)+'"></label><label>Перевод<input data-f="t" value="'+esc(x.t)+'"></label>'
   +(blk?'<label>Блок'+sel('b',[[-1,'— по всей теме (общие задания)']].concat(c.blocks.map((t,k)=>[k,t])),x.b)+'</label><label>Форма'+sel('f',NM.map((t,k)=>[k,NF[k]+' '+t]),x.f)+'</label><label>Образец (+) или подпись<input data-f="h" value="'+esc(x.h)+'"></label>'
    :'<label>Кнопка у правила'+sel('p',[['','— нет (только в общих заданиях)']].concat(ps.map((t,k)=>[k,t])),x.p)+'</label>')
   +'<button type="button" class="m-btn" data-del="'+i+'">Удалить</button></div>').join('')
  +'</div><p><button type="button" class="m-btn" data-add>+ Задание</button> <button type="button" class="m-btn" data-ok>Сохранить</button> <button type="button" class="m-btn" data-no>Отмена</button></p>'};
 draw();
 const val=ev=>{const t=ev.target,f=t.dataset.f;if(!f)return;const r=rows[+t.closest('.ge-row').dataset.i];r[f]=(f=='b'||f=='f')?+t.value:t.value};
 pr.oninput=val;pr.onchange=val;
 pr.onclick=ev=>{const t=ev.target;
  if(t.dataset.del!==undefined){rows.splice(+t.dataset.del,1);draw()}
  else if('add' in t.dataset){rows.push(blk?{s:'',a:'',o:'',t:'',b:0,f:0,h:''}:{s:'',a:'',o:'',t:'',p:''});draw();pr.querySelector('.ge-row:last-child input').focus()}
  else if('no' in t.dataset)again();
  else if('ok' in t.dataset){
   const bad=rows.findIndex(x=>!x.s.includes('___')||!x.a.trim());if(bad>=0){alert('Задание '+(bad+1)+': нужно предложение с ___ и верный ответ.');return}
   const nr={};Object.entries(c.r||{}).forEach(([p,l])=>{if(!Array.isArray(l))nr[p]=l});
   const L=rows.map(x=>({x,a:x.a.trim(),o:x.o.split(',').map(v=>v.trim()).filter(Boolean)}));
   L.forEach(q=>{const f0=q.a.split('|')[0];if(!q.o.includes(f0))q.o.push(f0)});
   if(blk){const pl=b=>b>0&&!(c.free||[0]).includes(b),base={};L.forEach(q=>{if(pl(q.x.b)&&!base[q.x.b])base[q.x.b]=q.o});L.forEach(q=>{if(pl(q.x.b)){const f0=q.a.split('|')[0],P=base[q.x.b];if(!P.includes(f0))P.push(f0);q.o=P}})}/* в блоках 2.x набор кнопок общий: берётся у первой строки блока */
   c.x=L.map((q,i)=>{const x=q.x,a=q.a,o=q.o;
    if(!blk&&x.p!==''){(nr[x.p]=nr[x.p]||[]).push(i)}
    return blk?[x.s.trim(),a,o,x.t.trim(),x.b,x.f].concat(x.h.trim()?[x.h.trim()]:[]):[x.s.trim(),a,o,x.t.trim()]});
   c.r=nr;if(save(n,c))again()}}}
})();
