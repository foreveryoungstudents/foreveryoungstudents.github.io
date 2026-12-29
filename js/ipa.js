/* IPA: только британская транскрипция (Oxford).
   Данные: FY.data.ipa[word] = {uk, us?, ok?, ok_uk?}; хранятся ТОЛЬКО исходные формы.
   Регулярные формы (мн. число, -s, -ed, -ing, -er) выводятся из исходной по тем же правилам, что и в tools/ipa_tools.py.
   Несколько вариантов одной формы записаны через запятую: «ˈɔːfn, ˈɔːftən». ok=1 — US сверена с OALD; иначе курсив. */
(function(){
const S=FY.store,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const D=()=>(FY.data&&FY.data.ipa)||{};
const acc=()=>'uk'; /* транскрипция только британская; озвучка — любой голос на выбор */
/* --- регулярные формы --- */
const NUC=/aɪ|aʊ|eɪ|əʊ|oʊ|ɔɪ|ɪə|eə|ʊə|[iɪeɛæɑɒɔʊuʌəɜ]ː?/g,syl=p=>(p.replace(/[ˈˌ]/g,'').match(NUC)||[]).length;
const baseCands=w=>{const o=[];
 if(w.endsWith('ies'))o.push([w.slice(0,-3)+'y','s']);
 if(w.endsWith('es'))o.push([w.slice(0,-2),'s']);
 if(w.endsWith('s')&&!w.endsWith('ss'))o.push([w.slice(0,-1),'s']);
 if(w.endsWith('ied'))o.push([w.slice(0,-3)+'y','d']);
 if(w.endsWith('ed')){o.push([w.slice(0,-2),'d'],[w.slice(0,-1),'d']);if(w.length>4&&w[w.length-3]===w[w.length-4])o.push([w.slice(0,-3),'d'])}
 if(w.endsWith('ying'))o.push([w.slice(0,-4)+'ie','ing']);
 if(w.endsWith('ing')){o.push([w.slice(0,-3),'ing'],[w.slice(0,-3)+'e','ing']);if(w.length>5&&w[w.length-4]===w[w.length-5])o.push([w.slice(0,-4),'ing'])}
 if(w.endsWith('er')){o.push([w.slice(0,-2),'er'],[w.slice(0,-1),'er']);if(w.length>4&&w[w.length-3]===w[w.length-4])o.push([w.slice(0,-3),'er'])}
 return o};
const derive=(p,k,a)=>{p=p.split(', ')[0];const last=p.replace(/ː+$/,'').slice(-1);let end;
 if(k==='s')end='szʃʒ'.includes(last)?'ɪz':'ptkfθ'.includes(last)?'s':'z';
 else if(k==='d')end='td'.includes(last)?'ɪd':'ptkfθsʃ'.includes(last)?'t':'d';
 else if(k==='ing')end='ɪŋ';else end=a==='uk'?'ə':'ər';
 return(/^[ɪə]/.test(end)&&!p.includes('ˈ')&&syl(p)===1?'ˈ':'')+p+end};
const NO_BASE=new Set(['a','i','he','she','we','me','us','to','the','my']);
const find=w=>{const e=D()[w];if(e)return e;
 for(const[b,k]of baseCands(w)){const B=D()[b];if(B&&B.uk&&!NO_BASE.has(b))return{uk:derive(B.uk,k,'uk'),us:B.us?derive(B.us,k,'us'):null,ok:B.ok?1:0}}
 return null};
/* что показать для слова: {t: текст без //, unv: не сверено, fb: нет US — показана UK} */
const get=w=>{const e=find(w);if(!e)return null;
 if(acc()==='us'){if(e.us)return{t:e.us,unv:!e.ok,fb:0};return{t:e.uk,unv:1,fb:1}}
 return{t:e.uk,unv:0,fb:0}};
const tip=g=>g.fb?'US-формы нет: показана британская':'US-форма не сверена с OALD';
const slashes=x=>'/'+esc(x)+'/';
const inner=g=>{const[main,...alt]=g.t.split(', ');
 return slashes(main)+(alt.length?' <span class="ipa-more" role="button" tabindex="0" style="cursor:pointer;opacity:.7" data-alt="'+alt.map(slashes).join(', ')+'" data-n="+'+alt.length+'">+'+alt.length+'</span>':'')+(g.fb?' <sup>UK</sup>':'')};
const html=(w,tag,cls)=>{const g=get(w);if(!g)return'';
 return'<'+tag+' data-ipaw="'+esc(w)+'" data-ipab="'+(cls||'')+'" class="'+((cls||'')+(g.unv?' unv':'')).trim()+'"'+(g.unv?' title="'+tip(g)+'"':'')+'>'+inner(g)+'</'+tag+'>'};
const refresh=(root)=>{(root||document).querySelectorAll('[data-ipaw]').forEach(el=>{const g=get(el.dataset.ipaw);if(!g)return;
 el.className=((el.dataset.ipab||'')+(g.unv?' unv':'')).trim();el.title=g.unv?tip(g):'';el.innerHTML=inner(g)})};
FY.ipa={acc,get,has:w=>!!find(w),span:w=>html(w,'span','m-ipa'),small:w=>{const h=html(w,'small','');return h?' '+h:''},refresh,
 set:a=>{S.set('voice',a==='us'?'en-US':'en-GB');dispatchEvent(new Event('fy-accent'))}};
addEventListener('fy-accent',()=>refresh());
const toggle=e=>{const m=e.target.closest&&e.target.closest('.ipa-more');if(!m||(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' '))return;
 e.preventDefault();e.stopPropagation();m.textContent=m.textContent===m.dataset.n?m.dataset.alt:m.dataset.n};
addEventListener('click',toggle,true);addEventListener('keydown',toggle,true);
})();
