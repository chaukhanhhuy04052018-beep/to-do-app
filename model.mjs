export const KEYS=['cut','stitch','print','adhesive'];
export const periodKey=r=>`${r.year}-${String(r.month).padStart(2,'0')}`;
export const periods=rows=>[...new Set(rows.map(periodKey))].sort();
const fail=m=>{throw Error(m)};
export function summaryRecord(k,cells,col,file,snapshot){const values={};for(let row=3;row<=18;row++){const n=cells[col+row];if(n!==null&&n!==undefined&&n!==''&&Number.isFinite(Number(n)))values[row]=Number(n)}return {values,rate:values[k==='stitch'?16:5]??null,den:values[3]??null,num:values[4]??null,file,cells:col+'3:'+col+(k==='stitch'?17:18),snapshot}}
export function normalize(data,reference){
 const out=structuredClone(data);
 for(const k of KEYS){const d=out[k];d.sources??={};d.targets??={};d.summaries??={};d.annual??={};const years=[...new Set(d.rows.map(r=>r.year))],snapshot='original:'+k+':'+d.file;
 for(const p of periods(d.rows)){let m=+p.slice(5),col=String.fromCharCode(67+m),src=d.summary||{};d.sources[p]??={file:d.file,rows:d.rows.filter(r=>periodKey(r)===p).length};d.targets[p]??=k==='stitch'?{Lifestyle:Number(src[col+'6']??.5),Running:Number(src[col+'10']??.45)}:{overall:Number(src[col+'6']??(k==='cut'?.76:k==='print'?.75:.5))};
 if(years.length===1&&src[col+(k==='stitch'?'16':'5')]!=null)d.summaries[p]=summaryRecord(k,src,col,d.file,snapshot);
 if(!d.summaries[p]?.values&&reference?.[k]?.summaries[p]){const old=d.summaries[p],ref=reference[k].summaries[p],canonical=r=>JSON.stringify(Object.fromEntries(Object.entries(r).map(([a,b])=>[a,a==='model'?String(b).trim():b]).sort(([a],[b])=>a.localeCompare(b)))),local=d.rows.filter(r=>periodKey(r)===p).map(canonical).sort(),original=reference[k].rows.filter(r=>periodKey(r)===p).map(canonical).sort();if(old?.rate===ref.rate&&old.den===ref.den&&old.num===ref.num&&JSON.stringify(local)===JSON.stringify(original))d.summaries[p]=structuredClone(ref)}
 }
 if(years.length===1&&d.summary?.P2==='YTD'&&d.summary?.P5!=null){const y=years[0];d.annual[y]={...summaryRecord(k,d.summary,'P',d.file,snapshot),periods:periods(d.rows)}}
 if(reference)for(const [y,annual] of Object.entries(reference[k].annual||{}))if(!d.annual[y]&&annual.periods.every(p=>d.summaries[p]?.snapshot===annual.snapshot)&&periods(d.rows.filter(r=>r.year===+y)).length===annual.periods.length)d.annual[y]=structuredClone(annual);
 }
 if(reference)for(const k of KEYS){const d=out[k],ref=reference[k];d.detailsByYear??={};for(const [year,snapshot] of Object.entries(ref.detailsByYear||{})){if(d.detailsByYear[year])continue;const localRows=d.rows.filter(r=>r.year===+year),refRows=ref.rows.filter(r=>r.year===+year),canonical=r=>JSON.stringify(Object.fromEntries(Object.entries(r).map(([a,b])=>[a,a==='model'?String(b).trim():b]).sort(([a],[b])=>a.localeCompare(b)))),sameFiles=Object.entries(d.sources).filter(([p])=>p.startsWith(year+'-')).every(([,v])=>v.file===snapshot.file);if(sameFiles&&JSON.stringify(localRows.map(canonical).sort())===JSON.stringify(refRows.map(canonical).sort()))d.detailsByYear[year]=structuredClone(snapshot)}}
 if(reference)for(const [y,snapshot] of Object.entries(out.cut.detailsByYear||{})){const ref=reference.cut.detailsByYear?.[y];if(!ref||snapshot.file!==ref.file)continue;const byRow=new Map(ref.rows.map(r=>[r.sheet+'|'+r.row,r]));for(const r of snapshot.rows){const original=byRow.get(r.sheet+'|'+r.row);if(r.actualManual===undefined&&original&&['model','part','oibMachine','actualMachine','actualAuto'].every(f=>r[f]===original[f]))r.actualManual=original.actualManual;}}
 out._meta??={updatedAt:null,batchFiles:[]};return out;
}
export function validateBatch(batch){
 if(!batch||typeof batch!=='object'||KEYS.some(k=>!batch[k])||Object.keys(batch).some(k=>!KEYS.includes(k)))fail('Cần đủ 4 hạng mục, mỗi hạng mục đúng một file.');
 let cover;
 for(const k of KEYS){let d=batch[k];if(typeof d.file!=='string'||!d.file.toLowerCase().endsWith('.xlsx')||d.file.length>240)fail('Tên file Excel không hợp lệ.');if(!Array.isArray(d.rows)||!d.rows.length||d.rows.length>20000)fail(`${d.file}: số hàng dữ liệu phải từ 1 đến 20.000.`);
 for(const r of d.rows){if(!r||!Number.isInteger(r.year)||r.year<2000||r.year>2100||!Number.isInteger(r.month)||r.month<1||r.month>12||typeof r.model!=='string'||!r.model.trim()||r.model.length>150)fail(`${d.file}: năm, tháng hoặc mã hàng không hợp lệ.`);
  for(const f of ['output','total','auto'])if(!Number.isFinite(r[f])||r[f]<0)fail(`${d.file}: số liệu ${f} không hợp lệ (dòng ${r.row}).`);
  if(r.total<=0||r.auto>r.total+1e-8)fail(`${d.file}: số tự động lớn hơn tổng hoặc tổng bằng 0 (dòng ${r.row}).`);
  if(k==='stitch'){if(!['Lifestyle','Running'].includes(r.category)||!Number.isFinite(r.mac)||r.mac<0||r.mac>1)fail(`${d.file}: Category hoặc MAC không hợp lệ (dòng ${r.row}).`)}
  else{const n=k==='cut'?6:5;for(const f of k==='cut'?['groups','applied']:['groups']){if(!Array.isArray(r[f])||r[f].length!==n||r[f].some(v=>!Number.isFinite(v)||v<0))fail(`${d.file}: dữ liệu công đoạn/vật liệu không hợp lệ (dòng ${r.row}).`)}if(k==='adhesive'&&r.groups.some(v=>v>1))fail(`${d.file}: mức áp dụng H:L phải nằm trong khoảng 0–1 (dòng ${r.row}).`);if(k!=='cut'&&Math.abs(r.groups.reduce((a,b)=>a+b,0)-r.auto)>1e-8)fail(`${d.file}: tổng công đoạn tự động không khớp (dòng ${r.row}).`)}
 }
 if(d.detailsByYear!==undefined){if(!d.detailsByYear||typeof d.detailsByYear!=='object')fail('Dữ liệu Detail không hợp lệ.');for(const [y,snapshot] of Object.entries(d.detailsByYear)){if(!d.rows.some(r=>r.year===+y)||!snapshot||typeof snapshot.file!=='string'||snapshot.file!==d.file||!Array.isArray(snapshot.rows)||snapshot.rows.length>30000||!snapshot.rows.length||!Array.isArray(snapshot.sheets)||snapshot.sheets.some(s=>typeof s!=='string'||s.length>120))fail('Bản Detail phải cùng năm, cùng file báo cáo và có 1–30.000 chi tiết.');for(const row of snapshot.rows){for(const f of ['model','part','material','materialType','oibMachine','actualMachine','remark','sheet','no'])if(typeof row[f]!=='string'||row[f].length>(f==='remark'?2000:400))fail(`Detail: nội dung ${f} không hợp lệ.`);if(!row.model.trim()||!row.part.trim()||!Number.isInteger(row.row)||row.row<1||!snapshot.sheets.includes(row.sheet))fail('Detail: dòng chi tiết hoặc nguồn sheet không hợp lệ.')}}}
 const ps=periods(d.rows.filter(r=>r.output>0));if(!ps.length)fail(`${d.file}: chưa có sản lượng dương.`);if(ps.length!==periods(d.rows).length)fail(`${d.file}: có tháng chưa có sản lượng; bỏ các hàng mẫu chưa phát sinh trước khi tải.`);if(cover&&JSON.stringify(cover)!==JSON.stringify(ps))fail('4 file phải có cùng tập tháng/năm để cập nhật đồng bộ. Có thể dùng 4 file của một tháng hoặc 4 file lũy kế.');cover=ps;
 for(const p of ps){const record=d.summaries?.[p];if(!record?.values||!Number.isFinite(record.rate)||record.rate<0||record.rate>1)fail(`${d.file}: thiếu tỷ lệ Executive Summary hợp lệ cho ${p}.`);const t=d.targets?.[p];for(const f of k==='stitch'?['Lifestyle','Running']:['overall'])if(!t||!Number.isFinite(t[f])||t[f]<0||t[f]>1)fail(`${d.file}: thiếu mục tiêu hợp lệ cho ${p} trong Executive Summary.`)}
 }
 return cover;
}
export function mergeBatch(current,batch,at=new Date().toISOString()){
 const touched=validateBatch(batch),next=normalize(current);
 for(const k of KEYS){const d=batch[k],old=next[k];const set=new Set(touched);old.rows=[...old.rows.filter(r=>!set.has(periodKey(r))),...structuredClone(d.rows)].sort((a,b)=>a.year-b.year||a.month-b.month||a.row-b.row);old.file=d.file;
 {old.detailsByYear??={};for(const year of new Set(touched.map(p=>p.slice(0,4)))){if(d.detailsByYear?.[year])old.detailsByYear[year]=structuredClone(d.detailsByYear[year]);else delete old.detailsByYear[year];}}
 old.annual??={};for(const y of new Set(touched.map(p=>p.slice(0,4)))){if(d.annual?.[y])old.annual[y]=structuredClone(d.annual[y]);else delete old.annual[y];}
 for(const p of touched){old.targets[p]=structuredClone(d.targets[p]);old.sources[p]={file:d.file,rows:d.rows.filter(r=>periodKey(r)===p).length,updatedAt:at};if(d.summaries?.[p])old.summaries[p]=structuredClone(d.summaries[p]);else delete old.summaries[p];}
 delete old.summary;
 }
 next._meta={updatedAt:at,batchFiles:KEYS.map(k=>batch[k].file),periods:touched};return next;
}
