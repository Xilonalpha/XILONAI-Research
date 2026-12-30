import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyzeRange,csv} from '../src/lib/experiment.ts';
test('all 254 targets and export',()=>{const r=analyzeRange(2,255);assert.equal(r.length,254);assert.equal(r[0].target,2);assert.equal(r.at(-1).target,255);for(const row of r){assert.ok(row.saved>=0);assert.equal(row.chain.at(-1),row.target)}assert.equal(csv(r).trim().split('\n').length,255);});
test('invalid range rejects',()=>{for(const [a,b] of [[1,2],[5,4],[2,256],[2.5,4]])assert.throws(()=>analyzeRange(a,b))});
