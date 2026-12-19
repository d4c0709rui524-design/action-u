(()=>{
 const $=s=>document.querySelector(s),yen=n=>'¥'+Math.round(n).toLocaleString('ja-JP');
 // 03 — same words, three designs
 const WHY={a:[['COLOR','黒と生成り、細い金の罫線。光を絞り、落ち着きを演出'],['TYPE','明朝体と広い字間。読む速度を落とし、言葉に重みを持たせる'],['SPACE','余白を大きく取り、情報を減らすことで格を感じさせる']],
  b:[['COLOR','温かいクリームと橙。柔らかな円で親しみを添える'],['TYPE','丸みのあるゴシック。声のトーンを近く、やさしくする'],['SPACE','角の丸いカードで包み、話しかけるような距離感に']],
  c:[['COLOR','深い黒と青、水色の発光線。精度と未来を感じさせる'],['TYPE','幾何学的なサンセリフと等幅。論理的で正確な印象に'],['SPACE','座標グリッドの上に配置し、構造そのものを見せる']]};
 const st=$('#stage'),w3=$('#why3'),tabs=[...document.querySelectorAll('[role=tab]')];
 const setV=v=>{st.dataset.v=v;tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.v===v));w3.innerHTML=WHY[v].map(([k,t])=>`<div><b>${k}</b>${t}</div>`).join('')};
 tabs.forEach((t,i)=>{t.onclick=()=>setV(t.dataset.v);t.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+(e.key==='ArrowRight'?1:2))%3];n.focus();setV(n.dataset.v)}}});setV('a');

 // 05 — same value, different perception (fictional businesses)
 const B=[
  {k:'寿司店',q:'どちらのお店に行ってみたいですか？',nm:'寿司店（架空）',item:'おまかせコース',price:'¥22,000',
   std:{bg:'#fff'},
   crf:`<div class="crf" style="background:#0f1411;color:#e2d3a8;display:grid;grid-template-rows:auto 1fr auto;padding:9%"><div style="display:flex;justify-content:space-between;font:400 10px 'IBM Plex Mono',monospace;letter-spacing:.2em;color:#a99a72"><span>EST. —</span><span>JP / EN</span></div><div style="display:flex;gap:10%;align-items:center;justify-content:center"><span style="writing-mode:vertical-rl;font:400 clamp(22px,3vw,40px)/1 'Hiragino Mincho ProN','Yu Mincho',serif;letter-spacing:.4em">鮨　静</span><span style="writing-mode:vertical-rl;font:400 11px/2 'Hiragino Mincho ProN',serif;letter-spacing:.3em;color:#bfae80">一貫に、季節をのせて。</span></div><div style="border-top:1px solid #c8a96a66;padding-top:12px;display:flex;justify-content:space-between;font:400 11px 'Hiragino Mincho ProN',serif;letter-spacing:.2em"><span>おまかせ</span><span>¥22,000</span></div></div>`,
   why:[['配色','黒と深緑に金をわずかに。光の量を抑え、静けさを先に伝える'],['余白','情報を3つに絞り、余白で「待つ時間」を表現'],['タイポグラフィ','縦組みの明朝体。和の所作とリズムを文字で再現'],['情報設計','価格は最後に小さく。体験の印象を先に置く']]},
  {k:'化粧品',q:'どちらの商品を手に取ってみたいですか？',nm:'スキンケア（架空）',item:'美容液 30ml',price:'¥6,600',
   crf:`<div class="crf" style="background:linear-gradient(160deg,#fbf3f4,#efe3e6);color:#7b5d67;display:grid;place-items:center;text-align:center;padding:8%"><div><div style="width:64px;height:120px;margin:0 auto 18px;border-radius:30px 30px 6px 6px;background:linear-gradient(90deg,#ffffffcc,#f3e2e6 40%,#fff 60%,#e9d4da);box-shadow:0 20px 40px #b48a9633"></div><div style="font:300 clamp(18px,2.2vw,28px) 'Space Grotesk',Arial,sans-serif;letter-spacing:.5em;padding-left:.5em">LUEUR</div><div style="font:400 11px/2 'Hiragino Sans',sans-serif;letter-spacing:.2em;margin-top:10px">光をまとう肌へ。<br>美容液 30ml　¥6,600</div></div></div>`,
   why:[['配色','淡いピンクと白。光と透明感を色で示す'],['写真','商品だけを中央に。周囲の情報を消して質感に集中させる'],['タイポグラフィ','細い欧文と広い字間で、繊細さと上質さを表現'],['情報設計','キャッチコピー → 商品 → 価格の順に、感情から理解へ']]},
  {k:'ホテル',q:'どちらに泊まってみたいですか？',nm:'ホテル（架空）',item:'スタンダードツイン 1泊',price:'¥38,000〜',
   crf:`<div class="crf" style="background:#241b15 url(img/p/closing.jpg) center/cover;color:#efe3cc"><div style="position:absolute;inset:0;background:linear-gradient(transparent 30%,#1a120ccc)"></div><div style="position:absolute;left:8%;right:8%;bottom:8%"><div style="font:400 10px 'IBM Plex Mono',monospace;letter-spacing:.3em;color:#c9b48c">A QUIET STAY</div><div style="font:400 clamp(22px,3vw,40px)/1.2 'Hiragino Mincho ProN',serif;letter-spacing:.12em;margin:10px 0 16px">時間を、<br>ほどく場所。</div><div style="display:flex;justify-content:space-between;border-top:1px solid #efe3cc55;padding-top:10px;font:400 11px 'Hiragino Mincho ProN',serif"><span>スタンダードツイン</span><span>¥38,000〜</span></div></div></div>`,
   why:[['写真','全面の空間写真で、滞在する前から体験を想像させる'],['配色','ブラウンと生成り。夜の照明のような温度'],['余白','文字を下部に集め、写真を主役にする'],['タイポグラフィ','明朝体のコピーで、非日常のゆっくりした時間を表現']]},
  {k:'アパレル',q:'どちらのブランドを覚えていたいですか？',nm:'ストリートブランド（架空）',item:'オーバーサイズ パーカー',price:'¥14,300',
   crf:`<div class="crf" style="background:#f2f2f0;color:#111"><div style="position:absolute;left:0;right:0;top:38%;height:22%;background:#111"></div><div style="position:absolute;left:6%;top:8%;font:700 clamp(46px,7vw,96px)/.78 'Space Grotesk',Arial,sans-serif;letter-spacing:-.08em;color:#ff2a2a">NO<br>RULE.</div><div style="position:absolute;right:8%;top:42%;width:34%;aspect-ratio:3/4;background:url(img/p/glass.jpg) center/cover;filter:grayscale(1) contrast(1.2)"></div><div style="position:absolute;left:6%;bottom:8%;font:500 11px 'IBM Plex Mono',monospace;letter-spacing:.1em">OVERSIZED HOODIE<br>¥14,300</div></div>`,
   why:[['タイポグラフィ','巨大で詰めた英字。ブランドの反骨を一言で刻む'],['配色','白・黒・赤の3色だけ。強いコントラストで記憶に残す'],['レイアウト','帯と写真をずらした非対称構成。整いすぎない緊張感'],['情報設計','商品情報は端に小さく。世界観を先に見せる']]},
  {k:'学習塾',q:'どちらの企業に相談してみたいですか？',nm:'個別指導塾（架空）',item:'中学生コース 週2回',price:'月額 ¥24,000',
   crf:`<div class="crf" style="background:#fff;color:#14316b;padding:8%;display:grid;grid-template-rows:auto 1fr auto"><div style="display:flex;justify-content:space-between;font:700 12px 'Hiragino Sans',sans-serif"><span>個別指導塾</span><span style="background:#ffd600;padding:2px 8px">無料体験</span></div><div style="position:relative;align-self:center"><div style="position:absolute;right:-6%;top:-30%;width:46%;aspect-ratio:1;border-radius:50%;background:#1f5fd6"></div><div style="position:absolute;right:20%;top:30%;width:16%;aspect-ratio:1;background:#ffd600;transform:rotate(12deg)"></div><div style="position:relative;font:900 clamp(22px,3vw,40px)/1.35 'Hiragino Sans',sans-serif">わかった、が<br>つづく場所。</div></div><div style="border-top:2px solid #14316b;padding-top:10px;display:flex;justify-content:space-between;font:700 12px 'Hiragino Sans',sans-serif"><span>中学生コース 週2回</span><span>月額 ¥24,000</span></div></div>`,
   why:[['配色','信頼の青と、ひらめきの黄色。真剣さと楽しさを両立'],['図形','円と四角の幾何学で、子供っぽくなりすぎない明るさ'],['タイポグラフィ','太いゴシックで、保護者にもまっすぐ届く言葉に'],['情報設計','コース・料金・体験案内を一画面で迷わず見つけられる']]}
 ];
 const biz=$('#biz'),cmp=$('#cmp'),ans=$('#ans'),q=$('#q');let bi=0;
 const stdHTML=b=>`<div class="std"><div class="nv"><b>${b.nm}</b><span>ホーム｜メニュー｜アクセス</span></div><div class="hd"><b>${b.nm}へようこそ</b><span>お気軽にお問い合わせください</span></div><div class="bd">${b.item}<br>${b.price}<br><span class="bt">詳しくはこちら</span></div></div>`;
 const render=()=>{const b=B[bi];q.textContent=b.q;ans.classList.remove('on');
  biz.querySelectorAll('button').forEach((x,i)=>x.setAttribute('aria-pressed',i===bi));
  cmp.innerHTML=`<button class="site" data-c="0" aria-pressed="false" aria-label="デザイン A を選ぶ">${stdHTML(b)}<span class="lbl">A</span></button><button class="site" data-c="1" aria-pressed="false" aria-label="デザイン B を選ぶ">${b.crf}<span class="lbl">B</span></button>`;
  cmp.querySelectorAll('.site').forEach(s=>s.onclick=()=>{cmp.querySelectorAll('.site').forEach(x=>x.setAttribute('aria-pressed',x===s));
   ans.innerHTML=`<p class="k" style="margin:0 0 6px"><b>あなたは ${s.dataset.c==='0'?'A':'B'} を選びました</b></p><p style="margin:0 0 16px;font-size:15px">どちらを選んでも正解です。掲載情報（${b.item}／${b.price}）は同じ。違いは、次の設計にあります。</p><table><tbody><tr><th>A</th><td>必要な情報を整理した標準的な構成。わかりやすく、どの業種にも使える汎用的なデザイン。</td></tr>${b.why.map(([k,t])=>`<tr><th>B — ${k}</th><td>${t}</td></tr>`).join('')}</tbody></table>`;ans.classList.add('on')})};
 biz.innerHTML=B.map(b=>`<button type="button">${b.k}</button>`).join('');
 biz.querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{bi=i;render()});render();

 // 06 — investment diagram
 const inv=$('#inv');if(inv){const cx=440,cy=310,R=230,L=[['ブランド認知','AWARENESS'],['商品への関心','INTEREST'],['顧客からの信頼','TRUST'],['お問い合わせ','INQUIRY'],['購買意欲','DESIRE'],['営業活動','SALES'],['採用活動','RECRUITING'],['長期的なブランド価値','LONG-TERM VALUE']];
  let h=`<circle class="rg" cx="${cx}" cy="${cy}" r="${R}"/><circle class="rg" cx="${cx}" cy="${cy}" r="${R*.6}"/><line class="rg" x1="${cx-R-40}" y1="${cy}" x2="${cx+R+40}" y2="${cy}"/><line class="rg" x1="${cx}" y1="${cy-R-40}" x2="${cx}" y2="${cy+R+40}"/>`;
  L.forEach(([j,e],i)=>{const a=-Math.PI/2+i*Math.PI/4,x=cx+R*Math.cos(a),y=cy+R*Math.sin(a),ax=Math.cos(a)>.2?'start':Math.cos(a)<-.2?'end':'middle',dx=Math.cos(a)*16,dy=Math.sin(a)*16+(Math.sin(a)>.5?14:Math.sin(a)<-.5?-8:4);
   h+=`<line x1="${cx+68*Math.cos(a)}" y1="${cy+68*Math.sin(a)}" x2="${x}" y2="${y}"/><circle cx="${x}" cy="${y}" r="5" style="fill:${['#ff3030','#ffd600','#25c9e8'][i%3]};stroke:none"/><text x="${x+dx}" y="${y+dy}" text-anchor="${ax}">${j}</text><text class="en2" x="${x+dx}" y="${y+dy+15}" text-anchor="${ax}">${e}</text>`});
  h+=`<circle cx="${cx}" cy="${cy}" r="68" style="fill:#111"/><text x="${cx}" y="${cy-2}" text-anchor="middle" style="fill:#fff;font:700 15px 'Space Grotesk',Arial,sans-serif">WEBSITE</text><text x="${cx}" y="${cy+18}" text-anchor="middle" style="fill:#bbb;font-size:11px">企業の玄関</text>`;
  inv.innerHTML=h}

 // 07 — mini calculator
 const mc=$('#mc');let yrs=3;
 const calc=()=>{const c=Math.max(0,+mc.value||0)*1e4;$('#o0').innerHTML=yen(c);$('#o1').innerHTML=yen(c/yrs);$('#o2').innerHTML=yen(c/yrs/12);$('#o3').innerHTML=yen(c/yrs/365)};
 if(mc){mc.oninput=calc;document.querySelectorAll('.yrs button').forEach(b=>b.onclick=()=>{yrs=+b.dataset.y;document.querySelectorAll('.yrs button').forEach(x=>x.setAttribute('aria-pressed',x===b));calc()});calc()}
})();
