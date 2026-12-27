import {monthsFor} from './period.mjs';
export function executiveStats(data,k,year,period,category='all'){
 const wanted=monthsFor(period).map(m=>`${year}-${String(m).padStart(2,'0')}`),records=wanted.map(p=>({p,s:data[k].summaries[p]})).filter(r=>r.s&&Number.isFinite(r.s.rate));
 const total=fn=>records.reduce((n,r)=>n+fn(r),0),v=(r,i)=>r.s.values?.[i],stitch=k==='stitch',categoryRows=category==='Lifestyle'?[5,3,4,6]:category==='Running'?[9,7,8,10]:[16,14,15,17];
 const outputFor=r=>{const cells=(stitch?r.s:data.stitch.summaries[r.p])?.values;if(!cells)return null;return stitch&&category==='Lifestyle'?cells[12]:stitch&&category==='Running'?cells[11]-cells[12]:cells[11]},weight=r=>stitch?outputFor(r):v(r,3);
 const weighted=fn=>{const list=records.filter(r=>Number.isFinite(fn(r))&&Number.isFinite(weight(r))&&weight(r)>0),w=list.reduce((n,r)=>n+weight(r),0);return w?list.reduce((n,r)=>n+fn(r)*weight(r),0)/w:null};
 const amount=fn=>records.length&&records.every(r=>Number.isFinite(fn(r)))?total(fn):null;
 let rate=weighted(r=>stitch?v(r,categoryRows[0]):r.s.rate),target=weighted(r=>v(r,stitch?categoryRows[3]:6)),num=stitch?null:amount(r=>v(r,4)),den=stitch?null:amount(r=>v(r,3)),output=amount(outputFor),cs=stitch?weighted(r=>v(r,categoryRows[1])):null,mac=stitch?weighted(r=>v(r,categoryRows[2])):null,annual=null;
 if(records.length===1){rate=stitch?v(records[0],categoryRows[0])??(category==='all'?records[0].s.rate:null):records[0].s.rate;target=v(records[0],stitch?categoryRows[3]:6)??null}
 const candidate=data[k].annual?.[year],available=Object.keys(data[k].summaries).filter(p=>p.startsWith(year+'-')&&Number.isFinite(data[k].summaries[p]?.rate)).sort();
 if(!stitch&&['year','ytd'].includes(period)&&candidate&&Number.isFinite(candidate.rate)&&JSON.stringify([...candidate.periods].sort())===JSON.stringify(available)&&available.every(p=>data[k].summaries[p].snapshot===candidate.snapshot)){annual=candidate;rate=candidate.rate;num=candidate.values?.[4]??num;den=candidate.values?.[3]??den;target=candidate.values?.[6]??target}
 const groups=k==='cut'?Array.from({length:6},(_,i)=>annual?.values?.[7+i]??weighted(r=>v(r,7+i))):null;
 return {rate:rate??null,target,output,num,den,cs,mac,loss:Number.isFinite(den)&&Number.isFinite(num)?den-num:null,groups,records,annual:!!annual};
}
