// Head First chapter for Numerical Analysis Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Newton-Raphson: roots, the tangent idea, the formula, the Taylor derivation, the start value, when to stop, the exam essays, the iterative formula, failure; from the course book: secant and Newton for a maximum.
// Every table and every substitution line is computed on the page from f and its derivative (NEWTON below); the chapter uses nothing from the visuals' file except their names. Drills and analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num4')) {
    const s = document.createElement('style'); s.id = 'hf-css-num4';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.28em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-num4-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; }
.hfb .hf-num4-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num4-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num4-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num4-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num4-ex > p, .hf-ar .hf-num4-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num4-tb > span{ padding:4px 7px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-num4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-num4-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-num4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num4-tb.n{ direction:ltr; } .hfb .hf-num4-tb.n > span{ justify-content:center; padding:4px 2px; font:500 13px/1.3 var(--body); font-variant-numeric:tabular-nums; } .hfb .hf-num4-tb.n > span.h{ font-weight:800; } .hfb .hf-num4-tb.n > span.g{ font-weight:800; background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.hfb .hf-num4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n4; }
.hfb .hf-num4-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n4; }
.hfb .hf-num4-ol li::before{ content:counter(n4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num4-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num4-rp{ display:grid; gap:7px; direction:ltr; }
.hfb .hf-num4-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-num4-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-num4-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-num4-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-num4-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num4-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num4-rp .w{ margin:0; min-height:64px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-num4-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num4-st{ direction:ltr; display:flex; align-items:center; flex-wrap:wrap; gap:3px 5px; font:500 14.5px/1.25 var(--body); color:var(--ink); font-variant-numeric:tabular-nums; } .hfb .hf-num4-st b{ color:var(--hf-k); }
.hfb .hf-num4-fr{ display:inline-flex; flex-direction:column; text-align:center; } .hfb .hf-num4-fr > span{ padding:1px 4px; } .hfb .hf-num4-fr > span + span{ border-top:1.4px solid currentColor; }
.hfb .hf-num4-fl{ direction:ltr; display:grid; gap:5px; } .hfb .hf-num4-fl label{ display:grid; grid-template-columns:34px 1fr 74px; gap:8px; align-items:center; font:700 15px/1 var(--body); color:var(--ink); }
.hfb .hf-num4-fl input{ font:600 16px/1.2 var(--body); min-width:0; width:100%; height:34px; padding:2px 8px; border:1.6px solid var(--hf-line); border-radius:7px; background:var(--paper); color:var(--ink); } .hfb .hf-num4-fl input.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num4-fl input.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num4-fl small{ font:600 12.5px/1.2 var(--body); color:var(--graphite); }
.hfb .hf-num4-svg{ display:block; width:100%; height:auto; } .hfb .hf-num4-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; unicode-bidi:isolate; }
.hfb .hf-num4-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-num4-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.3; } .hfb .hf-num4-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-num4-svg .d{ stroke-dasharray:4 4; } .hfb .hf-num4-svg text.r{ fill:var(--hf-red); } .hfb .hf-num4-svg text.o{ fill:var(--ok); }
`;
    document.head.appendChild(s);
  }

  /* the method, computed on the page */
  const num = (v, d = 6) => { const s = v.toFixed(d), k = String(+v.toFixed(4)); return (Math.abs(v - +k) < 1e-12 ? k : +s === 0 ? s.replace('-', '') : s).replace(/^-0$/, '0').replace('-', '−'); };
  const NEWTON = (q, x0, N) => { const r = []; let x = x0; for (let n = 0; n <= N; n++) { const f = q.f(x), d = q.d(x), nx = x - f / d; r.push({ x, f, d, nx }); x = nx; } return r; };
  const SECANT = (f, a, b, N) => { const r = [a, b]; for (let k = 1; k <= N; k++) r.push(r[k] - f(r[k]) * (r[k] - r[k - 1]) / (f(r[k]) - f(r[k - 1]))); return r; };
  const E = Math.exp, Q = {
    q3: { f: x => 3 * x * x + 3 * x - 5, d: x => 6 * x + 3 }, c2: { f: x => 2 * x ** 3 + x * x - 1, d: x => 6 * x * x + 2 * x }, c3: { f: x => x ** 3 - 3 * x * x - 4, d: x => 3 * x * x - 6 * x },
    s2: { f: x => x * x - 2, d: x => 2 * x }, s3: { f: x => x * x - 3, d: x => 2 * x }, s4: { f: x => x * x - 4, d: x => 2 * x }, q8: { f: x => x * x - 8 * x + 11, d: x => 2 * x - 8 },
    sh2: { f: x => x ** 3 - 2 * x * x + x - 3, d: x => 3 * x * x - 4 * x + 1 }, e4: { f: x => x + E(x), d: x => 1 + E(x) }, e5: { f: x => E(-x) - x, d: x => -E(-x) - 1 },
    sl: { f: x => .4 - Math.cos(x), d: x => Math.sin(x) }, cy: { f: x => x ** 3 - 2 * x + 2, d: x => 3 * x * x - 2 },
    gt: { f: t => 4 * (Math.cos(t) + Math.cos(t) ** 2 - Math.sin(t) ** 2), d: t => -4 * Math.sin(t) * (1 + 4 * Math.cos(t)) } };
  const ball = x => x ** 3 - .165 * x * x + 3.993e-4;
  const sb = n => `<sub>${n}</sub>`;
  // the iteration table of the exam: n, xn, f(xn), f'(xn), xn+1; the last cell in green is the answer
  const NT = ({ q, x0, N, d = 6 }) => html`<div className="hf-num4-tb n hf-in" style=${{ gridTemplateColumns: '.32fr 1fr 1fr 1fr 1fr' }}>${['n', 'x' + sb('n'), 'f(x' + sb('n') + ')', 'f′(x' + sb('n') + ')', 'x' + sb('n+1')].map((c, j) => html`<span key=${'h' + j} className="h">${T(c)}</span>`)}${NEWTON(q, x0, N - 1).map((r, n) => [n, r.x, r.f, r.d, r.nx].map((v, j) => html`<span key=${n + '-' + j} className=${j === 0 ? 'k' : j === 4 && n === N - 1 ? 'g' : ''}>${j ? num(v, d) : v}</span>`))}</div>`;
  // one substitution written out: x(n+1) = x(n) − f/f' = value
  const ST = ({ q, x0, n = 0, d = 6 }) => { const r = NEWTON(q, x0, n)[n]; return html`<div className="hf-num4-st">${T('x' + sb(n + 1) + ' =')} <span>${num(r.x, d)} −</span> <span className="hf-num4-fr"><span>${num(r.f, d)}</span><span>${num(r.d, d)}</span></span> <span>=</span> <b>${num(r.nx, d)}</b></div>`; };
  const NG = ({ cols, rows }) => html`<div className="hf-num4-tb n hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(String(c))}</span>`))}</div>`;
  // be the calculator: type x1, x2, ... and check them to three decimals
  function Fill({ id, q, x0, N }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [chk, setChk] = H.K.useSlot(id + ':c', false), r = NEWTON(q, x0, N);
    const val = s => parseFloat(String(s || '').replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[,٫]/, '.').replace('−', '-')), good = n => Math.abs(val(v[n]) - r[n].x) < .00105, all = [...Array(N)].map((_, k) => k + 1);
    return html`<div className="hf-in"><div className="hf-num4-fl">${all.map(n => html`<label key=${n}><span>${T('x' + sb(n))}</span><input inputMode="decimal" value=${v[n] || ''} aria-label=${'x' + n} className=${chk && v[n] ? (good(n) ? 'ok' : 'no') : ''} onChange=${e => { setChk(false); setV(Object.assign({}, v, { [n]: e.target.value })); }} /><small>${chk && v[n] && !good(n) ? num(r[n].x) : chk && v[n] ? '✓' : ''}</small></label>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${!Object.keys(v).length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { const p = {}; all.forEach(n => { p[n] = r[n].x.toFixed(6); }); setV(p); setChk(true); }}>${ar ? 'ورّيني الإجابات' : 'Show the answers'}</button>${chk && html`<span className="hf-score">${all.filter(good).length} / ${N}</span>`}</div></div>`;
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num4-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => typeof x === 'string' ? html`<p key=${i}>${T(x)}</p>` : html`<div key=${i} style=${{ margin: '4px 0' }}>${x}</div>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-num4-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: each is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-num4-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${[].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // graphs sampled from the function itself; X and Y turn maths into pixels
  const pth = (f, a, b, X, Y) => Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('');
  const Pt = ({ x, y, c = 'var(--hf-k)' }) => html`<circle cx=${x} cy=${y} r="4.5" fill=${c} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-num4-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;
  const tan = (r, a, b, X, Y) => `M${X(a).toFixed(1)} ${Y(r.f + r.d * (a - r.x)).toFixed(1)}L${X(b).toFixed(1)} ${Y(r.f + r.d * (b - r.x)).toFixed(1)}`;
  // the figure of the slide, on a curve of ours with the same shape
  const SlideFig = () => { const [a, b, c] = NEWTON(Q.sl, .5, 2), X = x => 22 + (x - .2) * 175, Y = y => 84 - y * 112;
    return html`<${Svg} h=${156} label="A curve that crosses the x axis at p; the tangent at p0 meets the axis at p1 and the tangent at p1 meets it at p2"><path className="g" d="M8 84H312" /><path className="c" d=${pth(Q.sl.f, .2, 1.85, X, Y)} /><path className="l" d=${tan(a, .25, 1.8, X, Y)} /><path className="l" d=${tan(b, .98, 1.8, X, Y)} />
      <path className="g d" d=${`M${X(a.x)} 84V${Y(a.f)}M${X(b.x)} 84V${Y(b.f)}`} /><${Pt} x=${X(a.x)} y=${Y(a.f)} /><${Pt} x=${X(b.x)} y=${Y(b.f)} /><${Pt} x=${X(b.x)} y=${84} c="var(--hf-red)" /><${Pt} x=${X(c.x)} y=${84} c="var(--hf-red)" />
      <text x=${X(a.x)} y="76" textAnchor="middle">p₀</text><text x=${X(b.x) + 4} y="102" textAnchor="middle" className="r">p₁</text><text x=${X(c.x) + 9} y="102" textAnchor="middle" className="r">p₂</text><text x="300" y="102">x</text><text x="236" y="16" textAnchor="end">y = f(x)</text></${Svg}>`; };

  H.chapters.num[4] = {
    title: 'Newton-Raphson Method', kicker: 'Chapter 4', run: 'follow the tangent',
    ar: { title: 'طريقة Newton-Raphson', kicker: 'الفصل 4', run: 'امشي مع المماس' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[4]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromSheet = t('From Sheet 2', 'من Sheet 2'), ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const st = (q, x0, n, d) => html`<${ST} q=${q} x0=${x0} n=${n} d=${d} />`;
      const r3 = NEWTON(Q.q3, .5, 4), rc = NEWTON(Q.cy, 0, 3);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Solve ' + tex`x^2-4=0` + '. Easy. Now solve ' + tex`x+e^x=0` + '. Move things around as much as you like: x never comes out alone. What would you do?', 'حل ' + tex`x^2-4=0` + '. سهلة. دلوقتي حل ' + tex`x+e^x=0` + '. حرّك الأطراف زي ما تحب: مش هتعرف تطلع x لوحدها. هتعمل إيه؟')}</${Box}>
          <${P} small=${true}>${X('Guess, look at the graph, and make a <b>better guess</b>. That is the whole chapter, with one clever rule for "better".', 'خمّن، وبص على الرسم، وخد <b>تخمين أحسن</b>. وده الفصل كله، بس بقاعدة ذكية لكلمة "أحسن".')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('Not printed in the slides: a correction or a small addition.', 'حاجة مش مكتوبة في السلايدز: تصليح أو إضافة صغيرة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Bring your calculator, and set it to radians.', 'هات الآلة الحاسبة، وخليها على radian.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>طريقة Newton-Raphson` : html`Chapter four<br/>The Newton-Raphson method`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Follow the Tangent', 'امشي مع المماس')}</${H1}></div>
          <${Talk} who="dev">${X('I am at 0.5 and the root is somewhere to the right. How far do I go?', 'أنا واقف عند 0.5 والجذر في حتة على اليمين. أمشي قد إيه؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Look at my slope where you stand. Slide down that straight line until you hit the axis.', 'بص على ميلي في المكان اللي إنت فيه، وامشي على الخط المستقيم ده لحد ما تخبط في المحور.')}</${Talk}>
          <${P}>${X('An essay from this chapter came in <b>four of the six</b> papers we have, and the formula itself in <b>all five</b> papers with choice questions.', 'الفصل ده جه منه سؤال مقالي في <b>أربع ورق من ستة</b> معانا، والقانون نفسه جه في <b>الخمس ورق</b> اللي فيهم اختياري كلهم.')}</${P}>
          <${Hand} arrow="right">${t('One formula. Learn it by heart!', 'قانون واحد. احفظه صم!')}</${Hand}>`, t('Roots', 'الجذور')),

        page(html`
          <${H1}>${t('What is a root?', 'يعني إيه جذر؟')}</${H1}>
          <${Def}>${X('A <b>root</b> of ' + tex`f(x)=0` + ' is a number that makes f zero. It is also called a <b>zero</b> of f. On the graph: where the curve meets the x axis.', 'الـ <b>root</b> هو الرقم اللي بيخلي ' + tex`f(x)=0` + '، واسمه كمان <b>zero</b> للدالة. على الرسم: مكان ما المنحنى يقابل محور x.')}</${Def}>
          <${Svg} h=${112} label="A curve crossing the x axis at one point, the root"><path className="g" d="M14 66H306" /><path className="c" d=${pth(Q.c2.f, -.55, .98, x => 110 + 150 * x, y => 66 - 34 * y)} /><${Pt} x=${110 + 150 * NEWTON(Q.c2, .5, 6)[6].x} y=${66} c="var(--ok)" /><text x="204" y="86" className="o">root</text><text x="20" y="56">y = 2x³ + x² − 1</text></${Svg}>
          <${Def}>${X('<b>Non-linear:</b> not of the form ' + tex`ax+b=0` + '. It has powers such as ' + tex`x^3` + ', or functions such as ' + tex`e^x` + ' and ' + tex`\cos x` + '.', '<b>معادلة non-linear:</b> مش على شكل ' + tex`ax+b=0` + '. فيها أس زي ' + tex`x^3` + ' أو دوال زي ' + tex`e^x` + ' و ' + tex`\cos x` + '.')}</${Def}>
          <${P} small=${true}>${X('From the course: ' + tex`2x^3+x^2-1=0` + ', ' + tex`x+e^x=0` + ', ' + tex`e^{-x}-x=0` + '.', 'من المادة: ' + tex`2x^3+x^2-1=0` + ' و ' + tex`x+e^x=0` + ' و ' + tex`e^{-x}-x=0` + '.')}</${P}>`),

        page(html`
          <${H2}>${t('Guess, improve, repeat', 'خمّن وحسّن وكرر')}</${H2}>
          <${P} small=${true}>${X('Most of these equations have <b>no simple formula</b> for the root. So we use an <b>iterative method</b>: start from a guess, improve it with the same formula again and again, stop when it is accurate enough.', 'أغلب المعادلات دي <b>مالهاش قانون مباشر</b>. فبنستخدم <b>iterative method</b>: نبدأ بتخمين، ونحسّنه بنفس القانون مرة ورا مرة، ونقف لما الدقة تكفي.')}</${P}>
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('The three methods', 'التلات طرق'), t('where', 'فين')], ['<b>Newton-Raphson</b>', t('this lecture', 'المحاضرة دي')], ['Bisection', t('Lecture 5', 'محاضرة 5')], ['Fixed point', t('Lecture 6', 'محاضرة 6')]]} />
          <${Talk} who="dev">${X('But a guess is never exact. Is that an answer?', 'بس التخمين عمره ما هيبقى مظبوط. دي تبقى إجابة؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Yes: the question tells you how many <b>decimal places</b> it wants. You repeat until those digits stop changing.', 'أيوه: السؤال بيقولك عايز <b>كام رقم عشري</b>، وإنت بتكرر لحد ما الأرقام دي تثبت.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Three ways to reach Newton', 'تلات طرق توصلك لنيوتن')}</${H1}>
          <${P} small=${true}>${X('Newton\'s (or the Newton-Raphson) method is one of the <b>most powerful and well-known</b> numerical methods for a root-finding problem. You can introduce it:', 'طريقة Newton أو Newton-Raphson من <b>أقوى وأشهر</b> الطرق العددية لإيجاد الجذر. وممكن توصل لها:')}</${P}>
          <${OL} items=${A ? ['<b>بالرسم</b>، بالمماسات، زي التفاضل.', 'كطريقة بتدي <b>faster convergence</b> من باقي أنواع الـ functional iteration.', 'من <b>Taylor polynomials</b>.'] : ['<b>Graphically</b>, with tangents, as in calculus.', 'As a technique to obtain <b>faster convergence</b> than other types of functional iteration.', 'From <b>Taylor polynomials</b>.']} />
          <${P} small=${true}>${X('The lecture follows Taylor: it gives the method <b>and a bound for the error</b>.', 'المحاضرة ماشية مع Taylor لأنه بيدي الطريقة <b>ومعاها حد للخطأ</b>.')}</${P}>
          <${Hand} arrow="right">${t('We start with the picture, then Taylor.', 'هنبدأ بالرسمة، وبعدها Taylor.')}</${Hand}>`, t('What Newton-Raphson is', 'يعني إيه Newton-Raphson')),

        page(html`
          <${H1}>${t('The picture first', 'الرسمة الأول')}</${H1}>
          <${SlideFig} />
          <${OL} items=${A ? ['ابدأ من ' + b('p₀') + ' وروح للمنحنى.', 'ارسم <b>المماس</b> هناك. ميله هو ' + tex`f'(p_0)` + '.', 'مكان ما المماس يقطع محور x هو ' + b('p₁') + '.', 'كرر من ' + b('p₁') + ' تطلع ' + b('p₂') + '، وهكذا.'] : ['Start at p₀ and go to the curve.', 'Draw the <b>tangent</b> there. Its slope is ' + tex`f'(p_0)` + '.', 'Where the tangent cuts the x axis is p₁.', 'Repeat from p₁ to get p₂, and so on.']} />
          <${P} small=${true}>${X('As on the slide: p₀ is left of the root, where the curve is below the axis. Its tangent is <b>not steep</b>, so p₁ lands to the <b>right</b> of the root. The tangent at p₁ is steeper, and p₂ is already very near. (Our curve, same shape.)', 'زي السلايد: البداية على شمال الجذر والمنحنى تحت المحور. المماس <b>ميله قليل</b>، فأول قيمة وقعت على <b>يمين</b> الجذر. المماس اللي بعده أحد، فالقيمة التانية قربت جدا. (المنحنى من عندنا بنفس الشكل.)')}</${P}>`, t('The tangent picture', 'رسمة المماس')),

        page(html`<${Fig} name="nu-4-tangent" head=${t('Draw it step by step', 'ارسمها خطوة خطوة')} />`),

        page(html`
          <${H1}>${t('The formula', 'القانون')}</${H1}>
          <${Def}>${X('<b>The papers write it with x:</b>' + texd`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`, '<b>الامتحانات بتكتبه بحرف x:</b>' + texd`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`)}</${Def}>
          <${P} small=${true}>${X('<b>The slides write it with p:</b>' + texd`p_n=p_{n-1}-\frac{f(p_{n-1})}{f'(p_{n-1})},\quad n\ge1`, '<b>والسلايدز بتكتبه بحرف p:</b>' + texd`p_n=p_{n-1}-\frac{f(p_{n-1})}{f'(p_{n-1})},\quad n\ge1`)}</${P}>
          <${Box} kind="watch">
            ${S('Check three things in the options:', 'راجع تلات حاجات في الاختيارات:')}
            <${OL} items=${A ? ['الإشارة <b>سالب</b>.', 'المقام هو <b>المشتقة</b>.', 'كل اللي على اليمين بالقيمة <b>الحالية</b> ' + tex`x_n` + '.'] : ['The sign is <b>minus</b>.', 'The bottom is the <b>derivative</b>.', 'Everything on the right uses the <b>current</b> value ' + tex`x_n` + '.']} /></${Box}>
          <${Hand}>${t('New = old − height ÷ slope', 'الجديد = القديم ناقص الارتفاع على الميل')}</${Hand}>`, t('The formula', 'القانون')),

        page(html`${exam(mq('m-form', /^Ifxnisthenthiterate/))}`),

        page(html`
          <${H2}>${t('The same formula from the slope', 'نفس القانون من الميل')}</${H2}>
          <${P} small=${true}>${X('The course book gets it in two lines. Slope = rise over run. The tangent starts at height ' + tex`F(x_i)` + ', and we wish ' + tex`F(x_{i+1})=0` + ':', 'كتاب المادة بيجيبه في سطرين. الميل هو فرق الارتفاع على فرق المسافة. المماس بادئ من ارتفاع ' + tex`F(x_i)` + ' وعايزين ' + tex`F(x_{i+1})=0` + ':')}</${P}>
          ${ex(t('Course book', 'كتاب المادة'), [texd`F'(x_i)=\frac{F(x_i)-0}{x_i-x_{i+1}}`, texd`x_i-x_{i+1}=\frac{F(x_i)}{F'(x_i)}`, texd`x_{i+1}=x_i-\frac{F(x_i)}{F'(x_i)}`], true)}
          <${Talk} who="dev">${X('So a <b>steep</b> curve means a small step, and a <b>flat</b> curve a big one?', 'يعني لو المنحنى <b>حاد</b> الخطوة صغيرة، ولو <b>نايم</b> الخطوة كبيرة؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Exactly: the slope is in the bottom. Remember that when the slope is almost <b>zero</b>.', 'بالظبط، لأن الميل في المقام. وافتكر ده لما الميل يقرب من <b>الصفر</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Where does it come from? Taylor', 'جاي منين؟ من Taylor')}</${H1}>
          <${Def}>${X('<b>We assume:</b> ' + tex`f\in C^2[a,b]` + ' (f, f′ and f″ are continuous); p is the root; ' + tex`p_0\in[a,b]` + ' approximates it, with ' + tex`f'(p_0)\ne0` + ' and ' + tex`|p-p_0|` + ' <b>small</b>.', '<b>الشروط:</b> ' + tex`f\in C^2[a,b]` + ' يعني الدالة ومشتقتها الأولى والتانية متصلين. الجذر هو p. و ' + tex`p_0\in[a,b]` + ' تقريب ليه، بشرط ' + tex`f'(p_0)\ne0` + ' والفرق ' + tex`|p-p_0|` + ' <b>صغير</b>.')}</${Def}>
          ${ex(t('Step 1. Taylor about p₀, at x = p', 'الخطوة 1. نكتب Taylor حوالين p₀ عند الجذر'), [texd`f(p)=f(p_0)+(p-p_0)f'(p_0)`, texd`\qquad+\frac{(p-p_0)^2}{2}f''(\xi(p))`, t(tex`\xi(p)` + ' lies between p and p₀. (The slides print it once as ζ, once as ξ: the same number ‡.)', 'الرقم ' + tex`\xi(p)` + ' موجود بين p و p₀. (السلايدز كاتباه مرة ζ ومرة ξ وهو نفس الرقم ‡.)')])}
          ${ex(t('Step 2. p is the root: f(p) = 0', 'الخطوة 2. الجذر بيصفر الدالة'), [texd`0=f(p_0)+(p-p_0)f'(p_0)`, texd`\qquad+\frac{(p-p_0)^2}{2}f''(\xi(p))`])}`, t('The Taylor derivation', 'الإثبات من Taylor')),

        page(html`
          ${ex(t('Step 3. Drop the square', 'الخطوة 3. شيل حد التربيع'), [t(tex`|p-p_0|` + ' is small, so ' + tex`(p-p_0)^2` + ' is <b>much smaller</b>:', 'الفرق ' + tex`|p-p_0|` + ' صغير، يبقى مربعه <b>أصغر بكتير</b>:'), texd`0\approx f(p_0)+(p-p_0)f'(p_0)`])}
          ${ex(t('Step 4. Solve for p', 'الخطوة 4. هات p لوحدها'), [texd`p\approx p_0-\frac{f(p_0)}{f'(p_0)}\equiv p_1`, t('The answer is only near p, so we call it p₁ and <b>repeat</b> from there.', 'الناتج قريب من الجذر بس، فبنسميه p₁ و <b>نكرر</b> من عنده.')], true)}
          <${Box} kind="brain">${S('If ' + tex`|p-p_0|=0.1` + ', how big is its square? And if it is 0.01?', 'لو الفرق ' + tex`|p-p_0|=0.1` + '، مربعه كام؟ ولو الفرق 0.01؟')}
            <${Gap} h=${4} /><${Reveal} id="rv-sq">${S('0.01, and then 0.0001. Ten times nearer makes the dropped term a hundred times smaller.', 'هيبقى 0.01، وبعدها 0.0001. كل ما تقرب عشر مرات الحد اللي شلناه بيصغر ميت مرة.')}</${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('See the dropped term on the next page.', 'شوف الحد اللي شلناه في الصفحة الجاية.')}</${Hand}>`),

        page(html`<${Fig} name="nu-4-taylor" head=${t('The derivation on the graph', 'الإثبات على الرسم')} />`),

        page(html`
          <${H2}>${t('Why it is so fast', 'ليه سريعة كده')}</${H2}>
          <${P} small=${true}>${X('Keep the term we dropped, and you get the error of p₁:', 'لو سيبنا الحد اللي شلناه هنلاقي الخطأ في p₁:')}${X(texd`p-p_1=-\frac{(p-p_0)^2}{2}\cdot\frac{f''(\xi)}{f'(p_0)}`, texd`p-p_1=-\frac{(p-p_0)^2}{2}\cdot\frac{f''(\xi)}{f'(p_0)}`)}</${P}>
          <${Def}>${X('The new error depends on the <b>square</b> of the old error. Near the root the number of correct digits about <b>doubles</b> in every step ‡.', 'الخطأ الجديد مربوط بـ <b>مربع</b> الخطأ القديم. وقرب الجذر عدد الأرقام الصح <b>بيتضاعف</b> تقريبا كل خطوة ‡.')}</${Def}>
          <${NG} cols=".4fr 1.2fr 1.2fr" rows=${[['n', 'x' + sb('n'), t('|error|', '|الخطأ|')], ...NEWTON(Q.c2, .5, 4).map((r, n) => [n, num(r.x), (e => e > 1e-3 ? num(e, 4) : e > 1e-7 ? num(e, 7) : num(e, 11))(Math.abs(r.x - NEWTON(Q.c2, .5, 9)[9].x))])]} />
          <${P} small=${true}>${X('That is ' + tex`2x^3+x^2-1=0` + ' from 0.5.', 'دي المعادلة ' + tex`2x^3+x^2-1=0` + ' من 0.5.')}</${P}>`),

        page(html`
          <${Box} kind="pencil">${S('Match each step of the derivation with what we write.', 'وصّل كل خطوة في الإثبات باللي بنكتبه فيها.')}
          <${Gap} h=${6} /><${Match} id="m-der" left=${[t('Taylor at x = p', 'نكتب Taylor عند الجذر'), t('p is a root', 'الـ p جذر'), t('drop the square', 'شيل التربيع'), t('solve for p', 'هات p')]} right=${[tex`f(p)=0`, tex`p_1=p_0-\frac{f(p_0)}{f'(p_0)}`, tex`f(p_0)+(p-p_0)f'(p_0)+\cdots`, tex`0\approx f(p_0)+(p-p_0)f'(p_0)`]} answer=${[2, 0, 3, 1]} /></${Box}>
          <${Hand}>${t('"Derive the formula" is a possible essay: four steps.', 'ممكن ييجي سؤال "اثبت القانون": أربع خطوات.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Where do I start?', 'أبدأ منين؟')}</${H1}>
          <${Def}>${X('The question gives [a, b]? Start in the <b>middle</b>:' + texd`x_0=\frac{a+b}{2}`, 'السؤال مدي الفترة ' + b('[a, b]') + '؟ ابدأ من <b>النص</b>:' + texd`x_0=\frac{a+b}{2}`)}</${Def}>
          <${P} small=${true}>${X('The lecture slides do not write this rule ‡, but a final asked for it. The question gives x₀ itself? <b>Use it.</b>', 'القاعدة دي مش مكتوبة في السلايدز ‡ بس جت في فاينال. ولو السؤال مدي البداية نفسها، <b>استخدمها زي ما هي</b>.')}</${P}>
          ${exam(rq('r-x0', 3, /^Thevalueofx0intheNewton/))}`, t('Choosing the start', 'اختيار البداية')),

        page(html`
          <${H2}>${t('No interval? Make a sign table', 'مفيش فترة؟ اعمل جدول إشارات')}</${H2}>
          <${P} small=${true}>${X('Put x = 0, 1, 2, 3 (and −1, −2) in f. Look for two neighbours with <b>opposite signs</b>: a continuous function must cross zero between them.', 'عوض بـ 0 و 1 و 2 و 3 (ولو احتجت ' + b('−1') + ' و ' + b('−2') + '). دور على رقمين جنب بعض <b>إشارتهم مختلفة</b>: الدالة المتصلة لازم تعدي على الصفر بينهم.')}</${P}>
          ${ex(tex`f(x)=3x^2+3x-5`, [html`<${NG} cols=".9fr 1fr 1fr 1fr" rows=${[['x', 0, 1, 2], ['f(x)', ...[0, 1, 2].map(x => num(Q.q3.f(x)))], [t('sign', 'الإشارة'), ...[0, 1, 2].map(x => Q.q3.f(x) < 0 ? '−' : '+')]]} />`, t('The sign changes between 0 and 1:', 'الإشارة اتغيرت بين 0 و 1:'), texd`x_0=\frac{0+1}{2}=0.5`], true)}
          <${Box} kind="watch">${S('Write the table in your answer. Two of the essays gave <b>no interval</b>: the signs are your reason for x₀.', 'اكتب الجدول في إجابتك. فيه سؤالين مقالي جم <b>من غير فترة</b>: الإشارات هي سبب اختيارك للبداية.')}</${Box}>`),

        page(html`<${Fig} name="nu-4-start" head=${t('Find x₀ yourself', 'هات البداية بنفسك')} />`),
        page(html`<${Fig} name="nu-4-basin" head=${t('Another start, another root: try 6, then 2', 'بداية تانية، جذر تاني: جرب 6 وبعدها 2')} />`),

        page(html`
          <${H1}>${t('Five steps, every time', 'خمس خطوات كل مرة')}</${H1}>
          <${OL} items=${A ? ['خلي المعادلة كلها في طرف والتاني <b>صفر</b>: ده ' + tex`f(x)` + '.', 'هات ' + tex`f'(x)` + '.', 'هات ' + tex`x_0` + ' (من السؤال أو النص أو جدول الإشارات).', 'عوض بـ ' + tex`x_0` + ' تطلع ' + tex`x_1` + '، وبعدها ' + tex`x_1` + ' تطلع ' + tex`x_2` + '، وهكذا.', 'اقف واكتب الجذر.'] : ['Write ' + tex`f(x)` + ' with everything on one side and <b>0</b> on the other.', 'Find ' + tex`f'(x)` + '.', 'Find ' + tex`x_0` + ' (given, the middle, or a sign table).', 'Put ' + tex`x_0` + ' in the formula to get ' + tex`x_1` + ', then ' + tex`x_1` + ' to get ' + tex`x_2` + ', and so on.', 'Stop, and write the root.']} />
          <${Talk} who="dev">${X('Which step do people get wrong?', 'أنهي خطوة الناس بتغلط فيها؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('The derivative. Check it before you put a single number in.', 'المشتقة. راجعها قبل ما تعوض بأي رقم.')}</${Talk}>`, t('Steps and stopping', 'الخطوات والتوقف')),

        page(html`
          <${Box} kind="pencil">${S('Step 2 loses marks. Match each function with its derivative.', 'الخطوة 2 بتضيع درجات. وصّل كل دالة بمشتقتها.')}
          <${Gap} h=${6} /><${Match} id="m-dif" left=${[tex`e^x`, tex`e^{-x}`, tex`\cos x`, tex`x^n`]} right=${[tex`nx^{n-1}`, tex`-\sin x`, tex`e^x`, tex`-e^{-x}`]} answer=${[2, 3, 1, 0]} /></${Box}>
          <${Dumb} qa=${A ? [['ليه مش بنوصل للجذر من أول مرة؟', 'لأن المماس خط مستقيم والمنحنى لأ. لو الدالة نفسها خط مستقيم كنا هنوصل من خطوة واحدة ‡.']] : [['Why do we not hit the root at once?', 'The tangent is straight and the curve is not. If f were a straight line, one step would be enough ‡.']]} />`),

        page(html`
          <${H2}>${t('When do I stop?', 'أقف إمتى؟')}</${H2}>
          <${TB} head=${true} cols="1.1fr 1.3fr" rows=${[[t('The question says', 'السؤال بيقول'), t('You do', 'إنت تعمل')], ['"accurate to k decimal places"', t('stop when two successive values are <b>the same in the first k decimals</b>', 'اقف لما قيمتين ورا بعض يبقوا <b>زي بعض في أول k أرقام عشرية</b>')], ['"find the first three iterations"', t('calculate ' + tex`x_1,x_2,x_3` + ' and stop, even if they have not settled', 'احسب ' + tex`x_1,x_2,x_3` + ' واقف، حتى لو لسه ماثبتوش')]]} />
          <${P} small=${true}>${X('Three decimals: 0.65945, 0.65730, 0.65730. Stop, write <b>0.657</b>.', 'لتلات أرقام: القيم 0.65945 وبعدها 0.65730 وبعدها 0.65730. اقف واكتب <b>0.657</b>.')}</${P}>
          <${Box} kind="watch">
            ${S(tex`x_0` + ' is the <b>start</b>, not an iteration.', 'الـ ' + tex`x_0` + ' هي <b>البداية</b> ومش محسوبة iteration.')}
            ${S('Work with at least <b>two decimals more</b> than the question wants. Round only the final answer.', 'اشتغل <b>برقمين عشريين زيادة</b> على الأقل عن المطلوب، وقرب الإجابة النهائية بس.')}
            ${S('Angles are in <b>radians</b>.', 'الزوايا بالـ <b>radian</b>.')}</${Box}>
          <${Hand}>${t('Check: put your answer in f. It must be almost zero.', 'للمراجعة: عوض بإجابتك، لازم تطلع صفر تقريبا.')}</${Hand}>`),

        page(html`<${Fig} name="nu-4-stop" head=${t('Choose the decimals, see where you stop', 'اختار عدد الأرقام وشوف هتقف فين')} />`),

        page(html`
          <${H1}>${t('Exam essay 1', 'مقالي الامتحان 1')}</${H1}>
          <${P} small=${true}>${X('"Use the Newton-Raphson method to find solutions accurate to <b>four decimal places</b> for ' + tex`3x^2+3x-5=0` + '." Final 2020/2021 (with [0, 1]) and Final 2021/2022 (no interval).', 'السؤال: حل ' + tex`3x^2+3x-5=0` + ' بنيوتن <b>لأربع أرقام عشرية</b>. فاينال ' + b('2020/2021') + ' (معاه الفترة) و ' + b('2021/2022') + ' (من غيرها).')}</${P}>
          ${ex(t('Steps 1 to 3', 'الخطوات من 1 لـ 3'), [texd`f(x)=3x^2+3x-5,\quad f'(x)=6x+3`, t(tex`f(0)=-5` + ', ' + tex`f(1)=1` + ': opposite signs, so ' + tex`x_0=0.5` + '.', 'عندنا ' + tex`f(0)=-5` + ' و ' + tex`f(1)=1` + ': إشارات مختلفة، يبقى ' + tex`x_0=0.5` + '.')])}
          ${ex(t('Step 4: the first two', 'الخطوة 4: أول قيمتين'), [st(Q.q3, .5, 0), st(Q.q3, .5, 1)], true)}
          <${Box} kind="watch">${S('Minus a <b>negative</b> becomes plus. ' + tex`f(0.5)=-2.75` + ', so x goes <b>up</b>.', 'سالب في <b>سالب</b> بقى موجب. عندنا ' + tex`f(0.5)=-2.75` + '، يبقى x <b>بتزيد</b>.')}</${Box}>`, t('Worked essays', 'أسئلة مقالي محلولة')),

        page(html`
          <${H2}>${t('The full table', 'الجدول كامل')}</${H2}>
          <${NT} q=${Q.q3} x0=${.5} N=${4} />
          <${P} small=${true}>${X(tex`x_3` + ' and ' + tex`x_4` + ' agree in the first four decimals: ' + b(num(r3[3].x)) + ' and ' + b(num(r3[4].x)) + '. Stop.', 'القيمتين ' + tex`x_3` + ' و ' + tex`x_4` + ' زي بعض في أول أربع أرقام: ' + b(num(r3[3].x)) + ' و ' + b(num(r3[4].x)) + '. نقف.')}</${P}>
          <${Def}>${X('<b>x ≈ 0.8844</b>', '<b>الجذر ' + b('x ≈ 0.8844') + '</b>')}</${Def}>
          ${ex(t('Check with the quadratic formula', 'مراجعة بالقانون العام'), [texd`\frac{-3+\sqrt{69}}{6}=0.884437`, t('The other root, −1.8844, is outside [0, 1].', 'الجذر التاني ' + b('−1.8844') + ' بره الفترة ' + b('[0, 1]') + '.')])}
          <${Hand}>${t('A table like this is the tidiest answer.', 'جدول زي ده هو أنضف إجابة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Exam essay 2: your turn', 'مقالي الامتحان 2: دورك')}</${H2}>
          <${P} small=${true}>${X('Final 2023/2024 and Sheet 2 question 1: "The equation ' + tex`2x^3+x^2-1=0` + ' has exactly one real root. Find it accurate to <b>three</b> decimal places."', 'فاينال ' + b('2023/2024') + ' وسؤال 1 في Sheet 2: المعادلة ' + tex`2x^3+x^2-1=0` + ' ليها جذر حقيقي واحد بالظبط. هاته <b>لتلات</b> أرقام عشرية.')}</${P}>
          <${Box} kind="pencil">${S(tex`f'(x)=6x^2+2x` + ', ' + tex`f(0)=-1` + ', ' + tex`f(1)=2` + ', so ' + tex`x_0=0.5` + '. Fill in, three decimals or more:', 'المشتقة ' + tex`f'(x)=6x^2+2x` + ' و ' + tex`f(0)=-1` + ' و ' + tex`f(1)=2` + ' يبقى ' + tex`x_0=0.5` + '. املا بتلات أرقام عشرية أو أكتر:')}
            <${Gap} h=${6} /><${Fill} id="f-c2" q=${Q.c2} x0=${.5} N=${4} /></${Box}>
          <${Hand}>${t('Use the ANS key: type the formula once.', 'استخدم زرار ANS: اكتب القانون مرة واحدة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Essay 2, the answer', 'مقالي 2، الحل')}</${H2}>
          <${NT} q=${Q.c2} x0=${.5} N=${4} />
          <${P} small=${true}>${X('0.657304 and 0.657298 both give 0.657: <b>x ≈ 0.657</b>.', 'القيمتين 0.657304 و 0.657298 الاتنين بيدوا 0.657: <b>الجذر 0.657</b>.')}</${P}>
          ${ex(t('Why exactly one real root? ‡', 'ليه جذر حقيقي واحد بس؟ ‡'), [t('For x &gt; 0 the function only rises. For x ≤ 0 its highest value is', 'بعد الصفر الدالة بتزيد على طول. وقبل الصفر أعلى قيمة ليها هي'), texd`f\left(-\tfrac13\right)=-\tfrac{26}{27}`, t('still below zero.', 'ولسه تحت الصفر.')])}
          <${P} small=${true}>${X('The sheet prints "accurate to decimal places" <b>without a number</b>; the exam says three.', 'الشيت كاتب <b>من غير رقم</b> كام رقم عشري، والامتحان قال تلاتة.')}</${P}>`),

        page(html`${exam(mq('m-sh1', /^Theequation2x3\+x2−1=0hasexactly/), fromSheet)}`),

        page(html`
          <${H2}>${t('Essay 3: "the first three iterations"', 'مقالي 3: أول تلات iterations')}</${H2}>
          <${P} small=${true}>${X(tex`x^3-3x^2-4=0` + ', [1, 4]. Final 2022/2023 version 2; also a choice in 2021/2022.', 'المعادلة ' + tex`x^3-3x^2-4=0` + ' على ' + b('[1, 4]') + '. مقالي في فاينال ' + b('2022/2023') + ' النسخة التانية، واختياري في ' + b('2021/2022') + '.')}</${P}>
          ${ex(t('Solution', 'الحل'), [texd`f'(x)=3x^2-6x,\quad x_0=\frac{1+4}{2}=2.5`, st(Q.c3, 2.5, 0, 4), st(Q.c3, 2.5, 1, 4), st(Q.c3, 2.5, 2, 4), t('Answer: <b>4.4, 3.6707, 3.3969</b>.', 'الإجابة: <b>4.4 وبعدها 3.6707 وبعدها 3.3969</b>.')], true)}
          <${Box} kind="watch">${S(tex`x_1=4.4` + ' jumped <b>outside</b> [1, 4]. That is allowed: Newton does not keep the root inside an interval. Next come 3.3562 and 3.3553 (the root).', 'أول قيمة ' + tex`x_1=4.4` + ' نطت <b>بره</b> الفترة. ده عادي: نيوتن مش بيحبس الجذر جوه فترة. واللي بعدهم 3.3562 و 3.3553 وده الجذر.')}</${Box}>`),

        page(html`
          ${exam(mq('m-c3', /^ThefirstthreeiterationsofNewton/))}
          <${P} small=${true}>${X('The option prints ' + tex`x_3=3.35` + '. The exact third iterate is 3.3969; 3.356 is ' + tex`x_4` + ' ‡.', 'الاختيار كاتب ' + tex`x_3=3.35` + '. المظبوطة 3.3969، أما 3.356 فهي ' + tex`x_4` + ' ‡.')}</${P}>`),

        page(html`
          <${H2}>${t('Short ones: one step', 'القصيرة: خطوة واحدة')}</${H2}>
          <${NG} cols="1.45fr .5fr 1fr 1fr 1fr" rows=${[['f(x)', 'x' + sb(0), 'x' + sb(1), 'x' + sb(2), 'x' + sb(3)], ...[['x² − 2', Q.s2, 1], ['x² − 3', Q.s3, 1], ['x² − 8x + 11', Q.q8, 6]].map(([n, q, x0]) => [n, ...NEWTON(q, x0, 3).map(r => num(r.x))])]} />
          ${exam(rq('r-sq', [4, 3], /^Tosolvex2−2=0/, /^Tosolvex2−3=0/))}`, t('Short questions', 'الأسئلة القصيرة')),

        page(html`
          <${P} small=${true}>${X('"The <b>subsequent</b> estimate" means the very next one, ' + tex`x_1` + '. 1.732143 is ' + tex`x_3` + '.', 'كلمة <b>subsequent</b> يعني اللي بعدها على طول، ' + tex`x_1` + '. أما 1.732143 فهي ' + tex`x_3` + '.')}</${P}>
          ${exam(mq('m-q8', /^Thefirstrootoftheequationx2−8x/))}
          <${P} small=${true}>${X(tex`f'(x)=2x-8` + '. The exact root is ' + tex`4+\sqrt5=6.236068` + '.', 'المشتقة ' + tex`2x-8` + '، والجذر المظبوط ' + tex`4+\sqrt5=6.236068` + '.')}</${P}>`),

        page(html`
          <${H1}>${t('"Find the iterative formula"', 'لما يطلب الـ iterative formula')}</${H1}>
          <${P} small=${true}>${X('Sheet 2, question 3. Put f and f′ in Newton\'s formula and <b>stop</b>. No numbers. Simplifying is optional, but it makes the calculator work shorter.', 'سؤال 3 في Sheet 2. عوض بالدالة ومشتقتها في القانون و <b>اقف</b>، من غير أرقام. الاختصار اختياري بس بيسهل الحساب.')}</${P}>
          ${ex(t('a) ' + tex`f(x)=x^3-6x^2`, 'الدالة الأولى: ' + tex`f(x)=x^3-6x^2`), [texd`f'(x)=3x^2-12x`, texd`x_{n+1}=x_n-\frac{x_n^3-6x_n^2}{3x_n^2-12x_n}`, texd`=\frac{2x_n(x_n-3)}{3(x_n-4)}`], true)}
          ${ex(t('How it got short', 'اختصرناها إزاي'), [t('Common bottom, then divide top and bottom by ' + tex`x_n` + ':', 'وحّد المقام، وبعدها اقسم فوق وتحت على ' + tex`x_n` + ':'), texd`\frac{3x_n^3-12x_n^2-x_n^3+6x_n^2}{3x_n^2-12x_n}`, texd`=\frac{2x_n^3-6x_n^2}{3x_n^2-12x_n}`])}`, t('The iterative formula', 'القانون التكراري')),

        page(html`${exam(mq('m-3a', /iterativeformulausingtheNewton-Raphsonmethodforf\(x\)=x3−6x2/), fromSheet)}`),

        page(html`
          ${ex(t('b) ', 'الدالة التانية: ') + tex`f(x)=x^4-x^3+x^2-x`, [texd`f'(x)=4x^3-3x^2+2x-1`, texd`x_{n+1}=x_n-\frac{x_n^4-x_n^3+x_n^2-x_n}{4x_n^3-3x_n^2+2x_n-1}`, texd`=\frac{3x_n^4-2x_n^3+x_n^2}{4x_n^3-3x_n^2+2x_n-1}`])}
          ${ex(t('c) ', 'الدالة التالتة: ') + tex`f(x)=x^2-4`, [texd`f'(x)=2x`, texd`x_{n+1}=x_n-\frac{x_n^2-4}{2x_n}`, texd`=\frac12\left(x_n+\frac{4}{x_n}\right)`, t('From 3: ' + b(NEWTON(Q.s4, 3, 3).slice(1).map(r => num(r.x)).join(', ')) + ', so it goes to 2.', 'من 3 القيم: ' + b(NEWTON(Q.s4, 3, 3).slice(1).map(r => num(r.x)).join(', ')) + ' يعني رايحة لـ 2.')], true)}
          <${Hand}>${t('Any square root: solve x² − N = 0 ‡', 'أي جذر تربيعي بيتحل بنفس الشكل ‡')}</${Hand}>
          <${P} small=${true}>${X(texd`\sqrt N:\quad x_{n+1}=\tfrac12\left(x_n+\tfrac{N}{x_n}\right)`, texd`\sqrt N:\quad x_{n+1}=\tfrac12\left(x_n+\tfrac{N}{x_n}\right)`)}</${P}>`),

        page(html`${exam(mq('m-3b', /iterativeformulaforf\(x\)=x4/), fromSheet)}`),
        page(html`${exam(mq('m-3c', /iterativeformulausingtheNewton-Raphsonmethodforf\(x\)=x2−4/), fromSheet)}`),

        page(html`
          <${H2}>${t('Sheet 2: a cubic', 'سؤال 2 في Sheet 2: تكعيبية')}</${H2}>
          <${P} small=${true}>${X('Question 2: find a zero of ' + tex`x^3-2x^2+x-3` + '. ' + tex`f'(x)=3x^2-4x+1` + '. ' + tex`f(2)=-1` + ', ' + tex`f(3)=9` + ', so ' + tex`x_0=2.5` + '.', 'هات جذر ' + tex`x^3-2x^2+x-3` + '. المشتقة ' + tex`3x^2-4x+1` + '. وعندنا ' + tex`f(2)=-1` + ' و ' + tex`f(3)=9` + ' يبقى ' + tex`x_0=2.5` + '.')}</${P}>
          <${NT} q=${Q.sh2} x0=${2.5} N=${4} />
          <${Def}>${X('<b>x ≈ 2.1746</b>', '<b>الجذر ' + b('x ≈ 2.1746') + '</b>')}</${Def}>
          <${P} small=${true}>${X('From ' + tex`x_0=2` + ' you reach the same root: ' + b(NEWTON(Q.sh2, 2, 3).slice(1).map(r => num(r.x)).join(', ')) + '.', 'ولو بدأت من ' + tex`x_0=2` + ' هتوصل لنفس الجذر: ' + b(NEWTON(Q.sh2, 2, 3).slice(1).map(r => num(r.x)).join(', ')) + '.')}</${P}>
          <${Hand}>${t('The sheet lost its number of decimals; we show four.', 'الشيت ناقص فيه عدد الأرقام، فجبنا أربعة.')}</${Hand}>`, t('The other sheet equations', 'باقي معادلات الشيت')),

        page(html`
          <${H2}>${t('Sheet 2: two with e', 'معادلتين فيهم e')}</${H2}>
          ${ex(t('Question 4: ', 'سؤال 4: ') + tex`f(x)=x+e^x`, [texd`f'(x)=1+e^x`, t(tex`f(-1)=-0.6321` + ', ' + tex`f(0)=1` + ', so ' + tex`x_0=-0.5` + '.', 'عندنا ' + tex`f(-1)=-0.6321` + ' و ' + tex`f(0)=1` + ' يبقى ' + tex`x_0=-0.5` + '.'), st(Q.e4, -.5, 0), st(Q.e4, -.5, 1), t('Then it repeats: <b>x ≈ −0.5671</b>.', 'وبعدها بتثبت: <b>' + b('x ≈ −0.5671') + '</b>.')])}
          ${ex(t('Question 5: ', 'سؤال 5: ') + tex`f(x)=e^{-x}-x`, [texd`f'(x)=-e^{-x}-1`, t(tex`f(0)=1` + ', ' + tex`f(1)=-0.6321` + ', so ' + tex`x_0=0.5` + '.', 'عندنا ' + tex`f(0)=1` + ' و ' + tex`f(1)=-0.6321` + ' يبقى ' + tex`x_0=0.5` + '.'), st(Q.e5, .5, 0), st(Q.e5, .5, 1), t('Then it repeats: <b>x ≈ 0.5671</b>.', 'وبعدها بتثبت: <b>' + b('x ≈ 0.5671') + '</b>.')], true)}`),

        page(html`
          <${Box} kind="watch">${S('The derivative of ' + tex`e^{-x}` + ' is ' + tex`-e^{-x}` + '. In question 5 <b>both</b> terms of f′ are negative.', 'مشتقة ' + tex`e^{-x}` + ' هي ' + tex`-e^{-x}` + '. في سؤال 5 <b>الحدين</b> في المشتقة بالسالب.')}</${Box}>
          <${Box} kind="brain">${S('The two answers are −0.5671 and 0.5671. An accident?', 'الإجابتين ' + b('−0.5671') + ' و 0.5671. صدفة؟')}
            <${Gap} h=${4} /><${Reveal} id="rv-e">${S('No. Put −x in place of x and ' + tex`x+e^x` + ' becomes ' + tex`e^{-x}-x` + ': the same root with the opposite sign.', 'لأ. حط ' + b('−x') + ' مكان x في ' + tex`x+e^x` + ' هتبقى ' + tex`e^{-x}-x` + ': نفس الجذر بإشارة عكس.')}</${Reveal}></${Box}>
          <${Box} kind="pencil">${S('Question 5 again, by yourself. ' + tex`x_0=0.5` + ':', 'سؤال 5 تاني، لوحدك. من ' + tex`x_0=0.5` + ':')}
            <${Gap} h=${6} /><${Fill} id="f-e5" q=${Q.e5} x0=${.5} N=${2} /></${Box}>`),

        page(html`${exam(rq('r-sh', 4, /^Findazerooff\(x\)=x3/, /findthesolutionoff\(x\)=x\+ex/, /estimatetherootoff\(x\)=e−x−x/), fromSheet)}`),

        page(html`
          <${H1}>${t('When Newton fails', 'لما نيوتن يفشل')}</${H1}>
          ${ex(t('1. The derivative is zero', '(أ) المشتقة بصفر'), [t(tex`f'(x_n)=0` + ' is division by zero. The tangent is <b>horizontal</b> and never cuts the x axis. ' + tex`x^2-2=0` + ' cannot start at 0 ‡.', 'لو ' + tex`f'(x_n)=0` + ' يبقى بنقسم على صفر. المماس <b>أفقي</b> ومش هيقطع محور x أبدا. المعادلة ' + tex`x^2-2=0` + ' ماينفعش نبدأها من الصفر ‡.')], true)}
          ${ex(t('2. The derivative is nearly zero', '(ب) المشتقة قريبة من الصفر'), [t('The step ' + tex`f/f'` + ' is <b>huge</b> and throws the next value far away ‡.', 'الخطوة ' + tex`f/f'` + ' بتبقى <b>كبيرة جدا</b> وبترمي القيمة الجاية بعيد ‡.')], true)}
          ${ex(t('3. A poor start', '(ج) بداية وحشة'), [t('We assumed ' + tex`|p-p_0|` + ' small. Far from the root the values may <b>jump or repeat for ever</b>. ' + tex`x^3-2x+2=0` + ' from 0 gives ' + b(rc.map(r => num(r.nx)).join(', ')) + ', ... ‡', 'الإثبات افترض إن ' + tex`|p-p_0|` + ' صغير. بعيد عن الجذر القيم ممكن <b>تنط أو تلف على طول</b>. المعادلة ' + tex`x^3-2x+2=0` + ' من الصفر بتدي ' + b(rc.map(r => num(r.nx)).join(', ')) + ' وهكذا ‡.')], true)}
          <${Hand}>${t('Watch all three on the next page.', 'اتفرج عليهم التلاتة في الصفحة الجاية.')}</${Hand}>`, t('When it fails', 'لما يفشل')),

        page(html`<${Fig} name="nu-4-fail" head=${t('Three failures and one better start', 'تلات حالات فشل وبداية أحسن')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Newton-Raphson and Bisection', 'الليلة: نيوتن والـ bisection')} />
          <${Chat} names=${['Newton', 'Bisection']} lines=${A ? [[0, 'أنا محتاج <b>تخمين واحد</b> بس، من غير حد أدنى وأعلى.'], [1, 'وأنا محتاج اتنين <b>والجذر بينهم</b>.'], [0, 'أنا طريقة <b>open</b>. ولما بوصل، بوصل أسرع منك بكتير.'], [1, '<b>لما</b> توصل. إنت مش مضمون.'], [0, 'صح. من بداية وحشة ممكن أنط أو ألف. نشتغل سوا؟'], [1, 'ماشي. أنا بطيء بس <b>دايما</b> بوصل: أقرب من الجذر، وإنت تخلّص.']] : [[0, 'I need <b>one</b> initial guess, no lower and upper limits.'], [1, 'I need two, with the root <b>between</b> them.'], [0, 'I am an <b>open</b> method. When I converge, I am much faster than you.'], [1, '<b>When</b> you converge. You are not guaranteed to.'], [0, 'True. From a poor start I may jump, or go round in circles. Shall we work together?'], [1, 'Fine. I am slow, but I <b>always</b> arrive: I come near the root, and you finish.']]} />
          <${Hand}>${t('That last line is the advice of the course book.', 'آخر سطر ده هو نصيحة كتاب المادة.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>N</b> for Newton, <b>B</b> for bisection:', 'حرف <b>N</b> يعني نيوتن، و <b>B</b> يعني bisection:')}
          <${Gap} h=${4} /><${Sort} id="s-nb" bins=${[['N', 'Newton'], ['B', 'Bisection']]} items=${A ? [['بتبدأ بتخمين واحد', 0], ['الجذر لازم يبقى بين الرقمين', 1], ['محتاجة المشتقة', 0], ['دايما بتوصل', 1], ['طريقة open', 0], ['طريقة bracketing', 1]] : [['Starts from one guess', 0], ['The root must be between the two numbers', 1], ['Needs the derivative', 0], ['Always converges', 1], ['An open method', 0], ['A bracketing method', 1]]} /></${Box}>
          <${Box} kind="relax">${S('Not sure about your guess? The book: use a <b>bracketing</b> method first to come near the root, then finish with the <b>open</b> method.', 'شاكك في التخمين؟ الكتاب بيقول: قرب من الجذر الأول بطريقة <b>bracketing</b> وبعدها كمّل بالـ <b>open method</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('No derivative? The secant', 'من غير مشتقة؟ الـ secant')}</${H1}>
          <${P} small=${true}>${X('<b>Course book only:</b> not in the lecture slides, not in any paper we have. Finding f′ can be long or even impossible, so replace it by the slope between the <b>last two points</b>:', '<b>في كتاب المادة بس:</b> مش في السلايدز وماجتش في أي ورقة معانا. إيجاد المشتقة ساعات طويل أو مستحيل، فبنحط مكانها الميل بين <b>آخر نقطتين</b>:')}${X(texd`f'(x_i)\approx\frac{f(x_i)-f(x_{i-1})}{x_i-x_{i-1}}`, texd`f'(x_i)\approx\frac{f(x_i)-f(x_{i-1})}{x_i-x_{i-1}}`)}</${P}>
          <${Def}>${X('Put it in Newton\'s formula:' + texd`x_{i+1}=x_i-\frac{f(x_i)(x_i-x_{i-1})}{f(x_i)-f(x_{i-1})}`, 'عوض بيها في قانون نيوتن:' + texd`x_{i+1}=x_i-\frac{f(x_i)(x_i-x_{i-1})}{f(x_i)-f(x_{i-1})}`)}</${Def}>
          <${P} small=${true}>${X('It needs <b>two initial guesses</b>, but they do <b>not</b> have to bracket the root. It is an open method: it may or may not converge.', 'محتاجة <b>تخمينين</b> في البداية، بس <b>مش شرط</b> الجذر يبقى بينهم. وهي open method: ممكن توصل وممكن لأ.')}</${P}>`, t('The secant method', 'طريقة الـ secant')),

        page(html`
          <${H2}>${t('From geometry', 'من الرسم')}</${H2}>
          <${Svg} h=${150} label="A line through two points of the curve cuts the x axis at the next value, making two similar triangles">${(() => { const f = Q.c2.f, u = 1.12, v = .92, [, , w] = SECANT(f, u, v, 1), X1 = x => 30 + (x - .55) * 420, Y1 = y => 122 - y * 34, sl = (f(u) - f(v)) / (u - v); return html`<path className="g" d="M10 122H312" /><path className="c" d=${pth(f, .56, 1.17, X1, Y1)} /><path className="l" d=${`M${X1(w - .04)} ${Y1(f(v) + sl * (w - .04 - v))}L${X1(1.17)} ${Y1(f(v) + sl * (1.17 - v))}`} />
            <path className="g d" d=${`M${X1(u)} 122V${Y1(f(u))}M${X1(v)} 122V${Y1(f(v))}`} /><${Pt} x=${X1(u)} y=${Y1(f(u))} /><${Pt} x=${X1(v)} y=${Y1(f(v))} /><${Pt} x=${X1(w)} y=${122} c="var(--hf-red)" /><text x=${X1(u)} y="142" textAnchor="middle">xᵢ₋₁</text><text x=${X1(v)} y="142" textAnchor="middle">xᵢ</text><text x=${X1(w)} y="142" textAnchor="middle" className="r">xᵢ₊₁</text>`; })()}</${Svg}>
          <${P} small=${true}>${X('Draw the straight line through the two points. It cuts the x axis at ' + tex`x_{i+1}` + '. Two <b>similar triangles</b> share that corner:', 'ارسم خط مستقيم بين النقطتين. مكان ما يقطع محور x هو ' + tex`x_{i+1}` + '. وفيه <b>مثلثين متشابهين</b> ليهم نفس الركن ده:')}${X(texd`\frac{f(x_i)}{x_i-x_{i+1}}=\frac{f(x_{i-1})}{x_{i-1}-x_{i+1}}`, texd`\frac{f(x_i)}{x_i-x_{i+1}}=\frac{f(x_{i-1})}{x_{i-1}-x_{i+1}}`)}</${P}>
          <${P} small=${true}>${X('Rearranging gives the secant formula.', 'رتبها يطلع لك قانون الـ secant.')}</${P}>
          <${Hand}>${t('Tangent: touches at one point. Secant: cuts through two.', 'المماس بيلمس في نقطة، والـ secant بيقطع في نقطتين.')}</${Hand}>`),

        page(html`<${Fig} name="nu-4-secant" head=${t('Always the last two points', 'دايما آخر نقطتين')} />`),

        page(html`
          <${H2}>${t('Book example: the floating ball', 'مثال الكتاب: الكورة العايمة')}</${H2}>
          <${P} small=${true}>${X('How deep does a ball of radius 5.5 cm and specific gravity 0.6 sink? Guesses 0.02 and 0.05.', 'كورة نصف قطرها 5.5 cm والـ specific gravity بتاعها 0.6 بتغطس قد إيه؟ التخمينين 0.02 و 0.05.')}${X(texd`x^3-0.165x^2+3.993\times10^{-4}=0`, texd`x^3-0.165x^2+3.993\times10^{-4}=0`)}</${P}>
          <${NG} cols=".35fr 1fr 1fr 1fr 1fr" rows=${(() => { const r = SECANT(ball, .02, .05, 3); return [['i', 'x' + sb('i−1'), 'x' + sb('i'), 'x' + sb('i+1'), '|ε' + sb('a') + '|%'], ...[1, 2, 3].map(k => { const e = Math.abs((r[k + 1] - r[k]) / r[k + 1]) * 100; return [k, num(r[k - 1], 5), num(r[k], 5), num(r[k + 1], 5), e > .1 ? e.toPrecision(4) : e.toPrecision(3)]; })]; })()} />
          <${P} small=${true}>${X('After three iterations <b>x ≈ 0.06238 m</b>. The last column is the change in percent:', 'بعد تلات خطوات العمق <b>0.06238 متر</b> تقريبا. وآخر عمود هو نسبة التغير:')}${X(texd`|\varepsilon_a|=\left|\frac{x_{new}-x_{old}}{x_{new}}\right|\times100`, texd`|\varepsilon_a|=\left|\frac{x_{new}-x_{old}}{x_{new}}\right|\times100`)}</${P}>
          <${P} small=${true}>${X('The book\'s rule: <b>5% or less</b> means at least 1 significant digit is correct, <b>0.5% or less</b> at least 2. So here: 0, 1, 2 digits.', 'قاعدة الكتاب: <b>5% أو أقل</b> يبقى على الأقل رقم معنوي واحد صح، و <b>0.5% أو أقل</b> يبقى رقمين. يعني هنا: 0 وبعدها 1 وبعدها 2.')}</${P}>`),

        page(html`
          <${H2}>${t('Three methods, one table', 'تلات طرق في جدول')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr .9fr 1.05fr" rows=${[[t('', ''), 'Bisection', 'Secant', 'Newton'], [t('guesses', 'التخمين'), t('2, around the root', '2 والجذر بينهم'), t('2, anywhere', '2 في أي مكان'), t('1', '1')], [t('derivative', 'المشتقة'), t('no', 'لا'), t('no', 'لا'), t('<b>yes</b>', '<b>أيوه</b>')], [t('converges', 'بتوصل'), t('<b>always</b>', '<b>دايما</b>'), t('maybe', 'ممكن'), t('maybe', 'ممكن')], [t('speed', 'السرعة'), t('slowest', 'الأبطأ'), t('in between', 'في النص'), t('typically <b>fastest</b>', 'غالبا <b>الأسرع</b>')]]} />
          <${Dumb} qa=${A ? [['يعني الـ secant هي bisection؟', 'لأ. الاتنين بيبدأوا برقمين، بس الـ secant مش شرط الجذر يبقى بينهم، وبترسم <b>خط</b> مش بتاخد النص.'], ['وليه مش بنستخدم نيوتن على طول؟', 'محتاج المشتقة، وساعات بتبقى صعبة.']] : [['So the secant method is bisection?', 'No. Both start from two numbers, but the secant numbers need not bracket the root, and it draws a <b>line</b>, it does not take the middle.'], ['Why not always use Newton?', 'It needs the derivative, which can be hard to find.']]} />`),

        page(html`<${Fig} name="nu-4-race" head=${t('The race: whose error falls fastest?', 'السباق: خطأ مين بيقل أسرع؟')} />`),

        page(html`
          <${H1}>${t('Newton for a maximum', 'نيوتن عشان الـ maximum')}</${H1}>
          <${P} small=${true}>${X('<b>Course book only</b>, never in a paper. At a maximum or minimum ' + tex`f'(x)=0` + '. So find the root of the <b>derivative</b>:', '<b>في كتاب المادة بس</b>، وماجتش في امتحان. عند أكبر أو أصغر قيمة ' + tex`f'(x)=0` + '. يبقى هات جذر <b>المشتقة</b>:')}</${P}>
          <${Def}>${X(texd`x_{i+1}=x_i-\frac{f'(x_i)}{f''(x_i)}`, texd`x_{i+1}=x_i-\frac{f'(x_i)}{f''(x_i)}`)}</${Def}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('at the end', 'في الآخر'), t('it is a', 'يبقى')], [tex`f''<0`, '<b>maximum</b>'], [tex`f''>0`, '<b>minimum</b>']]} />
          <${P} small=${true}>${X('You need a <b>good first estimate</b> and a function that is easy to differentiate <b>twice</b>.', 'محتاج <b>بداية كويسة</b> ودالة سهل تفاضلها <b>مرتين</b>.')}</${P}>
          <${Talk} who="lens">${X('Same machine: whatever you want to be zero goes on top, and its derivative goes under it.', 'نفس المكنة: اللي عايزه يبقى صفر يتحط فوق، ومشتقته تحته.')}</${Talk}>`, t('Maximum and minimum', 'أكبر وأصغر قيمة')),

        page(html`
          <${H2}>${t('Book example: the gutter', 'مثال الكتاب: المزراب')}</${H2}>
          <${P} small=${true}>${X('The base and the two edges have length 2. Which angle gives the biggest area?', 'القاعدة والجنبين طول كل واحد 2. أنهي زاوية تدي أكبر مساحة؟')}</${P}>
          ${ex(t('Differentiate twice', 'اشتق مرتين'), [texd`A=4\sin\theta(1+\cos\theta)`, texd`f'=4(\cos\theta+\cos^2\theta-\sin^2\theta)`, texd`f''=-4\sin\theta(1+4\cos\theta)`])}
          <${NG} cols=".35fr 1fr 1fr 1fr 1fr" rows=${[['i', 'θ' + sb('i'), 'f′', 'f″', 'θ' + sb('i+1')], ...NEWTON(Q.gt, Math.PI / 4, 1).map((r, i) => [i, num(r.x, 4), num(r.f, 4), num(r.d, 4), num(r.nx, 4)])]} />
          <${P} small=${true}>${X('Start: ' + tex`\theta_0=\frac{\pi}{4}=0.7854` + '. The best angle is <b>1.0472 radians = 60°</b>, with area <b>5.1962</b>. There ' + tex`f''=-10.392` + ', negative: a maximum.', 'البداية ' + tex`\theta_0=\frac{\pi}{4}=0.7854` + '. أحسن زاوية <b>1.0472 radian</b> يعني <b>60 درجة</b>، والمساحة <b>5.1962</b>. وهناك ' + tex`f''=-10.392` + ' سالبة: يبقى maximum.')}</${P}>`),

        page(html`<${Fig} name="nu-4-gutter" head=${t('Bend the sides, then let Newton do it', 'اتني الجناب، وبعدها سيب نيوتن')} />`),

        page(html`
          <${H1}>${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}</${H1}>
          <${TB} head=${true} cols="1.25fr 1fr" rows=${[[t('Question', 'السؤال'), t('Paper', 'الورقة')],
            [t('the formula (choice)', 'القانون (اختياري)'), t('all five with choices', 'الخمسة اللي فيهم اختياري')],
            [t('essay ', 'مقالي ') + tex`3x^2+3x-5`, b('2020/21, 2021/22')], [t('essay ', 'مقالي ') + tex`x^3-3x^2-4`, b('2022/23 v2')], [t('essay ', 'مقالي ') + tex`2x^3+x^2-1`, b('2023/24')],
            [t('step ', 'خطوة ') + tex`x^2-3`, b('2020/21')], [t('step ', 'خطوة ') + tex`x^3-3x^2-4`, b('2021/22')], [t('step ', 'خطوة ') + tex`x^2-2`, b('2022/23 v1')], [t('step ', 'خطوة ') + tex`x^2-8x+11`, b('2025/26')], [tex`x_0=\frac{a+b}{2}`, b('2020/21')]]} />
          <${P} small=${true}>${X('The secant method and Newton for a maximum have <b>never</b> come in the papers we have.', 'الـ secant ونيوتن للـ maximum <b>ماجوش</b> في أي ورقة معانا.')}</${P}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`${exam(own('o-1', 4, /^Forx2−5=0/, /^Forx3−10=0/, /^Forx2−x−3=0/), ours)}`),
        page(html`${exam(own('o-2', 4, /^Forcos/, /^Forx3−2x−5=0/, /^Forf\(x\)=x3−3x\+1/), ours)}`),
        page(html`${exam(own('o-3', [2, 2, 4], /^Newton'smethodgivesx1=1\.25/, /^Newton-Raphsonneedstwoinitial/, /^Secantmethod/), ours)}`),
        page(html`${exam(own('o-4', [1, 2], /^Onthegraphoff/, /^WhichtermoftheTaylor/), ours)}`),

        page(html`
          <${Bullets} items=${A ? [
            'القانون: ' + tex`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}` + '. سالب، والمشتقة تحت، والقيمة الحالية.', 'على الرسم: القيمة الجاية هي مكان ما <b>المماس</b> يقطع محور x.', 'الإثبات: Taylor، وصفّر ' + tex`f(p)` + '، وشيل التربيع، وهات p.', 'البداية نص الفترة. مفيش فترة؟ جدول إشارات.', 'اقف لما الأرقام المطلوبة تتكرر، ولو قال أول تلاتة يبقى تلاتة بس.', 'الزوايا radian، والتقريب في الآخر بس.', 'بيفشل لو ' + tex`f'(x_n)=0` + '، وممكن ينط أو يلف من بداية وحشة.', 'طريقة <b>open</b>: سريعة ومش مضمونة.', 'الـ secant: تخمينين ومن غير مشتقة (كتاب المادة).', 'للـ maximum: نيوتن على المشتقة (كتاب المادة).'
          ] : [
            tex`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}` + ': minus, the derivative at the bottom, the current value.', 'On the graph: the next value is where the <b>tangent</b> cuts the x axis.', 'Derivation: Taylor, set ' + tex`f(p)=0` + ', drop the square, solve for p.', 'Start in the middle of the interval. No interval? Sign table.', 'Stop when the wanted decimals repeat. "First three" means three only.', 'Radians. Round only at the end.', 'It fails if ' + tex`f'(x_n)=0` + '; from a poor start it may jump or cycle.', 'An <b>open</b> method: fast, not guaranteed.', 'Secant: two guesses, no derivative (course book).', 'For a maximum: Newton on f′ (course book).'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can find a root nobody can solve for', 'دلوقتي تجيب جذر مالوش قانون')}</${H1}>
            <${P}>${t('One tangent, one crossing, again and again.', 'مماس، وتقاطع، وكرر.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
