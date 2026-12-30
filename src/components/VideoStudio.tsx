import {useEffect,useRef,useState} from 'react';
import {computeBinaryChain} from '../lib/additionChains';
import {IMAGES} from '../data/research';

const plates = {none:'',graph:IMAGES.graphDualityPlate,chain:IMAGES.additionChainPlate,desk:IMAGES.autodidactDeskPlate};
type Plate=keyof typeof plates;
export function VideoStudio(){
 const canvas=useRef<HTMLCanvasElement>(null);
 const image=useRef<HTMLImageElement|null>(null);
 const job=useRef<(()=>void)|null>(null);
 const [mode,setMode]=useState<'graph'|'chain'|'plate'>('graph');
 const [plate,setPlate]=useState<Plate>('none');
 const [portrait,setPortrait]=useState(false);
 const [duration,setDuration]=useState(8);
 const [target,setTarget]=useState(23),[size,setSize]=useState(4);
 const [busy,setBusy]=useState(false),[ready,setReady]=useState(true),[error,setError]=useState('');
 const [clip,setClip]=useState<{url:string;extension:string}|null>(null);
 useEffect(()=>()=>{job.current?.()},[]);
 useEffect(()=>()=>{if(clip)URL.revokeObjectURL(clip.url)},[clip]);
 function draw(t:number){
  const c=canvas.current,g=c?.getContext('2d');if(!c||!g)return;
  const w=c.width,h=c.height;
  g.fillStyle='#141413';g.fillRect(0,0,w,h);
  const p=image.current;
  if(p){
   const zoom=Math.max(w/p.naturalWidth,h/p.naturalHeight)*(1+0.12*t);
   const iw=p.naturalWidth*zoom,ih=p.naturalHeight*zoom;
   g.drawImage(p,(w-iw)/2,(h-ih)/2,iw,ih);
   g.fillStyle=mode==='plate'?'rgba(15,15,15,.20)':'rgba(15,15,15,.84)';g.fillRect(0,0,w,h);
  }
  g.fillStyle='#f6f3ed';g.font='bold 34px Georgia';g.fillText('XILONAI Research',28,50,w-56);
  g.font='24px sans-serif';g.fillText(mode==='graph'? 'Graf bipartit K('+size+','+size+')':mode==='chain'?'Lanț binar pentru '+target:'Atelier de cercetare',28,90,w-56);
  g.strokeStyle='#9cb8f8';g.lineWidth=2;
  if(mode==='graph'){
   const points=(x:number)=>Array.from({length:size},(_,i)=>[x,140+i*(h-240)/(size-1)]);
   const a=points(w*.23),b=points(w*.77);let k=0;
   for(const p of a)for(const q of b){if(k++>=Math.ceil(t*size*size))continue;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
   for(const p of [...a,...b]){g.beginPath();g.arc(p[0],p[1],9,0,Math.PI*2);g.fill()}
  } else if(mode==='chain'){
   const vals=computeBinaryChain(target).values,cols=portrait?4:6;
   const count=Math.max(1,Math.ceil(t*vals.length));g.font='bold 28px monospace';
   vals.slice(0,count).forEach((v,i)=>{const x=28+(i%cols)*(w-56)/cols,y=160+Math.floor(i/cols)*86;g.fillText(String(v),x,y);if(i+1<count&&i%cols!==cols-1)g.fillText('→',x+(w-56)/cols-40,y)});
  }
  g.fillStyle='#f6f3ed';g.font='18px sans-serif';g.fillText('Animație locală • fără API',28,h-30,w-56);
 }
 useEffect(()=>{
  let active=true;image.current=null;const src=plates[plate];setError('');
  if(!src){setReady(true);draw(1);return}
  setReady(false);const img=new Image();img.onload=()=>{if(active){image.current=img;setReady(true);draw(1)}};
  img.onerror=()=>{if(active){setReady(false);setError('Imaginea nu a putut fi încărcată.')}};img.src=src;
  return()=>{active=false};
 },[plate]);
 useEffect(()=>{if(!busy)draw(1)},[mode,portrait,target,size,busy,ready]);
 function record(){
  setError('');setClip(null);const c=canvas.current;
  if(!c||!c.captureStream||typeof MediaRecorder==='undefined'){setError('Browserul nu suportă exportul video.');return}
  let stream:MediaStream|undefined,recorder:MediaRecorder|undefined,frame=0,cancelled=false;
  try{
   stream=c.captureStream(30);
   const mime=['video/webm;codecs=vp8','video/webm','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));
   recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
   const chunks:Blob[]=[];
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
   recorder.onstop=()=>{cancelAnimationFrame(frame);stream?.getTracks().forEach(t=>t.stop());if(!cancelled){const type=recorder!.mimeType||chunks[0]?.type||'video/webm';const blob=new Blob(chunks,{type});if(blob.size)setClip({url:URL.createObjectURL(blob),extension:type.includes('mp4')?'mp4':'webm'});else setError('Exportul nu a produs date.');}setBusy(false);job.current=null};
   const cancel=()=>{cancelled=true;cancelAnimationFrame(frame);if(recorder?.state==='recording')recorder.stop();stream?.getTracks().forEach(t=>t.stop())};
   job.current=cancel;
   recorder.onerror=()=>{cancel();setError('Înregistrarea a eșuat.');setBusy(false)};
   draw(0);recorder.start();setBusy(true);const start=performance.now();
   const tick=(now:number)=>{const t=Math.min(1,(now-start)/(duration*1000));draw(t);if(t<1)frame=requestAnimationFrame(tick);else if(recorder?.state==='recording')recorder.stop()};
   frame=requestAnimationFrame(tick);
  }catch{stream?.getTracks().forEach(t=>t.stop());setBusy(false);setError('Înregistrarea nu a putut porni.')}
 }
 const selectClass='bg-[#312f2b] p-3 rounded-sm';
 return <section id="studio-video" className="bg-[#141413] text-[#f6f3ed] px-6 py-16"><div className="max-w-6xl mx-auto space-y-6"><h2 className="font-serif text-4xl">Studio video local</h2><p>Animații matematice sau mișcare de cameră pe imagini. Fără AI generativă, cont sau API.</p>
 <div className="grid gap-6 lg:grid-cols-[1fr_2fr]"><div className="flex flex-col gap-3">
 <label>Scenă <select className={selectClass+' w-full'} disabled={busy} value={mode} onChange={e=>{const m=e.target.value as typeof mode;setMode(m);if(m==='plate'&&plate==='none')setPlate('desk')}}><option value="graph">Graf bipartit</option><option value="chain">Lanț de adunare</option><option value="plate">Fotografie animată</option></select></label>
 <label>Imagine <select className={selectClass+' w-full'} disabled={busy} value={plate} onChange={e=>setPlate(e.target.value as Plate)}>{mode!=='plate'&&<option value="none">Fără imagine</option>}<option value="graph">Grafuri</option><option value="chain">Lanțuri</option><option value="desk">Atelier</option></select></label>
 {mode!=='plate'&&<label>{mode==='graph'?'Noduri pe partiție':'Țintă'} <input className={selectClass+' w-full'} type="number" disabled={busy} min={2} max={mode==='graph'?8:255} value={mode==='graph'?size:target} onChange={e=>{const n=Math.max(2,Math.min(mode==='graph'?8:255,Math.trunc(Number(e.target.value))||2));mode==='graph'?setSize(n):setTarget(n)}}/></label>}
 <label>Format <select className={selectClass+' w-full'} disabled={busy} value={portrait?'9:16':'16:9'} onChange={e=>setPortrait(e.target.value==='9:16')}><option>16:9</option><option>9:16</option></select></label>
 <label>Durată <select className={selectClass+' w-full'} disabled={busy} value={duration} onChange={e=>setDuration(Number(e.target.value))}>{[6,8,15].map(n=><option key={n} value={n}>{n} secunde</option>)}</select></label>
 <button disabled={busy||!ready} onClick={record} className="bg-[#1e3a8a] px-5 py-3 disabled:opacity-50">{busy?'Înregistrare…':'Generează video'}</button>
 {busy&&<button onClick={()=>{job.current?.()}} className="border p-2">Anulează</button>}
 {error&&<p role="alert">{error}</p>}</div><div><canvas ref={canvas} width={portrait?540:960} height={portrait?960:540} className="w-full max-h-[600px] object-contain border border-[#312f2b]"/>{clip&&<><video controls src={clip.url} className="w-full max-h-[420px] mt-4"/><a className="underline inline-block mt-3" href={clip.url} download={'xilonai-animation.'+clip.extension}>Descarcă videoclipul</a></>}</div></div></div></section>
}
