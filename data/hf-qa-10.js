// Head First chapter for Software Quality Assurance Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Lean Six Sigma: the two definitions, the Lean model (Toyota), Lean vs Six Sigma, the eight wastes in software (TIMWOODS),
// DMAIC with goal, key questions and tools per phase, DMADV, the six implementation phases, applications, the two worked
// examples, belts and tools, and how to write the essay answers. Sigma itself (the curve, ppm, DPMO) is chapter 8; this one links to it.
// Every fact comes from the lecture's notes and slides; our analogies, stories and tricks are marked as ours, ‡ = not on the slides.
// Numbers checked with node: 45 − 15 = 30 points, 30 ÷ 45 = 66.7 ≈ 67 %; 15 − 4.5 = 10.5 points, 10.5 ÷ 15 = 70 %;
// ours: (40 − 10) ÷ 40 = 75 %; 2,000 × 15 % = 300, 2,000 × 4.5 % = 90, 300 − 90 = 210.
(function () {
  const H = window.HF; H.chapters.qa = H.chapters.qa || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TX = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-qa10')) {
    const s = document.createElement('style'); s.id = 'hf-css-qa10';
    s.textContent = `
.hfb .hf-qa10-tim{ display:flex; gap:3px; }
.hfb .hf-qa10-tim > span{ flex:1 1 0; min-width:0; border:2px solid var(--hf-line); border-radius:6px; text-align:center; padding:6px 0 5px; background:var(--paper); font:800 21px/1 var(--body); color:var(--ink); }
.hfb .hf-qa10-tim > span small{ display:block; font:600 13px/1.1 var(--body); color:var(--graphite); margin-top:3px; }
.hfb .hf-qa10-tim > span.on{ background:var(--hf-k); border-color:var(--hf-k); color:var(--paper); }
.hfb .hf-qa10-tim > span.on small{ color:var(--paper); }
.hfb .hf-qa10-tim > span.dim{ opacity:.45; }
.hfb .hf-qa10-w{ display:grid; grid-template-columns:44px 1fr; gap:4px 10px; border:2px solid var(--hf-line); border-radius:8px; padding:8px 10px; background:var(--paper); align-items:start; }
.hfb .hf-qa10-w > i{ font:800 40px/1 var(--body); font-style:normal; text-align:center; color:var(--hf-k); }
.hfb .hf-qa10-w > i small{ display:block; font:700 13px/1.2 var(--body); color:var(--graphite); }
.hfb .hf-qa10-w > div{ min-width:0; display:grid; gap:4px; }
.hfb .hf-qa10-tbl{ border-collapse:collapse; width:100%; font:500 13.5px/1.25 var(--body); color:var(--ink); }
.hfb .hf-qa10-tbl th, .hfb .hf-qa10-tbl td{ border:1px solid var(--hf-line); padding:6px 7px; text-align:start; vertical-align:middle; }
.hfb .hf-qa10-tbl th{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-qa10-tbl td:first-child{ font-weight:700; }
.hfb .hf-qa10-dl{ margin:0; border:2px solid var(--hf-line); border-radius:8px; padding:9px 11px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-qa10-dl dt{ font:800 13px/1.2 var(--body); color:var(--hf-k); } .hfb .hf-qa10-dl dd{ margin:1px 0 0; font-size:14.5px; line-height:1.36; color:var(--ink); }
.hfb .hf-qa10-dl dd b{ font-weight:600; }
.hfb .hf-qa10-sum{ display:grid; grid-template-columns:1fr auto 1fr; gap:6px; align-items:center; }
.hfb .hf-qa10-sum > div{ border:2px solid var(--hf-line); border-radius:8px; padding:8px 5px; text-align:center; font:500 13.5px/1.25 var(--body); color:var(--ink); background:var(--paper); }
.hfb .hf-qa10-sum > div b{ display:block; font:800 17px/1.2 var(--body); }
.hfb .hf-qa10-sum > div.all{ grid-column:1 / -1; border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); }
.hfb .hf-qa10-sum > span{ font:800 22px/1 var(--body); color:var(--ink); }
.hfb .hf-qa10-ba{ border:2px solid var(--hf-line); border-radius:8px; padding:9px 10px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-qa10-ba .r{ display:grid; grid-template-columns:62px 1fr 52px; gap:8px; align-items:center; font:600 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-qa10-ba .b{ height:22px; background:var(--hf-grey); border-radius:4px; overflow:hidden; }
.hfb .hf-qa10-ba .b i{ display:block; height:100%; background:color-mix(in srgb, var(--hf-red) 60%, var(--paper)); }
.hfb .hf-qa10-ba .r.af .b i{ background:var(--hf-k); }
.hfb .hf-qa10-ba .r b{ font:700 14px/1 var(--mono); }
.hfb .hf-qa10-svg{ display:block; width:100%; height:auto; }
.hfb .hf-qa10-ord{ display:grid; gap:5px; }
.hfb .hf-qa10-ord button{ display:flex; align-items:center; gap:8px; text-align:start; font:500 14px/1.25 var(--body); padding:6px 8px; min-height:38px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-qa10-ord button i{ flex:none; display:inline-grid; place-items:center; width:24px; height:24px; border-radius:50%; font:800 13px/1 var(--body); font-style:normal; background:var(--hf-grey2); color:var(--ink); }
.hfb .hf-qa10-ord button.on i{ background:var(--hf-hand); color:var(--paper); }
.hfb .hf-qa10-ord button.ok{ border-color:var(--ok); } .hfb .hf-qa10-ord button.no{ border-color:var(--hf-red); }
.hfb .hf-qa10-calc{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-qa10-tabs{ display:flex; gap:4px; }
.hfb .hf-qa10-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:30px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-qa10-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-qa10-calc .hf-score{ margin:0; }
.hfb .hf-qa10-pr{ font:500 14.5px/1.36 var(--body); margin:0; color:var(--ink); min-height:4em; } .hfb .hf-qa10-pr b{ font-weight:700; }
.hfb .hf-qa10-in{ width:90px; box-sizing:border-box; height:34px; font:700 16px/1 var(--mono); text-align:center; border:1.5px solid var(--faint); border-radius:6px; background:var(--paper); color:var(--ink); }
.hfb .hf-qa10-in.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-qa10-in.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-qa10-sol{ font:600 13px/1.45 var(--mono); color:var(--ink); background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:5px 8px; margin:0; direction:ltr; text-align:left; } .hfb .hf-qa10-sol b{ color:var(--hf-k); }
.hfb .hf-qa10-chips{ display:flex; flex-wrap:wrap; gap:6px; }
.hfb .hf-qa10-chips span{ font:700 13.5px/1.2 var(--body); border:1.5px solid var(--hf-line); border-radius:999px; padding:5px 10px; background:var(--paper); color:var(--ink); }
.hfb .hf-qa10-chips span:nth-child(odd){ background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); }
.hfb .hf-qa10-paper{ border:1.5px solid var(--hf-line); border-radius:4px; padding:10px 12px; background:var(--paper); box-shadow:4px 4px 0 var(--hf-grey2); display:grid; gap:5px; }
.hfb .hf-qa10-paper p, .hfb .hf-qa10-paper li{ font-size:14px; line-height:1.36; margin:0; color:var(--ink); } .hfb .hf-qa10-paper b{ font-weight:600; }
.hfb .hf-qa10-paper .hf-qa10-tbl{ font-size:13px; } .hfb .hf-qa10-paper .hf-qa10-tbl th, .hfb .hf-qa10-paper .hf-qa10-tbl td{ padding:3px 5px; }
.hfb .hf-qa10-paper ol{ margin:0; padding-inline-start:20px; display:grid; gap:4px; }
.hfb .hf-qa10-s5 .hf-sort .ch button{ min-width:30px; } .hfb .hf-qa10-s5 .hf-sort .ch{ gap:3px; }
.hf-ar .hf-qa10-tbl, .hf-ar .hf-qa10-dl dt, .hf-ar .hf-qa10-dl dd, .hf-ar .hf-qa10-sum > div, .hf-ar .hf-qa10-ba .r, .hf-ar .hf-qa10-ord button, .hf-ar .hf-qa10-pr, .hf-ar .hf-qa10-paper p, .hf-ar .hf-qa10-paper li, .hf-ar .hf-qa10-chips span{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hf-ar .hf-qa10-dl dd, .hf-ar .hf-qa10-paper p, .hf-ar .hf-qa10-paper li, .hf-ar .hf-qa10-pr{ font-size:14px; line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  const DMAIC = ['Define', 'Measure', 'Analyze', 'Improve', 'Control'];
  const Tiles = ({ names, on }) => html`<div className="hf-qa10-tim hf-in" dir="ltr">${names.map((n, j) => html`<span key=${j} className=${on == null ? '' : on.includes(j) ? 'on' : 'dim'}>${n[0]}${names.length < 6 && html`<small>${n}</small>`}</span>`)}</div>`;
  const WASTE = ['Transportation', 'Inventory', 'Motion', 'Waiting', 'Overproduction', 'Over-processing', 'Defects', 'Skills'];

  // one waste: its letter, name, what it is in software, and the slide's examples
  const Waste = ({ n, name, children }) => html`<div className="hf-qa10-w hf-in"><i>${name.replace('Excess ', '').replace('Underutilized ', '')[0].toUpperCase()}<small>${n}</small></i><div><h4 className="hf-h3"><bdi dir="ltr">${name}</bdi></h4>${children}</div></div>`;

  // open another book: close this one first, so each book keeps its own page and answers
  function Book({ to, solid, children }) {
    const kit = H.K.useKit();
    return html`<button className=${'hf-btn' + (solid ? ' solid' : '')} onClick=${() => { kit.leave({ mode: 'hf' }); setTimeout(() => kit.go({ mode: 'hf', hf: to }), 60); }}>${children}</button>`;
  }

  // the slide's before / after numbers as two bars
  function BeforeAfter({ name, a, b, max }) {
    const ar = useAr();
    return html`<div className="hf-qa10-ba hf-in"><h4 className="hf-h3">${name}</h4>
      ${[[ar ? 'قبل' : 'Before', a, ''], [ar ? 'بعد' : 'After', b, ' af']].map(([n, v, c]) => html`<div key=${c} className=${'r' + c}><span>${n}</span><span className="b"><i style=${{ width: v / max * 100 + '%' }}></i></span><b dir="ltr">${v}%</b></div>`)}</div>`;
  }

  // Put the steps in order: tap them first to last
  function Order({ id, steps, shuffle }) {
    const ar = useAr(), N = steps.length;
    const [seq, setSeq] = H.K.useSlot(id, []);
    const [c, setC] = H.K.useSlot(id + ':c', false);
    const tap = j => { setC(false); const at = seq.indexOf(j); setSeq(at >= 0 ? seq.slice(0, at) : seq.concat(j)); };
    const right = seq.filter((j, pos) => shuffle[j] === pos).length;
    return html`<div className="hf-in">
      <div className="hf-qa10-ord">${shuffle.map((st, j) => { const pos = seq.indexOf(j); const cls = (pos >= 0 ? 'on' : '') + (c && pos >= 0 ? (st === pos ? ' ok' : ' no') : '');
        return html`<button key=${j} className=${cls} onClick=${() => tap(j)} aria-pressed=${String(pos >= 0)}><i>${pos >= 0 ? pos + 1 : '?'}</i><span>${TX(steps[st])}</span></button>`; })}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}>
        <button className="hf-btn solid" disabled=${seq.length < N} onClick=${() => setC(true)}>${ar ? 'صحّح الترتيب' : 'Check my order'}</button>
        <button className="hf-btn" onClick=${() => { setSeq(steps.map((_, n) => shuffle.indexOf(n))); setC(true); }}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button>
        ${c && html`<span className="hf-score">${ar ? html`<bdi>${right} / ${N}</bdi> صح` : right + ' / ' + N + ' right'}</span>`}
      </div></div>`;
  }

  // type a number, check it, or see the worked solution
  function Calc({ id, probs }) {
    const ar = useAr();
    const [k, setK] = H.K.useSlot(id, 0);
    const p = probs[k];
    const [val, setVal] = H.K.useSlot(id + ':v' + k, '');
    const [c, setC] = H.K.useSlot(id + ':c' + k, false);
    const clean = String(val).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫]/g, '.').replace(/[,\s٬%٪]/g, '');
    const num = clean === '' ? NaN : Number(clean);
    const ok = Math.abs(num - p.ans) <= (p.tol || 1e-6);
    return html`<div className="hf-qa10-calc hf-in">
      <div className="hf-qa10-tabs" dir="ltr" role="group" aria-label="Problems">${probs.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)} aria-label=${'Problem ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-qa10-pr">${TX(ar ? p.ar : p.en)}</p>
      <div className="hf-row">
        <input className=${'hf-qa10-in' + (c ? (ok ? ' ok' : ' no') : '')} type="text" inputMode="decimal" autoComplete="off" spellCheck="false" aria-label=${ar ? 'إجابتك' : 'Your answer'} value=${val} onChange=${e => { setVal(e.target.value); if (c) setC(false); }} />
        <span className="hf-p small">${p.unit}</span>
        <button className="hf-btn solid" onClick=${() => setC(true)} disabled=${clean === ''}>${ar ? 'صحّح' : 'Check'}</button>
        <button className="hf-btn" onClick=${() => { setVal(p.show); setC(true); }}>${ar ? 'ورّيني الحل' : 'Show me'}</button>
      </div>
      ${c && html`<p className="hf-score">${ok ? (ar ? 'صح!' : 'Right!') : (ar ? 'لأ، بص على الحل:' : 'Not quite. The working:')}</p>`}
      ${c && html`<div className="hf-qa10-sol hf-in">${p.sol.map((l, j) => html`<div key=${j}>${TX(l)}</div>`)}</div>`}
    </div>`;
  }

  // ‡ what a fishbone looks like, with our example
  const Fishbone = () => html`<div className="hf-in" dir="ltr"><svg className="hf-qa10-svg" viewBox="0 0 320 122" role="img" aria-label="Fishbone diagram: four causes pointing at one problem, late release">
    <g fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round"><path d="M14 61H232M70 22l34 39M150 22l34 39M70 100l34-39M150 100l34-39" /></g>
    <path d="M232 36h52q30 10 30 25t-30 25h-52z" style=${{ fill: 'color-mix(in srgb, var(--hf-k) 16%, var(--paper))', stroke: 'var(--hf-k)' }} strokeWidth="2.2" />
    <g fontFamily="var(--body)" fontSize="13.5" fontWeight="700" textAnchor="middle" style=${{ fill: 'var(--ink)' }}><text x="270" y="58">Late</text><text x="270" y="74">release</text><text x="62" y="15">Hand-offs</text><text x="150" y="15">Slow approval</text><text x="62" y="116">Many bugs</text><text x="150" y="116">Manual build</text></g>
  </svg></div>`;

  // ‡ what an SPC chart looks like
  const Spc = () => { const P = [52, 44, 60, 49, 40, 55, 47, 58, 12, 50]; const X = j => 20 + j * 22;
    return html`<div className="hf-in" dir="ltr"><svg className="hf-qa10-svg" viewBox="0 0 320 96" role="img" aria-label="Control chart: points between an upper and a lower limit, one point outside">
      <g strokeWidth="1.8" strokeDasharray="5 4" style=${{ stroke: 'var(--hf-red)' }}><path d="M10 24H226M10 78H226" /></g><path d="M10 51H226" style=${{ stroke: 'var(--graphite)' }} strokeWidth="1.4" />
      <path d=${P.map((y, j) => (j ? 'L' : 'M') + X(j) + ' ' + y).join('')} fill="none" style=${{ stroke: 'var(--ink)' }} strokeWidth="2" />
      ${P.map((y, j) => html`<circle key=${j} cx=${X(j)} cy=${y} r=${y < 24 ? 6 : 3.5} style=${{ fill: y < 24 ? 'var(--hf-red)' : 'var(--ink)' }} />`)}
      <g fontFamily="var(--body)" fontSize="13.5" fontWeight="600" style=${{ fill: 'var(--ink)' }}><text x="232" y="17">← check this!</text><text x="232" y="34">upper limit</text><text x="232" y="56">average</text><text x="232" y="83">lower limit</text></g>
    </svg></div>`; };

  H.chapters.qa[10] = {
    title: 'Lean Six Sigma', kicker: 'Chapter 10', run: 'lean six sigma',
    ar: { title: 'الـ Lean Six Sigma', kicker: 'الفصل 10', run: 'الـ lean six sigma' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, T } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en;
      const X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10) || { quiz: [], extra: [] };
      const arL = (window.AR && window.AR.qa && window.AR.qa.lectures && window.AR.qa.lectures[10]) || {};
      const arQuiz = arL.quiz || [], arExtra = arL.extra || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' own questions (quiz items with src), with the site's Arabic why for each choice
      const q = re => { const i = lec.quiz.findIndex(x => x.src && re.test(strip(x.q))); return i < 0 ? {} : { q: lec.quiz[i], why: arQuiz[i] }; };
      const mq = (id, re) => { const r = q(re); return html`<${MCQ} id=${id} q=${r.q} why=${r.why} />`; };
      // the site's practice questions (no src)
      const pq = (id, re) => { const i = (lec.extra || []).findIndex(x => re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${i < 0 ? null : lec.extra[i]} why=${arExtra[i]} />`; };
      const page = (el, o) => Object.assign({ el }, o || {});
      const exam = t('Exam corner', 'ركن الامتحان');
      const table = (head, rows) => html`<table className="hf-qa10-tbl hf-in"><thead><tr>${head.map((x, j) => html`<th key=${j}>${T(x)}</th>`)}</tr></thead><tbody>${rows.map((r, i) => html`<tr key=${i}>${r.map((x, j) => html`<td key=${j}>${T(x)}</td>`)}</tr>`)}</tbody></table>`;
      // one DMAIC phase: goal, key questions, tools
      const phase = (j, title, goal, qs, tools) => html`
        <${Tiles} names=${DMAIC} on=${[j]} />
        <${H2}>${title}</${H2}>
        <dl className="hf-qa10-dl hf-in"><div><dt>${t('Goal', 'الهدف (Goal)')}</dt><dd>${T(goal)}</dd></div><div><dt>${t('Key questions', 'الأسئلة (Key questions)')}</dt><dd>${T(qs)}</dd></div><div><dt>${t('Main tools', 'الأدوات (Main tools)')}</dt><dd>${T(tools)}</dd></div></dl>`;

      return [
        // 0 · how this chapter works, and where we left off (faces the opener)
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${P} small=${true}>${X('In chapter 8 you met <b>Six Sigma</b>: it hunts <b>defects</b> and <b>variation</b>. In this last chapter it gets a partner, <b>Lean</b>, which hunts <b>waste</b>. Together they are <b>Lean Six Sigma</b>.',
            'في الفصل 8 قابلت الـ <b>Six Sigma</b>: بيطارد الـ <b>defects</b> والـ <b>variation</b>. في الفصل الأخير ده بيجيله شريك، الـ <b>Lean</b>، اللي بيطارد الـ <b>waste</b> (الهدر). والاتنين مع بعض هما الـ <b>Lean Six Sigma</b>.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises.</b> You will sort, match, order and calculate right on the page.', '<b>حل التمارين.</b> هتصنّف وتوصّل وترتّب وتحسب على الصفحة نفسها.')}</span></div>
            <div className="row"><span>${K.ICON.exam}</span><span>${X('<b>Write the essays.</b> Near the end there are model answers for the written questions.', '<b>اكتب الـ essays.</b> قرب الآخر فيه إجابات نموذجية للأسئلة المقالية.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${t('marks a point that is not on the slides; it is added as background.', 'معناها نقطة مش موجودة في السلايدز، متضافة كمعلومة عامة.')}</span></div>
            <div className="row"><span className="hf-hand" style=${{ fontSize: '20px' }}>${t('ours', 'من عندنا')}</span><span>${t('marks our own analogies, stories and tricks.', 'معناها تشبيهات وقصص وحيل مننا، مش من السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${P} small=${true}>${X('Not sure what <b>σ</b> is, or where 3.4 comes from? That is chapter 8:', 'مش فاكر يعني إيه <b>σ</b>، أو الـ 3.4 جت منين؟ ده في الفصل 8:')}</${P}>
          <div className="hf-row"><${Book} to=${8}>${t('Open chapter 8: Six Sigma', 'افتح الفصل 8: الـ Six Sigma')}</${Book}></div>
        `, { sec: t('Before we start', 'قبل ما نبدأ') }),

        // 1 · opener
        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>Software Quality` : html`Chapter ten<br/>Software Quality`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Cut the Waste', 'اقطع الهدر')}</${H1}>
            <p className="hf-hand" style=${{ marginTop: '4px' }}>${t('lean six sigma', 'الـ lean six sigma')}</p></div>
          <${P}>${X('Your code can have <b>zero bugs</b> and your team can still be late: waiting for approvals, sitting in meetings, building features nobody asked for.',
            'ممكن الكود بتاعك يبقى فيه <b>صفر bugs</b> والـ team برضه متأخر: مستني موافقات، وقاعد في اجتماعات، وبيبني features محدش طلبها.')}</${P}>
          <${Talk} who="clock">${t('That is me leaking away. Nobody writes a bug report about lost time.', 'ده أنا اللي بضيع منكم. ومحدش بيكتب bug report عن وقت ضايع.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('<b>Lean</b> does. It lists eight kinds of waste.', 'الـ <b>Lean</b> بيكتب. عنده لستة بتمن أنواع waste.')}</${Talk}>
          <${P} small=${true}>${X('In this chapter: Lean and Six Sigma side by side, the 8 wastes (<b>TIMWOODS</b>) in software, <b>DMAIC</b> with the goal, questions and tools of each stage, and two companies before and after.',
            'في الفصل ده: الـ Lean والـ Six Sigma جنب بعض، والـ 8 wastes (الـ <b>TIMWOODS</b>) في الـ software، والـ <b>DMAIC</b> بهدف وأسئلة وأدوات كل stage، وشركتين قبل وبعد.')}</${P}>
        `, { sec: t('Meet Lean Six Sigma', 'اتعرّف على الـ Lean Six Sigma') }),

        // 2 · Six Sigma in this lecture's words
        page(html`
          <${H2}>${t('First, our old friend: Six Sigma', 'الأول، صاحبنا القديم: الـ Six Sigma')}</${H2}>
          <${Def}>${X('<b>Six Sigma</b> is a methodology that relies heavily on <b>data and statistics</b>; its main mission is <b>reducing variation</b>. Its goal is near perfection in quality, by reducing defects to just <b>3.4 defects per million opportunities</b>. It uses a five-step framework, <b>DMAIC</b>.',
            'الـ <b>Six Sigma</b> هو methodology بتعتمد جدًا على <b>الـ data والـ statistics</b>، ومهمتها الأساسية <b>تقليل الـ variation</b>. وهدفها جودة قريبة من الكمال، بإنها تقلل الـ defects لـ <b>\u20663.4 defects per million opportunities\u2069</b> بس. وبتستخدم framework من خمس خطوات اسمه <b>DMAIC</b>.')}</${Def}>
          <${P} small=${true}>${X('It is also a <b>statistical management system</b> that focuses on:', 'وهو كمان <b>statistical management system</b> بيركز على:')}</${P}>
          <${UL} items=${A ? ['رضا العميل', 'تقليل الـ waste', 'تحسين الجودة', 'تحسين الأداء المالي والزمني للـ organization'] : ['customer satisfaction', 'reducing waste', 'improving quality', "enhancing the organization's financial and time performance"]} />
          <${P} small=${true}>${X('The aim is <b>zero defects</b>: a zero-defect product for the customer.', 'والهدف <b>zero defects</b>: product من غير defects للعميل.')}</${P}>
          <${Grow} />
          <${Hand} tilt=${true}>${t('four key words for the exam: data, variation, 3.4, DMAIC', 'أربع كلمات للامتحان: data وvariation و3.4 وDMAIC')}</${Hand}>
        `),

        // 3 · what is Lean
        page(html`
          <${H1}>${t('And now: Lean', 'ودلوقتي: الـ Lean')}</${H1}>
          <${Def}>${X('<b>Lean</b> is a methodology that focuses on <b>reducing waste</b>, aiming to <b>speed up processes and increase flexibility</b>.',
            'الـ <b>Lean</b> هو methodology بتركز على <b>تقليل الـ waste (الهدر)</b>، وهدفها <b>تسرّع الـ processes وتزوّد المرونة</b>.')}</${Def}>
          <${P}>${X('Its philosophy: maximize the <b>value the customer receives</b> by eliminating any steps or activities that <b>do not add real value</b> to the product or service.',
            'وفلسفتها: نعظّم <b>القيمة اللي بتوصل للعميل</b>، بإننا نشيل أي خطوات أو أنشطة <b>مش بتضيف قيمة حقيقية</b> للـ product أو الـ service.')}</${P}>
          <${Talk} who="cust">${t('I pay for a working app. I do not pay for your five status meetings.', 'أنا بدفع في app شغال. مش بدفع في الخمس اجتماعات بتوعكم.')}</${Talk}>
          <${Grow} />
          <${Box} kind="brain"><p className="hf-p small">${X('List what you did on your last project, step by step. Which steps would the customer pay for? Everything else is a suspect.',
            'اكتب اللي عملته في آخر project ليك خطوة خطوة. أنهي خطوات العميل مستعد يدفع فيها؟ أي حاجة غيرها مشتبه فيها.')}</p></${Box}>
        `, { sec: t('What is Lean?', 'يعني إيه Lean؟') }),

        // 4 · the Lean model
        page(html`
          <${H2}>${t('The Lean model', 'الـ Lean model')}</${H2}>
          <${P} small=${true}>${X('It focuses on <b>maximizing customer value</b> by eliminating waste and improving <b>operational efficiency</b>. Six Sigma targets process variation and defects; Lean emphasizes <b>streamlining workflows</b> and removing activities that do not add value.',
            'بيركز على <b>تعظيم القيمة للعميل</b> بالتخلص من الـ waste وتحسين الـ <b>operational efficiency</b>. الـ Six Sigma بيستهدف الـ variation والـ defects، أما الـ Lean فبيركز على <b>تبسيط الـ workflows</b> وشيل الأنشطة اللي مش بتضيف قيمة.')}</${P}>
          <dl className="hf-qa10-dl hf-in">
            <div><dt>${t('Origin', 'الأصل (Origin)')}</dt><dd>${X('The <b>Toyota Production System (TPS)</b>; the slide dates it to the <b>1980s</b>. It became widely known as a philosophy for high operational efficiency.', 'من الـ <b>Toyota Production System (TPS)</b>؛ والسلايد بتأرّخه في <b>الـ 1980s</b>. واشتهر كفلسفة لتحقيق operational efficiency عالية.')}</dd></div>
            <div><dt>${t('Primary objective', 'الهدف الأساسي (Primary objective)')}</dt><dd>${X('<b>Customer satisfaction</b>: high-quality products with <b>minimal resources, reduced costs and improved speed</b>.', 'هو <b>رضا العميل</b>: منتجات عالية الجودة <b>بأقل موارد وتكلفة أقل وسرعة أحسن</b>.')}</dd></div>
          </dl>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('Where did Lean come from? <b>Toyota</b>. Not the SEI (that is CMM) and not ISO.', 'الـ Lean جه منين؟ من <b>Toyota</b>. مش من الـ SEI (دي بتاعة الـ CMM) ولا من الـ ISO.')}</p></${Box}>
        `),

        // 5 · interview
        page(html`
          <${Interview} title=${t('Lean, on the record', 'الـ Lean على المكشوف')} sub=${t('This week: the methodology that cannot stand a useless meeting.', 'ضيف الأسبوع: الـ methodology اللي مبتطيقش اجتماع ملوش لازمة.')} lines=${A ? [
            ['المذيع', 'بلدك الأصلي فين؟'],
            ['الـ Lean', 'أنا من الـ <b>Toyota Production System</b>. والسلايد بتقول الـ 1980s.'],
            ['المذيع', 'مصنع عربيات؟ وإيه علاقتك بالـ software؟'],
            ['الـ Lean', 'الـ waste هو الـ waste. عندهم قطع متخزنة، وعندكم features نص مخلصة واقفة في branch.'],
            ['المذيع', 'وإيه اللي بتدوّر عليه؟'],
            ['الـ Lean', 'أي خطوة <b>مش بتضيف قيمة حقيقية</b> للعميل. بلاقيها وبشيلها.'],
            ['المذيع', 'وده بيكسّبنا إيه؟'],
            ['الـ Lean', 'شغل <b>أسرع</b>، ومرونة أكتر، وموارد وتكلفة أقل.'],
            ['المذيع', 'يعني همّك الفلوس؟'],
            ['الـ Lean', 'همّي الأول <b>رضا العميل</b>. الباقي بييجي وراه.']
          ] : [
            ['Head First', 'Where are you from?'],
            ['Lean', 'The <b>Toyota Production System</b>. The slide says the 1980s.'],
            ['Head First', 'A car factory? What do you have to do with software?'],
            ['Lean', 'Waste is waste. They had parts piling up; you have half-finished features stuck in a branch.'],
            ['Head First', 'What exactly do you look for?'],
            ['Lean', 'Any step that <b>does not add real value</b> for the customer. I find it and I remove it.'],
            ['Head First', 'And what do we gain?'],
            ['Lean', '<b>Faster</b> work, more flexibility, fewer resources, lower cost.'],
            ['Head First', 'So you care about money?'],
            ['Lean', 'First I care about <b>customer satisfaction</b>. The rest follows.']
          ]} />
        `),

        // 6 · the two joined
        page(html`
          <${H1}>${t('Put them together', 'حطهم مع بعض')}</${H1}>
          <div className="hf-qa10-sum hf-in">
            <div><b>Lean</b>${t('waste elimination', 'التخلص من الـ waste')}</div><span>+</span><div><b>Six Sigma</b>${t('defect reduction', 'تقليل الـ defects')}</div>
            <div className="all"><b>Lean Six Sigma</b>${t('optimal performance', 'أحسن أداء (optimal performance)')}</div>
          </div>
          <${Def}>${X('<b>Lean Six Sigma</b> integrates Lean\'s <b>waste elimination</b> with Six Sigma\'s <b>defect reduction</b> for optimal performance.',
            'الـ <b>Lean Six Sigma</b> بيدمج <b>التخلص من الـ waste</b> بتاع الـ Lean مع <b>تقليل الـ defects</b> بتاع الـ Six Sigma عشان نوصل لأحسن أداء.')}</${Def}>
          <${Hand} tilt=${true}>${t('Ours: a pizza shop. Six Sigma: every pizza comes out right. Lean: it arrives hot.', 'من عندنا: محل بيتزا. الـ Six Sigma: كل بيتزا تطلع مظبوطة. والـ Lean: توصلك سخنة.')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain"><p className="hf-p small">${t('What happens if a team uses only one of them? Picture a fast team with sloppy code, then a careful team that never ships.', 'إيه اللي يحصل لو team استخدم واحد بس منهم؟ تخيّل team سريع وكوده مبهدل، وبعدين team دقيق وعمره ما بيسلّم.')}</p></${Box}>
        `),

        // 7 · Lean vs Six Sigma
        page(html`
          <${H2}>${t('Lean vs Six Sigma', 'الـ Lean قصاد الـ Six Sigma')}</${H2}>
          <${P} small=${true}>${t('The slide compares them in five rows. This is a ready-made essay answer:', 'السلايد بتقارنهم في خمس صفوف. ودي إجابة essay جاهزة:')}</${P}>
          ${table(['', 'Lean', 'Six Sigma'], [['Goal', 'Eliminate waste', 'Reduce variation and defects'], ['Focus', 'Speed and flow', 'Quality and accuracy'], ['Method', 'Workflow optimization', 'Statistical analysis'], ['Approach', 'Waste removal', 'DMAIC framework'], ['Outcome', 'Faster delivery', 'Process stability']])}
          <${P} small=${true}>${X('In one line: <b>Lean makes it faster, Six Sigma makes it more accurate</b>, and Lean Six Sigma wants both.', 'في سطر واحد: <b>الـ Lean بيخليها أسرع، والـ Six Sigma بيخليها أدق</b>، والـ Lean Six Sigma عايز الاتنين.')}</${P}>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('Don\'t swap <b>focus</b> and <b>outcome</b>. Speed and flow is Lean\'s <i>focus</i>; <b>faster delivery</b> is its <i>outcome</i>. The exam can offer you both.', 'متبدّلش الـ <b>focus</b> بالـ <b>outcome</b>. الـ speed and flow هو الـ <i>focus</i> بتاع الـ Lean، والـ <b>faster delivery</b> هو الـ <i>outcome</i>. والامتحان ممكن يحطلك الاتنين.')}</p></${Box}>
        `, { sec: t('Lean vs Six Sigma', 'الـ Lean قصاد الـ Six Sigma') }),

        // 8 · fireside chat
        page(html`
          <${Fireside} sub=${t('Tonight: who does the company need more?', 'قعدة الليلة: الشركة محتاجة مين أكتر؟')} />
          <${Chat} names=${['Lean', 'Six Sigma']} lines=${A ? [
            [0, 'أنا بشيل الـ <b>waste</b>. الشغل يمشي <b>أسرع</b>.'],
            [1, 'أسرع لفين؟ أنا بقلل الـ <b>variation</b> والـ <b>defects</b>. الشغل يطلع <b>أدق</b>.'],
            [0, 'إنت بتقعد تحسب وتحلل كتير.'],
            [1, 'اسمها <b>statistical analysis</b>. وعندي <b>DMAIC</b>، إنت عندك إيه؟'],
            [0, 'عندي <b>workflow optimization</b>: أشيل الخطوة اللي ملهاش قيمة وخلاص.'],
            [1, 'ولو الخطوات كلها مفيدة بس نتيجتها كل مرة شكل؟'],
            [0, 'ساعتها محتاجك إنت. ولو النتيجة ثابتة بس بتاخد شهر؟'],
            [1, 'ساعتها محتاجك. تيجي نشتغل سوا؟']
          ] : [
            [0, 'I remove <b>waste</b>. Work moves <b>faster</b>.'],
            [1, 'Faster to where? I reduce <b>variation</b> and <b>defects</b>. Work comes out <b>right</b>.'],
            [0, 'You spend ages measuring.'],
            [1, 'It is called <b>statistical analysis</b>. I have <b>DMAIC</b>. What do you have?'],
            [0, '<b>Workflow optimization</b>: if a step adds no value, it goes.'],
            [1, 'And if every step is useful, but the result is different each time?'],
            [0, 'Then I need you. And if the result is stable but takes a month?'],
            [1, 'Then I need you. Shall we team up?']
          ]} />
        `),

        // 9 · sort Lean / Six Sigma
        page(html`
          <${Box} kind="pencil"><p className="hf-p small">${X('Tap <b>L</b> for Lean or <b>6</b> for Six Sigma, then check.', 'دوس <b>L</b> للـ Lean أو <b>6</b> للـ Six Sigma، وبعدين صحّح.')}</p></${Box}>
          <${Sort} id="lvs" bins=${[['L', 'Lean'], ['6', 'Six Sigma']]} items=${A ? [
            ['نتخلص من الـ waste', 0],
            ['نقلل الـ variation', 1],
            ['شغله الـ statistical analysis', 1],
            ['شغله الـ workflow optimization', 0],
            ['تركيزه speed وflow', 0],
            ['تركيزه quality وaccuracy', 1],
            ['نتيجته الـ process stability', 1],
            ['أصله الـ Toyota Production System', 0]
          ] : [
            ['Eliminate waste', 0],
            ['Reduce variation', 1],
            ['Works by statistical analysis', 1],
            ['Works by workflow optimization', 0],
            ['Focus: speed and flow', 0],
            ['Focus: quality and accuracy', 1],
            ['Outcome: process stability', 1],
            ['Comes from the Toyota Production System', 0]
          ]} />
        `, { sec: t('Exercise: which one?', 'تمرين: مين فيهم؟') }),

        // 10 · TIMWOODS
        page(html`
          <${H1}>${t('The eight wastes: TIMWOODS', 'الـ 8 wastes: الـ TIMWOODS')}</${H1}>
          <${P}>${X('The wastes of Lean <b>reduce efficiency and increase operational costs</b>. Their first letters spell a name:', 'الـ wastes بتوع الـ Lean <b>بتقلل الـ efficiency وتزوّد الـ operational costs</b>. وأول حروفهم بتعمل اسم:')}</${P}>
          <${Tiles} names=${WASTE} />
          <div className="hf-qa10-chips hf-in" dir="ltr">${['Transportation', 'Excess inventory', 'Excess motion', 'Waiting', 'Overproduction', 'Over-processing', 'Defects', 'Underutilized skills'].map(x => html`<span key=${x}>${x}</span>`)}</div>
          <${Talk} who="dev">${t('"Tim Woods"? Sounds like a guy from accounting.', 'مين Tim Woods ده؟ شكله موظف في الحسابات.')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${t('He works on every project. He just never helps.', 'ده شغال معاكم في كل project، بس عمره ما بيساعد.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('two O’s: first the extra FEATURES, then the extra WORK', 'فيه حرفين O: الأول features زيادة، والتاني شغل زيادة')}</${Hand}>
        `, { sec: t('The 8 wastes (TIMWOODS)', 'الـ 8 wastes (TIMWOODS)') }),

        // 11 · T and I
        page(html`
          <${Tiles} names=${WASTE} on=${[0, 1]} />
          <${Waste} n="1" name="Transportation">
            <${P} small=${true}>${X('Moving a task or code between many people, again and again:', 'نقل الـ task أو الكود بين ناس كتير، مرة ورا مرة:')}</${P}>
            <p className="hf-p small" dir="ltr">analyst → designer → programmer → tester → project manager</p>
            <${P} small=${true}>${X('Each <b>hand-off</b> raises the chance of <b>misunderstanding</b> and <b>losing context</b>.', 'وكل <b>hand-off</b> بيزوّد احتمال <b>سوء الفهم</b> و<b>ضياع الـ context</b>.')}</${P}>
          </${Waste}>
          <${Waste} n="2" name="Excess inventory">
            <${P} small=${true}>${X('A huge amount of code and <b>partially developed features</b> stuck in a development <b>branch</b>, without being merged, tested or released to users.', 'كود كتير و<b>features نص مخلصة</b> واقفة في development <b>branch</b>، من غير merge ولا test ولا release للمستخدمين.')}</${P}>
          </${Waste}>
          <${Grow} />
          <${Talk} who="proc">${t('I was 80% done in March. I am still 80% done.', 'كنت مخلّص 80% في مارس. ولسه مخلّص 80%.')}</${Talk}>
          <${Hand} tilt=${true}>${t('Ours: that is a feature on the shelf, like boxes in a store.', 'من عندنا: دي feature متخزنة على الرف زي الكراتين في المخزن.')}</${Hand}>
        `),

        // 12 · M and W
        page(html`
          <${Tiles} names=${WASTE} on=${[2, 3]} />
          <${Waste} n="3" name="Excess motion">
            <${P} small=${true}>${X('The programmer constantly <b>switching between tasks</b> (multitasking), or <b>too many unnecessary meetings</b> that break the team\'s focus and waste mental energy.', 'الـ programmer <b>بيتنقل طول الوقت بين كذا task</b> (multitasking)، أو <b>اجتماعات كتير ملهاش لازمة</b> بتكسر تركيز الـ team وتضيّع الطاقة الذهنية.')}</${P}>
          </${Waste}>
          <${Waste} n="4" name="Waiting">
            <${UL} items=${A ? ['نستنى <b>رد العميل</b> عشان يوضّح الـ requirements', 'نستنى <b>موافقة الإدارة</b> على الـ designs النهائية', 'نستنى <b>build وdeployment</b> طويل بسبب <b>قلة الـ automation</b>'] : ["waiting for the <b>client's reply</b> to clarify requirements", 'waiting for <b>management approval</b> to finalize designs', 'long waits for the <b>build and deployment</b>, due to a <b>lack of automation</b>']} />
          </${Waste}>
          <${Grow} />
          <${Talk} who="dev">${t('I fixed a bug, answered three chats, joined a call… what was I coding?', 'صلّحت bug ودخلت call… أنا كنت بكتب إيه أصلًا؟')}</${Talk}>
          <${Hand} red=${true}>${t('motion = busy switching. waiting = not working at all.', 'الـ motion مشغول بالتنقل، والـ waiting واقف')}</${Hand}>
        `),

        // 13 · the two O's
        page(html`
          <${Tiles} names=${WASTE} on=${[4, 5]} />
          <${Waste} n="5" name="Overproduction">
            <${P} small=${true}>${X('The slide adds "<b>extra features</b>": building complex features the client <b>did not ask for</b> and no one will use. That time and effort could have gone into the <b>core features</b>.', 'السلايد بتسميه كمان "<b>extra features</b>": نبني features معقدة العميل <b>ما طلبهاش</b> ومحدش هيستخدمها. والوقت والمجهود ده كان ينفع يروح للـ <b>core features</b>.')}</${P}>
          </${Waste}>
          <${Waste} n="6" name="Over-processing">
            <${P} small=${true}>${X('<b>Overly complex code</b> for a simple problem, or <b>long, detailed documentation</b> no one will read, instead of clean and understandable code.', '<b>كود معقد زيادة</b> لمشكلة بسيطة، أو <b>documentation طويلة ومفصّلة</b> محدش هيقراها، بدل كود نضيف ومفهوم.')}</${P}>
          </${Waste}>
          <${Grow} />
          <${Talk} who="cust">${t('I asked for a login button. Why is there a 3D avatar?', 'أنا طلبت زرار login. إيه الـ 3D avatar ده؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('And the button itself has 14 classes!', 'والزرار نفسه فيه 14 class كمان!')}</${Talk}>
          <${Hand}>${t('ours: the avatar is waste 5, the 14 classes are waste 6', 'من عندنا: الـ avatar هو الـ waste رقم 5، والـ 14 class هم رقم 6')}</${Hand}>
        `),

        // 14 · D and S
        page(html`
          <${Tiles} names=${WASTE} on=${[6, 7]} />
          <${Waste} n="7" name="Defects (bugs)">
            <${P} small=${true}>${X('Bugs that appear due to a <b>lack of automated testing</b>. The team is forced to spend <b>days or weeks</b> tracking and fixing errors instead of building new features.', 'هي bugs بتظهر بسبب <b>قلة الـ automated testing</b>. فالـ team بيضطر يقعد <b>أيام أو أسابيع</b> يدوّر على الـ errors ويصلّحها بدل ما يبني features جديدة.')}</${P}>
          </${Waste}>
          <${Waste} n="8" name="Underutilized skills">
            <${P} small=${true}>${X('Forcing skilled, creative programmers into <b>routine tasks</b> like manual data entry, or <b>ignoring their technical ideas</b> for improving the system\'s architecture.', 'نشغّل programmers شاطرين ومبدعين في <b>مهام روتينية</b> زي manual data entry، أو <b>نتجاهل أفكارهم التقنية</b> لتحسين الـ architecture بتاعة الـ system.')}</${P}>
          </${Waste}>
          <${Grow} />
          <${Talk} who="bug">${t('Look, I made both lists! Six Sigma wants me gone, and so does Lean.', 'بص، أنا في اللستتين! الـ Six Sigma عايز يخلص مني، والـ Lean كمان.')}</${Talk}>
          <${Hand} tilt=${true}>${t('defects: the place where Lean and Six Sigma meet', 'الـ defects: الحتة اللي الـ Lean والـ Six Sigma بيتقابلوا فيها')}</${Hand}>
        `),

        // 15 · easy to mix up
        page(html`
          <${H2}>${t('Two pairs everyone mixes up', 'زوجين الكل بيلخبط فيهم')}</${H2}>
          ${table(A ? ['الـ waste', 'يعني إيه', 'علامته'] : ['Waste', 'It means', 'Clue'], A ? [
            ['Over-production', 'features محدش طلبها', '"العميل ما طلبش"'],
            ['Over-processing', 'شغل زيادة على حاجة <b>مطلوبة</b>', '"معقد زيادة"'],
            ['Transportation', 'الـ <b>شغل</b> بيتنقل بين الناس', '"hand-off"'],
            ['Motion', 'الـ <b>شخص</b> بيتنقل بين الـ tasks', '"multitasking"']
          ] : [
            ['Over-production', 'features nobody asked for', '"did not ask for"'],
            ['Over-processing', 'too much work on something <b>needed</b>', '"overly complex"'],
            ['Transportation', 'the <b>work</b> moves between people', '"hand-off"'],
            ['Motion', 'the <b>person</b> moves between tasks', '"multitasking"']
          ])}
          <${Box} kind="watch"><p className="hf-p small">${X('<b>Variation is not a Lean waste.</b> It is what Six Sigma reduces. The midterm 2026/27 offered "variation is one of the 8 wastes" as a wrong option. Go through the letters: there is no V in TIMWOODS.',
            '<b>الـ variation مش waste من بتوع الـ Lean.</b> ده اللي الـ Six Sigma بيقلله. وميدترم <bdi dir="ltr">2026/27</bdi> حط اختيار إن الـ variation واحد من الـ 8 wastes، وده غلط. راجع الحروف: مفيش V في TIMWOODS.')}</p></${Box}>
          <${Grow} />
          <${Hand}>${t('ask: is the thing wanted? yes → over-processing. no → overproduction.', 'اسأل: الحاجة دي مطلوبة؟ لو آه يبقى over-processing، ولو لأ يبقى overproduction')}</${Hand}>
        `),

        // 16 · match the wastes
        page(html`
          <${H2}>${t('Who wasted what?', 'مين ضيّع إيه؟')}</${H2}>
          <${P} small=${true}>${t('Tap a waste, then its software example.', 'دوس على الـ waste، وبعدين على مثاله.')}</${P}>
          <${Match} id="tim" left=${['Transportation', 'Inventory', 'Motion', 'Waiting', 'Over-production', 'Over-processing', 'Defects', 'Skills']}
            right=${A ? ['الـ deployment بطيء', 'كود معقد لمشكلة بسيطة', 'من الـ analyst للـ designer للـ programmer', 'الـ experts بيعملوا data entry', 'أيام بتضيع في تصليح bugs', 'اجتماعات كتير ملهاش لازمة', 'feature محدش هيستخدمها', 'features نص مخلصة في branch']
              : ['A slow deployment', 'Overly complex code', 'Analyst to designer to programmer', 'Experts doing data entry', 'Days lost fixing bugs', 'Unnecessary meetings', 'A feature no one will use', 'Unfinished code in a branch']}
            answer=${[2, 7, 5, 0, 6, 1, 4, 3]} />
        `, { sec: t('Exercises: the wastes', 'تمارين: الـ wastes') }),

        // 17 · the wastes game
        page(html`
          <${Fig} name="qa-lean-wastes" />
        `),

        // 18 · sort the look-alikes
        page(html`
          <${Box} kind="pencil" title=${t('The look-alikes', 'اللي شبه بعض')}><p className="hf-p small">${X('New cases (ours). <b>T</b> transportation, <b>M</b> motion, <b>5</b> overproduction, <b>6</b> over-processing.', 'حالات جديدة من عندنا. الـ <b>T</b> للـ transportation، والـ <b>M</b> للـ motion، والـ <b>5</b> للـ overproduction، والـ <b>6</b> للـ over-processing.')}</p></${Box}>
          <div className="hf-qa10-s5"><${Sort} id="look" bins=${[['T', 'Transportation'], ['M', 'Motion'], ['5', 'Overproduction'], ['6', 'Over-processing']]} items=${A ? [
            ['الـ ticket عدّت على خمس أشخاص قبل ما تتقفل', 0],
            ['نفس الـ developer شغال على أربع tasks في يوم واحد', 1],
            ['ضفنا لعبة لـ app البنك ومحدش طلبها', 2],
            ['كتبنا 200 صفحة شرح لشاشة login مطلوبة', 3],
            ['قسّمنا دالة جمع رقمين على 6 classes', 3],
            ['كل ما الـ task تتسلّم لحد جديد بيسأل من الأول', 0]
          ] : [
            ['A ticket passes through five people before it is closed', 0],
            ['One developer works on four tasks in one day', 1],
            ['A game is added to a bank app; nobody asked', 2],
            ['200 pages of documents for one required login screen', 3],
            ['Adding two numbers is split over 6 classes', 3],
            ['Each new owner of the task asks everything again', 0]
          ]} /></div>
        `),

        // 19 · dumb questions
        page(html`
          <${Dumb} qa=${A ? [
            ['هما seven wastes ولا eight؟', 'سلايدز الـ wastes بتعدّ <b>eight</b>. بس قايمة الأدوات مكتوب فيها "Seven Wastes". ‡ القايمة الكلاسيكية سبعة، والتامن (underutilized skills) اتضاف بعدين. في الامتحان اكتب الـ eight بتوع الـ TIMWOODS.'],
            ['الـ defects مش شغلة الـ Six Sigma؟', 'الاتنين. الـ Six Sigma بيقلل الـ defects، والـ Lean بيعتبرها waste: أيام تصليح بدل بناء.'],
            ['هي كل documentation تبقى waste؟', 'لأ. السلايد بتقول <b>الطويلة والمفصّلة زيادة اللي محدش هيقراها</b>.'],
            ['الـ backlog الكبير يبقى inventory؟', 'مثال السلايد هو <b>كود وfeatures نص مخلصة</b> واقفة في branch. استخدم المثال ده.']
          ] : [
            ['Seven wastes or eight?', 'The waste slides list <b>eight</b>, but the tools list says "Seven Wastes". ‡ The classic list has seven; the eighth, underutilized skills, was added later. In the exam, write all eight of TIMWOODS.'],
            ["Aren't defects Six Sigma's job?", 'Both. Six Sigma reduces defects; Lean counts them as waste: days of fixing instead of building.'],
            ['Is all documentation waste?', 'No. The slide means going overboard: <b>long and detailed</b> documents <b>no one will read</b>.'],
            ['Is a big to-do list inventory?', 'The slide\'s example is <b>code and partially developed features</b> stuck in a branch. Use that one.']
          ]} />
        `),

        // 20 · DMAIC overview
        page(html`
          <${H1}>${t('DMAIC, with its tools', 'الـ DMAIC بأدواته')}</${H1}>
          <${Tiles} names=${DMAIC} />
          <${P} small=${true}>${X('You know the five letters from chapter 8. This lecture adds three things for each one: a <b>goal</b>, the <b>key questions</b> it asks, and its <b>main tools</b>.', 'إنت عارف الخمس حروف من الفصل 8. المحاضرة دي بتزوّد تلات حاجات لكل حرف: <b>هدف</b>، و<b>أسئلة</b> بيسألها، و<b>أدوات</b> بيستخدمها.')}</${P}>
          ${table(A ? ['الـ Stage', 'في كلمتين'] : ['Stage', 'In a few words'], A ? [['Define', 'إيه المشكلة، والعميل عايز إيه'], ['Measure', 'حجمها الحقيقي كام، بالـ data'], ['Analyze', 'ليه بتحصل: الـ root cause'], ['Improve', 'حلول تشيل الـ root causes'], ['Control', 'متخليش المشكلة ترجع']] : [['Define', 'what the problem is, what the customer wants'], ['Measure', 'its real size, with data'], ['Analyze', 'why it happens: the root cause'], ['Improve', 'solutions that remove the root causes'], ['Control', 'do not let the problem come back']])}
          <${Grow} />
          <${Talk} who="lens">${t('Follow one case with me: a team whose releases are always late. (Our story.)', 'تعالى نمشي مع حالة واحدة: team الـ releases بتاعته دايمًا متأخرة. (قصة من عندنا.)')}</${Talk}>
        `, { sec: t('DMAIC and its tools', 'الـ DMAIC وأدواته') }),

        // 21 · the DMAIC figure
        page(html`
          <${Fig} name="qa-lean-dmaic" head=${t('DMAIC, stage by stage: goal, question, tools', 'الـ DMAIC مرحلة مرحلة: الهدف والسؤال والأدوات')} />
        `),

        // 22 · Define
        page(html`
          ${phase(0, t('D – Define', 'حرف الـ D: الـ Define'),
            t('Identify the <b>problem</b> and <b>what the customer wants</b>, and <b>form a team</b> to solve it.', 'نحدد <b>المشكلة</b> و<b>العميل عايز إيه</b>، و<b>نكوّن team</b> يحلها.'),
            t('What is the problem? Who is the customer? What are their requirements? What are the <b>boundaries</b> of the process we want to improve?', 'إيه المشكلة؟ مين العميل؟ إيه متطلباته؟ وإيه <b>حدود</b> الـ process اللي عايزين نحسّنها؟'),
            t('Project requirements, and <b>Voice of the Customer (VOC)</b>.', 'الـ project requirements، والـ <b>Voice of the Customer (VOC)</b>.'))}
          <${Grow} />
          <${Talk} who="cust">${t('My voice: I want every release on the day you promised.', 'صوتي أنا: عايز كل release في اليوم اللي وعدتوني بيه.')}</${Talk}>
          <${Hand} tilt=${true}>${t('our story: the problem is "releases are late", the customer said so', 'قصتنا: المشكلة "الـ releases متأخرة"، والعميل هو اللي قال')}</${Hand}>
        `),

        // 23 · Measure
        page(html`
          ${phase(1, t('M – Measure', 'حرف الـ M: الـ Measure'),
            t('Collect <b>data on the current state</b> of the process to understand the <b>real size</b> of the problem, and measure its <b>impact</b> on the process.', 'نجمع <b>data عن الوضع الحالي</b> للـ process عشان نفهم <b>الحجم الحقيقي</b> للمشكلة، ونقيس <b>تأثيرها</b> على الـ process.'),
            t('How do we currently operate? What is the current error or waste rate? Are the data we collect accurate?', 'بنشتغل إزاي دلوقتي؟ نسبة الـ errors أو الـ waste الحالية كام؟ والـ data اللي بنجمعها دقيقة؟'),
            t('<b>Flowcharts</b>, data collection sheets, and calculating the current <b>sigma level</b>.', 'الـ <b>flowcharts</b>، والـ data collection sheets، وحساب الـ <b>sigma level</b> الحالي.'))}
          <${Grow} />
          <${Hand} tilt=${true}>${t('our story: 7 of the last 10 releases were late', 'قصتنا: 7 من آخر 10 releases اتأخروا')}</${Hand}>
          <${Box} kind="watch"><p className="hf-p small">${X('<b>Flowcharts</b> belong to <b>Measure</b>: they show how we operate <i>now</i>. The drawing that hunts for causes is the <b>fishbone</b>, in Analyze.', 'الـ <b>flowcharts</b> بتاعة الـ <b>Measure</b>: بتوري بنشتغل إزاي <i>دلوقتي</i>. أما الرسمة اللي بتدوّر على الأسباب فهي الـ <b>fishbone</b>، في الـ Analyze.')}</p></${Box}>
        `),

        // 24 · Analyze
        page(html`
          ${phase(2, t('A – Analyze', 'حرف الـ A: الـ Analyze'),
            t('Study the data to find the <b>root cause</b>, not just surface-level symptoms.', 'ندرس الـ data عشان نلاقي الـ <b>root cause</b>، مش الأعراض السطحية بس.'),
            t('Why is the problem happening? When and where does it occur? What factors cause waste or defects?', 'المشكلة بتحصل ليه؟ إمتى وفين؟ وإيه العوامل اللي بتسبب waste أو defects؟'),
            t('<b>Fishbone diagram (Ishikawa)</b> and <b>5 Whys</b>.', 'الـ <b>fishbone diagram (Ishikawa)</b> والـ <b>\u20665 Whys\u2069</b>.'))}
          <${Grow} />
          <${P} small=${true}>${X('‡ What a fishbone looks like: the problem is the head, the possible causes are the bones. (Our story.)', '‡ شكل الـ fishbone: المشكلة هي راس السمكة، والأسباب المحتملة هي العضم. (قصتنا.)')}</${P}>
          <${Fishbone} />
        `),

        // 25 · five whys
        page(html`
          <${H2}>${t('Ask "why?" five times', 'اسأل "ليه؟" خمس مرات')}</${H2}>
          <${P} small=${true}>${t('The 5 Whys on our late team (our example). Each answer becomes the next question.', 'مثال من عندنا على الـ team المتأخر:')}</${P}>
          <${UL} items=${A ? [
            '<b>ليه الـ release متأخرة؟</b> عشان بنلاقي bugs كتير في الآخر.',
            '<b>ليه في الآخر؟</b> عشان الـ testing كله بيتعمل يدوي قبل التسليم.',
            '<b>ليه يدوي؟</b> عشان مفيش automated tests.',
            '<b>ليه مفيش؟</b> عشان محدش عنده وقت يكتبها.',
            '<b>ليه مفيش وقت؟</b> عشان الـ team بيبني features العميل ما طلبهاش.'
          ] : [
            '<b>Why is the release late?</b> We find many bugs at the end.',
            '<b>Why at the end?</b> All testing is manual, just before delivery.',
            '<b>Why manual?</b> There are no automated tests.',
            '<b>Why not?</b> Nobody has time to write them.',
            '<b>Why no time?</b> The team builds features the client never asked for.'
          ]} />
          <${Box} kind="brain"><p className="hf-p small">${t('Two of the eight wastes are hiding in these five answers. Which?', 'فيه اتنين من الـ 8 wastes مستخبيين في الخمس إجابات دول. مين هما؟')}</p></${Box}>
          <${Reveal} id="whys"><${Hand} red=${true}>${t('Defects (no automated testing) and, at the root, overproduction', 'الـ defects، وفي الجذر الـ overproduction')}</${Hand}></${Reveal}>
          <${Grow} />
          <${Talk} who="lens">${t('Stop at the first "why" and you only treat the symptom: late releases.', 'لو وقفت عند أول "ليه" هتعالج العرض بس: الـ releases المتأخرة.')}</${Talk}>
        `),

        // 26 · Improve
        page(html`
          ${phase(3, t('I – Improve', 'حرف الـ I: الـ Improve'),
            t('<b>Create and implement solutions</b> that eliminate the root causes found in Analyze.', '<b>نعمل وننفذ حلول</b> تشيل الـ root causes اللي لقيناها في الـ Analyze.'),
            t('How can we solve the problem? What is the <b>best and most cost-effective</b> solution? How do we test it?', 'نحل المشكلة إزاي؟ إيه <b>أحسن حل وأوفر</b> في التكلفة؟ ونجرّبه إزاي؟'),
            t('<b>Brainstorming</b> sessions, <b>5S</b>, or applying the <b>Agile model</b>.', 'جلسات <b>brainstorming</b>، والـ <b>5S</b>، أو تطبيق الـ <b>Agile model</b>.'))}
          <${Grow} />
          <${Hand} tilt=${true}>${t('our story: build only what was asked, and use the free time for automated tests', 'قصتنا: نبني المطلوب بس، ونستخدم الوقت اللي فضي في automated tests')}</${Hand}>
          <${Box} kind="watch"><p className="hf-p small">${X('<b>5 Whys</b> is Analyze. <b>5S</b> is Improve. One digit, two stages.', 'الـ <b>\u20665 Whys\u2069</b> في الـ Analyze. والـ <b>5S</b> في الـ Improve. نفس الرقم، بس stage غير التانية.')}</p></${Box}>
        `),

        // 27 · Control
        page(html`
          ${phase(4, t('C – Control', 'حرف الـ C: الـ Control'),
            t('Ensure the <b>sustainability</b> of the solutions and <b>monitor</b> the process, so old problems do not come back.', 'نضمن <b>استمرار</b> الحلول و<b>نراقب</b> الـ process، عشان المشاكل القديمة مترجعش.'),
            t('How do we make sure improvements continue? Who will monitor?', 'نتأكد إزاي إن التحسين هيكمّل؟ ومين اللي هيراقب؟'),
            t('<b>Statistical Process Control (SPC) charts</b>, and a <b>control plan</b>.', 'الـ <b>Statistical Process Control (SPC) charts</b>، والـ <b>control plan</b>.'))}
          <${Grow} />
          <${P} small=${true}>${X('‡ What an SPC chart looks like: a measurement over time, between two limits. A point outside is an alarm.', '‡ شكل الـ SPC chart: قياس مع الوقت بين حدّين. ولو نقطة طلعت برّه يبقى فيه إنذار.')}</${P}>
          <${Spc} />
        `),

        // 28 · tools to stages
        page(html`
          <${H2}>${t('Which tool, which stage?', 'أنهي tool في أنهي stage؟')}</${H2}>
          <${P} small=${true}>${t('Link each tool to its stage. Tap a stage, then its tools.', 'اربط كل tool بالـ stage بتاعتها. دوس على الـ stage، وبعدين على أدواتها.')}</${P}>
          <${Match} id="tools" left=${DMAIC} right=${['Fishbone diagram, 5 Whys', 'SPC charts, control plan', 'Project requirements, VOC', 'Brainstorming, 5S, Agile model', 'Flowcharts, data sheets, current sigma level']} answer=${[2, 4, 0, 3, 1]} />
          <${Grow} />
          <${Hand} tilt=${true}>${t('Our story line: LISTEN (VOC), DRAW (flowchart), ask WHY (5 Whys), STORM (brainstorming), WATCH (SPC)', 'حيلة من عندنا: اسمع (VOC)، ارسم (flowchart)، اسأل ليه (\u20665 Whys\u2069)، فكّروا سوا (brainstorming)، راقب (SPC)')}</${Hand}>
        `, { sec: t('Exercises: DMAIC', 'تمارين: الـ DMAIC') }),

        // 29 · questions to stages
        page(html`
          <${Box} kind="pencil" title=${t('Who is asking?', 'مين اللي بيسأل؟')}><p className="hf-p small">${X('Tap the stage that asks each question, then check.', 'دوس على الـ stage بتاعة كل سؤال، وبعدين صحّح.')}</p></${Box}>
          <div className="hf-qa10-s5"><${Sort} id="ask" bins=${DMAIC.map(n => [n[0], n])} items=${A ? [
            ['مين العميل؟', 0],
            ['نسبة الـ waste الحالية كام؟', 1],
            ['المشكلة بتحصل إمتى وفين؟', 2],
            ['إيه أوفر حل في التكلفة؟', 3],
            ['مين اللي هيراقب؟', 4],
            ['إيه حدود الـ process؟', 0],
            ['هنجرّب الحل إزاي؟', 3]
          ] : [
            ['Who is the customer?', 0],
            ['What is the current waste rate?', 1],
            ['When and where does it occur?', 2],
            ['What is the most cost-effective solution?', 3],
            ['Who will monitor?', 4],
            ['What are the boundaries of the process?', 0],
            ['How do we test the solution?', 3]
          ]} /></div>
        `),

        // 30 · order the story
        page(html`
          <${Box} kind="pencil" title=${t('Put the story in order', 'رتّب القصة')}><p className="hf-p small">${t('Our late team again, with its DMAIC steps shuffled. Tap them first to last; tap one again to undo from there.', 'الـ team المتأخر تاني، وخطواته متلخبطة. دوس عليهم من الأول للآخر؛ ولو دوست على واحدة تاني بتلغي من عندها.')}</p></${Box}>
          <${Order} id="story" shuffle=${[3, 1, 4, 0, 2]} steps=${A ? [
            'نسمع شكوى العميل ونكوّن team', 'نملا data sheets: كام release اتأخرت؟', 'نرسم fishbone ونسأل "ليه؟"', 'نعمل brainstorming ونطبّق أوفر حل', 'نعلّق SPC chart ونحدد مين هيراقبه'
          ] : [
            'Hear the customer\'s complaint and form a team', 'Fill in data sheets: how many releases were late?', 'Draw a fishbone and keep asking "why?"', 'Brainstorm, then apply the most cost-effective fix', 'Put up an SPC chart and decide who watches it'
          ]} />
        `),

        // 31 · DMADV
        page(html`
          <${H2}>${t('The other wheel: DMADV', 'العجلة التانية: الـ DMADV')}</${H2}>
          <${P} small=${true}>${X('The same slide shows the <b>DMADV</b> wheel. The first three steps are shared with DMAIC; the last two are <b>Design</b> and <b>Verify</b>.', 'نفس السلايد فيها عجلة الـ <b>DMADV</b>. أول تلات خطوات مشتركين مع الـ DMAIC، وآخر اتنين <b>Design</b> و<b>Verify</b>.')}</${P}>
          <${Tiles} names=${DMAIC} on=${[0, 1, 2]} />
          <${Tiles} names=${['Define', 'Measure', 'Analyze', 'Design', 'Verify']} on=${[0, 1, 2]} />
          <${P} small=${true}>${X('When do you use which one? ‡ DMADV designs <b>new</b> things, DMAIC improves <b>existing</b> ones. Chapter 8 has their whole argument.', 'ومين يتستخدم إمتى؟ ‡ الـ DMADV لتصميم حاجات <b>جديدة</b>، والـ DMAIC لتحسين حاجات <b>موجودة</b>. والخناقة كلها في الفصل 8.')}</${P}>
          <div className="hf-row"><${Book} to=${8}>${t('Open chapter 8', 'افتح الفصل 8')}</${Book}></div>
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('The <b>V</b> is <b>Verify</b>, and the second D is <b>Design</b>. Only DMAIC has Improve and Control.', 'حرف الـ <b>V</b> يعني <b>Verify</b>، والـ D التانية يعني <b>Design</b>. والـ Improve والـ Control في الـ DMAIC بس.')}</p></${Box}>
        `, { sec: 'DMADV' }),

        // 32 · implementation phases
        page(html`
          <${H2}>${t('Starting in a real company: six phases', 'نبدأ في شركة بجد: ست مراحل')}</${H2}>
          <ol className="hf-in" style=${{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: '6px' }}>${(A ? [
            'نحدد ونختار <b>المشاريع المهمة</b>',
            'نخصص <b>موظفين عندهم خبرة</b> لمهام التحسين',
            'نجهز <b>document مكتوب</b> للمشروع: أسباب اختياره وأهدافه والـ scope',
            'الـ <b>training</b> على measurement وanalysis وprocess redesign وplanning وproblem-solving',
            '<b>ننفذ</b> الـ process: نقدم حلول عملية ونطبقها',
            '<b>نسلّم الحلول</b> (submission)'
          ] : [
            'identify and select the <b>important projects</b>',
            'assign <b>experienced employees</b> to improvement tasks',
            'prepare a <b>written document</b> for the project: its reasons, objectives and scope',
            '<b>training</b>: measurement, analysis, process redesign, planning, problem-solving',
            '<b>implement</b> the process: provide practical solutions and apply them',
            '<b>submission</b> of the solutions'
          ]).map((x, j) => html`<li key=${j} className="hf-li" style=${{ display: 'grid', gridTemplateColumns: '26px 1fr', gap: '6px', margin: 0 }}><span className="hf-score" style=${{ fontSize: '24px', lineHeight: 1 }}>${j + 1}</span><span>${T(x)}</span></li>`)}</ol>
          <${Grow} />
          <${Hand} tilt=${true}>${t('our memory line: Project, People, Paper, Practice, Perform, Present', 'حيلة من عندنا: مشروع، ناس، ورق، تدريب، تنفيذ، تسليم')}</${Hand}>
          <${Box} kind="watch"><p className="hf-p small">${X('These are <b>not</b> DMAIC. DMAIC solves <i>one</i> problem; these six phases bring Six Sigma into the organization.', 'دول <b>مش</b> الـ DMAIC. الـ DMAIC بيحل مشكلة <i>واحدة</i>، والست مراحل دول بيدخّلوا الـ Six Sigma للـ organization.')}</p></${Box}>
        `, { sec: t('Phases and applications', 'المراحل والتطبيقات') }),

        // 33 · applications
        page(html`
          <${H2}>${t('Where does it work?', 'بينفع فين؟')}</${H2}>
          <${P} small=${true}>${X('The slide: Lean Six Sigma is widely applied across <b>multiple business functions</b>:', 'السلايد: الـ Lean Six Sigma بيتطبق على نطاق واسع في <b>business functions كتير</b>:')}</${P}>
          <${UL} items=${A ? ['الـ <b>engineering</b> والـ product development', 'الـ <b>manufacturing</b> والـ plant operations', 'الـ <b>supply chain</b> والـ logistics', 'الـ <b>sales</b> والـ marketing', 'الـ <b>customer service</b> والـ support operations'] : ['<b>engineering</b> and product development', '<b>manufacturing</b> and plant operations', '<b>supply chain</b> and logistics', '<b>sales</b> and marketing', '<b>customer service</b> and support operations']} />
          <${P} small=${true}>${X('What do they share? They are business processes that <b>repeat</b> and <b>can be measured</b>.', 'إيه اللي بيجمعهم؟ كلهم business processes <b>بتتكرر</b> و<b>بتتقاس</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="brain"><p className="hf-p small">${X('Before you turn the page, find one thing in a company that does <b>not</b> repeat and has no defects or waste to count. (The midterm 2026/27 asked for exactly that.)', 'قبل ما تقلب، لاقي حاجة في شركة <b>مش</b> بتتكرر ومفيهاش defects ولا waste يتعدّوا. (ميدترم <bdi dir="ltr">2026/27</bdi> سأل عن كده بالظبط.)')}</p></${Box}>
        `),

        // 34 · midterm question on applications
        page(html`
          <${Box} kind="exam" title=${t('From the midterm 2026/27', 'من ميدترم 2026/27')}><p className="hf-p small">${t("A real question. Tap an answer to see why it's right or wrong.", 'سؤال حقيقي. دوس على إجابة عشان تعرف ليه صح أو غلط.')}</p></${Box}>
          ${mq('m-app', /Lean Six Sigma process not applicable/i)}
          <${Grow} />
          <${Hand} red=${true}>${t('test it with two questions: does it repeat? can I measure it?', 'اختبرها بسؤالين: بتتكرر؟ وبتتقاس؟')}</${Hand}>
        `, { sec: t('Midterm question 1', 'سؤال الميدترم 1') }),

        // 35 · example 1
        page(html`
          <${H2}>${t('Example 1: the leaking production line', 'مثال 1: خط الإنتاج اللي بيسرّب')}</${H2}>
          <${P} small=${true}>${X('A mid-sized manufacturing company had a <b>steady input of raw materials</b>, but the <b>output did not match the expected levels</b>. It suspected inefficiencies causing waste, lost productivity and higher costs.', 'شركة تصنيع متوسطة عندها <b>raw materials داخلة بانتظام</b>، بس <b>الـ output مش زي المتوقع</b>. شكّت إن فيه inefficiencies بتعمل waste وإنتاجية ضايعة وتكلفة أعلى.')}</${P}>
          <${BeforeAfter} name=${t('Waste', 'الـ Waste')} a=${45} b=${15} max=${50} />
          ${table(A ? ['الـ Metric', 'قبل', 'بعد'] : ['Metric', 'Before', 'After'], [['\u2066Waste (%)\u2069', '45%', '15%'], ['Productivity', 'Low', 'High'], ['Cost savings', 'Minimal', 'Significant']])}
          <${Grow} />
          <${P} small=${true}>${X('‡ How much better is that? Waste fell by 30 points:', '‡ ده تحسن قد إيه؟ الـ waste نزل 30 نقطة:')}</${P}>
          <${Code} lines=${['(45 − 15) ÷ 45 = 30 ÷ 45 ≈ 67% less']} />
        `, { sec: t('Two worked examples', 'مثالين عمليين') }),

        // 36 · example 2
        page(html`
          <${H2}>${t('Example 2: too many bad items', 'مثال 2: منتجات معيبة كتير')}</${H2}>
          <${P} small=${true}>${X('A mid-sized manufacturing company had about <b>15% defective items</b>. That raised the cost of <b>waste and rework</b> and hurt its <b>reputation</b> with customers.', 'شركة تصنيع متوسطة عندها حوالي <b>15% منتجات معيبة</b>. وده زوّد تكلفة الـ <b>waste والـ rework</b>، وأثّر على <b>سمعتها</b> عند العملاء.')}</${P}>
          <${BeforeAfter} name=${t('Defect rate', 'الـ Defect rate')} a=${15} b=${4.5} max=${50} />
          ${table(A ? ['الـ Metric', 'قبل', 'بعد'] : ['Metric', 'Before', 'After'], [['Defect rate', '15%', '4.5%'], ['Cost of waste and rework', 'High', 'Reduced'], ['Customer satisfaction', 'Low', 'Improved']])}
          <${Code} lines=${[['(15 − 4.5) ÷ 15 = 70% less', '‡']]} />
          <${Grow} />
          <${Box} kind="watch"><p className="hf-p small">${X('<b>15%</b> appears twice: the waste <i>after</i> example 1, and the defect rate <i>before</i> example 2.', 'الـ <b>15%</b> موجودة مرتين: الـ waste <i>بعد</i> المثال 1، والـ defect rate <i>قبل</i> المثال 2.')}</p></${Box}>
        `),

        // 37 · calculator
        page(html`
          <${Box} kind="pencil" title=${t('How much did we save?', 'وفّرنا قد إيه؟')}><p className="hf-p small">${X('Relative drop = (before − after) ÷ before. Cases 3 and 4 are ours.', 'النسبة اللي نزلت بتتحسب كده (وحالة 3 و4 من عندنا):<span class="ltr">(before − after) ÷ before</span>')}</p></${Box}>
          <${Calc} id="drop" probs=${[
            { en: '<b>Example 1</b>: waste goes from 45% to 15%. By what percentage did it fall? (nearest whole number)', ar: 'في <b>المثال 1</b>: الـ waste راح من 45% لـ 15%. نزل بنسبة كام في المية؟ (لأقرب رقم صحيح)', ans: 67, tol: 0.5, show: '67', unit: '%', sol: ['45 − 15 = 30 points', '30 ÷ 45 = 0.667 ≈ <b>67%</b>'] },
            { en: '<b>Example 2</b>: the defect rate goes from 15% to 4.5%. By what percentage did it fall?', ar: 'في <b>المثال 2</b>: الـ defect rate راح من 15% لـ 4.5%. نزل بنسبة كام في المية؟', ans: 70, show: '70', unit: '%', sol: ['15 − 4.5 = 10.5 points', '10.5 ÷ 15 = 0.7 = <b>70%</b>'] },
            { en: 'A team loses <b>40%</b> of its week to wastes. After Lean it loses <b>10%</b>. By what percentage did the waste fall?', ar: 'فيه team بيضيع منه <b>40%</b> من الأسبوع في الـ wastes. وبعد الـ Lean بقى <b>10%</b>. الـ waste نزل بنسبة كام في المية؟', ans: 75, show: '75', unit: '%', sol: ['40 − 10 = 30 points', '30 ÷ 40 = 0.75 = <b>75%</b>'] },
            { en: 'The company of example 2 makes <b>2,000</b> items. How many <b>fewer</b> bad items are there after the project?', ar: 'الشركة بتاعة المثال 2 بتعمل <b>2,000</b> قطعة. عدد القطع المعيبة <b>قلّ</b> كام بعد المشروع؟', ans: 210, show: '210', unit: t('items', 'قطعة'), sol: ['2,000 × 15% = 300', '2,000 × 4.5% = 90', '300 − 90 = <b>210</b>'] }
          ]} />
        `),

        // 38 · belts and tools
        page(html`
          <${H2}>${t('The belts and the toolbox', 'الـ belts وشنطة العِدّة')}</${H2}>
          ${table(A ? ['الـ Belt', 'بيتطبق على'] : ['Belt', 'Applied to'], A ? [['Yellow', 'كل الموظفين'], ['Green', 'الـ executive employees'], ['Black', 'الـ middle والـ senior management'], ['Master Black', 'الـ senior management']] : [['Yellow', 'all employees'], ['Green', 'executive employees'], ['Black', 'middle and senior management'], ['Master Black', 'senior management']])}
          <${P} small=${true}>${X('<b>White</b> is the first step of the certification figure. All as in chapter 8.', 'والـ <b>White</b> أول درجة في رسمة الـ certification. كله زي الفصل 8.')}</${P}>
          <${P} small=${true}>${X('<b>Tools and techniques</b>, by name:', 'الـ <b>tools and techniques</b>، بالاسم:')}</${P}>
          <div className="hf-qa10-chips hf-in" dir="ltr">${['5S', 'Seven wastes', 'Value stream mapping', 'Visual workspace', 'Voice of Customer (VOC)', 'Kaizen', 'Kanban', 'Regression analysis'].map(x => html`<span key=${x}>${x}</span>`)}</div>
          <${Grow} />
          <div className="hf-row"><${Book} to=${8}>${t('Climb the belts in chapter 8', 'اطلع سلم الـ belts في الفصل 8')}</${Book}></div>
        `, { sec: t('Belts and tools', 'الـ Belts والـ Tools') }),

        // 39 · how to write the essay
        page(html`
          <${H1}>${t('Now write it: the essay', 'دلوقتي اكتب: الـ essay')}</${H1}>
          <${P} small=${true}>${X('This lecture suits written questions: a <b>comparison</b>, a <b>list of eight</b> and <b>five stages</b>. Pick the right shape first (our advice):', 'المحاضرة دي مناسبة جدًا للأسئلة المقالية: <b>مقارنة</b>، و<b>لستة من تمنية</b>، و<b>خمس مراحل</b>. اختار الشكل الصح الأول (نصيحة من عندنا):')}</${P}>
          ${table(A ? ['لو السؤال قال', 'اكتب'] : ['The question says', 'You write'], A ? [
            ['<bdi dir="ltr">"Compare"</bdi>', 'جدول: 5 صفوف وعمودين'], ['<bdi dir="ltr">"List the wastes"</bdi>', 'تمن سطور: الاسم ومثال'], ['<bdi dir="ltr">"Explain DMAIC"</bdi>', 'خمس سطور: الهدف وtool'], ['<bdi dir="ltr">"Discuss Six Sigma"</bdi>', 'التعريف و3.4، وبعدين DMAIC']
          ] : [
            ['"Compare"', 'a table: 5 rows, 2 columns'], ['"List the wastes"', 'eight lines: name + software example'], ['"Explain DMAIC"', 'five lines: goal + a tool'], ['"Discuss Six Sigma"', 'definition and 3.4, then DMAIC']
          ])}
          <${Box} kind="exam" title=${t('It was asked', 'اتسألت قبل كده')}><p className="hf-p small">${X('The final 2025/26: "<b>Briefly discuss 6 sigma methodology</b>" (one of two parts sharing 10 marks).', 'في <bdi dir="ltr">final 2025/26</bdi> (جزء من اتنين عليهم 10 درجات):<span class="ltr">"<b>Briefly discuss 6 sigma methodology</b>"</span>')}</p></${Box}>
          <${Grow} />
          <${Talk} who="lens">${t('Grab a real pen. Write each answer before you open ours.', 'هات قلم بجد. اكتب كل إجابة قبل ما تفتح إجابتنا.')}</${Talk}>
        `, { sec: t('Write the essay', 'اكتب الـ essay') }),

        // 40 · essay 1: discuss six sigma
        page(html`
          <${Box} kind="pencil" title=${t('Essay 1', 'الـ Essay 1')}><p className="hf-p small"><b><bdi dir="ltr">Briefly discuss 6 sigma methodology.</bdi></b> ${t('(Final 2025/26) Write it on paper, then compare.', '(فاينل 2025/26) اكتبها على ورقة وبعدين قارن.')}</p></${Box}>
          <${Reveal} id="e1" label=${t('Show the model answer', 'ورّيني الإجابة النموذجية')}><div className="hf-qa10-paper">
            <p>${X('<b>Six Sigma</b> is a methodology based on data and statistics. It reduces process <b>variation</b> to reach <b>3.4 defects per million</b> opportunities or less. Its aim is zero defects and customer satisfaction. It follows <b>DMAIC</b>:', 'الـ <b>Six Sigma</b> هو methodology مبنية على الـ data والـ statistics. بتقلل الـ <b>variation</b> لحد <b>3.4 defects في المليون</b> أو أقل، والهدف zero defects. وبتمشي بالـ <b>DMAIC</b>:')}</p>
            <ol>${(A ? ['الـ <b>Define</b>: نحدد المشكلة والعميل عايز إيه، ونكوّن team (VOC).', 'الـ <b>Measure</b>: نجمع data عن الوضع الحالي (flowcharts).', 'الـ <b>Analyze</b>: نلاقي الـ root cause (fishbone و\u20665 Whys\u2069).', 'الـ <b>Improve</b>: ننفذ حلول تشيل الـ root causes (brainstorming و5S).', 'الـ <b>Control</b>: نراقب عشان المشكلة مترجعش (SPC charts).'] : ['<b>Define</b>: identify the problem and what the customer wants; form a team (VOC).', '<b>Measure</b>: collect data on the current state (flowcharts).', '<b>Analyze</b>: find the root cause (fishbone, 5 Whys).', '<b>Improve</b>: implement solutions that remove the root causes (brainstorming, 5S).', '<b>Control</b>: monitor so the problem does not come back (SPC charts).']).map((x, j) => html`<li key=${j}>${T(x)}</li>`)}</ol>
          </div></${Reveal}>
          <${Grow} />
          <${Hand} red=${true}>${t('check yours: 3.4? variation? five stages, each with a goal AND a tool?', 'راجع: 3.4؟ variation؟ هدف وtool لكل stage؟')}</${Hand}>
        `),

        // 41 · essay 2: compare
        page(html`
          <${Box} kind="pencil" title=${t('Essay 2', 'الـ Essay 2')}><p className="hf-p small"><b><bdi dir="ltr">Compare Lean and Six Sigma. How are they combined?</bdi></b> ${t('(Practice) Five rows, Goal to Outcome. Do not skip the second half.', '(تدريب) خمس صفوف من الـ Goal لحد الـ Outcome. ومتنساش النص التاني من السؤال.')}</p></${Box}>
          <${Reveal} id="e2" label=${t('Show the model answer', 'ورّيني الإجابة النموذجية')}><div className="hf-qa10-paper">
            <p>${X('<b>Lean</b> is a methodology that reduces waste to speed up processes. <b>Six Sigma</b> uses data and statistics to reduce variation.', 'الـ <b>Lean</b> هو methodology بتقلل الـ waste عشان تسرّع الـ processes. والـ <b>Six Sigma</b> بيستخدم الـ data والـ statistics عشان يقلل الـ variation.')}</p>
            ${table(['', 'Lean', 'Six Sigma'], [['Goal', 'eliminate waste', 'reduce variation, defects'], ['Focus', 'speed and flow', 'quality and accuracy'], ['Method', 'workflow optimization', 'statistical analysis'], ['Approach', 'waste removal', 'DMAIC framework'], ['Outcome', 'faster delivery', 'process stability']])}
            <p>${X('<b>Combined</b>: Lean Six Sigma integrates waste elimination with defect reduction for <b>optimal performance</b>.', '<b>مع بعض</b>: الـ Lean Six Sigma بيدمج التخلص من الـ waste مع تقليل الـ defects عشان <b>أحسن أداء</b>.')}</p>
          </div></${Reveal}>
        `),

        // 42 · essay 3: the wastes
        page(html`
          <${Box} kind="pencil" title=${t('Essay 3', 'الـ Essay 3')}><p className="hf-p small"><b><bdi dir="ltr">List the eight wastes of Lean, with a software example of each.</bdi></b> ${t('(Practice) Start by writing T I M W O O D S down the side.', '(تدريب) ابدأ بالحروف بالطول.')}</p></${Box}>
          <${Reveal} id="e3" label=${t('Show the model answer', 'ورّيني الإجابة النموذجية')}><div className="hf-qa10-paper"><ol>${(A ? [
            'الـ <b>Transportation</b>: الـ task بتتنقل من الـ analyst للـ designer للـ tester.', 'الـ <b>Excess inventory</b>: features نص مخلصة في branch.', 'الـ <b>Excess motion</b>: multitasking واجتماعات ملهاش لازمة.', 'الـ <b>Waiting</b>: رد العميل أو موافقة أو build بطيء.', 'الـ <b>Overproduction</b>: features العميل ما طلبهاش.', 'الـ <b>Over-processing</b>: كود معقد زيادة.', 'الـ <b>Defects</b>: bugs بسبب قلة الـ automated testing.', 'الـ <b>Underutilized skills</b>: الشاطرين بيعملوا data entry.'
          ] : [
            '<b>Transportation</b>: a task handed from analyst to designer to programmer to tester.', '<b>Excess inventory</b>: half-finished features stuck in a branch.', '<b>Excess motion</b>: multitasking, unnecessary meetings.', '<b>Waiting</b>: for client replies, approvals, slow builds.', '<b>Overproduction</b>: features the client did not ask for.', '<b>Over-processing</b>: overly complex code.', '<b>Defects</b>: bugs due to a lack of automated testing.', '<b>Underutilized skills</b>: skilled programmers doing data entry.'
          ]).map((x, j) => html`<li key=${j}>${T(x)}</li>`)}</ol></div></${Reveal}>
          <${Grow} />
          <${Hand}>${t('add one opening line: wastes reduce efficiency and increase operational costs', 'ابدأ بسطر: بتقلل الـ efficiency وتزوّد التكلفة')}</${Hand}>
        `),

        // 43 · exam corner: the second midterm question
        page(html`
          <${Box} kind="exam" title=${exam}><p className="hf-p small">${t('The second Lean question of the midterm 2026/27. Read the NOT.', 'سؤال الـ Lean التاني في ميدترم 2026/27. خد بالك من كلمة NOT.')}</p></${Box}>
          ${mq('m-adv', /not an advantage of using Lean Six Sigma/i)}
          <${Grow} />
          <${Talk} who="cust">${t('Both Lean and Six Sigma are there to keep me happy. Remember that.', 'الـ Lean والـ Six Sigma الاتنين موجودين عشان أنا أبقى راضي. افتكرها.')}</${Talk}>
        `, { sec: exam }),

        // 44–45 · practice questions (the site's, not the doctors')
        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}><p className="hf-p small">${t("The site's own, not the doctors'.", 'من الموقع، مش من الدكاترة.')}</p></${Box}>
          ${pq('p-out', /Which pair describes the outcome/i)}
          ${pq('p-org', /Lean concept originated from/i)}
        `, { sec: t('Practice questions', 'أسئلة تدريب') }),
        page(html`
          ${pq('p-var', /variation is one of the eight wastes/i)}
          <${Gap} h=${6} />
          ${pq('p-rate', /second example, applying Lean Six Sigma/i)}
        `),

        // 46 · bullet points
        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>Lean</b>: بيقلل الـ waste عشان السرعة والمرونة وقيمة العميل. أصله الـ Toyota Production System.',
            'الـ <b>Six Sigma</b>: بيقلل الـ variation والـ defects بالـ statistics والـ DMAIC.',
            'الـ <b>Lean Six Sigma</b> بيجمعهم. الـ Lean أسرع، والـ Six Sigma أدق.',
            'الـ <b>8 wastes</b>:<span class="ltr">Transportation, Inventory, Motion, Waiting, Overproduction, Over-processing, Defects, Skills</span>',
            'أدوات الـ <b>DMAIC</b>:<span class="ltr">D: VOC · M: flowcharts · A: fishbone, \u20665 Whys\u2069 · I: brainstorming, 5S · C: SPC charts</span>',
            'بيتطبق على processes <b>بتتكرر وبتتقاس</b>.',
            'من الأمثلة: الـ waste من 45% لـ 15%، والـ defect rate من 15% لـ 4.5%.'
          ] : [
            '<b>Lean</b>: reduces waste for speed, flexibility and customer value. Origin: the Toyota Production System (1980s on the slide).',
            '<b>Six Sigma</b>: reduces variation and defects with statistics and DMAIC; 3.4 per million.',
            '<b>Lean Six Sigma</b> joins both: Lean is faster, Six Sigma is more accurate.',
            '<b>8 wastes</b>: Transportation, Inventory, Motion, Waiting, Overproduction, Over-processing, Defects, Skills. Variation is not one.',
            '<b>DMAIC tools</b>: D: VOC; M: flowcharts, sigma level; A: fishbone, 5 Whys; I: brainstorming, 5S; C: SPC charts, control plan.',
            'It fits processes that <b>repeat and can be measured</b>, not choosing the best employee.',
            'Examples: waste 45% → 15%; defect rate 15% → 4.5%.'
          ]} />
          <${Grow} />
          <${Hand} tilt=${true}>${t('if you remember one thing: waste for Lean, variation for Six Sigma', 'الـ waste للـ Lean، والـ variation للـ Six Sigma')}</${Hand}>
        `, { sec: t('Bullet points', 'الخلاصة') }),

        // 47 · the end
        page(html`
          <div className="hf-end">
            <${H1}>${t('That was the last lecture!', 'دي كانت آخر محاضرة!')}</${H1}>
            <${Talk} who="bug">${t('Ten chapters and you never stopped chasing me. Respect.', 'عشر فصول وإنت مبطّلتش تجري ورايا. احترامي.')}</${Talk}>
            <${P}>${t("What's next? The Final revision book: the whole course, built around the real papers.", 'الجاي إيه؟ كتاب مراجعة الفاينل: الكورس كله، مبني على الامتحانات الحقيقية.')}</${P}>
            <${Book} solid=${true} to="final">${t('Open the Final revision book', 'افتح كتاب مراجعة الفاينل')}</${Book}>
            <${P} small=${true}>${t("Or lock this one in while it's fresh:", 'أو ثبّت المحاضرة دي وهي لسه طازة:')}</${P}>
            <div className="hf-row" style=${{ justifyContent: 'center' }}>
              <${K.Go} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Quiz me on Lecture 10', 'امتحنّي في محاضرة 10')}</${K.Go}>
              <${K.Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Flip the cards', 'قلّب الكروت')}</${K.Go}>
            </div>
            <${K.Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للنوتس')}</${K.Go}>
          </div>
        `, { center: true })
      ];
    }
  };
})();
