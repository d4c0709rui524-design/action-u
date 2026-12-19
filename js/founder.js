(()=>{
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // 01 — scattered signs settle into one composition
 const box=document.getElementById('chaos'),W=document.getElementById('chaosW');
 if(box){
  const words=['SALE','24H','激安','NEW','OPEN','駐車場','¥980','本日限り','PARKING','CAFE','買取','歯科','English OK','50%OFF','カラオケ','ATM','整体','不動産','PIZZA','学習塾'];
  const pal=[['#ffe600','#111'],['#e60012','#fff'],['#0055b8','#fff'],['#111','#fff'],['#fff','#e60012'],['#00a040','#fff'],['#ff7a00','#111'],['#fff','#111']];
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const els=words.map((w,i)=>{const s=document.createElement('span');const c=pal[i%pal.length];s.textContent=w;
   const sz=12+rnd()*30;s.style.cssText=`background:${c[0]};color:${c[1]};font-size:${sz}px;font-family:${rnd()>.5?'"Hiragino Sans",sans-serif':'Impact,Arial Black,sans-serif'};border:${rnd()>.6?'2px solid #111':'0'}`;
   s.dataset.bg=c[0];s.dataset.fg=c[1];s.dataset.x=rnd();s.dataset.y=rnd();s.dataset.r=(rnd()-.5)*40;s.dataset.s=.8+rnd()*1.1;box.appendChild(s);return s});
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','wire');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
  svg.innerHTML='<path d="M0 18 Q30 26 60 14 T100 20"/><path d="M0 30 Q40 40 100 28"/><path d="M0 12 Q50 22 100 10"/>';box.prepend(svg);
  const lay=p=>{const bw=box.clientWidth,bh=box.clientHeight,cols=5,cw=bw/cols,rh=bh/4;
   els.forEach((e,i)=>{const ew=e.offsetWidth,eh=e.offsetHeight;
    const fs=Math.min(1.4,26/eh),x0=e.dataset.x*(bw-ew),y0=e.dataset.y*(bh-eh),gx=(i%cols)*cw+cw*.12,gy=Math.floor(i/cols)*rh+(rh-eh*fs)/2;
    const q=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,x=x0+(gx-x0)*q,y=y0+(gy-y0)*q,r=e.dataset.r*(1-q),s=e.dataset.s*(1-q)+fs*q;
    e.style.transformOrigin='0 0';e.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
    const done=q>.92;e.style.background=done?'transparent':e.dataset.bg;e.style.color=done?'#111':e.dataset.fg;e.style.borderColor=done?'transparent':'#111';e.style.fontFamily=done?'"Space Grotesk","Hiragino Sans",sans-serif':'';e.style.fontWeight=done?'500':'';e.style.boxShadow=done?'inset 0 -1px 0 #111':'none';});
   box.style.background=`rgb(${207+40*p},${207+40*p},${203+41*p})`;box.style.setProperty('--p',p)};
  const go=p=>lay(p);go(RM?1:0);
  const pr=()=>{const t=box.getBoundingClientRect().top,vh=innerHeight;return Math.min(1,Math.max(0,(vh*.85-t)/(vh*.7)))};let tk=0;addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;if(!RM)lay(pr())})}},{passive:true});addEventListener('resize',()=>lay(RM?1:pr()));
 }
 // 04 — one philosophy radiating to every touchpoint
 const rad=document.getElementById('rad');
 if(rad){const cx=380,cy=280,R=210,N=[['製品','PRODUCT'],['パッケージ','PACKAGE'],['店舗','STORE'],['広告','ADVERTISING'],['Webサイト','WEBSITE'],['顧客体験','EXPERIENCE']];
  let h=`<circle class="o" cx="${cx}" cy="${cy}" r="${R}"/><circle class="o" cx="${cx}" cy="${cy}" r="${R*.55}"/>`;
  N.forEach(([j,e],i)=>{const a=-Math.PI/2+i*Math.PI/3,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a);
   h+=`<line x1="${cx+60*Math.cos(a)}" y1="${cy+60*Math.sin(a)}" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r="34" style="fill:#fff"/><text x="${x}" y="${y+2}" text-anchor="middle">${j}</text><text class="e" x="${x}" y="${y+17}" text-anchor="middle">${e}</text>`});
  h+=`<circle cx="${cx}" cy="${cy}" r="60" style="fill:#111"/><text x="${cx}" y="${cy-2}" text-anchor="middle" style="fill:#fff;font-weight:700">理念</text><text class="e" x="${cx}" y="${cy+16}" text-anchor="middle" style="fill:#bbb">PHILOSOPHY</text><rect x="${cx-4}" y="${cy-48}" width="8" height="8" fill="#ff3030"/>`;
  rad.innerHTML=h}
})();
