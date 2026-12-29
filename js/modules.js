/* Basic Words (word groups, one base) + Grammar Book (handwritten textbook) */
(function(){
FY.pages=FY.pages||{};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=(s,e=document)=>e.querySelector(s);
const L=Object.keys(FY.data.basic).sort((a,b)=>(FY.data.basic[a].ord??1)-(FY.data.basic[b].ord??1)||a.localeCompare(b)).map(k=>Object.assign({key:k},FY.data.basic[k]));  /* ord:0 = в начало списка; ключи не меняем: на них держится прогресс */
const GR={pron:['Pronouns','Местоимения'],aux:['Auxiliary verbs','Вспомогательные глаголы'],adv:['Adverbs','Наречия'],trap:['Tricky pairs','Похожие слова'],det:['Determiners','Определители'],prep:['Prepositions','Предлоги'],modal:['Modal verbs','Модальные глаголы'],conj:['Conjunctions','Союзы'],q:['Question words','Вопросительные слова'],part:['Particles','Частицы']};
const G=[...new Set([...L].sort((a,b)=>a.key.localeCompare(b.key)).map(x=>x.g))];
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(t));u.lang='en-GB';u.rate=FY.store.get('rate',.9);speechSynthesis.speak(u)}catch(e){}};
document.addEventListener('click',e=>{const s=e.target.closest('.m-say,[data-msay]');if(s)say(s.dataset.msay)});
/* разделы Basic Words объединены: переносим отметки «пройдено» на новые позиции (один раз) */
const MOVED={"08-something-anything-nothing-everything":{"4:0":"1:6","4:1":"1:7"},"09-it-this":{"0:0":"0:4","0:1":"0:5","1:0":"0:0","1:1":"0:1","1:2":"0:2","1:3":"0:3","2:0":"1:3","2:1":"1:4","2:2":"1:5","2:3":"1:6","2:4":"1:7","2:5":"1:8","2:6":"1:9","2:7":"1:10","2:8":"1:11","2:9":"1:12","2:10":"1:13","2:11":"1:14","2:12":"1:15","2:13":"1:16","3:0":"2:0","3:1":"2:1","3:2":"2:2","4:0":"1:0","4:1":"1:1","4:2":"1:2"},"10-a-an-the":{"0:1":"0:2","0:2":"0:3","0:3":"0:4","0:4":"0:5","0:5":"0:6","0:6":"0:7","0:7":"0:8","0:8":"0:9","3:0":"2:5","3:1":"2:6","3:2":"2:7","3:3":"2:8","3:4":"2:9","3:5":"2:10","4:0":"3:0","4:1":"3:1","4:2":"3:2","4:3":"3:3","4:4":"3:4","4:5":"3:5","5:0":"0:1"},"11-some-any":{"2:0":"1:7","3:0":"0:6","3:1":"0:7"},"12-much-many-few-little":{"4:0":"2:3","5:0":"3:2","6:0":"4:0","6:1":"4:1","6:2":"4:2","6:3":"4:3","7:0":"5:0","7:1":"5:1","7:2":"5:2"},"13-every-each-all-both":{"0:0":"0:1","0:1":"0:2","0:2":"0:3","3:0":"1:3","4:0":"3:0","4:1":"3:1","4:2":"3:2","5:0":"0:0","6:0":"2:1"},"14-every-everyone-everyday":{"4:0":"0:5","4:1":"0:6","5:0":"4:1","6:0":"4:0"},"15-in-on-at":{"3:0":"1:6","4:0":"0:5","5:0":"3:0"},"19-if-when-although-unless":{"0:0":"0:3","0:1":"0:4","0:2":"0:5","4:0":"0:0","4:1":"0:1","4:2":"0:2","5:0":"3:1","6:0":"4:0","7:0":"1:3","8:0":"5:0","9:0":"6:0","9:1":"6:1","9:2":"6:2"},"20-than-as-like":{"3:0":"2:6"},"21-what-where-who-why":{"0:0":"0:1","0:1":"0:2","0:2":"0:3","0:3":"0:4","0:4":"0:5","0:5":"0:6","1:0":"1:1","1:1":"1:2","3:0":"3:1","3:1":"3:2","5:0":"1:0","6:0":"3:0","7:0":"0:0"},"22-how-which-whose-when":{"1:0":"1:1","2:0":"2:1","2:1":"2:2","3:0":"3:1","3:1":"3:2","4:0":"1:0","5:0":"2:0","6:0":"3:0"},"23-where-there":{"0:0":"0:3","0:1":"0:4","0:2":"0:5","2:0":"0:0","2:1":"0:1","2:2":"0:2","3:0":"1:5","4:0":"2:0","4:1":"2:1","4:2":"2:2","4:3":"2:3"},"24-when-then":{"0:0":"0:5","2:0":"0:0","2:1":"0:1","2:2":"0:2","2:3":"0:3","2:4":"0:4"},"25-so-such":{"2:0":"0:6","2:1":"0:7","3:0":"1:3","4:0":"2:0"},"27-just-only":{"2:0":"1:5"},"28-am-is-are":{"3:0":"2:7","4:0":"3:0","4:1":"3:1","4:2":"3:2","4:3":"3:3","4:4":"3:4","4:5":"3:5"},"29-do-does":{"2:0":"2:6","3:0":"3:6","4:0":"3:0","4:1":"3:1","4:2":"3:2","4:3":"3:3","4:4":"3:4","4:5":"3:5","5:0":"2:0","5:1":"2:1","5:2":"2:2","5:3":"2:3","5:4":"2:4","5:5":"2:5","6:0":"0:1"},"30-have-has":{"2:0":"0:6"},"31-was-were-did":{"2:0":"2:1","4:0":"0:3","5:0":"2:0"},"32-be-being-been":{"3:0":"2:4","3:1":"2:5"},"33-have-has-had":{"3:0":"0:8"},"34-have-had-has-had-had-had":{"3:0":"0:2","4:0":"1:2"},"35-can-must-should":{"3:0":"0:3","4:0":"3:0","5:0":"4:0","6:0":"5:0","6:1":"5:1","7:0":"2:4","8:0":"6:0"},"36-will-would-shall":{"1:0":"1:1","2:0":"2:5","4:0":"2:0","4:1":"2:1","4:2":"2:2","4:3":"2:3","4:4":"2:4","5:0":"4:0","6:0":"1:0"},"37-may-might-could":{"2:0":"0:4","3:0":"1:3","4:0":"2:0","4:1":"2:1","4:2":"2:2","4:3":"2:3","5:0":"3:0","5:1":"3:1","6:0":"4:0","7:0":"5:0"},"38-could-should-would":{"0:0":"0:3","3:0":"0:0","3:1":"0:1","3:2":"0:2","4:0":"1:5","5:0":"3:0"},"39-no-not-none":{"3:0":"0:3","3:1":"0:4"},"40-it-there":{"0:0":"0:1","0:1":"0:2","0:2":"0:3","0:3":"0:4","0:4":"0:5","1:0":"1:1","1:1":"1:2","1:2":"1:3","1:3":"1:4","1:4":"1:5","2:0":"1:0","3:0":"0:0","4:0":"2:0","4:1":"2:1","4:2":"2:2","4:3":"2:3"},"41-there-their-theyre":{"2:0":"2:2","2:1":"2:3","3:0":"0:4","4:0":"1:4","5:0":"2:0","5:1":"2:1"},"42-to-too-two":{"3:0":"2:3"},"45-your-youre":{"1:0":"1:3","1:1":"1:4","1:2":"1:5","2:0":"1:0","2:1":"1:1","2:2":"1:2"},"46-whose-whos":{"0:0":"0:3","0:1":"0:4","0:2":"0:5","1:0":"1:1","1:1":"1:2","1:2":"1:3","1:3":"1:4","1:4":"1:5","2:0":"0:0","2:1":"0:1","2:2":"0:2","3:0":"1:0"},"47-usually-always-often":{"5:0":"0:4"},"49-everybody-somebody-nobody-anybody":{"0:0":"0:1","0:1":"0:2","0:2":"0:3","0:3":"0:4","0:4":"0:5","1:0":"1:5","1:1":"1:6","2:0":"2:1","2:1":"2:2","2:2":"2:3","2:3":"2:4","2:4":"2:5","4:0":"1:0","4:1":"1:1","4:2":"1:2","4:3":"1:3","4:4":"1:4","5:0":"2:0","6:0":"3:6","7:0":"0:0","8:0":"4:0"},"50-no-one-none-any-one":{"0:0":"0:2","0:1":"0:3","0:2":"0:4","0:3":"0:5","0:4":"0:6","0:5":"0:7","0:6":"0:8","0:7":"0:9","1:0":"1:3","1:1":"1:4","1:2":"1:5","1:3":"1:6","1:4":"1:7","1:5":"1:8","2:0":"2:3","3:0":"0:0","3:1":"0:1","4:0":"2:0","4:1":"2:1","4:2":"2:2","5:0":"3:0","6:0":"1:0","6:1":"1:1","6:2":"1:2","7:0":"4:0"}};
if(!FY.store.get('mv1',0)){const o=FY.store.get('done',{}),n={};for(const k in o){const [c,s,i,e]=k.split(':'),t=MOVED[c]&&MOVED[c][s+':'+i];n[t?c+':'+t+':'+e:k]=1}FY.store.set('done',n);FY.store.set('mv1',1)}
if(!FY.store.get('mv2',0)){const M2={"19-if-when-although-unless":{"0:3":"0:4","0:4":"0:5","0:5":"0:6","2:1":"2:2","2:2":"2:4","6:1":"6:2","6:2":"6:4"},"21-what-where-who-why":{"2:3":"2:4"},"26-yet-still-already":{"1:2":"1:3","1:3":"1:4","1:4":"1:5","1:5":"1:6","1:6":"1:7","1:7":"1:8"},"28-am-is-are":{"1:5":"1:6","1:6":"1:7","1:7":"1:8","1:8":"1:9","1:9":"1:10"},"29-do-does":{"0:1":"0:2"},"30-have-has":{"1:5":"1:6","1:6":"1:7","1:7":"1:9"},"31-was-were-did":{"1:3":"1:4","1:4":"1:5","1:5":"1:7"},"35-can-must-should":{"5:1":"5:2"},"37-may-might-could":{"0:1":"0:3","0:2":"0:6","0:3":"0:7","0:4":"0:8","3:1":"3:2"},"41-there-their-theyre":{"2:1":"2:2","2:2":"2:4","2:3":"2:6"},"43-its-its":{"1:1":"1:2","1:2":"1:4","1:3":"1:6","1:4":"1:8","1:5":"1:10","1:6":"1:12"},"45-your-youre":{"1:1":"1:2","1:2":"1:4","1:3":"1:6","1:4":"1:8","1:5":"1:10"},"46-whose-whos":{"1:1":"1:2","1:2":"1:4","1:3":"1:6","1:4":"1:8","1:5":"1:10"},"48-about-round-around":{"0:3":"0:4","0:4":"0:5","0:5":"0:6","0:6":"0:7","0:7":"0:8","0:8":"0:9","0:9":"0:10","0:10":"0:11","0:11":"0:12","1:1":"1:2","1:2":"1:4","1:3":"1:6","1:4":"1:8","1:5":"1:10","1:6":"1:12","2:1":"2:2","2:2":"2:3","2:3":"2:5","2:4":"2:7"},"49-everybody-somebody-nobody-anybody":{"0:1":"0:2","0:2":"0:4","0:3":"0:6","0:4":"0:8","0:5":"0:10","1:1":"1:2","1:2":"1:4","1:3":"1:6","1:4":"1:8","1:5":"1:10","1:6":"1:12","2:1":"2:2","2:2":"2:4","2:3":"2:6","2:4":"2:8","2:5":"2:10","3:1":"3:2","3:2":"3:4","3:3":"3:6","3:4":"3:8","3:5":"3:10","3:6":"3:12"},"50-no-one-none-any-one":{"0:1":"0:2","0:2":"0:4","0:3":"0:6","0:4":"0:8","0:5":"0:10","0:6":"0:12","0:7":"0:14","0:8":"0:16","0:9":"0:18"},"16a":{"0:4":"0:5","0:5":"0:7","0:6":"0:8","0:7":"0:9","0:8":"0:10","0:9":"0:11","0:10":"0:12"},"17b":{"0:10":"0:12","0:11":"0:13","0:12":"0:14","0:13":"0:15","0:14":"0:16","0:15":"0:17","0:16":"0:18"},"48a-up-down":{"1:1":"1:2"}},o=FY.store.get('done',{}),n={};for(const k in o){const [c,s,i,e]=k.split(':'),t=M2[c]&&M2[c][s+':'+i];n[t?c+':'+t+':'+e:k]=1}FY.store.set('done',n);FY.store.set('mv2',1)}
/* am-is-are перестроена: отметки особых случаев переезжают, остальные позиции этой карточки сбрасываются */
if(!FY.store.get('mv3',0)){const M3={"1:11":"3:0","1:12":"3:1","1:2":"3:2","1:13":"3:3","1:14":"3:4","1:15":"3:5","1:16":"3:6","1:17":"3:7","1:18":"3:8","1:3":"3:9","1:7":"3:10","1:8":"3:11","1:9":"3:12","1:10":"3:13","1:4":"3:14","1:5":"3:15","1:6":"3:16","1:1":"3:17","2:1":"3:18","2:2":"3:19","2:3":"3:20","2:5":"3:21","2:4":"3:22","2:6":"3:23"};for(const name of ['done','stars']){const o=FY.store.get(name,{}),n={};for(const k in o){const [c,s,i,...e]=k.split(':');if(c!=='28-am-is-are'){n[k]=1;continue}const t=M3[s+':'+i];if(t)n[[c,t,...e].join(':')]=1}FY.store.set(name,n)}FY.store.set('mv3',1)}
/* особые случаи разделены на is и are: переносим отметки и ★ */
if(!FY.store.get('mv4',0)){const M4={"3:0:0":"3:0:0","3:0:1":"3:0:1","3:0:2":"3:0:2","3:0:3":"3:0:3","3:1:0":"3:1:0","3:1:1":"3:1:1","3:1:2":"3:1:2","3:2:0":"3:2:0","3:2:1":"3:2:1","3:2:2":"3:2:2","3:2:3":"3:2:3","3:3:0":"3:3:0","3:3:1":"3:3:1","3:3:2":"3:3:2","3:3:3":"3:3:3","3:4:0":"3:4:0","3:4:1":"3:4:1","3:4:2":"3:4:2","3:4:3":"3:4:3","3:5:0":"3:5:0","3:5:1":"3:5:1","3:5:2":"3:5:2","3:5:3":"3:5:3","3:6:0":"3:6:0","3:6:1":"3:6:1","3:6:2":"3:6:2","3:6:3":"3:6:3","3:7:0":"3:7:0","3:7:1":"3:7:1","3:7:2":"3:7:2","3:7:3":"3:7:3","3:8:0":"3:8:0","3:8:1":"3:8:1","3:8:2":"3:8:2","3:8:3":"3:8:3","3:8:4":"3:8:4","3:9:0":"3:9:0","3:9:1":"3:9:1","3:9:2":"3:9:2","3:10:0":"3:10:0","3:10:1":"3:10:1","3:10:2":"3:10:2","3:11:0":"3:11:0","3:11:1":"3:11:1","3:11:2":"3:11:2","3:12:0":"3:12:0","3:12:1":"3:12:1","3:12:2":"3:12:2","3:13:0":"3:13:0","3:13:1":"3:13:1","3:13:2":"3:13:2","3:14:0":"3:14:0","3:14:1":"3:14:1","3:14:2":"3:14:2","3:14:3":"3:14:3","3:14:4":"3:14:4","3:14:5":"3:14:5","3:16:0":"3:15:0","3:16:1":"3:15:1","3:17:0":"3:16:0","3:17:1":"3:16:1","3:17:2":"3:16:2","3:22:2":"3:17:0","3:15:0":"4:0:0","3:15:1":"4:0:1","3:15:2":"4:0:2","3:15:3":"4:0:3","3:15:4":"4:0:4","3:15:5":"4:0:5","3:16:2":"4:1:0","3:18:0":"4:2:0","3:18:1":"4:2:1","3:18:2":"4:2:2","3:19:0":"4:3:0","3:19:1":"4:3:1","3:19:2":"4:3:2","3:20:0":"4:4:0","3:20:1":"4:4:1","3:20:2":"4:4:2","3:21:0":"4:5:0","3:21:1":"4:5:1","3:21:2":"4:5:2","3:22:0":"4:6:0","3:22:1":"4:6:1","3:23:0":"4:7:0","3:23:1":"4:7:1","3:23:2":"4:7:2"},S4={"3:0":"3:0","3:1":"3:1","3:2":"3:2","3:3":"3:3","3:4":"3:4","3:5":"3:5","3:6":"3:6","3:7":"3:7","3:8":"3:8","3:9":"3:9","3:10":"3:10","3:11":"3:11","3:12":"3:12","3:13":"3:13","3:14":"3:14","3:16":"3:15","3:17":"3:16","3:22":"3:17","3:15":"4:0","3:18":"4:2","3:19":"4:3","3:20":"4:4","3:21":"4:5","3:23":"4:7"};for(const [name,map] of [['done',M4],['stars',S4]]){const o=FY.store.get(name,{}),n={};for(const k in o){const [c,...r]=k.split(':');if(c!=='28-am-is-are'||r[0]!=='3'){n[k]=1;continue}const t=map[r.join(':')];if(t)n[c+':'+t]=1}FY.store.set(name,n)}FY.store.set('mv4',1)}
/* режим выбирается на входе в Basic Words: r — живое общение (речь культурных людей), t — тесты, o — официальный.
   it.m: 'col' только разговорный, 'for' только тесты и официальный, 'nf' тесты и разговорный (сокращения), 'x' скрыт, без m — везде */
const MODES=[['r','Живое общение'],['t','Тесты'],['o','Официальный']];
const gm=()=>{const v=FY.store.get('mode','');return MODES.some(x=>x[0]===v)?v:''},strict=()=>gm()==='o',/* без сокращений */
 vis=it=>!it.m||(it.m==='col'&&gm()==='r')||(it.m==='for'&&gm()!=='r')||(it.m==='nf'&&!strict());
const modeBar=el=>chips(el,MODES,gm(),v=>{FY.store.set('mode',v);FY.pages.basic(el.closest('[data-root]'),el.dataset.id||undefined)});
const hidden=()=>{const show=new Set(),hide=new Set();L.forEach(l=>l.sections.forEach(c=>c.items.forEach(it=>it.ex.forEach(x=>(vis(it)?show:hide).add(mid(x.s,norm(x.a).split('|')[0]))))));show.forEach(k=>hide.delete(k));return hide};
const done=()=>FY.store.get('done',{}),mark=k=>{const d=done();d[k]=1;FY.store.set('done',d)};
const cnt=l=>{const d=done();let n=0,t=0;l.sections.forEach((s,si)=>s.items.forEach((it,ci)=>vis(it)&&it.ex.forEach((_,ei)=>{t++;if(d[l.key+':'+si+':'+ci+':'+ei])n++})));return[n,t]};
const SPK='<svg viewBox="0 0 24 24" width=".65em" height=".65em" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 010 6M18.5 6a8 8 0 010 12"/></svg>';
const back=(h,t)=>'<a class="back" href="#'+h+'">'+ic('left')+' '+t+'</a>';
const forms=l=>'<div class="m-tk">'+l.f.map(f=>'<span class="m-say" data-msay="'+esc(f)+'">'+esc(f)+' <small>'+esc((l.ipa||{})[f]||'')+'</small></span>').join('')+'</div>';
const chips=(el,items,cur,fn)=>{el.innerHTML=items.map(i=>'<button class="'+(i[0]==cur?'on':'')+'" data-c="'+esc(i[0])+'">'+i[1]+'</button>').join('');el.onclick=e=>{const b=e.target.closest('button');if(b)fn(b.dataset.c)}};
/* generic cloze renderer: qs=[{k,s,a,o,tr,h}] (h = optional heading shown before the question) */
/* английские слова в задании выделяются; транскрипция /…/ и […] остаётся как есть */
const hl=s=>s.split(/(\/[^\/]*\/|\[[^\]]*\]|-?[A-Za-z]+(?:[’' -]+[A-Za-z]+)*-?)/).map((p,i)=>i%2&&/^-?[A-Za-z]/.test(p)?'<b class="m-en" lang="en">'+esc(p)+'</b>':esc(p)).join('');
function renderQ(el,qs,mod){
 let last=null;
 el.innerHTML=qs.map(q=>{const h=q.h&&(q.st||q.h!==last)?'<h3 class="m-qh">'+esc(q.h)+'</h3>':'';last=q.h||last;
  return h+'<div class="m-q" data-k="'+q.k+'" data-a="'+esc(q.a)+'" data-t="'+esc(q.tr||'')+'" data-s="'+esc(q.s)+'"'+(mod==='phonetics'||q.en?' data-gb="1"':'')+(q.say?' data-say="'+esc(q.say)+'"':'')+(q.box?' data-box="1"':'')+(q.cs||new Set(q.o.map(v=>v.toLowerCase())).size<q.o.length?' data-cs="1"':'')+'>'+(q.st?'<b>'+esc(q.st)+'</b>':'')+'<p>'+(q.listen?'<button type="button" class="m-say" data-msay="'+esc(q.say)+'" aria-label="Прослушать">🔊</button> ':'')+(mod==='phonetics'||q.en?hl:esc)(q.s).replace(/___/g,'<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>')+'</p><div class="m-opts">'+q.o.map(x=>'<button data-v="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div><small></small></div>'}).join('');
 el.onclick=e=>{const b=e.target.closest('button[data-v]');if(!b)return;const q=b.closest('.m-q'),a=q.dataset.a.split('|'),s=q.dataset.s;
  const eq=x=>q.dataset.cs?x==b.dataset.v:x.toLowerCase()==b.dataset.v.toLowerCase();
  if(q.classList.contains('ok'))return;q.classList.remove('no');
  if(a.some(eq)){q.classList.add('ok');const part=b.dataset.v.split(' … ');q.querySelectorAll('u').forEach((u,i)=>u.textContent=part[i]||part[0]);q.querySelector('small').textContent=q.dataset.t;mark(q.dataset.k);if(!q.dataset.err&&FY.log)FY.log(mod,s,b.dataset.v,a[0],1);say(q.dataset.say||q.querySelector('p').textContent)}
  else{b.classList.add('bad');if(q.dataset.box){q.classList.add('no');const u=q.querySelectorAll('u'),part=b.dataset.v.split(' … ');u.forEach((e,i)=>e.textContent=part[i]||'')}if(!q.dataset.err){q.dataset.err=1;FY.log&&FY.log(mod,s,b.dataset.v,a[0],0)}}}}
/* My Mistakes: список из журнала ответов и тест по нему; верный с первой попытки ответ убирает вопрос */
const norm=v=>String(v).replace(/'/g,'’'),mid=(q,r)=>norm(q)+'¦'+norm(r).toLowerCase();
const mistakes=()=>{const o=new Map(),h=hidden();FY.store.get('log',[]).forEach(x=>{if(!x.ok&&!x.fixed&&!h.has(mid(x.q,x.r)))o.set(mid(x.q,x.r),x)});return [...o.values()]};
/* категория задания: название конструкции без английской части, то есть без ответа */
const cat=s=>{const r=[];for(const p of s.replace(/\s*\([^()]*[A-Za-z][^()]*\)/g,'').split(/\s*:\s*|\s+—\s+/)){if(/[A-Za-z✗]/.test(p))break;r.push(p)}return r.join(': ')};
/* в тесте из перевода убираются пояснения с английскими словами; после ответа они видны */
const noKey=s=>s.replace(/\s*\((?:[^()]|\([^()]*\))*\)/g,g=>/[A-Za-z]/.test(g)?'':g);
const bank=()=>{const b=new Map(),add=(s,a,o,tr,say,listen,st)=>b.set(mid(s,a.split('|')[0]),{s,a,o,tr,say,listen,st});
 FY.data.grammar.forEach(c=>c.x.forEach(r=>add(r[0],r[1],r[2],r[3])));
 FY.data.phonetics.forEach(c=>c.x.forEach(r=>{add(r[0],r[1],r[2],r[3],r[4],r[5]);b.get(mid(r[0],r[1].split('|')[0])).en=1}));
 L.forEach(l=>l.sections.forEach(s=>s.items.forEach(it=>it.ex.forEach(x=>{const a=norm(x.a),up=/^___/.test(x.s),o=[...new Set([a.split('|')[0],...(it.alt||[]),...l.f.map(norm)].map(low))].slice(0,6).map(v=>up?v[0].toUpperCase()+v.slice(1):v);add(x.s,a,o,x.tr,0,0,[cat(it.t),it.reg].filter(Boolean).join(' · '))}))));
 return b};
/* в нижний регистр всё, кроме местоимения I (I, I’m, I’ve) */
const low=v=>/^I($|[’' ])/.test(v)?v:v.toLowerCase();
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
FY.pages.mistakes=(m,id)=>{
 const b=bank(),all=mistakes(),ok=all.filter(x=>b.has(mid(x.q,x.r)));
 if(id=='test'&&ok.length){
  const qs=shuffle(ok).slice(0,20).map((x,i)=>{const q=b.get(mid(x.q,x.r));return Object.assign({},q,{k:'r:'+i,o:shuffle(q.o),h:q.listen?'':noKey(q.tr||''),tr:noKey(q.tr||'')===q.tr?'':q.tr})});
  m.innerHTML=back('mistakes','My Mistakes')+'<h2>Review test</h2><p id="score"></p><div id="tq"></div>';renderQ($('#tq'),qs,'review');
  $('#tq').addEventListener('click',()=>{const right=[...m.querySelectorAll('.m-q.ok:not([data-err])')],keys=new Set(right.map(e=>{const q=qs[+e.dataset.k.slice(2)];return mid(q.s,q.a.split('|')[0])}));
   FY.store.set('log',FY.store.get('log',[]).map(x=>(!x.ok&&keys.has(mid(x.q,x.r))&&(x.fixed=1),x)));
   $('#score').textContent='С первой попытки: '+right.length+' / '+qs.length});return}
 m.innerHTML=back('home','Home')+'<h2>My Mistakes</h2>'
  +(ok.length?'<a class="m-btn" href="#mistakes-test">Начать тест ('+Math.min(20,ok.length)+')</a>':'<p>Ошибок для теста пока нет.</p>')
  +(all.length?'<div class="mn">'+all.slice().reverse().map(x=>'<p>'+esc(x.q)+'<br><small>'+esc(x.a)+' → <b>'+esc(x.r)+'</b></small></p>').join('')+'</div>':'')
  +'<div class="mn" id="rp"></div>';FY.reportUI($('#rp'))};
/* Basic Words: a card = forms + semantic sections. Every construction shows ONE sentence, translation first; "Другие предложения" brings the next ones */
FY.pages.basic=(m,id)=>{
 m.setAttribute('data-root','');
 if(!gm()){m.innerHTML=back('home','Home')+'<h2>Basic Words</h2><div class="sub">Выберите режим</div><div class="m-chips" id="md"></div>';if(id)$('#md').dataset.id=id;modeBar($('#md'));return}
 const l=id&&L.find(x=>x.key==id);
 if(l){let round=0,test=false,order=[];const off={},solved=new Set();
  const cur=(si,ci)=>{const n=l.sections[si].items[ci].ex.length;return(round+(off[si+':'+ci]||0))%n};
  const stars=()=>FY.store.get('stars',{}),sk=(si,ci)=>l.key+':'+si+':'+ci;
  const rowH=(si,ci)=>{const it=l.sections[si].items[ci],e=cur(si,ci),x=it.ex[e],k=l.key+':'+si+':'+ci+':'+e,ok=test?solved.has(k):!!done()[k],a=norm(x.a).split('|')[0],st=!!stars()[sk(si,ci)],p=x.s.split('___');
   const field=ok?'<span class="m-fill">'+esc(a)+'</span>':'<input class="m-in" aria-label="Ответ" autocomplete="off" autocapitalize="none" spellcheck="false" size="9">';
   return '<div class="m-row'+(ok?' ok':'')+'" data-si="'+si+'" data-ci="'+ci+'" data-e="'+e+'" data-k="'+k+'">'
    +(test?'':'<div class="m-left"><span>'+esc(it.t)+'</span>'+(it.reg?'<b class="m-reg">'+esc(it.reg)+'</b>':'')+(it.why?'<small class="m-why">'+esc(it.why)+'</small>':'')+'</div>')
    +'<div class="m-right"><p class="m-s">'+esc(p[0])+(p.length>1?field+esc(p.slice(1).join('___')):'')+'</p><p class="m-tr">'+esc(test?noKey(x.tr):x.tr)+'</p>'+(!test&&x.note?'<small class="m-note">'+esc(x.note)+'</small>':'')+'</div>'
    +'<button class="m-star'+(st?' on':'')+'" aria-pressed="'+st+'" aria-label="Добавить конструкцию в тест">'+(st?'★':'☆')+'</button></div>'};
  m.innerHTML=back('basic','All word groups')+'<div class="m-head"><h2>'+l.f.map(f=>'<span class="m-say" data-msay="'+esc(f)+'">'+esc(f)+' '+SPK+FY.ipa.small(f)+'</span>').join(', ')+'</h2><i id="cap"></i><a class="m-modelink" href="#basic">Режим: '+MODES.find(x=>x[0]===gm())[1]+' · сменить</a></div>'+(l.intro?'<div class="mn">'+l.intro+'</div>':'')
   +'<div id="rows"></div><p class="m-score" id="score" role="status"></p><div class="m-acts"><button type="button" class="m-btn pri" id="chk">Проверить</button><button type="button" class="m-btn" id="more">Новые предложения</button><button type="button" class="m-btn" id="mode"></button><button type="button" class="m-btn" id="close">Закрыть</button></div>';
  const all=l.sections.flatMap((s,si)=>s.items.map((it,ci)=>vis(it)?[si,ci]:null).filter(Boolean));
  const draw=()=>{$('#cap').textContent=l.n+(test?' · без объяснений и подсказок':' · ☆ справа — добавить конструкцию в тест');$('#mode').textContent=test?'С подсказками':'Без подсказок';$('#score').textContent='';
   $('#rows').className=test?'m-test':'';
   $('#rows').innerHTML=test?order.map(([si,ci])=>rowH(si,ci)).join(''):l.sections.map((s,si)=>{const r=s.items.map((it,ci)=>vis(it)?rowH(si,ci):'').join('');return r?'<h3 class="m-sec">'+esc(s.h)+'</h3>'+r:''}).join('')};
  const redraw=r=>{const t=document.createElement('div');t.innerHTML=rowH(+r.dataset.si,+r.dataset.ci);r.replaceWith(t.firstChild)};
  const PR={me:'i',him:'he',her:'she',us:'we',them:'they'};
  const accept=x=>{let a=norm(x.a).split('|');if(strict()){const f=a.filter(v=>!v.includes('’'));if(f.length)a=f}return a};
  const hint=(it,x,v)=>{const low=a=>a.toLowerCase(),conv=gm()==='r',other=l.sections.flatMap(c=>c.items).filter(o=>o.m===(conv?'for':'col')).flatMap(o=>o.ex.filter(e=>e.s===x.s).flatMap(e=>norm(e.a).split('|').map(low)));
   const a=low(norm(x.a).split('|')[0]);if(conv&&it.m==='col'&&PR[a])other.push(PR[a]);if(!conv&&it.m==='for')for(const k in PR)if(PR[k]===a)other.push(k);
   if(strict()&&norm(x.a).split('|').map(low).includes(v))return'разговорный вариант; здесь нужно: '+accept(x)[0];
   if(!other.includes(v))return'';return conv?'так говорят только формально':'разговорный вариант; здесь нужно: '+accept(x)[0]};
  const check=(i,sound)=>{const r=i.closest('.m-row'),v=r&&!r.dataset.busy&&norm(i.value.trim()).toLowerCase();if(!v)return;const it=l.sections[+r.dataset.si].items[+r.dataset.ci],x=it.ex[+r.dataset.e],ans=accept(x);
   if(ans.some(a=>a.toLowerCase()==v)){r.dataset.busy=1;solved.add(r.dataset.k);mark(r.dataset.k);if(!r.dataset.err&&FY.log)FY.log('basic',x.s,ans[0],ans[0],1);redraw(r);const t=x.s.replace('___',ans[0]);Array.isArray(sound)?sound.push(t):sound&&say(t)}
   else{i.classList.add('bad');const h=hint(it,x,v),box=r.querySelector('.m-right');let n=box.querySelector('.m-hint');if(h){if(!n){n=document.createElement('small');n.className='m-hint';box.appendChild(n)}n.textContent=h}else if(n)n.remove();
    if(!r.dataset.err){r.dataset.err=1;FY.log&&FY.log('basic',x.s,i.value.trim(),ans[0],0)}}};
  const top=()=>$('.m-head').scrollIntoView({block:'start'});
  $('#chk').onclick=()=>{const filled=[...m.querySelectorAll('#rows .m-in')].filter(i=>i.value.trim());
   if(!filled.length&&!m.querySelector('#rows .m-row.ok')){$('#score').textContent='Сначала впишите ответы.';return}
   const q=[];filled.forEach(i=>check(i,q));if(q.length){say(q[0]);try{q.slice(1).forEach(t=>{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=FY.store.get('rate',.9);speechSynthesis.speak(u)})}catch(e){}}
   $('#score').textContent='Верно: '+m.querySelectorAll('#rows .m-row.ok').length+' из '+m.querySelectorAll('#rows .m-row').length};
  $('#more').onclick=()=>{round++;solved.clear();draw();top()};
  /* режим теста: только отмеченные ★ (если их нет — все), вперемешку, без подсказок */
  $('#mode').onclick=()=>{test=!test;solved.clear();if(test){const S=stars(),f=all.filter(([si,ci])=>S[sk(si,ci)]);order=(f.length?f:all).slice().sort(()=>Math.random()-.5)}draw();top()};
  $('#close').onclick=()=>{location.hash='#basic'};
  $('#rows').onkeydown=e=>{if(e.key!='Enter'||!e.target.matches('.m-in'))return;const list=[...m.querySelectorAll('#rows .m-row')],n=list.indexOf(e.target.closest('.m-row'));check(e.target,1);
   const nx=[...m.querySelectorAll('#rows .m-row')].slice(n+1).map(r=>r.querySelector('.m-in')).find(Boolean);if(nx&&!e.target.classList.contains('bad'))nx.focus()};
  $('#rows').onchange=e=>{if(!test&&e.target.matches('.m-in'))check(e.target,1)};
  $('#rows').oninput=e=>{e.target.classList.remove('bad');const n=e.target.closest('.m-right').querySelector('.m-hint');n&&n.remove()};
  $('#rows').onclick=e=>{const b=e.target.closest('.m-star');if(!b)return;const r=b.closest('.m-row'),k=sk(r.dataset.si,r.dataset.ci),S=stars();S[k]?delete S[k]:S[k]=1;FY.store.set('stars',S);b.classList.toggle('on',!!S[k]);b.textContent=S[k]?'★':'☆';b.setAttribute('aria-pressed',!!S[k])};
  draw();return}
 let g='all';m.innerHTML=back('home','Home')+'<h2>Basic Words</h2><div class="sub">Essential building blocks</div><div class="m-chips m-modes" id="md"></div><div class="m-chips" id="gc"></div><div class="m-grid" id="gl"></div>';
 modeBar($('#md'));
 const draw=()=>{chips($('#gc'),[['all','All']].concat(G.map(x=>[x,GR[x]?GR[x][0]:x])),g,v=>{g=v;draw()});
  $('#gl').innerHTML=L.filter(x=>g=='all'||x.g==g).map(x=>{const c=cnt(x);return '<a class="m-card" href="#basic-'+x.key+'"><h3>'+esc(x.f.join(' · '))+'</h3><span>'+esc(x.n)+'</span><small>'+c[0]+' / '+c[1]+'</small></a>'}).join('')};draw()};
/* Фонетика-книга: равные половины; тема строка в строку с заданиями; на телефоне - одно задание и «Далее». */
FY.pages.phonetics=(m,a)=>{
 const D=FY.data.phonetics,PT=FY.PT||{},si=a!=null&&D[+a]?+a:-1,s=D[si];
 const word=w=>'<span class="m-say" data-msay="'+esc(w)+'">'+esc(w)+FY.ipa.span(w)+(PT[w]?'<small class="pb-ru">'+esc(PT[w])+'</small>':'')+'</span>';
 const theory=r=>'<p><b>'+esc(r[0])+'</b><br>'+esc(r[1])+'</p><div class="m-tk">'+r[2].split(', ').map(g=>g.split(' → ').map(word).join(' → ')).join('')+'</div>';
 const topics='<ol class="pb-toc">'+(si<0?'':'<li><a href="#phonetics">★ Тренажёры</a></li>')+D.map((t,i)=>'<li><a href="#phonetics-'+i+'"'+(i===si?' aria-current="page"':'')+'>'+(i+1)+'. '+esc(t.t)+'</a></li>').join('')+'</ol>';
 const speak=(title,text,note)=>'<div class="pb-say"><b>'+esc(title)+'</b><p class="m-say" data-msay="'+esc(text)+'">'+esc(text)+' 🔊</p>'+(note?'<small>'+esc(note)+'</small>':'')+'<button type="button" class="m-btn pb-rec" data-rec="'+esc(text)+'">🎙 Записать себя</button></div>';
 const head=back('home','Home')+'<h2>Phonetics &amp; Spelling</h2><p class="sub">Нажмите на слово, чтобы услышать</p>';
 const tasks=[];
 if(si<0)m.innerHTML=head+'<div class="m-book pbk home"><div class="pb-l"><h3>Темы</h3>'+topics+'</div><div class="pb-r"><h3>Слышим</h3><div class="pb-guess"><h4>Угадайте слово на слух</h4><p><button type="button" class="m-btn" data-g="say">🔊 Слушать</button> <button type="button" class="m-btn" data-g="next">Другие слова</button></p><div class="m-opts"></div><small aria-live="polite"></small></div><h3>Говорим</h3><h4>Скороговорки</h4><div class="pb-tw">'+(FY.TW||[]).map((t,i)=>speak(t[0],t[1],t[2]).replace('pb-say',i?'pb-say':'pb-say on')).join('')+'<button type="button" class="m-btn pb-twn">Следующая скороговорка →</button></div></div></div>';
 else{
  const rows=s.r.map((r,j)=>{const all=s.x.map((x,i)=>({x,i})).filter(o=>o.x[7]===j&&(!o.x[6]||o.x[6]===FY.ipa.acc()));
   const pairs=all.filter(o=>o.x[8]),hear=all.filter(o=>o.x[5]&&!o.x[8]),rest=all.filter(o=>!o.x[5]);let groups=[['Послушайте и выберите',hear],['Выполните',rest]];
   if(hear.length<2||rest.length<2)groups=[[hear.length>rest.length?'Послушайте и выберите':'Выполните',hear.concat(rest)]];
   let h='';if(pairs.length)groups.push(['Различите звуки',pairs]);groups.forEach(([title,g])=>{for(let k=0,n=g.length?1:0,size=g.length;k<n;k++){const id=tasks.length;tasks.push({j,qs:g.slice(k*size,(k+1)*size)});h+='<div class="pb-task" data-n="'+id+'"><h4>'+title+'</h4><div></div></div>'}});
   if(j===s.r.length-1&&s.T){const id=tasks.length;tasks.push({j,qs:[]});h+='<div class="pb-task" data-n="'+id+'"><h4>Говорите</h4>'+s.T.map(t=>speak(t[0],t[1],t[2])).join('')+'</div>'}
   return'<div class="pb-l" data-j="'+j+'">'+theory(r)+'</div><div class="pb-r" data-j="'+j+'">'+h+'</div>'}).join('');
  m.innerHTML=head+'<div class="m-book pbk"><div class="pb-l pb-h"><h3>'+esc(s.t)+'</h3></div><div class="pb-r pb-h"><h3>Упражнения</h3></div>'+rows+(s.src?'<div class="pb-l pb-src"><p class="m-pn">'+esc(s.src)+'</p></div><div class="pb-r pb-src"></div>':'')+'</div><nav class="mn pb-nav" aria-label="Темы"><h3>Темы</h3>'+topics+'</nav>';
  tasks.forEach((t,n)=>{if(!t.qs.length)return;const host=m.querySelector('.pb-task[data-n="'+n+'"]>div'),items=shuffle(t.qs.map(({x,i})=>({k:'p'+si+':'+i,s:x[0],a:x[1],o:shuffle([...x[2]]),tr:x[3],say:x[4],listen:x[5]})));let c=0;
   host.innerHTML='<div class="pb-one"></div>';
   const box=host.firstChild,nx=document.createElement('span');nx.className='pb-nx';
   nx.innerHTML='<span></span><button type="button" title="Другое упражнение" aria-label="Другое упражнение">Ещё →</button>';
   const draw=()=>{renderQ(box,[items[c]],'phonetics');if(items.length>1){nx.firstChild.textContent=(c+1)+' / '+items.length;box.querySelector('.m-opts').append(nx)}};
   nx.lastChild.onclick=()=>{c=(c+1)%items.length;draw()};draw()});
 }
 const book=m.querySelector('.pbk');
 book.addEventListener('click',e=>{const r=e.target.closest('[data-rec]');if(r&&FY.setT)FY.setT(r.dataset.rec);const n=e.target.closest('.pb-twn');if(n){const all=[...book.querySelectorAll('.pb-tw .pb-say')],i=all.findIndex(x=>x.classList.contains('on'));all[i].classList.remove('on');all[(i+1)%all.length].classList.add('on')}});
 if(si<0){
  const pools=D.flatMap(t=>t.r.filter(r=>r[0]!=='Омофоны').map(r=>r[2].split(', ').filter(w=>/^[a-z’' ]+$/i.test(w)))).filter(p=>p.length>2),g=book.querySelector('.pb-guess'),out=g.querySelector('small');let w;
  const next=()=>{const p=pools[Math.random()*pools.length|0],o=[...p].sort(()=>Math.random()-.5).slice(0,3);w=o[Math.random()*o.length|0];g.querySelector('.m-opts').innerHTML=o.map(x=>'<button type="button" data-g="pick">'+esc(x)+'</button>').join('');out.textContent=''};
  g.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='next')next();else if(b.dataset.g==='say')say(w);else out.textContent=b.textContent===w?'Верно! '+w+(PT[w]?' — '+PT[w]:''):'Ещё раз послушайте.'};next();return}};

/* Фразовые глаголы: страница под Grammar Book (данные: data/phrasal.js, наборы бывшего раздела Words) */
FY.pages.phrasal=(m,id)=>{
 const D=FY.data.phrasal||[],n=id!=null&&D[+id]?+id:-1,head=back('grammar-'+FY.data.grammar.findIndex(c=>Object.values(c).includes('Phrasal verbs')),'Grammar Book')+'<h2>Фразовые глаголы</h2>';
 if(n<0){m.innerHTML=head+'<div class="sub">'+D.reduce((a,s)=>a+s.x.length,0)+' глаголов · '+D.length+' наборов · по главной частице</div><div class="m-grid">'+D.map((s,i)=>'<a class="m-card" href="#phrasal-'+i+'"><h3>'+esc(s.t)+'</h3><span>'+s.x.length+'</span></a>').join('')+'</div>';return}
 const s=D[n],nav='<div class="m-flip"><a class="m-btn'+(n?'':' off')+'" href="#phrasal-'+(n-1)+'">'+ic('left')+' Prev</a><a class="m-btn" href="#phrasal">Все наборы</a><a class="m-btn'+(n<D.length-1?'':' off')+'" href="#phrasal-'+(n+1)+'">Next '+ic('right')+'</a></div>';
 m.innerHTML=head+'<div class="sub">'+esc(s.t)+'</div><div class="mn">'+s.x.map(r=>'<div class="ph"><p class="m-say" data-msay="'+esc(r[0])+'"><b>'+esc(r[0])+'</b> '+SPK+' <small>'+esc(r[2])+'</small><br>'+esc(r[1])+'</p><p class="m-say" data-msay="'+esc(r[3])+'">'+esc(r[3])+'<br><i>'+esc(r[4])+'</i></p>'+(r[5]?'<small>'+esc(r[5])+'</small>':'')+'</div>').join('')+'</div><h3 style="margin-top:22px">Тест</h3><div id="phq"></div><p><button type="button" class="m-btn" id="phn">Другие вопросы</button></p>'+nav;
 const run=()=>{const idx=shuffle(s.x.map((_,i)=>i)).slice(0,10);
  renderQ($('#phq',m),idx.map(i=>{const r=s.x[i],o=shuffle([r[0],...shuffle(s.x.filter((_,j)=>j!==i).map(x=>x[0])).slice(0,3)]);return{k:'ph:'+n+':'+i,s:r[1]+': ___',a:r[0],o,tr:r[3],say:r[0]}}),'phrasal')};
 $('#phn',m).onclick=run;run()};
/* Grammar Book: handwritten textbook; each chapter links to related Basic Words cards */
const REL=[['29-do-does','30-have-has','28-am-is-are','47-usually-always-often'],['31-was-were-did','24-when-then'],['30-have-has','33-have-has-had','26-yet-still-already','27-just-only','16c'],['10-a-an-the','11-some-any'],['35-can-must-should','36-will-would-shall','37-may-might-could','38-could-should-would'],['19-if-when-although-unless','36-will-would-shall']];
/* упражнения блоками: в каждом переключатель форм, по три предложения (1 л., 3 л., 2 л.) */
function practice(c,n,b,forms){const F=['+','?','−'],z=$('#qz');
 z.innerHTML='<h3 class="m-qh">'+esc(c.blocks[b])+'</h3><div class="m-chips"></div><div></div>';
 const [,bar,el]=z.children,turn=(c.free||[0]).includes(b)?null:pool(c,n,b,el);
 const NM=['Утверждения','Вопросительные','Отрицательные'];const show=f=>{chips(bar,forms.map(k=>[k,F[k]]),f,v=>show(+v));bar.querySelectorAll('button').forEach(x=>{const t=NM[F.indexOf(x.textContent)];x.title=t;x.setAttribute('aria-label',t)});if(turn)return turn(f);
  paged(el,c.x.map((r,i)=>[r,i]).filter(([r])=>r[4]==b&&r[5]==f).map(([r,i])=>({k:'t'+n+':'+i,s:r[0],a:r[1],o:r[2],tr:r[3],st:r[6]?(b?'':'+ ')+r[6]:'',box:1})),'grammar')};show(forms[0])}
/* по 5 предложений; «Другие предложения» показывает следующие */
function paged(el,qs,mod,size){size=size||5;let p=0;const pages=Math.ceil(qs.length/size);
 const draw=()=>{el.innerHTML='<div></div>'+(pages>1?'<p class="m-oth"><button type="button" class="m-btn">Другие предложения '+ic('right')+'</button> <small>'+(p+1)+' / '+pages+'</small></p>':'');
  renderQ(el.firstChild,qs.slice(p*size,p*size+size),mod)};
 el.onclick=e=>{if(e.target.closest('.m-oth button')){p=(p+1)%pages;draw()}};draw()}
/* общие задания главы: строки, не привязанные к правилу (в главах с блоками — блок «по всей теме», b=-1) */
function general(c,n){const blk=!!c.blocks,ref=new Set();if(!blk)Object.values(c.r||{}).forEach(l=>Array.isArray(l)&&l.forEach(i=>ref.add(i)));
 return c.x.map((r,i)=>[r,i]).filter(([r,i])=>blk?r[4]==-1:!ref.has(i)).map(([r,i])=>({k:'t'+n+':'+i,s:r[0],a:r[1],o:r[2],tr:r[3],box:1}))}
function rules(c,n){const z=$('#qz'),ps=document.querySelectorAll('.m-book .m-pg:first-child>p'),gq=general(c,n);
 z.innerHTML='<p>'+(Object.keys(c.r||{}).length||gq.length?'Нажмите «Упражнение» у нужного правила'+(gq.length?' или «Ещё упражнения по всей теме».':'.'):'Заданий пока нет. Добавьте их: «✎ Редактировать» → «Задания».')+'</p>';
 const show=btn=>{document.querySelectorAll('.m-do').forEach(x=>x.classList.toggle('on',x==btn));z.hidden=false;z.scrollIntoView({behavior:'smooth',block:'nearest'})};
 if(gq.length){const sub=$('.m-book .m-pg>i'),g=document.createElement('button');g.type='button';g.className='m-do';g.textContent='Ещё упражнения по всей теме';sub.after(g);
  g.onclick=()=>{show(g);z.innerHTML='<h3 class="m-qh">Упражнения по всей теме</h3><div></div>';paged(z.lastChild,gq,'grammar')}}
 Object.entries(c.r||{}).forEach(([p,r])=>{if(!ps[p])return;const btn=document.createElement('button');btn.type='button';btn.className='m-do';btn.textContent='Упражнение';ps[p].after(btn);
  btn.onclick=()=>{show(btn);
   if(r.b!==undefined)practice(c,n,r.b,r.f||[0,1,2]);
   else{z.innerHTML='<div></div>';paged(z.firstChild,r.map(i=>{const x=c.x[i];return{k:'t'+n+':'+i,s:x[0],a:x[1],o:x[2],tr:x[3]}}),'grammar')}}})}
/* to be: одна карточка на блок и общий набор форм, который расходуется на + ? − */
function pool(c,n,b,el){const items=c.x.map((r,i)=>({r,i})).filter(o=>o.r[4]==b),all=items[0].r[2],fill={},err={},spent=new Set();let f=0,sel=null,wrong=null;
 const draw=()=>{const cur=items.filter(o=>o.r[5]==f),target=cur.find(o=>o.i==sel&&!(o.i in fill))||cur.find(o=>!(o.i in fill));sel=target?target.i:null;
  el.innerHTML='<div class="m-q m-pool">'+cur.map(({r,i})=>{const p=r[0].split('___'),ok=i in fill,bad=wrong&&wrong.i==i;
    return '<div class="m-line">'+(r[6]?'<small>+ '+esc(r[6])+'</small>':'')+'<p>'+esc(p[0])+'<button class="m-slot'+(ok?' ok':bad?' no':i==sel?' on':'')+'" data-i="'+i+'">'+esc(ok?fill[i]:bad?wrong.v:'\u00a0')+'</button>'+esc(p[1])+'</p><i>'+esc(r[3])+'</i></div>'}).join('')
   +'<div class="m-opts">'+all.map((x,k)=>'<button data-o="'+k+'"'+(spent.has(k)?' disabled':'')+'>'+esc(x)+'</button>').join('')+'</div><button class="m-again">Сначала</button></div>'};
 el.onclick=e=>{const t=e.target.closest('button');if(!t)return;
  if(t.matches('.m-again')){for(const k in fill)delete fill[k];spent.clear();wrong=sel=null}
  else if(t.dataset.i){sel=+t.dataset.i;wrong=null}
  else if(t.dataset.o&&sel!==null){const v=all[+t.dataset.o],r=c.x[sel],a=r[1].split('|');
   if(a.includes(v)){fill[sel]=v;spent.add(+t.dataset.o);mark('t'+n+':'+sel);if(!err[sel]&&FY.log)FY.log('grammar',r[0],v,a[0],1);say(r[0].replace('___',v));wrong=sel=null}
   else{if(!err[sel]&&FY.log)FY.log('grammar',r[0],v,a[0],0);err[sel]=1;wrong={i:sel,v}}}
  draw()};
 draw();return v=>{f=v;sel=wrong=null;draw()}}
FY.pages.grammar=(m,id)=>{
 const T=FY.data.grammar,n=Math.max(0,Math.min(T.length-1,parseInt(id,10)||0)),c=T[n];
 const rel=(REL[n]||[]).map(k=>L.find(x=>x.key==k)).filter(Boolean);
 m.innerHTML=back('home','Home')+'<h2>Grammar Book</h2><div class="sub">Grammar in action</div><div class="m-chips" id="ch"></div>'
  +'<div class="m-book"><div class="m-pg"><h3>'+esc(c.t)+'</h3><i>'+esc(c.h)+'</i>'+c.p+'<div class="m-pn">— '+(n*2+1)+' —</div></div><div class="m-pg m-pr"><h3>Practice</h3><div id="qz"></div><div class="m-pn">— '+(n*2+2)+' —</div></div></div>'
  +'<div class="m-flip"><a class="m-btn'+(n?'':' off')+'" href="#grammar-'+(n-1)+'">'+ic('left')+' Prev</a><span class="m-pages">'+T.map((x,k)=>'<a class="'+(k==n?'on':'')+'" href="#grammar-'+k+'">'+(k+1)+'</a>').join('')+'</span><a class="m-btn'+(n<T.length-1?'':' off')+'" href="#grammar-'+(n+1)+'">Next '+ic('right')+'</a></div>'
  +(rel.length?'<h3 style="margin-top:22px">Word cards for this topic</h3><div class="m-grid">'+rel.map(x=>'<a class="m-card" href="#basic-'+x.key+'"><h3>'+esc(x.f.join(' · '))+'</h3><span>'+esc(x.n)+'</span></a>').join('')+'</div>':'')
  +(Object.values(T[n]).includes('Phrasal verbs')?'<h3 style="margin-top:22px">Фразовые глаголы</h3><div class="m-grid"><a class="m-card" href="#phrasal"><h3>Phrasal verbs</h3><span>Фразовые глаголы · '+(FY.data.phrasal||[]).reduce((a,s)=>a+s.x.length,0)+'</span></a></div>':'');
 chips($('#ch'),T.map((x,k)=>[k,esc(x.t)]),n,v=>{location.hash='#grammar-'+v});
 rules(c,n)};
})();
