/* 日本語の極太（900）が潰れて読みにくいので、日本語を含む文字は太字700にそろえる */
(()=>{const JP=/[\u3040-\u30ff\u3400-\u9fff\uff01-\uff60]/;
const fix=r=>{(r.querySelectorAll?r.querySelectorAll('*'):[]).forEach(e=>{if(e.dataset&&e.dataset.jw)return;
 if(![...e.childNodes].some(n=>n.nodeType===3&&JP.test(n.textContent)))return;
 const w=parseInt(getComputedStyle(e).fontWeight,10);if(w>=800){e.style.setProperty('font-weight','700','important');if(e.dataset)e.dataset.jw='1'}})};
const run=()=>fix(document.body);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
let t=0;new MutationObserver(ms=>{clearTimeout(t);t=setTimeout(()=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){fix(n);if(n.parentElement)fix(n.parentElement)}})),30)}).observe(document.documentElement,{childList:true,subtree:true});
})();
