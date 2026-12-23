// Head First chapter for Introduction to Information Systems Lecture 10 (Chapter 6: telecommunications and networks), built on hf.js, English + Egyptian Arabic, same pages in both.
// Communication and its elements, channels, bandwidth and Shannon's law, guided and wireless media, devices, carriers and Table 6.1, topologies, network types, architecture, protocols and the OSI layers,
// bridges / routers / gateways, applications. Every fact comes from the lecture's notes (‡ kept); analogies, talks and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is10')) {
    const s = document.createElement('style'); s.id = 'hf-css-is10';
    s.textContent = `
.hfb .hf-is10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is10-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is10-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.48; }
.hfb .hf-is10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is10-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is10-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is10-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is10-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-is10-two p{ line-height:1.52; }
.hfb .hf-is10-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i10; }
.hfb .hf-is10-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i10; }
.hfb .hf-is10-ol li::before{ content:counter(i10); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is10-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-is10-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is10-ol.c2{ grid-template-columns:1fr 1fr; gap:5px 8px; }
.hfb .hf-is10-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-is10-tabs{ display:flex; gap:4px; }
.hfb .hf-is10-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is10-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is10-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is10-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is10-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is10-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-is10-pick{ display:grid; gap:4px; } .hfb .hf-is10-pick.two{ grid-template-columns:1fr 1fr; }
.hfb .hf-is10-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is10-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is10-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is10-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is10-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-is10-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; min-height:44px; }
.hfb .hf-is10-chain{ display:grid; gap:3px; direction:ltr; }
.hfb .hf-is10-chain > div{ display:grid; grid-template-columns:24px 1fr; gap:8px; align-items:center; border:1.6px solid var(--hf-line); border-radius:7px; padding:4px 8px; font:700 13.5px/1.25 var(--body); color:var(--ink); background:var(--paper); }
.hfb .hf-is10-chain > div i{ font-style:normal; font-weight:800; color:var(--hf-k); }
.hfb .hf-is10-chain > div small{ font:500 13px/1.25 var(--body); color:var(--graphite); }
.hf-ar .hf-is10-chain > div small{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.4; }
.hfb .hf-is10-svg{ direction:ltr; display:block; width:100%; height:auto; }
.hfb .hf-is10-svg text{ fill:var(--ink); font:700 14px var(--body); } .hfb .hf-is10-svg text.g{ fill:var(--graphite); font-weight:600; } .hfb .hf-is10-svg text.k{ fill:var(--hf-k); }
.hfb .hf-is10-svg .bx{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-is10-svg .bx.k{ stroke:var(--hf-k); fill:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); }
.hfb .hf-is10-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:2; } .hfb .hf-is10-svg .ln.k{ stroke:var(--hf-k); stroke-width:2.6; } .hfb .hf-is10-svg .ln.r{ stroke:var(--hf-red); stroke-dasharray:5 4; }
.hfb .hf-is10-row{ display:grid; grid-template-columns:104px 1fr; gap:10px; align-items:center; }
.hfb .hf-is10-row p{ margin:0; font-size:13.5px; line-height:1.33; color:var(--ink); } .hf-ar .hf-is10-row p{ line-height:1.52; }
.hfb .hf-is10-calc{ direction:ltr; text-align:left; border-left:4px solid var(--hf-k); background:var(--hf-grey); padding:6px 10px; font:600 13.5px/1.5 var(--mono); color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  // tap the items in the right order (used for Figure 6.3 and for the home network)
  function OrderGame({ id, items, shown, good, bad }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), n = items.length, full = seq.length === n, ok = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is10-game hf-in">
      <div className="hf-is10-pick" dir="ltr">${shown.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${items[j]}</button>`; })}</div>
      <p className="hf-is10-fb">${!full ? (ar ? 'اضغط بالترتيب الصح. لو غلطت اضغط على نفس المربع تاني.' : 'Tap them in the right order. Tap one again to take it back.') : ok ? good : bad}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq(items.map((_, i) => i))}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  // scenes (ours): which topology is this?
  const TP = ['Star', 'Bus', 'Mesh', 'Ring', 'Hierarchical', 'Hybrid'];
  const SCN = [
    { a: 0, en: 'The box in the middle of the lab died, and now no PC can reach any other PC.', ar: 'الجهاز اللي في نص المعمل وقع، ومفيش ولا كمبيوتر عارف يوصل للتاني.', w: 'the central device was the hub node. When it fails, everybody is cut off.', wa: 'الجهاز اللي في النص هو الـ hub، ولما يقع الكل بيفصل.' },
    { a: 2, en: 'One node failed. The messages just hopped around it and arrived.', ar: 'فيه node وقع، والرسايل نطت من حواليه ووصلت عادي.', w: 'hopping around blocked paths is the mark of a mesh.', wa: 'كلمة hopping علامة الـ mesh.' },
    { a: 1, en: 'All PCs hang on one common backbone. Everyone sees a message, only one accepts it.', ar: 'كل الأجهزة على backbone واحد. الكل بيشوف الرسالة وواحد بس بيقبلها.', w: 'common backbone + broadcast message = bus.', wa: 'علامة الـ bus إن فيه backbone مشترك ورسالة broadcast.' },
    { a: 3, en: 'A closed circle. The data goes one way only, and one break can stop it all.', ar: 'دايرة مقفولة، والداتا ماشية في اتجاه واحد، وقطع واحد ممكن يوقف كله.', w: 'closed circle + unidirectional traffic = ring.', wa: 'دايرة مقفولة واتجاه واحد يبقى ring.' },
    { a: 4, en: 'One computer on top, three below it, and one under each of the three.', ar: 'جهاز فوق، وتحته تلاتة، وتحت كل واحد فيهم جهاز.', w: 'levels like a tree = hierarchical. This is the lecture figure.', wa: 'مستويات زي الشجرة يبقى hierarchical، ودي رسمة المحاضرة.' },
    { a: 5, en: 'A star, plus an extra direct link between two of the outer computers.', ar: 'شكل star، ومعاه link زيادة مباشر بين جهازين من اللي على الأطراف.', w: 'a combination of topologies ‡ = hybrid. This is the lecture figure.', wa: 'خليط من أكتر من نوع ‡ يبقى hybrid، ودي رسمة المحاضرة.' }];
  function TopoGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('tg:k', 0), [pick, setPick] = H.K.useSlot('tg', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is10-game hf-in">
      <div className="hf-is10-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is10-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is10-pick two" dir="ltr">${TP.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is10-fb">${p == null ? (ar ? 'اختار اسم الـ topology.' : 'Pick the topology.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 6</bdi></span>`}</div></div>`;
  }

  // small drawings of the six topologies
  const P5 = [[52, 12], [90, 39], [75, 82], [29, 82], [14, 39]];
  const pc = (x, y, k, i) => html`<rect key=${'p' + i} x=${x - 9} y=${y - 7} width="18" height="14" rx="3" className=${'bx' + (k ? ' k' : '')} />`;
  const ln = (p, q, i) => html`<path key=${'l' + i} d=${`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} className="ln" />`;
  function Mini({ k }) {
    let L = [], N = P5.map((p, i) => pc(p[0], p[1], 0, i));
    if (k === 'star') { L = P5.map((p, i) => ln(p, [52, 48], i)); N.push(pc(52, 48, 1, 9)); }
    if (k === 'ring') L = P5.map((p, i) => ln(p, P5[(i + 1) % 5], i));
    if (k === 'mesh') P5.forEach((p, i) => P5.forEach((q, j) => { if (j > i) L.push(ln(p, q, i + '' + j)); }));
    if (k === 'bus') { const T = [[18, 16], [52, 16], [86, 16], [35, 80], [69, 80]]; L = T.map((p, i) => ln(p, [p[0], 48], i)); L.push(html`<path key="b" d="M4 48H100" className="ln k" style=${{ strokeWidth: 5 }} />`); N = T.map((p, i) => pc(p[0], p[1], 0, i)); }
    if (k === 'tree') { const T = [[52, 12], [18, 48], [52, 48], [86, 48], [18, 82], [52, 82], [86, 82]]; L = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 6]].map(([a, b], i) => ln(T[a], T[b], i)); N = T.map((p, i) => pc(p[0], p[1], i === 0, i)); }
    if (k === 'hybrid') { const T = [[16, 14], [88, 14], [16, 82], [88, 82]]; L = T.map((p, i) => ln(p, [52, 48], i)).concat(ln(T[0], T[2], 8)); N = T.map((p, i) => pc(p[0], p[1], 0, i)).concat(pc(52, 48, 1, 9)); }
    return html`<svg className="hf-is10-svg" viewBox="0 0 104 96" role="img" aria-label=${k + ' network'}>${L}${N}</svg>`;
  }

  H.chapters.is[10] = {
    title: 'Telecommunications and Networks', kicker: 'Chapter 10', run: 'telecommunications and networks',
    ar: { title: 'الـ Telecommunications والشبكات', kicker: 'الفصل 10', run: 'الـ telecommunications والشبكات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[10]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, two }) => html`<ol className=${'hf-is10-ol hf-in' + (two ? ' c2' : '')}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-is10-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is10-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Row = ({ k, children }) => html`<div className="hf-is10-row hf-in"><${Mini} k=${k} /><p>${children}</p></div>`;
      const Chain = ({ items }) => html`<div className="hf-is10-chain hf-in">${items.map((x, i) => html`<div key=${i}><i>${i + 1}</i><span>${T(x[0])}${x[1] && html` <small dir=${A ? 'rtl' : 'ltr'}>${T(x[1])}</small>`}</span></div>`)}</div>`;
      const PQ = t('Practice question', 'سؤال تدريب'), PQS = t('Practice questions', 'أسئلة تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You are in Maadi and you send a photo to a friend in Alexandria. What did the photo pass through on its way? Write three things before you turn the page.', 'إنت في المعادي وبعت صورة لصاحبك في إسكندرية. الصورة عدّت على إيه في الطريق؟ اكتب تلات حاجات قبل ما تقلب الصفحة.')}</${Box}>
          <${P} small=${true}>${X('In Chapter 1, telecommunications was one of the parts of a computer-based information system. This chapter opens that box: the wires, the devices, the networks, and the rules.', 'في شابتر 1 الـ telecommunications كانت جزء من مكونات الـ CBIS. الفصل ده بيفتح الجزء ده: السلوك والأجهزة والشبكات والقواعد.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${t('means: not written in the class files, but true and useful.', 'العلامة دي معناها إن المعلومة مش مكتوبة في ملفات المادة، بس صح ومفيدة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>الشبكات` : html`Chapter ten<br/>Networks`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('How Does It Get There?', 'هي بتوصل إزاي؟')}</${H1}></div>
          <${Talk} who="dev">${X('I press Send, and it arrives. What is there to study?', 'أنا بدوس Send وبتوصل. إيه اللي هيتذاكر؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Through which <b>medium</b>? On which <b>topology</b>? And what if the hub dies?', 'وصلت على أنهي <b>medium</b>؟ وفي أنهي <b>topology</b>؟ ولو الـ hub وقع؟')}</${Talk}>
          <${P}>${X('The final asks about <b>topology</b>, <b>bandwidth</b>, <b>network architecture</b>, <b>LAN</b>, and <b>guided or wireless media</b>. You will meet each of them with a picture.', 'الفاينل بيسأل في الـ <b>topology</b> والـ <b>bandwidth</b> والـ <b>network architecture</b> والـ <b>LAN</b> والـ <b>media</b> سلكي ولاسلكي. وهتقابل كل واحدة فيهم برسمة.')}</${P}>`, t('Communication', 'الـ communication')),

        page(html`
          <${H1}>${t('Say it, then send it', 'قولها، وبعدين ابعتها')}</${H1}>
          <${Def}>${X('<b>Communications:</b> any process that permits information to pass from a <b>sender</b> to one or more <b>receivers</b>.', 'الـ <b>communications</b> هي أي عملية بتخلي المعلومة تعدي من <b>مرسل (sender)</b> لـ <b>مستقبل (receiver)</b> واحد أو أكتر.')}</${Def}>
          <${Def}>${X('<b>Telecommunications:</b> the <b>electronic transmission of signals for communications</b>.', 'الـ <b>telecommunications</b> هي <b>نقل الإشارات إلكترونيًا</b> عشان نتواصل.<span class="ltr">"the electronic transmission of signals for communications"</span>')}</${Def}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${[[t('Figure 6.2', 'رسمة 6.2'), t('Human speech', 'كلام الناس'), t('Computers', 'بين الأجهزة')], [t('Sender', 'المرسل'), t('a person', 'إنسان'), t('a computer', 'كمبيوتر')], [t('Medium', 'الوسط'), t('the <b>air</b>', '<b>الهوا</b>'), t('a <b>cable or other telecommunication medium</b>', '<b>كابل أو أي وسط اتصال تاني</b>')]]} />
          <${Grow} />
          <${Hand} arrow="up">${t('same idea, a different medium', 'نفس الفكرة، بس الوسط اتغيّر')}</${Hand}>
          <${P} small=${true}>${X('<b>Figure 6.1:</b> the message (data and information) is communicated via the <b>signal</b>. The <b>transmission medium</b> "carries" the signal from the sender to the receiver.', 'في <b>رسمة 6.1</b>: الرسالة (الداتا والمعلومات) بتتنقل عن طريق الـ <b>signal</b>، والـ <b>transmission medium</b> هو اللي بيشيلها من المرسل للمستقبل.')}</${P}>`),

        page(html`
          <${H2}>${t('Figure 6.3: six elements, in order', 'رسمة 6.3: ست عناصر بالترتيب')}</${H2}>
          <${P} small=${true}>${X('A telecommunications system, from one computer to the other. <b>Telecommunications devices</b> relay signals between computer systems and transmission media.', 'نظام الاتصال من كمبيوتر لكمبيوتر. والـ <b>telecommunications devices</b> شغلتها توصّل الـ signals بين الكمبيوتر والـ media.')}</${P}>
          <${OrderGame} id="six" items=${['Sending computer system and equipment', 'Signal', 'Telecommunications device', 'Medium', 'Telecommunications device (other end)', 'Receiving computer system and equipment']} shown=${[3, 0, 4, 1, 5, 2]}
            good=${t('Right. Notice: a device on each side, and the medium between them.', 'تمام! خد بالك: فيه جهاز في كل ناحية، والـ medium في النص بينهم.')} bad=${t('Not quite. Start with the sending computer. The medium lies between the two devices.', 'مش مظبوط. ابدأ بالكمبيوتر المرسل، والـ medium بيبقى بين الجهازين.')} />`),

        page(html`
          <${H2}>${t('And the class slide adds a rulebook', 'وسلايد السكشن زوّد كتاب قواعد')}</${H2}>
          <${P} small=${true}>${X('<b>Components of a data communication system</b> (five parts):', 'مكونات الـ <b>data communication system</b> خمسة:')}</${P}>
          <svg className="hf-is10-svg hf-in" viewBox="0 0 320 132" role="img" aria-label="Sender and receiver follow the same protocol; the message travels through the medium">
            <rect x="4" y="6" width="86" height="42" rx="6" className="bx k" /><text x="47" y="24" textAnchor="middle">Protocol</text><text x="47" y="41" textAnchor="middle" className="g">(rules)</text>
            <rect x="230" y="6" width="86" height="42" rx="6" className="bx k" /><text x="273" y="24" textAnchor="middle">Protocol</text><text x="273" y="41" textAnchor="middle" className="g">(rules)</text>
            <path d="M47 48V68M273 48V68" className="ln" />
            <rect x="4" y="68" width="86" height="34" rx="6" className="bx" /><text x="47" y="90" textAnchor="middle">Sender</text><rect x="230" y="68" width="86" height="34" rx="6" className="bx" /><text x="273" y="90" textAnchor="middle">Receiver</text>
            <path d="M90 85H222M214 79l9 6-9 6" className="ln k" /><rect x="118" y="70" width="80" height="28" rx="4" className="bx k" /><text x="158" y="89" textAnchor="middle">Message</text>
            <path d="M20 112H300" className="ln" style=${{ strokeWidth: 5 }} /><text x="160" y="130" textAnchor="middle">Medium</text></svg>
          <${P} small=${true}>${X('<b>message, sender, receiver, medium, protocol</b>. The <b>protocol</b> is a set of rules (Rule 1, Rule 2, ... Rule n) that <b>both</b> the sender and the receiver follow.', 'هم: الرسالة والمرسل والمستقبل والوسط والـ protocol. والـ <b>protocol</b> هو مجموعة قواعد <b>الطرفين</b> ماشيين عليها: <bdi dir="ltr">Rule 1, Rule 2, ... Rule n</bdi>.')}</${P}>
          <${Talk} who="cust">${X('Allo? Allo? Can you hear me?', 'ألو؟ ألو؟ سامعني؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('I hear you. Go on.', 'سامعك، اتفضل كمّل.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('Our analogy: "allo" is a protocol too. Both sides know the rule.', 'تشبيه من عندنا: كلمة "ألو" نفسها protocol. الطرفين عارفين القاعدة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('A computer network', 'يعني إيه computer network؟')}</${H1}>
          <${Def}>${X('A <b>computer network</b> consists of <b>communications media, devices, and software</b> connecting <b>two or more</b> computer systems or devices.', 'الـ <b>computer network</b> بتتكون من <b>communications media وأجهزة و software</b> بيوصّلوا <b>اتنين أو أكتر</b> من الكمبيوترات أو الأجهزة.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[['Communications media', t('any <b>material substance that carries an electronic signal</b> to support communications between a sending and a receiving device', 'أي <b>مادة بتشيل الـ electronic signal</b> عشان الجهاز المرسل يكلم المستقبل')], ['Network nodes', t('the <b>computers and devices</b> on the network', '<b>الكمبيوترات والأجهزة</b> اللي على الشبكة')]]} />
          <${P} small=${true}>${X('What is it for? The class slide draws five uses:', 'بتفيدنا في إيه؟ السلايد راسم خمس استخدامات:')}</${P}>
          <${OL} two=${true} items=${A ? ['تسهيل التواصل', 'مشاركة الـ hardware', 'مشاركة الداتا والمعلومات', 'مشاركة الـ software', 'تحويل الفلوس'] : ['facilitate communications', 'share hardware', 'share data and information', 'share software', 'transfer funds']} />
          <${Grow} />
          <${Hand} red=${true}>${t('media + devices + software: all three', 'لازم التلاتة: media وأجهزة و software')}</${Hand}>`, t('Network fundamentals', 'أساسيات الشبكة')),

        page(html`
          <${H2}>${t('Why does a company care?', 'والشركة يهمها في إيه؟')}</${H2}>
          <${P}>${X('Effective communication is <b>essential to organizational success</b>.', 'التواصل الفعّال <b>أساسي لنجاح المؤسسة</b>.')}</${P}>
          <${Def}>${X('The effective use of telecommunications and networks can turn a company into an <b>agile, powerful, and creative organization</b>, giving it a <b>long-term competitive advantage</b>.', 'الاستخدام الصح للشبكات ممكن يخلي الشركة <b>سريعة وقوية ومبدعة</b>، ويديها <b>ميزة تنافسية طويلة المدى</b>.<span class="ltr">"agile, powerful, and creative organization"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>The trend:</b> more people are able to send and receive', 'الاتجاه العام: ناس أكتر بتقدر تبعت وتستقبل')}</${P}>
          <${UL} items=${A ? ['<b>كل أشكال</b> المعلومات', 'لمسافات <b>أبعد</b>', 'وبسرعة <b>أعلى</b>'] : ['<b>all forms</b> of information', 'over <b>greater distances</b>', 'at a <b>faster rate</b>']} />
          <${Grow} />
          <${Box} kind="brain">${S('One printer in an office of 8 people. Which of the five uses of a network is this? And a bank transfer from your phone?', 'طابعة واحدة في مكتب فيه 8 أشخاص. ده أنهي استخدام من الخمسة؟ وتحويل بنكي من موبايلك؟')}</${Box}>
          <${Reveal} id="uses"><${Hand}>${t('sharing hardware, and transferring funds', 'الأولى مشاركة hardware، والتانية تحويل فلوس')}</${Hand}></${Reveal}>`),

        page(html`
          <${H1}>${t('Who may talk, and when?', 'مين يتكلم، وإمتى؟')}</${H1}>
          <${P} small=${true}>${X('Three <b>channel types</b>. The only question is the <b>direction</b> of the data.', 'فيه تلات أنواع <b>channels</b>. والسؤال الوحيد هو <b>اتجاه</b> الداتا.')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Simplex', 'الداتا في <b>اتجاه واحد بس</b>.<br>مثال السلايد: mainframe بيبعت لـ monitor'], ['Half-duplex', 'الداتا في <b>الاتجاهين بس مش في نفس الوقت</b>. اتجاه في time 1 والتاني في time 2.<br>مثال: اللاسلكي ‡'], ['Full-duplex', 'الداتا في <b>الاتجاهين في نفس الوقت</b>.<br>مثال: مكالمة التليفون ‡']] : [['Simplex', 'data moves in <b>one direction only</b>.<br><i>e.g.</i> mainframe to monitor (slide)'], ['Half-duplex', 'data moves in <b>both directions, but not at the same time</b>: one direction at time 1, the other at time 2.<br><i>e.g.</i> walkie-talkie ‡'], ['Full-duplex', 'data moves in <b>both directions at the same time</b> ("direction of data all the time").<br><i>e.g.</i> a telephone call ‡']]} />
          <${Talk} who="mic">${X('I finished talking. <b>Over.</b> Now you.', 'خلصت كلامي. <b>حوّل.</b> دورك.')}</${Talk}>
          <${Talk} who="spk" flip=${true}>${X('That "over" is half-duplex talking.', 'كلمة "حوّل" دي معناها إننا half-duplex.')}</${Talk}>
          <${Grow} />
          <${Hand} red=${true}>${t('half = both ways, but only one at a time', 'كلمة half يعني الاتجاهين، بس واحد واحد')}</${Hand}>`, t('Channel types', 'أنواع الـ channels')),

        page(html`<${Fig} name="is-channels" head=${t('Try to answer back', 'جرّب ترد عليه')} />`),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-half', /Two stations can both send/)}</${Box}>
          <${Grow} />
          <${Box} kind="relax">${S('<b>Broadband</b> among the choices is not a channel direction at all. It is about speed, and it starts on the next page.', 'كلمة <b>broadband</b> في الاختيارات مش نوع اتجاه أصلًا. دي عن السرعة، وهنبدأها في الصفحة الجاية.')}</${Box}>`),

        page(html`
          <${H1}>${t('How wide is the road?', 'الشارع عرضه قد إيه؟')}</${H1}>
          <${Def}>${X('<b>Bandwidth:</b> the <b>amount of data that can travel over a communication channel</b>. It involves the transmission <b>speed or capacity</b> of the transmission media.', 'الـ <b>bandwidth</b> هو <b>كمية الداتا اللي تقدر تعدي على الـ communication channel</b>. يعني <b>سرعة أو سعة</b> الوسط.')}</${Def}>
          <${Def}>${X('<b>Channel bandwidth:</b> the <b>rate at which data is exchanged</b>, usually measured in <b>bits per second (bps)</b>.', 'الـ <b>channel bandwidth</b> هو <b>معدل تبادل الداتا</b>، وبيتقاس بـ <b>bits per second (bps)</b>.')}</${Def}>
          <${P} small=${true}>${X('<b>Technical definition:</b> the <b>range of frequencies</b> that an electronic signal occupies on a given transmission medium. Colloquially people mean the <b>data rate</b>: the capacity at which a network can transmit data.', 'التعريف التقني: <b>مدى الترددات (range of frequencies)</b> اللي الـ signal بتاخدها على وسط معين. وفي الكلام العادي الناس بتقصد الـ <b>data rate</b>.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Our analogy: a wider road lets more cars pass at one time.', 'تشبيه من عندنا: كل ما الشارع أوسع، عربيات أكتر تعدي مع بعض.')}</${Hand}>
          <${P} small=${true}>${X('A channel can be <b>wired or wireless</b>, but each channel is different from the other in terms of bandwidth.', 'الـ channel ممكن تبقى <b>سلكية أو لاسلكية</b>، بس كل واحدة ليها bandwidth مختلف.')}</${P}>`, t('Bandwidth', 'الـ bandwidth')),

        page(html`
          <${H2}>${t("Shannon's law", 'قانون Shannon')}</${H2}>
          <${Def}>${X('<b>Shannon\'s fundamental law of information theory:</b> the information carrying capacity of a channel is <b>directly proportional to its bandwidth</b>. The broader the bandwidth, the more information can be carried.', 'قانون <b>Shannon</b>: سعة القناة لنقل المعلومات <b>بتتناسب طرديًا مع الـ bandwidth</b>. كل ما كان أوسع، معلومات أكتر تعدي.<span class="ltr">"directly proportional to its bandwidth"</span>')}</${Def}>
          <${H2}>${t('Two types of bandwidth', 'نوعين bandwidth')}</${H2}>
          <${Two} a=${['Narrowband', t('A narrow frequency band with a <b>low</b> data rate, such as dial-up on a phone line ‡.', 'نطاق ترددات ضيق وسرعته <b>قليلة</b>، زي الـ dial-up على خط التليفون ‡.')]} b=${['Broadband', t('Transmission over a <b>wide frequency band</b>. Used colloquially for a <b>very high</b> data transmission rate.', 'إرسال على <b>نطاق ترددات واسع</b>. والناس بتقصد بيه سرعة <b>عالية جدًا</b>.')]} />
          <${Hand}>${t('The slides name narrowband without defining it.', 'السلايدز كاتبة اسم narrowband من غير تعريف.')}</${Hand}>
          <${Def}>${X('<b>Broadband communications</b> (Internet access): any high-speed Internet access that is <b>always on</b> and <b>faster than traditional dial-up access</b>.', 'الـ <b>broadband communications</b> في الإنترنت: أي إنترنت سريع <b>شغال دايمًا (always on)</b> و <b>أسرع من الـ dial-up القديم</b>.')}</${Def}>`),

        page(html`
          <${H2}>${t('This question came twice', 'السؤال ده جه مرتين')}</${H2}>
          <${P} small=${true}>${X('<b>Final 2022/23 and 2023/24 (4 marks):</b> Define the term "channel bandwidth." Why is this an important characteristic of a communication channel?', 'فاينل <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2023/24</bdi>، وعليه 4 درجات:<span class="ltr">"Define the term channel bandwidth. Why is this an important characteristic of a communication channel?"</span>')}</${P}>
          <${Box} kind="pencil">${S('Say your answer aloud first: a definition, a unit, a law, and a reason from work.', 'قول إجابتك بصوت عالي الأول: تعريف ووحدة وقانون وسبب من الشغل.')}</${Box}>
          <${Reveal} id="bw"><${OL} items=${A ? ['التعريف: <b>معدل تبادل الداتا</b>، وبيتقاس بـ <b>bps</b>.', 'قانون Shannon: السعة <b>بتتناسب طرديًا</b> مع الـ bandwidth.', 'عشان كده هو بيحدد كمية المعلومات اللي <b>تعدي في نفس الوقت</b>.', 'معظم المؤسسات محتاجة <b>bandwidth عالي</b> عشان يستوعب <b>حجم المعاملات وسرعة النقل</b> المطلوبين لشغلها اليومي.', 'واكتب النوعين: narrowband و broadband.'] : ['Definition: the <b>rate at which data is exchanged</b>, usually measured in <b>bps</b>.', "Shannon's law: capacity is <b>directly proportional</b> to bandwidth.", 'So it decides how much information the channel can carry <b>at one time</b>.', 'Most organizations need <b>high bandwidth</b> to accommodate the <b>transaction volume and transmission speed</b> required to carry out their daily functions.', 'Add the two types: narrowband and broadband.']} /></${Reveal}>
          <${Grow} />
          <${Hand} red=${true}>${t('"why" needs a reason, not a second definition', 'كلمة why عايزة سبب، مش تعريف تاني')}</${Hand}>`),

        page(html`<${Fig} name="is-race" head=${t('Make the file bigger and wait', 'كبّر الملف واستنى')} />`),

        page(html`
          <${H2}>${t('Calculate the wait', 'احسب هتستنى قد إيه')}</${H2}>
          <div className="hf-is10-calc hf-in">time (s) = file size (bits)<br/>${'\u00a0'.repeat(11)}/ bandwidth (bps)<br/>1 Kbps = 1,000 bps<br/>1 Mbps = 1,000,000 bps</div>
          <${P} small=${true}>${X('<b>Worked example ‡:</b> 5,600,000 bits on a 56 Kbps phone line, then on a T1 line (1.544 Mbps).', 'مثال محلول ‡: ملف حجمه 5,600,000 bits على خط تليفون <bdi dir="ltr">56 Kbps</bdi>، وبعدها على خط T1 سرعته <bdi dir="ltr">1.544 Mbps</bdi>.')}</${P}>
          <div className="hf-is10-calc hf-in">5,600,000 / 56,000 = 100 s<br/>5,600,000 / 1,544,000 ≈ 3.6 s</div>
          <${Box} kind="pencil">${S('Your turn: 2,800,000 bits on a standard 56 Kbps phone line. How many seconds?', 'دورك: ملف 2,800,000 bits على خط تليفون عادي <bdi dir="ltr">56 Kbps</bdi>. كام ثانية؟')}
            <${Reveal} id="c1"><div className="hf-is10-calc">2,800,000 / 56,000 = 50 s</div></${Reveal}></${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('Change <b>Kbps</b> to <b>bps</b> before you divide. Forgetting the 1,000 gives 50,000 seconds.', 'حوّل من <b>Kbps</b> لـ <b>bps</b> قبل ما تقسم. لو نسيت الألف هيطلع معاك 50,000 ثانية.')}</${Box}>`),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-shan', /inversely proportional/)}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-unit', /usually measured in/)}</${Box}>`),

        page(html`
          <${H1}>${t('With a wire or without?', 'بسلك ولا من غير سلك؟')}</${H1}>
          <${P} small=${true}>${X('Transmission media are divided into <b>two broad categories</b>:', 'الـ transmission media بتتقسم <b>لنوعين كبار</b>:')}</${P}>
          <${Two} a=${[t('Guided (wired)', 'الـ guided (wired)'), t('Signals are <b>guided along a solid medium</b>.', 'الـ signals ماشية <b>جوه وسط صلب</b>، يعني كابل.')]} b=${[t('Wireless', 'الـ wireless'), t('The signal is <b>broadcast over airwaves</b> as a form of <b>electromagnetic radiation</b>.', 'الـ signal <b>بتتبعت في الهوا</b> على شكل <b>موجات كهرومغناطيسية</b>.')]} />
          <${Two} a=${[t('3 types', '3 أنواع'), 'twisted-pair<br>coaxial cable<br>fiber-optic cable']} b=${[t('3 frequency ranges', '3 مديات ترددات'), 'microwave<br>radio<br>infrared']} />
          <${Grow} />
          <${Talk} who="cam">${X('My picture travels in the air. Am I wireless or guided?', 'صورتي بتمشي في الهوا. أنا guided ولا wireless؟')}</${Talk}>
          <${Talk} who="disk" flip=${true}>${X('No solid medium, so wireless. I arrive through a cable: guided.', 'مفيش وسط صلب، يبقى wireless. أنا جاي في كابل، يبقى guided.')}</${Talk}>`, t('Communications media', 'الـ media')),

        page(html`
          <${Box} kind="exam">${mq('e-media', /Communications media can be divided/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('The trap: two types from the SAME category.', 'الفخ: اختيارين من نفس النوع.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Cut the three cables open', 'افتح التلات كابلات وبص جواهم')}</${H2}>
          <svg className="hf-is10-svg hf-in" viewBox="0 0 320 118" role="img" aria-label="Cross-sections: twisted pair, coaxial, fiber-optic">
            <circle cx="54" cy="46" r="40" className="bx" /><circle cx="42" cy="46" r="13" fill="#C0392B" /><circle cx="66" cy="46" r="13" fill="#2E8B57" /><circle cx="42" cy="46" r="5" fill="#D9A066" /><circle cx="66" cy="46" r="5" fill="#D9A066" />
            <circle cx="160" cy="46" r="40" className="bx" /><circle cx="160" cy="46" r="31" fill="none" stroke="var(--graphite)" strokeWidth="5" strokeDasharray="4 3" /><circle cx="160" cy="46" r="26" fill="var(--hf-grey)" stroke="var(--hf-line)" /><circle cx="160" cy="46" r="8" fill="#D9A066" />
            <circle cx="266" cy="46" r="40" className="bx" />${[[0, 0], [16, 0], [-16, 0], [8, 14], [-8, 14], [8, -14], [-8, -14]].map(([x, y], i) => html`<circle key=${i} cx=${266 + x} cy=${46 + y} r="5" fill="var(--hf-k)" />`)}
            <text x="54" y="108" textAnchor="middle">Twisted-pair</text><text x="160" y="108" textAnchor="middle">Coaxial</text><text x="266" y="108" textAnchor="middle">Fiber-optic</text></svg>
          <${TB} cols="auto 1fr" rows=${A ? [['Twisted-pair', '<b>(رسمة 6.4)</b> أزواج سلوك نحاس معزولة جوه غلاف واحد. ملفوفة على بعض عشان تقلل التشويش، ورخيصة ومنتشرة في التليفونات والـ LAN ‡.'], ['Coaxial', '<b>(رسمة 6.5)</b> سلك في النص، وبعده عازل، وبعده شبكة معدن، وبعدها الغلاف. بيشيل داتا أكتر من الـ twisted-pair، ومعروف من الـ cable TV ‡.'], ['Fiber-optic', '<b>(رسمة 6.6)</b> شعيرات رفيعة جدًا من زجاج أو بلاستيك بتنقل الـ signal <b>ضوء</b>. أعلى bandwidth في التلاتة، والكهربا مش بتأثر عليه، بس أغلى ‡.']] : [['Twisted-pair', '<b>(Figure 6.4)</b> pairs of insulated copper wires inside one jacket. Twisted together to reduce interference; cheap; used for telephones and LANs ‡.'], ['Coaxial', '<b>(Figure 6.5)</b> inner conductor wire, insulation, metal shield, outer jacket. Carries more data than ordinary twisted-pair; known from cable TV ‡.'], ['Fiber-optic', '<b>(Figure 6.6)</b> many very thin strands of glass or plastic that carry the signal as <b>light</b>. Highest bandwidth of the three, no electrical interference, costs more ‡.']]} />
          <${Grow} />
          <${Hand}>${t('(cross-sections drawn by us)', '(القطاعات رسمناها إحنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Now let go of the wire', 'سيب السلك بقى')}</${H2}>
          <${Def}>${X('<b>Wireless communication:</b> the transfer of information between <b>two or more points that are not connected by an electrical conductor</b>.', 'الـ <b>wireless communication</b> هو نقل المعلومات بين <b>نقطتين أو أكتر مش متوصلين بموصل كهربي</b>.<span class="ltr">"not connected by an electrical conductor"</span>')}</${Def}>
          <${P} small=${true}>${X('All wireless signals are sent within a range of frequencies of the <b>electromagnetic spectrum</b>, which represents the entire range of light that exists, <b>from long waves to gamma rays</b>.', 'كل الـ wireless signals بتتبعت في مدى ترددات من الـ <b>electromagnetic spectrum</b>، اللي هو مدى الضوء كله <b>من الموجات الطويلة لحد أشعة جاما</b>.')}</${P}>
          <${P} small=${true}>${X('In wireless networks they are broadcast in one of <b>three frequency ranges</b>:', 'وفي الشبكات اللاسلكية بتبقى في واحد من <b>تلات مديات ترددات</b>:')}</${P}>
          <${OL} items=${['microwave', 'radio', 'infrared'].map(x => A ? 'الـ ' + x : x)} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Satellite</b> and <b>cellular</b> are ways of using wireless. If the question asks for the three <b>frequency ranges</b>, write microwave, radio, infrared.', 'الـ <b>satellite</b> والـ <b>cellular</b> طرق استخدام للـ wireless. لو السؤال عن الـ <b>frequency ranges</b> التلاتة، اكتب microwave و radio و infrared.')}</${Box}>`),

        page(html`
          <${H2}>${t('Two ways over the mountain', 'طريقتين نعدي بيهم الجبل')}</${H2}>
          <svg className="hf-is10-svg hf-in" viewBox="0 0 320 150" role="img" aria-label="Microwave relay towers in line of sight, about 30 miles apart; a satellite about 22,000 miles above the earth">
            <path d="M2 128L34 74L66 128ZM94 128L126 74L158 128Z" className="bx" /><path d="M34 74V50M126 74V50" className="ln" /><path d="M44 40a10 10 0 0 0 0 20M116 40a10 10 0 0 1 0 20" className="ln k" /><path d="M48 50H112" className="ln r" /><text x="80" y="34" textAnchor="middle">about 30 miles</text><text x="80" y="146" textAnchor="middle" className="k">Microwave</text>
            <rect x="236" y="8" width="22" height="16" rx="3" className="bx k" /><path d="M212 11h20v10h-20zM262 11h20v10h-20z" className="bx" /><path d="M190 118L240 30M254 30L304 118" className="ln r" /><path d="M178 128q69-22 138 0" className="ln" /><path d="M183 112a9 9 0 0 0 14 10M311 112a9 9 0 0 1-14 10" className="ln k" /><text x="247" y="74" textAnchor="middle">22,000</text><text x="247" y="91" textAnchor="middle">miles</text><text x="247" y="146" textAnchor="middle" className="k">Satellite</text></svg>
          <${TB} cols="auto 1fr" rows=${A ? [['Microwave', 'إرسال <b>line-of-sight</b>. الأطباق لازم تتحط في <b>أماكن عالية</b> زي الجبال والأبراج والمباني العالية. وبينهم <b>relay stations</b>، والمسافة <b>حوالي 30 ميل</b> (رسمة 6.7).'], ['Satellite', 'القمر الصناعي <b>relay station</b> بيستقبل الـ signal من <b>محطة أرضية</b> ويعيد إرسالها <b>لمحطة تانية</b>. ارتفاعه <b>حوالي 22,000 ميل</b> (رسمة 6.8).']] : [['Microwave', 'A <b>line-of-sight</b> transmission. Dishes must be placed in relatively <b>high locations</b>: atop mountains, towers, and tall buildings. <b>Relay stations</b>, with a path of <b>about 30 miles</b> (Figure 6.7).'], ['Satellite', 'Communications satellites are <b>relay stations that receive signals from one earth station and rebroadcast them to another</b>. <b>Approximately 22,000 miles</b> above the earth (Figure 6.8).']]} />
          <${Grow} />
          <${Hand}>${t('line-of-sight: the two dishes must "see" each other', 'معنى line-of-sight إن الطبقين لازم "يشوفوا" بعض')}</${Hand}>`),

        page(html`<${Fig} name="is-cell" head=${t('Cellular: a call in five steps', 'الـ cellular: مكالمة في خمس خطوات')} />`),

        page(html`
          <${Box} kind="watch">${S('Figure 6.9 writes MTSO as "mobile telephone <b>subscriber</b> office". The standard name is mobile telephone <b>switching</b> office ‡: its job is to switch.', 'السلايد كاتب إن حرف الـ S في MTSO اختصار <b>subscriber</b>. والصح إنه <b>switching</b> ‡، لأن شغلة المكتب التحويل.')}</${Box}>
          <${Box} kind="pencil" title=${t('Guided or wireless?', 'سلكي ولا لاسلكي؟')}>${S('G = guided, W = wireless.', 'الحروف: G يعني guided، و W يعني wireless.')}</${Box}>
          <${Sort} id="gw" bins=${[['G', 'Guided'], ['W', 'Wireless']]} items=${A ? [['كابل الـ fiber-optic', 0], ['إرسال الـ microwave', 1], ['الـ infrared', 1], ['سلك الـ twisted-pair', 0], ['الـ satellite', 1], ['كابل الـ coaxial', 0]] : [['Fiber-optic cable', 0], ['Microwave', 1], ['Infrared', 1], ['Twisted-pair wire', 0], ['Satellite', 1], ['Coaxial cable', 0]]} />`),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-guid', /guided transmission medium/)}</${Box}>
          <${Grow} />
          <${Box} kind="brain">${S('Why must microwave dishes stand on mountains, towers, and tall buildings?', 'ليه أطباق الـ microwave لازم تتحط على جبال وأبراج ومباني عالية؟')}<${Reveal} id="los"><${Hand}>${t('because it is a line-of-sight transmission', 'لأن الإرسال line-of-sight')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Boxes between you and the line', 'الأجهزة اللي بينك وبين الخط')}</${H1}>
          <${P} small=${true}>${X("The slide's list of <b>telecommunications devices</b>:", 'قايمة السلايد للـ <b>telecommunications devices</b>:')}</${P}>
          <${OL} items=${A ? ['الـ <b>modems</b>: analog و digital', 'الـ <b>special-purpose modems</b>: لنوع توصيل معين، زي الـ cable modem والـ cellular modem والـ fax modem ‡', 'الـ <b>multiplexers</b>', 'الـ <b>front-end processors</b>'] : ['<b>modems</b>: analog, digital', '<b>special-purpose modems</b>: made for one kind of connection, such as cable, cellular, and fax modems ‡', '<b>multiplexers</b>', '<b>front-end processors</b>']} />
          <${Def}>${X('<b>Modem</b> (from "modulator/demodulator"): any of a class of electronic devices that <b>convert digital data signals into modulated analog signals</b> suitable for transmission over analog telecommunications circuits <b>and vice versa</b>.', 'الـ <b>modem</b> (من modulator/demodulator) جهاز <b>بيحوّل الـ digital signals لـ analog</b> عشان تمشي على دوائر الـ analog، <b>والعكس</b>.<span class="ltr">"convert digital data signals into modulated analog signals ... and vice versa"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('sending side: modulate. Receiving side: demodulate.', 'المرسل بيعمل modulate، والمستقبل بيعمل demodulate')}</${Hand}>`, t('Devices', 'أجهزة الاتصال')),

        page(html`<${Fig} name="is-modem" head=${t('Watch the wave change', 'اتفرّج على الموجة وهي بتتغيّر')} />`),

        page(html`
          <${Interview} title=${t('The Front-End Processor, exposed', 'الـ Front-End Processor على المكشوف')} sub=${t("Tonight: the host's assistant. (We invented the talk, not the facts.)", 'ضيف الليلة: مساعد الـ host. (الحوار من عندنا، والمعلومات من المحاضرة.)')} lines=${A ? [
            ['المذيع', 'إنت كمبيوتر ولا سلك؟'], ['الـ FEP', '<b>كمبيوتر صغير</b>. واسمي التاني <b>communications processor</b>.'],
            ['المذيع', 'وشغلتك إيه؟'], ['الـ FEP', 'بوصّل الـ <b>host computer</b> بالشبكات، أو بالأجهزة الطرفية: terminals و disk units وطابعات و tape units.'],
            ['المذيع', 'وفايدتك؟'], ['الـ FEP', '<b>بشيل حمل إدارة الاتصالات</b> من على الـ main system processor. في رسمة 6.12 أنا اللي بستقبل وببعت الـ jobs من 1 لـ 4.'],
            ['المذيع', 'والـ multiplexer صاحبك؟'], ['الـ FEP', 'ده <b>بيجمّع الداتا من مصدرين أو أكتر على channel واحدة</b>، ويبعتهالي في link واحد.']
          ] : [
            ['Head First', 'Are you a computer or a cable?'], ['FEP', 'A <b>small-sized computer</b>. They also call me a <b>communications processor</b>.'],
            ['Head First', 'What do you do?'], ['FEP', 'I interface to the <b>host computer</b> a number of networks, or a number of peripheral devices: terminals, disk units, printers, and tape units.'],
            ['Head First', 'And the benefit?'], ['FEP', 'I <b>take the burden of communications management away</b> from the main system processor. In Figure 6.12 I handle incoming and outgoing jobs 1 to 4.'],
            ['Head First', 'And your friend, the multiplexer?'], ['FEP', 'It <b>encodes data from two or more data sources onto a single communication channel</b>, and hands me one link.']
          ]} />`),

        page(html`<${Fig} name="is-mux" head=${t('Figures 6.11 and 6.12 in one picture', 'رسمة 6.11 و 6.12 مع بعض')} />`),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-mux', /Which device encodes data/)}</${Box}>
          <${Grow} />
          <${Box} kind="pencil" title=${t('True or false?', 'صح ولا غلط؟')}>${S('A front-end processor <b>adds</b> the work of communications management to the main system processor.', 'الـ front-end processor <b>بيزوّد</b> شغل إدارة الاتصالات على الـ main system processor.')}
            <${Reveal} id="fep"><${Hand}>${t('False: it takes that burden away.', 'غلط: ده بيشيل الحمل ده من عليه.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Who sells you the line?', 'مين بيبيعلك الخط؟')}</${H1}>
          <${P} small=${true}>${X("<b>Carriers and services</b>: the slide's eight names. The meanings are short and marked ‡.", 'قايمة <b>carriers and services</b>: تمن أسماء في السلايد، ومعانيهم ‡.')}</${P}>
          <${TB} cols="1fr 1.8fr" rows=${A ? [['Common carriers', 'شركة تليفونات بتخدم كل الناس ‡'], ['Value-added carriers', 'بتضيف خدمات على الخطوط وتبيعها بمقابل ‡'], ['Switched and dedicated lines', 'الـ switched بيتفتح لكل مكالمة، والـ dedicated توصيلة ثابتة بين نقطتين ‡'], ['PBX', 'سنترال داخلي خاص بالمؤسسة ‡<br><span class="ltr">private branch exchange</span>'], ['WATS', 'محاسبة للي مكالماته البعيدة كتير ‡<br><span class="ltr">wide-area telecommunications service</span>'], ['Phone and dialing services', 'خدمات التليفون والاتصال'], ['DSL', 'سريع وبييجي <b>على خط التليفون العادي</b><br><span class="ltr">digital subscriber line</span>'], ['T1 carrier', 'خط سريع جدًا <bdi dir="ltr">1.544 Mbps</bdi> <b>للشركات والجامعات</b>']] : [['Common carriers', 'telephone companies that serve the public ‡'], ['Value-added carriers', 'add extra services over the lines and sell them for a fee ‡'], ['Switched and dedicated lines', 'switched: set up for each call; dedicated: a constant connection between two points ‡'], ['PBX', 'private branch exchange: a private telephone switching system in an organization ‡'], ['WATS', 'wide-area telecommunications service: a billing plan for heavy users of long-distance calls ‡'], ['Phone and dialing services', 'services of the phone line'], ['DSL', 'digital subscriber line: fast, <b>over standard phone lines</b>'], ['T1 carrier', 'very fast, 1.544 Mbps, for <b>corporations and universities</b>']]} />`, t('Carriers and services', 'الـ carriers والخدمات')),

        page(html`
          <${H2}>${t('ISDN: one switch in the middle', 'الـ ISDN: سنترال في النص')}</${H2}>
          <${P} small=${true}>${X('<b>Figure 6.13, ISDN network switching.</b> The local switching center joins two kinds of access:', 'رسمة 6.13: الـ <b>local switching center</b> في النص بيربط نوعين توصيل:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Basic access', 'فاكس وتليفون و terminals'], ['Primary access', 'بيعدي على <b>PBX</b>، وبعده multimedia computer وفيديو بطيء وتليفونات وفاكس']] : [['Basic access', 'facsimile, telephone, terminals'], ['Primary access', 'through a <b>PBX</b> to a multimedia computer, slow-motion video, telephones, and facsimile']]} />
          <${P} small=${true}>${X('Services on the other side:', 'والخدمات في الناحية التانية:')}</${P}>
          <${UL} items=${A ? ['المكالمات البعيدة، والفيديو، والصوت', 'البريد السريع، والمعلومات وقواعد البيانات', 'الأمان، وقراءة العدادات، والشراء من الكتالوج'] : ['long-distance carriers, video services, voice services', 'express mail, information and database services', 'security services, utility meter reading, catalog shopping']} />
          <${Def}>${X('<b>ISDN</b> = Integrated Services Digital Network: digital service that carries voice, video, and data over phone lines. <b>Convergence</b> = voice, video, and data sharing one network ‡.', 'الـ <b>ISDN</b> خدمة digital بتشيل صوت وفيديو وداتا على خطوط التليفون. والـ <b>convergence</b> إن التلاتة دول بقوا على شبكة واحدة ‡.<span class="ltr">Integrated Services Digital Network</span>')}</${Def}>
          <${Grow} />
          <${Hand}>${t('The figure has no written definition, so ours carry ‡.', 'الرسمة مفيهاش تعريف مكتوب، فالمعاني عليها ‡.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Table 6.1: speed and price', 'جدول 6.1: السرعة والسعر')}</${H2}>
          <${TB} cols="auto 1.75fr 1fr" head=${true} rows=${A ? [['الخدمة', 'السرعة', 'في الشهر'], ['Phone', '<bdi dir="ltr">56 Kbps</bdi>', '<bdi dir="ltr">$10–$40</bdi>'], ['ISDN', '<bdi dir="ltr">64–128 Kbps</bdi>', '<bdi dir="ltr">$50–$150</bdi>'], ['DSL', '<bdi dir="ltr">500 Kbps–1.544 Mbps</bdi>', '<bdi dir="ltr">$20–$120</bdi><br>+ التليفون'], ['Cable modem', 'بيستقبل لحد <bdi dir="ltr">1.544 Mbps</bdi><br>وبيبعت لحد <bdi dir="ltr">500 Kbps</bdi> ‡', '<bdi dir="ltr">$20–$120</bdi>'], ['T1', '<bdi dir="ltr">1.544 Mbps</bdi>', '<bdi dir="ltr">$600–$1,200</bdi>'], ['Satellite', 'نازل <bdi dir="ltr">300–800 Kbps</bdi><br>وطالع <bdi dir="ltr">60–300 Kbps</bdi>', '<bdi dir="ltr">$30–$120</bdi>']] : [['Service', 'Speed', 'Per month'], ['Phone', '56 Kbps', '$10–$40'], ['ISDN', '64–128 Kbps', '$50–$150'], ['DSL', '500 Kbps–1.544 Mbps', '$20–$120 + phone'], ['Cable modem', 'receive up to 1.544 Mbps,<br>send up to 500 Kbps ‡', '$20–$120'], ['T1', '1.544 Mbps', '$600–$1,200'], ['Satellite', 'down 300–800 Kbps<br>up 60–300 Kbps', '$30–$120']]} />
          <${Box} kind="watch">${S('The slide swaps the cable modem row: it prints 500 Kbps for receiving and 1.544 Mbps for sending. A cable modem <b>receives faster than it sends</b> ‡. (Prices: early 2000s ‡)', 'السلايد قالب صف الـ cable modem: كاتب إن الإرسال أسرع. والصح إنه <b>بيستقبل أسرع ما بيبعت</b> ‡. (الأسعار قديمة ‡)')}</${Box}>
          `, t('Table 6.1', 'جدول 6.1')),

        page(html`
          <${H2}>${t('Table 6.1: good and bad', 'جدول 6.1: المميزات والعيوب')}</${H2}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['الخدمة', 'المميزات', 'العيوب'], ['Phone', 'رخيص ومتوفر في كل حتة', 'بطيء جدًا على الفيديو وتنزيل الملفات الكبيرة'], ['ISDN', 'سريع للفيديو والتطبيقات التانية', 'أغلى، ومش متوفر في كل مكان'], ['DSL', 'سريع، وعلى خط التليفون العادي', 'أغلى شوية، ومش متوفر في كل مكان'], ['Cable', 'سريع، وعلى الكابل الموجود في البيت', 'أغلى شوية، ومش متوفر في كل مكان'], ['T1', 'broadband سريع جدًا، للشركات والجامعات', 'غالي جدًا، ومصاريف تركيب عالية، واشتراك شهري حسب المسافة'], ['Satellite', 'ينفع لو مفيش cable ولا DSL، والداتا ممكن تيجي مع التليفزيون', 'التركيب ممكن يوصل لكام مية دولار']] : [['Service', 'Advantages', 'Disadvantages'], ['Phone', 'Low cost and broadly available', 'Too slow for video and downloads of large files'], ['ISDN', 'Fast for video and other applications', 'Higher costs, not everywhere'], ['DSL', 'Fast; comes over standard phone lines', 'Slightly higher costs, not everywhere'], ['Cable', 'Fast; uses existing cable that comes into the home', 'Slightly higher costs, not everywhere'], ['T1', 'Very fast broadband, for corporations and universities', 'Very expensive; high installation fee; monthly fee by distance'], ['Satellite', 'Works without cable or DSL; data can come bundled with TV', 'Installation fees can be several hundred dollars']]} />
          <${Grow} />
          <${Hand} arrow="up">${t('cheapest and slowest: phone. Most expensive: T1.', 'الأرخص والأبطأ هو التليفون، والأغلى هو الـ T1.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Which line would you sell them?', 'تبيعلهم أنهي خط؟')}</${H2}>
          <${P} small=${true}>${X('Four customers (ours). Tap the customer, then the line.', 'أربع زباين (من عندنا). اضغط على الزبون وبعدها الخط.')}</${P}>
          <${Match} id="sell" left=${A ? ['جامعة عايزة خط سريع جدًا ومعاها فلوس', 'قرية مفيهاش cable ولا DSL', 'بيت عايز سرعة على خط التليفون الموجود', 'واحد بيبعت إيميلات بس وعايز الأرخص'] : ['A university: very fast, big budget', 'A village with no cable and no DSL', 'A home that wants speed over its phone line', 'Only e-mail, and the cheapest']} right=${['Satellite', 'Standard phone', 'T1', 'DSL']} answer=${[2, 0, 3, 1]} />
          <${Grow} />
          <${Talk} who="cust">${X('I pay for T1 every month, and I only read e-mail...', 'أنا بدفع اشتراك T1 كل شهر، وأنا بقرا إيميلات بس...')}</${Talk}>`),

        page(html`
          <${H1}>${t('What shape is your network?', 'شبكتك شكلها إيه؟')}</${H1}>
          <${Def}>${X('<b>Network topology:</b> the <b>shape or structure of a network, including the arrangement of the communication links and hardware devices</b> on the network.', 'الـ <b>network topology</b> هي <b>شكل أو هيكل الشبكة، بما فيه ترتيب الـ communication links والأجهزة</b> عليها.<span class="ltr">"the shape or structure of a network, including the arrangement of the communication links and hardware devices"</span>')}</${Def}>
          <${P} small=${true}>${X('The three most common in use today: <b>star, bus, and mesh</b>. Written question in <b>2022/23</b> (define + identify three) and in the <b>summer 2026/27</b> paper (define + discuss the types).', 'أشهر تلاتة مستخدمين النهارده: <b>star و bus و mesh</b>. جت مقالي في <bdi dir="ltr">2022/23</bdi> (عرّف واذكر تلاتة)، وفي صيفي <bdi dir="ltr">2026/27</bdi> (عرّف واشرح الأنواع).')}</${P}>
          <div className="hf-is10-two hf-in" style=${{ gridTemplateColumns: '1fr 1fr 1fr' }}>${['star', 'bus', 'mesh'].map(k => html`<div key=${k}><${Mini} k=${k} /><p style=${{ textAlign: 'center', fontWeight: 800 }}>${k[0].toUpperCase() + k.slice(1)}</p></div>`)}</div>
          <${Grow} />
          <${Hand} red=${true}>${t('Draw one small picture for each type. It takes ten seconds.', 'ارسم رسمة صغيرة لكل نوع. مش هتاخد عشر ثواني.')}</${Hand}>`, t('Network topology', 'الـ network topology')),

        page(html`
          <${H2}>${t('Star and bus', 'الـ star والـ bus')}</${H2}>
          <${Row} k="star">${X('<b>Star:</b> all network devices connect to one another through a <b>single central device called the hub node</b>.', 'الـ <b>star</b>: كل الأجهزة متوصلة ببعض عن طريق <b>جهاز مركزي واحد اسمه hub node</b>.')}</${Row}>
          <${UL} items=${A ? ['لو <b>link</b> وقع: الجهاز اللي عليه <b>بس</b> بيفصل.', 'لو <b>الـ hub</b> وقع: <b>كل</b> الأجهزة في الشبكة مش هتعرف تتواصل.'] : ['A failure in any <b>link</b> isolates <b>only</b> the device connected to that link.', 'If the <b>hub</b> fails, <b>all</b> devices on the entire network will be unable to communicate.']} />
          <${Row} k="bus">${X('<b>Bus:</b> all network devices are connected to a <b>common backbone</b> that serves as a shared communications medium.', 'الـ <b>bus</b>: كل الأجهزة متوصلة بـ <b>backbone مشترك</b>، هو الوسط اللي الكل بيستخدمه.')}</${Row}>
          <${UL} items=${A ? ['الجهاز بيبعت <b>broadcast message</b>. الكل بيشوفها، بس <b>المقصود بيها بس هو اللي يقبلها ويعالجها</b>.', 'سهلة في التركيب، لكن أي قطع في كابل الـ bus <b>بيوقف كل النقل</b>.'] : ['A device sends a <b>broadcast message</b>. All devices can "see" it, but <b>only the intended recipient actually accepts and processes it</b>.', 'Easy to install, but a fault or break in the bus cable <b>stops all transmission</b>.']} />`),

        page(html`
          <${H2}>${t('Mesh: always another way', 'الـ mesh: دايمًا فيه طريق تاني')}</${H2}>
          <${Row} k="mesh">${X('<b>Mesh:</b> uses <b>multiple access points</b> to link a series of devices that speak to each other to form a network connection <b>across a large area</b>.', 'الـ <b>mesh</b>: بتستخدم <b>كذا access point</b> عشان توصّل أجهزة بتكلم بعض على <b>مساحة كبيرة</b>.')}</${Row}>
          <${UL} items=${A ? ['الرسايل بتعدي من حوالين الطرق المسدودة، و <b>بتنط (hopping)</b> من node لـ node لحد ما توصل.', '<b>قوية جدًا (very robust)</b>: لو node وقع، الباقي لسه بيكلم بعضه مباشرة أو عن طريق <b>node وسيط</b> أو أكتر.', 'التمن: <b>كابلات كتير</b> و <b>I/O ports</b> كتير.'] : ['Communications are routed by allowing continuous connections and by <b>bypassing blocked paths by "hopping"</b> from node to node until a connection can be established.', '<b>Very robust:</b> if one node fails, all the other nodes can still communicate, directly or through one or more <b>intermediate nodes</b>.', 'The price: a <b>great amount of cabling</b> and many <b>I/O ports</b>.']} />
          <${P} small=${true}>${X('<b>Fully connected mesh:</b> every device has a link to every other device. The class figure has 5 devices ‡:', 'لو كل جهاز متوصل بكل الباقي اسمها <b>fully connected mesh</b>. رسمة السلايد فيها 5 أجهزة ‡:')}</${P}>
          <div className="hf-is10-calc hf-in">links = n(n − 1) / 2<br/>5 × 4 / 2 = 10 links</div>
          <${Reveal} id="m6" label=${t('And with 6 devices?', 'طب لو 6 أجهزة؟')}><div className="hf-is10-calc">6 × 5 / 2 = 15 links</div></${Reveal}>`),

        page(html`<${Fig} name="is-topology" head=${t('Break it yourself', 'اكسرها بإيدك')} />`),

        page(html`
          <${H2}>${t('Three more shapes', 'تلات أشكال كمان')}</${H2}>
          <${Row} k="ring">${X('<b>Ring:</b> a closed circle; each device has a repeater in the class figure. Relatively <b>easy to install and reconfigure</b>. But traffic is <b>unidirectional</b>, and a <b>break in the ring can disable the entire network</b>.', 'الـ <b>ring</b>: دايرة مقفولة، وفي الرسمة مع كل جهاز repeater. <b>سهلة في التركيب وإعادة الترتيب</b>. بس الداتا في <b>اتجاه واحد</b>، و <b>أي قطع ممكن يوقف الشبكة كلها</b>.')}</${Row}>
          <${Row} k="tree">${X('<b>Hierarchical:</b> devices arranged in <b>levels like a tree</b>. In the figure: one computer on top, three below it, and one under each of the three.', 'الـ <b>hierarchical</b>: الأجهزة على <b>مستويات زي الشجرة</b>. في الرسمة: جهاز فوق، وتحته تلاتة، وتحت كل واحد فيهم جهاز.')}</${Row}>
          <${Row} k="hybrid">${X('<b>Hybrid:</b> a <b>combination of two or more topologies</b> ‡. The figure looks like a star with an extra direct link between two of the outer computers.', 'الـ <b>hybrid</b>: <b>خليط من نوعين أو أكتر</b> ‡. في الرسمة شكلها star ومعاها link زيادة بين جهازين من اللي على الأطراف.')}</${Row}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Two lists.</b> Older lecture, five: ring, bus, hierarchical, star, hybrid. Newer slides, <b>three most common</b>: star, bus, mesh. "Three common topologies in use today" = star, bus, mesh.', 'فيه <b>قايمتين</b>. القديمة خمسة: ring و bus و hierarchical و star و hybrid. والأحدث <b>أشهر تلاتة</b>: star و bus و mesh. لو قال three common اكتب التلاتة دول.')}</${Box}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Star and Mesh. Who survives? (the talk is ours)", 'كلام الليلة: الـ Star والـ Mesh. مين بيستحمل؟ (الحوار من عندنا)')} />
          <${Chat} names=${['Star', 'Mesh']} lines=${A ? [
            [0, 'أنا بسيط: جهاز واحد في النص وكله متوصل بيه.'], [1, 'ولو الجهاز ده وقع؟'], [0, 'ساعتها... <b>كله بيقف</b>.'], [1, 'عندي أنا لو node وقع، الباقي <b>لسه بيكلم بعضه</b>.'],
            [0, 'بس لو link عندي اتقطع، <b>جهاز واحد بس</b> بيفصل.'], [1, 'وعندي الرسالة <b>بتنط</b> من طريق تاني.'], [0, 'وكام كابل عندك لخمس أجهزة؟'], [1, 'احم... <b>عشرة</b>. وده غير الـ I/O ports.']
          ] : [
            [0, 'I am simple: one device in the middle, everyone plugs into it.'], [1, 'And if that device dies?'], [0, 'Then... <b>everything stops</b>.'], [1, 'With me, if one node fails the others <b>still communicate</b>.'],
            [0, 'But if a link breaks, I lose <b>only one device</b>.'], [1, 'And I just <b>hop</b> another way.'], [0, 'How many links do you need for five devices?'], [1, 'Ahem... <b>ten</b>. Plus the I/O ports.']
          ]} />
          <${Grow} />
          <${Hand}>${t('A good compare answer: how they connect + what happens when something fails.', 'إجابة المقارنة الحلوة: متوصلين إزاي + إيه اللي يحصل لو حاجة وقعت.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Name that shape (6 scenes)', 'سمّي الشكل (6 مواقف)')}</${H2}>
          <${TopoGame} />`),

        page(html`
          <${Box} kind="exam">${mq('e-star', /central device, commonly a switch/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('hub or switch in the middle: still a star', 'لو في النص hub أو switch، برضه star')}</${Hand}>`),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-link', /In a star network, one of the links breaks/)}</${Box}>
          <${Grow} />
          <${Box} kind="brain">${S('And if the <b>hub</b> had stopped instead of the link?', 'طب لو اللي وقع هو <b>الـ hub</b> مش الـ link؟')}<${Reveal} id="hubq"><${Hand}>${t('all devices on the entire network would be unable to communicate', 'كل الأجهزة في الشبكة مش هتعرف تتواصل')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-mesh', /described as very robust/)}</${Box}>
          <${Grow} />
          <${Reveal} id="topodef" label=${t('One more: what does "topology" describe?', 'كمان واحدة: كلمة topology بتوصف إيه؟')}><${Def}>${X('The <b>shape</b> of the network and the <b>arrangement</b> of its links. Not the rules (protocol), not the rate (bandwidth), not the programs (network software).', 'بتوصف <b>شكل</b> الشبكة و <b>ترتيب</b> الـ links. مش القواعد (protocol)، ولا السرعة (bandwidth)، ولا البرامج (network software).')}</${Def}></${Reveal}>`),

        page(html`
          <${H1}>${t('How far does it reach?', 'الشبكة واصلة لحد فين؟')}</${H1}>
          <${P} small=${true}>${X('A network is classified by the <b>physical distance between the nodes</b> and the <b>communications and services it provides</b>.', 'الشبكة بتتصنف حسب <b>المسافة بين الـ nodes</b> وحسب <b>الاتصالات والخدمات اللي بتقدمها</b>.')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['PAN', '<span class="ltr"><b>Personal</b> area network</span>شبكة <b>wireless</b> بتوصّل الأجهزة <b>القريبة من شخص واحد</b>: لابتوب وكاميرا وطابعة محمولة <b>من غير كابلات</b>.'], ['LAN', '<span class="ltr"><b>Local</b> area network</span>بتوصّل الأجهزة في <b>مساحة صغيرة زي مكتب أو بيت أو كذا دور في مبنى</b>.'], ['MAN', '<span class="ltr"><b>Metropolitan</b> area network</span>بتوصّل المستخدمين وأجهزتهم في منطقة <b>بحجم campus أو مدينة</b>.'], ['WAN', '<span class="ltr"><b>Wide</b> area network</span>بتوصّل <b>مناطق جغرافية كبيرة</b>.']] : [['PAN', '<b>Personal area network:</b> a <b>wireless</b> network that connects information technology devices <b>close to one person</b>: a laptop, digital camera, and portable printer <b>without cables</b>.'], ['LAN', '<b>Local area network:</b> connects computer systems and devices <b>within a small area, such as an office, home, or several floors in a building</b>.'], ['MAN', '<b>Metropolitan area network:</b> connects users and their computers in a geographical area that <b>spans a campus or city</b>.'], ['WAN', '<b>Wide area network:</b> connects <b>large geographic regions</b>.']]} />
          <${Grow} />
          <${Hand}>${t('Our memory line: Person, Building, City, World.', 'حيلة من عندنا: شخص، مبنى، مدينة، عالم.')}</${Hand}>`, t('Network types', 'أنواع الشبكات')),

        page(html`<${Fig} name="is-distance" head=${t('Four ovals, one inside the other', 'أربع دواير جوه بعض')} />`),

        page(html`<${Box} kind="exam">${mq('e-lan', /best describes a LAN/)}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('The wrong choices describe <b>other</b> things: many countries is a WAN, wearable devices is a PAN, and satellite is a medium.', 'الاختيارات الغلط بتوصف حاجات <b>تانية</b>: كذا دولة يبقى WAN، وأجهزة بتتلبس يبقى PAN، والـ satellite ده وسط نقل.')}</${Box}>`),

        page(html`
          <${H2}>${t("The lecture's own examples", 'أمثلة المحاضرة نفسها')}</${H2}>
          <${P} small=${true}>${X('<b>Figure 6.15, a typical LAN in a bus topology.</b> All users within an office building connect to each other\'s devices for rapid communication. A user in research and development sends a document from her computer to a printer in the <b>desktop publishing center</b>.', 'رسمة 6.15: <b>LAN عادية على bus topology</b>. كل المستخدمين في المبنى واصلين لأجهزة بعض. موظفة في البحث والتطوير بتبعت ملف من جهازها يتطبع في <b>مركز النشر</b>.')}</${P}>
          <${P} small=${true}>${X('<b>Figure 6.16, a WAN.</b> The basic long-distance network used by organizations and individuals around the world. The connections may be any combination of <b>satellites, microwave, or cabling</b>.', 'رسمة 6.16: <b>الـ WAN</b>، شبكة المسافات البعيدة للمؤسسات والأفراد حوالين العالم. والتوصيل أي خليط من <b>satellites أو microwave أو كابلات</b>.')}</${P}>
          <${Talk} who="dev">${X('I have never used a WAN in my life.', 'أنا عمري ما استخدمت WAN.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Ever made a <b>long-distance telephone call</b>? Then you were using a WAN.', 'عملت <b>مكالمة بعيدة</b> قبل كده؟ يبقى كنت بتستخدم WAN.')}</${Talk}>
          <${P} small=${true}>${X('The older lecture lists the types as:', 'المحاضرة القديمة كاتبة الأنواع كده:')}</${P}>
          <${UL} items=${A ? ['الـ LAN والـ WAN', 'الـ international networks (بتربط بين الدول ‡)', 'الـ home and small business networks'] : ['local area networks, wide area networks', 'international networks (they link systems between countries ‡)', 'home and small business networks']} />`),

        page(html`
          <${H2}>${t('Figure 6.17: the network in your home', 'رسمة 6.17: شبكة البيت')}</${H2}>
          <${Chain} items=${A ? [['Internet service provider', 'شركة الإنترنت'], ['Drop wire or entrance cable', 'السلك الداخل للبيت'], ['Network interface device / router', 'الـ router'], ['Hub', 'بيوزّع على الأجهزة'], ['Category 5 copper wiring', 'سلوك نحاس'], ['RJ-45 jacks', 'المخارج'], ['Computers', 'الأجهزة']] : [['Internet service provider'], ['Drop wire or entrance cable'], ['Network interface device / router'], ['Hub'], ['Category 5 copper wiring'], ['RJ-45 jacks'], ['Computers']]} />
          <${Grow} />
          <${Box} kind="brain">${S('The hub is in the middle and every computer has its own wire to it. Which topology is your home?', 'الـ hub في النص، وكل كمبيوتر ليه سلك لوحده. بيتك على أنهي topology؟')}<${Reveal} id="home"><${Hand}>${t('a star, with the hub in the middle (our reading)', 'على star، والـ hub في النص (بفهمنا إحنا)')}</${Hand}></${Reveal}></${Box}>`),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-pan', /laptop, digital camera and portable printer/)}</${Box}>
          <${Grow} />
          <${Box} kind="pencil">${S('Sites in Cairo, London and Tokyo joined by satellites and cables; inside each site one hub node connects all devices. Name both networks.', 'مواقع في القاهرة ولندن وطوكيو متوصلة بـ satellites وكابلات، وجوه كل موقع hub node واحد. سمّي الاتنين.')}<${Reveal} id="sites"><${Hand}>${t('The sites form a WAN; each site is a star.', 'المواقع مع بعض WAN، وكل موقع لوحده star.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Where is the work done?', 'الشغل بيتعمل فين؟')}</${H1}>
          <${P} small=${true}>${X('<b>Basic processing strategies</b> (the slide gives the names only, meanings ‡):', 'استراتيجيات الـ <b>processing</b> تلاتة، ومعانيهم ‡:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Centralized', 'كل الشغل في <b>مكان واحد</b>'], ['Decentralized', 'أماكن مختلفة و <b>مش متوصلة</b> ببعض'], ['Distributed', 'أجهزة في أماكن مختلفة <b>متوصلة بشبكة</b> وبتقسم الشغل']] : [['Centralized', 'all processing in <b>one location</b>'], ['Decentralized', 'separate devices at different locations, <b>not connected</b> to each other'], ['Distributed', 'computers at different locations <b>connected by a network</b> that share the work']]} />
          <${Def}>${X('<b>Network architecture:</b> how <b>hardware, software, connectivity, communication protocols, and modes of transmission combine to form a network</b>. It plays an important role in <b>connectivity</b>.', 'الـ <b>network architecture</b> هي إزاي <b>الـ hardware والـ software والـ connectivity والـ protocols وطرق النقل بيتجمعوا عشان يعملوا شبكة</b>. ومهمة لأن ليها دور كبير في الـ <b>connectivity</b>.<span class="ltr">"how hardware, software, connectivity, communication protocols, and modes of transmission combine to form a network"</span>')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Topology</b> is the shape. <b>Architecture</b> is how everything combines, and its two categories are <b>peer-to-peer</b> and <b>client/server</b>.', 'الـ <b>topology</b> هي الشكل، والـ <b>architecture</b> نوعين: <b>peer-to-peer</b> و <b>client/server</b>.')}</${Box}>`, t('Architecture', 'الـ architecture')),

        page(html`
          <${H2}>${t('Final 2023/24: explain both, with diagrams', 'فاينل 2023/24: اشرح الاتنين بالرسم')}</${H2}>
          <svg className="hf-is10-svg hf-in" viewBox="0 0 320 124" role="img" aria-label="Client/server: three clients, a network, a server. Peer-to-peer: four nodes linked directly">
            <path d="M54 19L84 52M54 52H84M54 85L84 52M116 52H130" className="ln" />${[6, 39, 72].map(y => html`<g key=${y}><rect x="2" y=${y} width="54" height="26" rx="5" className="bx" /><text x="29" y=${y + 18} textAnchor="middle">Client</text></g>`)}
            <ellipse cx="97" cy="52" rx="21" ry="16" className="bx" /><text x="97" y="57" textAnchor="middle">Net</text><rect x="127" y="34" width="54" height="36" rx="5" className="bx k" /><text x="154" y="57" textAnchor="middle" style=${{ fontSize: '13px' }}>Server</text>
            <path d="M212 20H296V84H212ZM212 20L296 84M296 20L212 84" className="ln" />${[[212, 20], [296, 20], [212, 84], [296, 84]].map(([x, y], i) => html`<g key=${'n' + i}><circle cx=${x} cy=${y} r="17" className="bx k" /><text x=${x} y=${y + 5} textAnchor="middle">${i + 1}</text></g>`)}
            <text x="88" y="118" textAnchor="middle" className="k">Client/server</text><text x="254" y="118" textAnchor="middle" className="k">Peer-to-peer</text></svg>
          <${TB} cols="78px 1fr 1fr" head=${true} rows=${A ? [['', 'Client/server', 'Peer-to-peer'], ['الأدوار', 'الـ servers متخصصة في وظايف، والـ clients بتطلب', 'كل جهاز client و server'], ['server مخصوص؟', 'أيوه', 'لأ'], ['مناسب لـ ‡', 'شبكات أكبر محتاجة تحكم وأمان مركزي', 'شبكات صغيرة'], ['العيب ‡', 'الـ server بفلوس، ولو وقع كل الـ clients تتأثر', 'صعب إدارته وتأمينه لما يكبر']] : [['', 'Client/server', 'Peer-to-peer'], ['Roles', 'Servers dedicated to special functions; clients request services', 'Every device is both a client and a server'], ['Dedicated server?', 'Yes', 'No'], ['Suits ‡', 'Larger networks: central control and security', 'Small networks, few computers'], ['Weak point ‡', 'The server costs money; its failure affects all clients', 'Hard to manage and secure when it grows']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('4 marks: two explanations + two drawings', 'عليه 4 درجات: شرحين ورسمتين')}</${Hand}>`),

        page(html`<${Fig} name="is-architecture" head=${t('Tap all four', 'اضغط على الأربعة')} />`),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${P} small=${true}>${X('<b>Servers</b> are dedicated to: database management, data storage, printing, communications, network security, and program execution. <b>Each server is accessible by all computers on the network.</b>', 'الـ <b>servers</b> متخصصة في: إدارة الـ database، والتخزين، والطباعة، والاتصالات، وأمان الشبكة، وتشغيل البرامج. و <b>كل الأجهزة تقدر توصل لأي server</b>.')}</${P}>
          <${Sort} id="cs" bins=${[['C', 'Client'], ['S', 'Server']]} items=${A ? [['بيطلب الخدمة', 0], ['بيوزّع البرامج والملفات لما تتطلب', 1], ['بيقدم الـ user interface', 0], ['متخصص في إدارة الـ database', 1], ['بيعرض النتيجة للمستخدم', 0]] : [['Requests services', 0], ['Distributes programs and data files on request', 1], ['Provides a user interface', 0], ['Is dedicated to database management', 1], ['Presents results to the user', 0]]} />
          <${P} small=${true}>${X('Once data is moved to the client, it <b>may be processed on the client</b>.', 'لما الداتا توصل للـ client <b>ممكن تتعالج عنده</b>.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('<b>File server</b> (Figure 6.19): sends the <b>entire file</b>; a program on the <b>user\'s personal computer</b> then analyzes, manipulates, formats, and displays the data. <b>Terminal-to-host</b> (Figure 6.18): a "dumb" terminal; the host does all the processing ‡.', 'الـ <b>file server</b> (رسمة 6.19) بيبعت <b>الملف كله</b>، وبرنامج على <b>جهاز المستخدم</b> بيحلل ويعدّل ويعرض. والـ <b>terminal-to-host</b> (رسمة 6.18) فيه terminal "غبي"، والـ host بيعمل كل الشغل ‡.')}</${P}>`),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-p2p', /In a peer-to-peer network, each device/)}</${Box}>
          <${Grow} />
          <${Box} kind="pencil">${S('A PC receives the <b>entire file</b> from a server and does the analysis itself. What do we call this connection?', 'كمبيوتر استلم <b>الملف كله</b> من server وعمل التحليل بنفسه. التوصيلة دي اسمها إيه؟')}<${Reveal} id="fsq"><${Hand}>${t('a file server connection', 'اسمها file server connection')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Follow the rules', 'الكل ماشي على القواعد')}</${H1}>
          <${P} small=${true}>${X('<b>Network software</b> (slide names, meanings ‡):', 'الـ <b>network software</b> نوعين، ومعانيهم ‡:')}</${P}>
          <${UL} items=${A ? ['الـ <b>network operating systems (NOS)</b>: بيتحكم في أجهزة الشبكة ويخليها تكلم بعض', 'الـ <b>network management software</b>: المسؤول بيراقب الشبكة ويحميها من مكان واحد'] : ['<b>Network operating systems (NOS):</b> control the computers and devices on a network and let them communicate', '<b>Network management software:</b> lets a manager monitor and protect the network from one place']} />
          <${P} small=${true}>${X('<b>Protocol:</b> the set of rules that the sender and the receiver follow. The slide\'s list:', 'الـ <b>protocol</b>: القواعد اللي المرسل والمستقبل ماشيين عليها:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['OSI', '<span class="ltr">Open Systems Interconnection model</span>'], ['TCP/IP', 'بتاع الإنترنت ‡<span class="ltr">Transmission Control Protocol / Internet Protocol</span>'], ['SNA', 'بتاع شركة IBM ‡<span class="ltr">Systems Network Architecture</span>'], ['Ethernet', '<b>أكتر تكنولوجيا LAN متركبة</b>'], ['ATM', '<span class="ltr">Asynchronous Transfer Mode</span>'], ['Bluetooth', 'لاسلكي قصير المدى، زي الـ PAN ‡']] : [['OSI', 'Open Systems Interconnection model'], ['TCP/IP', 'Transmission Control Protocol / Internet Protocol: the protocol of the Internet ‡'], ['SNA', "Systems Network Architecture: IBM's architecture ‡"], ['Ethernet', 'the <b>most widely installed local area network (LAN) technology</b>'], ['ATM', 'Asynchronous Transfer Mode'], ['Bluetooth', 'short-range wireless, as in a PAN ‡']]} />
          <${Grow} />
          <${Hand}>${t('The slide prints "(TM)"; it means ATM ‡. Not the bank machine!', 'السلايد كاتبها TM والمقصود ATM ‡. ومش ماكينة البنك!')}</${Hand}>`, t('Protocols and OSI', 'الـ protocols والـ OSI')),

        page(html`
          <${H1}>${t('Seven layers', 'سبع طبقات')}</${H1}>
          <${Talk} who="cpu">${X('I am brand A. He is brand B with another operating system. How do we talk?', 'أنا شركة A وعليا operating system، وهو شركة B وعليه واحد تاني. هنتكلم إزاي؟')}</${Talk}>
          <${Def}>${X('The <b>OSI model</b> is designed to permit communication among <b>different computers from different manufacturers using different operating systems</b>, as long as each <b>conforms to the OSI model</b>.', 'الـ <b>OSI model</b> معمول عشان <b>أجهزة من شركات مختلفة وعليها operating systems مختلفة</b> تقدر تتواصل، بشرط كل واحد <b>يمشي على الموديل</b>.')}</${Def}>
          <div className="hf-is10-chain hf-in">${['Application', 'Presentation', 'Session', 'Transport', 'Network', 'Data Link', 'Physical'].map((x, i) => html`<div key=${i}><i>${7 - i}</i><span><b style=${{ color: 'var(--hf-red)' }}>${x[0]}</b>${x.slice(1)}</span></div>`)}</div>
          <${Grow} />
          <${Hand}><bdi dir="ltr">All People Seem To Need Data Processing ‡</bdi></${Hand}>`),

        page(html`
          <${H2}>${t('The job of each layer (Figure 6.21)', 'شغلانة كل طبقة (رسمة 6.21)')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['7 Application', 'بتتحكم في إدخال المستخدم من الـ terminal، وتشغّل برنامجه على الـ host'], ['6 Presentation', 'بتنسّق الداتا عشان تتعرض للمستخدم أو الـ host، زي عدد السطور في الشاشة والحروف في السطر'], ['5 Session', 'بتبدأ كل session وتحافظ عليها وتنهيها. والـ session هي كل الـ frames بتاعة نشاط معين مع إشارات البداية والنهاية'], ['4 Transport', 'بتخلي الـ user والـ host nodes يتواصلوا، وتظبط السريع مع البطيء، ومتحمّلش جهاز فوق طاقته'], ['3 Network', 'بتخلي الـ physical layer تنقل الـ frames من node لـ node'], ['2 Data Link', 'بتحط الداتا في record اسمه <b>frame</b>، وبتكشف الأخطاء'], ['1 Physical', 'بتنقل الداتا من node لـ node']].map(r => ['<bdi dir="ltr">' + r[0] + '</bdi>', r[1]]) : [['7 Application', "controls user input from the terminal and executes the user's application program in the host computer"], ['6 Presentation', 'formats the data so that it can be presented to the user or the host, e.g. lines per screen, characters per line'], ['5 Session', 'initiates, maintains, and ends each session: all the frames of a particular activity plus the signals of its beginning and end'], ['4 Transport', 'lets user and host nodes communicate; synchronizes fast- and slow-speed devices; avoids overburdening a device with too much output'], ['3 Network', 'causes the physical layer to transfer the frames from node to node'], ['2 Data Link', 'formats the data into a record called a <b>frame</b> and performs error detection'], ['1 Physical', 'transmits the data from one node to another']]} />`),

        page(html`
          <${H2}>${t('Which layer says this?', 'أنهي طبقة بتقول كده؟')}</${H2}>
          <${Match} id="osi" left=${['Application', 'Presentation', 'Session', 'Transport', 'Data Link', 'Physical']} right=${A ? ['ببدأ المحادثة وأنهيها', 'بعمل الـ frame وأكشف الأخطاء', 'بنقل وبس', 'بشغّل برنامج المستخدم على الـ host', 'بظبط السريع مع البطيء', 'بنسّق الداتا للعرض']  : ['I start and end the conversation', 'I make the frame and detect errors', 'I only transmit', "I execute the user's program in the host", 'I match fast and slow devices', 'I format the data for the screen']} answer=${[3, 5, 0, 4, 1, 2]} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Network</b> (3) does not transmit by itself: it <b>causes the physical layer</b> to transfer the frames.', 'طبقة الـ <b>Network</b> مش هي اللي بتنقل بنفسها: دي <b>بتخلي الـ physical layer</b> تنقل الـ frames.')}</${Box}>`),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-dl', /formats the data into a frame/)}</${Box}>
          <${Grow} />
          <${Box} kind="pencil">${S('Which layer synchronizes fast- and slow-speed devices and avoids overburdening a device with too much output?', 'أنهي طبقة بتظبط السريع مع البطيء ومتحمّلش جهاز فوق طاقته؟')}<${Reveal} id="trq"><${Hand}>${t('Transport, layer 4', 'طبقة الـ Transport، رقم 4')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Joining two networks', 'نوصّل شبكتين ببعض')}</${H2}>
          <${P} small=${true}>${X('<b>Figure 6.22</b> draws four machines, each with the seven OSI layers, and a box between each two. The box shows <b>the layer at which the two sides are joined</b>.', 'رسمة 6.22 فيها أربع أجهزة، كل واحد بالسبع طبقات، وبين كل اتنين صندوق. والصندوق بيقول <b>التوصيل حاصل عند أنهي layer</b>.')}</${P}>
          <${TB} cols="auto 1fr 1.2fr" head=${true} rows=${A ? [['الجهاز', 'عند طبقة', 'الاستخدام ‡'], ['Bridge', '<bdi dir="ltr">2, Data Link</bdi>', 'شبكتين بنفس الـ protocols'], ['Router', '<bdi dir="ltr">3, Network</bdi>', 'بيختار الطريق للداتا'], ['Gateway', '<bdi dir="ltr">4, Transport</bdi><br>(السهم في الرسمة)', 'شبكات الـ protocols بتاعتها مختلفة']] : [['Device', 'Joins at', 'Use ‡'], ['Bridge', '2, Data Link', 'two networks that use the same protocols'], ['Router', '3, Network', 'chooses the path that sends data on toward its destination'], ['Gateway', '4, Transport (the arrow in the figure)', 'networks that use different protocols']]} />
          <${Def}>${X('A <b>switch</b> can perform the role of <b>either a router or a gateway</b>.', 'الـ <b>switch</b> ممكن يقوم بدور <b>الـ router أو الـ gateway</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('Bridge 2, Router 3, Gateway 4: B, R, G up the stairs', 'اطلع السلم: bridge على 2، وبعده router على 3، وبعده gateway على 4')}</${Hand}>`, t('Connecting networks', 'توصيل الشبكات')),

        page(html`<${Fig} name="is-joins" head=${t('The arrow climbs one step each time', 'السهم بيطلع درجة كل مرة')} />`),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-eth', /Ethernet is the most widely installed/)}</${Box}>
          <${Grow} />
          <${Dumb} qa=${A ? [['الـ hub والـ switch زي بعض؟', 'في سؤال الـ star: الاتنين بيتقالوا على الجهاز المركزي. لكن في رسمة 6.22 الـ switch بيعمل دور الـ router أو الـ gateway.'], ['هو الـ OSI برنامج بنزّله؟', 'لأ. ده <b>موديل</b> من سبع طبقات. الأجهزة بتمشي عليه عشان تفهم بعض.']] : [['Are a hub and a switch the same?', 'In the star question both names are used for the central device. But in Figure 6.22 a switch plays the role of a router or a gateway.'], ['Is OSI a program I install?', 'No. It is a <b>model</b> of seven layers. Computers conform to it so that they can communicate.']]} />`),

        page(html`
          <${H1}>${t('What do we do with all this?', 'وكل ده بنعمل بيه إيه؟')}</${H1}>
          <${P} small=${true}>${X("The slide's <b>five applications</b>:", 'تطبيقات السلايد <b>الخمسة</b>:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Voice mail', 'المستخدمين بيسيبوا رسايل صوتية ويستقبلوها ويخزنوها ‡'], ['ESD', 'تنزيل البرامج وتحديثها من الشبكة بدل الأسطوانات ‡<span class="ltr">electronic software distribution</span>'], ['Telecommuting', 'الموظف بيشتغل من بره المكتب عن طريق الكمبيوتر والشبكة ‡'], ['<bdi dir="ltr">Video-<br>conferencing</bdi>', 'اجتماعات عن بعد <b>وكأنهم وش لوش</b>، و <b>بتوفر تكلفة السفر</b> (رسمة 6.23)'], ['EDI', 'تبادل مستندات الشغل زي الطلبات والفواتير من كمبيوتر لكمبيوتر ‡<span class="ltr">electronic data interchange</span>']] : [['Voice mail', 'users leave, receive, and store verbal messages ‡'], ['ESD', 'electronic software distribution: installing or updating software over the network instead of from disks ‡'], ['Telecommuting', 'employees work away from the office using computers and networks ‡'], ['Video-<br>conferencing', 'long-distance meetings <b>"face to face"</b>, <b>eliminating the need for costly travel</b> (Figure 6.23)'], ['EDI', 'electronic data interchange: the direct computer-to-computer exchange of business documents, such as orders and invoices ‡']]} />
          <${P} small=${true}>${X('<b>Public network services</b> (Figure 6.25) provide users with the <b>latest information required to remain competitive</b>. Example: Yahoo lets registered users obtain up-to-the-minute stock quotes.', 'الـ <b>public network services</b> (رسمة 6.25) بتدي المستخدم <b>أحدث المعلومات عشان يفضل قادر ينافس</b>. مثال: موقع Yahoo بيدي المشتركين أسعار الأسهم أول بأول.')}</${P}>`, t('Applications', 'التطبيقات')),

        page(html`
          <${H2}>${t('EDI: two approaches (Figure 6.24)', 'الـ EDI: طريقتين (رسمة 6.24)')}</${H2}>
          <svg className="hf-is10-svg hf-in" viewBox="0 0 320 190" role="img" aria-label="(a) a direct EDI link between vendor and customer; (b) the link goes through a third-party clearinghouse">
            <text x="4" y="32" className="k">(a)</text><rect x="34" y="10" width="80" height="34" rx="6" className="bx" /><text x="74" y="32" textAnchor="middle">Vendor</text><rect x="232" y="10" width="84" height="34" rx="6" className="bx" /><text x="274" y="32" textAnchor="middle">Customer</text><path d="M118 27H228M126 21l-8 6 8 6M220 21l8 6-8 6" className="ln k" /><text x="173" y="18" textAnchor="middle" className="g">EDI link</text>
            <path d="M4 62H316" className="ln" style=${{ strokeWidth: 1, strokeDasharray: '3 5' }} />
            <text x="4" y="98" className="k">(b)</text><rect x="104" y="76" width="138" height="44" rx="6" className="bx k" /><text x="173" y="95" textAnchor="middle">Third-party</text><text x="173" y="112" textAnchor="middle">clearinghouse</text>
            <rect x="34" y="150" width="80" height="34" rx="6" className="bx" /><text x="74" y="172" textAnchor="middle">Vendor</text><rect x="232" y="150" width="84" height="34" rx="6" className="bx" /><text x="274" y="172" textAnchor="middle">Customer</text>
            <path d="M104 98H74V146M96 92l8 6-8 6M68 138l6 8 6-8M242 98H274V146M250 92l-8 6 8 6M268 138l6 8 6-8" className="ln k" /></svg>
          <${OL} items=${A ? ['<b>توصيل مباشر</b> بين البايع والعميل', 'عن طريق <b>طرف تالت (clearinghouse)</b>، بيعمل <b>تحويل للداتا وخدمات تانية</b> للطرفين'] : ['a <b>direct</b> EDI link between vendor and customer', 'the link is provided by a <b>third-party clearinghouse</b>, which provides <b>data conversion and other services</b> for the participants']} />
          <${Grow} />
          <${Talk} who="mgr">${X('No EDI system? Sorry, then you cannot be our supplier.', 'معندكش EDI system؟ آسف، مش هينفع تبقى المورد بتاعنا.')}</${Talk}>
          <${Hand}>${t('True story: many organizations now insist that their suppliers operate using EDI systems.', 'ده بيحصل فعلًا: شركات كتير بتشترط على الموردين يشتغلوا بالـ EDI.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Sheet 5 knocks on the door', 'خبطة على الباب: Sheet 5')}</${H1}>
          ${S('Sheet 5 is the sheet of this chapter: 19 review questions and 12 choices. Some of them have <b>no slide</b>, so their answers carry ‡.', 'ده شيت الشابتر: 19 سؤال مراجعة و 12 اختياري. وجزء منهم <b>مالوش سلايد</b>، فإجابته عليها ‡.')}
          <${Def}>${X('<b>Network operating system (NOS):</b> systems software that <b>controls the computer systems and devices on a network and allows them to communicate</b> with one another.', 'الـ <b>network operating system</b>: هو software <b>بيتحكم في الأجهزة اللي على الشبكة وبيخليها تتواصل</b> مع بعضها.')}</${Def}>
          <${Def}>${X('<b>Network-management software:</b> a manager watches the network from one place ‡.', 'الـ <b>network-management software</b>: المدير بيراقب بيه الشبكة من مكان واحد ‡.')}</${Def}>
          <${Grow} />
          <${Talk} who="os">${X('I run one computer. My big brother runs the whole network.', 'أنا بشغّل جهاز واحد. وأخويا الكبير بيشغّل الشبكة كلها.')}</${Talk}>`, t('Sheet 5', 'أسئلة Sheet 5')),

        page(html`<${Box} kind="exam">${mq('s5-nos', /Systems software that controls the computer systems/)}</${Box}>`),

        page(html`
          <${H2}>${t('Three review questions', 'تلات أسئلة مراجعة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[['Bluetooth ‡', t('<b>short-range wireless</b> between devices close to each other. Example: headphones and a phone', 'توصيل <b>لاسلكي لمسافة قصيرة</b>. مثال: سماعة مع موبايل')], ['Satellite', t('covers a <b>very wide area</b>. Terrestrial microwave needs a <b>line of sight</b> and a station about every 30 miles', 'بيغطي <b>مساحة ضخمة</b>. لكن الـ microwave الأرضي محتاج <b>line of sight</b> ومحطة كل 30 ميل تقريبًا')], ['SDN ‡', t('<b>software-defined networking</b>: the network is controlled from <b>one central program</b>. Faster changes, lower cost', 'الشبكة بتتدار من <b>برنامج مركزي واحد</b>. تغيير أسرع وتكلفة أقل')]]} />
          <${Grow} />
          <${Box} kind="pencil">${S('Your phone, your watch and your headphones talk to each other without cables. Which type of network is that?', 'موبايلك وساعتك وسماعتك بيكلموا بعض من غير سلك. دي أنهي نوع شبكة؟')}<${Reveal} id="s5-pan"><${Hand}>${t('a PAN: close to one person', 'دي PAN: حوالين شخص واحد')}</${Hand}></${Reveal}></${Box}>`),

        page(html`<${Box} kind="exam">${mq('s5-bw', /refers to the rate at which data can be exchanged/)}</${Box}>
          <${Grow} /><${Hand}>${t('bits per second: that is the clue', 'المفتاح هو bits per second')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('s5-top', /indicates how the communications links/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('s5-gui', /Twisted-pair wire, cable, coaxial/)}<${Gap} h=${10} />${mq('s5-ipa', /has an assigned IP address/)}</${Box}>`),

        page(html`
          <${H2}>${t('How a Web page finds you', 'صفحة الويب بتوصلك إزاي؟')}</${H2}>
          <${OL} items=${A ? ['الـ <b>IP</b>: القواعد اللي الإنترنت بينقل بيها الـ <b>packets</b>.', 'الـ <b>IP address</b>: عنوان <b>كل كمبيوتر</b> على الإنترنت.', 'الـ <b>URL</b>: عنوان <b>الصفحة</b> بالظبط، بحروف وكلمات.', 'الـ <b>backbone</b> ‡: خطوط الإنترنت السريعة طويلة المدى.'] : ['<b>Internet Protocol (IP):</b> the conventions that move <b>packets</b> on the Internet.', '<b>IP address:</b> identifies <b>every computer</b> on the Internet.', '<b>Uniform Resource Locator (URL):</b> the exact location of a <b>Web page</b>, in letters and words.', '<b>Internet backbone</b> ‡: the high-speed, long-distance links of the Internet.']} />
          <${Grow} />
          <${Box} kind="watch">${S('U = <b>Uniform</b>, R = <b>Resource</b>. The sheet changes one word in each wrong choice.', 'حرف U يعني <b>Uniform</b>، وحرف R يعني <b>Resource</b>. الشيت بيغيّر كلمة واحدة في كل اختيار غلط.')}</${Box}>
          <${Hand}>${t('ours: the IP address is the building number, the URL is the flat', 'من عندنا: الـ IP address رقم العمارة، والـ URL رقم الشقة')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('s5-ip', /The Internet transmits data in packets/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('s5-url', /is a Web address that specifies/)}</${Box}>`),

        page(html`
          <${H2}>${t('Who builds the page?', 'مين بيبني الصفحة؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[['CSS', t('<b>design and layout</b> of the page', '<b>الشكل والتصميم</b>: ألوان وخطوط وأماكن')], ['XML', t('the <b>content</b>', '<b>المحتوى</b>')], ['HTML', t('<b>joins</b> the content with the design', '<b>بيجمع</b> المحتوى مع التصميم')], ['Web services ‡', t('programs on different sites exchange data', 'برامج على مواقع مختلفة بتتبادل داتا')], ['Enterprise 2.0 ‡', t('blogs, wikis and social tools <b>inside a company</b>', 'مدونات و wikis وأدوات تواصل <b>جوه الشركة</b>')]]} />
          <${Box} kind="exam">${mq('s5-css', /Many Web sites use CSS/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('s5-int', /is an internal corporate network/)}</${Box}>
          <${Grow} /><${Hand}>${t('internal = intranet. selected outsiders = extranet.', 'كلمة internal يعني intranet. وناس مختارة من بره يعني extranet.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Things and clouds', 'الأشياء والـ cloud')}</${H2}>
          <${Def}>${X('<b>Three approaches to deploying cloud computing:</b> <b>public</b> (a provider owns it, many tenants share it), <b>private</b> (one organization only ‡), <b>hybrid</b> (both together ‡).', 'طرق الـ <b>cloud</b> تلاتة: <b>public</b> شركة بتملكه وعملاء كتير بيشاركوا فيه، و <b>private</b> لمؤسسة واحدة ‡، و <b>hybrid</b> خليط ‡.')}</${Def}>
          <${Def}>${X('<b>Autonomic computing</b> ‡: systems that <b>manage themselves</b>. It helps a cloud, which has too many machines to manage by hand.', 'الـ <b>autonomic computing</b> ‡: أنظمة <b>بتدير نفسها بنفسها</b>. مفيدة للـ cloud لأن أجهزته كتير جدًا.')}</${Def}>
          <${Def}>${X('<b>IoT</b> warnings: sensor data can arrive with <b>no time stamps</b> or with <b>missing data</b>, and <b>security</b> is built in <b>from the start</b>.', 'تحذيرات الـ <b>IoT</b>: داتا الـ sensors ممكن تيجي <b>من غير وقت</b> أو <b>ناقصة</b>، والـ <b>security</b> بتتبني <b>من الأول</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Internet censorship ‡: controlling what people publish or read online', 'الـ Internet censorship ‡: التحكم في اللي بيتنشر أو بيتقري')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('s5-mis', /usable sensor data/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('s5-sec', /developers of IoT applications/)}</${Box}>`),

        page(html`
          <${H2}>${t('Written questions they asked', 'أسئلة مقالي جت قبل كده')}</${H2}>
          <${P} small=${true}>${X('<b>2022/23 (4 marks):</b> Define the term "network topology," and identify three common network topologies in use today.', 'فاينل <bdi dir="ltr">2022/23</bdi> (4 درجات):<span class="ltr">"Define the term network topology, and identify three common network topologies in use today."</span>')}</${P}>
          <${Reveal} id="w1"><${Hand}>${t('shape or structure + links and devices; star, bus, mesh, with a drawing each', 'شكل أو هيكل + links وأجهزة. وبعدها star و bus و mesh، ورسمة لكل واحد')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24 (4 marks):</b> There are two types of network architecture. Explain each one, supporting your answer with a diagram for each type.', 'فاينل <bdi dir="ltr">2023/24</bdi> (4 درجات):<span class="ltr">"There are two types of network architecture. explain each one supporting your answer with a diagram for each type."</span>')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('client/server: servers dedicated to functions. P2P: each device is both.', 'فيه servers متخصصة، أو كل جهاز بيعمل الدورين')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Summer 2026/27 (5 marks):</b> What is meant by network topology. Briefly discuss its types.', 'صيفي <bdi dir="ltr">2026/27</bdi> (5 درجات):<span class="ltr">"What is meant by network topology. Briefly discuss its types."</span>')}</${P}>
          <${Reveal} id="w3"><${Hand}>${t('define it, then for each type: how it connects + what happens when something fails', 'عرّفها، وبعدها لكل نوع: متوصل إزاي + إيه اللي يحصل لو حاجة وقعت')}</${Hand}></${Reveal}>
          <${Grow} />
          <${Hand} arrow="down" after=${true}>${t('and channel bandwidth: 2022/23 and 2023/24, page 13', 'وسؤال الـ channel bandwidth في صفحة 13')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        ...(B => [page(html`<${Bullets} items=${B.slice(0, 5)} />`, t('Bullet points', 'الخلاصة')), page(html`<${Bullets} items=${B.slice(5)} />`)])(A ? [
            'الـ telecommunications: نقل إشارات إلكترونيًا.', 'القنوات: simplex اتجاه واحد، و half-duplex اتجاهين بالدور، و full-duplex اتجاهين مع بعض.', 'قانون Shannon: السعة بتتناسب <b>طرديًا</b> مع الـ bandwidth، وبيتقاس بـ bps.', 'الـ media نوعين: guided (twisted-pair و coaxial و fiber-optic) و wireless (microwave و radio و infrared).', 'الـ modem من digital لـ analog والعكس. والـ multiplexer مصادر كتير على channel واحدة. والـ FEP بيشيل الحمل من على الـ host.', 'الـ star لو الـ hub وقع كله يقف، والـ bus backbone مشترك، والـ mesh بتنط وقوية.', 'المسافة: PAN ثم LAN ثم MAN ثم WAN. والـ architecture نوعين: client/server و P2P.', 'الـ OSI سبع طبقات. والـ bridge عند 2، والـ router عند 3، والـ gateway عند 4.', 'الـ Ethernet أكتر LAN متركبة.', 'شيت 5: الـ CSS للشكل، والـ XML للمحتوى، والـ HTML بيجمعهم. والـ URL عنوان الصفحة.'
          ] : [
            'Telecommunications: the electronic transmission of signals for communications.', 'Channels: simplex one way, half-duplex both ways in turns, full-duplex both at the same time.', "Shannon: capacity is <b>directly</b> proportional to bandwidth, measured in bps.", 'Media: guided (twisted-pair, coaxial, fiber-optic) and wireless (microwave, radio, infrared).', 'Modem: digital to analog and back. Multiplexer: many sources, one channel. FEP: takes the burden from the host.', 'Star: hub fails, all stop. Bus: common backbone. Mesh: hops, very robust.', 'By distance: PAN, LAN, MAN, WAN. Architecture: client/server and peer-to-peer.', 'OSI: seven layers. Bridge at 2, router at 3, gateway at 4.', 'Ethernet: the most widely installed LAN technology.', 'Sheet 5: CSS design, XML content, HTML joins them. URL: the exact address of a page.'
          ]),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Message delivered', 'الرسالة وصلت')}</${H1}>
            <${P}>${t('No link is broken. Now check it with the quiz.', 'مفيش ولا link مقطوع. اتأكد بقى بالكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
