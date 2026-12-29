/* shell: theme, router, home. "My Own" mounts the ported international-words block */
(function(){
const $=s=>document.querySelector(s);
/* theme: always resolves to data-theme=light|dark (the ported block relies on it) */
const mq=matchMedia('(prefers-color-scheme:dark)'),pref=()=>FY.store.get('theme','auto');
const applyTheme=()=>{const p=pref();document.documentElement.dataset.theme=p=='auto'?(mq.matches?'dark':'light'):p;$('#th').textContent={auto:'Auto',light:'Light',dark:'Dark'}[p]};
$('#th').onclick=()=>{const o=['auto','light','dark'];FY.store.set('theme',o[(o.indexOf(pref())+1)%3]);applyTheme()};
mq.addEventListener&&mq.addEventListener('change',applyTheme);applyTheme();

addEventListener('online',()=>$('#net').hidden=true);addEventListener('offline',()=>$('#net').hidden=false);$('#net').hidden=navigator.onLine;
const I={8:'<path d="M6 10h26v18H18l-8 7v-7H6z"/><path class="g" d="M36 18h6v18h-4v6l-8-6H20v-4"/>',1:'<rect x="12" y="14" width="24" height="28" rx="8"/><path class="g" d="M18 28h12v8H18zM18 14v-4h12v4"/>',2:'<rect x="6" y="18" width="18" height="18"/><rect class="g" x="24" y="12" width="18" height="18"/><path d="M11 32l4-10 4 10M29 26h8"/>',3:'<path d="M10 30V24a14 14 0 0128 0v6"/><rect class="g" x="8" y="28" width="7" height="12" rx="2"/><rect class="g" x="33" y="28" width="7" height="12" rx="2"/>',4:'<path d="M10 16h10a4 4 0 118 0h10v10a4 4 0 100 8v8H10z"/><path class="g" d="M16 22h6"/>',5:'<path d="M40 6C24 8 14 20 12 38c14-2 26-12 28-32z"/><path class="g" d="M8 44l16-18"/>',6:'<path d="M24 6v38"/><path class="g" d="M24 12h14l4 4-4 4H24M24 26H10l-4 4 4 4h14"/>',7:'<rect x="18" y="6" width="12" height="22" rx="6"/><path d="M12 24a12 12 0 0024 0M24 36v8"/><path class="g" d="M16 44h16"/>'};
const M=[['own','My Own','Your international words',1,1],['basic','Basic Words','Essential building blocks',2,1],['phonetics','Phonetics & Spelling','Sounds, rules, tricky words',3,1],['grammar','Grammar Book','Grammar in action',4,1],['words','Words','Nouns, adjectives, verbs and more',5,1],['dialogues','Phrases & Dialogues','Real language for real life',8,1],['monologues','Monologues','Speak confidently',7,1],['builder','Constructor','Build your own dialogue',6,1]];
let vocab=null;
const T=[['home','Home'],['mistakes','My Mistakes']];
function route(){
 const h=(location.hash.slice(1)||'home'),m=$('#m');m.innerHTML='';document.body.style.overflow='';
 if(h=='own'||h=='words'){window.VOCAB_MODE=h=='own'?'own':'words';if(!vocab){vocab=document.createElement('div');vocab.innerHTML=VOCAB_HTML;m.appendChild(vocab);vocabInit()}else{m.appendChild(vocab);vocabApplyMode()}
  m.insertAdjacentHTML('afterbegin','<a class="back" href="#home">'+ic('left')+' Home</a><h2 style="margin:6px 0 14px">'+(h=='own'?'My Own':'Words')+'</h2>')}
 else if(FY.pages&&FY.pages[h.split('-')[0]]){const q=h.split('-');FY.pages[q[0]](m,q.slice(1).join('-')||null)}
 else if(h!='home'){m.innerHTML='<a class="back" href="#home">'+ic('left')+' Home</a><h2>'+(M.find(x=>x[0]==h)||[0,h])[1]+'</h2><div class="mn"><p class="serif">Coming in the next step.</p></div>'}
 else m.innerHTML='<div class="grid">'+M.map(x=>'<a class="card'+(x[4]?'':' off')+'" href="#'+x[0]+'"><svg viewBox="0 0 48 48">'+I[x[3]]+'</svg><h3>'+x[1]+'</h3><span>'+x[2]+'</span><b class="ar">'+ic('right')+'</b></a>').join('')+'</div>';
 const sn=$('#sn'),sc=h.split('-')[0]=='phrasal'?'grammar':h.split('-')[0];sn.hidden=h=='home';
 sn.innerHTML=M.map(x=>'<a href="#'+x[0]+'" title="'+x[1]+'" aria-label="'+x[1]+'"'+(x[0]==sc?' aria-current="page"':'')+'><svg viewBox="0 0 48 48">'+I[x[3]]+'</svg></a>').join('');
 $('#nv').innerHTML=T.map(t=>'<a href="#'+t[0]+'" class="'+(t[0]==h?'on':'')+'">'+t[1]+'</a>').join('');scrollTo(0,0)}
addEventListener('hashchange',route);route();
})();
