/* ACTION U — UIエフェクト・効果音・画面遷移
   世界観：紙・墨・はんこ・マーカー。音はWeb Audio APIでその場で合成（外部音源なし）。 */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const D=document.documentElement;
let nav=false;try{nav=sessionStorage.getItem('fx-nav')==='1';sessionStorage.removeItem('fx-nav')}catch(e){}
if(nav&&!RM)D.classList.add('fx-in');

const css=`
html.fx-in::after,html.fx-leave::after{content:"";position:fixed;inset:0;z-index:99999;pointer-events:none;
 background:#121212 url(${base()}img/mat/ink-concrete.webp) center/cover;box-shadow:inset 0 6px 0 #ffd400}
html.fx-in::after{transform:translateY(0);transition:transform .55s cubic-bezier(.7,0,.2,1) .05s}
html.fx-in.fx-go::after{transform:translateY(-101%)}
html.fx-leave::after{transform:translateY(101%);animation:fxUp .42s cubic-bezier(.7,0,.2,1) forwards}
@keyframes fxUp{to{transform:translateY(0)}}
html.fx-in::before,html.fx-leave::before{content:"ACTION U";position:fixed;left:50%;top:50%;z-index:100000;transform:translate(-50%,-50%);
 font:900 clamp(28px,5vw,56px)/1 Archivo,"Helvetica Neue",sans-serif;letter-spacing:-.02em;color:#f4f4f2;pointer-events:none;
 background:linear-gradient(transparent 62%,#ffd400 0);padding:0 .1em;transition:opacity .25s}
html.fx-in.fx-go::before{opacity:0}
html.fx-leave::before{opacity:0;animation:fxFade .2s .2s forwards}@keyframes fxFade{to{opacity:1}}
.btn,.lp-b{position:relative;overflow:hidden;transition:transform .16s ease,box-shadow .16s ease,background-color .2s,color .2s}
.btn:hover,.lp-b:hover{transform:translate(-2px,-2px);box-shadow:4px 4px 0 var(--fx-sh,#111)}
.btn:active,.lp-b:active{transform:translate(1px,1px);box-shadow:0 0 0 var(--fx-sh,#111)}
.trial,.lp-hero,.lp-cta,#works,.kgz,#promo .pm-v{--fx-sh:#ffd400}
.fx-rip{position:absolute;border-radius:50%;pointer-events:none;transform:translate(-50%,-50%) scale(0);opacity:.5;background:currentColor;mix-blend-mode:difference;animation:fxRip .55s ease-out forwards}
@keyframes fxRip{to{transform:translate(-50%,-50%) scale(1);opacity:0}}
.fx-stamp{position:fixed;z-index:99998;width:46px;height:46px;margin:-23px 0 0 -23px;pointer-events:none;border:3px solid #c4001d;border-radius:50%;opacity:.0;animation:fxStamp .45s ease-out forwards}
@keyframes fxStamp{0%{opacity:.75;transform:scale(.4) rotate(-12deg)}100%{opacity:0;transform:scale(1.25) rotate(-12deg)}}
dialog[open]{animation:fxDlg .42s cubic-bezier(.2,.8,.2,1)}
@keyframes fxDlg{from{clip-path:circle(0% at 50% 50%);opacity:.4}to{clip-path:circle(150% at 50% 50%);opacity:1}}
dialog[open]::backdrop{animation:fxBd .3s ease}@keyframes fxBd{from{opacity:0}}
.wy-p.on,.pz .pc.on,.pf-o,.pf-r,.sv-txt,.wmain{animation:fxIn .38s ease both}
@keyframes fxIn{from{opacity:0;transform:translateY(8px)}}
.pf-o button{transition:transform .15s,background-color .15s,color .15s}.pf-o button:hover{transform:translateX(4px)}
@media(prefers-reduced-motion:reduce){.btn,.lp-b{transition:none}.btn:hover,.lp-b:hover{transform:none}dialog[open],.wy-p.on,.pz .pc.on,.pf-o,.pf-r,.sv-txt,.wmain{animation:none}}
`;
const st=document.createElement('style');st.id='fx-css';st.textContent=css;(document.head||D).appendChild(st);
function base(){const s=document.currentScript&&document.currentScript.getAttribute('src')||'js/fx.js';return s.replace(/js\/fx\.js.*$/,'')}

/* 効果音は廃止（2026-12-22）。演出（見た目）のみ。 */
const play=()=>{};
function addToggle(){}

/* ---- クリック演出 ---- */
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.btn,.lp-b');if(!el||RM)return;const r=el.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,sp=document.createElement('span');sp.className='fx-rip';sp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;el.appendChild(sp);setTimeout(()=>sp.remove(),600)},{passive:true});
document.addEventListener('click',e=>{
 const t=e.target.closest('a,button,summary,[role=tab],label');if(!t)return;
 if(t.matches('[data-trial],[data-pf],[data-price],[data-circle],[data-kgz],[data-faq],[data-g],[data-prod]')){play('open');return}
 if(t.matches('[data-pfgo],.lim,[type=submit]')||t.closest('#trf')&&t.type==='submit'){play('stamp');if(!RM){const m=document.createElement('i');m.className='fx-stamp';m.style.left=e.clientX+'px';m.style.top=e.clientY+'px';document.body.appendChild(m);setTimeout(()=>m.remove(),500)}return}
 if(t.matches('[role=tab],[data-wt],[data-ps],.pf-back,summary'))return play('tick');
 play('tap')},true);

/* ---- ページ遷移 ---- */
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const a=e.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
 const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;
 if(u.pathname===location.pathname&&u.search===location.search)return; // 同じページ内のリンクはそのまま
 if(RM)return;e.preventDefault();play('page');try{sessionStorage.setItem('fx-nav','1')}catch(_){}D.classList.remove('fx-in','fx-go');D.classList.add('fx-leave');setTimeout(()=>{location.href=u.href},430)});
addEventListener('pageshow',ev=>{if(ev.persisted)D.classList.remove('fx-leave','fx-in','fx-go')});

const ready=()=>{addToggle();if(D.classList.contains('fx-in'))requestAnimationFrame(()=>requestAnimationFrame(()=>{D.classList.add('fx-go');setTimeout(()=>D.classList.remove('fx-in','fx-go'),700)}))};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
})();
