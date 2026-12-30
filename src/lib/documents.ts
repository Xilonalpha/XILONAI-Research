export interface ResearchDocument {id:string; name:string; category:string; note:string; date:string; file:File}
const DB='xilonai-research-private-v1';
function openDb():Promise<IDBDatabase>{
 return new Promise((resolve,reject)=>{const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>{req.result.createObjectStore('documents',{keyPath:'id'})};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error('Baza locală este blocată.'))})
}
async function transact<T>(mode:IDBTransactionMode,run:(store:IDBObjectStore)=>IDBRequest<T>):Promise<T>{
 const db=await openDb();
 try{return await new Promise((resolve,reject)=>{const tx=db.transaction('documents',mode);const req=run(tx.objectStore('documents'));tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}finally{db.close()}
}
export const listDocuments=()=>transact<ResearchDocument[]>('readonly',s=>s.getAll());
export const saveDocument=(doc:ResearchDocument)=>transact('readwrite',s=>s.put(doc));
export const removeDocument=(id:string)=>transact('readwrite',s=>s.delete(id));
