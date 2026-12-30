import {test} from 'node:test';
import assert from 'node:assert/strict';
import {verifyChain,binaryBigInt,verifyBipartite} from '../src/lib/certificates.ts';
import {validOrcid,validDoi} from '../src/lib/references.ts';
import {computeOptimalChain} from '../src/lib/additionChains.ts';
test('valid chains and all search results checked independently',()=>{
 for(let n=2;n<=255;n++){const r=computeOptimalChain(n),c=verifyChain(r.values.join(' '));assert.ok(c.valid);assert.equal(c.target,String(n));assert.equal(c.length,r.length)}
 for(const raw of ['','2 4','1 3','1 2 2','1 2 4 7','1 -2','1 2.5'])assert.equal(verifyChain(raw).valid,false,raw);
});
test('256-bit binary chains and integer bounds',()=>{for(const n of [1n,255n,2n**128n+5n,2n**256n-1n]){const rows=binaryBigInt(String(n)),c=verifyChain(rows.join(' '));assert.ok(c.valid);assert.equal(c.target,String(n))}
 for(const n of ['0','-1','1e9',String(2n**256n)])assert.throws(()=>binaryBigInt(n))});
test('cover and matching certificate checks',()=>{
 const e='1-1 1-2 2-1 2-2';assert.equal(verifyBipartite(2,2,e,'U1 U2','1-1 2-2').minimumCertified,true);
 assert.equal(verifyBipartite(2,2,e,'U1','1-1').valid,false);
 assert.equal(verifyBipartite(2,2,e,'U1 U2','1-1 1-2').valid,false);
 assert.equal(verifyBipartite(2,2,'1-1','U1','2-2').valid,false);
 assert.equal(verifyBipartite(2,2,e,'U1 U2 V1','1-1 2-2').minimumCertified,false);
 assert.equal(verifyBipartite(2,2,'','','').minimumCertified,true);
 assert.equal(verifyBipartite(2,2,'1-3','','').valid,false)
});
test('ORCID checksum and DOI lexical checks',()=>{assert.equal(validOrcid('0000-0002-1825-0097'),'0000-0002-1825-0097');assert.equal(validOrcid('0000-0002-1825-0098'),null);assert.equal(validDoi('https://doi.org/10.1000/xyz123'),'10.1000/xyz123');assert.equal(validDoi('javascript:alert(1)'),null)});
