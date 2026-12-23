/* ACTION U — 場面に置く動画ボタンと、ポップアップの動画プレイヤー */
(function(){
  var base=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/js\/mv\.js.*$/,''):''})();
  var V=[null,
    ['不安','ホームページ、頼むのこわくない？',34],
    ['解決','だから、先につくります。無料で。',39],
    ['強み','なんでこんなに安いの？',39],
    ['制作の流れ','申し込みから完成まで、6ステップ。',41],
    ['プラン','あなたのホームページ、どれにする？',28],
    ['よくあるお悩み','ホームページの、よくあるお悩み3つ',38],
    ['神楽坂','神楽坂のお店は、制作費3万円',34],
    ['サークル割引','サークルは制作費0円、月2,500円から',39],
    ['学生同士だから','学生同士だから、安心。',30],
    ['よくある質問','よくある質問に、答えます',30],
    ['ひとつのプラン','プランはひとつ。15万円で全力で。',37],
    ['ACTION Uとは','ACTION Uって、どんなチーム？',32],
    ['見比べ方','3つのデザイン案の見比べ方',35],
    ['公開後の更新','公開したあとの更新',31],
    ['プラン診断','1分でプラン診断の使い方',28]];
  // 見終わったあとに勧める「次の1本」
  var NEXT={1:2,2:4,3:11,4:13,5:15,6:2,7:14,8:9,9:2,10:4,11:3,12:2,13:10,14:7,15:5};
  var TOP=!!document.getElementById('dlg');
  var css=document.createElement('style');css.textContent=
  '.vb{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:10px;padding:5px 14px 5px 5px;border:2px solid #111;border-radius:999px;background:#fffdf6;color:#111;box-shadow:3px 3px 0 #111;font:800 14px/1.25 "Noto Sans JP",sans-serif;transition:transform .15s,box-shadow .15s;vertical-align:middle;max-width:100%}'+
  '.vb:hover,.vb:focus-visible{transform:translate(-2px,-2px);box-shadow:5px 5px 0 #111}.vb:focus-visible{outline:3px solid #1fc8e8;outline-offset:3px}'+
  '.vb i{position:relative;flex:0 0 auto;width:30px;height:44px;border-radius:999px 999px 999px 999px;overflow:hidden;border:1.5px solid #111;background:#f4efe4 center/cover}'+
  '.vb i::after{content:"▶";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:12px;color:#111;background:rgba(255,212,0,.82);padding-left:2px}'+
  '.vb b{display:block;font-weight:900}.vb small{display:block;font-weight:700;font-size:11.5px;color:#555;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '.vb.d{background:#111;color:#fff;border-color:#f4f4f2;box-shadow:3px 3px 0 #ffd400}.vb.d small{color:#cfcfca}.vb.d i{border-color:#f4f4f2}'+
  '.vbs{display:flex;flex-wrap:wrap;gap:10px;align-items:center}'+
  '#mvd{padding:0;border:3px solid #111;border-radius:16px;background:#f4efe4 url('+base+'img/mat/paper.webp) 0 0/600px;width:min(940px,96vw);max-height:94dvh;overflow:auto;box-shadow:10px 10px 0 #111}'+
  '#mvd::backdrop{background:rgba(14,14,14,.72)}'+
  '#mvd .w{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);gap:22px;padding:20px}'+
  '#mvd video{display:block;height:min(74dvh,640px);aspect-ratio:9/16;border:2px solid #111;border-radius:12px;background:#000}'+
  '#mvd .s{display:flex;flex-direction:column;gap:12px;min-width:0}'+
  '#mvd .k{font:900 13px/1 Archivo,"Noto Sans JP",sans-serif;color:#e4002b;margin:4px 0 0}'+
  '#mvd h3{margin:0;font-size:24px;line-height:1.35;font-weight:900}'+
  '#mvd .x{position:absolute;top:10px;right:12px;width:40px;height:40px;border-radius:50%;border:2px solid #111;background:#fffdf6;font-size:20px;cursor:pointer}'+
  '#mvd .nx{display:none;border:2px dashed #111;border-radius:12px;padding:12px;background:#fff7cc}#mvd .nx.on{display:block}#mvd .nx p{margin:0 0 8px;font-weight:900;font-size:14px}'+
  '#mvd .ac{display:flex;flex-direction:column;gap:8px}#mvd .ac a,#mvd .ac button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:12px 16px;border:2px solid #111;border-radius:10px;font-weight:900;font-size:15px;background:#111;color:#fff}#mvd .ac .y{background:#ffd400;color:#111}'+
  '#mvd .lib p{margin:4px 0 6px;font-weight:900;font-size:13px}#mvd .lib ol{list-style:none;margin:0;padding:0 0 6px;display:flex;gap:8px;overflow-x:auto}'+
  '#mvd .lib button{all:unset;cursor:pointer;flex:0 0 58px;display:block;border:2px solid #111;border-radius:8px;overflow:hidden;position:relative;opacity:.8}#mvd .lib button.cur{outline:3px solid #e4002b;opacity:1}#mvd .lib img{display:block;width:100%;aspect-ratio:9/16;object-fit:cover}#mvd .lib span{position:absolute;left:3px;top:3px;background:#111;color:#fff;font:800 10px/1 Archivo,sans-serif;padding:2px 4px;border-radius:3px}'+
  '#mvd .cr{font-size:11.5px;color:#555;margin:0}'+
  '.ctas>.vb{justify-self:start;align-self:center}@media(min-width:901px){.hero .ctas{flex-wrap:nowrap;align-items:center}.hero .ctas>.vb small{display:none}.hero .ctas>.vb{padding:4px 14px 4px 4px;font-size:13px;box-shadow:2px 2px 0 #111}.hero .ctas>.vb i{width:26px;height:36px}}@media(min-width:901px) and (max-width:1300px){.hero .ctas>.vb{display:none}}.kgz-b{flex-wrap:wrap}@media(max-width:700px){.wy-a>.vb,.kgz-b>.vb,.camp>.vb{flex:1 1 100%;order:9}}#mvp{position:fixed;left:16px;bottom:16px;z-index:60;display:flex;align-items:center;gap:10px;padding:8px 40px 8px 8px;max-width:330px;background:#fffdf6;border:2px solid #111;border-radius:14px;box-shadow:5px 5px 0 #111;transform:translateY(140%);transition:transform .45s cubic-bezier(.2,.9,.2,1.2);cursor:pointer}'+
  '#mvp.on{transform:none}#mvp img{width:46px;height:82px;object-fit:cover;border-radius:8px;border:1.5px solid #111}#mvp b{display:block;font-size:14px;line-height:1.4}#mvp small{display:block;font-size:12px;color:#555;font-weight:700;margin-bottom:2px}'+
  '#mvp .c{all:unset;position:absolute;top:4px;right:6px;width:28px;height:28px;text-align:center;font-size:18px;line-height:28px;cursor:pointer}'+
  '@media(max-width:760px){#mvd .w{grid-template-columns:1fr;padding:14px;gap:12px}#mvd video{height:auto;width:100%;max-height:62dvh;margin:0 auto}#mvd h3{font-size:19px}#mvp{bottom:84px;left:10px;right:10px;max-width:none;padding:6px 36px 6px 6px}#mvp img{width:32px;height:56px}#mvp b{font-size:13px}}'+
  '@media(prefers-reduced-motion:reduce){#mvp{transition:none}}';
  document.head.appendChild(css);

  function src(n){return base+'video/shorts/actionu-short-'+n+'.mp4?v=6'}
  function poster(n){return base+'video/shorts/poster-'+n+'.jpg?v=6'}
  // 場面ボタンを描く： <button class="vb" data-mv="6" data-vlabel="任意の見出し"></button>
  function paint(){document.querySelectorAll('.vb[data-mv]:not([data-done])').forEach(function(b){var n=+b.dataset.mv,v=V[n];if(!v)return;b.dataset.done=1;b.type='button';
    b.innerHTML='<i style="background-image:url('+poster(n)+')"></i><span><b>'+(b.dataset.vlabel||'動画で見る')+'</b><small>'+v[0]+'・'+v[2]+'秒</small></span>';
    b.setAttribute('aria-label','動画を再生：'+v[1]+'（'+v[2]+'秒）')})}
  var d;
  function build(){d=document.createElement('dialog');d.id='mvd';d.setAttribute('aria-label','動画');
    var lib='';for(var i=1;i<V.length;i++)lib+='<li><button type="button" data-mvgo="'+i+'" aria-label="#'+i+' '+V[i][1]+'"><img src="'+poster(i)+'" alt="" loading="lazy"><span>'+i+'</span></button></li>';
    var cta=TOP?'<button type="button" class="y" data-pf>1分でプラン診断 →</button><button type="button" data-trial>無料で仮サイトを依頼する →</button>'
               :'<a class="y" href="'+base+'index.html#plan">1分でプラン診断 →</a><a href="'+base+'index.html#apply">無料で仮サイトを依頼する →</a>';
    d.innerHTML='<button class="x" type="button" aria-label="閉じる">×</button><div class="w"><video controls playsinline preload="metadata"></video><div class="s"><p class="k"></p><h3></h3>'+
      '<div class="nx"><p>次は、この動画がおすすめ</p><button class="vb" type="button"></button></div>'+
      '<div class="ac">'+cta+'</div><div class="lib"><p>ほかの動画（全15本）</p><ol>'+lib+'</ol></div>'+
      '<p class="cr">声：VOICEVOX:ずんだもん・VOICEVOX:四国めたん／BGM：ACTION U オリジナル（実楽器の録音 VCSL・CC0）／挿絵：ChatGPTで生成</p></div></div>';
    document.body.appendChild(d);
    d.querySelector('.x').onclick=function(){d.close()};
    d.addEventListener('click',function(e){if(e.target===d)d.close();if(e.target.closest('[data-pf],[data-trial]'))d.close()});
    d.addEventListener('close',function(){var v=d.querySelector('video');v.pause()});
    d.querySelector('video').addEventListener('ended',function(){d.querySelector('.nx').classList.add('on')});
  }
  function play(n){n=+n;if(!V[n])return;if(!d)build();var v=V[n],vid=d.querySelector('video');
    d.querySelector('.k').textContent='#'+n+' '+v[0]+'・'+v[2]+'秒';d.querySelector('h3').textContent=v[1];
    vid.src=src(n);vid.poster=poster(n);
    var nx=d.querySelector('.nx'),nb=nx.querySelector('.vb');nx.classList.remove('on');nb.dataset.mv=NEXT[n];nb.removeAttribute('data-done');paint();
    d.querySelectorAll('[data-mvgo]').forEach(function(b){b.classList.toggle('cur',+b.dataset.mvgo===n)});
    var cur=d.querySelector('[data-mvgo="'+n+'"]');if(cur)cur.scrollIntoView({block:'nearest',inline:'center'});
    if(!d.open)d.showModal();var p=vid.play();if(p&&p.catch)p.catch(function(){});
    try{sessionStorage.setItem('au-mv-seen','1')}catch(e){}hidePop()}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-mv],[data-mvgo]');if(!b)return;e.preventDefault();play(b.dataset.mv||b.dataset.mvgo)});
  // トップだけ：ファーストビューを過ぎたら、小さなポップで1本だけすすめる
  var pop;function hidePop(){if(pop)pop.classList.remove('on')}
  function setupPop(){if(!TOP)return;var seen=false;try{seen=sessionStorage.getItem('au-mv-seen')==='1'||sessionStorage.getItem('au-mv-pop')==='x'}catch(e){}if(seen)return;
    pop=document.createElement('div');pop.id='mvp';pop.setAttribute('role','button');pop.tabIndex=0;pop.setAttribute('aria-label','動画を再生：ホームページ、頼むのこわくない？');
    pop.innerHTML='<img src="'+poster(1)+'" alt=""><div><small>▶ 34秒でわかる</small><b>ホームページ、頼むのこわくない？</b></div><button class="c" type="button" aria-label="閉じる">×</button>';
    document.body.appendChild(pop);
    pop.addEventListener('click',function(e){if(e.target.closest('.c')){e.stopPropagation();hidePop();try{sessionStorage.setItem('au-mv-pop','x')}catch(_){}return}play(1)});
    pop.addEventListener('keydown',function(e){if(e.key==='Enter')play(1)});
    var shown=false;function chk(){if(shown)return;var h=document.getElementById('top');var y=h?h.offsetHeight*0.7:500;if(scrollY>y&&!document.querySelector('dialog[open]')){shown=true;setTimeout(function(){pop.classList.add('on');setTimeout(hidePop,12000)},400);removeEventListener('scroll',chk)}}
    addEventListener('scroll',chk,{passive:true})}
  function init(){paint();setupPop();try{new MutationObserver(function(){if(document.querySelector('.vb[data-mv]:not([data-done])'))paint()}).observe(document.body,{childList:true,subtree:true})}catch(e){}if(location.hash.indexOf('#mv')===0){var n=location.hash.slice(3);if(V[+n])play(n)}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.auMV={play:play,paint:paint};
})();
