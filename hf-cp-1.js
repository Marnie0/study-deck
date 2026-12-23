// Head First chapter for Computer Programming Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Computer systems, languages, the 32-bit example, the seven steps, syntax and logic errors, flowchart symbols, sequence / selection / repetition, the passenger survey,
// the six-step method, pseudocode (sequence, IF, CASE, WHILE, REPEAT-UNTIL, FOR). Every fact comes from the lecture's notes; what is ours says "ours".
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp1')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp1';
    s.textContent = `
.hfb .hf-code, .hfb .hf-cp1-tb, .hfb .hf-cp1-svg{ font-variant-ligatures:none; }
.hfb .hf-cp1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-cp1-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp1-tb.mono > span:not(.h):not(.k){ font-family:var(--mono); font-size:13px; text-align:center; } .hfb .hf-cp1-tb.mono > span{ text-align:center; padding:4px 3px; }
.hfb .hf-cp1-svg{ display:block; width:100%; height:auto; direction:ltr; }
.hfb .hf-cp1-svg text{ font:500 14px/1 var(--body); fill:var(--ink); } .hfb .hf-cp1-svg text.b{ font-weight:800; } .hfb .hf-cp1-svg text.yn{ font-weight:700; fill:var(--hf-hand); }
.hfb .hf-cp1-svg .sh{ fill:var(--paper); stroke:var(--hf-line); stroke-width:1.8; } .hfb .hf-cp1-svg .sh.c{ fill:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); stroke:var(--hf-k); }
.hfb .hf-cp1-svg .sh.ok{ stroke:var(--ok); stroke-width:3.4; fill:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .hfb .hf-cp1-svg .sh.no{ stroke:var(--hf-red); stroke-width:3; }
.hfb .hf-cp1-svg .ln{ fill:none; stroke:var(--hf-line); stroke-width:1.6; } .hfb .hf-cp1-svg .hd{ fill:var(--hf-line); }
.hfb .hf-cp1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cp1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cp1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-cp1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cp1-two p{ line-height:1.52; }
.hfb .hf-cp1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp1-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp1-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp1-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-cp1-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-cp1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-cp1-pick{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.hfb .hf-cp1-pick button{ font:700 13.5px/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-cp1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cp1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-cp1-pick button b{ display:inline-block; min-width:18px; color:var(--hf-k); } .hfb .hf-cp1-pick button svg{ display:block; width:96px; height:46px; margin:0 auto 2px; }
.hfb .hf-cp1-pick.one{ grid-template-columns:1fr; gap:4px; } .hfb .hf-cp1-pick.one button{ text-align:left; min-height:33px; padding:3px 10px; }
.hfb .hf-cp1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; } .hf-ar .hf-cp1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cp1-io{ display:grid; grid-template-columns:1fr 16px 1fr 16px 1fr; align-items:center; direction:ltr; text-align:center; font:800 14px/1.15 var(--body); color:var(--ink); }
.hfb .hf-cp1-io > b{ border:2px solid var(--hf-k); border-radius:8px; padding:13px 2px; background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); } .hfb .hf-cp1-io > i{ font-style:normal; color:var(--hf-k); }
.hfb .hf-cp1-bits{ display:grid; gap:3px; direction:ltr; } .hfb .hf-cp1-bits > div{ display:grid; grid-template-columns:44px 64px 30px 1fr; gap:6px; font:600 13.5px/1.35 var(--body); align-items:baseline; color:var(--ink); border-bottom:1px dotted var(--faint); }
.hfb .hf-cp1-bits code{ font:700 13.5px/1.35 var(--mono); background:none; padding:0; color:var(--hf-k); } .hfb .hf-cp1-bits span:last-child{ font-weight:500; }
.hfb .hf-cp1-cnt{ display:flex; gap:5px; align-items:center; } .hfb .hf-cp1-cnt button{ width:32px; height:30px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); font:800 16px/1 var(--body); cursor:pointer; } .hfb .hf-cp1-cnt b{ min-width:22px; text-align:center; font:800 16px/1 var(--mono); }
.hfb .hf-cp1-tr{ display:grid; gap:5px; direction:ltr; } .hfb .hf-cp1-tr > div{ display:grid; grid-template-columns:1fr auto 26px; gap:8px; align-items:center; font:700 14.5px/1.2 var(--mono); color:var(--ink); border-bottom:1px dotted var(--faint); padding-bottom:4px; } .hfb .hf-cp1-tr em{ font-style:normal; font-weight:800; } .hfb .hf-cp1-tr em.ok{ color:var(--ok); } .hfb .hf-cp1-tr em.no{ color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // flowchart drawings with the standard shapes: term (oval), io (parallelogram), proc (rectangle), dec (diamond), man (manual input), conn (circle)
  const P = a => a.map(p => p.join(',')).join(' ');
  function Shape({ t, x, y, w, h, c }) {
    const l = x - w / 2, r = x + w / 2, a = y - h / 2, b = y + h / 2, k = 'sh ' + (c || '');
    if (t === 'term') return html`<rect x=${l} y=${a} width=${w} height=${h} rx=${h / 2} className=${k} />`;
    if (t === 'io') return html`<polygon points=${P([[l + 11, a], [r, a], [r - 11, b], [l, b]])} className=${k} />`;
    if (t === 'man') return html`<polygon points=${P([[l, a + 9], [r, a - 3], [r, b], [l, b]])} className=${k} />`;
    if (t === 'dec') return html`<polygon points=${P([[x, a], [r, y], [x, b], [l, y]])} className=${k} />`;
    if (t === 'conn') return html`<circle cx=${x} cy=${y} r=${h / 2} className=${k} />`;
    return html`<rect x=${l} y=${a} width=${w} height=${h} className=${k} />`;
  }
  const tip = p => { const [x, y] = p[p.length - 1], [u, v] = p[p.length - 2], g = Math.atan2(y - v, x - u), q = d => [x - 9 * Math.cos(g + d), y - 9 * Math.sin(g + d)].map(z => z.toFixed(1)); return P([[x, y], q(.46), q(-.46)]); };
  // n: [type, x, y, w, h, [lines], class]; e: [[points], label, labelX, labelY]
  const Chart = ({ W = 328, h, n, e, label, tap }) => html`<svg className="hf-cp1-svg hf-in" viewBox=${`0 0 ${W} ${h}`} role="img" aria-label=${label}>
    ${e.map(([p, l, x, y], j) => html`<g key=${'e' + j}><polyline points=${P(p)} className="ln" /><polygon points=${tip(p)} className="hd" />${l && html`<text x=${x} y=${y} className="yn">${l}</text>`}</g>`)}
    ${n.map(([t, x, y, w, hh, s, c], j) => html`<g key=${j} onClick=${tap && (() => tap(j))} style=${tap ? { cursor: 'pointer' } : null}><${Shape} t=${t} x=${x} y=${y} w=${w} h=${hh} c=${c} />${s.map((q, i) => html`<text key=${i} x=${x} y=${y + 5 + (i - (s.length - 1) / 2) * 17} textAnchor="middle" className=${t === 'term' ? 'b' : ''}>${q}</text>`)}</g>`)}</svg>`;

  // tap the shape that holds each step
  const SHP = [['term', 'Oval', ['Start']], ['io', 'Parallelogram', ['']], ['proc', 'Rectangle', ['']], ['dec', 'Diamond', ['?']]];
  const STP = [
    { q: 'Print average', a: 1, en: 'printing is output.', ar: 'الطباعة output.' }, { q: 'count = count + 1', a: 2, en: 'a calculation: arithmetic operation.', ar: 'دي عملية حسابية.' },
    { q: 'Is Type = "Z" ?', a: 3, en: 'a question with two exits.', ar: 'ده سؤال وله مخرجين.' }, { q: 'End', a: 0, en: 'the terminal marks the beginning and the end.', ar: 'الـ terminal للبداية والنهاية.' },
    { q: 'Read n1, n2', a: 1, en: 'reading obtains new data: input.', ar: 'القراية بتاخد بيانات جديدة، يعني input.' }, { q: 'Output "Enter three numbers"', a: 1, en: 'a message on the screen is output too.', ar: 'الرسالة اللي على الشاشة برضه output.' },
    { q: 'Senior ← 0', a: 2, en: 'giving a value is processing.', ar: 'إنك تدّي قيمة لمتغير ده processing.' }];
  function ShapeGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('shp:k', 0), [pick, setPick] = H.K.useSlot('shp', {}), s = STP[k], p = pick[k], right = STP.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-cp1-game hf-in"><p className="hf-cp1-scn">${ar ? 'الخطوة ' : 'Step '}<bdi dir="ltr">${k + 1} / ${STP.length}</bdi><br /><code>${s.q}</code></p>
      <div className="hf-cp1-pick" dir="ltr">${SHP.map(([t, n, l], j) => html`<button key=${t} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}><svg className="hf-cp1-svg" viewBox="0 0 96 46" aria-hidden="true"><${Shape} t=${t} x=${48} y=${23} w=${88} h=${t === 'dec' ? 42 : 30} /></svg>${n}</button>`)}</div>
      <p className="hf-cp1-fb">${p == null ? (ar ? 'أنهي شكل تكتب فيه الخطوة دي؟' : 'Which shape holds this step?') : ar ? (p === s.a ? 'صح! ' : 'مش ده. الشكل اللي بالأخضر: ') + s.ar : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.en}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % STP.length)}>${ar ? 'اللي بعده' : 'Next one'}</button><button className="hf-btn" onClick=${() => { const n = {}; STP.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${STP.length}</bdi></span>`}</div></div>`;
  }

  // tap the seven steps in order
  const SEV = ['Understand the problem', 'Plan the logic', 'Write the code', 'Translate the code', 'Test the program', 'Put into production', 'Maintain the program'], MIX = [4, 1, 6, 3, 0, 5, 2];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 7, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-cp1-game hf-in"><div className="hf-cp1-pick one" dir="ltr">${MIX.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b> ${SEV[j]}</button>`; })}</div>
      <p className="hf-cp1-fb" style=${{ minHeight: '38px' }}>${!full ? (ar ? 'اضغط على الخطوات بالترتيب من 1 لـ 7.' : 'Tap the steps in order, from 1 to 7.') : good ? (ar ? 'تمام! وبعد السابعة بترجع للأولى.' : 'Exactly. And after step 7 you go back to step 1.') : (ar ? 'مش مظبوط. افتكر: الترجمة بعد الكتابة وقبل الاختبار.' : 'Not quite. Translate comes after writing and before testing.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5, 6])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  // fill the trace table of the practice question
  const TRC = [['mark = 70', 1], ['mark = 50', 2], ['mark = 20', 2], ['mark = -1', 2]];
  function TraceGame() {
    const ar = useAr(), [v, setV] = H.K.useSlot('trc', [0, 0, 0, 0]), [ck, setCk] = H.K.useSlot('trc:c', false), set = (j, d) => { setCk(false); setV(v.map((x, i) => i === j ? Math.max(0, Math.min(9, x + d)) : x)); }, ok = TRC.filter((r, j) => v[j] === r[1]).length;
    return html`<div className="hf-cp1-game hf-in"><div className="hf-cp1-tr"><div><span>(start)</span><span>count = 0</span><em></em></div>${TRC.map((r, j) => html`<div key=${j}><span>${r[0]}</span><span className="hf-cp1-cnt"><button aria-label="less" onClick=${() => set(j, -1)}>−</button><b>${v[j]}</b><button aria-label="more" onClick=${() => set(j, 1)}>+</button></span><em className=${ck ? (v[j] === r[1] ? 'ok' : 'no') : ''}>${ck ? (v[j] === r[1] ? '✓' : '✗ ') : ''}</em></div>`)}</div>
      <p className="hf-cp1-fb">${TT(!ck ? (ar ? 'اكتب قيمة count بعد كل درجة.' : 'Set the value of count after each mark.') : ok === 4 ? (ar ? 'تمام! الـ 50 اتحسبت، و <bdi dir="ltr">-1</bdi> وقفت الـ loop من غير ما تتحسب. الناتج 2.' : 'Exactly: 50 is counted (&gt;=), and -1 stops the loop without being counted. It prints 2.') : (ar ? 'لسه. الدرجة 50 بتتحسب، و 20 لأ، و <bdi dir="ltr">-1</bdi> بتخرج من الـ loop.' : 'Not yet. 50 is counted, 20 is not, and -1 leaves the loop.'))}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(TRC.map(r => r[1])); setCk(true); }}>${ar ? 'ورّيني الإجابات' : 'Show the answers'}</button></div></div>`;
  }

  // find the wrong shape (our own charts)
  const st = (x, y) => [[x, y], [x, y + 16]];
  const BUG = [
    { bad: 2, h: 196, n: [['term', 164, 16, 84, 27, ['Start']], ['io', 164, 62, 140, 29, ['Read n1, n2']], ['io', 164, 108, 160, 29, ['sum = n1 + n2']], ['io', 164, 154, 130, 29, ['Print sum']]], e: [[st(164, 30)], [st(164, 77)], [st(164, 123)]],
      en: 'A calculation goes in a <b>rectangle</b>, not in a parallelogram.', ar: 'الحساب مكانه <b>rectangle</b> مش parallelogram.' },
    { bad: 2, h: 250, n: [['term', 180, 16, 84, 27, ['Start']], ['io', 180, 62, 130, 29, ['Input x']], ['proc', 180, 108, 110, 29, ['sum = 0']], ['proc', 180, 154, 150, 29, ['sum = sum + x']], ['dec', 180, 210, 130, 50, ['x = 0 ?']]], e: [[st(180, 30)], [st(180, 77)], [st(180, 123)], [st(180, 169)], [[[115, 210], [40, 210], [40, 62], [118, 62]], 'No', 80, 203]],
      en: '<code>sum = 0</code> is <b>inside</b> the loop, so the sum returns to 0 every round. It belongs before the loop, once.', ar: 'الـ <code>sum = 0</code> موجودة <b>جوّه</b> الـ loop، فالمجموع بيرجع صفر كل لفة. مكانها قبل الـ loop مرة واحدة.' },
    { bad: 2, h: 196, n: [['term', 164, 16, 84, 27, ['Start']], ['io', 164, 62, 130, 29, ['Read x, y']], ['proc', 164, 112, 130, 34, ['x > y ?']], ['proc', 60, 170, 100, 29, ['max = x']], ['proc', 268, 170, 100, 29, ['max = y']]], e: [[st(164, 30)], [st(164, 77)], [[[99, 112], [60, 112], [60, 154]], 'Yes', 64, 105], [[[229, 112], [268, 112], [268, 154]], 'No', 240, 105]],
      en: 'A question with two exits goes in a <b>diamond</b>, not in a rectangle.', ar: 'السؤال اللي ليه مخرجين مكانه <b>diamond</b> مش rectangle.' }];
  function BugGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('bug:k', 0), [pick, setPick] = H.K.useSlot('bug', {}), B = BUG[k], p = pick[k], done = p === B.bad;
    return html`<div className="hf-cp1-game hf-in"><${Chart} h=${B.h} label="A flowchart with one wrong shape" n=${B.n.map((x, j) => x.concat(p === j ? (done ? 'ok' : 'no') : ''))} e=${B.e} tap=${j => setPick(Object.assign({}, pick, { [k]: j }))} />
      <p className="hf-cp1-fb">${p == null ? (ar ? 'فيه شكل واحد غلط. اضغط عليه.' : 'One shape is wrong. Tap it.') : done ? TT((ar ? 'لقيتها! ' : 'Found it. ') + (ar ? B.ar : B.en)) : (ar ? 'الشكل ده سليم. جرّب شكل تاني.' : 'That shape is fine. Try another one.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % 3)}>${ar ? 'اللي بعده' : 'Next one'}</button><button className="hf-btn" onClick=${() => setPick(Object.assign({}, pick, { [k]: B.bad }))}>${ar ? 'ورّيني الغلطة' : 'Show the mistake'}</button><span className="hf-score"><bdi dir="ltr">${k + 1} / 3</bdi></span></div></div>`;
  }

  H.chapters.cp[1] = {
    title: 'Computer Systems, Flowcharts and Pseudocode', kicker: 'Chapter 1', run: 'flowcharts and pseudocode',
    ar: { title: 'الكمبيوتر والـ flowcharts والـ pseudocode', kicker: 'الفصل 1', run: 'الـ flowcharts والـ pseudocode' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[1]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // part menu: names of the notes sections
      const SEC = A ? ["الـ computer system: مدخلات ومعالجة ومخرجات", "لغات البرمجة: الـ keywords والـ syntax والتلات أنواع", "مثال محلول: نفس التعليمات بالـ assembly وبالـ machine code", "خطوات البرمجة السبعة", "الـ syntax error والـ logic error (بييجوا في الـ final)", "الـ flowchart: التعريف والرموز", "الشكل الأول: الـ sequence وأربع flowcharts", "الشكل التاني: الـ selection", "الشكل التالت: الـ repetition وتلات رسومات للـ loop", "مثال محلول: flowchart استبيان الركاب", "طريقة ثابتة لأي سؤال flowchart", "الـ pseudocode: التعريف والقواعد وأمثلة الـ sequence", "الـ pseudocode بتاع الـ selection: الـ IF والـ CASE", "الـ pseudocode بتاع التكرار: الـ WHILE والـ REPEAT والـ FOR"]
        : ["Computer systems: input, process, output", "Programming languages: keywords, syntax and the three types", "Worked example: the same instructions in assembly and in machine code", "The seven programming steps", "Syntax errors and logic errors (asked in the finals)", "Flowchart: definition and symbols", "Structure 1: sequence, with four flowcharts", "Structure 2: selection", "Structure 3: repetition and the three loop flowcharts", "Worked example: the passenger survey flowchart", "A method that works for every flowchart question", "Pseudocode: definition, guidelines and sequence examples", "Pseudocode for selection: IF-THEN-ELSE and CASE", "Pseudocode for repetition: WHILE, REPEAT-UNTIL and FOR"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-cp1-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp1-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cp1-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Explain to a friend on the phone how to find the average of three numbers. He does exactly what you say, nothing more. What is your first sentence? Your second?', 'اشرح لصاحبك في التليفون إزاي يجيب متوسط تلات أرقام. هو بينفّذ كلامك بالحرف ومش بيزوّد حاجة. أول جملة هتقولها إيه؟ والتانية؟')}</${Box}>
          <${P} small=${true}>${X('Your friend is the computer. This chapter teaches you to write those sentences: first as a <b>drawing</b> (flowchart), then as <b>words</b> (pseudocode). The C++ comes in the next chapters.', 'صاحبك ده هو الكمبيوتر. الفصل ده بيعلّمك تكتب الجمل دي: الأول <b>رسم</b> (flowchart)، وبعدها <b>كلام</b> (pseudocode). أما الـ <bdi dir="ltr">C++</bdi> فجاي في الفصول اللي بعد كده.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('This mark means: true, but not written on the slides, or the slide has a mistake.', 'العلامة دي معناها: معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Examples marked "ours" are not from the slides.', 'الأمثلة المكتوب عليها "من عندنا" مش من السلايدز.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">1</span><span className="t">${t('computer systems, flowcharts, pseudocode', 'الكمبيوتر والـ flowcharts والـ pseudocode')}</span></div></div>
          <${H1}>${t('Think first, type later', 'فكّر الأول، واكتب بعدين')}</${H1}>
          <${Talk} who="dev">${t('I opened the editor. Now what do I type?', 'فتحت الـ editor. أكتب إيه بقى؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${t('Nothing yet! Tell me what comes in, what you want out, and the steps between.', 'ولا حاجة لسه! قولّي الأول إيه اللي داخل، وعايز إيه يطلع، والخطوات اللي بينهم.')}</${Talk}>
          <${P}>${X('A wrong plan typed in perfect C++ is still a wrong plan. So we plan first.', 'الخطة الغلط هتفضل غلط حتى لو كتبتها بـ <bdi dir="ltr">C++</bdi> مظبوط. عشان كده بنخطط الأول.')}</${P}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Every midterm so far starts with "design a flowchart, then write the C++ program": <b>10 of the 20 marks</b>.', 'كل midterm لحد دلوقتي بيبدأ بـ "ارسم flowchart واكتب البرنامج": <b>10 درجات من 20</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is a computer?', 'يعني إيه كمبيوتر؟')}</${H2}>
          <${Def}>${X('A <b>computer</b> is a device that receives <b>input</b>, does <b>processing</b> on that input and then produces the <b>output</b>.', 'الـ <b>computer</b> جهاز بياخد <b>input</b>، ويعمل عليه <b>processing</b>، وبعدها يطلّع <b>output</b>.')}</${Def}>
          <div className="hf-cp1-io hf-in"><b>Input</b><i>→</i><b>Process</b><i>→</i><b>Output</b></div>
          <${P} small=${true}>${X('Every computer system is composed of multiple pieces of <b>hardware</b> and <b>software</b>.', 'أي computer system بيتكوّن من <b>hardware</b> و <b>software</b>.')}</${P}>
          <${UL} items=${A ? ['الـ <b>hardware</b> هو الأجهزة نفسها اللي بيتكوّن منها الـ computer system. وهو نوعين: <b>External</b> و <b>Internal</b>.', 'أمثلة السلايد: الكيبورد والـ hard disk والسماعات. الكيبورد والسماعات external، والـ hard disk internal ‡.', 'الـ <b>software</b> برامج بتتحكم في الـ computer system: سلسلة تعليمات مكتوبة بلغات برمجة عشان تعمل مهمة محددة.'] : ['<b>Hardware</b>: the equipment, or the physical devices that make up a computer system. It is either <b>External</b> or <b>Internal</b>.', 'The slide\'s examples: keyboard, hard disk, speakers. The keyboard and speakers are external, the hard disk is internal ‡.', '<b>Software</b>: programs that control the computer system. A sequence of instructions, written to perform a specified task, in various programming languages.']} />
`, 0),

        page(html`
          <${H2}>${t('Two types of software', 'الـ software نوعين')}</${H2}>
          <${Two} a=${['System', t('Programs that allow the user to <b>communicate with the computer</b>.', 'برامج بتخلي المستخدم <b>يتواصل مع الكمبيوتر</b>.')]} b=${['Application', t('Programs that allow the user to <b>do specific tasks</b>.', 'برامج بتخلي المستخدم <b>يعمل مهام معينة</b>.')]} />
          <${P} small=${true}>${X('<b>System:</b> O.S, device driver, compiler. <b>Application:</b> Word / Excel / PowerPoint, photo editing software, video editing software.', 'أمثلة الـ system:<span class="ltr">O.S, device driver, compiler</span>أمثلة الـ application:<span class="ltr">Word / Excel / PowerPoint, photo editing software, video editing software</span>')}</${P}>
          <${Box} kind="watch">${S('The <b>compiler</b> feels like an app, but in this lecture it is <b>system</b> software, with the O.S and the device driver.', 'الـ <b>compiler</b> شكله برنامج عادي، بس في المحاضرة هو <b>system</b> software مع الـ O.S والـ device driver.')}</${Box}>
          <${Talk} who="dev">${t('And my photo editor?', 'طب وبرنامج تعديل الصور؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${t('Application: it does one specific task. I am the O.S, so I am system software.', 'ده application: بيعمل مهمة معينة. أما أنا الـ O.S، فأنا system software.')}</${Talk}>`, 0),

        page(html`
          <${H2}>${t('System or application?', 'دي system ولا application؟')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="sw" bins=${[['S', 'System'], ['A', 'Application']]} items=${[['Word', 1], ['Compiler', 0], ['Photo editing software', 1], ['Device driver', 0], ['Excel', 1], ['O.S', 0], ['Video editing software', 1], ['PowerPoint', 1]].map(([x, b]) => ['<bdi dir="ltr">' + x + '</bdi>', b])} /></${Box}>`, 0),

        page(html`
          <${H2}>${t('Hardware on the slide', 'الـ hardware اللي في السلايد')}</${H2}>
          <${P} small=${true}><span className="ltr">hard drive, monitor, keyboard, processor chip, mouse, CPU, speakers, CD-ROM drive, scanner, printer, DVD drive, floppy disk drive, zip drive, microphone, PC camera</span></${P}>
          <${P} small=${true}>${X('(The CPU picture shows the whole case.)', '(صورة الـ CPU هي الكيسة كلها.)')}</${P}>
          <${Box} kind="exam" title=${PQ}>${pq('p-sys', /^Which of these is system software/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Languages have words and rules', 'كل لغة ليها كلمات وقواعد')}</${H2}>
          <${Box} kind="pencil"><${P} small=${true}>${t('Tap a term, then its meaning.', 'اضغط على المصطلح وبعدها على معناه.')}</${P}>
            <${Match} id="lang" left=${['Keywords', 'Syntax', 'Syntax error', 'Source program', 'Statements']} answer=${[2, 0, 3, 4, 1]}
              right=${A ? ['قواعد ترتيب التعليمات', 'تعليمات الـ high-level language', 'الكلمات اللي اللغة بتفهمها', 'غلطة في استخدام اللغة', 'التعليمات اللي كتبتها بلغة برمجة'] : ['The rules for organizing instructions', 'The instructions of a high-level language', 'The words that the language understands', "A mistake in the language's usage", 'The instructions written in a programming language']} /></${Box}>
          <${Hand}>${t('source program = program code. Same thing.', 'الـ source program هو نفسه الـ program code')}</${Hand}>
`, 1),

        page(html`
          <${H2}>${t('Three general types', 'اللغات تلات أنواع')}</${H2}>
          <${TB} cols="84px 1fr 84px" rows=${A ? [['النوع', 'أهم حاجة', 'مين بيترجمه'], ['Machine', '<b>Low level</b>. تعليمات binary (أصفار ووحايد). <b>اللغة الوحيدة</b> اللي الكمبيوتر يعرفها.', 'مش محتاج'], ['Assembly', '<b>Low level</b>. اتعملت عشان تسهّل البرمجة، والكمبيوتر مابيفهمهاش.', 'الـ assembler'], ['High-level', '<b>High level</b>. شبه الإنجليزي وسهلة، وتعليماتها اسمها <b>statements</b>.', 'الـ compiler أو الـ interpreter']] : [['Type', 'Key facts', 'Translated by'], ['Machine', '<b>Low level</b>. Instructions in binary code (zeros and ones). The <b>only</b> language the computer knows.', 'Nothing needed'], ['Assembly', '<b>Low level</b>. Developed to make programming easy; the computer cannot understand it.', 'Assembler'], ['High-level', '<b>High level</b>. English-like, easy to learn and program. Its instructions are called <b>statements</b>.', 'Compiler or interpreter']]} />
          <${P} small=${true}>${X('The slide\'s assembler picture: a file holding <code>add 2, 3, result</code> goes into the <b>assembler</b> and comes out as <code>1101101010011010</code>.', 'رسمة الـ assembler في السلايد: ملف فيه <code>add 2, 3, result</code> يدخل على الـ <b>assembler</b> ويطلع <code>1101101010011010</code>.')}</${P}>
          <${Box} kind="watch">${S('Assembly has words like <code>add</code>, but it is still <b>low level</b>.', 'الـ assembly فيها كلمات زي <code>add</code>، بس برضه <b>low level</b>.')}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Low suits the machine, high suits you', 'واحدة أقرب للجهاز وواحدة أقرب ليك')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${A ? [['Low level', 'High level'], ['صفوف أصفار ووحايد', 'كود مقروء'], ['شريط "processing time" ناحية <b>fast</b>', 'الشريط ناحية <b>slow</b>']] : [['Low level', 'High level'], ['Rows of 0s and 1s', 'Readable code'], ['"Processing time" bar near <b>fast</b>', 'The bar is near <b>slow</b>']]} />
          <${P} small=${true}>${t("The slide's high-level sample:", 'كود الـ high level اللي في السلايد:')}</${P}>
          <${Code} lines=${['if (sale_price > 2) {', '  discount = 0.1', '}']} />
          <${H3}>${t('The slide "8 Easiest Programming Language"', 'سلايد "أسهل 8 لغات"')}</${H3}>
          <${P} small=${true}><span className="ltr">C, C++, Java, PHP, Python, C#, HTML, JavaScript</span></${P}>
          <${P} small=${true}>${X('HTML is really a <b>markup</b> language that describes web pages, not a programming language ‡, but the slide lists it.', 'الـ HTML في الحقيقة <b>markup</b> language بتوصف صفحات الويب، مش لغة برمجة ‡، بس السلايد حاططها.')}</${P}>
          <${P} small=${true}>${X('Some programmers work exclusively in one language; others know several and use the one that is best suited to the task at hand.', 'فيه مبرمجين بيشتغلوا بلغة واحدة بس، وفيه اللي عارف كذا لغة وبيختار الأنسب للمهمة.')}</${P}>`, 1),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-syn', /^The rules for organizing/)}<${Gap} h=${10} />${pq('p-asm', /^Which tool converts an assembly/)}</${Box}>`, 1),

        page(html`
          <${Fireside} sub=${t('Tonight: Compiler and Interpreter, who both translate high-level code ‡', 'الليلة: اتنين بيترجموا الـ high level ‡')} />
          <${Chat} names=${['Compiler', 'Interpreter']} lines=${A ? [
            [0, 'أنا بترجم <b>البرنامج كله</b> الأول، وبعدها يشتغل.'], [1, 'وأنا بترجم <b>statement</b> وأنفّذها، وبعدها أدخل على اللي بعدها.'], [0, 'لو فيه syntax error عند حد، هقوله قبل ما البرنامج يشتغل أصلًا.'], [1, 'وأنا بقف عند السطر الغلط.'], [0, 'بس في الآخر إحنا الاتنين بنعمل نفس الشغلانة.'], [1, 'أيوه: كلام شبه الإنجليزي بيتحوّل لـ <b>machine language</b>.'], [0, 'والـ assembly؟'], [1, 'مش شغلتنا، دي بتاعة الـ <b>assembler</b>.']
          ] : [
            [0, 'I translate the <b>whole program</b> first. Then it runs.'], [1, 'I translate <b>one statement</b>, run it, and go to the next.'], [0, 'If there is a syntax error, I say so before anything runs.'], [1, 'I also stop at a line I cannot translate.'], [0, 'In the end we do the same job.'], [1, 'Yes: English-like code becomes <b>machine language</b>.'], [0, 'And assembly?'], [1, 'Not ours. That is the <b>assembler</b>.']]} />
          <${Talk} who="dev">${t('Good. Nobody wants to write 0s and 1s by hand!', 'كويس. محدش عايز يكتب أصفار ووحايد بإيده!')}</${Talk}>
          <${Grow} />
          <${Hand} arrow="up">${t('exam hook: assembly → assembler, high level → us two', 'للحفظ: الـ assembly ليها assembler، والـ high level ليها إحنا الاتنين')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('What the assembler really writes', 'الـ assembler بيكتب إيه فعلًا؟')}</${H2}>
          <${Code} lines=${['add $s0, $s1, $s2', 'sub $t0, $t3, $t5']} />
          <${P} small=${true}>${X('The first adds s1 and s2 and puts the result in <b>s0</b>. The second subtracts t5 from t3 and puts the result in <b>t0</b> ‡. Each line becomes <b>32 bits</b>, in six fields: 6 + 5 + 5 + 5 + 5 + 6 = 32.', 'الأولى بتجمع s1 و s2 وتحط الناتج في <b>s0</b>. والتانية بتطرح t5 من t3 وتحط الناتج في <b>t0</b> ‡. كل سطر بيبقى <b><bdi dir="ltr">32 bits</bdi></b> على ست خانات:<span class="ltr">6 + 5 + 5 + 5 + 5 + 6 = 32</span>')}</${P}>
          <${TB} mono=${true} cols="58px 1fr 1fr" rows=${[['field', 'add', 'sub'], ['op 6', '000000', '000000'], ['rs 5', '10001', '01011'], ['rt 5', '10010', '01101'], ['rd 5', '10000', '01000'], ['shamt 5', '00000', '00000'], ['funct 6', '100000', '100010'], ['Hex', '0x02328020', '0x016D4022']]} />
          <${UL} items=${A ? ['الـ rs والـ rt هما الداخلين، والـ rd مكان الناتج ‡.', 'الـ funct بتقول العملية: <code>100000</code> جمع، و <code>100010</code> طرح ‡.'] : ['rs and rt are the two inputs; rd is where the result goes ‡.', 'funct says which operation: <code>100000</code> add, <code>100010</code> sub ‡.']} />
`, 2),

        page(html`
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The slide prints the <b>add</b> row with other bits, but its own hex value gives the bits in our table:', 'السلايد كاتب صف الـ <b>add</b> بأرقام تانية، بس الـ hex اللي جنبه بيدّي الأرقام اللي في جدولنا:')}
            <${TB} mono=${true} cols="44px 1fr 1fr" rows=${[['', 'slide', 'from the hex'], ['rs', '11110', '10001 = 17 (s1)'], ['rt', '01100', '10010 = 18 (s2)'], ['rd', '10010', '10000 = 16 (s0)']]} />
            ${S('The sub row on the slide is right.', 'أما صف الـ sub في السلايد فسليم.')}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-32', /^The machine instruction on the slide/)}</${Box}>`, 2),

        page(html`<${Fig} name="cp-steps" head=${t('Seven steps, drawn as a circle', 'سبع خطوات مرسومين دايرة')} />
          <${Hand}>${t('After step 7 you are back at step 1.', 'بعد السابعة بترجع للأولى.')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Steps 1 to 3: before the computer helps', 'الخطوات 1 لـ 3: شغل دماغك إنت')}</${H2}>
          <${OL} items=${A ? ['<b>افهم المشكلة.</b> المبرمج بيكتب برامج عشان يلبّي احتياجات ناس تانية، فافهم الأول المستخدمين عايزين إيه.', '<b>خطط الـ logic.</b> رتّب الخطوات من الـ input الموجود للـ output المطلوب بالـ <b>flowcharts</b> والـ <b>pseudocode</b>. الـ syntax <b>مش</b> بيشغلنا هنا.', '<b>اكتب الكود.</b> الـ <b>syntax</b> (إملاء وعلامات صح) بيبقى مهم بعد ما تختار اللغة:<span class="ltr">C++, Java, Python, C#, C, FORTRAN, Pascal, Basic</span>'] : ['<b>Understand the problem.</b> The programmer writes programs to satisfy others\' needs, so first understand what users want.', '<b>Plan the logic.</b> Plan the steps that lead from the available input to the desired output, with <b>flowcharts</b> and <b>pseudocode</b>. Language syntax is <b>not</b> a concern here.', '<b>Write the code</b> (C++, Java, Python, C#, C, FORTRAN, Pascal, Basic). <b>Syntax</b>, correct spelling and punctuation, becomes a concern once the language is chosen.']} />
          <${Two} a=${[t('Well designed', 'متصمم كويس'), t('Steps might involve a <b>short</b> meeting.', 'ممكن يكفيه اجتماع <b>قصير</b>.')]} b=${[t('Poorly designed', 'متصمم وحش'), t('Steps might take <b>many</b> meeting hours.', 'ممكن ياخد <b>ساعات</b> اجتماعات كتير.')]} />
          <${Talk} who="dev">${t('I do steps 2 and 3 together!', 'أنا بعمل الخطوة 2 و 3 مع بعض!')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${t('Experienced programmers do combine planning and coding. You: draw first, for now.', 'المبرمج الخبرة فعلًا بيدمج التخطيط والكتابة. إنت دلوقتي ارسم الأول.')}</${Talk}>`, 3),

        page(html`
          <${H2}>${t('Steps 4 to 7: the program meets the world', 'الخطوات 4 لـ 7: البرنامج بيطلع للنور')}</${H2}>
          <${OL} from=${4} items=${A ? ['<b>ترجم الكود.</b> الـ compiler أو الـ interpreter بيحوّل الـ high level لـ machine language. الـ <b>syntax error</b> بيظهر لما المترجم ميعرفش يترجم، ولازم يتصلّح عشان الـ compilation تكمل.', '<b>اختبر البرنامج (simulation).</b> دخّل <b>sample data</b> مختارة بعناية. الغلط اللي تكتشفه ممكن يغيّر الـ <b>program logic</b> أو الـ object design نفسه.', '<b>شغّله فعليًا (production).</b> بقى جاهز لاستخدام المؤسسة. الوقت بيطول أو يقصر حسب طبيعة البرنامج وحجمه، وهنا بيبان لبّى احتياج المستخدم ولا لأ.', '<b>الصيانة (maintenance).</b> اعمل التغييرات المطلوبة، لأن المستخدم طلب حاجات مكانتش في مواصفات الـ output الأصلية.'] : ['<b>Translate the code.</b> A compiler or interpreter changes English-like high-level programming into low-level machine language. A <b>syntax error</b> appears when the translator cannot translate the code; correct it to allow compilation to complete.', '<b>Test the program (simulation).</b> Enter <b>sample data</b>, selected carefully. Errors may require changes to the <b>program logic</b> or to the actual object design.', '<b>Put it into production.</b> Ready for organizational use. The time can be short or long (program nature and size). Here you see whether it meets the user needs.', '<b>Maintain the program:</b> make required changes, because of additional requirements of the end user that were not included in the original output specifications.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('step 4 finds syntax errors, step 5 finds logic errors', 'الخطوة 4 بتمسك الـ syntax، والخطوة 5 بتمسك الـ logic')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Put the steps in order', 'رتّب الخطوات')}</${H2}><${OrderGame} />
          <${Hand}>${t('Say them aloud once, without looking.', 'قولهم بصوت عالي مرة من غير ما تبص.')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Two kinds of mistakes', 'نوعين من الغلط')}</${H2}>
          <${TB} cols="78px 1fr 1fr" rows=${A ? [['', 'Syntax error', 'Logic error ‡'], ['إيه الغلط؟', 'إملاء أو علامات اللغة', 'الخطة: معادلة أو ترتيب أو شرط غلط'], ['مين بيمسكه؟', 'المترجم', 'إنت، بـ sample data'], ['الخطوة', '4 ترجمة', '5 اختبار'], ['بيشتغل؟', 'لأ، الـ compilation مش هتكمل', 'أيوه، بس الناتج غلط'], ['أسهل؟', '<b>أيوه</b>', '<b>لأ</b>']] : [['', 'Syntax error', 'Logic error ‡'], ['What is wrong', 'Spelling or punctuation of the language', 'The plan: wrong formula, order or condition'], ['Found by', 'The translator', 'You, with sample data'], ['Step', '4 Translate', '5 Test'], ['Does it run?', 'No, compilation cannot complete', 'Yes, but the output is wrong'], ['Easier to find?', '<b>Yes</b>', '<b>No</b>']]} />
          <${Interview} title=${t('Tonight\'s guest: the Logic Error', 'ضيف الليلة: الـ logic error')} lines=${A ? [
            ['إحنا', 'محدش بياخد باله منك ليه؟'], ['هو', 'عشان البرنامج بيتترجم ويشتغل عادي. مفيش أي رسالة.'], ['إحنا', 'طب نمسكك إزاي؟'], ['هو', 'احسب الإجابة بإيدك الأول، وقارنها بالـ output. دي الحاجة الوحيدة اللي بخاف منها.']
          ] : [['HF', 'Why does nobody notice you?'], ['LE', 'The program compiles and runs. There is no message at all.'], ['HF', 'So how do we catch you?'], ['LE', 'Work out the answer by hand first, then compare it with the output. That is the one thing I fear.']]} />`, 4),

        page(html`<${Fig} name="cp-errors" head=${t('Same line, three versions (ours)', 'نفس السطر بتلات نسخ (من عندنا)')} />
          <${Box} kind="brain">${S('You test the version with no parentheses using 0, 0 and 9. Do you catch the mistake?', 'جرّبت النسخة اللي من غير أقواس بالأرقام 0 و 0 و 9. هتكتشف الغلطة؟')}
            <${Reveal} id="r-data">${S('No: 0 + 0 + 9/3 = 3, and the right average is also 3. That is why step 5 says: select test data carefully.', 'لأ: الناتج 3، والمتوسط الصح برضه 3. عشان كده الخطوة 5 بتقول اختار الـ test data بعناية.')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${Box} kind="exam">${mq('x-logic', /^Logic errors are easier/)}</${Box}>
          <${Hand} arrow="up">${t('asked in two finals', 'جت في امتحانين final')}</${Hand}>
          <${Box} kind="exam" title=${PQ}>${pq('p-syn2', /^A syntax error must be corrected/)}</${Box}>`, 4),

        page(html`
          <${H2}>${t('Now, draw the plan', 'دلوقتي ارسم الخطة')}</${H2}>
          <${Def}>${X('A <b>flowchart</b> is a <b>graphical representation of an algorithm</b> with the help of different symbols, shapes and arrows.', 'الـ <b>flowchart</b> هو <b>رسم للـ algorithm</b> بأشكال ورموز وأسهم مختلفة.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>algorithm</b> هو الخطوات المرتبة اللي بتحل المشكلة ‡.', 'المبرمجين بيستخدموا الـ flowchart كـ <b>program-planning tool</b>.', 'الرموز بتتوصل ببعض عشان تبيّن مشي المعلومات والـ processing.'] : ['An <b>algorithm</b> is the ordered list of steps that solves the problem ‡.', 'Programmers often use the flowchart as a <b>program-planning tool</b> to solve a problem.', 'Its symbols are connected among them to indicate the flow of information and processing.']} />
          <${Talk} who="dev">${t('Why not just write the steps?', 'ما أكتب الخطوات وخلاص؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${t('In a drawing you SEE where the path splits and where it goes back up.', 'في الرسم بتشوف بعينك الطريق بيتفرّع فين وبيرجع لفوق فين.')}</${Talk}>
          <${Hand}>${t('flowchart = shapes, pseudocode = words', 'الـ flowchart أشكال، والـ pseudocode كلام')}</${Hand}>`, 5),

        page(html`<${Fig} name="cp-symbols" head=${t('The shapes. Tap each one.', 'الأشكال. اضغط على كل واحد.')} />
          <${Hand}>${t('ours: oval opens and closes, parallelogram talks, rectangle calculates, diamond asks', 'من عندنا: الـ oval بيفتح ويقفل، والـ parallelogram بيتكلم، والـ rectangle بيحسب، والـ diamond بيسأل')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('The symbol table, as the slide has it', 'جدول الرموز زي السلايد')}</${H2}>
          <${TB} cols="92px 84px 1fr" rows=${A ? [['الرمز', 'الاسم', 'بيستخدم في إيه'], ['Arrow', 'Flow line', 'بيبيّن اتجاه الـ logic ويوصل الرموز'], ['Oval', 'Terminal (Stop/Start)', 'بداية الـ processing ونهايته'], ['Parallelo&shy;gram', 'Input / Output', 'الـ input ياخد بيانات جديدة، والـ output يسجّل النتيجة'], ['Rectangle', 'Processing', 'عمليات حسابية وتعامل مع البيانات'], ['Diamond', 'Decision', 'احتمالين: true و false'], ['Circle', 'On-page connector', 'يوصل خطوط مختلفة ببعض']] : [['Symbol', 'Purpose', 'Description'], ['Arrow', 'Flow line', 'Indicates the flow of logic by connecting symbols'], ['Oval', 'Terminal (Stop/Start)', 'The beginning and the end of processing'], ['Parallelo&shy;gram', 'Input / Output', 'Input (obtain new data) and output (record the result)'], ['Rectangle', 'Processing', 'Arithmetic operations and data-manipulations'], ['Diamond', 'Decision', 'Two alternatives, true and false'], ['Circle', 'On-page connector', 'Used to join different flow lines']]} />
          <${P} small=${true}>${X('The lab chart names them Direction of Flow, Start/Stop, Generic input/output, Process, Decision and Connector, and adds <b>Document</b> and <b>Permanent Database or file</b>.', 'أسماؤهم في الـ Lab:<span class="ltr">Direction of Flow, Start/Stop, Generic input/output, Process, Decision, Connector</span>وزيادة عليهم اتنين:<span class="ltr">Document, Permanent Database or file</span>')}</${P}>`, 5),

        page(html`<${H2}>${t('Which shape?', 'أنهي شكل؟')}</${H2}><${ShapeGame} />
          <${Hand}>${t('In the exam draw the real shapes, not plain boxes.', 'في الامتحان ارسم الأشكال الحقيقية، مش مربعات وخلاص.')}</${Hand}>`, 5),

        page(html`
          <${Box} kind="exam">${mq('x-flow', /^Flow chart shows the steps/)}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-dia', /^A decision symbol in a flowchart/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('The first flowchart of the lecture', 'أول flowchart في المحاضرة')}</${H2}>
          <${Chart} h=${332} label="The general flowchart of the definition slide" n=${[['term', 176, 17, 90, 28, ['Start']], ['io', 176, 68, 110, 30, ['Input']], ['proc', 176, 122, 140, 32, ['Process Input']], ['dec', 176, 196, 138, 58, ['Processed?']], ['man', 176, 270, 140, 34, ['Manual Input']], ['term', 292, 270, 60, 28, ['End']]]}
            e=${[[[[176, 31], [176, 52]]], [[[176, 83], [176, 105]]], [[[176, 138], [176, 166]]], [[[176, 225], [176, 254]], 'No', 183, 243], [[[245, 196], [292, 196], [292, 255]], 'Yes', 250, 189], [[[106, 270], [40, 270], [40, 152], [174, 152]]]]} />
          <${P} small=${true}>${X('It takes input, processes it, then asks <b>"Processed?"</b>. <b>Yes</b> ends. <b>No</b> asks for <b>manual input</b> (a box with a sloping top) and goes back to the question.', 'بياخد input ويعالجه، وبعدها يسأل: <b>اتعالج؟</b> لو <b>Yes</b> يخلص. ولو <b>No</b> ياخد <b>manual input</b> (مستطيل سقفه مايل) ويرجع للسؤال.')}</${P}>
          <${Hand} arrow="up">${t('an arrow going back up = a loop', 'سهم راجع لفوق = loop')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('Everything is built from 3 structures', 'كل حاجة بتتبني من 3 أشكال')}</${H2}>
          <${TB} cols="88px 1fr" rows=${A ? [['الشكل', 'معناه'], ['Sequence', 'خطوة ورا خطوة'], ['Selection', 'اختيار بين طرق'], ['Repetition', 'تكرار لحد شرط الخروج']] : [['Structure', 'Meaning'], ['Sequence', 'One step after the other'], ['Selection', 'A choice of alternate paths'], ['Repetition', 'Repeat until the exit condition is met']]} />
          <${H3}>${t('1. Sequence', 'الأول: الـ sequence')}</${H3}>
          <${Def}>${X('It is assumed that step <b>n</b> cannot be started until step <b>n - 1</b> is completed.', 'الخطوة رقم <bdi dir="ltr">n</bdi> مينفعش تبدأ غير لما الخطوة <bdi dir="ltr">n - 1</bdi> تخلص.')}</${Def}>
          <${Chart} h=${214} label="Sequence: Start, Do Step A, Do Step B, Do Step C, End" n=${[['term', 164, 16, 84, 27, ['Start']], ['proc', 164, 61, 120, 28, ['Do Step A']], ['proc', 164, 106, 120, 28, ['Do Step B']], ['proc', 164, 151, 120, 28, ['Do Step C']], ['term', 164, 196, 84, 27, ['End']]]} e=${[[st(164, 30)], [st(164, 75)], [st(164, 120)], [st(164, 165)]]} />`, 6),

        page(html`<${Fig} name="cp-seq" head=${t("The lecture's four sequence examples", 'أمثلة الـ sequence الأربعة في المحاضرة')} />`, 6),

        page(html`
          <${H2}>${t('One skeleton for all four', 'هيكل واحد للأربعة')}</${H2}>
          <${P} small=${true}>${X('Start, message, input, calculation, output, End.', 'الترتيب ثابت: بداية، رسالة، input، حساب، output، نهاية.')}</${P}>
          <${TB} cols="1fr 1.3fr 62px" rows=${A ? [['المطلوب', 'الـ rectangle', 'جرّبها'], ['مجموع رقمين', '<code>n1 + n2</code>', '2 و 3 يطلع 5'], ['مساحة مربع', '<code>side * side</code>', '5 يطلع 25'], ['متوسط 3 أرقام', '<code>(num1+num2+num3)/3</code>', '4 و 8 و 9 يطلع 7'], ['المدة بالثواني', '<code>(hours*3600) + (minutes*60) + seconds</code>', '1 و 2 و 3 يطلع 3723']] : [['Job', 'The rectangle', 'Trace'], ['Add two numbers', '<code>n1 + n2</code>', '2, 3 → 5'], ['Area of a square', '<code>side * side</code>', '5 → 25'], ['Average of three', '<code>(num1+num2+num3)/3</code>', '4, 8, 9 → 7'], ['Total seconds', '<code>(hours*3600) + (minutes*60) + seconds</code>', '1, 2, 3 → 3723']]} />
          <${Box} kind="watch">${S('Keep the parentheses in the average. Without them only num3 is divided: 4 + 8 + 3 = 15.', 'متنساش الأقواس في المتوسط. من غيرها num3 بس هو اللي بيتقسم:<span class="ltr">4 + 8 + 3 = 15</span>')}</${Box}>`, 6),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-rect', /^Which symbol holds the step/)}<${Gap} h=${10} />${pq('p-sec', /^The total-seconds flowchart/)}</${Box}>`, 6),

        page(html`
          <${H2}>${t('2. Selection: pick one path', 'التاني: الـ selection، اختار طريق')}</${H2}>
          <${Def}>${X('<b>Selection</b> is the choice of alternate paths (branches) depending on a possibility that may arise in the logical flow of the algorithm.', 'الـ <b>selection</b> هو اختيار بين طرق (branches) حسب احتمال بيظهر وإنت ماشي في الـ algorithm.')}</${Def}>
          <${Chart} h=${232} label="Selection: one condition, two processes, then the paths join" n=${[['term', 164, 16, 84, 27, ['Start']], ['dec', 164, 80, 128, 54, ['Condition?']], ['proc', 64, 150, 104, 30, ['Process 1']], ['proc', 264, 150, 104, 30, ['Process 2']], ['term', 164, 214, 84, 27, ['End']]]}
            e=${[[[[164, 30], [164, 52]]], [[[100, 80], [64, 80], [64, 134]], 'Yes', 66, 73], [[[228, 80], [264, 80], [264, 134]], 'No', 238, 73], [[[64, 165], [64, 182], [164, 182], [164, 199]]], [[[264, 165], [264, 182], [164, 182], [164, 199]]]]} />
          <${UL} items=${A ? ['اللي بيتنفذ <b>واحد بس</b> من الاتنين.', 'الطريقين <b>بيتجمعوا تاني</b> قبل الخطوة اللي بعدها.', 'اكتب Yes و No على المخرجين (أو True و False)، من غيرهم الـ diamond مالوش معنى.'] : ['Only <b>one</b> of the two processes runs.', 'Both paths <b>join again</b> before the next step.', 'Write Yes and No (or True and False) on the exits, or the diamond has no meaning.']} />`, 7),

        page(html`<${Fig} name="cp-max" head=${t('Bigger of two numbers (our drawing)', 'الأكبر بين رقمين (رسمتنا)')} />`, 7),

        page(html`
          <${H2}>${t('More than two choices: a chain', 'أكتر من اختيارين: سلسلة')}</${H2}>
          <${P} small=${true}>${X('A grade, a day, a course name: use a <b>chain of diamonds</b>. Each No goes down to the next question. The last No is the "invalid" message.', 'تقدير أو يوم أو اسم مادة: اعمل <b>سلسلة diamonds</b>. كل No بتنزل للسؤال اللي بعده، وآخر No هي رسالة الـ invalid.')}</${P}>
          <${Chart} h=${330} label="A chain of diamonds for the course number" n=${[['io', 92, 17, 150, 30, ['Input Courseno']], ['dec', 92, 80, 92, 50, ['= 1 ?']], ['io', 228, 80, 140, 32, ['Output "Math"']], ['dec', 92, 154, 92, 50, ['= 2 ?']], ['io', 228, 154, 148, 32, ['Output "Physics"']], ['io', 92, 246, 146, 32, ['Output "Invalid"']], ['term', 228, 310, 84, 27, ['End']]]}
            e=${[[[[92, 32], [92, 54]]], [[[138, 80], [162, 80]], 'Yes', 136, 72], [[[92, 105], [92, 128]], 'No', 99, 121], [[[138, 154], [158, 154]], 'Yes', 136, 146], [[[92, 179], [92, 229]], t('No (... 3, 4, 5 the same way)', 'No (... 3, 4, 5)'), 99, 208], [[[298, 80], [316, 80], [316, 280], [228, 280], [228, 295]]], [[[297, 154], [316, 154], [316, 280], [228, 280], [228, 295]]], [[[92, 262], [92, 280], [228, 280], [228, 295]]]]} />
          <${Hand}>${t('midterm 2023/24, forms A and B: exactly this shape', 'في midterm 2023/24 النموذجين جم بالرسمة دي')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('3. Repetition: go round again', 'التالت: الـ repetition، لف تاني')}</${H2}>
          <${Def}>${X('<b>Repetition (looping)</b> is a piece of code that repeats again and again until some condition, called an <b>exit condition</b>, is met.', 'الـ <b>repetition</b> (الـ looping) جزء من الكود بيتكرر لحد ما يتحقق شرط اسمه <b>exit condition</b>.')}</${Def}>
          <${P} small=${true}>${X('It provides for repeated execution of part of the algorithm. Three methods: <b>For, While and Do While</b>.', 'بيخلي جزء من الـ algorithm يتنفذ كذا مرة. وله تلات طرق:<span class="ltr">For, While, Do While</span>')}</${P}>
          <${TB} cols="74px 1fr 62px" rows=${A ? [['الـ loop', 'السؤال فين؟', 'أقل عدد'], ['While', 'فوق، قبل الـ task', '<b>0</b>'], ['Do While', 'تحت، بعد الـ task', '<b>1</b>'], ['For', 'فوق، بعد الـ initialization', '<b>0</b>']] : [['Loop', 'Where is the test?', 'Fewest runs'], ['While', 'Top, before the task', '<b>0</b>'], ['Do While', 'Bottom, after the task', '<b>1</b>'], ['For', 'Top, after the initialization', '<b>0</b>']]} />
          <${P} small=${true}>${X('<b>For</b>, in order: initialization <b>once</b>, then test, body, update, and back to the <b>test</b>.', 'الـ <b>for</b> بالترتيب: initialization <b>مرة واحدة</b>، وبعدها test ثم body ثم update، ويرجع للـ <b>test</b>.')}</${P}>
          <${Talk} who="lens">${t('Is it a loop or a selection? Look for an arrow going back up. Only a loop has one.', 'دي loop ولا selection؟ دوّر على سهم راجع لفوق. الـ loop بس هي اللي فيها.')}</${Talk}>
          <${Hand}>${t('in all three: true repeats, false leaves', 'في التلاتة: true بتكرر و false بتخرج')}</${Hand}>`, 8),

        page(html`<${Fig} name="cp-loops" head=${t('Same task, three loops: start with n = 5', 'نفس الـ task بتلات loops: ابدأ بـ 5')} />`, 8),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-once', /^Which structure always runs its task/)}</${Box}>
          <${Dumb} qa=${A ? [['الـ for بترجع للـ initialization كل لفة؟', 'لأ. الـ initialization مرة واحدة في الأول، والسهم بيرجع للـ test.'], ['لو نسيت سطر بيغيّر القيمة جوّه الـ loop؟', 'الشرط هيفضل زي ما هو والـ loop مش هتقف أبدًا.']] : [['Does the for loop go back to the initialization every round?', 'No. Initialization happens once, and the arrow goes back to the test.'], ['What if nothing inside the loop changes the value?', 'The condition never changes, so the loop never ends.']]} />`, 8),

        page(html`
          <${H2}>${t('The big one: the passenger survey', 'المثال الكبير: استبيان الركاب')}</${H2}>
          <${Box} kind="exam" title=${t('Lecture example + midterm (undated, set 2)', 'مثال المحاضرة وجه في midterm (set 2)')}>${S('Design a flowchart for a program that reads the type of passenger for a survey: <b>S</b> for Senior, <b>A</b> for Adult, <b>C</b> for Child. All other values are ignored, apart from <b>Z</b> which ends the process.', 'ارسم flowchart بيقرا نوع الراكب: حرف <b>S</b> يعني Senior، و <b>A</b> يعني Adult، و <b>C</b> يعني Child. الباقي يتجاهل، ما عدا <b>Z</b> بتنهي البرنامج.')}</${Box}>
          <${H3}>${t('Three things to notice', 'خد بالك من تلات حاجات')}</${H3}>
          <${OL} items=${A ? ['العدّادات بتبدأ من 0 <b>قبل</b> الـ loop (← يعني خد القيمة).', 'كل الطرق بترجع لـ INPUT Type ما عدا <b>Z = Yes</b>، فبيقرا قيمة جديدة كل مرة.', 'الطباعة <b>بعد</b> الـ loop، فبتحصل مرة واحدة.'] : ['The counters start at 0 <b>before</b> the loop (← means "takes the value").', 'Every path except <b>Z = Yes</b> goes back to INPUT Type, so a new value is read each time.', 'The output is <b>after</b> the loop, so it prints once.']} />
          <${TB} mono=${true} cols="1fr 62px 58px 58px" rows=${[['Input', 'Senior', 'Adult', 'Child'], ['(start)', '0', '0', '0'], ['S', '1', '0', '0'], ['A', '1', '1', '0'], ['x (ignored)', '1', '1', '0'], ['S', '2', '1', '0'], ['Z (ends)', '2', '1', '0']]} />
`, 9),

        page(html`<${Fig} name="cp-survey" head=${t('Be the computer', 'اعمل نفسك الكمبيوتر')} />`, 9),

        page(html`
          <${Box} kind="exam" title=${PQ}>${pq('p-surv', /^The passenger survey flowchart reads/)}</${Box}>
          <${Box} kind="brain">${S('What would happen if the arrow from "Senior ← Senior + 1" went down to the next diamond instead of back to INPUT?', 'إيه اللي هيحصل لو السهم اللي طالع من المستطيل ده:<span class="ltr">Senior ← Senior + 1</span>نزل للـ diamond اللي بعده بدل ما يرجع للـ INPUT؟')}
            <${Reveal} id="r-arrow">${S('The result would be the same, because Type is still S and every other question says No, until Z = No sends it back to INPUT. Only the extra questions are wasted.', 'الناتج هيفضل زي ما هو، لأن القيمة لسه S وكل الأسئلة التانية هترد No، لحد ما سؤال Z يرجّعه للـ INPUT. بس هيسأل أسئلة زيادة على الفاضي.')}</${Reveal}></${Box}>`, 9),

        page(html`
          <${H2}>${t('A method for every chart (ours)', 'طريقة لأي سؤال flowchart (مننا)')}</${H2}>
          <${OL} items=${A ? ['<b>حط خط تحت تلات حاجات</b>: الداخل، والطالع، والقاعدة اللي بينهم. وادّي كل قيمة اسم متغير.', '<b>اختار الشكل</b> من كلام السؤال.', 'لو فيه <b>عدّاد أو مجموع</b>، صفّره في rectangle قبل الـ loop.', '<b>ارسم من فوق لتحت</b>، واكتب Yes و No على مخرجين كل diamond.', '<b>جرّبها بـ trace table</b>: قيمة عادية، وقيمة على الحد (175 أو 50 أو 0)، وقيمة غلط. كل طريق لازم يوصل لـ End، وكل loop لازم حاجة فيها تتغيّر.', '<b>حوّلها لكود</b> شكل شكل.'] : ['<b>Underline three things</b>: what comes in, what goes out, and the rule between them. Give each value a variable name.', '<b>Choose the structure</b> from the words of the question.', 'If there is a <b>counter or a sum</b>, set it to 0 in a rectangle before the loop.', '<b>Draw top to bottom</b>, with Yes and No on the two exits of every diamond.', '<b>Test it with a trace table</b>: one normal value, one on the boundary (175, 50, 0) and one invalid. Every path must reach End, and every loop must change something.', '<b>Copy it to code</b>, one shape at a time.']} />
          <${TB} cols="1.35fr 1fr" rows=${A ? [['كلام السؤال', 'الشكل'], ['معادلة بس', 'sequence'], ['<span class="ltr">"if", "according to the table", "error message"</span>', 'selection'], ['<span class="ltr">"50 numbers", "until", "try again"</span>', 'repetition']] : [['Words in the question', 'Structure'], ['Only a formula', 'sequence'], ['"if", "according to the table", "error message"', 'selection'], ['"50 numbers", "until", "try again"', 'repetition']]} />`, 10),

        page(html`
          <${H2}>${t('Which structure does it need most?', 'محتاج أنهي شكل أكتر؟')}</${H2}>
          <${Box} kind="pencil"><${Sort} id="str" bins=${[['Seq', 'Sequence'], ['Sel', 'Selection'], ['Rep', 'Repetition']]} items=${A ? [['اقرا الضلع واطبع المساحة', 0], ['اطبع اسم اليوم من رقمه', 1], ['اقرا 50 رقم', 2], ['حوّل الساعات والدقايق لثواني', 0], ['اطبع Tall أو Short', 1], ['اقرا لحد ما يدخل Z', 2], ['رسالة غلط و"حاول تاني"', 2]] : [['Read the side, print the area', 0], ['Print the day name from its number', 1], ['Input 50 numbers', 2], ['Hours and minutes to seconds', 0], ['Show Tall or Short', 1], ['Read until Z is entered', 2], ['Invalid value: "try again"', 2]]} /></${Box}>
          <${P} small=${true}>${X('Many mix them: Tall or Short <b>repeats</b>, then <b>selects</b>.', 'أسئلة كتير بتخلطهم: مثال الطول بيعمل <b>تكرار</b> لحد ما القيمة تبقى صح، وبعدها <b>اختيار</b>.')}</${P}>`, 10),

        page(html`
          <${H2}>${t('Your turn: count the marks', 'دورك: عدّ الدرجات')}</${H2}>
          <${Box} kind="pencil" title=${t('Practice (ours)', 'تدريب من عندنا')}>${S('Read marks until -1 is entered and print how many are 50 or more.', 'اقرا درجات لحد ما يدخل <bdi dir="ltr">-1</bdi>، واطبع كام درجة 50 أو أكتر.')}</${Box}>
          <${P} small=${true}>${X('<b>In:</b> mark. <b>Out:</b> count. "until" + "50 or more": a selection inside a repetition. Draw it, then trace it:', 'الداخل: mark. الطالع: count. فيه "لحد ما" وفيه "50 أو أكتر": يعني تكرار وجواه اختيار. ارسمها وبعدها تتبّعها:')}</${P}>
          <${TraceGame} />
`, 10),

        page(html`<${Fig} name="cp-views" head=${t('The answer, in three languages', 'الحل بتلات لغات')} />`, 10),

        page(html`
          <${H2}>${t('From shape to code', 'من الشكل للكود')}</${H2}>
          <${TB} cols="94px 1fr 1fr" rows=${[A ? ['الشكل', 'Pseudocode', '<bdi dir="ltr">C++</bdi>'] : ['Shape', 'Pseudocode', 'C++'], ['Oval', 'Begin / Stop', '<code>int main() { ... return 0; }</code>'], [t('Parallelo&shy;gram, in', 'Parallelo&shy;gram (input)'), 'READ x', '<code>cin &gt;&gt; x;</code>'], [t('Parallelo&shy;gram, out', 'Parallelo&shy;gram (output)'), 'PRINT x', '<code>cout &lt;&lt; x;</code>'], ['Rectangle', 'SET, COMPUTE', '<code>sum = a + b;</code>'], [t('Diamond, paths join below', 'Diamond والطريقين بيتجمعوا'), 'IF ... THEN ... ELSE ... ENDIF', '<code>if (...) ... else ...</code>'], [t('Diamond, arrow back up', 'Diamond وسهم راجع لفوق'), 'WHILE ... ENDWHILE', '<code>while (...) { ... }</code>']].map((r, i) => i && A ? r.map((c, j) => j ? '<bdi dir="ltr">' + c + '</bdi>' : c) : r)} />
          <${P} small=${true}>${X('The C++ words are explained in Lectures 2, 4 and 5.', 'كلمات الـ <bdi dir="ltr">C++</bdi> شرحها في المحاضرات 2 و 4 و 5.')}</${P}>
          <${Talk} who="compiler">${t('A diamond alone tells me nothing. Show me where its arrows go: down and joined is an if, back up is a loop.', 'الـ diamond لوحده مش كفاية. ورّيني الأسهم رايحة فين: لو نزلت واتجمعت يبقى if، ولو رجعت لفوق يبقى loop.')}</${Talk}>`, 10),

        page(html`<${H2}>${t('Find the mistake (ours)', 'لاقي الغلطة (من عندنا)')}</${H2}>
          <${P} small=${true}>${t('Each drawing is the first part of a chart, with one mistake in it.', 'كل رسمة هي أول جزء من flowchart، وفيها غلطة واحدة.')}</${P}><${BugGame} />`, 10),

        page(html`
          <${H2}>${t('The same plan, in words', 'نفس الخطة، بس بالكلام')}</${H2}>
          <${Def}>${X('<b>Pseudocode</b> is an English-like representation used by programmers to plan the logical steps for solving a programming problem.', 'الـ <b>pseudocode</b> كتابة شبه الإنجليزي بيخطط بيها المبرمج الخطوات المنطقية لحل المشكلة.')}</${Def}>
          <${UL} items=${A ? ['بتتنطق: سو-دو-كود. وبيخليك تعبّر عن تنفيذ الـ algorithm.', 'اسمه في الـ Lab: نوع من الـ <b>structured English</b> لوصف الـ algorithms.', 'كلمة <b>pseudo</b> معناها <b>FALSE</b>، يعني <b>كود كدّاب</b>.', '<b>مالوش syntax</b> زي لغات البرمجة، فالكمبيوتر <b>مايقدرش يعمله compile ولا interpret</b>.'] : ['Pronounced sue-doe-code. It allows the programmer to represent the implementation of an algorithm.', 'Lab wording: a kind of <b>structured English</b> for describing algorithms.', '<b>Pseudo</b> is a prefix that means <b>FALSE</b>, so pseudocode simply means <b>false code</b>.', 'It has <b>no syntax</b> like the programming languages and thus <b>can\'t be compiled or interpreted</b> by the computer.']} />
          <${H3}>${t('Basic guidelines', 'القواعد الأساسية')}</${H3}>
          <${OL} items=${A ? ['متستخدمش أوامر خاصة بلغة معينة.', 'اكتب مهمة واحدة بس في كل سطر.', 'اكتب الـ keywords حروف capital.'] : ['Do not use language specific commands in your statements.', 'Write only one task/statement per line.', 'Capitalize keywords.']} />`, 11),

        page(html`
          <${H2}>${t('The action keywords', 'كلمات الأوامر')}</${H2}>
          <${Box} kind="pencil"><${Match} id="kw" left=${A ? ['إدخال', 'إخراج', 'حساب', 'قيمة ابتدائية', 'زوّد واحد'] : ['Input', 'Output', 'Compute', 'Initialize', 'Add one']} right=${['SET, INIT', 'READ, OBTAIN, GET', 'INCREMENT', 'PRINT, DISPLAY, SHOW', 'COMPUTE, CALCULATE, DETERMINE'].map(x => '<bdi dir="ltr">' + x + '</bdi>')} answer=${[1, 3, 4, 0, 2]} /></${Box}>
          <${P} small=${true}>${X('<b>Sequence</b> in pseudocode: one action after another, each on a line by itself, all aligned with the same indent.', 'الـ <b>sequence</b> هنا: كل action في سطر لوحده، ورا بعض، وكلهم على نفس المسافة من الشمال.')}</${P}>`, 11),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-cap', /^Pseudocode can be compiled/)}<${Gap} h=${10} />${pq('p-inc', /^Which pseudocode keyword means/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Add two numbers, twice', 'مجموع رقمين، بطريقتين')}</${H2}>
          <${Code} lines=${[['Start', t('lecture version', 'نسخة المحاضرة')], 'Read n1,n2', 'Set sum=n1+n2', 'Print sum', 'End']} />
          <${Code} lines=${[['Step1: Begin', t('lab version', 'نسخة الـ Lab')], 'Step2: Set variables n1, n2', 'Step3: Read n1,n2', 'Step4: Compute sum= n1+n2', 'Step5: Print sum', 'Step6: End']} />
          <${H3}>${t('Area of a square', 'مساحة المربع')}</${H3}>
          <${Code} lines=${['Step 1: Begin', 'Step 2: Declare variable side.', 'Step 3: Read variable side.', 'Step 4: area= side * side.', 'Step 5: print area', 'Step 6: Stop']} />`, 11),

        page(html`
          <${H2}>${t('Average, and why 3.0', 'المتوسط، وليه 3.0')}</${H2}>
          <${Code} lines=${['Step 1: Begin', ['Step 2: Declare variables', 'Lab: Set'], '        num1, num2, num3.', 'Step 3: Read variables', '        num1, num2, num3.', 'Step 4: sum= num1+ num2+ num3', ['Step 5: avg=sum/3.0', 'Lab: Calculate'], 'Step 6: print avg', ['Step 7: Stop', 'Lab: End']]} />
          <${Dumb} qa=${A ? [['ليه 3.0 مش 3؟', 'في <bdi dir="ltr">C++</bdi> قسمة رقم صحيح على 3 بتضيّع الكسر (المحاضرة 3).'], ['ينفع أكتب <code>cin</code> في الـ pseudocode؟', 'لأ، دي أمر خاص بلغة معينة. اكتب READ أو INPUT.']] : [['Why 3.0 and not 3?', 'In C++ a whole number divided by 3 loses the fraction (Lecture 3).'], ['Can I write <code>cin</code> in pseudocode?', 'No, that is a language specific command. Write READ.']]} />`, 11),

        page(html`
          <${H2}>${t('Total duration in seconds', 'المدة كلها بالثواني')}</${H2}>
          <${Code} lines=${['Step 1: Begin', 'Step 2: DECLARE Hours, Minutes,', '        Seconds, TotalSeconds', 'Step 3: OUTPUT "Enter the number', '        of hours:"', 'Step 4: INPUT Hours', 'Step 5: OUTPUT "Enter the number', '        of minutes:"', 'Step 6: INPUT Minutes', 'Step 7: OUTPUT "Enter the number', '        of seconds:"', 'Step 8: INPUT Seconds', 'Step 9: TotalSeconds <-', '        (Hours * 3600)', '        + (Minutes * 60) + Seconds', 'Step 10: OUTPUT "Total number of', '         seconds is ", TotalSeconds', 'Step 11: Stop']} />
          <${Hand} arrow="up">${X('&lt;- means "takes the value"', 'العلامة <bdi dir="ltr">&lt;-</bdi> معناها: بياخد القيمة')}</${Hand}>
          <${P} small=${true}>${X('Each input has <b>its own message</b> before it. Trace: 1, 2, 3 print 3723.', 'كل input قبله <b>رسالة خاصة بيه</b>. جرّبها بـ 1 و 2 و 3 وهيطلع 3723.')}</${P}>`, 11),

        page(html`
          <${H2}>${t('IF: the bigger of two numbers', 'الـ IF: الأكبر بين رقمين')}</${H2}>
          <${P} small=${true}>${X('<b>IF-THEN-ELSE</b> is a decision in which a choice is made between <b>two</b> alternative courses of action. Four keywords: IF, THEN, ELSE and ENDIF.', 'الـ <b>IF-THEN-ELSE</b> قرار بتختار فيه بين <b>طريقين</b>. الـ keywords أربعة:<span class="ltr">IF, THEN, ELSE, ENDIF</span>')}</${P}>
          <${Code} lines=${['IF condition THEN', '  sequence 1', 'ELSE', '  sequence 2', 'ENDIF']} />
          <${P} small=${true}>${X('ELSE and sequence 2 are <b>optional</b>. True: sequence 1 is performed. Otherwise: sequence 2.', 'الـ ELSE والـ sequence 2 <b>اختياريين</b>. لو true بيتنفذ sequence 1، غير كده sequence 2.')}</${P}>
          <${Code} lines=${['Step 1: Begin', 'Step 2: Declare variables x,y,max.', 'Step 3: Read variables x,y.', 'Step 4: IF x > y THEN', '          max = x', '        ELSE', '          max = y', '        ENDIF', '        Print max', 'Step 5: Stop']} />`, 12),

        page(html`
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('"print max" is also <b>inside</b> the first branch: x &gt; y prints <b>twice</b>. Print once, after the IF.', 'كاتب print max كمان <b>جوّه</b> أول branch: بيطبع <b>مرتين</b>.')}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-twice', /^What is printed for x = 9 and y = 4/)}</${Box}>`, 12),

        page(html`
          <${H2}>${t('CASE: many exact values', 'الـ CASE: قيم كتير محددة')}</${H2}>
          <${P} small=${true}>${X('<b>CASE</b> indicates a <b>multiway branch</b> based on conditions that are <b>mutually exclusive</b> (only one of them can be true). Four keywords: CASE, OF, OTHERS and ENDCASE.', 'الـ <b>CASE</b> بيختار من <b>كذا طريق</b> (multiway branch)، والشروط <b>mutually exclusive</b>: واحد بس منهم اللي يتحقق. الـ keywords أربعة:<span class="ltr">CASE, OF, OTHERS, ENDCASE</span>')}</${P}>
          <${Code} lines=${['CASE expression OF', '  condition 1 : sequence 1', '  condition 2 : sequence 2', '  ...', '  condition n : sequence n', '  OTHERS:', '    default sequence', 'ENDCASE']} />
          <${UL} items=${A ? ['الـ OTHERS ومعاها الـ default sequence <b>اختياريين</b>.', 'الـ conditions عادةً <b>أرقام أو حروف</b> بتمثل قيمة الـ expression.'] : ['OTHERS with its default sequence is <b>optional</b>.', 'Conditions are normally <b>numbers or characters</b> indicating the value of "expression".']} />
          <${Two} a=${[t('Use IF', 'استخدم IF'), t('Ranges and comparisons: <code>height &gt;= 175</code>', 'مقارنة أو مدى:<br /><code>height &gt;= 175</code>')]} b=${[t('Use CASE', 'استخدم CASE'), t('One variable against exact values: 1, 2, 3 or S, A, C', 'متغير واحد وقيم محددة: 1 و 2 و 3، أو حروف')]} />`, 12),

        page(html`
          <${H2}>${t('CASE at work: the course name', 'الـ CASE في الشغل: اسم المادة')}</${H2}>
          <${Code} lines=${['Step 1: Begin', 'Step 2: Output "Enter the course', '        number".', 'Step 3: Input Courseno.', 'Step 4: case Courseno of', '          1: output "Math"', '          2: output "Physics"', '          3: output "Biology"', '          4: output "Chemistry"', '          5: output "English"', '          Otherwise', '            Output "Invalid course', '                    number"', '        Endcase', 'Step 5: Stop']} />
          <${P} small=${true}>${X('Trace: 3 prints Biology; 8 prints Invalid course number. The slide writes <b>Otherwise</b> here where the general form says <b>OTHERS</b>: same job.', 'جرّبها: 3 يطلع Biology، و 8 يطلع رسالة الـ invalid. السلايد كاتب هنا <b>Otherwise</b> بدل <b>OTHERS</b> ونفس المعنى.')}</${P}>`, 12),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-case', /^In the course-name pseudocode/)}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-not', /^Which of these is not one of the basic guidelines/)}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Loops in pseudocode', 'الـ loops في الـ pseudocode')}</${H2}>
          <${H3}>${t('WHILE: test at the top', 'الـ WHILE: السؤال فوق')}</${H3}>
          <${Code} lines=${['WHILE condition', '  sequence', 'ENDWHILE']} />
          <${P} small=${true}>${X('Entered only if the condition is true. It is evaluated again after each iteration, and the loop continues as long as it is <b>true</b>.', 'مش بتدخلها غير لو الشرط true. وبعد كل لفة (iteration) الشرط بيتسأل تاني، وبتكمّل طول ما هو <b>true</b>.')}</${P}>
          <${H3}>${t('REPEAT-UNTIL: test at the bottom', 'الـ REPEAT-UNTIL: السؤال تحت')}</${H3}>
          <${Code} lines=${['REPEAT', '  sequence', 'UNTIL condition']} />
          <${P} small=${true}>${X('Runs at least once; <b>stops when it becomes true</b> ‡.', 'بتتنفذ مرة على الأقل، و<b>بتقف لما الشرط يبقى true</b> ‡، يعني عكس الـ WHILE.')}</${P}>
          <${H3}>${t('FOR: the "counting" loop', 'الـ FOR: الـ counting loop')}</${H3}>
          <${Code} lines=${['FOR iteration bounds', '  sequence', 'ENDFOR']} />
          <${P} small=${true}>${X('A specialized construct for iterating a <b>specific number of times</b>.', 'للتكرار <b>عدد مرات معروف</b>.')}</${P}>`, 13),

        page(html`
          <${H2}>${t('Print 1 2 3, three ways (ours)', 'اطبع 1 و 2 و 3 بتلات طرق (من عندنا)')}</${H2}>
          <${Code} lines=${['SET n = 1', 'WHILE n <= 3', '  PRINT n', '  INCREMENT n', 'ENDWHILE']} />
          <${Code} lines=${['SET n = 1', 'REPEAT', '  PRINT n', '  INCREMENT n', 'UNTIL n > 3']} />
          <${Code} lines=${['FOR n = 1 TO 3', '  PRINT n', 'ENDFOR']} />
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The newer slides say REPEAT-UNTIL differs from "DO.. WHILE" by testing at the bottom. DO WHILE does too! Compare with <b>WHILE</b>.', 'السلايدات الجديدة بتقول إن الفرق بين الـ REPEAT-UNTIL والـ do while إن الشرط تحت. بس الـ do while شرطها تحت برضه! المقارنة الصح مع الـ <b>WHILE</b>.')}</${Box}>`, 13),

        page(html`
          <${Fireside} sub=${t('Tonight: twins who argue ‡', 'الليلة: توأم بيتخانقوا ‡')} />
          <${Chat} names=${['Do While', 'Repeat-Until']} lines=${A ? [[0, 'إحنا الاتنين بنسأل في الآخر، فبننفّذ <b>مرة على الأقل</b>.'], [1, 'إنت بتكرر <b>طول ما</b> هو true، وأنا <b>لحد ما</b> يبقى true.']] : [[0, 'We both ask at the end, so we both run <b>at least once</b>.'], [1, 'You repeat <b>while</b> it is true, I repeat <b>until</b> it is true.']]} />
          <${Box} kind="exam" title=${PQ}>${pq('p-rep', /^What does this pseudocode print/)}</${Box}>`, 13),

        page(html`
          <${H2}>${t('Tall or Short', 'طويل ولا قصير')}</${H2}>
          <${Box} kind="exam" title=${t('Lecture example', 'مثال المحاضرة')}>${S("Take the height from the user; display Tall if it is greater than or equal to 175 and Short if less than 175. Height can't be zero or less.", 'خد الطول من المستخدم. لو 175 أو أكتر اطبع Tall، ولو أقل اطبع Short. والطول ماينفعش يبقى صفر أو أقل.')}</${Box}>
          <${Code} lines=${['Step 1: Begin', 'Step 2: DECLARE Height', 'Step 3: OUTPUT "Enter the height"', 'Step 4: INPUT Height', 'Step 5: WHILE Height <= 0 DO', '          OUTPUT "Invalid Height.', '                  Try again."', '          INPUT Height', '        ENDWHILE', 'Step 6: IF Height >= 175 THEN', '          OUTPUT "Tall"', '        ELSE', '          OUTPUT "Short"', '        ENDIF', 'Step 7: Stop']} />
          <${Hand}>${t('validation: WHILE wrong, read again', 'الـ validation: طول ما هي غلط اقرا تاني')}</${Hand}>`, 13),

        page(html`<${Fig} name="cp-height" head=${t('Follow it line by line', 'امشي معاها سطر سطر')} />`, 13),

        page(html`
          <${Box} kind="watch">${S('INPUT Height <b>inside</b> the loop is essential. Without it Height never changes, the condition stays true and the loop never ends.', 'سطر INPUT Height اللي <b>جوّه</b> الـ loop أساسي. من غيره الطول مش هيتغيّر، والشرط هيفضل true، والـ loop مش هتقف.')}</${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-tall', /^The Tall\/Short pseudocode/)}</${Box}>`, 13),

        page(html`
          <${H2}>${t('Exam corner: Question 1', 'ركن الامتحان: السؤال الأول')}</${H2}>
          <${P} small=${true}>${X('Each says "design a flowchart then write C++ program". What is your plan?', 'كلهم بيقولوا: ارسم flowchart واكتب برنامج <bdi dir="ltr">C++</bdi>. خطتك إيه؟')}</${P}>
          <${P} small=${true}>${X('<b>2023/24 A and B:</b> day name, course name.', 'امتحان <bdi dir="ltr">2023/24</bdi> نموذج A و B: اسم اليوم، واسم المادة.')}</${P}>
          <${Reveal} id="e1"><${Hand}>${t('selection: a chain of diamonds, last No = error message', 'الحل selection: سلسلة diamonds، وآخر No رسالة غلط')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2022/23 B:</b> read the salary of 3 months; average &gt;10000 Rich, 2000-10000 Moderate, &lt;2000 Poor.', 'امتحان <bdi dir="ltr">2022/23</bdi> نموذج B: مرتب 3 شهور، والمتوسط بيحدد الحالة:<span class="ltr">&gt;10000 Rich, 2000-10000 Moderate, &lt;2000 Poor</span>')}</${P}>
          <${Reveal} id="e2"><${Hand}>${t('sequence for the average, then two diamonds in a chain', 'الأول sequence للمتوسط، وبعده اتنين diamonds ورا بعض')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Undated, set 1:</b> input 50 numbers; the average of the positive numbers and the count of negative numbers.', 'امتحان من غير سنة، set 1: دخّل 50 رقم، واطبع متوسط الموجب وعدد السالب.')}</${P}>
          <${Reveal} id="e3"><${Hand}>${t('repetition: a sum and counters set to 0 before the loop, diamonds inside it', 'الحل repetition: مجموع وعدّادات بصفر قبل الـ loop، والـ diamonds جواها')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Undated, set 2:</b> the passenger survey, exactly.', 'امتحان من غير سنة، set 2: استبيان الركاب بنفسه.')}</${P}>`, 10),

        page(html`
          <${H2}>${t('Lab 1 assignment', 'واجب Lab 1')}</${H2}>
          <${Box} kind="exam" title="Lab 1">${S('Design a flowchart, pseudocode and C++ code to calculate the area of a square and a rectangle. Square = Length*Length, Rectangle = Length*Width.', 'ارسم flowchart واكتب pseudocode وكود <bdi dir="ltr">C++</bdi> لمساحة المربع والمستطيل:<span class="ltr">Square = Length*Length</span><span class="ltr">Rectangle = Length*Width</span>')}</${Box}>
          <${Reveal} id="lab"><${Code} lines=${['Step 1: Begin', 'Step 2: DECLARE side, length,', '        width, squareArea, rectArea', 'Step 3: READ side', 'Step 4: COMPUTE squareArea', '        = side * side', 'Step 5: READ length, width', 'Step 6: COMPUTE rectArea', '        = length * width', 'Step 7: PRINT squareArea, rectArea', 'Step 8: Stop']} /><${Gap} />
            ${S('Side 4, length 5, width 3 print <b>16 and 15</b>. Flowchart: the same steps, no diamond. The Lab 2 solution uses Length as the side of the square; both are right. The C++ is in Lecture 2.', 'ضلع 4 وطول 5 وعرض 3 يطلعوا <b>16 و 15</b>. والـ flowchart نفس الخطوات من غير diamond. حل Lab 2 بيستخدم الـ Length كضلع، والاتنين صح. الكود في المحاضرة 2.')}</${Reveal}>`, 6),

        page(html`
          <${H2}>${t('Two more symbols', 'رمزين زيادة')}</${H2}>
          <${P} small=${true}>${X('The course also has a printed <b>lecture notes book</b>. It lists <b>seven</b> flowchart symbols. These two are not on the slides:', 'المادة ليها كمان <b>مذكرة مطبوعة</b> فيها <b>سبع</b> رموز. الاتنين دول مش في السلايدات:')}</${P}>
          <${TB} cols="1fr 1.5fr" rows=${[[t('Symbol', 'الرمز'), t('Shape and purpose', 'الشكل والمعنى')],
            ['Off-page connector', t('A small box with a pointed bottom: the logic continues on a <b>different page</b>.', 'مربع صغير آخره مدبب: الرسم بيكمل في <b>صفحة تانية</b>.')],
            ['Predefined process', t('A rectangle with double side lines: a ready process, like a function.', 'مستطيل بخطين على الجنب: عملية جاهزة زي function.')]]} />
          <${P} small=${true}>${X('In pseudocode a ready block is called with <b>PERFORM</b>:', 'وفي الـ pseudocode بننادي على الخطوات الجاهزة بـ <b>PERFORM</b>:')}</${P}>
          <${Code} lines=${['IF hours_worked > 40 THEN', '  PERFORM overtime_pay', 'ELSE', '  PERFORM regular_pay', 'ENDIF']} />
          <${Hand}>${t('one way in, one way out', 'دخول واحد وخروج واحد')}</${Hand}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${H2}>${t('Sort three numbers', 'رتّب 3 أرقام')}</${H2}>
          <${P} small=${true}>${X('A solved example of the lecture notes book. Compare neighbours, and swap with a third box, <code>temp</code>:', 'مثال محلول في المذكرة. قارن كل اتنين جنب بعض، وبدّل بخانة تالتة اسمها <code>temp</code>:')}</${P}>
          <${Code} lines=${['IF a > b THEN swap a, b', 'IF b > c THEN swap b, c', 'IF a > b THEN swap a, b', 'DISPLAY a, b, c']} />
          <${P} small=${true}>${X('Try 9, 7, 4 on paper first.', 'جرّب 9 و 7 و 4 على الورق الأول.')}</${P}>
          <${Reveal} id="sort3"><${TB} mono=${true} cols="1.6fr 1fr" rows=${[['check', 'a b c'], ['start', '9 7 4'], ['9 &gt; 7 swap', '7 9 4'], ['9 &gt; 4 swap', '7 4 9'], ['7 &gt; 4 swap', '4 7 9']]} />
            ${S('After the second check the <b>largest</b> is in place. The third check puts the first two in order.', 'بعد تاني سؤال <b>الأكبر</b> بقى في مكانه. والسؤال التالت بيرتب أول اتنين.')}</${Reveal}>
          <${Hand}>${t('swap: temp = a, a = b, b = temp', 'التبديل: خزّن الأول في temp قبل ما تمسحه')}</${Hand}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${Bullets} items=${A ? ['الكمبيوتر: input ثم processing ثم output. والـ compiler <b>system</b> software.', 'الـ machine والـ assembly <b>low level</b>. الـ assembler للـ assembly، والـ compiler أو الـ interpreter للـ high level.', 'السبع خطوات: افهم، خطط، اكتب، ترجم، اختبر، شغّل، صيانة.', 'الـ logic error <b>أصعب</b> من الـ syntax error.', 'الـ oval بداية ونهاية، والـ parallelogram إدخال وإخراج، والـ rectangle حساب، والـ diamond سؤال، والدايرة توصيل.', 'الأشكال تلاتة: sequence و selection و repetition.', 'الـ while ممكن 0 مرة، والـ do while <b>مرة على الأقل</b>.', 'العدّادات بصفر <b>قبل</b> الـ loop، والطباعة بعدها.', 'الـ pseudocode مالوش syntax ومايتعملهوش compile.', 'الـ WHILE بتكمّل طول ما الشرط true، والـ UNTIL بتقف لما يبقى true.'] : ['Computer: input, processing, output. The compiler is <b>system</b> software.', 'Machine and assembly are <b>low level</b>. Assembler for assembly; compiler or interpreter for high level.', '7 steps: understand, plan, write, translate, test, production, maintain.', 'Logic errors are <b>harder</b> to find than syntax errors.', 'Oval start/stop, parallelogram input/output, rectangle processing, diamond decision, circle connector.', '3 structures: sequence, selection, repetition.', 'While may run 0 times; do while runs <b>at least once</b>.', 'Counters are 0 <b>before</b> the loop; print after it.', 'Pseudocode has no syntax and cannot be compiled.', 'WHILE continues while true; UNTIL stops when true.']} />
`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can plan a program', 'بقيت تعرف تخطط برنامج')}</${H1}>
            <${P}>${t('Next chapter: we type it in C++.', 'الفصل الجاي: هنكتبه كود.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
