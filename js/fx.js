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
#fx-snd{position:fixed;left:14px;bottom:14px;z-index:9000;width:42px;height:42px;border-radius:50%;border:1px solid #111;background:#fafaf8;color:#111;display:grid;place-items:center;cursor:pointer;box-shadow:2px 2px 0 #111;padding:0}
#fx-snd svg{width:20px;height:20px}#fx-snd[aria-pressed=false] .on{display:none}#fx-snd[aria-pressed=true] .off{display:none}
#fx-snd:focus-visible{outline:3px solid #1fc8e8;outline-offset:2px}
@media(max-width:900px){#fx-snd{bottom:84px;left:10px;width:38px;height:38px}}
@media(prefers-reduced-motion:reduce){.btn,.lp-b{transition:none}.btn:hover,.lp-b:hover{transform:none}dialog[open],.wy-p.on,.pz .pc.on,.pf-o,.pf-r,.sv-txt,.wmain{animation:none}}
`;
const st=document.createElement('style');st.id='fx-css';st.textContent=css;(document.head||D).appendChild(st);
function base(){const s=document.currentScript&&document.currentScript.getAttribute('src')||'js/fx.js';return s.replace(/js\/fx\.js.*$/,'')}

/* ---- 効果音（Web Audio） ---- */
let ac=null,on=true;try{on=localStorage.getItem('fx-sound')!=='off'}catch(e){}
const ctx=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A()}if(ac.state==='suspended')ac.resume();return ac};
function noise(c,dur){const b=c.createBuffer(1,Math.max(1,c.sampleRate*dur|0),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const s=c.createBufferSource();s.buffer=b;return s}
function tone(c,f,t0,dur,vol,type='sine'){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+.005);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+dur+.02)}
const SFX={
 tap(){const c=ctx();if(!c)return;const t=c.currentTime;const n=noise(c,.05),f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=2400;f.Q.value=1.2;g.gain.value=.12;n.connect(f).connect(g).connect(c.destination);n.start(t);tone(c,660,t,.09,.05,'triangle')},
 stamp(){const c=ctx();if(!c)return;const t=c.currentTime;const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(70,t+.12);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.18);const n=noise(c,.04),f=c.createBiquadFilter(),g2=c.createGain();f.type='lowpass';f.frequency.value=1200;g2.gain.value=.08;n.connect(f).connect(g2).connect(c.destination);n.start(t)},
 open(){const c=ctx();if(!c)return;const t=c.currentTime;tone(c,784,t,.22,.045);tone(c,1175,t+.07,.3,.04)},
 page(){const c=ctx();if(!c)return;const t=c.currentTime;const n=noise(c,.42),f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(3200,t+.38);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.09,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+.42);n.connect(f).connect(g).connect(c.destination);n.start(t)},
 tick(){const c=ctx();if(!c)return;tone(c,1320,c.currentTime,.05,.03,'square')}
};
const play=k=>{if(on)try{SFX[k]()}catch(e){}};

/* ---- 音のオン・オフ ---- */
function addToggle(){if(document.getElementById('fx-snd'))return;const b=document.createElement('button');b.id='fx-snd';b.type='button';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','効果音のオン・オフ');b.title='効果音のオン・オフ';
 b.innerHTML='<svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg><svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
 b.addEventListener('click',e=>{e.stopPropagation();on=!on;b.setAttribute('aria-pressed',on);try{localStorage.setItem('fx-sound',on?'on':'off')}catch(_){}if(on)SFX.tick()});document.body.appendChild(b)}

/* ---- クリック演出 ---- */
document.addEventListener('pointerdown',e=>{const el=e.target.closest('.btn,.lp-b');if(!el||RM)return;const r=el.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,sp=document.createElement('span');sp.className='fx-rip';sp.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left}px;top:${e.clientY-r.top}px`;el.appendChild(sp);setTimeout(()=>sp.remove(),600)},{passive:true});
document.addEventListener('click',e=>{if(e.target.closest('#fx-snd'))return;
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
