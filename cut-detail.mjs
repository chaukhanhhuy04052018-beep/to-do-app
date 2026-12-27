export const isDetailSheet=name=>/detai(?:l)?/i.test(name);
const clean=v=>String(v??'').replace(/\s+/g,' ').trim();
const key=v=>clean(v).toUpperCase();
export function parseCutDetails(sheets){
 const selected=sheets.filter(s=>isDetailSheet(s.name));if(!selected.length)throw Error('Auto Cut: không tìm thấy sheet có tên chứa Detail hoặc Detai.');const out=[];
 for(const sheet of selected){let model='',awaitModel=false,active=false,found=false;
  for(let i=0;i<sheet.rows.length;i++){const r=sheet.rows[i];
   if(key(r.B)==='MODEL'){awaitModel=true;model='';active=false;continue}
   if(awaitModel){if(clean(r.B)){model=clean(r.B).replace(/^MODEL\s*:\s*/i,'');awaitModel=false}continue}
   if(key(r.B)==='CUTTING PROCESS'){
    if(key(r.E)!=='OIB/PFC'||key(r.H)!=='ACTUAL')throw Error(`${sheet.name}: cần cột E = OIB/PFC và H = Actual ở dòng ${r._row}.`);
    const next=sheet.rows[i+1];if(key(next?.G)!=='MACHINE'||key(next?.J)!=='MACHINE')throw Error(`${sheet.name}: cần máy OIB ở cột G, máy thực tế ở J.`);active=!!model;found=true;continue
   }
   if(key(r.A).includes('TOTAL PROCESS')||key(r.A).includes('SUMMARY BY MATERIAL')){active=false;continue}
   if(!active||!model||!clean(r.B)||!/^\d+(\.\d+)?$/.test(clean(r.A)))continue;
   const text=c=>{const value=clean(r[c]);return /^#(?:VALUE!|REF!|N\/A|DIV\/0!|NAME\?|NUM!|NULL!)/.test(value)?'':value};
   const flag=c=>r[c]==null||clean(r[c])===''?null:Number(r[c])===1?1:Number(r[c])===0?0:null;
   out.push({model,part:text('B'),material:text('C'),materialType:text('D'),oibMachine:text('G'),actualMachine:text('J'),remark:text('L'),oibAuto:flag('F'),actualAuto:flag('I'),actualManual:flag('H'),sheet:sheet.name,row:r._row,no:clean(r.A)});
  }
  if(!found)throw Error(`${sheet.name}: không nhận diện được bảng Cutting Process / OIB/PFC / Actual.`);
 }
 if(!out.length)throw Error('Sheet Detail chưa có dòng Model – Chi tiết – Máy hợp lệ.');return{rows:out,sheets:selected.map(s=>s.name)};
}
export function machineStatus(r){if(!clean(r.oibMachine)||!clean(r.actualMachine))return 'missing';return key(r.oibMachine)===key(r.actualMachine)?'same':'different'}
export function filterCutDetails(rows,f={}){const q=key(f.search);return rows.filter(r=>(!f.model||r.model===f.model)&&(!f.oib||r.oibMachine===f.oib)&&(!f.actual||r.actualMachine===f.actual)&&(!f.status||machineStatus(r)===f.status)&&(!q||key([r.model,r.part,r.material,r.materialType,r.oibMachine,r.actualMachine,r.remark].join(' ')).includes(q)))}
