// ACTION U — shared behaviour for thinking pages
(()=>{
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // reveal
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
 document.querySelectorAll('.rv,.mask,.ln').forEach(el=>RM?el.classList.add('on'):io.observe(el));
 // drafting line lengths
 document.querySelectorAll('svg .draw').forEach(p=>{try{p.style.setProperty('--len',Math.ceil(p.getTotalLength?p.getTotalLength():3000))}catch(e){}});
 // scroll progress for [data-prog] blocks: sets --p (0..1) while the block passes the viewport
 const prog=[...document.querySelectorAll('[data-prog]')];
 if(prog.length){
  let tick=false;
  const upd=()=>{tick=false;const vh=innerHeight;prog.forEach(el=>{const r=el.getBoundingClientRect();const p=RM?1:Math.min(1,Math.max(0,(vh*.8-r.top)/(r.height*.75)));el.style.setProperty('--p',p.toFixed(3));el.dispatchEvent(new CustomEvent('prog',{detail:p}))})};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
 }
 // current subnav
 const here=location.pathname.split('/').pop()||'index.html';
 document.querySelectorAll('.subnav a,.ph-h nav a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')});
})();

// mobile menu (same behavior as top page)
(()=>{const mnav=document.getElementById('mnav'),hb=document.getElementById('hb');if(!mnav||!hb)return;
const mopen=o=>{mnav.classList.toggle('open',o);hb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o)document.getElementById('mx').focus();else hb.focus()};
hb.addEventListener('click',()=>mopen(true));document.getElementById('mx').addEventListener('click',()=>mopen(false));
mnav.addEventListener('click',e=>{if(e.target.closest('[data-mclose]'))mopen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mnav.classList.contains('open'))mopen(false)})})();
