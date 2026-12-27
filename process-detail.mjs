import {isDetailSheet} from './cut-detail.mjs';
const clean=v=>String(v??'').replace(/\s+/g,' ').trim(),key=v=>clean(v).toUpperCase();
const flag=v=>v==null||clean(v)===''?null:Number(v)===1?1:Number(v)===0?0:null;
const method=(r,a,b,label)=>flag(r[a])===1&&flag(r[b])===0?'Manual':flag(r[a])===0&&flag(r[b])===1?label:'';
export function parseProcessDetails(kind,sheets){
 if(!['stitch','print','adhesive'].includes(kind))throw Error('Hạng mục Detail không hợp lệ.');const selected=sheets.filter(s=>isDetailSheet(s.name));if(!selected.length)throw Error('Không tìm thấy sheet Detail.');let out=[];
 for(const sheet of selected){let model='',waiting=false,active=false,found=false;const mc=kind==='print'?'B':'C',nc=kind==='print'?'A':'B';
  for(let i=0;i<sheet.rows.length;i++){let r=sheet.rows[i];if(key(r[mc])==='MODEL'){waiting=true;model='';active=false;continue}if(waiting){if(clean(r[mc])){model=clean(r[mc]).replace(/^MODEL\s*:\s*/i,'');waiting=false}continue}
   const title=kind==='stitch'?'STITCHING PROCESS':kind==='print'?'PRINTING PROCESS':'PROCESS';
   if(key(r[mc])===title){const next=sheet.rows[i+1];let valid=kind==='stitch'?key(r.D)==='OIB/PFC'&&key(r.F)==='ACTUAL'&&key(next?.H)==='MACHINE':kind==='print'?key(r.C)==='PRINTING LOCATION'&&key(next?.G)==='MACHINE':key(r.D)==='APPLICABLE'&&key(r.F)==='ACTUAL'&&key(next?.H)==='MACHINE';if(!valid)throw Error(`${sheet.name}: cấu trúc cột Detail không đúng mẫu ${kind}.`);active=!!model;found=true;continue}
   if(key(r[nc]).startsWith('TOTAL')){active=false;continue}if(!active||!model||!/^\d+(\.\d+)?$/.test(clean(r[nc]))||!clean(r[mc]))continue;
   const text=c=>{const v=clean(r[c]);return v.startsWith('#')?'':v};let d={model,part:text(mc),material:'',materialType:'',oibMachine:'',actualMachine:'',remark:text(kind==='stitch'?'K':kind==='print'?'I':'J'),sheet:sheet.name,row:r._row,no:clean(r[nc]),kind,oibMethod:'',actualMethod:'',applicable:null,location:'',mac:''};
   if(kind==='stitch')Object.assign(d,{oibMethod:method(r,'D','E','CS'),actualMethod:method(r,'F','G','CS'),actualMachine:text('H'),mac:clean(r.I)});
   if(kind==='print')Object.assign(d,{actualMethod:method(r,'E','F','Auto'),actualMachine:text('G'),location:flag(r.C)===1&&flag(r.D)===0?'Inhouse':flag(r.C)===0&&flag(r.D)===1?'Sub-con':''});
   if(kind==='adhesive')Object.assign(d,{oibMachine:text('E'),applicable:flag(r.D),actualMethod:method(r,'F','G','2D Roller / 3D Spray'),actualMachine:text('H')});
   out.push(d);
  }if(!found)throw Error(`${sheet.name}: không nhận diện được bảng công đoạn.`);
 }if(!out.length)throw Error('Sheet Detail chưa có công đoạn hợp lệ.');return {rows:out,sheets:selected.map(s=>s.name)};
}
export function processStatus(r){if(r.kind==='print')return r.actualMethod?'noOib':'missing';if(r.kind==='stitch')return !r.oibMethod||!r.actualMethod?'missing':r.oibMethod===r.actualMethod?'same':'different';if(r.applicable===0)return 'notApplicable';if(r.applicable!==1||!r.actualMethod||!r.oibMachine)return 'missing';if(r.actualMethod==='Manual')return 'different';if(!r.actualMachine)return 'missing';return r.oibMachine.split(',').some(v=>key(v)===key(r.actualMachine))?'same':'different'}
export function filterProcessDetails(rows,f={}){let q=key(f.search);return rows.filter(r=>(!f.model||r.model===f.model)&&(!f.oib||(r.kind==='stitch'?r.oibMethod:r.oibMachine)===f.oib)&&(!f.actual||r.actualMachine===f.actual)&&(!f.method||r.actualMethod===f.method)&&(!f.status||processStatus(r)===f.status)&&(!q||key([r.model,r.part,r.oibMethod,r.actualMethod,r.actualMachine,r.oibMachine,r.location,r.remark].join(' ')).includes(q)))}
export const processDetailConfig={
 stitch:{name:'Computer Stitching',basis:'OIB/PFC D:E (Manual/CS), thực tế F:G; loại máy thực tế H, MAC I. Nguồn không ghi loại máy OIB cụ thể.',oibLabel:'OIB/PFC · phương thức',statusLabel:'Đối chiếu Manual/CS'},
 print:{name:'Auto Printing',basis:'Nguồn có nơi in C:D, Manual/Auto E:F và máy/công nghệ G; không có cột OIB/PFC riêng nên chưa thể kết luận khớp hoặc khác OIB.',oibLabel:'OIB/PFC',statusLabel:'Đối chiếu OIB'},
 adhesive:{name:'Adhesive Application',basis:'Applicable D và danh sách máy có thể áp dụng E; thực tế F:G, loại máy H. Applicable là điều kiện áp dụng, không phải máy OIB đã chỉ định.',oibLabel:'Máy có thể áp dụng',statusLabel:'Đối chiếu Applicable'}
};
export function processStatusLabel(r){const s=processStatus(r);if(r.kind==='adhesive')return {same:'Trong danh sách áp dụng',different:r.actualMethod==='Manual'?'Còn thủ công':'Ngoài danh sách áp dụng',missing:r.actualMethod&&r.actualMethod!=='Manual'&&!r.actualMachine?'Chưa khai báo loại máy':'Thiếu dữ liệu',notApplicable:'Không áp dụng'}[s];return {same:'Khớp OIB',different:'Khác OIB',missing:'Thiếu dữ liệu',noOib:'Nguồn chưa có OIB'}[s]}
