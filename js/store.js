/* progress: localStorage (small) · user imports: IndexedDB (large) · both work offline */
window.FY=window.FY||{};
FY.store={
 get(k,d){try{return JSON.parse(localStorage.getItem('fy:'+k))??d}catch(e){return d}},
 set(k,v){try{localStorage.setItem('fy:'+k,JSON.stringify(v))}catch(e){}},
 _db(){return this._p||(this._p=new Promise((res,rej)=>{const r=indexedDB.open('fy',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
 async idbGet(k){try{const db=await this._db();return await new Promise(r=>{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r()})}catch(e){}},
 async idbSet(k,v){try{const db=await this._db();return await new Promise(r=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>r(1);t.onerror=()=>r(0)})}catch(e){return 0}}
};
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
