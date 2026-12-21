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

/* ---- 効果音（Web Audio）：設計室の音 ----
   すべて実物の音の成り立ちから合成：鉛筆と机（木の共鳴）、紙（ざらつきとしわ）、はんこ（ゴムと紙の重み）、製図定規（硬い木のカチ） */
let ac=null,on=true;try{on=localStorage.getItem('fx-sound')!=='off'}catch(e){}
const ctx=()=>{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A()}if(ac.state==='suspended')ac.resume();return ac};
const R=(a,b)=>a+Math.random()*(b-a);
function buf(c,dur,fn){const n=Math.max(1,c.sampleRate*dur|0),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),sr=c.sampleRate;fn(d,sr,n);return b}
function out(c,b,vol,dest,t0){const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=vol;s.connect(g).connect(dest||c.destination);s.start(t0||c.currentTime);return s}
/* 木の共鳴（モーダル合成）：非整数倍音を短く減衰 */
function wood(d,sr,n,f0,ratios,decs,amps){for(let k=0;k<ratios.length;k++){const f=f0*ratios[k],w=2*Math.PI*f/sr,dc=Math.exp(-1/(decs[k]*sr)),ph=Math.random()*6.28;let a=amps[k];for(let i=0;i<n;i++){d[i]+=a*Math.sin(w*i+ph);a*=dc}}}
/* 紙のざらつき：ノイズを粒（しわ）で揺らす */
function paper(d,sr,n,env,grain){let lp=0,hp=0,prev=0;for(let i=0;i<n;i++){const t=i/n;let x=Math.random()*2-1;if(Math.random()<grain)x*=R(3,7);lp+=(x-lp)*.55;hp=lp-prev;prev=lp;d[i]+=hp*env(t)}}
const SFX={
 /* 鉛筆で机をコツ */
 tap(c,dest,t){t=t||c.currentTime;const f0=R(1080,1260);out(c,buf(c,.09,(d,sr,n)=>{wood(d,sr,n,f0,[1,2.31,3.87,5.9],[.022,.012,.007,.004],[.5,.28,.16,.08]);for(let i=0;i<sr*.002;i++)d[i]+=(Math.random()*2-1)*.5*(1-i/(sr*.002))}),.22,dest,t)},
 /* 紙をさっと広げる＋木の小さな合図 */
 open(c,dest,t){t=t||c.currentTime;out(c,buf(c,.26,(d,sr,n)=>paper(d,sr,n,x=>Math.sin(Math.PI*Math.min(1,x*1.4))*Math.pow(1-x,1.5),.02)),.26,dest,t);
  const f0=R(620,700);out(c,buf(c,.16,(d,sr,n)=>wood(d,sr,n,f0,[1,2.57,4.21],[.05,.025,.012],[.45,.22,.1])),.2,dest,t+.06)},
 /* はんこ：ゴムが紙に沈む低い音＋離すときの小さな音 */
 stamp(c,dest,t){t=t||c.currentTime;out(c,buf(c,.2,(d,sr,n)=>{let ph=0;for(let i=0;i<n;i++){const x=i/sr,f=150*Math.exp(-x*18)+58;ph+=2*Math.PI*f/sr;d[i]=Math.sin(ph)*Math.exp(-x*26)*.9}paper(d,sr,Math.min(n,sr*.03|0),x=>1-x,.0)}),.38,dest,t);
  out(c,buf(c,.05,(d,sr,n)=>{paper(d,sr,n,x=>Math.pow(1-x,3),.05);wood(d,sr,n,R(1700,1900),[1,2.4],[.006,.003],[.15,.06])}),.18,dest,t+.12)},
 /* 紙を1枚めくる */
 page(c,dest,t){t=t||c.currentTime;out(c,buf(c,.46,(d,sr,n)=>{paper(d,sr,n,x=>Math.pow(Math.sin(Math.PI*x),1.6)*(.6+.4*Math.sin(x*18)),.035);let s=0;for(let i=0;i<n;i++){s+=(d[i]-s)*(.08+.5*i/n);d[i]=s*1.6}}),.3,dest,t)},
 /* 製図定規のカチ */
 tick(c,dest,t){t=t||c.currentTime;out(c,buf(c,.04,(d,sr,n)=>{wood(d,sr,n,R(2600,2900),[1,1.93,3.1],[.006,.004,.002],[.4,.2,.1])}),.2,dest,t)}
};


/* ---- 本物の楽器の録音（VCSL・CC0）：木魚系ウッドブロック、クラベス、マリンバ、フレームドラム、シェイカー ---- */
const SND_BASE=(function(){try{const s=document.currentScript&&document.currentScript.src;return s?s.replace(/js\/fx\.js.*$/,'snd/'):'snd/'}catch(e){return 'snd/'}})();
const SAMPLES=['wood1','wood2','wood3','claves','marimba-g4','marimba-c4','drum','shaker','shaker-flick'];
const SB={};let sbLoading=null;
function loadSamples(c){if(sbLoading)return sbLoading;sbLoading=Promise.all(SAMPLES.map(n=>fetch(SND_BASE+n+'.mp3').then(r=>r.arrayBuffer()).then(a=>new Promise((ok,ng)=>c.decodeAudioData(a,ok,ng))).then(b=>{SB[n]=b}).catch(()=>{})));return sbLoading}
function hit(c,name,vol,rate,when,dest){const b=SB[name];if(!b)return false;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate||1;g.gain.value=vol;s.connect(g).connect(dest||c.destination);s.start((when!=null?when:c.currentTime));return true}
const INST={
 tap(c,d,t){t=t==null?c.currentTime:t;return hit(c,Math.random()<.5?'wood1':'wood2',.55,R(.96,1.06),t,d)},
 tick(c,d,t){t=t==null?c.currentTime:t;return hit(c,'claves',.32,R(1.12,1.2),t,d)},
 open(c,d,t){t=t==null?c.currentTime:t;const a=hit(c,'marimba-c4',.42,1,t,d);hit(c,'marimba-g4',.38,1,t+.085,d);return a},
 stamp(c,d,t){t=t==null?c.currentTime:t;const a=hit(c,'drum',.75,R(.95,1.03),t,d);hit(c,'wood3',.2,.9,t+.005,d);return a},
 page(c,d,t){t=t==null?c.currentTime:t;const a=hit(c,'shaker',.5,R(.97,1.05),t,d);hit(c,'marimba-g4',.18,.75,t+.12,d);return a}
};
window.AUFX={SFX,INST,SB,loadSamples};
['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{if(!on)return;const c=ctx();if(c)loadSamples(c)},{once:true,passive:true,capture:true}));
const play=k=>{if(!on)return;try{const c=ctx();if(!c)return;loadSamples(c);if(!INST[k](c))SFX[k](c)}catch(e){}};

/* ---- 音のオン・オフ ---- */
function addToggle(){if(document.getElementById('fx-snd'))return;const b=document.createElement('button');b.id='fx-snd';b.type='button';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label','効果音のオン・オフ');b.title='効果音のオン・オフ';
 b.innerHTML='<svg class="on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg><svg class="off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
 b.addEventListener('click',e=>{e.stopPropagation();on=!on;b.setAttribute('aria-pressed',on);try{localStorage.setItem('fx-sound',on?'on':'off')}catch(_){}if(on)play('tick')});document.body.appendChild(b)}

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
