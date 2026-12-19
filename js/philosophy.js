(()=>{
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // 02 — one wireframe becomes its own world
 const wf=document.getElementById('wfwrap'),one=wf&&wf.querySelector('.wf.one');
 if(wf&&one)wf.addEventListener('prog',e=>{const p=Math.min(1,Math.max(0,(e.detail-.35)/.45));one.style.setProperty('--o',p);wf.querySelectorAll('.wf:not(.one)').forEach(w=>w.style.opacity=1-p*.45)});
 // 06 — versions
 const evo=document.getElementById('evo'),evs=evo?[...evo.querySelectorAll('.ev')]:[],vl=[...document.querySelectorAll('#vers li')];
 let cur=-1;const set=i=>{if(i===cur)return;cur=i;evs.forEach((v,k)=>v.classList.toggle('on',k===i));vl.forEach((v,k)=>v.classList.toggle('on',k<=i))};
 if(evo){set(RM?4:0);evo.addEventListener('prog',e=>{if(RM)return;const r=evo.getBoundingClientRect();const p=Math.min(.999,Math.max(0,-(r.top-innerHeight*.25)/(r.height-innerHeight*.6)));set(Math.floor(p*5))})}
 // 07 — straight structure → organic curve
 const tech=document.getElementById('tech'),path=document.getElementById('morph'),dot=document.getElementById('mdot');
 if(tech&&path){
  const N=120,draw=t=>{let d='',lx=0,ly=0;for(let i=0;i<=N;i++){const u=i/N,x=40+u*520;
    const tri=300+150*(2*Math.abs(2*((u*3)%1)-1)-1);            // straight zig-zag
    const org=300+Math.sin(u*Math.PI*3-Math.PI/2)*150*(1-u*.55)+Math.sin(u*Math.PI*11)*10*u; // organic
    const y=tri+(org-tri)*t;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);lx=x;ly=y}
   path.setAttribute('d',d);dot.setAttribute('cx',lx);dot.setAttribute('cy',ly)};
  draw(RM?1:0);tech.addEventListener('prog',e=>{if(!RM)draw(Math.min(1,e.detail*1.2))});
 }
})();
