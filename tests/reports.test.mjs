import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyzeRange} from '../src/lib/experiment.ts';
import {makeEnvelope,pdfDocument,reportText,latexReport} from '../src/lib/reports.ts';
const when='2026-12-30T12:00:00.000Z';
test('reproducible report exports and SHA-256 integrity',async()=>{const rows=analyzeRange(2,255);const a=await makeEnvelope(rows,when),b=await makeEnvelope(rows,when);assert.deepEqual(a,b);assert.equal(a.data.count,254);assert.match(a.sha256,/^[a-f0-9]{64}$/);assert.notEqual((await makeEnvelope(rows.slice(0,1),when)).sha256,a.sha256);const tex=latexReport(rows,when);assert.match(tex,/\\begin\{longtable\}/);assert.match(tex,/255 & /);const pdf=new TextDecoder().decode(pdfDocument(reportText(rows,when)));assert.ok(pdf.startsWith('%PDF-1.4'));const offset=Number(/startxref\n(\d+)/.exec(pdf)[1]);assert.equal(pdf.slice(offset,offset+4),'xref');assert.match(pdf,/255 \| /);});
