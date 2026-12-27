export const REPORT_PAGES=['overview','cut','stitch','print','adhesive'];
export function nextReportPage(page,step){const i=Math.max(0,REPORT_PAGES.indexOf(page));return REPORT_PAGES[(i+(step<0?-1:1)+REPORT_PAGES.length)%REPORT_PAGES.length];}
export function setupReportPresentation(doc=document,win=window,{navigate}={}){
 const body=doc.body,start=doc.querySelector('#startPresentation'),exit=doc.querySelector('#exitPresentation');
 let active=false,ownsFullscreen=false,entering=false,scrollBefore=0,focusBefore=null;
 const tabStops=new Map();
 function refresh(){if(!active)return;for(const el of doc.querySelectorAll('#content .model-drill,#content button[onclick^="setMonth"]')){if(!tabStops.has(el))tabStops.set(el,el.getAttribute('tabindex'));el.setAttribute('tabindex','-1')}}
 function show(on){
  if(active===on)return;
  active=on;body.classList.toggle('presenting',on);start.setAttribute('aria-pressed',String(on));exit.hidden=!on;
  if(on){scrollBefore=win.scrollY;focusBefore=doc.activeElement;refresh();win.scrollTo(0,0);exit.focus({preventScroll:true});}
  else{for(const[el,value]of tabStops){if(value===null)el.removeAttribute('tabindex');else el.setAttribute('tabindex',value)}tabStops.clear();win.scrollTo(0,scrollBefore);if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});else start.focus({preventScroll:true});}
 }
 async function enter(){
  if(active||entering)return;entering=true;
  try{show(true);if(!doc.fullscreenElement&&doc.documentElement.requestFullscreen){try{await doc.documentElement.requestFullscreen();ownsFullscreen=doc.fullscreenElement===doc.documentElement;if(!active&&ownsFullscreen){ownsFullscreen=false;await doc.exitFullscreen()}}catch{/* Chrome-free report mode still works when fullscreen is unavailable. */}}}finally{entering=false;}
 }
 async function leave(){show(false);if(ownsFullscreen&&doc.fullscreenElement){ownsFullscreen=false;try{await doc.exitFullscreen()}catch{}}}
 start.onclick=enter;exit.onclick=leave;
 doc.addEventListener('keydown',e=>{if(!active)return;if(e.key==='Escape'){e.preventDefault();leave();return}if(['ArrowLeft','ArrowRight'].includes(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.target?.closest?.('input,textarea,select,[contenteditable="true"]')){e.preventDefault();navigate?.(e.key==='ArrowRight'?1:-1)}});
 doc.addEventListener('fullscreenchange',()=>{if(!doc.fullscreenElement&&active&&!entering){ownsFullscreen=false;show(false)}});
 return{enter,leave,refresh};
}
