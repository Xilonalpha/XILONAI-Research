export type ChainWitness={index:number;left:number;right:number;value:string};
export type ChainCheck={valid:boolean;target:string;length:number;witnesses:ChainWitness[];error?:string};
const MAX=(1n<<256n)-1n;
/** Verifies existence of earlier operands; does not certify minimality. */
export function verifyChain(input:string):ChainCheck{
 const bad=(error:string,witnesses:ChainWitness[]=[]):ChainCheck=>({valid:false,target:'',length:0,witnesses,error});
 if(input.length>80000)return bad('Input exceeds 80,000 characters.');
 const parts=input.trim().split(/[\s,;→]+/).filter(Boolean);
 if(parts.length<1||parts.length>1024)return bad('Use 1–1024 positive decimal terms.');
 if(parts.some(v=>!/^\d{1,78}$/.test(v)))return bad('Terms must be positive decimal integers (up to 256 bits).');
 const a=parts.map(BigInt);if(a.some(v=>v<1n||v>MAX))return bad('Every term must be in [1, 2^256−1].');
 if(a[0]!==1n)return bad('The first term must be 1.');
 const at=new Map<bigint,number>([[1n,0]]),w:ChainWitness[]=[];
 for(let i=1;i<a.length;i++){
  if(a[i]<=a[i-1])return bad('Terms must strictly increase at index '+i+'.',w);
  let pair:ChainWitness|undefined;
  for(let j=i-1;j>=0;j--){const k=at.get(a[i]-a[j]);if(k!==undefined){pair={index:i,left:j,right:k,value:String(a[i])};break}}
  if(!pair)return bad('No earlier pair sums to term '+i+' ('+a[i]+').',w);
  w.push(pair);at.set(a[i],i);
 }
 return {valid:true,target:String(a.at(-1)),length:a.length-1,witnesses:w};
}
export function binaryBigInt(raw:string):string[]{
 if(!/^\d{1,78}$/.test(raw.trim()))throw Error('Use a decimal integer up to 256 bits.');
 const n=BigInt(raw);if(n<1n||n>MAX)throw Error('Target is outside [1, 2^256−1].');
 let x=1n;const result=['1'];for(const bit of n.toString(2).slice(1)){x*=2n;result.push(String(x));if(bit==='1'){x++;result.push(String(x))}}return result;
}
type Edge=[number,number];
export type GraphCheck={valid:boolean;minimumCertified:boolean;coverSize:number;matchingSize:number;uncovered:number;error?:string};
export function verifyBipartite(m:number,n:number,edgeText:string,coverText:string,matchingText:string):GraphCheck{
 const bad=(error:string):GraphCheck=>({valid:false,minimumCertified:false,coverSize:0,matchingSize:0,uncovered:0,error});
 if(!Number.isInteger(m)||!Number.isInteger(n)||m<1||n<1||m>100||n>100)return bad('Part sizes must be integers from 1 to 100.');
 if(edgeText.length>100000||coverText.length>10000||matchingText.length>10000)return bad('Input too large.');
 const tokens=(s:string)=>s.trim().split(/[\s,;]+/).filter(Boolean);
 function edges(s:string):Edge[]{return tokens(s).map(token=>{const match=/^(\d+)-(\d+)$/.exec(token);if(!match)throw Error('Edges use u-v, for example 1-2.');const u=Number(match[1]),v=Number(match[2]);if(u<1||u>m||v<1||v>n)throw Error('Edge endpoint out of range.');return [u,v]})}
 try{
 const e=edges(edgeText),matching=edges(matchingText),edgeSet=new Set(e.map(x=>x.join('-')));
 const cover=new Set<string>();for(const t of tokens(coverText)){const match=/^([UV])(\d+)$/i.exec(t);if(!match)throw Error('Cover vertices use U1 or V2.');const side=match[1].toUpperCase(),v=Number(match[2]);if(v<1||v>(side==='U'?m:n))throw Error('Cover vertex out of range.');cover.add(side+v)}
 const usedU=new Set<number>(),usedV=new Set<number>();for(const [u,v] of matching){if(!edgeSet.has(u+'-'+v))return bad('Matching contains an edge absent from the graph.');if(usedU.has(u)||usedV.has(v))return bad('Matching edges must be vertex-disjoint.');usedU.add(u);usedV.add(v)}
 const uncovered=[...edgeSet].filter(key=>{const [u,v]=key.split('-');return !cover.has('U'+u)&&!cover.has('V'+v)}).length;
 return {valid:uncovered===0,minimumCertified:uncovered===0&&cover.size===matching.length,coverSize:cover.size,matchingSize:matching.length,uncovered,error:uncovered? 'Some graph edges are uncovered.':undefined};
 }catch(e){return bad(e instanceof Error?e.message:'Invalid graph input.')}
}
