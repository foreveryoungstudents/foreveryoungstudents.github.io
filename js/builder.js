/* конструктор диалогов и монологов + книги «готовый / свой» */
(function(){
const S=FY.store,D=()=>FY.data.builder,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const back=(h,t)=>'<a class="back" href="#'+h+'">'+ic('left')+' '+t+'</a>';
const NAME={d:'Диалог',m:'Монолог'},SEC={d:'dialogues',m:'monologues'},OWNPLAN=['Что это?','Подробности','Почему это важно'];
const own=()=>S.get('bd:own',[]);
const topics=f=>(f=='d'?FY.data.dialogues.map(d=>({id:d.id,t:d.t,ru:d.ru,n:d.n,dir:d.dir})):FY.data.monologues.topics.map((t,i)=>({id:String(i),t:t.t,p:t.p,s:t.s,ru:t.ru,x:t.x,dir:t.dir}))).map((t,i)=>(t.w=D()[f][i],t.c=D().cat[f][i],t)).concat(own().filter(o=>o[0]==f).map(o=>({id:o[1],t:o[2],p:OWNPLAN,w:''})));
const key=(f,id)=>'bd:'+f+'-'+id;
const filled=(f,v)=>(v||[]).some(x=>(f=='d'?x[1]:x||'').trim());
const plain=(f,v)=>f=='d'?v.filter(l=>l[1].trim()).map(l=>l[0]+': '+l[1]).join('\n'):v.filter(x=>x&&x.trim()).join(' ');
const listen=t=>{t=t.replace(/^[AB]:/gm,'').replace(/\*\*/g,'').trim();if(t){FY.setT(t);FY.say(t)}};
const CATS=[['','Все'],['c','Разговорный'],['t','Тесты'],['f','Формально-деловой'],['l','Художественная литература'],['p','Профессиональная деятельность']];
const card=(f,base,t)=>'<a class="bd-topic" data-c="'+(t.c||'')+'"'+(t.c&&t.c!='p'&&S.get('bd:filter','')&&t.c!=S.get('bd:filter','')?' hidden':'')+' href="#'+base+t.id+'"><b>'+esc(t.t)+'</b><small>'+esc(t.ru&&f=='d'?t.ru:'')+(filled(f,S.get(key(f,t.id)))?' ✓ есть свой':'')+'</small></a>';
const links=(f,base)=>'<div class="m-chips bd-f">'+CATS.map(x=>'<button data-c="'+x[0]+'" class="'+(x[0]==S.get('bd:filter','')?'on':'')+'">'+x[1]+'</button>').join('')+'</div><div class="bd-list">'+topics(f).filter(t=>t.c!='p').map(t=>card(f,base,t)).join('')+'</div><div class="bd-blocks"'+(S.get('bd:filter','')=='p'?'':' hidden')+'>'+D().dirs.map((n,i)=>{const a=topics(f).filter(t=>t.dir===i);return '<section><h3>'+n+'</h3>'+(a.length?'<div class="bd-list">'+a.map(t=>card(f,base,t)).join('')+'</div>':'<p>Темы скоро появятся.</p>')+'</section>'}).join('')+'</div>';

document.addEventListener('click',e=>{const b=e.target.closest('.bd-f button');if(!b)return;const c=b.dataset.c;S.set('bd:filter',c);
 b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
 b.parentNode.nextElementSibling.querySelectorAll('.bd-topic').forEach(a=>a.hidden=!!(c&&a.dataset.c&&a.dataset.c!=c));
 b.parentNode.nextElementSibling.nextElementSibling.hidden=c!='p'});
function book(f,m,id){
 const t=id&&topics(f).find(x=>x.id===id),title=f=='d'?'Диалоги':'Монологи';
 if(!t){m.innerHTML=back('home','Home')+'<h2>'+title+'</h2>'+(f=='m'?'<details class="mn"><summary>Полезные фразы</summary>'+FY.data.monologues.toolkit.map(k=>'<p><b>'+esc(k[0])+':</b> '+k[1].map(esc).join(' ')+'</p>').join('')+'</details>':'')+links(f,SEC[f]+'-');return}
 const line=(who,x,ru)=>'<p class="m-say" data-sp="'+esc(who)+'" data-msay="'+esc(x)+'"><b>'+esc(who)+':</b> '+esc(x)+(ru?'<br><i>'+esc(ru)+'</i>':'')+'</p>';
 const para=x=>'<p class="m-say" data-msay="'+esc(x.replace(/\*\*/g,''))+'">'+esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+'</p>';
 const ready=f=='d'?(t.n||[]).map(r=>line(r[0],r[1],r[2])).join(''):t.s?para(t.s)+(t.ru?'<details><summary>Перевод</summary><p>'+esc(t.ru)+'</p></details>':''):'';
 const long=t.x?'<h4>Развёрнутая версия</h4><table class="bd-x"><tr><th>English</th><th>Перевод</th></tr>'+t.x.map(r=>r[0].startsWith('## ')?'<tr><th colspan="2">'+esc(r[0].slice(3))+' · '+esc(r[1])+'</th></tr>':'<tr><td class="m-say" data-msay="'+esc(r[0].replace(/\*\*/g,''))+'">'+esc(r[0]).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')+'</td><td>'+esc(r[1])+'</td></tr>').join('')+'</table>':'';
 const v=S.get(key(f,id)),has=filled(f,v);
 const mine=!has?'<p>Здесь появится ваш '+NAME[f].toLowerCase()+'.</p>':f=='d'?v.filter(l=>l[1].trim()).map(l=>line(l[0],l[1])).join(''):v.filter(x=>x&&x.trim()).map(para).join('');
 m.innerHTML=back(SEC[f],title)+'<h2>'+esc(t.t)+'</h2><div class="m-book"><div class="m-pg"><h3>Образец</h3>'+(ready||'<p>Для своей темы образца нет.</p>')+long+'</div><div class="m-pg"><h3>Мой '+NAME[f].toLowerCase()+'</h3>'+mine+'<p><a class="m-btn" href="#builder-'+f+'-'+id+'">'+(has?'Изменить':'Составить')+'</a></p></div></div>';
 if(f=='d')m.querySelectorAll('.m-pg').forEach(roles);
}
function roles(pg){
 const ls=[...pg.querySelectorAll('.m-say')];if(!ls.length)return;
 const bar=document.createElement('p');let i,me;
 bar.innerHTML='Моя роль: <button class="m-btn" data-r="A">A</button> <button class="m-btn" data-r="B">B</button> <button class="m-btn" hidden>Дальше</button>';
 pg.append(bar);const go=bar.lastChild;
 const turn=()=>{ls.forEach((l,n)=>{l.classList.toggle('bd-now',n==i);l.classList.toggle('bd-hide',l.dataset.sp==me&&n>=i)});
  const l=ls[i];go.hidden=!l;if(!l)return;
  if(l.dataset.sp==me)FY.setT(l.dataset.msay);else FY.say(l.dataset.msay)};
 bar.onclick=e=>{const r=e.target.dataset.r;if(r){me=r;i=0;turn()}else if(e.target===go){i++;turn()}};
}
FY.pages.dialogues=(m,a)=>book('d',m,a);
FY.pages.monologues=(m,a)=>book('m',m,a);

function start(m){
 let old='';try{old=Object.keys(localStorage).filter(k=>k.startsWith('fy:build:')).map(k=>{const x=S.get(k.slice(3),'');return x?'<p><b>'+esc(k.slice(9))+'</b><br>'+esc(x)+'</p>':''}).join('')}catch(e){}
 m.innerHTML=back('home','Home')+'<h2>Что будем строить?</h2><div class="bd-pick"><a href="#builder-d"><b>💬 Диалог</b><span>разговор A и B</span></a><a href="#builder-m"><b>🎤 Монолог</b><span>рассказ по плану</span></a></div>'+(old?'<details class="mn"><summary>Прежние черновики</summary>'+old+'</details>':'');
}
function choose(m,f){
 m.innerHTML=back('builder','Формат')+'<h2>'+NAME[f]+': выберите тему</h2><p><button class="m-btn new">+ Своя тема</button></p><p class="bd-new" hidden><input aria-label="Название темы" placeholder="Название темы"> <button class="m-btn ok">Создать</button></p>'+links(f,'builder-'+f+'-');
 const q=s=>m.querySelector(s);
 q('.new').onclick=()=>{q('.bd-new').hidden=false;q('input').focus()};
 q('.ok').onclick=()=>{const t=q('input').value.trim();if(!t)return;const id='c'+Date.now();S.set('bd:own',own().concat([[f,id,t]]));location.hash='builder-'+f+'-'+id};
}
function build(m,f,t){
 const dlg=f=='d',K=key(f,t.id),v=S.get(K,dlg?[['A',''],['B','']]:['','','','','']);
 const steps=dlg?D().dlg:D().mono.map((s,i)=>[s[0]||t.p[i-1],s[1].flatMap(n=>FY.data.monologues.toolkit[n][1]).concat(s[2]||[])]);
 const names=t.w.split('').flatMap(c=>D().sets[c].split(';'));
 const own_=FY.data['text-vocab'].filter(w=>w.tx.includes(dlg?t.id:'m'+t.id));
 const words=own_.concat(['general-vocab','level-1'].flatMap(k=>FY.data[k]).filter(w=>!names.length||names.includes(w.topic))).filter((w,i,a)=>a.findIndex(x=>x.word===w.word)===i);
 let step=0,page=0,last=null,mode=t.c||S.get('bd:mode','t');
 m.innerHTML=back('builder-'+f,'Темы')+'<h2>'+esc(t.t)+'</h2><div class="m-chips bd-mode"></div><div class="m-chips bd-steps"></div><div class="bd"><div><div class="bd-edit"></div><div class="bd-phr"></div></div><aside><input class="bd-q" aria-label="Поиск слова" placeholder="Поиск слова"><div class="bd-words"></div><p class="bd-tr" aria-live="polite">Нажмите на слово: оно добавится в текст.</p><button class="m-btn more">Ещё слова</button></aside></div><p><button class="m-btn ls">Прослушать</button> <button class="m-btn hint">Опорные слова</button> <button class="m-btn cp">Копировать</button> <a class="m-btn" href="#'+SEC[f]+'-'+t.id+'">Открыть в книге</a></p><div class="mn bd-view" hidden></div>';
 const q=s=>m.querySelector(s),ed=q('.bd-edit');
 const save=()=>{S.set(K,v);if(!q('.bd-view').hidden)preview()};
 const preview=()=>{q('.bd-view').textContent=plain(f,v).split(dlg?'\n':/(?<=[.!?])\s+/).map(s=>s.split(' ').slice(0,dlg?4:3).join(' ')+'…').join('\n')};
 function draw(){
  q('.bd-mode').innerHTML=CATS.slice(1).map(x=>'<button data-m="'+x[0]+'" class="'+(x[0]==mode?'on':'')+'">'+x[1]+'</button>').join('');
  q('.bd-steps').innerHTML=steps.map((s,i)=>'<button data-i="'+i+'" class="'+(i==step?'on':'')+'">'+esc(s[0])+'</button>').join('');
  ed.innerHTML=dlg?v.map((l,i)=>'<div class="bd-line '+l[0]+'"><button class="m-btn who" data-i="'+i+'" title="Сменить говорящего">'+l[0]+'</button><input data-i="'+i+'" aria-label="Реплика '+l[0]+'" value="'+esc(l[1])+'"><button class="m-btn del" data-i="'+i+'" aria-label="Удалить">×</button></div>').join('')+'<button class="m-btn add">+ Реплика</button>'
   :'<textarea data-i="'+step+'" rows="5" aria-label="'+esc(steps[step][0])+'">'+esc(v[step]||'')+'</textarea>'+(step<4?'<button class="m-btn next">Дальше</button>':'');
  q('.bd-phr').innerHTML=(mode=='t'?steps[step][1]:D()[mode][f][step]).map(p=>'<button class="m-btn">'+esc(p)+'</button>').join(' ');
  last=ed.querySelector('input,textarea');
 }
 const addLine=()=>{const p=v[v.length-1];v.push([p&&p[0]=='A'?'B':'A','']);save();draw();last=[...ed.querySelectorAll('input')].pop();last.focus()};
 const insert=x=>{if(!last||(dlg&&!last.isConnected))addLine();last.value+=(last.value&&!/\s$/.test(last.value)?' ':'')+x;last.dispatchEvent(new Event('input',{bubbles:true}))};
 const showWords=()=>{const s=q('.bd-q').value.trim().toLowerCase(),a=words.filter(w=>(w.word+' '+w.translation).toLowerCase().includes(s));if(page*12>=a.length)page=0;
  q('.bd-words').innerHTML=a.slice(page*12,page*12+12).map(w=>'<button class="m-btn" title="'+esc(w.translation)+'" data-tr="'+esc(w.word+' — '+w.translation)+'" data-w="'+esc(w.word)+'">'+esc(w.word)+'</button>').join(' ')||'Ничего не найдено.'};
 ed.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))last=e.target});
 ed.oninput=e=>{const i=e.target.dataset.i;if(dlg)v[i][1]=e.target.value;else v[i]=e.target.value;save()};
 ed.onclick=e=>{const c=e.target.classList,i=+e.target.dataset.i;
  if(c.contains('add'))addLine();
  if(c.contains('who')){v[i][0]=v[i][0]=='A'?'B':'A';save();draw()}
  if(c.contains('del')){v.splice(i,1);save();draw()}
  if(c.contains('next')){step++;draw()}};
 q('.bd-mode').onclick=e=>{const x=e.target.dataset.m;if(x){mode=x;S.set('bd:mode',x);draw()}};
 q('.bd-steps').onclick=e=>{if(e.target.dataset.i){step=+e.target.dataset.i;draw()}};
 q('.bd-phr').onclick=e=>{if(e.target.tagName=='BUTTON')insert(e.target.textContent.replace('…',''))};
 q('.bd-words').onclick=e=>{const d=e.target.dataset;if(d.w){q('.bd-tr').textContent=d.tr;insert(d.w)}};
 q('.bd-q').oninput=()=>{page=0;showWords()};q('.more').onclick=()=>{page++;showWords()};
 q('.ls').onclick=()=>listen(plain(f,v));
 q('.hint').onclick=()=>{q('.bd-view').hidden=!q('.bd-view').hidden;preview()};
 q('.cp').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText(plain(f,v));b.textContent='Скопировано'}catch(x){b.textContent='Не удалось скопировать'}};
 draw();showWords();
}
FY.pages.builder=(m,a)=>{const [f,...r]=(a||'').split('-'),t=NAME[f]&&r.length&&topics(f).find(x=>x.id===r.join('-'));t?build(m,f,t):NAME[f]?choose(m,f):start(m)};
})();
