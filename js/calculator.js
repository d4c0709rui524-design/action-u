(()=>{
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const fmt=(n,d=0)=>n==null||!Number.isFinite(n)?'—':n.toLocaleString('ja-JP',{maximumFractionDigits:d,minimumFractionDigits:0});
 const yen=(n,d=0)=>n==null||!Number.isFinite(n)?'—':`${fmt(n,d)}<small>円</small>`;
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

 // industries: labels and units only — no industry averages are shown
 const IND={
  other:{n:'その他',cust:'顧客',u:'人',profit:'顧客1人あたりの限界利益',ph:'売上から原価などを引いた、1人あたりに残る利益',inq:'お問い合わせ率',close:'お問い合わせからの成約率',deal:'成約1件あたりの限界利益'},
  food:{n:'飲食店',cust:'来店組',u:'組',profit:'1組あたりの限界利益',ph:'客単価から食材費などを引いた1組あたりの利益。リピートを見込む場合は来店回数分を含めて入力',inq:'予約率（訪問のうち予約に至る割合）',close:'予約から来店に至る割合',deal:'1組あたりの限界利益'},
  salon:{n:'美容室・サロン',cust:'新規顧客',u:'人',profit:'顧客1人あたりの限界利益',ph:'施術単価と継続来店を踏まえた、1人あたりに残る利益',inq:'新規予約率',close:'予約から来店に至る割合',deal:'顧客1人あたりの限界利益'},
  hotel:{n:'ホテル・旅館',cust:'直接予約',u:'件',profit:'直接予約1件あたりの限界利益',ph:'宿泊単価から原価を引いた利益。予約サイトの手数料が不要になる分も考慮して入力',inq:'直接予約の申込率',close:'申込から宿泊に至る割合',deal:'予約1件あたりの限界利益'},
  school:{n:'学習塾・教育',cust:'入塾者',u:'人',profit:'生徒1人あたりの限界利益',ph:'月謝×平均継続期間から、教材費・人件費などを引いた利益',inq:'体験・資料請求の申込率',close:'体験から入塾に至る割合',deal:'生徒1人あたりの限界利益'},
  estate:{n:'不動産',cust:'成約',u:'件',profit:'成約1件あたりの限界利益',ph:'仲介手数料などから経費を引いた1件あたりの利益',inq:'お問い合わせ率',close:'お問い合わせからの成約率',deal:'成約1件あたりの限界利益'},
  b2b:{n:'製造業・BtoB',cust:'新規取引',u:'件',profit:'1件あたりの受注利益',ph:'1件の受注で得られる粗利。継続取引を見込む場合はその期間分',inq:'お問い合わせ率',close:'商談からの受注率',deal:'1件あたりの受注利益'},
  ec:{n:'アパレル・EC',cust:'購入',u:'件',profit:'1購入あたりの限界利益',ph:'平均購入単価から原価・送料・決済手数料を引いた利益',inq:'購入率',close:'カート投入から購入に至る割合',deal:'1購入あたりの限界利益'},
  recruit:{n:'採用サイト',cust:'採用',u:'人',profit:'採用1人あたりに抑えられる採用費',ph:'求人広告や紹介会社に支払っていた1人あたりの費用のうち、自社サイト経由で不要になる金額',inq:'応募率',close:'応募から採用に至る割合',deal:'採用1人あたりに抑えられる採用費'}
 };
 // fields: key,label,unit,min,max,step,default,mode,help
 const F=[
  ['cost','Webサイト制作費用','万円',0,500,1,70,'s','お見積もり、または検討中の金額（万円単位）'],
  ['years','想定使用年数','年',1,10,1,3,'s','Webサイトを使う期間の想定'],
  ['visits','月間訪問数','回',0,100000,100,1000,'s','アクセス解析の「セッション数」など。訪問者数とは異なります'],
  ['profit','__profit','円',0,2000000,1000,50000,'s','__ph'],
  ['rateNow','現在の__inq','%',0,20,.1,1,'d','訪問のうち、行動につながっている割合'],
  ['rateAfter','改善後の__inq（仮定）','%',0,20,.1,1,'d','初期値は現在と同じ。上げても下げても試算できます'],
  ['close','__close','%',0,100,1,20,'d',''],
  ['maint','月額保守費用','円',0,200000,1000,0,'d','わからなければ0のままで構いません'],
  ['update','年間更新費用','円',0,2000000,10000,0,'d','ページ追加・写真差し替えなど']
 ];
 const DEF=Object.fromEntries(F.map(f=>[f[0],f[6]]));
 let S={...DEF},ind='other',mode='simple';
 const L=s=>s.replace('__profit',IND[ind].profit).replace('__ph',IND[ind].ph).replace('__inq',IND[ind].inq).replace('__close',IND[ind].close);

 // setup UI
 $('#ind').innerHTML=Object.entries(IND).map(([k,v])=>`<button type="button" data-i="${k}" aria-pressed="${k===ind}">${v.n}</button>`).join('');
 const drawFields=()=>{
  const g=[['STEP 01','費用と期間',['cost','years']],['STEP 02','訪問と利益',['visits','profit']],['STEP 03','行動の割合',['rateNow','rateAfter','close'],'d'],['STEP 04','運用費用',['maint','update'],'d']];
  $('#steps').innerHTML=g.filter(x=>mode==='detail'||x[3]!=='d').map(([n,t,ks])=>`<div class="stp"><h3>${n} <span>${t}</span></h3>${ks.map(k=>{const f=F.find(x=>x[0]===k);return`<div class="f"><label for="f-${k}">${L(f[1])}${f[6]===S[k]&&k!=='years'?'<span class="tag">仮定値</span>':''}</label><span class="iv"><input type="number" id="f-${k}" data-k="${k}" value="${S[k]}" min="${f[3]}" step="${f[5]}" inputmode="decimal"><span class="u">${f[2]}</span></span><input type="range" data-k="${k}" min="${f[3]}" max="${f[4]}" step="${f[5]}" value="${Math.min(f[4],S[k])}" aria-label="${L(f[1])}（スライダー）">${f[8]?`<span class="help">${L(f[8])}</span>`:''}</div>`}).join('')}</div>`).join('');
  $$('#steps input').forEach(el=>el.addEventListener('input',()=>{const k=el.dataset.k;let v=el.value===''?0:Number(el.value);if(!Number.isFinite(v)||v<0)v=0;if(k==='years')v=Math.max(1,Math.round(v));S[k]=v;
   $$(`#steps input[data-k="${k}"]`).forEach(o=>{if(o!==el)o.value=v});const tg=el.closest('.f').querySelector('.tag');if(tg&&v!==DEF[k])tg.remove();update()}));
 };
 $('#ind').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ind=b.dataset.i;$$('#ind button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawFields();drawSims();update()});
 $('#mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;$$('#mode button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawFields();drawSims();update()});
 $('#reset').onclick=()=>{S={...DEF};cmpRows=[...CMP0];plans=JSON.parse(JSON.stringify(PL0));drawFields();drawSims();update()};

 // comparison rows & plans
 const CMP0=[{l:'Web広告費（例）',a:100000,t:'m'}];let cmpRows=[...CMP0];
 const PL0=[{n:'プランB',i:0,m:0,s:0,d:0,u:0},{n:'プランC',i:0,m:0,s:0,d:0,u:0}];let plans=JSON.parse(JSON.stringify(PL0));

 const sim=(no,id,en,jp,copy,body,fx,warn)=>`<section class="sim${no%2?'':' paper'}" id="${id}" aria-labelledby="${id}-h"><div class="wrap"><div class="hd"><div><span class="no" aria-hidden="true">0${no}</span><p class="k"><b>SIMULATOR 0${no}｜${en}</b></p><h2 class="jh2" id="${id}-h" style="margin-top:12px">${jp}</h2></div><div><p class="lead" style="margin:0">${copy}</p></div></div>${body}${warn?`<p class="warn">${warn}</p>`:''}<details class="fx"><summary>計算式を見る</summary><pre>${fx}</pre></details></div></section>`;
 const drawSims=()=>{const I=IND[ind];let h='';
  h+=sim(1,'s1','TIME VALUE','企業の玄関に、1日いくらかけますか？','使用期間から制作費用を考えます。総額と、期間で割った金額を同時に表示します。',`<div class="res" id="r1"></div>`,'年間費用 = 制作費用 ÷ 使用年数\n月間費用 = 制作費用 ÷ 使用年数 ÷ 12\n1日あたり = 制作費用 ÷ 使用年数 ÷ 365\n1時間あたり = 制作費用 ÷ 使用年数 ÷ 365 ÷ 24','費用を期間で按分した参考値です。実際の支払方法や投資効果を示すものではありません。');
  h+=sim(2,'s2','BREAK-EVEN POINT','あと何人のお客様に出会えれば、この投資は回収できるのでしょうか。',`${I.profit}をもとに、制作費用の回収に必要な追加の${I.cust}数を計算します。売上（客単価）ではなく、利益で計算します。`,`<div class="res" id="r2"></div>`,`投資総額 = 制作費用${mode==='detail'?' ＋（月額保守費用×12 ＋ 年間更新費用）× 使用年数':''}\n必要追加${I.cust}数 = 投資総額 ÷ ${I.profit}（整数に切り上げ）\n年間平均 = 必要数 ÷ 使用年数\n月間平均 = 年間平均 ÷ 12`,'制作によって追加の顧客を獲得できることを保証するものではありません。費用回収に必要な条件を示す計算です。');
  h+=sim(3,'s3','COST PER VISIT','あなたの企業を訪れる一人ひとりに、どのような第一印象を届けたいですか。','Webサイトへの訪問1回あたりに換算した制作費用です。訪問数（セッション）は同じ人の複数回の訪問を含むため、訪問者数とは異なります。',`<div class="res" id="r3"></div>`,'年間訪問数 = 月間訪問数 × 12\n累計訪問数 = 月間訪問数 × 12 × 使用年数\n1訪問あたりの制作費用 = 制作費用 ÷ 累計訪問数','');
  h+=sim(4,'s4','THE INVISIBLE COST','制作費用だけでは見えない、改善の価値。',`現在と改善後の${I.inq}を比べて、年間の利益がどう変わるかを試算します。${mode==='simple'?'<b>詳細モードで割合を変更できます。</b>':''}初期値では改善後も現在と同じ値にしています。悪化した場合も計算できます。`,`<div class="res" id="r4"></div><div class="bars" id="b4"></div>`,`年間訪問数 = 月間訪問数 × 12\n年間の行動数 = 年間訪問数 × ${I.inq}\n追加の行動数 = 改善後 − 現在\n追加成約数 = 追加の行動数 × ${I.close}\n年間追加限界利益 = 追加成約数 × ${I.deal}\n年間純増分 = 年間追加限界利益 − 年間運用費用\n投資回収期間 = 制作費用 ÷ 年間純増分（0以下の場合は回収できない条件）`,'仮定に基づく計算です。ACTION Uの制作によって割合が改善することを保証するものではありません。');
  h+=sim(5,'s5','COST COMPARISON','企業の価値を伝えるために、何にお金をかけていますか。','店舗の家賃や内装、広告費、パンフレット、展示会、採用広告など、ほかの経営費用を入力して並べてみましょう。',`<div class="cmp-rows" id="cr"></div><button class="btn o noprint" type="button" id="cadd" style="margin-top:14px;min-height:44px">＋ 比較する費用を追加</button><div class="bars" id="b5"></div><p class="jh2" style="margin-top:32px;font-size:clamp(17px,1.6vw,21px)">広告は、企業を知ってもらうためのもの。ホームページは、知ってもらった企業の価値を伝えるためのもの。<br>実店舗の空間にこだわるように、インターネット上の空間にもこだわる。</p>`,'何か月分 = 制作費用 ÷ 比較する費用（月額）\n何回分 = 制作費用 ÷ 比較する費用（1回あたり）','Webサイト、広告、人件費、店舗内装はそれぞれ役割が異なります。同じ金額で同等の効果が得られるという意味ではありません。');
  h+=sim(6,'s6','TOTAL COST OF OWNERSHIP','初期費用だけでなく、使い続ける費用まで。','初期制作費用に、保守・サーバー・ドメイン・更新などの運用費用を加えた総保有コストです。他社の見積もりや別のプランも並べて比較できます。',`<div class="plans" id="pl"></div><div class="bars" id="b6"></div>`,'年間運用費用 = （月額保守費用 ＋ 月額サーバー費用）× 12 ＋ 年間ドメイン費用 ＋ 年間更新費用 ＋ その他の年間費用\n総保有コスト = 初期制作費用 ＋ 年間運用費用 × 使用年数','プランB・Cは空欄から始まります。どのプランが有利になるかは、入力した金額によって決まります。');
  h+=sim(7,'s7','PAYMENT PLAN','支払いの負担を、時間に分けて見る。','一括で支払う場合と、制作の段階に合わせて支払う場合の見え方を比べます。',`<div class="pay" id="r7"></div>`,'段階払いの例 = 制作開始時 30% ／ デザイン確定時 30% ／ 納品時 40%','これは支払い方法の考え方を示す一例で、ACTION Uの正式な支払い条件ではありません。分割しても制作費用の総額は変わりません。支払い条件はお見積もり時にご相談ください。');
  $('#sims').innerHTML=h;bindSims()};
 const bindSims=()=>{
  $('#cadd').onclick=()=>{cmpRows.push({l:'',a:0,t:'m'});drawCmp();update()};
  drawCmp();drawPlans()};
 const drawCmp=()=>{$('#cr').innerHTML=cmpRows.map((r,i)=>`<div class="row"><input aria-label="費用の名前" placeholder="例：店舗家賃、展示会出展費" value="${esc(r.l)}" data-c="${i}" data-f="l"><input aria-label="金額（円）" type="number" min="0" step="1000" value="${r.a}" data-c="${i}" data-f="a"><select aria-label="単位" data-c="${i}" data-f="t"><option value="m"${r.t==='m'?' selected':''}>月額</option><option value="o"${r.t==='o'?' selected':''}>1回あたり</option></select><button type="button" aria-label="この行を削除" data-del="${i}">×</button></div>`).join('');
  $$('#cr [data-c]').forEach(el=>el.addEventListener('input',()=>{const r=cmpRows[el.dataset.c];r[el.dataset.f]=el.dataset.f==='a'?Math.max(0,+el.value||0):el.value;update()}));
  $$('#cr [data-del]').forEach(b=>b.onclick=()=>{cmpRows.splice(+b.dataset.del,1);drawCmp();update()})};
 const PF=[['i','初期制作費用'],['m','月額保守費用'],['s','月額サーバー費用'],['d','年間ドメイン費用'],['u','年間更新・その他']];
 const drawPlans=()=>{$('#pl').innerHTML=`<div class="plan"><h4>プランA <span class="m" style="font-size:10px;color:var(--mute)">共通入力より</span></h4><div class="pf2"><span>初期制作費用</span><input type="number" value="${(S.cost*1e4)}" disabled><span>月額保守費用</span><input type="number" value="${S.maint}" disabled><span>年間更新費用</span><input type="number" value="${S.update}" disabled></div><p class="note" style="margin:6px 0 0">変更は上の共通入力から（詳細モード）</p><div class="tot" id="tA"></div></div>`+
  plans.map((p,i)=>`<div class="plan"><h4><input value="${esc(p.n)}" aria-label="プラン名" data-p="${i}" data-f="n"></h4><div class="pf2">${PF.map(([k,l])=>`<label for="p${i}${k}">${l}</label><input id="p${i}${k}" type="number" min="0" step="1000" value="${p[k]}" data-p="${i}" data-f="${k}">`).join('')}</div><div class="tot" id="t${i}"></div></div>`).join('');
  $$('#pl [data-p]').forEach(el=>el.addEventListener('input',()=>{const p=plans[el.dataset.p];p[el.dataset.f]=el.dataset.f==='n'?el.value:Math.max(0,+el.value||0);update()}))};
 const bars=(el,rows)=>{const mx=Math.max(1,...rows.map(r=>Math.abs(r.v||0)));el.innerHTML=rows.map(r=>`<div class="bar${r.web?' web':''}"><span>${esc(r.l)}</span><i style="--w:${(Math.abs(r.v||0)/mx*100).toFixed(1)}%"></i><em>${r.t}</em></div>`).join('')};

 const update=()=>{const I=IND[ind],run=S.maint*12+S.update;
  const t=VC.timeValue((S.cost*1e4),S.years);
  $('#r1').innerHTML=`<div class="key"><span>制作費用（総額）</span><b>${yen(t.total)}</b></div><div><span>1年あたり</span><b>${yen(t.perYear)}</b></div><div><span>1か月あたり</span><b>${yen(t.perMonth)}</b></div><div><span>1日あたり</span><b>${yen(t.perDay)}</b></div><div><span>1時間あたり</span><b>${yen(t.perHour,1)}</b></div>`;
  const be=VC.breakEven((S.cost*1e4),S.profit,S.years,mode==='detail'?run:0);
  $('#r2').innerHTML=`<div><span>投資総額</span><b>${yen(be.invest)}</b></div><div class="key"><span>回収に必要な追加の${I.cust}</span><b>${be.need==null?'—':fmt(be.need)}<small>${I.u}</small></b></div><div><span>年間平均</span><b>${be.perYear==null?'—':fmt(be.perYear,1)}<small>${I.u}</small></b></div><div><span>月間平均</span><b>${be.perMonth==null?'—':fmt(be.perMonth,2)}<small>${I.u}</small></b></div><div><span>想定回収期間</span><b>${fmt(S.years)}<small>年</small></b></div>`+(be.need==null?`<div style="grid-column:1/-1"><span>${I.profit}を入力すると計算できます</span></div>`:'');
  const cv=VC.costPerVisit((S.cost*1e4),S.visits,S.years);
  $('#r3').innerHTML=`<div><span>想定年間訪問数</span><b>${fmt(cv.perYear)}<small>回</small></b></div><div><span>想定累計訪問数（${S.years}年）</span><b>${fmt(cv.total)}<small>回</small></b></div><div class="key"><span>1訪問あたりの制作費用</span><b>${yen(cv.perVisit,1)}</b></div>`;
  const im=VC.improvement({monthlyVisits:S.visits,rateNow:S.rateNow,rateAfter:S.rateAfter,closeRate:S.close,profitPerDeal:S.profit,cost:(S.cost*1e4),annualRunning:run});
  $('#r4').innerHTML=`<div><span>現在の年間件数</span><b>${fmt(im.now,1)}<small>件</small></b></div><div><span>改善後の年間件数</span><b>${fmt(im.after,1)}<small>件</small></b></div><div><span>追加の件数</span><b>${fmt(im.addInq,1)}<small>件</small></b></div><div><span>追加の成約数</span><b>${fmt(im.addDeals,1)}<small>${I.u}</small></b></div><div><span>年間限界利益の変化</span><b>${yen(im.addProfit)}</b></div><div class="key"><span>投資回収期間の試算</span><b>${im.payback==null?'<span style="font-size:.5em;letter-spacing:0;color:#111;display:inline">この条件では回収できません</span>':fmt(im.payback,1)+'<small>年</small>'}</b></div>`;
  bars($('#b4'),[{l:'現在',v:im.now,t:fmt(im.now,1)+' 件/年'},{l:'改善後（仮定）',v:im.after,t:fmt(im.after,1)+' 件/年',web:1}]);
  const crows=[{l:'Web制作費用',v:(S.cost*1e4),t:fmt((S.cost*1e4))+' 円',web:1}].concat(cmpRows.map(r=>{const x=VC.compare((S.cost*1e4),r.a);return{l:(r.l||'（名前なし）')+(r.t==='m'?'（月額）':''),v:r.a,t:x==null?'—':(r.t==='m'?`${fmt(x,1)} か月分`:`${fmt(x,1)} 回分`)}}));
  bars($('#b5'),crows);
  const A=VC.tco({initial:(S.cost*1e4),maintMonthly:S.maint,serverMonthly:0,domainYearly:0,updateYearly:S.update,otherYearly:0,years:S.years});
  const tt=[{l:'プランA',v:A.total,t:fmt(A.total)+' 円',web:1}];$('#tA').innerHTML=`<small>総保有コスト（${S.years}年）</small>${fmt(A.total)}円<small>年間運用 ${fmt(A.annual)}円／1日あたり ${fmt(A.perDay)}円</small>`;
  plans.forEach((p,i)=>{const r=VC.tco({initial:p.i,maintMonthly:p.m,serverMonthly:p.s,domainYearly:p.d,updateYearly:p.u,otherYearly:0,years:S.years});const el=$('#t'+i);if(el)el.innerHTML=`<small>総保有コスト（${S.years}年）</small>${fmt(r.total)}円<small>年間運用 ${fmt(r.annual)}円／1日あたり ${fmt(r.perDay)}円</small>`;tt.push({l:p.n||'プラン',v:r.total,t:fmt(r.total)+' 円'})});
  bars($('#b6'),tt);
  const sp=VC.split((S.cost*1e4));
  $('#r7').innerHTML=`<div class="one"><span class="m" style="font-size:11px">一括払い</span><b>${fmt((S.cost*1e4))}円</b>納品時など</div><div class="tl"><div><span class="m" style="font-size:11px">制作開始時 30%</span><b>${fmt(sp[0])}円</b></div><div><span class="m" style="font-size:11px">デザイン確定時 30%</span><b>${fmt(sp[1])}円</b></div><div><span class="m" style="font-size:11px">納品時 40%</span><b>${fmt(sp[2])}円</b></div></div>`;
  // report
  const R=[['企業名',esc($('#co').value||'—')],['業種',I.n],['想定制作費用',fmt((S.cost*1e4))+'円'],['想定使用期間',S.years+'年'],['1日あたりの制作費用',t.perDay==null?'—':fmt(t.perDay)+'円'],['想定累計訪問数',fmt(cv.total)+'回'],['1訪問あたりの制作費用',cv.perVisit==null?'—':fmt(cv.perVisit,1)+'円'],[`制作費回収に必要な追加の${I.cust}`,be.need==null?'—（利益未入力）':fmt(be.need)+I.u],['年間追加利益の仮説計算',mode==='detail'?fmt(im.addProfit)+'円（'+I.inq+' '+S.rateNow+'% → '+S.rateAfter+'%）':'—（詳細モードで計算）'],['総保有コスト（プランA）',fmt(A.total)+'円'],['使用した計算条件',`月間訪問数 ${fmt(S.visits)}回／${I.profit} ${fmt(S.profit)}円／成約率 ${S.close}%／月額保守 ${fmt(S.maint)}円／年間更新 ${fmt(S.update)}円`],['制作費用に含まれる価値','企業理解・ヒアリング・ブランド分析・コンセプト設計・配色/文字/情報設計・オリジナルデザイン・実装・スマートフォン対応・表示速度・アクセシビリティ・動作検証・対話と修正・公開作業']];
  $('#rep').innerHTML=R.map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('');
  $('#rep-note').innerHTML='計算上の注意：本レポートは入力値と仮定にもとづく参考値であり、成果や費用回収を保証するものではありません。初期値はシミュレーション用の仮定値で、業界平均ではありません。総額・保守・更新費用を含めた正式な金額は、お見積もりでご確認ください。作成日：'+new Date().toLocaleDateString('ja-JP');
 };
 $('#co').addEventListener('input',update);$('#print').onclick=()=>print();

 // WHAT YOU ARE PAYING FOR
 const WP=[['企業理解','事業内容・沿革・お客様・競合の現状を資料と対話で把握する','デザインの前提をそろえる','「らしさ」から外れた提案を防ぐ'],['経営理念のヒアリング','代表者・担当者の想いや判断基準を言葉にする','サイト全体の軸を決める','理念と見た目が一致したサイトになる'],['ブランド分析','既存のロゴ・色・言葉・写真の印象を整理する','守るべき資産と変えるべき点を分ける','積み上げてきたブランドを活かせる'],['競合分析','同業他社のサイトの構成と表現を比較する','差別化の余地を見つける','比べられたときに選ばれる理由をつくる'],['ターゲット分析','誰が・いつ・何を求めて訪れるかを整理する','情報の優先順位を決める','必要な人に必要な情報が届く'],['コンセプト設計','世界観を一言のコンセプトとキーワードに落とす','判断の基準をつくる','細部まで一貫した表現になる'],['配色設計','意味を持たせた色の役割と比率を決める','印象と読みやすさを両立する','色だけで企業を思い出してもらえる'],['タイポグラフィ設計','書体・サイズ・行間・字間の体系を決める','声のトーンを文字で表す','読みやすく、品のある文章になる'],['情報設計','ページ構成と各ページの内容・順番を設計する','迷わない構造をつくる','知りたいことにすぐたどり着ける'],['導線設計','お問い合わせや予約までの流れを設計する','行動のハードルを下げる','行動につながる機会を逃さない'],['オリジナルデザイン','テンプレートを使わず、画面を一から設計する','その企業だけの表現にする','他社と同じに見えない'],['写真・素材選定','撮影・素材選定・加工の方針を決める','世界観を視覚で伝える','言葉より先に印象が伝わる'],['アニメーション設計','動きの目的・速さ・タイミングを決める','意味のある動きだけを使う','心地よく、邪魔にならない体験'],['Web実装','デザインをコードで正確に組み上げる','意図どおりに表示させる','デザインの細部まで再現される'],['スマートフォン対応','画面幅ごとにレイアウトを設計し直す','どの端末でも読みやすくする','スマホからの訪問者も逃さない'],['表示速度の最適化','画像圧縮や読み込み順を調整する','待たせない','離脱を減らし、印象を損なわない'],['アクセシビリティへの配慮','文字のコントラスト、代替テキスト、キーボード操作に対応する','誰にとっても使えるようにする','より多くの人に情報が届く'],['動作検証','複数のブラウザ・端末で表示と動作を確認する','不具合を公開前に潰す','安心して公開できる'],['お客様との対話・修正','提案・確認・修正を重ねる','理想とのずれを埋める','納得できる完成度に近づく'],['公開作業','ドメイン・サーバー・検索エンジン登録を整える','確実に公開する','公開後すぐに見つけてもらえる']];
 $('#wp').innerHTML=WP.map((w,i)=>`<li><button type="button" aria-expanded="false" aria-controls="wpd" data-w="${i}"><span class="n">${String(i+1).padStart(2,'0')}</span><span class="t">${w[0]}</span></button></li>`).join('');
 $('#wp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const open=b.getAttribute('aria-expanded')!=='true';$$('#wp button').forEach(x=>x.setAttribute('aria-expanded','false'));const d=$('#wpd');if(!open){d.classList.remove('on');return}b.setAttribute('aria-expanded','true');const w=WP[b.dataset.w];d.innerHTML=`<div><h4>${String(+b.dataset.w+1).padStart(2,'0')} — 作業内容</h4><p><b>${w[0]}</b><br>${w[1]}</p></div><div><h4>目的</h4><p>${w[2]}</p></div><div><h4>お客様にとっての価値</h4><p>${w[3]}</p></div>`;d.classList.add('on')});

 drawFields();drawSims();update();
})();
