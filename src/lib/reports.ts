import {csv,type analyzeRange} from './experiment.ts';
export type Rows=ReturnType<typeof analyzeRange>;
export const METHOD='Binary doubling/add-one vs strictly increasing IDDFS (all earlier sums), exact search in [2,255]';
export const REPORT_SCHEMA='xilonai-addition-chain-run/v1';
export function reportData(rows:Rows,createdAt:string){
 if(!rows.length)throw Error('No results.');
 return {schema:REPORT_SCHEMA,software:'XILONAI Research 0.4.0',createdAt,method:METHOD,range:[rows[0].target,rows.at(-1)!.target],count:rows.length,shorter:rows.filter(r=>r.saved>0).length,totalSaved:rows.reduce((s,r)=>s+r.saved,0),limitations:'Computational results for the stated range; not a Lean certificate, independent validation or proof of a conjecture.',rows};
}
export async function makeEnvelope(rows:Rows,createdAt:string){
 const data=reportData(rows,createdAt);const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(data)));
 return {data,sha256:Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')};
}
export function reportText(rows:Rows,createdAt:string){
 const d=reportData(rows,createdAt);
 return ['XILONAI Research - Addition chain experiment','Software: '+d.software,'Created UTC: '+d.createdAt,'Range: '+d.range.join(' to '),'Targets: '+d.count+' | Shorter: '+d.shorter+' | Total operations saved: '+d.totalSaved,'Method: binary doubling/add-one vs strictly increasing IDDFS.','All possible earlier sums considered; exact search limited to 2-255.','Not a formal Lean certificate or proof of a conjecture.','','Target | Binary | IDDFS | Saved | Chain',...rows.map(r=>[r.target,r.binaryLength,r.optimalLength,r.saved,r.chain.join(' ')].join(' | '))];
}
/** Minimal standards-compatible, ASCII text PDF. All offsets are byte offsets. */
export function pdfDocument(lines:string[]):Uint8Array{
 const ascii=(s:string)=>s.replace(/[^\x20-\x7e]/g,'?').replace(/([\\()])/g,'\\$1');
 const chunks=Array.from({length:Math.max(1,Math.ceil(lines.length/44))},(_,i)=>lines.slice(i*44,i*44+44));
 const objects:string[]=['<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>'];
 const pages:number[]=[];
 for(const chunk of chunks){const page=objects.length+1,stream=page+1;pages.push(page);const content='BT /F1 9 Tf 46 790 Td 14 TL\n'+chunk.map(s=>'('+ascii(s)+') Tj T*').join('\n')+'\nET\n';
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents '+stream+' 0 R >>','<< /Length '+content.length+' >>\nstream\n'+content+'endstream');
 }
 objects[1]='<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map(p=>p+' 0 R').join(' ')+'] >>';
 let out='%PDF-1.4\n';const offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(out.length);out+=(i+1)+' 0 obj\n'+objects[i]+'\nendobj\n'}
 const xref=out.length;out+='xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';return new TextEncoder().encode(out);
}
export function latexReport(rows:Rows,createdAt:string){
 const d=reportData(rows,createdAt);return [
 '\\documentclass[11pt]{article}','\\usepackage[T1]{fontenc}','\\usepackage{longtable}','\\begin{document}','\\section*{XILONAI Research: addition chain experiment}',
 'Software: XILONAI Research 0.4.0. UTC: '+d.createdAt+'.',
 'Range: '+d.range.join('--')+'. Targets: '+d.count+'. Shorter chains: '+d.shorter+'.','Total operations saved: '+d.totalSaved+'.',
 'Method: binary doubling/add-one versus iterative deepening DFS over all valid earlier sums. Exact search restricted to 2--255. This is a computational report, not a proof of an open conjecture or a Lean certificate.',
 '\\begin{longtable}{rrrrl}','Target & Binary & IDDFS & Saved & Chain \\\\ \\hline',...rows.map(r=>[r.target,r.binaryLength,r.optimalLength,r.saved,'\\texttt{'+r.chain.join(' ')+'}'].join(' & ')+' \\\\'),'\\end{longtable}','\\end{document}',''].join('\n')
}
export {csv};
export function download(name:string,data:BlobPart,type:string){const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
