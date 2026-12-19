// ACTION U CONCEPT WORKS — shared behaviour. Design lives in each work's style.css; only mechanics live here.
// Markup hooks (all optional):
//   [data-reveal]                     fade/slide in when visible (.is-in added)
//   [data-menu-toggle] + #menu        mobile menu (aria-expanded, .is-open)
//   [data-filter-group] button[data-filter] + [data-cat]   filter cards ("all" shows every card)
//   [role=tablist] button[role=tab][aria-controls]         tabs
//   [data-modal-open="#id"] + dialog#id                    modal (native <dialog>)
//   [data-lang-toggle="ja|en"] + elements with data-ja / data-en  language switch (markup text = <html lang>)
//   [data-demo]                       shows the demo notice instead of doing anything
(()=>{
 const $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

 // concept banner + footer note (same on every work)
 const back=document.body.dataset.back||'../index.html';
 document.body.insertAdjacentHTML('afterbegin',`<div class="au-banner" role="note"><span>ACTION U CONCEPT WORK — 架空ブランドのWebサイト制作例</span><span class="au-bl"><button type="button" class="au-why" aria-haspopup="dialog">なぜ、このデザイン？</button><a href="${back}">ACTION Uに戻る →</a></span></div>`);

 // design note: why this color / type / layout / photo / motion (data in #au-note)
 document.querySelector('.au-why').addEventListener('click',()=>{
  let d=document.getElementById('au-why');
  if(!d){const el=document.getElementById('au-note');if(!el)return;const n=JSON.parse(el.textContent);
   const esc=t=>t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
   document.body.insertAdjacentHTML('beforeend',`<dialog id="au-why" class="au-why-d" aria-labelledby="au-why-h"><div class="au-why-in">
    <p class="au-why-k">ACTION U — DESIGN NOTE</p><h2 id="au-why-h">美しさには、理由がある。</h2>
    <p class="au-why-q"><b>想定した課題</b>${esc(n.q)}</p>
    <ol>${n.r.map(r=>`<li><span>${esc(r[0])}</span><b>${esc(r[1])}</b><p>${esc(r[2])}</p></li>`).join('')}</ol>
    <p class="au-why-f">※ 架空ブランドを題材にした自主制作です。</p>
    <button type="button" class="au-why-x" aria-label="閉じる">閉じる ×</button></div></dialog>`);
   d=document.getElementById('au-why');
   d.querySelector('.au-why-x').addEventListener('click',()=>d.close());
   d.addEventListener('click',e=>{if(e.target===d)d.close()})}
  d.showModal()});
 document.body.insertAdjacentHTML('beforeend',`<div class="au-foot" role="note"><p>本サイトは、ACTION UがWebデザインおよび技術の紹介を目的として制作した架空ブランドのデモサイトです。実際の商品販売、予約、サービス提供、お問い合わせの受付は行っておりません。</p><p>Designed &amp; Developed by ACTION U.</p></div>`);

 // reveal
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
 $$('[data-reveal]').forEach(el=>RM?el.classList.add('is-in'):io.observe(el));

 // mobile menu
 const mt=document.querySelector('[data-menu-toggle]'),menu=document.getElementById('menu');
 if(mt&&menu){const set=o=>{mt.setAttribute('aria-expanded',o);menu.classList.toggle('is-open',o);document.documentElement.style.overflow=o?'hidden':''};
  mt.addEventListener('click',()=>set(mt.getAttribute('aria-expanded')!=='true'));
  menu.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})}

 // filters
 $$('[data-filter-group]').forEach(g=>{const target=document.querySelector(g.dataset.filterGroup);
  g.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;const f=b.dataset.filter;
   $$('[data-filter]',g).forEach(x=>x.setAttribute('aria-pressed',x===b));
   $$('[data-cat]',target).forEach(c=>{const show=f==='all'||c.dataset.cat.split(' ').includes(f);c.hidden=!show})})});

 // tabs
 $$('[role=tablist]').forEach(tl=>{const tabs=$$('[role=tab]',tl);
  const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on})};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();sel(n)}})});
  sel(tabs.find(t=>t.getAttribute('aria-selected')==='true')||tabs[0])});

 // modal
 $$('[data-modal-open]').forEach(b=>b.addEventListener('click',()=>{const d=document.querySelector(b.dataset.modalOpen);if(d&&d.showModal)d.showModal()}));
 $$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-modal-close]'))d.close()}));

 // language: put the other language in data-ja / data-en; the markup text is kept as the current language
 const lt=$$('[data-lang-toggle]'),cur=(document.documentElement.lang||'ja').slice(0,2);
 $$('[data-ja],[data-en]').forEach(el=>{if(el.dataset[cur]==null)el.dataset[cur]=el.innerHTML});
 const setLang=l=>{document.documentElement.lang=l;$$('[data-ja],[data-en]').forEach(el=>{const v=el.dataset[l];if(v!=null)el.innerHTML=v});lt.forEach(b=>b.setAttribute('aria-pressed',b.dataset.langToggle===l))};
 lt.forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.langToggle)));
 lt.forEach(b=>b.setAttribute('aria-pressed',b.dataset.langToggle===cur));

 // demo notice
 let toast;
 $$('[data-demo]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();
  if(!toast){toast=document.createElement('div');toast.className='au-toast';toast.setAttribute('role','status');document.body.appendChild(toast)}
  toast.textContent='これはACTION Uの制作例（デモ）です。実際の予約・購入・お問い合わせは受け付けていません。';toast.classList.add('is-on');
  clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('is-on'),3200)}));
})();
