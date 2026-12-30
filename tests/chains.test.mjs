import assert from 'node:assert/strict';
import {computeBinaryChain,computeOptimalChain} from '../src/lib/additionChains.ts';
for(let n=2;n<=255;n++){const a=computeOptimalChain(n),b=computeBinaryChain(n);for(const r of [a,b]){assert.equal(r.values.at(-1),n);assert.equal(r.length,r.values.length-1);for(const s of r.steps){assert.ok(s.leftIndex<s.index&&s.rightIndex<s.index);assert.equal(s.leftValue+s.rightValue,s.value)}}assert.ok(a.length<=b.length);assert.ok(a.length>=Math.ceil(Math.log2(n)))}
assert.equal(computeOptimalChain(15).length,5);assert.equal(computeOptimalChain(31).length,7);console.log('254 targets: chain validity and bounds passed; two known optima passed.');
