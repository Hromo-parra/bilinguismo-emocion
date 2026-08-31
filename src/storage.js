const DB_NAME = 'bilingual_emotion_pilot_db';
const DB_VERSION = 1;
function result(request) { return new Promise((resolve, reject) => { request.onsuccess=()=>resolve(request.result); request.onerror=()=>reject(request.error); }); }
function openDb() { return new Promise((resolve,reject)=>{ const request=indexedDB.open(DB_NAME,DB_VERSION); request.onupgradeneeded=()=>{ const db=request.result; for (const name of ['sessions','trials','assessments','events']) { const store=db.createObjectStore(name,{keyPath:'row_id'}); store.createIndex('session_id','session_id'); } }; request.onsuccess=()=>resolve(request.result); request.onerror=()=>reject(request.error); }); }
async function store(name, mode='readonly') { const db=await openDb(); return db.transaction(name,mode).objectStore(name); }
export async function put(name,row) { return result((await store(name,'readwrite')).put(row)); }
export async function all(name) { return result((await store(name)).getAll()); }
export async function clearAll() { const db=await openDb(); const tx=db.transaction(['sessions','trials','assessments','events'],'readwrite'); for (const name of ['sessions','trials','assessments','events']) tx.objectStore(name).clear(); return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);}); }
