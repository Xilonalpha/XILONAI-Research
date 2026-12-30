import {computeBinaryChain,computeOptimalChain,hammingWeight} from './additionChains.ts';
export function analyzeRange(start:number,end:number){
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<2||end>255||start>end)throw Error('Intervalul trebuie să fie format din numere întregi între 2 și 255.');
 return Array.from({length:end-start+1},(_,i)=>{const n=start+i;const binary=computeBinaryChain(n),optimal=computeOptimalChain(n);return {target:n,weight:hammingWeight(n),binaryLength:binary.length,optimalLength:optimal.length,saved:binary.length-optimal.length,chain:optimal.values}})
}
export function csv(rows:ReturnType<typeof analyzeRange>){return 'target,weight,binary_length,optimal_length,saved,chain\n'+rows.map(r=>[r.target,r.weight,r.binaryLength,r.optimalLength,r.saved,r.chain.join(' ')].join(',')).join('\n')+'\n'}
