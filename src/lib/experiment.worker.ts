import {analyzeRange} from './experiment';
self.onmessage=(e:MessageEvent<{start:number;end:number}>)=>{try{self.postMessage({rows:analyzeRange(e.data.start,e.data.end)})}catch(err){self.postMessage({error:err instanceof Error?err.message:'Eroare de calcul'})}};
