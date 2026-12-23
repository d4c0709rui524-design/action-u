/* 設計図 → 完成 の切り替え（ヒーローの見本） */
(()=>{const bp=document.getElementById('bp');if(!bp)return;
 const btns=[...bp.querySelectorAll('[data-bp]')];
 const set=(on,anim)=>{btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bp==(on?'1':'0'))));
  if(on){if(anim){bp.classList.remove('run');void bp.offsetWidth;bp.classList.add('run');setTimeout(()=>bp.classList.add('built'),500)}else bp.classList.add('built')}
  else{bp.classList.remove('built','run')}};
 btns.forEach(b=>b.addEventListener('click',()=>set(b.dataset.bp==='1',true)));
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(RM){set(true,false);return}
 set(false);let done=false;
 const go=()=>{if(done)return;if(document.documentElement.classList.contains('intro-on')){setTimeout(go,400);return}done=true;setTimeout(()=>set(true,true),700)};
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){go();o.disconnect()}},{threshold:.35}).observe(bp);
})();
