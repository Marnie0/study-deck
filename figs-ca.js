// Visuals for the Calculus notes (names 'ca-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fca-accent')) { const s = document.createElement('style'); s.id = 'fca-accent'; s.textContent = '[data-fig^="ca-"]{ --fig-k: var(--k-mm); --fig-s: var(--s-mm); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
// Calculus visuals, Lecture 1 (functions and their domains): interval brackets on the number line, putting a bracket in place of x, the vertical ruler,
// domain and range as shadows on the axes, one condition per function, the sign table, two domains and their overlap, two machines in a row, a parabola meeting a line.
// Every curve is drawn from the function itself; the examples and their numbers are the lecture's, the section's or the book's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cav1-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav1-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav1-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav1-svg text.cav1-mu{ fill:var(--graphite); font-size:14.5px; } .cav1-svg text.cav1-tk{ fill:var(--cak); font-weight:700; } .cav1-svg text.cav1-tr{ fill:var(--pen); font-weight:700; } .cav1-svg text.cav1-to{ fill:var(--ok); font-weight:700; }
.cav1-svg text.cav1-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav1-svg text.cav1-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav1-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav1-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav1-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav1-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav1-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav1-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav1-ds{ stroke-dasharray:6 5; }
.cav1-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav1-eq small{ font-size:.84rem; color:var(--graphite); }
.cav1-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav1-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav1-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav1-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav1-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav1-ch math{ font-size:1em; }
.cav1-tb{ padding:12px 14px 2px; }
.cav1-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav1-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav1-c3 b{ display:block; font-size:1rem; }
.cav1-dv{ display:grid; gap:5px; }
.cav1-dv > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 6px 5px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav1-dv > div.cav1-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav1-dv > div.cav1-off{ opacity:0; }
.cav1-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); }
.cav1-dv > div > span{ display:block; text-align:center; } .cav1-dv math.tml-display{ margin:0; font-size:1.02em; overflow:hidden; }
@media (prefers-reduced-motion: reduce){ .cav1-dv > div{ transition:none; } }
.cav1-ch.cav1-sm button{ font-size:.78rem; padding:4px 1px; }
.cav1-ch button math:has(mfrac){ font-size:1.12em; }
.cav1-fn{ margin:0 0 4px; text-align:center; font-size:1.02rem; line-height:1.4; } .cav1-fn math:has(mfrac){ font-size:1.15em; }
.cav1-big{ font-size:1.05rem; font-weight:700; }
.cav1-mc{ display:grid; grid-template-columns:30px minmax(0,1fr) 40px minmax(0,1fr) 44px; gap:5px; align-items:center; margin:8px 0 2px; text-align:center; }
.cav1-mc > div{ min-height:46px; display:grid; align-content:center; justify-items:center; transition:opacity .3s; }
.cav1-mc > div.cav1-bx{ border:2px solid var(--line); border-radius:10px; background:var(--paper); min-height:78px; padding:3px 1px; }
.cav1-mc > div.cav1-bx.cav1-on{ border-color:var(--cak); background:color-mix(in srgb, var(--cak) 12%, var(--paper)); }
.cav1-mc > div.cav1-bx.cav1-br{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.cav1-mc small{ font:700 .77rem/1.2 var(--body); color:var(--graphite); } .cav1-mc math{ font-size:1.12em; } .cav1-mc > div.cav1-off{ opacity:.12; }
.cav1-mc b.cav1-no{ color:var(--pen); font-size:1.25rem; }
@media (prefers-reduced-motion: reduce){ .cav1-mc > div{ transition:none; } }
`;
  if (!document.getElementById('cav1-css')) { const s = document.createElement('style'); s.id = 'cav1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  // m x + b written the way a person writes it
  const lin = (m, b, f = fr, v = 'x') => { const a = Math.abs(m); const h = r5(m) === 0 ? '' : (m < 0 ? '−' : '') + (r5(a) === 1 ? '' : f(a)) + v; if (r5(b) === 0) return h || '0'; return h ? `${h} ${b < 0 ? '−' : '+'} ${f(Math.abs(b))}` : f(b); };

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav1-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav1-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav1-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav1-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav1-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav1-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav1-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav1-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav1-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav1-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav1-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav1-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  /* worked lines that appear one by one: a = { small label, formula, en, ar } */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200);
    return html`<div className="fig-stage"><div className="cav1-w" dir="ltr"><div className="cav1-dv">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'cav1-off' : j === i ? 'cav1-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav1-w cav1-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };

  const INF = Infinity, num2 = v => (Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-9 ? '' : '≈ ') + num(Math.round(v * 1000) / 1000);
  /* a set of numbers = pieces [from, to, from is in, to is in]; it is drawn on a number line with solid (in) and open (out) circles */
  const has = (ps, x) => ps.some(([a, b, ca, cb]) => (x > a || (ca && x === a)) && (x < b || (cb && x === b)));
  const Ends = ({ X, y, ps, c, r = 5.5 }) => ps.map(([a, b, ca, cb], i) => html`<g key=${i}>${[[a, ca], [b, cb]].filter(e => isFinite(e[0])).map(([v, on], j) => html`<circle key=${j} cx=${X(v)} cy=${y} r=${r} fill=${on ? c : 'var(--paper)'} stroke=${c} strokeWidth="2.4" />`)}</g>`);
  const NL = ({ x0, x1, y, ps = [], ticks = [], c = 'var(--ok)', l = 10, w = 280, f = num }) => { const X = v => l + (v - x0) / (x1 - x0) * w;
    return html`<g><path d=${`M${l - 4} ${y}h${w + 8}m-7 -4l7 4l-7 4M${l + 3} ${y - 4}l-7 4l7 4`} className="cav1-ax" />
      ${ticks.map(v => html`<g key=${v}><path d=${`M${X(v)} ${y - 4}v8`} className="cav1-ax" /><text x=${X(v)} y=${y + 21} textAnchor="middle" className="cav1-mu">${f(v)}</text></g>`)}
      ${ps.map(([a, b], i) => html`<path key=${i} d=${`M${X(Math.max(a, x0))} ${y}H${X(Math.min(b, x1))}`} stroke=${c} strokeWidth="6" fill="none" />`)}<${Ends} X=${X} y=${y} ps=${ps} c=${c} /></g>`; };

  /* ── section 0: five kinds of interval ── */
  const IV = [
    { n: '[a, b]', p: [-1, 3, true, true], set: '−1 ≤ x ≤ 3', a: '[−1, 3]', b: '[−1, 3]', en: 'Both ends are <b>in</b>: two solid circles.', ar: 'الطرفين <b>داخلين</b>: دايرتين مقفولين.' },
    { n: '(a, b)', p: [-1, 3, false, false], set: '−1 < x < 3', a: '(−1, 3)', b: ']−1, 3[', en: 'Both ends are <b>out</b>: two open circles.', ar: 'الطرفين <b>بره</b>: دايرتين مفتوحين.' },
    { n: '[a, b)', p: [-1, 3, true, false], set: '−1 ≤ x < 3', a: '[−1, 3)', b: '[−1, 3[', en: 'The left end is in, the right end is out.', ar: 'الطرف الشمال داخل، واليمين بره.' },
    { n: '[a, ∞)', p: [-1, INF, true, false], set: 'x ≥ −1', a: '[−1, ∞)', b: '[−1, ∞[', en: 'It never ends. Beside ∞ the bracket is <b>always round</b>.', ar: 'مالهاش آخر. وجنب <bdi dir="ltr">∞</bdi> القوس <b>دايمًا مفتوح</b>.' },
    { n: '(−∞, b)', p: [-INF, 3, false, false], set: 'x < 3', a: '(−∞, 3)', b: ']−∞, 3[', en: 'It comes from −∞ and stops just before 3.', ar: 'جاية من <bdi dir="ltr">−∞</bdi> وبتقف قبل 3 على طول.' }];
  function Interval({ ar }) {
    const [k, setK] = useState(2), [x, setX] = useState(3), w = IV[k], ps = [w.p], ok = has(ps, x), X = v => 10 + (v + 4) / 10 * 280, end = x === w.p[0] || x === w.p[1], c = ok ? 'var(--ok)' : 'var(--pen)';
    return html`<figure className="fig"><div className="fig-stage"><div className="cav1-w" dir="ltr">
      <div className="cav1-sm cav1-ch">${IV.map((s, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${s.n}</button>`)}</div>
      <svg className="cav1-svg" viewBox="0 0 300 88" role="img" aria-label=${`The interval ${w.a} on the number line, and the number ${x}`}>
        <path d=${`M${X(x)} 24V48`} stroke=${c} strokeWidth="2.4" /><text x=${X(x)} y="17" textAnchor="middle" className=${ok ? 'cav1-to' : 'cav1-tr'}>${ok ? 'in' : 'out'}</text>
        <${NL} x0=${-4} x1=${6} y=${54} ps=${ps} ticks=${[-3, -2, -1, 0, 1, 2, 3, 4, 5]} /></svg>
      <div className="cav1-c3"><div>set<b>${w.set}</b></div><div>slides<b>${w.a}</b></div><div>some exams<b>${w.b}</b></div></div>
      <${Slide} label=${'test a number: x = ' + num(x)} val=${html`<span style=${{ color: c }}>${ok ? 'in' : 'out'}</span>`} min=${-3.5} max=${5.5} step=${.5} v=${x} set=${setX} /></div></div>
      <${Cap} en=${w.en + (end ? ` You are standing on an end, ${num(x)}: it is <b>${ok ? 'in' : 'out'}</b>.` : '')} ar=${w.ar + (end ? ` إنت واقف على طرف، وهو <b>${ok ? 'داخل' : 'بره'}</b>.` : '')} showAr=${ar} /></figure>`;
  }

  /* ── section 1: brackets in place of every x (slide: f(a - 2); slide: is (3, 12) on the graph?) ── */
  const EV = [[
    { s: 'Every x becomes an empty bracket', f: texd`f(\;\;)=(\;\;)^2+4(\;\;)+3`, en: 'f(x) = x² + 4x + 3 has <b>two</b> x’s, so it has two holes to fill.', ar: 'الدالة فيها x <b>مرتين</b>، يعني فيه مكانين فاضيين يتملوا.' },
    { s: 'Put a − 2 in every bracket', f: texd`(a-2)^2+4(a-2)+3`, en: 'The whole input goes in, <b>with its brackets</b>.', ar: 'حط الـ input كله <b>بأقواسه</b>.' },
    { s: 'Expand', f: texd`a^2-4a+4+4a-8+3`, en: '(a − 2)² has a middle term, −4a. And 4 goes to both: 4a − 8.', ar: 'التربيع ليه حد أوسط، والـ 4 بتتضرب في الحدين.' },
    { s: 'Combine like terms', f: texd`f(a-2)=a^2-1`, en: '−4a + 4a = 0 and 4 − 8 + 3 = −1.', ar: 'لم الحدود المتشابهة، والـ <bdi dir="ltr">4a</bdi> راحت مع بعضها.' }], [
    { s: 'The question: is (3, 12) on the graph?', f: texd`f(x)=\left(x-\tfrac12\right)(x+2)`, en: 'A point is (x, y). Here x = 3 and y = 12.', ar: 'النقطة هي x وبعدها y. هنا x بـ 3 و y بـ 12.' },
    { s: 'Put x = 3 in f', f: texd`f(3)=\left(3-\tfrac12\right)(3+2)`, en: 'Use only the <b>x</b> of the point.', ar: 'عوّض بالـ <b>x</b> بتاعة النقطة بس.' },
    { s: 'Calculate', f: texd`=(2.5)(5)=12.5`, en: 'This is the height of the graph at x = 3.', ar: 'ده ارتفاع الرسمة عند 3.' },
    { s: 'Compare with y', f: texd`12.5\neq12`, en: 'Not equal, so (3, 12) is <b>not</b> on the graph. The point (3, 12.5) is.', ar: 'مش متساويين، يبقى النقطة <b>مش</b> على الرسمة.' }]];
  const Evaluate = ({ ar }) => html`<${Tabbed} tabs=${['f(a − 2)', '(3, 12) on the graph?']} sets=${EV} ar=${ar} />`;

  /* ── section 2: the vertical ruler ── */
  const RL = [
    { n: 'y = x³', x: [-2.3, 2.3], y: [-9, 9], xt: [-2, -1, 1, 2], yt: [-8, 8], s0: 1.5, max: 2, at: x => [x ** 3], ok: true, en: 'Every ruler meets it once: <b>a function</b>.', ar: 'المسطرة بتقابله مرة واحدة في كل مكان: <b>دالة</b>.' },
    { n: 'circle', x: [-5.2, 5.2], y: [-2.6, 2.6], xt: [-4, -2, 2, 4], yt: [-2, 2], s0: 1, max: 4, at: x => Math.abs(x) > 2 ? [] : Math.abs(x) === 2 ? [0] : [Math.sqrt(4 - x * x), -Math.sqrt(4 - x * x)], ok: false, en: 'One bad ruler is enough: the circle is <b>not</b> a function.', ar: 'مسطرة واحدة وحشة كفاية: الدايرة <b>مش</b> دالة.' },
    { n: 'both roots', x: [-1.4, 4.4], y: [-2.6, 2.6], xt: [1, 2, 3, 4], yt: [-2, 2], s0: 2, min: -1, max: 4, at: x => x < 0 ? [] : x === 0 ? [0] : [Math.sqrt(x), -Math.sqrt(x)], ok: false, en: 'If “√x” means both roots, it is <b>not</b> a function.', ar: 'لو الجذر معناه الموجب والسالب مع بعض يبقى <b>مش</b> دالة.' },
    { n: '√x', x: [-1.4, 4.4], y: [-2.6, 2.6], xt: [1, 2, 3, 4], yt: [-2, 2], s0: 2, min: -1, max: 4, at: x => x < 0 ? [] : [Math.sqrt(x)], ok: true, en: 'Only the root that is positive or zero: <b>a function</b>.', ar: 'الجذر الموجب (أو الصفر) بس: كده <b>دالة</b>.' }];
  function Ruler({ ar }) {
    const [k, setK] = useState(1), [x, setX] = useState(1), w = RL[k], g = win(w.x, w.y, [8, 12, 272, 136]), h = w.at(x), up = v => w.at(v)[0], dn = v => w.at(v)[1], n = h.length;
    const el = k === 1 ? html`<ellipse cx=${g.X(0)} cy=${g.Y(0)} rx=${g.X(2) - g.X(0)} ry=${g.Y(0) - g.Y(2)} className="cav1-cv" />` : html`<${Curve} g=${g} f=${v => { const r = up(v); return r === undefined ? NaN : r; }} a=${k > 1 ? 0 : w.x[0]} b=${w.x[1]} />${k === 2 && html`<${Curve} g=${g} f=${v => v === 0 ? 0 : dn(v)} a=${0} b=${w.x[1]} />`}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav1-w" dir="ltr">
      <${Chips} items=${RL.map(r => r.n)} on=${k} pick=${j => { setK(j); setX(RL[j].s0); }} />
      <svg className="cav1-svg" viewBox="0 0 300 156" role="img" aria-label=${`A vertical line at x = ${x} meets the curve at ${n} points`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} />
        <${Clip} g=${g}>${el}</${Clip}><path d=${`M${g.X(x)} 10V150`} className="cav1-l2 cav1-ds" />${h.map((y, i) => html`<${Dot} key=${i} g=${g} x=${x} y=${y} c="var(--pen)" />`)}</svg>
      <${Slide} label="move the ruler: x" val=${num(x) + ' → ' + n + (n === 1 ? ' point' : ' points')} min=${w.min || -w.max} max=${w.max} step=${.5} v=${x} set=${setX} /></div></div>
      <${Cap} en=${(n > 1 ? `This x has <b>two</b> values of y: ${h.map(num2).join(' and ')}. ` : '') + w.en} ar=${(n > 1 ? 'الـ x دي ليها <b>قيمتين</b> للـ y. ' : '') + w.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 10: the domain is the shadow on the x-axis, the range is the shadow on the y-axis ── */
  const SH = [
    { t: tex`\sqrt x`, f: x => Math.sqrt(x), x: [-1.6, 6], y: [-.7, 2.8], xt: [1, 4], yt: [1, 2], d: [[0, INF, true, false]], r: [[0, INF, true, false]], ds: 'x ≥ 0', rs: 'y ≥ 0', s: [-1, 5.5], a: 4, en: 'A root never gives a negative number.', ar: 'الجذر عمره ما بيطلع سالب.' },
    { t: tex`2x^2-3x+5`, f: x => 2 * x * x - 3 * x + 5, x: [-1.8, 3.3], y: [-1.5, 15], xt: [-1, 1, 2, 3], yt: [5, 10], d: [[-INF, INF]], r: [[3.875, INF, true, false]], ds: 'ℝ', rs: 'y ≥ 3.875', s: [-1, 3], a: .75, en: 'The lowest output is <b>3.875</b>, at x = 0.75.', ar: 'أقل قيمة بتطلع <b>3.875</b> عند 0.75.' },
    { t: tex`\frac1x`, f: x => 1 / x, x: [-4.2, 4.2], y: [-3, 3], xt: [-2, 2], yt: [-2, 2], d: [[-INF, 0, false, false], [0, INF, false, false]], r: [[-INF, 0, false, false], [0, INF, false, false]], ds: 'x ≠ 0', rs: 'y ≠ 0', s: [-4, 4], a: 1, en: 'No x gives 0, so 0 is missing from the range too.', ar: 'مفيش x بتطلع صفر، فالصفر ناقص من الـ range كمان.' },
    { t: tex`\frac{1}{(x-2)^2}`, f: x => 1 / (x - 2) ** 2, x: [-1.2, 5.2], y: [-.6, 4.4], xt: [1, 2, 3, 4], yt: [1, 2, 3, 4], d: [[-INF, 2, false, false], [2, INF, false, false]], r: [[0, INF, false, false]], ds: 'x ≠ 2', rs: 'y > 0', s: [-1, 5], a: 1, en: 'x = 2 is an <b>asymptote</b>: approached, never reached.', ar: 'الخط عند 2 هو <b>asymptote</b>: الرسمة بتقرب منه وماتوصلوش.' }];
  function Range({ ar }) {
    const [k, setK] = useState(1), [x, setX] = useState(.75), w = SH[k], g = win(w.x, w.y, [16, 12, 264, 122]), ok = has(w.d, x), y = ok ? w.f(x) : NaN, seen = ok && y <= w.y[1] && y >= w.y[0];
    const cl = (v, a, b) => Math.max(a, Math.min(b, v)), ox = g.X(0), oy = g.Y(0);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav1-w" dir="ltr">
      <${Chips} items=${SH.map(r => r.t)} on=${k} pick=${j => { setK(j); setX(SH[j].a); }} />
      <svg className="cav1-svg" viewBox="0 0 300 142" role="img" aria-label=${`Graph with its domain ${w.ds} marked on the x-axis and its range ${w.rs} marked on the y-axis`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} />
        ${w.d.map(([a, b], i) => html`<path key=${'d' + i} d=${`M${g.X(cl(a, g.x0, g.x1))} ${oy}H${g.X(cl(b, g.x0, g.x1))}`} stroke="var(--ok)" strokeWidth="6" opacity=".75" />`)}<${Ends} X=${g.X} y=${oy} ps=${w.d} c="var(--ok)" r=${4.5} />
        ${w.r.map(([a, b], i) => html`<path key=${'r' + i} d=${`M${ox} ${g.Y(cl(a, g.y0, g.y1))}V${g.Y(cl(b, g.y0, g.y1))}`} stroke="var(--pen)" strokeWidth="6" opacity=".75" />`)}
        <${Clip} g=${g}>${w.d.map(([a, b], i) => html`<${Curve} key=${i} g=${g} f=${w.f} a=${Math.max(a, g.x0) + (isFinite(a) && k > 1 ? .02 : 0)} b=${Math.min(b, g.x1) - (isFinite(b) ? .02 : 0)} />`)}</${Clip}>
        ${seen && html`<g><path d=${`M${g.X(x)} ${oy}V${g.Y(y)}H${ox}`} className="cav1-ax cav1-ds" /><${Dot} g=${g} x=${x} y=${y} /></g>`}</svg>
      <div className="cav1-c3" style=${{ gridTemplateColumns: '1fr 1fr' }}><div style=${{ borderColor: 'var(--ok)' }}>domain, on the x-axis<b>${w.ds}</b></div><div style=${{ borderColor: 'var(--pen)' }}>range, on the y-axis<b>${w.rs}</b></div></div>
      <${Slide} label=${'input x = ' + num(x)} val=${ok ? 'output ' + num2(y) : 'not allowed'} min=${w.s[0]} max=${w.s[1]} step=${.25} v=${x} set=${setX} /></div></div>
      <${Cap} en=${w.en} ar=${w.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 5: one function, one condition, one picture ── */
  const CD = [
    { t: tex`\sqrt{x+2}`, ps: [[-2, INF, true, false]], tk: [-2, 0], r: [
      { s: 'What do I see? A root on top', f: texd`x+2\ge0`, en: 'A root may be 0, so the sign is <b>≥</b>.', ar: 'الجذر ينفع يبقى صفر، فالعلامة <b>أكبر من أو يساوي</b>.' },
      { s: 'Solve', f: texd`x\ge-2`, en: '−2 itself is allowed: √0 = 0.', ar: 'والـ <bdi dir="ltr">−2</bdi> نفسها مسموحة، لأن جذر الصفر صفر.' },
      { s: 'Domain', f: texd`[-2,\infty)`, en: 'Solid circle, square bracket.', ar: 'دايرة مقفولة وقوس مربع.' }] },
    { t: tex`\frac{2x}{x^2-4}`, ps: [[-INF, -2, false, false], [-2, 2, false, false], [2, INF, false, false]], tk: [-2, 0, 2], r: [
      { s: 'What do I see? A denominator', f: texd`x^2-4\neq0`, en: 'The bottom may not be 0. The top plays no part.', ar: 'المقام ماينفعش يبقى صفر. والبسط مالوش دعوة.' },
      { s: 'Solve', f: texd`x\neq\pm2`, en: '<b>Two</b> numbers: 2 and −2.', ar: 'رقمين مش واحد: 2 و <bdi dir="ltr">−2</bdi>.' },
      { s: 'Domain', f: texd`\mathbb{R}\setminus\{-2,2\}`, en: 'The whole line with two holes.', ar: 'الخط كله ما عدا خرمين.' }] },
    { t: tex`\frac{x^2}{\sqrt{3-x}}`, ps: [[-INF, 3, false, false]], tk: [0, 3], r: [
      { s: 'What do I see? A root in the denominator', f: texd`3-x>0`, en: 'Not negative <b>and</b> not 0, so the sign is <b>&gt;</b>.', ar: 'مش سالب <b>ومش صفر</b>، فالعلامة <b>أكبر من</b> بس.' },
      { s: 'Solve', f: texd`x<3`, en: '3 makes the denominator 0, so 3 is out.', ar: 'الـ 3 بتخلي المقام صفر، يبقى بره.' },
      { s: 'Domain', f: texd`(-\infty,3)`, en: 'Open circle, round bracket. This one came in the 2023/24 final.', ar: 'دايرة مفتوحة وقوس دائري. جه في فاينل <bdi dir="ltr">2023/24</bdi>.' }] },
    { t: tex`\sqrt{10-2x}`, ps: [[-INF, 5, false, true]], tk: [0, 5], r: [
      { s: 'What do I see? A root on top', f: texd`10-2x\ge0`, en: 'Same condition as every root: ≥ 0.', ar: 'نفس شرط أي جذر.' },
      { s: 'Solve: divide by −2, turn the sign', f: texd`-2x\ge-10\;\Rightarrow\;x\le5`, en: 'Dividing by a <b>negative</b> number turns ≥ into ≤.', ar: 'القسمة على رقم <b>سالب</b> بتقلب العلامة.' },
      { s: 'Domain', f: texd`(-\infty,5]`, en: 'Test x = 0: √10 exists, and 0 is inside.', ar: 'جرّب الصفر: جذر 10 موجود، والصفر جوه الفترة.' }] }];
  function CondIn({ d, ar }) {
    const [i, ctl] = useSteps(3, 3600);
    return html`<div className="fig-stage"><div className="cav1-w" dir="ltr"><div className="cav1-dv">${d.r.map((r, j) => html`<div key=${j} className=${j > i ? 'cav1-off' : j === i ? 'cav1-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div>
      <svg className="cav1-svg" viewBox="0 0 300 48" role="img" aria-label="The domain on the number line"><${NL} x0=${-6} x1=${7} y=${16} ps=${i > 1 ? d.ps : []} ticks=${d.tk} /></svg></div></div><${Cap} ...${d.r[i]} showAr=${ar} /><${Bar} steps=${d.r} i=${i} ctl=${ctl} />`;
  }
  function Condition({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav1-w cav1-tb" dir="ltr"><${Chips} items=${CD.map(d => d.t)} on=${k} pick=${setK} /></div><${CondIn} key=${k} d=${CD[k]} ar=${ar} /></figure>`; }

  /* ── section 6: the sign table. z = the zeros in order, bot = the zeros of the bottom, fs = the factors, t = one test number in each piece ── */
  const SG = [
    { t: tex`\frac{x-1}{x+2}\ge0`, z: [-2, 1], bot: [-2], fs: [['x − 1', x => x - 1], ['x + 2', x => x + 2]], ts: [-3, 0, 2], v: x => (x - 1) / (x + 2), plus: true, eq: true, sol: '(−∞, −2) ∪ [1, ∞)' },
    { t: tex`x^2+x-6>0`, z: [-3, 2], bot: [], fs: [['x + 3', x => x + 3], ['x − 2', x => x - 2]], ts: [-4, 0, 3], v: x => x * x + x - 6, plus: true, eq: false, sol: '(−∞, −3) ∪ (2, ∞)' },
    { t: tex`\frac{x^2-2x-8}{x-6}\ge0`, z: [-2, 4, 6], bot: [6], fs: [['x − 4', x => x - 4], ['x + 2', x => x + 2], ['x − 6', x => x - 6]], ts: [-3, 0, 5, 7], v: x => (x * x - 2 * x - 8) / (x - 6), plus: true, eq: true, sol: '[−2, 4] ∪ (6, ∞)' }];
  function SignIn({ d, ar }) {
    const n = d.ts.length, L = 64, W = 232 / n, H = 25, rows = d.fs.length, y0 = 30, yf = y0 + rows * H, neg = d.fs.map(f => d.ts.map(t => f[1](t) < 0)), good = d.ts.map(t => (d.v(t) > 0) === d.plus);
    const steps = [
      { en: 'Factor, then put the <b>zeros</b> in order: ' + d.z.map(num).join(', ') + '.' + (d.bot.length ? ` The zero of the bottom, ${num(d.bot[0])}, is red.` : ''), ar: 'حلل، وحط <b>الأصفار</b> بالترتيب.' + (d.bot.length ? ' والأحمر هو صفر المقام.' : '') },
      { en: 'Test one number in each piece: ' + d.ts.map(num).join(', ') + '. Write the sign of <b>each factor</b>.', ar: 'جرّب رقم من كل جزء، واكتب إشارة <b>كل قوس</b>.' },
      { en: 'Multiply the signs down each column. <b>Two minuses make a plus.</b>', ar: 'اضرب الإشارات في كل عمود. <b>سالب في سالب بموجب.</b>' },
      { en: `We need <b>plus</b>. ` + (d.eq ? 'A zero of the top is in, a zero of the bottom is <b>never</b> in.' : 'The sign is &gt;, so the zeros are out.'), ar: 'عايزين <b>الموجب</b>. ' + (d.eq ? 'صفر البسط داخل، وصفر المقام <b>عمره</b> ما يدخل.' : 'والعلامة أكبر من بس، فالأصفار بره.') }];
    const [i, ctl] = useSteps(4, 4000), X = j => L + j * W;
    return html`<div className="fig-stage"><div className="cav1-w" dir="ltr"><svg className="cav1-svg" viewBox=${`0 0 300 ${yf + H + 6}`} role="img" aria-label="Sign table">
        ${i > 2 && good.map((g, j) => g && html`<rect key=${j} x=${X(j) + 2} y=${yf + 2} width=${W - 4} height=${H - 2} rx="5" fill="color-mix(in srgb, var(--ok) 22%, var(--paper))" stroke="var(--ok)" />`)}
        ${d.fs.map((f, r) => html`<text key=${r} x="4" y=${y0 + r * H + 18}>${f[0]}</text>`)}<text x="4" y=${yf + 18} className="cav1-tk">result</text>
        ${Array.from({ length: rows + 1 }, (_, r) => html`<path key=${r} d=${`M2 ${y0 + r * H}H298`} className=${r === rows ? 'cav1-ax' : 'cav1-gr'} />`)}<path d=${`M${L} ${y0}V${yf + H}`} className="cav1-ax" />
        ${d.z.map((z, j) => html`<g key=${j}><path d=${`M${X(j + 1)} ${y0 - 6}V${yf + H}`} className="cav1-ax cav1-ds" /><text x=${X(j + 1)} y=${y0 - 11} textAnchor="middle" className=${d.bot.includes(z) ? 'cav1-tr' : 'cav1-tk'}>${num(z)}</text>
          ${i > 2 && html`<circle cx=${X(j + 1)} cy=${yf + 13} r="5" fill=${d.eq && !d.bot.includes(z) ? 'var(--ok)' : 'var(--paper)'} stroke=${d.bot.includes(z) ? 'var(--pen)' : 'var(--ok)'} strokeWidth="2.4" />`}</g>`)}
        ${i > 0 && neg.map((row, r) => row.map((m, j) => html`<text key=${r + '-' + j} x=${X(j) + W / 2} y=${y0 + r * H + 18} textAnchor="middle" className=${m ? 'cav1-tr' : 'cav1-to'}>${m ? '−' : '+'}</text>`))}
        ${i > 1 && d.ts.map((t, j) => html`<text key=${j} x=${X(j) + W / 2} y=${yf + 18} textAnchor="middle" className=${d.v(t) < 0 ? 'cav1-tr' : 'cav1-to'}>${d.v(t) < 0 ? '−' : '+'}</text>`)}</svg>
      <p className="cav1-eq" style=${{ minHeight: '26px' }}>${i > 2 ? html`<span className="cav1-big">${d.sol}</span>` : i === 1 ? html`<small>test x = ${d.ts.map(num).join(', ')}</small>` : ''}</p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Signs({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav1-w cav1-tb" dir="ltr"><${Chips} items=${SG.map(d => d.t)} on=${k} pick=${setK} /></div><${SignIn} key=${k} d=${SG[k]} ar=${ar} /></figure>`; }

  /* ── section 8: Example 1.23, two domains one under the other ── */
  const N1 = [[-INF, INF]], OV = [
    { f: tex`\sqrt{4-x}+\frac{2}{x+1}`, a: [[-INF, 4, false, true]], b: [[-INF, -1, false, false], [-1, INF, false, false]], c: [[-INF, -1, false, false], [-1, 4, false, true]], tk: [-1, 4], s: '(−∞, 4] without −1', en: 'The hole at −1 stays a hole. This one came in two finals.', ar: 'الخرم عند <bdi dir="ltr">−1</bdi> بيفضل خرم. المثال ده جه في فاينالين.' },
    { f: tex`\frac{2-x}{3+x}-\frac{x+5}{\sqrt{x^2+2x-3}}`, a: [[-INF, -3, false, false], [-3, INF, false, false]], b: [[-INF, -3, false, false], [1, INF, false, false]], c: [[-INF, -3, false, false], [1, INF, false, false]], tk: [-3, 1], s: '(−∞, −3) ∪ (1, ∞)', en: '−3 is already outside D₂, so the answer is D₂ itself.', ar: 'الـ <bdi dir="ltr">−3</bdi> أصلًا بره التانية، فالإجابة هي التانية نفسها.' },
    { f: tex`\sqrt{3-2x-x^2}+\sqrt{x^2+3x+2}`, a: [[-3, 1, true, true]], b: [[-INF, -2, false, true], [-1, INF, true, false]], c: [[-3, -2, true, true], [-1, 1, true, true]], tk: [-3, -2, -1, 1], s: '[−3, −2] ∪ [−1, 1]', en: 'D₂ has a gap from −2 to −1, and it cuts D₁ in two.', ar: 'التانية فيها فجوة، والفجوة دي قسمت الأولى نصين.' },
    { f: tex`\sqrt{9+x^2}-\sqrt{9-x^2}`, a: N1, b: [[-3, 3, true, true]], c: [[-3, 3, true, true]], tk: [-3, 3], s: '[−3, 3]', en: '9 + x² is always positive, so D₁ is all of ℝ.', ar: 'الجذر الأول اللي جواه موجب دايمًا، فمالوش أي شرط.' }];
  function Overlap({ ar }) {
    const [k, setK] = useState(2), [x, setX] = useState(-1.5), d = OV[k], X = v => 38 + (v + 6) / 12 * 250, A = has(d.a, x), B = has(d.b, x), R = [['D₁', d.a, 'var(--cak)', A], ['D₂', d.b, 'var(--cak)', B], ['both', d.c, 'var(--ok)', A && B]];
    return html`<figure className="fig"><div className="fig-stage"><div className="cav1-w" dir="ltr">
      <${Chips} items=${['(1)', '(2)', '(3)', '(4)']} on=${k} pick=${j => setK(j)} /><p className="cav1-fn">${T(d.f)}</p>
      <svg className="cav1-svg" viewBox="0 0 300 120" role="img" aria-label=${`Two domains and their overlap ${d.s}`}><path d=${`M${X(x)} 4V100`} className="cav1-ax cav1-ds" />
        ${R.map(([n, ps, c, on], j) => html`<g key=${j}><text x="0" y=${23 + 36 * j} className=${j === 2 ? 'cav1-to' : 'cav1-tk'} style=${{ fontSize: '14px' }}>${n}</text><${NL} x0=${-6} x1=${6} l=${38} w=${250} y=${18 + 36 * j} ps=${ps} c=${c} ticks=${j === 2 ? d.tk : []} /><circle cx=${X(x)} cy=${18 + 36 * j} r="4" fill=${on ? 'var(--ink)' : 'var(--pen)'} /></g>`)}</svg>
      <p className="cav1-eq"><span className="cav1-big">${d.s}</span></p>
      <${Slide} label=${'x = ' + num(x)} val=${html`<span style=${{ color: A && B ? 'var(--ok)' : 'var(--pen)' }}>${A && B ? 'in both: allowed' : !A && !B ? 'out of both' : A ? 'D₂ says no' : 'D₁ says no'}</span>`} min=${-6} max=${6} step=${.5} v=${x} set=${setX} /></div></div>
      <${Cap} en=${d.en} ar=${d.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 12: two machines in a row, f = 2/(x-3) and g = 1/(x+2) ── */
  const MF = { f: { t: tex`\frac{2}{x-3}`, v: x => Math.abs(x - 3) < 1e-9 ? null : 2 / (x - 3), bad: '3' }, g: { t: tex`\frac{1}{x+2}`, v: x => Math.abs(x + 2) < 1e-9 ? null : 1 / (x + 2), bad: '−2' } };
  const IN = [-2, -5 / 3, 1, 2, 3];
  function ChainIn({ o, x, ar }) {
    const [p, q] = o ? ['f', 'g'] : ['g', 'f'], mid = MF[p].v(x), out = mid === null ? null : MF[q].v(mid), nm = `${q}(${p}(x))`;
    const steps = [
      { en: `<b>${nm}</b>: ${p} is written inside, so <b>${p} works first</b>.`, ar: `الدالة ${p} مكتوبة جوه، يبقى <b>هي اللي بتشتغل الأول</b>.` },
      mid === null ? { en: `${p} divides by 0 here. This x is <b>not</b> in the domain of ${p}, so the chain stops.`, ar: `الدالة ${p} بتقسم على صفر هنا. الـ x دي <b>ممنوعة</b> والسلسلة وقفت.` } : { en: `${p} gives ${fr(mid).replace(/[{}]/g, '')}. That number is the input of ${q}.`, ar: `الناتج ده هو اللي داخل على ${q}.` },
      mid === null ? { en: 'No middle number, so no output.', ar: 'مفيش رقم في النص، يبقى مفيش ناتج.' } : out === null ? { en: `x was fine for ${p}, but ${q} does not accept ${fr(mid).replace(/[{}]/g, '')}. <b>Second condition</b> of the domain!`, ar: `الـ x نفعت مع ${p}، بس ${q} مش بتقبل الناتج. وده <b>الشرط التاني</b> في الـ domain.` } : { en: `So ${nm} at x = ${fr(x).replace(/[{}]/g, '')} is <b>${fr(out).replace(/[{}]/g, '')}</b>.`, ar: 'وده الناتج النهائي. جرّب تبدّل الترتيب وشوف هيطلع نفسه ولا لأ.' }];
    const [i, ctl] = useSteps(3, 3000), bx = (n, on, bad) => html`<div className=${'cav1-bx' + (bad ? ' cav1-br' : on ? ' cav1-on' : '')}><small>${n}</small>${T(MF[n].t)}</div>`, val = (v, on) => html`<div className=${on ? '' : 'cav1-off'}>${v === null ? html`<b className="cav1-no">✗</b>` : M(fr(v))}</div>`;
    return html`<div className="cav1-w" style=${{ padding: '0 14px 4px' }} dir="ltr"><div className="cav1-mc">${val(x, true)}${bx(p, i === 1, i > 0 && mid === null)}${val(mid, i > 0)}${bx(q, i === 2 && mid !== null, i > 1 && mid !== null && out === null)}${val(out, i > 1)}</div>
      <p className="cav1-eq">${T(o ? tex`g(f(x))=\frac{x-3}{2x-4}` : tex`f(g(x))=\frac{2x+4}{-3x-5}`)}</p></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Compose({ ar }) {
    const [o, setO] = useState(0), [j, setJ] = useState(2);
    return html`<figure className="fig"><div className="cav1-w cav1-tb" dir="ltr"><${Chips} items=${['f(g(x))', 'g(f(x))']} on=${o} pick=${setO} />
      <div className="cav1-ch">${IN.map((v, i) => html`<button key=${i} aria-pressed=${String(i === j)} onClick=${() => setJ(i)}>${M('x = ' + fr(v))}</button>`)}</div></div><${ChainIn} key=${o + '-' + j} o=${o} x=${IN[j]} ar=${ar} /></figure>`;
  }

  /* ── section 13: where a parabola and a line meet; the line y = x + b moves ── */
  function Meet({ ar }) {
    const [b, setB] = useState(-9), g = win([-1.5, 12], [-22, 14], [8, 12, 268, 142]), D = 85 + 4 * b, r = D > 0 ? [(11 - Math.sqrt(D)) / 2, (11 + Math.sqrt(D)) / 2] : D === 0 ? [5.5] : [], n = r.length, pt = x => `(${num2(x).replace('≈ ', '')}, ${num2(x + b).replace('≈ ', '')})`, near = r.some(x => num2(x)[0] === '≈');
    return html`<figure className="fig"><div className="fig-stage"><div className="cav1-w" dir="ltr">
      <div className="cav1-ch">${[[-9, 'the slide'], [-21.25, 'touching'], [-23, 'too low']].map(([v, s]) => html`<button key=${v} aria-pressed=${String(b === v)} onClick=${() => setB(v)}>${s}</button>`)}</div>
      <svg className="cav1-svg" viewBox="0 0 300 162" role="img" aria-label=${`The parabola and the line y = x ${b < 0 ? 'minus' : 'plus'} ${Math.abs(b)} meet at ${n} points`}><${Axes} g=${g} xt=${[2, 4, 6, 8, 10]} yt=${[-20, -10, 10]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${x => x * x - 10 * x + 9} /><${Curve} g=${g} f=${x => x + b} c="cav1-l2" /></${Clip}>${r.map(x => html`<${Dot} key=${x} g=${g} x=${x} y=${x + b} c="var(--ok)" />`)}</svg>
      <p className="cav1-eq">${T(tex`x^2-10x+9`)} = ${M(lin(1, b, num))}<br/><small>${n === 0 ? 'no real x: no point' : (near ? '≈ ' : '') + r.map(pt).join(' and ')}</small></p>
      <${Slide} label="slide the line; b² − 4ac =" val=${num(D)} min=${-24} max=${0} step=${.25} v=${b} set=${setB} /></div></div>
      <${Cap} en=${n === 2 ? 'b² − 4ac is positive: <b>two</b> points. The two graphs have the same x <b>and</b> the same y there.' : n === 1 ? 'b² − 4ac = 0: exactly <b>one</b> point. The line only touches.' : 'b² − 4ac is negative: the line passes below. <b>No</b> point.'}
        ar=${n === 2 ? 'المقدار تحت الجذر موجب: <b>نقطتين</b>. نفس x ونفس y في الرسمتين.' : n === 1 ? 'المقدار تحت الجذر صفر: <b>نقطة واحدة</b>، الخط لامس بس.' : 'المقدار تحت الجذر سالب: الخط معدّي من تحت و<b>مفيش</b> تقاطع.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-interval': Interval, 'ca-evaluate': Evaluate, 'ca-ruler': Ruler, 'ca-range': Range, 'ca-condition': Condition, 'ca-signs': Signs, 'ca-overlap': Overlap, 'ca-compose': Compose, 'ca-meet': Meet });
})();

/* ── part L2 ── */
// Calculus visuals, Lecture 2 (inverse, even and odd functions, limits): the mirror y = x, the horizontal line test, undoing the algebra, harder inverses,
// which half and which sign, exponential and logarithm, f(x) against f(-x), coming closer to a point, one-sided limits from a graph, factor and cancel.
// Every curve is drawn from the function itself; the examples and their numbers are the book's and the lecture's. Our own variations say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.cav2-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav2-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav2-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav2-svg text.cav2-mu{ fill:var(--graphite); font-size:14.5px; } .cav2-svg text.cav2-tk{ fill:var(--cak); font-weight:700; } .cav2-svg text.cav2-tr{ fill:var(--pen); font-weight:700; } .cav2-svg text.cav2-to{ fill:var(--ok); font-weight:700; }
.cav2-svg text.cav2-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav2-svg text.cav2-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav2-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav2-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav2-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav2-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav2-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav2-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav2-ds{ stroke-dasharray:6 5; }
.cav2-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav2-eq small{ font-size:.84rem; color:var(--graphite); }
.cav2-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav2-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav2-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav2-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav2-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav2-ch math{ font-size:1em; }
.cav2-c2{ display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-top:6px; }
.cav2-c2 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav2-c2 b{ display:block; font-size:1rem; }
.cav2-tb{ padding:12px 14px 2px; }
.cav2-dv{ display:grid; gap:5px; }
.cav2-dv > div{ display:grid; grid-template-columns:84px minmax(0,1fr); gap:6px; align-items:center; min-height:38px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:2px 6px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav2-dv > div.cav2-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav2-dv > div.cav2-off{ opacity:0; }
.cav2-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); }
.cav2-dv > div > span{ display:block; text-align:center; } .cav2-dv math.tml-display{ margin:0; font-size:1.02em; overflow:hidden; }
@media (prefers-reduced-motion: reduce){ .cav2-dv > div{ transition:none; } }
`;
  if (!document.getElementById('cav2-css')) { const s = document.createElement('style'); s.id = 'cav2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav2-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav2-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav2-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav2-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav2-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav2-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav2-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav2-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav2-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav2-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav2-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav2-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  /* ── section 1: switch every point, the graph is mirrored in y = x ── */
  const cb = v => v < 0 ? -Math.pow(-v, 1 / 3) : Math.pow(v, 1 / 3);
  const MR = [
    { n: '3x − 4', f: x => 3 * x - 4, xs: [-8, 9.6], ys: [-5, 6], t: [-4, 4], a: 3, min: 0, max: 3.2, step: .1, en: 'The lecture example: f(3) = 5, so the inverse sends 5 back to 3.', ar: 'مثال المحاضرة: f بتودّي 3 لـ 5، والعكسية بترجّع 5 لـ 3.' },
    { n: '°C to °F', f: x => 1.8 * x + 32, xs: [-60, 148], ys: [-30, 100], t: [50, 100], a: 26, min: -30, max: 36, step: 1, en: 'F = 9/5 C + 32 and C = 5/9 (F − 32) undo each other.', ar: 'معادلتين كل واحدة بترجّع اللي التانية عملته.' },
    { n: 'x²', f: x => x * x, xs: [-4.6, 6.6], ys: [-2.5, 4.5], t: [-2, 2, 4], a: 2, min: -2, max: 2, step: .1, en: 'x and −x give the same y. After switching, one x has <b>two</b> answers: not a function.', ar: 'كل رقم وسالبه ليهم نفس y. بعد التبديل بقى للـ x الواحدة <b>إجابتين</b>: مش دالة.' },
    { n: 'x³', f: x => x ** 3, xs: [-6.4, 6.4], ys: [-4, 4], t: [-2, 2], a: 1.5, min: -1.5, max: 1.5, step: .1, en: 'Every y comes from one x only, so the inverse is a function: the cube root.', ar: 'كل y جاية من x واحدة بس، فالعكسية دالة: الجذر التكعيبي.' }];
  const Diag = ({ g }) => html`<path d=${g.path(x => x)} className="cav2-gr cav2-ds" style=${{ stroke: 'var(--graphite)' }} />`;
  // the curve with x and y switched, drawn from the function itself
  const Inv = ({ g, f, a, b, c = 'cav2-l2' }) => { let d = ''; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) continue; d += (d ? 'L' : 'M') + Math.max(-900, Math.min(1300, g.X(y))).toFixed(2) + ' ' + g.Y(x).toFixed(2); } return html`<path d=${d} className=${c} />`; };
  function Mirror({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(3), w = MR[k], g = win(w.xs, w.ys, [8, 12, 272, 170]), y = r5(w.f(a)), pick = j => { setK(j); setA(MR[j].a); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${MR.map(m => m.n)} on=${k} pick=${pick} />
      <svg className="cav2-svg" viewBox="0 0 300 188" role="img" aria-label=${`The graph of ${w.n} and its mirror image in the line y = x`}><${Axes} g=${g} xt=${w.t} yt=${w.t} />
        <${Clip} g=${g}><${Diag} g=${g} /><${Curve} g=${g} f=${w.f} /><${Inv} g=${g} f=${w.f} a=${w.ys[0]} b=${w.ys[1]} />
          <path d=${`M${g.X(a)} ${g.Y(y)}L${g.X(y)} ${g.Y(a)}`} className="cav2-ax cav2-ds" /></${Clip}>
        <${Dot} g=${g} x=${a} y=${y} /><${Dot} g=${g} x=${y} y=${a} c="var(--pen)" /></svg>
      <div className="cav2-c2"><div style=${{ borderColor: 'var(--cak)' }}>point of f<b>(${num(a)}, ${num(y)})</b></div><div style=${{ borderColor: 'var(--pen)' }}>switched<b>(${num(y)}, ${num(a)})</b></div></div>
      <${Slide} label="move the point: x" val=${num(a)} min=${w.min} max=${w.max} step=${w.step} v=${a} set=${v => setA(r5(v))} /></div></div>
      <${Cap} en=${w.en + ' The dashed line is y = x.'} ar=${w.ar + ' والخط المتقطع هو المراية <bdi dir="ltr">y = x</bdi>.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 2: the horizontal line test ── */
  const SET = [[1, 4], [3, 5], [7, 2], [12, 4]];
  const HL = [
    { n: 'x²', f: x => x * x, xs: [-3.2, 3.2], ys: [-1.4, 5], xt: [-2, 2], yt: [2, 4], c: 2.25, min: -1, max: 4, step: .25, hit: c => c < 0 ? [] : c === 0 ? [0] : [-Math.sqrt(c), Math.sqrt(c)], v: 0 },
    { n: 'x³', f: x => x ** 3, xs: [-3.2, 3.2], ys: [-4.6, 5], xt: [-2, 2], yt: [-4, 4], c: 1, min: -4, max: 4, step: .5, hit: c => [cb(c)], v: 1 },
    { n: 'x², x ≥ 0', f: x => x * x, from: 0, xs: [-3.2, 3.2], ys: [-1.4, 5], xt: [-2, 2], yt: [2, 4], c: 2.25, min: -1, max: 4, step: .25, hit: c => c < 0 ? [] : [Math.sqrt(c)], v: 1 },
    { n: '4 points', xs: [-.6, 13], ys: [-.8, 6.4], xt: [1, 3, 7, 12], yt: [2, 4, 5], c: 4, min: 0, max: 6, step: 1, hit: c => SET.filter(p => p[1] === c).map(p => p[0]), v: 0 }];
  function HLine({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(2.25), w = HL[k], g = win(w.xs, w.ys, [8, 12, 272, 150]), P = w.hit(c), pick = j => { setK(j); setC(HL[j].c); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${HL.map(m => m.n)} on=${k} pick=${pick} />
      <svg className="cav2-svg" viewBox="0 0 300 182" role="img" aria-label=${`The horizontal line y = ${c} meets the graph in ${P.length} points`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} />
        <${Clip} g=${g}>${w.f && html`<${Curve} g=${g} f=${w.f} a=${w.from} />`}<path d=${`M8 ${g.Y(c)}H280`} className="cav2-l2" /></${Clip}>
        ${!w.f && SET.map(p => html`<${Dot} key=${p[0]} g=${g} x=${p[0]} y=${p[1]} />`)}${w.from === 0 && html`<${Dot} g=${g} x=${0} y=${0} />`}
        ${P.map(x => html`<${Dot} key=${'h' + x} g=${g} x=${x} y=${c} c="var(--pen)" r=${6.5} />`)}</svg>
      <p className="cav2-eq">${M('y = ' + num(c))} <small>meets the graph in <b>${P.length}</b> point${P.length === 1 ? '' : 's'}</small></p>
      <${Slide} label="height of the horizontal line" val=${num(c)} min=${w.min} max=${w.max} step=${w.step} v=${c} set=${setC} /></div></div>
      <${Cap} en=${(P.length > 1 ? '<b>Two points at one height:</b> this y comes from two x values. One such line is enough to fail.' : w.v ? '<b>Never more than one point:</b> one-to-one, so the inverse is a function.' : 'This line is harmless. Move it and look for a height with two points.')}
        ar=${(P.length > 1 ? '<b>نقطتين على نفس الارتفاع:</b> الـ y دي جاية من قيمتين x. خط واحد زي ده كفاية عشان تسقط.' : w.v ? '<b>عمرها ما تزيد عن نقطة:</b> يبقى one-to-one والعكسية دالة.' : 'الخط ده مفيش منه مشكلة. حرّكه ودوّر على ارتفاع فيه نقطتين.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* worked lines that appear one by one: { small label, formula, en, ar } */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200);
    return html`<div className="fig-stage"><div className="cav2-w" dir="ltr"><div className="cav2-dv">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'cav2-off' : j === i ? 'cav2-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav2-w cav2-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };

  /* ── section 3: undo the algebra, from the outside to the inside ── */
  const UN = [[
    { s: 'Switch x and y', f: texd`x=-\tfrac54y-2`, en: 'Every x becomes y, and y becomes x.', ar: 'كل x بقت y، والـ y بقت x.' },
    { s: 'Collect the y term', f: texd`\tfrac54y=-x-2`, en: 'Move the y term to one side, so it becomes positive.', ar: 'انقل حد الـ y لناحية لوحده، فبقى موجب.' },
    { s: 'Times 4/5', f: texd`y=\tfrac45(-x-2)`, en: 'To undo 5/4, multiply by the fraction turned over. It multiplies the <b>whole</b> bracket.', ar: 'عشان تفك الكسر اضرب في مقلوبه، والضرب على القوس <b>كله</b>.' },
    { s: 'Name it', f: texd`f^{-1}(x)=\frac{-4x-8}{5}`, en: 'Check: f(0) = −2, and the inverse at −2 is 0.', ar: 'اتأكد: الدالة بتودّي 0 لـ <bdi dir="ltr">−2</bdi>، والعكسية بترجّعها 0.' }], [
    { s: 'Switch x and y', f: texd`x=(y-1)^2`, en: 'The square is on the <b>outside</b>, so it goes first.', ar: 'التربيع هو اللي <b>بره</b>، فبنفكه الأول.' },
    { s: 'Square root', f: texd`y-1=\pm\sqrt x`, en: 'Undoing an even power: you must write <b>±</b>.', ar: 'وإنت بتفك أس زوجي لازم تكتب <b>±</b>.' },
    { s: 'Add 1', f: texd`y=\pm\sqrt x+1`, en: 'Two answers for one x: a sideways parabola, <b>not a function</b>.', ar: 'إجابتين لنفس x: قطع مكافئ نايم على جنبه، <b>مش دالة</b>.' }], [
    { s: 'Switch x and y', f: texd`x=\sqrt{y+3}`, en: 'A root is never negative, so here <b>x ≥ 0</b>. Remember that.', ar: 'الجذر عمره ما يطلع سالب، يبقى هنا <b>x أكبر من أو تساوي صفر</b>. افتكرها.' },
    { s: 'Square both sides', f: texd`x^2=y+3`, en: 'Squaring removes the root.', ar: 'التربيع بيشيل الجذر.' },
    { s: 'Subtract 3', f: texd`y=x^2-3`, en: 'This alone is a whole parabola: too much.', ar: 'لوحدها كده قطع مكافئ كامل، ودي زيادة عن المطلوب.' },
    { s: 'Add the condition', f: texd`f^{-1}(x)=x^2-3,\ x\ge0`, en: 'The condition is <b>part of the answer</b>: it is the range of the original.', ar: 'الشرط <b>جزء من الإجابة</b>: هو الـ range بتاع الدالة الأصلية.' }]];
  const Undo = ({ ar }) => html`<${Tabbed} tabs=${[tex`-\frac54x-2`, tex`(x-1)^2`, tex`\sqrt{x+3}`]} sets=${UN} ar=${ar} />`;

  /* ── section 4: complete the square, collect y, invert each piece ── */
  const HD = [[
    { s: 'Half of −12, squared', f: texd`y=(x-6)^2+20-36`, en: 'Half of −12 is −6, and its square is 36: add it inside, take it away outside.', ar: 'نص الـ <bdi dir="ltr">−12</bdi> هو <bdi dir="ltr">−6</bdi> ومربعه 36: زوّده جوه واطرحه بره.' },
    { s: 'One square', f: texd`y=(x-6)^2-16`, en: 'Now x appears only <b>once</b>, so it can be undone.', ar: 'دلوقتي x ظاهرة <b>مرة واحدة</b>، فينفع نفكها.' },
    { s: 'Switch, add 16', f: texd`x+16=(y-6)^2`, en: 'Switch x and y, then undo from the outside.', ar: 'بدّل، وبعدها فك من بره.' },
    { s: 'Root, add 6', f: texd`y=\pm\sqrt{x+16}+6`, en: 'Not a function, because of the ±.', ar: 'مش دالة بسبب الـ ±.' },
    { s: 'Only x ≥ 6', f: texd`f^{-1}(x)=\sqrt{x+16}+6`, en: 'Use half of the parabola and keep the plus: domain [−16, ∞), range [6, ∞).', ar: 'خد نص القطع المكافئ والموجب بس: الـ domain هو <bdi dir="ltr">[−16, ∞)</bdi> والـ range هو <bdi dir="ltr">[6, ∞)</bdi>.' }], [
    { s: 'Switch, multiply', f: texd`x(y+3)=2y-5`, en: 'Switch x and y, then multiply by the denominator.', ar: 'بدّل، وبعدها اضرب في المقام.' },
    { s: 'Open the bracket', f: texd`xy+3x=2y-5`, en: 'y is in two places. Do not divide yet.', ar: 'الـ y في مكانين. ماتقسمش لسه.' },
    { s: 'y terms together', f: texd`3x+5=2y-xy`, en: 'The −5 crosses over and becomes <b>+5</b>. The book loses this sign ‡.', ar: 'الـ 5 نقلت بإشارة <b>موجبة</b>. والكتاب ضيّع الإشارة دي ‡.' },
    { s: 'y in common', f: texd`3x+5=y(2-x)`, en: 'This is the key move: now y appears once.', ar: 'دي أهم حركة: خد y عامل مشترك فبقت مرة واحدة.' },
    { s: 'Divide', f: texd`f^{-1}(x)=\frac{3x+5}{2-x}`, en: 'f(0) = −5/3, and this gives 0 at −5/3. ✓', ar: 'اتأكد: الدالة عند 0 بـ <bdi dir="ltr">−5/3</bdi>، والعكسية عندها بصفر ✓' }], [
    { s: 'Piece 1: x − 2', f: texd`y=x+2`, en: 'Undo −2 with +2.', ar: 'فك الطرح بالجمع.' },
    { s: 'Its new condition', f: texd`x\le-2\ \Rightarrow\ y\le-4`, en: 'The <b>outputs</b> of piece 1 are ≤ −4. They are the inputs of the inverse.', ar: '<b>نواتج</b> الجزء الأول من <bdi dir="ltr">−4</bdi> وأقل، ودي اللي بتدخل العكسية.' },
    { s: 'Piece 2: (x + 1)³', f: texd`y=\sqrt[3]x-1`, en: 'Cube root first, then subtract 1. An odd root has no ±.', ar: 'الجذر التكعيبي الأول، وبعدها اطرح 1. والجذر الفردي مالوش ±.' },
    { s: 'Its new condition', f: texd`x\gt-2\ \Rightarrow\ y\gt-1`, en: 'Outputs above −1. So the inverse has a gap between −4 and −1.', ar: 'نواتجه أكبر من <bdi dir="ltr">−1</bdi>. يعني العكسية فيها فجوة من <bdi dir="ltr">−4</bdi> لحد <bdi dir="ltr">−1</bdi>.' }]];
  const Harder = ({ ar }) => html`<${Tabbed} tabs=${['x² − 12x + 20', tex`\frac{2x-5}{x+3}`, 'two pieces']} sets=${HD} ar=${ar} />`;

  /* ── section 6: which half of the parabola, which sign of the root ── */
  const HF = [
    { t: '(x + 2)² − 3', f: x => (x + 2) ** 2 - 3, v: -2, cut: [-2, -2], open: true, xs: [-7, 7.4], ys: [-5, 4], tk: [-4, 4], given: 1, dom: ['(−3, ∞)', '(−3, ∞)'], c: ['x < −2', 'x > −2'], r: ['(−∞, −2)', '(−2, ∞)'], i: [tex`f^{-1}(x)=-\sqrt{x+3}-2`, tex`f^{-1}(x)=\sqrt{x+3}-2`] },
    { t: '(x − 2)² − 1', f: x => (x - 2) ** 2 - 1, v: 2, cut: [2, 2], xs: [-4, 8.8], ys: [-2, 6], tk: [2, 4], given: 1, dom: ['[−1, ∞)', '[−1, ∞)'], c: ['x ≤ 2', 'x ≥ 2'], r: ['(−∞, 2]', '[2, ∞)'], i: [tex`f^{-1}(x)=-\sqrt{x+1}+2`, tex`f^{-1}(x)=\sqrt{x+1}+2`] },
    { t: 'x² + 3', f: x => x * x + 3, v: 0, cut: [-2, 2], xs: [-9, 16.6], ys: [-5, 11], tk: [-4, 4, 8], given: 0, dom: ['[7, ∞)', '[7, ∞)'], c: ['x ≤ −2', 'x ≥ 2'], r: ['(−∞, −2]', '[2, ∞)'], i: [tex`f^{-1}(x)=-\sqrt{x-3}`, tex`f^{-1}(x)=\sqrt{x-3}`] }];
  const Ring = ({ g, x, y, c = 'var(--cak)' }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r="5" fill="var(--paper)" stroke=${c} strokeWidth="2.4" />`;
  function Half({ ar }) {
    const [k, setK] = useState(0), [s, setS] = useState(1), w = HF[k], g = win(w.xs, w.ys, [8, 12, 272, 170]), c = w.cut[s], far = s ? 20 : -20, P = w.open ? Ring : Dot, pick = j => { setK(j); setS(HF[j].given); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${HF.map(h => h.t)} on=${k} pick=${pick} />
      <svg className="cav2-svg" viewBox="0 0 300 188" role="img" aria-label=${`${w.t} for ${w.c[s]} and its inverse, mirrored in y = x`}><${Axes} g=${g} xt=${w.tk} yt=${w.tk} />
        <${Clip} g=${g}><${Diag} g=${g} /><g opacity=".32"><${Curve} g=${g} f=${w.f} c="cav2-cv cav2-ds" /><${Inv} g=${g} f=${w.f} a=${-12} b=${14} c="cav2-l2 cav2-ds" /></g>
          <${Curve} g=${g} f=${w.f} a=${Math.min(c, far)} b=${Math.max(c, far)} /><${Inv} g=${g} f=${w.f} a=${Math.min(c, far)} b=${Math.max(c, far)} /></${Clip}>
        <${P} g=${g} x=${c} y=${w.f(c)} /><${P} g=${g} x=${w.f(c)} y=${c} c="var(--pen)" /></svg>
      <${Chips} items=${w.c.map((x, j) => (j === w.given ? '<b>' + x + '</b>' : x).replace(' < ', ' &lt; '))} on=${s} pick=${setS} />
      <p className="cav2-eq" style=${{ marginTop: 0 }}>${T(w.i[s])}<br/><small>domain ${w.dom[s]}, range ${w.r[s]}</small></p></div></div>
      <${Cap} en=${(s ? 'You keep the right half, so the inverse needs the <b>plus</b>.' : 'You keep the left half, so the inverse needs the <b>minus</b>.') + (s === w.given ? ' This is the book example.' : ' (Our variation.)')}
        ar=${(s ? 'سبنا النص اليمين، يبقى العكسية <b>بالموجب</b>.' : 'سبنا النص الشمال، يبقى العكسية <b>بالسالب</b>.') + (s === w.given ? ' وده مثال الكتاب.' : ' (تجربة من عندنا.)')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 7: exponential and logarithm, and what happens to the asymptote ── */
  const EL = [
    { t: tex`2^x`, l: '2 to the x', f: x => 2 ** x, xs: [-7, 9], ys: [-4, 6], tk: [-2, 2, 4], h: 0, a: 1, min: -3, max: 2.5, i: tex`f^{-1}(x)=\log_2x`, en: 'Asymptote y = 0 becomes x = 0. The point (0, 1) becomes (1, 0).', ar: 'خط التقارب <bdi dir="ltr">y = 0</bdi> بقى <bdi dir="ltr">x = 0</bdi>. والنقطة <bdi dir="ltr">(0, 1)</bdi> بقت <bdi dir="ltr">(1, 0)</bdi>.' },
    { t: tex`3^{x-3}+2`, l: '3 to the (x minus 3), plus 2', f: x => 3 ** (x - 3) + 2, xs: [-5, 11], ys: [-2, 8], tk: [-2, 2, 4, 6], h: 2, a: 4, min: 0, max: 4.5, i: tex`f^{-1}(x)=\log_3(x-2)+3`, en: 'Shifted 3 right and 2 up. The asymptote y = 2 becomes x = 2.', ar: 'متزحلقة 3 يمين و 2 فوق. وخط التقارب <bdi dir="ltr">y = 2</bdi> بقى <bdi dir="ltr">x = 2</bdi>.' },
    { t: tex`2\ln(3x+6)`, l: '2 ln(3x + 6)', f: x => x > -2 ? 2 * Math.log(3 * x + 6) : NaN, xs: [-8, 8], ys: [-5, 5], tk: [-4, 4], v: -2, a: -1, min: -1.9, max: 1.5, i: tex`f^{-1}(x)=\tfrac13e^{x/2}-2`, en: 'Here the logarithm is the original. The asymptote x = −2 becomes y = −2.', ar: 'هنا اللوغاريتم هو الأصل. وخط التقارب <bdi dir="ltr">x = −2</bdi> بقى <bdi dir="ltr">y = −2</bdi>.' }];
  const n2 = v => num(Math.round(v * 100) / 100);
  function ExpLog({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(1), w = EL[k], g = win(w.xs, w.ys, [8, 12, 272, 170]), y = w.f(a), pick = j => { setK(j); setA(EL[j].a); }, q = w.v != null ? w.v : w.h, H = `M8 ${g.Y(q)}H280`, V = `M${g.X(q)} 12V182`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${EL.map(e => e.t)} on=${k} pick=${pick} />
      <svg className="cav2-svg" viewBox="0 0 300 188" role="img" aria-label=${`The graph of ${w.l} and its inverse with their asymptotes`}><${Axes} g=${g} xt=${w.tk} yt=${w.tk} />
        <${Clip} g=${g}><${Diag} g=${g} /><path d=${w.v != null ? V : H} className="cav2-cv cav2-ds" style=${{ strokeWidth: 1.6 }} /><path d=${w.v != null ? H : V} className="cav2-l2 cav2-ds" style=${{ strokeWidth: 1.6 }} />
          <${Curve} g=${g} f=${w.f} a=${w.v != null ? w.v + .001 : undefined} /><${Inv} g=${g} f=${w.f} a=${w.v != null ? w.v + .001 : w.ys[0]} b=${w.ys[1]} /></${Clip}>
        <${Dot} g=${g} x=${a} y=${y} /><${Dot} g=${g} x=${y} y=${a} c="var(--pen)" /></svg>
      <p className="cav2-eq">${T(w.i)}<br/><small>(${num(a)}, ${n2(y)}) becomes (${n2(y)}, ${num(a)})</small></p>
      <${Slide} label="move the point: x" val=${num(a)} min=${w.min} max=${w.max} step=${.1} v=${a} set=${v => setA(r5(v))} /></div></div>
      <${Cap} en=${w.en} ar=${w.ar} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 8: compare f(x) with f(-x) ── */
  const EO = [
    { t: 'x²', f: x => x * x, ys: [-1.5, 9.5], yt: [4, 8], k: 0 }, { t: 'x³', f: x => x ** 3, ys: [-28, 28], yt: [-20, 20], k: 1 }, { t: '1/x', f: x => 1 / x, ys: [-4.4, 4.4], yt: [-4, 4], k: 1 },
    { t: 'sin x', f: Math.sin, ys: [-1.5, 1.5], yt: [-1, 1], k: 1 }, { t: '|x−1|', f: x => Math.abs(x - 1), ys: [-.8, 4.4], yt: [2, 4], k: 2 }];
  function EvenOdd({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(2), w = EO[k], g = win([-3.2, 3.2], w.ys, [8, 12, 272, 158]), y = w.f(a), z = w.f(-a), bad = 'var(--pen)', C = v => k === 3 ? num(Math.round(v * 1000) / 1000) : k === 2 ? fr(v) : num(v);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${EO.map(e => e.t)} on=${k} pick=${setK} />
      <svg className="cav2-svg" viewBox="0 0 300 182" role="img" aria-label=${`The graph of ${w.t} with the points at x = ${a} and x = ${-a}`}><${Axes} g=${g} xt=${[-2, -1, 1, 2]} yt=${w.yt} />
        <${Clip} g=${g}>${k === 2 ? html`<g><${Curve} g=${g} f=${w.f} b=${-.01} /><${Curve} g=${g} f=${w.f} a=${.01} /></g>` : html`<${Curve} g=${g} f=${w.f} />`}</${Clip}>
        <path d=${`M${g.X(a)} ${g.Y(y)}L${g.X(-a)} ${g.Y(z)}`} className="cav2-ax cav2-ds" /><${Dot} g=${g} x=${a} y=${y} /><${Dot} g=${g} x=${-a} y=${z} c=${bad} /></svg>
      <div className="cav2-c2"><div style=${{ borderColor: 'var(--cak)' }}>f(${num(a)})<b>${M(C(y))}</b></div><div style=${{ borderColor: bad }}>f(−${num(a)})<b>${M(C(z))}</b></div></div>
      <${Slide} label="choose x" val=${num(a)} min=${.5} max=${3} step=${.5} v=${a} set=${setA} /></div></div>
      <${Cap} en=${['<b>Even:</b> the two values are the same. The y-axis is a mirror.', '<b>Odd:</b> same size, opposite sign. The dashed line passes through the origin.', '<b>Neither:</b> not the same and not opposite.'][w.k]}
        ar=${['<b>زوجية (even):</b> القيمتين زي بعض، ومحور y مراية.', '<b>فردية (odd):</b> نفس الرقم بإشارة معكوسة، والخط المتقطع معدّي بنقطة الأصل.', '<b>ولا واحدة (neither):</b> لا زي بعض ولا عكس بعض.'][w.k]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setK(0); setA(2); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: come closer and closer, from both sides ── */
  const DS = [1, .5, .1, .01, .001, .0001], fix = v => { const [i, d] = String(Math.round(v * 1e4) / 1e4).replace('-', '−').split('.'); return i.replace(/(\d)(?=(\d{3})+$)/g, (m, a) => i.replace('−', '').length > 4 ? a + ',' : a) + (d ? '.' + d : ''); };
  const CL = [
    { t: tex`\frac{x^2-4}{x-2}`, p: 2, D: DS, xs: [-.4, 4.4], ys: [-1, 6.6], xt: [1, 2, 3, 4], yt: [2, 4, 6], f: x => x + 2, L: d => 4 - d, R: d => 4 + d, F: fix, hole: 4 },
    { t: tex`\frac{x^2-5}{x-2}`, p: 2, D: DS, xs: [-.4, 4.4], ys: [-18, 24], xt: [1, 3, 4], yt: [-10, 10, 20], f: x => x + 2 - 1 / (x - 2), L: d => 4 - d + 1 / d, R: d => 4 + d - 1 / d, F: fix },
    { t: tex`\frac{\sin x}{x}`, p: 0, D: [3, 1, .1, .01, .001, .0001], xs: [-7, 7], ys: [-.5, 1.35], xt: [-6, -3, 3, 6], yt: [1], f: x => Math.sin(x) / x, L: d => Math.sin(d) / d, R: d => Math.sin(d) / d, F: (v, i) => v.toFixed([6, 6, 6, 6, 8, 10][i]), hole: 1 }];
  function Closer({ ar }) {
    const [k, setK] = useState(0), [i, setI] = useState(0), w = CL[k], d = w.D[i], g = win(w.xs, w.ys, [8, 12, 272, 150]), l = w.L(d), r = w.R(d), inb = v => v > w.ys[0] && v < w.ys[1], X = s => num(Math.round((w.p + s * d) * 1e4) / 1e4), pick = j => { setK(j); setI(0); };
    // a point that has left the picture is shown as an arrow at the edge
    const Pt = ({ x, v, c }) => inb(v) ? html`<${Dot} g=${g} x=${x} y=${v} c=${c} />` : html`<path d=${v > 0 ? `M${g.X(x) - 6} 22l6 -9l6 9Z` : `M${g.X(x) - 6} 152l6 9l6 -9Z`} fill=${c} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${CL.map(e => e.t)} on=${k} pick=${pick} />
      <svg className="cav2-svg" viewBox="0 0 300 182" role="img" aria-label=${`Two points approach x = ${w.p}, one from the left and one from the right`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} />
        ${k === 1 && html`<path d=${`M${g.X(2)} 12V162`} className="cav2-ax cav2-ds" />`}
        <${Clip} g=${g}><${Curve} g=${g} f=${w.f} b=${w.p - .003} /><${Curve} g=${g} f=${w.f} a=${w.p + .003} /></${Clip}>
        ${w.hole != null && html`<${Ring} g=${g} x=${w.p} y=${w.hole} />`}<${Pt} x=${w.p - d} v=${l} c="var(--ok)" /><${Pt} x=${w.p + d} v=${r} c="var(--pen)" /></svg>
      <div className="cav2-c2"><div style=${{ borderColor: 'var(--ok)' }}>left: x = ${X(-1)}<b>${w.F(l, i)}</b></div><div style=${{ borderColor: 'var(--pen)' }}>right: x = ${X(1)}<b>${w.F(r, i)}</b></div></div>
      <${Slide} label=${`come closer to ${w.p}: distance`} val=${num(d)} min=${0} max=${5} step=${1} v=${i} set=${setI} /></div></div>
      <${Cap} en=${['Both sides approach <b>4</b>, so the limit is 4, although there is a hole at x = 2.', 'The left side grows <b>without bound</b>, the right side falls without bound. No number: <b>no limit</b>.', 'Both sides approach <b>1</b> (x in radians ‡). The values at x and −x are equal.'][k]}
        ar=${['الناحيتين رايحين لـ <b>4</b>، يبقى الـ limit بـ 4 مع إن فيه خرم عند 2.', 'الشمال بيكبر <b>من غير حد</b> واليمين بيصغر من غير حد. مفيش رقم، يبقى <b>مفيش limit</b>.', 'الناحيتين رايحين لـ <b>1</b> (والـ x بالـ radian ‡). والقيمة عند x زي سالب x.'][k]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11, Example 1: one-sided limits from a graph (a sketch through the book's points (-1, 1), (0, 0), (1, 2) and (1, -1)) ── */
  const os = x => x < 0 ? x * x : x < 1 ? 2 * x * x : x - 2;
  function OneSided({ ar }) {
    const [p, setP] = useState(1), [d, setD] = useState(.8), g = win([-2.2, 3.6], [-1.7, 3], [8, 12, 272, 150]), l = os(p - d), r = os(p + d), one = p === 1, n = v => num(Math.round(v * 100) / 100), go = v => { setP(v); setD(.8); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav2-w" dir="ltr">
      <${Chips} items=${['x → 1', 'x → −1']} on=${one ? 0 : 1} pick=${j => go(j ? -1 : 1)} />
      <svg className="cav2-svg" viewBox="0 0 300 182" role="img" aria-label=${`A graph with a jump at x = 1. Two points walk towards x = ${p}`}><${Axes} g=${g} xt=${[-2, -1, 1, 2, 3]} yt=${[-1, 1, 2]} />
        <path d=${`M${g.X(p)} 12V162`} className="cav2-gr cav2-ds" style=${{ stroke: 'var(--graphite)' }} />
        <${Clip} g=${g}><${Curve} g=${g} f=${os} b=${.9999} /><${Curve} g=${g} f=${os} a=${1} /></${Clip}>
        <${Ring} g=${g} x=${1} y=${2} /><${Dot} g=${g} x=${1} y=${-1} /><${Dot} g=${g} x=${-1} y=${1} />
        <${Dot} g=${g} x=${p - d} y=${l} c="var(--ok)" r=${6.5} /><${Dot} g=${g} x=${p + d} y=${r} c="var(--pen)" r=${6.5} /></svg>
      <div className="cav2-c2"><div style=${{ borderColor: 'var(--ok)' }}>from the left<b>${n(l)} → ${one ? 2 : 1}</b></div><div style=${{ borderColor: 'var(--pen)' }}>from the right<b>${n(r)} → ${one ? '−1' : 1}</b></div></div>
      <${Slide} label="distance still to walk" val=${num(d)} min=${.05} max=${.8} step=${.05} v=${d} set=${v => setD(r5(v))} /></div></div>
      <${Cap} en=${one ? 'Left goes to 2, right goes to −1. <b>Different, so there is no limit at 1.</b> The solid circle says only f(1) = −1.' : 'Both sides go to 1. <b>Equal, so the limit at −1 is 1.</b>'}
        ar=${one ? 'الشمال رايح لـ 2 واليمين لـ <bdi dir="ltr">−1</bdi>. <b>مختلفين، يبقى مفيش limit عند 1.</b> والدايرة المقفولة بتقول قيمة الدالة بس.' : 'الناحيتين رايحين لـ 1. <b>متساويين، يبقى الـ limit بـ 1.</b>'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => go(1)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 12: 0/0 means factor, cancel, substitute again ── */
  const CN = [[
    { s: 'Put x = 2', f: texd`\tfrac{4-4}{2-2}=\tfrac00`, en: '0/0 is not an answer. It says: <b>keep working</b>.', ar: 'صفر على صفر مش إجابة. معناها: <b>كمّل شغل</b>.' },
    { s: 'Factor', f: texd`\lim_{x\to2}\frac{(x-2)(x+2)}{x-2}`, en: 'The top is a difference of two squares.', ar: 'البسط فرق بين مربعين.' },
    { s: 'Cancel (x ≠ 2)', f: texd`\lim_{x\to2}\,(x+2)`, en: 'x is near 2 but never 2, so x − 2 is not 0 and we may cancel.', ar: 'الـ x جنب 2 بس عمرها ما تبقى 2، فالقوس مش صفر وينفع نشطبه.' },
    { s: 'Put x = 2 again', f: texd`=4`, en: 'Now it works.', ar: 'عوّض تاني، ودلوقتي نفعت.' }], [
    { s: 'Put x = −3', f: texd`\tfrac{-9+9}{9-9}=\tfrac00`, en: '0/0: the factor (x + 3) is hiding on top and below.', ar: 'صفر على صفر: القوس <bdi dir="ltr">(x + 3)</bdi> مستخبي فوق وتحت.' },
    { s: 'Factor both', f: texd`\lim_{x\to-3}\frac{3(x+3)}{(x+3)(x-3)}`, en: 'Take 3 out on top. Below: a difference of two squares.', ar: 'خد 3 عامل مشترك فوق، وتحت فرق بين مربعين.' },
    { s: 'Cancel (x ≠ −3)', f: texd`\lim_{x\to-3}\frac{3}{x-3}`, en: 'Do not lose the 3 on top.', ar: 'ماتنساش الـ 3 اللي فوق.' },
    { s: 'Put x = −3 again', f: texd`\frac{3}{-6}=-\frac12`, en: 'The graph has an open circle at (−3, −1/2).', ar: 'الرسمة فيها دايرة مفتوحة عند <bdi dir="ltr">(−3, −1/2)</bdi>.' }], [
    { s: 'Put h = 0', f: texd`\tfrac{9-9}{0}=\tfrac00`, en: 'This form is the derivative of Lecture 3 in disguise ‡.', ar: 'الشكل ده هو مشتقة المحاضرة التالتة بس متنكّر ‡.' },
    { s: 'Open the square', f: texd`\lim_{h\to0}\frac{9+6h+h^2-9}{h}`, en: 'The 9 and the −9 go away.', ar: 'الـ 9 والـ <bdi dir="ltr">−9</bdi> راحوا مع بعض.' },
    { s: 'Cancel h', f: texd`\lim_{h\to0}\,(6+h)`, en: 'Every term left on top has an h.', ar: 'كل اللي فضل فوق فيه h.' },
    { s: 'Put h = 0 again', f: texd`=6`, en: 'The limit is 6.', ar: 'الـ limit بـ 6.' }]];
  const Cancel = ({ ar }) => html`<${Tabbed} tabs=${[tex`\frac{x^2-4}{x-2}`, tex`\frac{3x+9}{x^2-9}`, tex`\frac{(3+h)^2-9}{h}`]} sets=${CN} ar=${ar} />`;

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-mirror': Mirror, 'ca-hline': HLine, 'ca-undo': Undo, 'ca-harder': Harder, 'ca-half': Half, 'ca-explog': ExpLog, 'ca-evenodd': EvenOdd, 'ca-closer': Closer, 'ca-onesided': OneSided, 'ca-cancel': Cancel });
})();

/* ── part L3 ── */
// Calculus visuals, Lecture 3 (straight lines and the derivative): the line y = mx + b, parallel and perpendicular lines, the secant that turns into the tangent,
// f and f' side by side, the definition worked line by line, the general power rule in three moves, tangent and normal, nested roots, the toy rocket.
// Every curve is drawn from the function itself; the examples and their numbers are the lecture's, the section's, the book's or Sheet 1's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.cav3-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav3-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav3-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav3-svg text.cav3-mu{ fill:var(--graphite); font-size:14.5px; } .cav3-svg text.cav3-tk{ fill:var(--cak); font-weight:700; } .cav3-svg text.cav3-tr{ fill:var(--pen); font-weight:700; } .cav3-svg text.cav3-to{ fill:var(--ok); font-weight:700; }
.cav3-svg text.cav3-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav3-svg text.cav3-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav3-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav3-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav3-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav3-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav3-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav3-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav3-ds{ stroke-dasharray:6 5; }
.cav3-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav3-eq small{ font-size:.84rem; color:var(--graphite); }
.cav3-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav3-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav3-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav3-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav3-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav3-ch math{ font-size:1em; }
.cav3-rw{ display:flex; flex-wrap:wrap; justify-content:center; gap:0 18px; }
.cav3-tb{ padding:12px 14px 2px; }
.cav3-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav3-c3.cav3-wd{ grid-template-columns:1fr 1fr 1.3fr; }
.cav3-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav3-c3 b{ display:block; font-size:1rem; }
.cav3-dv{ display:grid; gap:5px; }
.cav3-dv > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 6px 5px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav3-dv > div.cav3-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav3-dv > div.cav3-off{ opacity:0; }
.cav3-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); }
.cav3-dv > div > span{ display:block; text-align:center; } .cav3-dv math.tml-display{ margin:0; font-size:1.02em; overflow:hidden; }
.cav3-pw{ display:grid; grid-template-columns:auto 1fr auto; gap:6px; margin:8px 0; }
.cav3-pw > div{ border:2px solid var(--line); border-radius:10px; background:var(--paper); padding:6px 8px; text-align:center; min-height:66px; display:grid; align-content:center; gap:3px; transition:border-color .3s, opacity .3s; }
.cav3-pw > div.cav3-off{ opacity:.15; } .cav3-pw > div.cav3-on{ border-color:var(--cak); background:color-mix(in srgb, var(--cak) 12%, var(--paper)); }
.cav3-pw small{ font:600 .77rem/1.2 var(--body); color:var(--graphite); } .cav3-pw math{ font-size:1.2em; }
.cav3-ln{ margin:0; min-height:44px; text-align:center; font-size:.9rem; line-height:1.4; }
@media (prefers-reduced-motion: reduce){ .cav3-dv > div, .cav3-pw > div{ transition:none; } }
`;
  if (!document.getElementById('cav3-css')) { const s = document.createElement('style'); s.id = 'cav3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  // m x + b written the way a person writes it
  const lin = (m, b, f = fr, v = 'x') => { const a = Math.abs(m); const h = r5(m) === 0 ? '' : (m < 0 ? '−' : '') + (r5(a) === 1 ? '' : f(a)) + v; if (r5(b) === 0) return h || '0'; return h ? `${h} ${b < 0 ? '−' : '+'} ${f(Math.abs(b))}` : f(b); };

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav3-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav3-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav3-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav3-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav3-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav3-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav3-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav3-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav3-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav3-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav3-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav3-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  /* ── section 0: y = mx + b, move m and b ── */
  function Line({ ar }) {
    const [m, setM] = useState(3), [b, setB] = useState(-4), g = win([-5, 5], [-5, 5], [8, 12, 268, 160]);
    const a = Math.abs(b + m) <= 5 ? 0 : -1, P = [[3, -4], [2, 1], [-2, 1], [0, 2]], x = m > 0 ? 0 : m < 0 ? 1 : 2, ya = a * m + b;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav3-w" dir="ltr">
      <${Chips} items=${['3x − 4', '2x + 1', '−2x + 1', '2']} on=${P.findIndex(p => p[0] === m && p[1] === b)} pick=${j => { setM(P[j][0]); setB(P[j][1]); }} />
      <svg className="cav3-svg" viewBox="0 0 300 180" role="img" aria-label=${`The line with slope ${m} and y-intercept ${b}`}><${Axes} g=${g} xt=${[-4, -2, 2, 4]} yt=${[-4, -2, 2, 4]} grid=${true} />
        <${Clip} g=${g}><${Curve} g=${g} f=${v => m * v + b} /></${Clip}>
        <path d=${`M${g.X(a)} ${g.Y(ya)}H${g.X(a + 1)}V${g.Y(ya + m)}`} className="cav3-l2" />
        <text x=${g.X(a + .5)} y=${g.Y(ya) + (m >= 0 ? 16 : -7)} textAnchor="middle" className="cav3-tr cav3-hl">1</text>${m !== 0 && html`<text x=${g.X(a + 1) + 6} y=${g.Y(ya + m / 2) + 5} className="cav3-tr cav3-hl">${num(m)}</text>`}
        <${Dot} g=${g} x=${0} y=${b} /></svg>
      <p className="cav3-eq">${M('y = ' + lin(m, b, num))}<br/><small>slope ${num(m)}, y-intercept (0, ${num(b)})</small></p>
      <${Slide} label="slope m" val=${num(m)} min=${-3} max=${3} step=${.5} v=${m} set=${setM} /><${Slide} label="y-intercept b" val=${num(b)} min=${-4} max=${4} step=${1} v=${b} set=${setB} /></div></div>
      <${Cap} en=${'<b>m</b> turns the line, <b>b</b> lifts it. ' + ['Positive slope: it <b>rises</b> from left to right.', 'Negative slope: it <b>falls</b> from left to right.', 'Slope zero: the line is <b>horizontal</b>.'][x] + ' One unit to the right, then m units in the y-direction.'}
        ar=${'الـ <b>m</b> بتلف الخط، والـ <b>b</b> بترفعه وتنزله. ' + ['الميل موجب: الخط <b>طالع</b> وإنت ماشي يمين.', 'الميل سالب: الخط <b>نازل</b> وإنت ماشي يمين.', 'الميل صفر: الخط <b>أفقي</b>.'][x] + ' خطوة يمين، وبعدها m في اتجاه y ترجع على الخط.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setM(3); setB(-4); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 1: parallel and perpendicular, on the lecture's lines y = 2x and y = -0.5x + 1 ── */
  const MS = [-3, -2, -1, -.5, 0, .5, 1, 2, 3];
  function Perp({ ar }) {
    const [k, setK] = useState(7), m = MS[k], g = win([-3, 5], [-2.4, 2.4], [8, 12, 272, 163.2]), ix = 2 / (m * m + 1), iy = m * ix;
    // the small square of the right angle, along both lines (the scale is the same on both axes)
    const u = 1 / Math.hypot(1, m), d = .32, p = [u * d, m * u * d], q = [-m * u * d, u * d], pt = (a, b) => `${g.X(ix + a)} ${g.Y(iy + b)}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav3-w" dir="ltr">
      <svg className="cav3-svg" viewBox="0 0 300 187" role="img" aria-label="A line through the origin, a parallel line, and a perpendicular line through (2, 0)"><${Axes} g=${g} xt=${[-2, 2, 4]} yt=${[-2, 2]} grid=${true} />
        <${Clip} g=${g}><${Curve} g=${g} f=${v => m * v} /><${Curve} g=${g} f=${v => m * v + 1} c="cav3-l3" />${m === 0 ? html`<path d=${`M${g.X(2)} 0V240`} className="cav3-l2" />` : html`<${Curve} g=${g} f=${v => -(v - 2) / m} c="cav3-l2" />`}
          <path d=${`M${pt(...p)}L${pt(p[0] + q[0], p[1] + q[1])}L${pt(...q)}`} fill="none" stroke="var(--ink)" strokeWidth="1.8" /></${Clip}><${Dot} g=${g} x=${2} y=${0} c="var(--pen)" /></svg>
      <div className="cav3-c3 cav3-wd"><div style=${{ borderColor: 'var(--cak)' }}>given line<br/>${M('y = ' + lin(m, 0))}</div><div style=${{ borderColor: 'var(--ok)' }}>parallel<br/>${M('y = ' + lin(m, 1))}</div><div style=${{ borderColor: 'var(--pen)' }}>perpendicular<br/>${M(m === 0 ? 'x = 2' : 'y = ' + lin(-1 / m, 2 / m))}</div></div>
      <p className="cav3-eq">${m === 0 ? html`<small>a vertical line has no slope, so there is no product</small>` : M(`m · n = ${m < 0 ? '(' + fr(m) + ')' : fr(m)} · ${m > 0 ? '(' + fr(-1 / m) + ')' : fr(-1 / m)} = −1`)}</p>
      <${Slide} label="slope m of the given line" val=${num(m)} min=${0} max=${8} step=${1} v=${k} set=${setK} /></div></div>
      <${Cap} en=${m === 0 ? 'The given line is horizontal and the red one is vertical. They are perpendicular, but the rule cannot be used: <b>a vertical line has no slope</b>.' : 'The green line has the <b>same slope</b> m. The red line, through (2, 0), has slope n = −1/m: <b>turned over, and the sign changed</b>.' + (m === 2 ? ' This is the lecture example.' : '')}
        ar=${m === 0 ? 'الخط الأصلي أفقي والأحمر رأسي. متعامدين، بس القاعدة ماتنفعش هنا لأن <b>الخط الرأسي مالوش ميل</b>.' : 'الخط الأخضر ليه <b>نفس الميل</b>. والأحمر اللي معدّي بـ <bdi dir="ltr">(2, 0)</bdi> ميله <b>مقلوب وإشارته متغيرة</b>.' + (m === 2 ? ' وده مثال المحاضرة.' : '')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setK(7)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: the secant PQ turns into the tangent (book Example 1.1, y = x²/4) ── */
  const num8 = v => String(Math.round(v * 1e8) / 1e8);
  function Secant({ ar }) {
    const [a, setA] = useState(2), [h, setH] = useState(1), f = x => x * x / 4, g = win([-.6, 5], [-.8, 5], [8, 12, 272, 200]);
    const s = a / 2 + h / 4, HS = a === 2 ? [1, .5, .001] : [.1, .01, .001], y = f(a), lim = a / 2;
    const go = v => { setA(v); setH(v === 2 ? 1 : .1); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav3-w" dir="ltr">
      <${Chips} items=${['P at x = 2', 'P at x = 3']} on=${a - 2} pick=${j => go(j + 2)} />
      <svg className="cav3-svg" viewBox="0 0 300 224" role="img" aria-label=${`The curve y = x squared over 4, the point P at x = ${a} and the point Q at x = ${r5(a + h)}`}><${Axes} g=${g} xt=${[1, 2, 3, 4]} yt=${[1, 2, 3, 4]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${f} />${h <= .1 && html`<${Curve} g=${g} f=${x => y + lim * (x - a)} c="cav3-l3" />`}
          ${h > 0 && html`<${Curve} g=${g} f=${x => y + s * (x - a)} c=${'cav3-l2' + (h <= .1 ? ' cav3-ds' : '')} />`}</${Clip}>
        ${h >= .3 && html`<g><path d=${`M${g.X(a)} ${g.Y(y)}H${g.X(a + h)}V${g.Y(f(a + h))}`} className="cav3-ax cav3-ds" /><text x=${g.X(a + h / 2)} y=${g.Y(y) + 17} textAnchor="middle" className="cav3-hl">Δx</text><text x=${g.X(a + h) + 5} y=${g.Y((y + f(a + h)) / 2) + 6} className="cav3-hl">Δy</text></g>`}
        ${h > 0 && html`<${Dot} g=${g} x=${a + h} y=${f(a + h)} c="var(--pen)" />`}<${Dot} g=${g} x=${a} y=${y} />
        <text x=${g.X(a) - 8} y=${g.Y(y) - 9} textAnchor="end" className="cav3-tk cav3-hl">P</text>${h >= .3 && html`<text x=${g.X(a + h) - 8} y=${g.Y(f(a + h)) - 8} textAnchor="end" className="cav3-tr cav3-hl">Q</text>`}</svg>
      <p className="cav3-eq">${h > 0 ? M(`{Δy/Δx} = {${num8(f(a + h))} − ${num(y)}/${num(h)}} = ${num(s)}`) : M(`{Δy/Δx} = {0/0}`)}</p>
      <${Slide} label="distance from P to Q: Δx" val=${num(h)} min=${0} max=${1.5} step=${.01} v=${h} set=${setH} />
      <div className="cav3-ch" style=${{ margin: '4px 0 0' }}>${HS.map(v => html`<button key=${v} aria-pressed=${String(v === h)} onClick=${() => setH(v)}>Q at ${num(a + v)}</button>`)}</div></div></div>
      <${Cap} en=${h > 0 ? `y = x²/4. The red line PQ has slope <b>${num(s)}</b>. ` + (h <= .1 ? `It almost lies on the green <b>tangent</b>, whose slope is <b>${lim}</b>.` : 'Slide Q towards P.') : `At Δx = 0 you get 0/0: one point does not give a line. So we take the <b>limit</b>, the number the slopes approach: <b>${lim}</b>.`}
        ar=${h > 0 ? `المنحنى <bdi dir="ltr">y = x²/4</bdi> والخط الأحمر ميله <b>${num(s)}</b>. ` + (h <= .1 ? `بقى تقريبًا فوق <b>المماس</b> الأخضر، واللي ميله <b>${lim}</b>.` : 'قرّب Q من P وشوف الميل رايح لفين.') : `لو المسافة صفر هتطلع <bdi dir="ltr">0/0</bdi>، لأن نقطة واحدة ماتعملش خط. عشان كده بناخد الـ <b>limit</b>: الرقم اللي الميول رايحة له، وهو <b>${lim}</b>.`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => go(2)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 5: the function above, its derivative below ── */
  const TW = [
    { n: 'x²', f: x => x * x, d: x => 2 * x, y: [-3, 9], dy: [-6, 6], yt: [4, 8], dt: [-4, 4], s: x => `f′(${num(x)}) = 2 · ${x < 0 ? '(' + num(x) + ')' : num(x)} = ${num(2 * x)}`, l: 'f ′(x) = 2x' },
    { n: 'x³', f: x => x ** 3, d: x => 3 * x * x, y: [-11, 11], dy: [-3, 16], yt: [-8, 8], dt: [6, 12], s: x => `f′(${num(x)}) = 3 · ${x < 0 ? '(' + num(x) + ')' : num(x)}^2 = ${num(3 * x * x)}`, l: 'f ′(x) = 3x²' },
    { n: '3x − 4', f: x => 3 * x - 4, d: () => 3, y: [-11, 5], dy: [-2, 6], yt: [-8, -4], dt: [3], s: x => `f′(${num(x)}) = 3`, l: 'f ′(x) = 3' }];
  function Twin({ ar }) {
    const [k, setK] = useState(1), [x, setX] = useState(1), w = TW[k], g = win([-2.3, 2.3], w.y, [8, 14, 272, 112]), q = win([-2.3, 2.3], w.dy, [8, 154, 272, 82]), m = w.d(x), y = w.f(x);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav3-w" dir="ltr">
      <${Chips} items=${['f(x) = x²', 'f(x) = x³', 'f(x) = 3x − 4']} on=${k} pick=${setK} />
      <svg className="cav3-svg" viewBox="0 0 300 244" role="img" aria-label=${`Above: f(x) = ${w.n} with its tangent at x = ${x}, slope ${r5(m)}. Below: the graph of the derivative`}>
        <path d=${`M${g.X(x)} 14V236`} className="cav3-gr cav3-ds" style=${{ stroke: 'var(--graphite)' }} />
        <${Axes} g=${g} xt=${[-2, -1, 1, 2]} yt=${w.yt} yl="f(x)" /><${Clip} g=${g}><${Curve} g=${g} f=${w.f} /><${Curve} g=${g} f=${v => y + m * (v - x)} c="cav3-l2" a=${x - 1.1} b=${x + 1.1} /></${Clip}><${Dot} g=${g} x=${x} y=${y} />
        <${Axes} g=${q} xt=${[-2, -1, 1, 2]} yt=${w.dt} yl="f ′(x)" /><${Clip} g=${q}><${Curve} g=${q} f=${w.d} c="cav3-l3 cav3-ds" />${x > -2.3 && html`<${Curve} g=${q} f=${w.d} c="cav3-l3" a=${-2.3} b=${x} />`}</${Clip}><${Dot} g=${q} x=${x} y=${m} c="var(--pen)" /></svg>
      <p className="cav3-eq">${M(w.s(x))}</p>
      <${Slide} label="move the point: x" val=${num(x)} min=${-2.2} max=${2.2} step=${.1} v=${x} set=${v => setX(r5(v))} /></div></div>
      <${Cap} en=${(k === 2 ? 'A line has the <b>same slope everywhere</b>, so its derivative is the constant 3.' : 'The <b>slope</b> of the red tangent above is the <b>height</b> of the red point below.') + (k === 1 ? ' Both sides of x³ rise, so f ′ is never negative.' : k === 0 ? ' Falling: f ′ is negative. Flat at 0: f ′ = 0. Rising: f ′ is positive.' : '')}
        ar=${(k === 2 ? 'الخط المستقيم <b>ميله واحد في كل مكان</b>، فمشتقته رقم ثابت وهو 3.' : 'الـ <b>ميل</b> بتاع المماس الأحمر فوق هو <b>ارتفاع</b> النقطة الحمرا تحت.') + (k === 1 ? ' المنحنى طالع من الناحيتين، فالمشتقة عمرها ما تبقى سالبة.' : k === 0 ? ' وهو نازل المشتقة سالبة، وعند الصفر المشتقة صفر، وهو طالع موجبة.' : '')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setK(1); setX(1); }}>↻ Reset</button></div></figure>`;
  }

  /* worked lines that appear one by one: a = { small label, formula, en, ar } */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200);
    return html`<div className="fig-stage"><div className="cav3-w" dir="ltr"><div className="cav3-dv">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'cav3-off' : j === i ? 'cav3-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav3-w cav3-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };

  /* ── section 6: the definition on the lecture's three functions ── */
  const DEF = [[
    { s: 'f(x + h) − f(x), over h', f: texd`\frac{-(x+h)^2+2-(-x^2+2)}{h}`, en: 'Replace <b>every</b> x with (x + h), then subtract the whole f(x). Keep the brackets.', ar: 'حط <bdi dir="ltr">(x + h)</bdi> مكان <b>كل</b> x، واطرح الدالة كلها. سيب الأقواس.' },
    { s: 'Open the brackets', f: texd`\frac{-x^2-2xh-h^2+2+x^2-2}{h}`, en: 'The minus goes to every term inside the brackets.', ar: 'السالب بيدخل على كل حد جوه القوس.' },
    { s: 'What has no h goes away', f: texd`\frac{-2xh-h^2}{h}=\frac{h(-2x-h)}{h}`, en: '−x² and +x² cancel, +2 and −2 cancel. Everything left has an h: take it out.', ar: 'كل اللي مافيهوش h راح مع بعضه. اللي فضل كله فيه h، خدها عامل مشترك.' },
    { s: 'Cancel h (h is not 0)', f: texd`-2x-h`, en: 'This is the simplified difference quotient.', ar: 'اشطب الـ h. ده الـ difference quotient بعد التبسيط.' },
    { s: 'Now let h → 0', f: texd`f'(x)=-2x`, en: 'Only now put h = 0.', ar: 'دلوقتي بس حط الـ h بصفر.' }], [
    { s: 'f(x + h) − f(x), over h', f: texd`\frac1h\left[\frac{1}{2x+2h+5}-\frac{1}{2x+5}\right]`, en: '2(x + h) + 5 = 2x + 2h + 5. The h below waits outside as 1/h.', ar: 'التعويض بيدّي <bdi dir="ltr">2x + 2h + 5</bdi>. والـ h اللي تحت استنّت بره.' },
    { s: 'Common denominator', f: texd`\frac{(2x+5)-(2x+2h+5)}{h(2x+2h+5)(2x+5)}`, en: 'The trick for a <b>fraction</b>: one common denominator.', ar: 'حيلة <b>الكسر</b>: توحيد المقامات.' },
    { s: 'Subtract on top', f: texd`\frac{-2h}{h(2x+2h+5)(2x+5)}`, en: 'Only −2h stays on top.', ar: 'مايفضلش فوق غير <bdi dir="ltr">−2h</bdi>.' },
    { s: 'Cancel h (h is not 0)', f: texd`\frac{-2}{(2x+2h+5)(2x+5)}`, en: 'Now h can go to 0 safely.', ar: 'اشطب الـ h، وبعدها ينفع تروح لصفر.' },
    { s: 'Now let h → 0', f: texd`f'(x)=\frac{-2}{(2x+5)^2}`, en: 'The two brackets become the same bracket. This one came in the 2022/23 final.', ar: 'القوسين بقوا نفس القوس. السؤال ده جه في فاينل <bdi dir="ltr">2022/23</bdi>.' }], [
    { s: 'f(x + h) − f(x), over h', f: texd`\frac{\sqrt{x+h}-\sqrt x}{h}`, en: 'Nothing cancels yet.', ar: 'لسه مفيش حاجة بتتشطب.' },
    { s: 'Times the conjugate', f: texd`\frac{\sqrt{x+h}-\sqrt x}{h}\cdot\frac{\sqrt{x+h}+\sqrt x}{\sqrt{x+h}+\sqrt x}`, en: 'The trick for a <b>root</b>: the same two roots with a plus, on top and below.', ar: 'حيلة <b>الجذر</b>: اضرب فوق وتحت في الـ conjugate، نفس الجذرين بس بينهم زائد.' },
    { s: '(a − b)(a + b) = a² − b²', f: texd`\frac{x+h-x}{h(\sqrt{x+h}+\sqrt x)}`, en: 'The roots disappear from the top.', ar: 'الجذور راحت من فوق.' },
    { s: 'Cancel h (h is not 0)', f: texd`\frac{1}{\sqrt{x+h}+\sqrt x}`, en: 'The top is just h, so 1 stays.', ar: 'اللي فوق h بس، فبيفضل 1.' },
    { s: 'Now let h → 0', f: texd`f'(x)=\frac{1}{2\sqrt x}`, en: 'Two equal roots below: 2√x.', ar: 'بقى تحت جذرين زي بعض، يعني ضعف الجذر.' }]];
  const Defn = ({ ar }) => html`<${Tabbed} tabs=${['−x² + 2', tex`\frac{1}{2x+5}`, tex`\sqrt x`]} sets=${DEF} ar=${ar} />`;

  /* ── section 8: the general power rule, three moves ── */
  const GP = [
    { t: tex`(x^2+3)^5`, w: tex`y=(x^2+3)^5`, a: tex`5`, b: tex`(x^2+3)^4`, c: tex`2x`, r: tex`y'=10x(x^2+3)^4`, p: '5 − 1 = 4' },
    { t: tex`\sqrt{3x^2+4}`, w: tex`y=(3x^2+4)^{1/2}`, a: tex`\frac12`, b: tex`(3x^2+4)^{-1/2}`, c: tex`6x`, r: tex`y'=\frac{3x}{\sqrt{3x^2+4}}`, p: '1/2 − 1 = −1/2' },
    { t: tex`\frac{2}{3-x}`, w: tex`y=2(3-x)^{-1}`, a: tex`2(-1)`, b: tex`(3-x)^{-2}`, c: tex`-1`, r: tex`y'=\frac{2}{(3-x)^2}`, p: '−1 − 1 = −2' }];
  function PowerIn({ d, ar }) {
    const steps = [
      { en: '<b>Rewrite.</b> The rule needs the shape (inside) to a power.', ar: '<b>اكتبها أس الأول.</b> القاعدة محتاجة شكل (اللي جوه) مرفوع لأس.' },
      { en: '<b>Move 1:</b> bring the power down in front.', ar: '<b>الحركة الأولى:</b> نزّل الأس قدام.' },
      { en: '<b>Move 2:</b> reduce the power by one, ' + d.p + '. The inside stays <b>unchanged</b>.', ar: '<b>الحركة التانية:</b> قلل الأس واحد، واللي جوه يفضل <b>زي ما هو</b>.<span class="ltr">' + d.p + '</span>' },
      { en: '<b>Move 3:</b> multiply by the <b>derivative of the inside</b>. This is the one people forget.', ar: '<b>الحركة التالتة:</b> اضرب في <b>مشتقة اللي جوه</b>. ودي اللي الناس بتنساها.' },
      { en: '<b>Tidy up.</b> Multiply the three pieces.', ar: '<b>بسّط.</b> اضرب التلات حتت في بعض.' }];
    const [i, ctl] = useSteps(steps.length, 3000), c = j => i < j ? 'cav3-off' : i === j ? 'cav3-on' : '';
    return html`<div className="fig-stage"><div className="cav3-w" dir="ltr"><p className="cav3-ln">${T(d.w)}</p>
      <div className="cav3-pw"><div className=${c(1)}>${T(d.a)}<small>power down</small></div><div className=${c(2)}>${T(d.b)}<small>same inside, power − 1</small></div><div className=${c(3)}>${T(d.c)}<small>inside ′</small></div></div>
      <p className=${'cav3-ln ' + pop(i >= 4)}>${T(d.r)}</p></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Power({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav3-w cav3-tb" dir="ltr"><${Chips} items=${GP.map(d => d.t)} on=${k} pick=${setK} /></div><${PowerIn} key=${k} d=${GP[k]} ar=${ar} /></figure>`; }

  /* ── section 9: tangent and normal at a point you move ── */
  const TN = [
    { f: x => 2 * x * x - 3 * x, d: x => 4 * x - 3, min: -.5, max: 2, step: .25, a: 2, F: v => fr(v) },
    { f: x => x * x, d: x => 2 * x, min: -1.4, max: 1.4, step: .2, a: -.4, F: v => fr(v, true) }];
  function Tangent({ ar }) {
    const [k, setK] = useState(0), [a, setA] = useState(2), w = TN[k], g = win([-2, 4], [-1.5, 2.5], [8, 10, 252, 168]), y = r5(w.f(a)), m = r5(w.d(a)), F = w.F, pick = j => { setK(j); setA(TN[j].a); };
    const par = v => v < 0 ? `(${F(v)})` : F(v), minus = v => v < 0 ? `+ ${F(-v)}` : v === 0 ? '' : `− ${F(v)}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav3-w" dir="ltr">
      <${Chips} items=${['y = 2x² − 3x', 'y = x²']} on=${k} pick=${pick} />
      <svg className="cav3-svg" viewBox="0 0 284 184" role="img" aria-label="A curve with its tangent and its normal at the chosen point"><${Axes} g=${g} xt=${[-1, 1, 2, 3]} yt=${[-1, 1, 2]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${w.f} />${m === 0 ? html`<path d=${`M${g.X(a)} 0V260`} className="cav3-l3" />` : html`<${Curve} g=${g} f=${x => y - (x - a) / m} c="cav3-l3" />`}<${Curve} g=${g} f=${x => y + m * (x - a)} c="cav3-l2" /></${Clip}><${Dot} g=${g} x=${a} y=${y} /></svg>
      <div className="cav3-dv" style=${{ marginTop: '6px' }}><div style=${{ borderColor: 'var(--pen)' }}><small style=${{ color: 'var(--pen)' }}>tangent, slope f ′(a) = ${T(mm(F(m)))}</small><div className="cav3-rw">${M(`y ${minus(y)} = ${m === 0 ? '0' : `${F(m)}(x ${minus(a)})`}`)}${M('y = ' + lin(m, y - m * a, F))}</div></div>
        <div style=${{ borderColor: 'var(--ok)' }}><small style=${{ color: 'var(--ok)' }}>normal, slope −1 / f ′(a)${m === 0 ? ': none, it is vertical' : html` = ${T(mm(F(-1 / m)))}`}</small>${M(m === 0 ? 'x = ' + F(a) : 'y = ' + lin(-1 / m, y + a / m, F))}</div></div>
      <${Slide} label="the point: a" val=${num(a)} min=${w.min} max=${w.max} step=${w.step} v=${a} set=${v => setA(r5(v))} /></div></div>
      <${Cap} en=${`The point is (${num(a)}, ${num(y)}). ` + (m === 0 ? 'The slope is 0: a <b>horizontal tangent</b>.' : 'y of the point comes from <b>f</b>, the slope comes from <b>f ′</b>.')}
        ar=${`النقطة هي <bdi dir="ltr">(${num(a)}, ${num(y)})</bdi>. ` + (m === 0 ? 'الميل صفر: <b>مماس أفقي</b>.' : 'الـ y بتاعة النقطة من <b>الدالة</b>، والميل من <b>المشتقة</b>.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 12: the toy rocket s = 160t - 16t² ── */
  const RK = [[0, 'a', 'Initial velocity: t = 0, so <b>160 ft/s</b>.', 'السرعة الابتدائية: الزمن صفر، يبقى <b>160</b>.'], [2, 'b', 'After 2 seconds the velocity is 160 − 64 = <b>96 ft/s</b>.', 'بعد ثانيتين السرعة بقت <b>96</b>.'], [3, 'c', 'The acceleration is <b>−32 ft/s²</b> at t = 3, and at any other time.', 'العجلة <b><bdi dir="ltr">−32</bdi></b> عند 3 ثواني، وفي أي وقت تاني كمان.'], [10, 'd, e', 's = 0 at <b>t = 10</b>: it hits the ground, at <b>−160 ft/s</b>. The minus means downward.', 'الارتفاع صفر عند <b>10 ثواني</b>: خبط الأرض وسرعته <bdi dir="ltr">−160</bdi>، والسالب يعني نازل لتحت.']];
  function Rocket({ ar }) {
    const [t, setT] = useState(0), s = 160 * t - 16 * t * t, v = 160 - 32 * t, g = win([0, 10.6], [0, 440], [82, 14, 196, 176]), j = RK.findIndex(r => r[0] === t), vy = g.Y(s), L = Math.abs(v) / 160 * 42, sg = v > 0 ? -1 : 1;
    const at = Math.max(56, vy);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav3-w" dir="ltr">
      <${Chips} items=${RK.map(r => `t = ${r[0]}`)} on=${j} pick=${i => setT(RK[i][0])} />
      <svg className="cav3-svg" viewBox="0 0 300 216" role="img" aria-label=${`Rocket at height ${s} feet after ${t} seconds, velocity ${v} feet per second`}>
        <${Axes} g=${g} xt=${[2, 4, 6, 8, 10]} yt=${[200, 400]} xl="t" yl="s(t)" /><${Curve} g=${g} f=${x => 160 * x - 16 * x * x} a=${0} b=${10} />
        <path d=${`M22 ${vy}H${g.X(t)}`} className="cav3-gr cav3-ds" style=${{ stroke: 'var(--graphite)' }} /><${Curve} g=${g} f=${x => s + v * (x - t)} c="cav3-l2" a=${Math.max(0, t - .8)} b=${Math.min(10.6, t + .8)} /><${Dot} g=${g} x=${t} y=${s} />
        <path d="M6 190H44" className="cav3-ax" />
        <g transform=${`translate(18 ${vy})`}><path d="M-7 0V-14L0 -25L7 -14V0Z" fill="var(--cak)" /><path d="M-7 -8L-12 0H-7M7 -8L12 0H7" fill="var(--cak)" /></g>
        ${v !== 0 && html`<path d=${sg < 0 ? `M36 ${at}v${-L}m-5 7l5 -7l5 7` : `M36 ${at - L}v${L}m-5 -7l5 7l5 -7`} className="cav3-l2" />`}</svg>
      <div className="cav3-c3"><div>height<b>${num(s)} ft</b></div><div style=${{ borderColor: 'var(--pen)' }}>velocity<b>${num(v)} ft/s</b></div><div>acceleration<b>−32 ft/s²</b></div></div>
      <${Slide} label="time t" val=${num(t) + ' s'} min=${0} max=${10} step=${.5} v=${t} set=${setT} /></div></div>
      <${Cap} en=${'s = 160t − 16t², v = 160 − 32t. ' + (j >= 0 ? '(' + RK[j][1] + ') ' + RK[j][2] : t === 5 ? 'v = 0 here: the rocket stops for a moment at the top, then turns back.' : v > 0 ? 'The velocity is positive: going up, but slower each second.' : 'The velocity is negative: coming down.')}
        ar=${(j >= 0 ? RK[j][3] : t === 5 ? 'السرعة صفر هنا: الصاروخ وقف لحظة فوق وبعدها هينزل.' : v > 0 ? 'السرعة موجبة: لسه طالع، بس بيبطّأ كل ثانية.' : 'السرعة سالبة: الصاروخ نازل.') + ' السهم الأحمر هو السرعة، وهي ميل المنحنى.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setT(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 13: a root inside a root (Sheet 1 p and o) ── */
  const RT = [[
    { s: 'Innermost root: halve the power', f: texd`\sqrt{x^3\sqrt{x^5\cdot x^{7/2}}}`, en: 'Start from the <b>inside</b>: √(x⁷) is x to the 7/2.', ar: 'ابدأ <b>من جوه</b>: أعمق جذر، والجذر بيقسم الأس على 2.' },
    { s: 'Multiply: add the powers', f: texd`5+\tfrac72=\tfrac{17}{2}\qquad\sqrt{x^3\sqrt{x^{17/2}}}`, en: 'Multiplying powers of x <b>adds</b> them.', ar: 'الضرب <b>بيجمع</b> الأسس.' },
    { s: 'Root: halve', f: texd`\tfrac{17}{2}\div2=\tfrac{17}{4}\qquad\sqrt{x^3\cdot x^{17/4}}`, en: 'The next root halves the power again.', ar: 'الجذر اللي بعده بيقسم الأس على 2 تاني.' },
    { s: 'Multiply: add', f: texd`3+\tfrac{17}{4}=\tfrac{29}{4}\qquad\sqrt{x^{29/4}}`, en: 'Add again.', ar: 'اجمع تاني.' },
    { s: 'Last root: halve', f: texd`y=x^{29/8}`, en: 'One single power. Now it is easy.', ar: 'بقت أس واحد بس. كده سهلة.' },
    { s: 'Power rule', f: texd`y'=\tfrac{29}{8}x^{21/8}`, en: '29/8 − 1 = 21/8.', ar: 'نزّل الأس واطرح واحد:<span class="ltr">29/8 − 1 = 21/8</span>' }], [
    { s: 'First root, inside: add', f: texd`\sqrt{x\cdot x^{1/2}}=\sqrt{x^{3/2}}`, en: 'Work on each part alone, from the <b>inside out</b>.', ar: 'كل جزء لوحده، و <b>من جوه لبره</b>.' },
    { s: 'Its root: halve', f: texd`x^{3/4}`, en: 'Square root: divide the power by 2.', ar: 'الجذر التربيعي بيقسم الأس على 2.' },
    { s: 'Second root, inside: add', f: texd`\sqrt[3]{x^2\cdot x^{3/2}}=\sqrt[3]{x^{7/2}}`, en: '2 + 3/2 = 7/2.', ar: 'اجمع الأسس:<span class="ltr">2 + 3/2 = 7/2</span>' },
    { s: 'Its cube root: divide by 3', f: texd`x^{7/6}`, en: 'Cube root: divide the power by <b>3</b>.', ar: 'الجذر التكعيبي بيقسم الأس على <b>3</b>.' },
    { s: 'Together, then the power rule', f: texd`y=x^{3/4}+x^{7/6}` + texd`y'=\tfrac34x^{-1/4}+\tfrac76x^{1/6}`, en: 'Differentiate term by term.', ar: 'اشتق حد حد.' }]];
  const Roots = ({ ar }) => html`<${Tabbed} tabs=${[tex`\sqrt{x^3\sqrt{x^5\sqrt{x^7}}}`, tex`\sqrt{x\sqrt x}+\sqrt[3]{x^2\sqrt{x^3}}`]} sets=${RT} ar=${ar} />`;

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-line': Line, 'ca-perp': Perp, 'ca-secant': Secant, 'ca-twin': Twin, 'ca-definition': Defn, 'ca-power': Power, 'ca-tangent': Tangent, 'ca-rocket': Rocket, 'ca-roots': Roots });
})();

/* ── part L4 ── */
// Calculus visuals, Lecture 4 (product, quotient, chain, trigonometric, inverse trigonometric and implicit): which rule first, the product rule as a growing rectangle,
// the quotient rule line by line, the chain rule as rates that multiply, common factors, sin and cos with their slopes, sin²x against sin(x²), the inverse functions,
// the slope on the circle, the tangent line in three steps. Every curve is drawn from the function itself.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.cav4-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav4-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav4-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav4-svg text.cav4-mu{ fill:var(--graphite); font-size:14.5px; } .cav4-svg text.cav4-tk{ fill:var(--cak); font-weight:700; } .cav4-svg text.cav4-tr{ fill:var(--pen); font-weight:700; } .cav4-svg text.cav4-to{ fill:var(--ok); font-weight:700; }
.cav4-svg text.cav4-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav4-svg text.cav4-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav4-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav4-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav4-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav4-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav4-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav4-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav4-ds{ stroke-dasharray:6 5; }
.cav4-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav4-eq small{ font-size:.84rem; color:var(--graphite); }
.cav4-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav4-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav4-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav4-ch button{ flex:1 1 auto; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav4-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav4-ch math{ font-size:1em; }
.cav4-tb{ padding:12px 14px 2px; }
.cav4-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav4-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav4-c3 b{ display:block; font-size:1rem; }
.cav4-dv{ display:grid; gap:5px; }
.cav4-dv > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 6px 5px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav4-dv > div.cav4-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav4-dv > div.cav4-off{ opacity:0; }
.cav4-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); }
.cav4-dv > div > span{ display:block; text-align:center; } .cav4-dv math.tml-display{ margin:0; font-size:1.02em; overflow:hidden; }
.cav4-pw{ display:grid; grid-template-columns:auto 1fr auto; gap:6px; margin:8px 0; }
.cav4-pw > div{ border:2px solid var(--line); border-radius:10px; background:var(--paper); padding:6px 8px; text-align:center; min-height:66px; display:grid; align-content:center; gap:3px; transition:border-color .3s, opacity .3s; }
.cav4-pw > div.cav4-off{ opacity:.15; } .cav4-pw > div.cav4-on{ border-color:var(--cak); background:color-mix(in srgb, var(--cak) 12%, var(--paper)); }
.cav4-pw small{ font:600 .77rem/1.2 var(--body); color:var(--graphite); } .cav4-pw math{ font-size:1.2em; }
.cav4-ln{ margin:0; min-height:44px; text-align:center; font-size:.9rem; line-height:1.4; }
.cav4-g2{ display:grid; grid-template-columns:1fr 1fr; gap:6px; }
.cav4-g2 button{ font:600 .84rem/1.2 var(--body); min-height:38px; padding:4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav4-g2 button.cav4-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); } .cav4-g2 button.cav4-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); }
.cav4-big{ min-height:64px; display:grid; place-content:center; text-align:center; font-size:1.12rem; margin:0 0 6px; }
.cav4-dv > div{ min-height:60px; box-sizing:border-box; } .cav4-dv > div.cav4-gone{ display:none; }
.cav4-mc{ display:flex; align-items:center; justify-content:center; gap:5px; margin:0 0 6px; font-size:.9rem; }
.cav4-mc > b{ border:1.5px solid var(--cak); border-radius:8px; padding:4px 9px; background:var(--paper); font-weight:600; } .cav4-mc > i{ font-style:normal; color:var(--pen); font-weight:700; font-size:.84rem; text-align:center; line-height:1.15; }
@media (prefers-reduced-motion: reduce){ .cav4-dv > div, .cav4-pw > div{ transition:none; } }
`;
  if (!document.getElementById('cav4-css')) { const s = document.createElement('style'); s.id = 'cav4-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/^(arcsin|arccos|arctan|sin|cos)/.test(src.slice(i))) { const f = /^(arcsin|arccos|arctan|sin|cos)/.exec(src.slice(i))[0]; i += f.length; const p = src[i] === '^' ? src[i + 1] : ''; if (p) i += 2; a = (p ? `<msup><mi>${f}</mi><mn>${p}</mn></msup>` : `<mi>${f}</mi>`) + (/^\s*\(/.test(src.slice(i)) ? '' : '<mspace width=".17em"/>'); }
        else if (c === '√') { i += 2; const n = seq(']'); i++; a = `<msqrt>${n}</msqrt>`; }
        else if (/[a-zA-ZΔπ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav4-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid, fx = num }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav4-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav4-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav4-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav4-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav4-mu">${fx(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav4-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav4-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav4-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav4-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav4-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav4-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  const Fig = ({ ar, en, arT, reset, children }) => html`<figure className="fig"><div className="fig-stage"><div className="cav4-w" dir="ltr">${children}</div></div><${Cap} en=${en} ar=${arT} showAr=${ar} />${reset && html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${reset}>↻ Reset</button></div>`}</figure>`;
  const n2 = v => num(Math.round(v * 1000) / 1000), par = v => v < 0 ? `(${num(v)})` : num(v);

  /* worked lines, the last three stay on screen: { s: small label, f: formula, en, ar } */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200), a = Math.max(0, i - 2);
    return html`<div className="fig-stage"><div className="cav4-w" dir="ltr"><div className="cav4-dv">${rows.map((r, j) => html`<div key=${j} className=${j < a || j > a + 2 ? 'cav4-gone' : j > i ? 'cav4-off' : j === i ? 'cav4-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav4-w cav4-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };

  /* ── section 0: what is the last operation? ── */
  const RULES = ['product', 'quotient', 'chain', 'only powers or a sum'];
  const WH = [
    { q: texd`y=x^2\sin x`, a: 0, d: texd`y'=2x\sin x+x^2\cos x`, en: 'The last thing you calculate is a <b>multiplication</b>: x² times sin x.', ar: 'آخر عملية هتعملها هي <b>ضرب</b> المربع في الـ sin.' },
    { q: texd`y=\frac{x^2-2}{x^2+1}`, a: 1, d: texd`y'=\frac{6x}{(x^2+1)^2}`, en: 'The last operation is a <b>division</b>, with x on top and below.', ar: 'آخر عملية <b>قسمة</b>، والـ x موجودة فوق وتحت.' },
    { q: texd`y=(x^3+x-1)^5`, a: 2, d: texd`y'=5(x^3+x-1)^4(3x^2+1)`, en: 'The last operation is a <b>power of a bracket</b>: a function inside a function.', ar: 'آخر عملية <b>أس على قوس</b>، يعني دالة جوه دالة.' },
    { q: texd`y=\frac{4}{x^6}`, a: 3, d: texd`y'=-24x^{-7}=-\frac{24}{x^7}`, en: 'Only a <b>number</b> on top: write 4x⁻⁶ and use the power rule.', ar: 'البسط <b>رقم بس</b>: اكتبها بأس سالب واستخدم قاعدة القوة.' },
    { q: texd`y=\sin x+\cos x+\tan x`, a: 3, d: texd`y'=\cos x-\sin x+\sec^2x`, en: 'The last operation is a <b>sum</b>: treat each term alone.', ar: 'آخر عملية <b>جمع</b>: اشتق كل حد لوحده.' },
    { q: texd`y=\sqrt{x^2+4}`, a: 2, d: texd`y'=\frac{x}{\sqrt{x^2+4}}`, en: 'The last operation is the <b>root of something</b>: chain rule.', ar: 'آخر عملية <b>جذر لحاجة</b>، يبقى السلسلة.' },
    { q: texd`y=x^2(3-x)^7`, a: 0, d: texd`y'=2x(3-x)^7-7x^2(3-x)^6`, en: 'The <b>product</b> comes first. The bracket then needs the chain rule inside it.', ar: 'الـ <b>ضرب</b> الأول، والقوس محتاج السلسلة وإنت جواه.' },
    { q: texd`y=\frac{(x^3+4)^5}{8}`, a: 2, d: texd`y'=\frac{15}{8}x^2(x^3+4)^4`, en: 'Only a <b>number</b> below: take 1/8 out. What is left is a power of a bracket.', ar: 'المقام <b>رقم بس</b>: طلّع التُمن بره، واللي فاضل أس على قوس.' }];
  function Which({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(null), w = WH[k], ok = p === w.a, go = j => { setK(j); setP(null); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav4-w" dir="ltr">
      <div className="cav4-big">${T(w.q)}</div>
      <div className="cav4-g2">${RULES.map((r, j) => html`<button key=${j} className=${p === j ? (ok ? 'cav4-ok' : 'cav4-no') : ''} aria-pressed=${String(p === j)} onClick=${() => setP(j)}>${r}</button>`)}</div>
      <div className="cav4-big" style=${{ margin: '6px 0 0' }}>${ok ? T(w.d) : ''}</div></div></div>
      <${Cap} en=${p == null ? 'Put a number for x in your head. What would you calculate <b>last</b>?' : ok ? w.en : 'Not that one. Which operation comes <b>last</b>?'}
        ar=${p == null ? 'تخيل إنك حطيت رقم مكان x. إيه <b>آخر</b> حاجة هتحسبها؟' : ok ? w.ar : 'مش دي. إيه العملية اللي بتيجي <b>في الآخر</b>؟'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => go(Math.max(0, k - 1))} disabled=${k === 0}>‹ Back</button><button className="fig-btn" onClick=${() => go((k + 1) % WH.length)}>${k + 1} / ${WH.length} ›</button></div></figure>`;
  }

  /* ── section 1: the product rule is a growing rectangle; f = x² + 1 and g = x + 2 at x = 1 ── */
  function Product({ ar }) {
    const [h, setH] = useState(.6), U = 34, f = 2, g = 3, df = 2 * h + h * h, dg = h, X = 56, Y = 146, a = df * g / (h || 1), c = df * dg / (h || 1);
    const W = f * U, H = g * U, w = df * U, t = dg * U;
    return html`<${Fig} ar=${ar} reset=${() => setH(.6)} en=${h === 0 ? 'The corner is gone. What is left is <b>f ′g + f g′</b> = 6 + 2 = <b>8</b>. Multiplying f ′ · g′ gives only 2: wrong.' : 'Area = f · g. When x grows by h, a <b>red</b> strip, a <b>green</b> strip and a small corner appear. Slide h to 0.'}
      arT=${h === 0 ? 'الركن اختفى، وفضل الشريطين: 6 زائد 2 يعني <b>8</b>. أما ضرب المشتقتين فبيدي 2 بس، وده غلط.' : 'المساحة هي f في g. لما x تزيد h بيظهر شريط <b>أحمر</b> وشريط <b>أخضر</b> وركن صغير. وصّل h لصفر.'}>
      <svg className="cav4-svg" viewBox="0 0 300 168" role="img" aria-label=${`A rectangle with sides f = 2 and g = 3 that grows when x grows by ${h}`}>
        <rect x=${X} y=${Y - H} width=${W} height=${H} fill="var(--cak)" fillOpacity=".16" stroke="var(--cak)" strokeWidth="2" />
        ${h > 0 && html`<g><rect x=${X + W} y=${Y - H} width=${w} height=${H} fill="var(--pen)" fillOpacity=".3" stroke="var(--pen)" strokeWidth="1.6" /><rect x=${X} y=${Y - H - t} width=${W} height=${t} fill="var(--ok)" fillOpacity=".3" stroke="var(--ok)" strokeWidth="1.6" /><rect x=${X + W} y=${Y - H - t} width=${w} height=${t} fill="var(--graphite)" fillOpacity=".3" stroke="var(--graphite)" strokeWidth="1.4" /></g>`}
        <text x=${X + W / 2} y=${Y - H / 2 + 5} textAnchor="middle">f · g</text><text x=${X + W / 2} y=${Y + 17} textAnchor="middle" className="cav4-tk">f = 2</text><text x=${X - 8} y=${Y - H / 2 + 5} textAnchor="end" className="cav4-tk">g = 3</text>
        ${h >= .3 && html`<g><text x=${X + W + w / 2} y=${Y + 17} textAnchor="middle" className="cav4-tr">Δf</text><text x=${X - 8} y=${Y - H - t / 2 + 5} textAnchor="end" className="cav4-to">Δg</text></g>`}</svg>
      <div className="cav4-c3"><div style=${{ borderColor: 'var(--pen)' }}>red ÷ h<b>${n2(h ? a : 6)}</b></div><div style=${{ borderColor: 'var(--ok)' }}>green ÷ h<b>2</b></div><div>corner ÷ h<b>${n2(h ? c : 0)}</b></div></div>
      <${Slide} label="f = x² + 1, g = x + 2 at x = 1; h" val=${num(h)} min=${0} max=${1} step=${.05} v=${h} set=${v => setH(r5(v))} /></${Fig}>`;
  }

  /* ── section 2: quotient rule, line by line ── */
  const QT = [[
    { s: 'The pieces', f: texd`f'=2x,\qquad g'=2x`, en: 'Top f = x² − 2, bottom g = x² + 1. Write both derivatives first.', ar: 'البسط ومشتقته والمقام ومشتقته: اكتبهم على جنب الأول.' },
    { s: '(f ′g − f g′) over g²', f: texd`\frac{(2x)(x^2+1)-(x^2-2)(2x)}{(x^2+1)^2}`, en: 'Start with the derivative of the <b>top</b>, then the minus.', ar: 'ابدأ بمشتقة <b>البسط</b>، وبعدها السالب.' },
    { s: 'Open the top only', f: texd`\frac{2x^3+2x-2x^3+4x}{(x^2+1)^2}`, en: 'The minus goes to both terms: −(2x³ − 4x) = −2x³ + 4x.', ar: 'السالب بيدخل على الحدين، فالتاني بيبقى موجب.' },
    { s: 'Cancel and add', f: texd`y'=\frac{6x}{(x^2+1)^2}`, en: '2x³ cancels. Leave the bottom as a square.', ar: 'الحدين التكعيبي راحوا مع بعض. وسيب المقام تربيع زي ما هو.' }], [
    { s: 'The pieces', f: texd`f'=3,\qquad g'=-1`, en: 'Top f = 3z + 9, bottom g = 2 − z. The derivative below is <b>−1</b>.', ar: 'خلي بالك: مشتقة المقام <b>سالب واحد</b>.' },
    { s: '(f ′g − f g′) over g²', f: texd`\frac{3(2-z)-(3z+9)(-1)}{(2-z)^2}`, en: 'Keep −1 in brackets.', ar: 'حط السالب واحد بين قوسين.' },
    { s: 'Minus times minus', f: texd`\frac{6-3z+3z+9}{(2-z)^2}`, en: 'Minus times minus gives plus.', ar: 'سالب في سالب بيدّي موجب.' },
    { s: 'Cancel and add', f: texd`w'=\frac{15}{(2-z)^2}`, en: '3z cancels, 6 + 9 = 15.', ar: 'الـ 3z راحت، و 6 زائد 9 يعني 15.' }], [
    { s: 'The pieces', f: texd`f'=\frac{2}{\sqrt x},\qquad g'=2x`, en: 'Top f = 4√x: 4 · 1/(2√x) = 2/√x.', ar: 'مشتقة البسط 2 على الجذر، ومشتقة المقام 2x.' },
    { s: '(f ′g − f g′) over g²', f: texd`\frac{\frac{2}{\sqrt x}(x^2-2)-4\sqrt x\,(2x)}{(x^2-2)^2}`, en: 'A correct answer already, only not tidy.', ar: 'دي إجابة صح، بس محتاجة ترتيب.' },
    { s: 'Top and bottom times √x', f: texd`\frac{2(x^2-2)-8x^2}{\sqrt x\,(x^2-2)^2}`, en: '√x · √x = x, so the small fraction disappears.', ar: 'اضرب فوق وتحت في الجذر عشان الكسر الصغير يختفي.' },
    { s: 'Add', f: texd`y'=\frac{-6x^2-4}{\sqrt x\,(x^2-2)^2}`, en: '2x² − 4 − 8x² = −6x² − 4.', ar: 'اجمع الحدود المتشابهة في البسط وخلاص.' }]];
  const Quotient = ({ ar }) => html`<${Tabbed} tabs=${[tex`\frac{x^2-2}{x^2+1}`, tex`\frac{3z+9}{2-z}`, tex`\frac{4\sqrt x}{x^2-2}`]} sets=${QT} ar=${ar} />`;

  /* ── section 3: the chain rule, rates that multiply ── */
  const CH = [
    { t: tex`(x^3+x-1)^5`, v: 'x', u: tex`u=x^3+x-1`, y: tex`y=u^5`, du: tex`3x^2+1`, dy: tex`5u^4`, r: texd`y'=5(x^3+x-1)^4(3x^2+1)`, at: 'x = 1', nu: '4', ny: '5', n: '20', s: 'u = 1' },
    { t: tex`\sqrt{2x^2+1}`, v: 'x', u: tex`u=2x^2`, y: tex`y=\sqrt{u+1}`, du: tex`4x`, dy: tex`\frac{1}{2\sqrt{u+1}}`, r: texd`y'=\frac{2x}{\sqrt{2x^2+1}}`, at: 'x = 2', nu: '8', ny: '1/6', n: '4/3', s: 'u = 8' },
    { t: tex`\sqrt{100+8t}`, v: 't', u: tex`u=100+8t`, y: tex`P=\sqrt u`, du: tex`8`, dy: tex`\frac{1}{2\sqrt u}`, r: texd`P'=\frac{4}{\sqrt{100+8t}}`, at: 't = 2', nu: '8', ny: '0.0464', n: '0.371', s: 'u = 116' }];
  function ChainIn({ d, ar }) {
    const Y = d.v === 't' ? 'P' : 'y', steps = [
      { en: '<b>(1)</b> Call the inside u.', ar: '<b>أول خطوة:</b> سمّي اللي جوه u.' },
      { en: '<b>(2)</b> Differentiate the <b>outside</b>, with u untouched.', ar: '<b>تاني خطوة:</b> اشتق <b>اللي بره</b> وسيب u زي ما هي.' },
      { en: '<b>(3)</b> Find the derivative of the <b>inside</b>. The two are multiplied.', ar: '<b>تالت خطوة:</b> هات مشتقة <b>اللي جوه</b>، والاتنين هيتضربوا في بعض.' },
      { en: '<b>(4)</b> Put the inside back: only ' + d.v + ' in the answer.', ar: '<b>رابع خطوة:</b> رجّع u لأصلها، عشان الإجابة تبقى بالمتغير الأصلي بس.' },
      { en: `Check at ${d.at} (${d.s}): u moves <b>${d.nu}</b> times as fast as ${d.v}, ${Y} moves <b>${d.ny}</b> times as fast as u. Together: <b>${d.n}</b>.`, ar: `بالأرقام: السرعتين بيتضربوا في بعض، <b><bdi dir="ltr">${d.ny} · ${d.nu}</bdi></b>، والناتج <b>${d.n}</b>.` }];
    const [i, ctl] = useSteps(steps.length, 3200), c = j => i < j ? 'cav4-off' : i === j ? 'cav4-on' : '';
    return html`<div className="fig-stage"><div className="cav4-w" dir="ltr">
      <div className="cav4-mc" style=${{ minHeight: '34px' }}><b>${d.v}</b><i>${i >= 4 ? '× ' + d.nu : ''} →</i><b>${T(d.u)}</b><i>${i >= 4 ? '× ' + d.ny : ''} →</i><b>${T(d.y)}</b></div>
      <div className="cav4-pw" style=${{ gridTemplateColumns: '1fr auto 1fr', alignItems: 'center' }}><div className=${c(1)}>${T(d.dy)}<small>outside ′</small></div><b>·</b><div className=${c(2)}>${T(d.du)}<small>inside ′</small></div></div>
      <div className=${'cav4-ln ' + pop(i >= 3)} style=${{ minHeight: '54px' }}>${T(d.r)}</div></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Chain({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav4-w cav4-tb" dir="ltr"><${Chips} items=${CH.map(d => d.t)} on=${k} pick=${setK} /></div><${ChainIn} key=${k} d=${CH[k]} ar=${ar} /></figure>`; }

  /* ── section 4: product or quotient with the chain rule, then the common factor ── */
  const FC = [[
    { s: 'Product rule, chain rule inside', f: texd`2x(3-x)^7+x^2\cdot7(3-x)^6(-1)`, en: 'The −1 is the derivative of 3 − x. This line is already a full answer.', ar: 'السالب واحد هو مشتقة اللي جوه القوس. والسطر ده لوحده إجابة كاملة.' },
    { s: 'Smaller powers outside', f: texd`x(3-x)^6\,[2(3-x)-7x]`, en: 'From x and x² take <b>x</b>. From the powers 7 and 6 take <b>6</b>.', ar: 'خد <b>أصغر أس</b> من كل حاجة: x واحدة، والقوس أس 6.' },
    { s: 'Add inside', f: texd`x(3-x)^6(6-9x)`, en: '6 − 2x − 7x = 6 − 9x.', ar: 'اجمع اللي جوه القوس الكبير.' },
    { s: 'Take 3 out', f: texd`y'=3x(3-x)^6(2-3x)`, en: 'Now you can see where the slope is 0: x = 0, 3 and 2/3.', ar: 'كده باين الميل بصفر فين: عند 0 و 3 و <bdi dir="ltr">2/3</bdi>.' }], [
    { s: 'Product rule, chain rule inside', f: texd`4(x+2)^3(3x-1)^2+6(x+2)^4(3x-1)`, en: 'The 6 is 2 · 3: the power 2 and the inside derivative 3.', ar: 'الـ 6 جاية من الأس 2 في مشتقة اللي جوه 3.' },
    { s: 'Smaller powers outside', f: texd`2(x+2)^3(3x-1)[2(3x-1)+3(x+2)]`, en: 'Smaller powers: 3 and 1. And 2 divides both 4 and 6.', ar: 'أصغر أس للأول 3 وللتاني 1، والـ 2 مشتركة بين 4 و 6.' },
    { s: 'Add inside', f: texd`y'=2(x+2)^3(3x-1)(9x+4)`, en: '6x − 2 + 3x + 6 = 9x + 4.', ar: 'اجمع الباقي بين القوسين الكبار.' }], [
    { s: 'The bottom, alone', f: texd`[(x^2+4)^2]'=4x(x^2+4)`, en: 'Chain rule: 2(x² + 4) · 2x.', ar: 'مشتقة المقام لوحده بالسلسلة، على جنب.' },
    { s: 'Quotient rule', f: texd`\frac{3x^2(x^2+4)^2-x^3\cdot4x(x^2+4)}{(x^2+4)^4}`, en: 'The square of (...)² is (...)⁴.', ar: 'تربيع القوس اللي أسه 2 بيبقى أسه 4.' },
    { s: 'Cancel one bracket', f: texd`\frac{3x^2(x^2+4)-4x^4}{(x^2+4)^3}`, en: 'One (x² + 4) leaves <b>each</b> term on top and one leaves below.', ar: 'اشطب قوس واحد من <b>كل</b> حد فوق ومن تحت.' },
    { s: 'Add on top', f: texd`y'=\frac{x^2(12-x^2)}{(x^2+4)^3}`, en: '3x⁴ + 12x² − 4x⁴ = 12x² − x⁴.', ar: 'اجمع البسط وخد المربع عامل مشترك.' }]];
  const Factor = ({ ar }) => html`<${Tabbed} tabs=${[tex`x^2(3-x)^7`, tex`(x+2)^4(3x-1)^2`, tex`\frac{x^3}{(x^2+4)^2}`]} sets=${FC} ar=${ar} />`;

  /* ── section 6: sin and cos, the slope above is the height below ── */
  const P12 = ['0', 'π/12', 'π/6', 'π/4', 'π/3', '5π/12', 'π/2', '7π/12', '2π/3', '3π/4', '5π/6', '11π/12', 'π', '13π/12', '7π/6', '5π/4', '4π/3', '17π/12', '3π/2', '19π/12', '5π/3', '7π/4', '11π/6', '23π/12', '2π'];
  const PT = [Math.PI / 2, Math.PI, 3 * Math.PI / 2, 2 * Math.PI], fpi = v => P12[Math.round(v * 12 / Math.PI)];
  function SinCos({ ar }) {
    const [k, setK] = useState(0), [j, setJ] = useState(0), x = j * Math.PI / 12, f = k ? Math.cos : Math.sin, d = k ? v => -Math.sin(v) : Math.cos, m = d(x), y = f(x), D = 2 * Math.PI + .2;
    const g = win([-.2, D], [-1.35, 1.35], [22, 12, 244, 62]), q = win([-.2, D], [-1.35, 1.35], [22, 98, 244, 62]), mp = fpi(x).replace(/^(\d*)π\/(\d+)$/, '{$1π/$2}');
    return html`<${Fig} ar=${ar} reset=${() => { setK(0); setJ(0); }} en=${(k ? 'cos x' : 'sin x') + ' above, its derivative below. ' + (Math.abs(m) < 1e-9 ? 'Flat tangent: the slope is <b>0</b>.' : m > 0 ? 'Rising: the slope is <b>positive</b>.' : 'Falling: the slope is <b>negative</b>.') + (k && j < 12 && j > 0 ? ' That is the minus in −sin x.' : '')}
      arT=${'الدالة فوق ومشتقتها تحت. ' + (Math.abs(m) < 1e-9 ? 'المماس أفقي، فالميل <b>صفر</b>.' : m > 0 ? 'المنحنى طالع، فالميل <b>موجب</b>.' : 'المنحنى نازل، فالميل <b>سالب</b>.') + (k && j < 12 && j > 0 ? ' وده سبب السالب.' : '')}>
      <${Chips} items=${['sin x', 'cos x']} on=${k} pick=${setK} />
      <svg className="cav4-svg" viewBox="0 0 300 168" role="img" aria-label=${`Above ${k ? 'cos' : 'sin'} x with its tangent at x = ${fpi(x)}, slope ${n2(m)}; below the derivative`}>
        <path d=${`M${g.X(x)} 12V160`} className="cav4-gr cav4-ds" style=${{ stroke: 'var(--graphite)' }} />
        <${Axes} g=${g} xt=${PT} yt=${[]} fx=${fpi} yl=${k ? 'cos x' : 'sin x'} /><${Clip} g=${g}><${Curve} g=${g} f=${f} /><${Curve} g=${g} f=${v => y + m * (v - x)} c="cav4-l2" a=${x - .9} b=${x + .9} /></${Clip}><${Dot} g=${g} x=${x} y=${y} />
        <${Axes} g=${q} xt=${PT} yt=${[]} fx=${fpi} yl=${k ? '−sin x' : 'cos x'} /><${Clip} g=${q}><${Curve} g=${q} f=${d} c="cav4-l3 cav4-ds" />${j > 0 && html`<${Curve} g=${q} f=${d} c="cav4-l3" a=${0} b=${x} />`}</${Clip}><${Dot} g=${q} x=${x} y=${m} c="var(--pen)" /></svg>
      <p className="cav4-eq">${M((k ? 'slope = − sin ' : 'slope = cos ').replace('slope', 'm') + mp + ' = ' + n2(m))}</p>
      <${Slide} label="x" val=${fpi(x)} min=${0} max=${24} step=${1} v=${j} set=${setJ} /></${Fig}>`;
  }

  /* ── section 7: sin²x and sin(x²), the same two machines in another order ── */
  function InOut({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(1), f = k ? v => Math.sin(v * v) : v => Math.sin(v) ** 2, m = k ? 2 * x * Math.cos(x * x) : 2 * Math.sin(x) * Math.cos(x), y = f(x), g = win([-.15, 3.1], [-1.3, 1.45], [20, 12, 248, 116]), X = num(x);
    return html`<${Fig} ar=${ar} reset=${() => { setK(0); setX(1); }} en=${k ? 'First the square, then sin. The <b>outside is sin</b>: cos of the same angle, times 2x.' : 'First sin, then the square. The <b>outside is the square</b>: 2 sin x, times cos x.'}
      arT=${k ? 'التربيع الأول وبعده sin. يعني <b>اللي بره هو sin</b>: الزاوية تفضل زي ما هي، واضرب في مشتقتها.' : 'الـ sin الأول وبعده التربيع. يعني <b>اللي بره هو التربيع</b>: نزّل الـ 2 واضرب في cos.'}>
      <${Chips} items=${[tex`\sin^2x`, tex`\sin(x^2)`]} on=${k} pick=${setK} />
      <div className="cav4-mc"><b>x</b><i>→</i><b>${k ? '( )²' : 'sin'}</b><i>→</i><b>${k ? 'sin' : '( )²'}</b><i>→</i><b>y</b></div>
      <svg className="cav4-svg" viewBox="0 0 300 136" role="img" aria-label=${`The curve ${k ? 'sin of x squared' : 'sin squared x'} with its tangent at x = ${x}`}><${Axes} g=${g} xt=${[1, 2, 3]} yt=${[-1, 1]} /><${Clip} g=${g}><${Curve} g=${g} f=${f} /><${Curve} g=${g} f=${v => y + m * (v - x)} c="cav4-l2" a=${x - .5} b=${x + .5} /></${Clip}><${Dot} g=${g} x=${x} y=${y} /></svg>
      <p className="cav4-eq">${M(k ? `m = 2x cos (x^2) = ${n2(m)}` : `m = 2 sin x cos x = ${n2(m)}`)}</p>
      <${Slide} label="x (radians)" val=${X} min=${0} max=${3} step=${.1} v=${x} set=${v => setX(r5(v))} /></${Fig}>`;
  }

  /* ── section 8: the three inverse functions the exam uses at x = 0 ── */
  const AR = [
    { n: 'arcsin', f: Math.asin, d: x => 1 / Math.sqrt(1 - x * x), x: [-1.15, 1.15], y: [-1.75, 1.75], xt: [-1, 1], yt: [-1, 1], r: .9, a: -1, b: 1, s: x => `m = {1/√[1 − ${par(x)}^2]}` },
    { n: 'arccos', f: Math.acos, d: x => -1 / Math.sqrt(1 - x * x), x: [-1.15, 1.15], y: [-.3, 3.4], xt: [-1, 1], yt: [1, 2, 3], r: .9, a: -1, b: 1, s: x => `m = −{1/√[1 − ${par(x)}^2]}` },
    { n: 'arctan', f: Math.atan, d: x => 1 / (1 + x * x), x: [-3.2, 3.2], y: [-1.75, 1.75], xt: [-3, -2, -1, 1, 2, 3], yt: [-1, 1], r: 3, st: .25, a: -3.2, b: 3.2, s: x => `m = {1/1 + ${par(x)}^2}` }];
  function Arc({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(0), w = AR[k], m = w.d(x), y = w.f(x), g = win(w.x, w.y, [14, 12, 258, 140]), z = Math.abs(x) < 1e-9, dx = (w.x[1] - w.x[0]) * .16;
    return html`<${Fig} ar=${ar} reset=${() => { setK(0); setX(0); }} en=${z ? `At 0 the slope of ${w.n} x is <b>${num(m)}</b>. This is the exam's favourite point.` : ['Near the ends the root goes to 0, so the curve becomes <b>very steep</b>.', 'The same curve as arcsin, turned over: the same slope with a <b>minus</b>.', 'No root here: far from 0 the curve becomes <b>almost flat</b>.'][k]}
      arT=${z ? `عند الصفر الميل <b><bdi dir="ltr">${num(m)}</bdi></b>، ودي النقطة المفضلة في الامتحان.` : ['قريب من الأطراف الجذر بيقرب من صفر، فالمنحنى بيبقى <b>واقف تقريبًا</b>.', 'نفس منحنى arcsin بس مقلوب، فنفس الميل <b>بالسالب</b>.', 'مفيش جذر هنا، وكل ما تبعد عن الصفر المنحنى <b>بيفرد</b>.'][k]}>
      <${Chips} items=${AR.map(a => a.n)} on=${k} pick=${j => { setK(j); setX(0); }} />
      <svg className="cav4-svg" viewBox="0 0 300 162" role="img" aria-label=${`The graph of ${w.n} x with its tangent at x = ${x}, slope ${n2(m)}`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} /><${Clip} g=${g}><${Curve} g=${g} f=${w.f} a=${w.a} b=${w.b} /><${Curve} g=${g} f=${v => y + m * (v - x)} c="cav4-l2" a=${x - dx} b=${x + dx} /></${Clip}><${Dot} g=${g} x=${x} y=${y} /></svg>
      <p className="cav4-eq">${M(w.s(x) + ' = ' + n2(m))}</p>
      <${Slide} label="x" val=${num(x)} min=${-w.r} max=${w.r} step=${w.st || .1} v=${x} set=${v => setX(r5(v))} /></${Fig}>`;
  }

  /* ── section 12: x² + y² = 25, one x and two slopes ── */
  function Implicit({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(3), r = Math.sqrt(25 - x * x), y = k ? -r : r, m = -x / y, v = r === 0, g = win([-6.4, 6.4], [-6.4, 6.4], [6, 10, 158, 158]), whole = Number.isInteger(r), Y = whole ? num(y) : num(Math.round(y * 100) / 100), S = whole ? fr(m) : n2(m);
    return html`<${Fig} ar=${ar} reset=${() => { setK(0); setX(3); }} en=${v ? 'y = 0: you cannot divide by y. The tangent is <b>vertical</b> and has no slope.' : 'Every y gives a y ′: <b>2x + 2y y ′ = 0</b>. One x has two points here, so the slope needs <b>x and y</b>.'}
      arT=${v ? 'الـ y بصفر وماينفعش نقسم عليها. المماس <b>رأسي</b> ومالوش ميل.' : 'كل y بتطلّع معاها مشتقتها. ونفس الـ x ليها نقطتين، عشان كده الميل محتاج <b>x و y</b> مع بعض.'}>
      <${Chips} items=${['upper half', 'lower half']} on=${k} pick=${setK} />
      <svg className="cav4-svg" viewBox="0 0 300 176" role="img" aria-label=${`The circle x squared plus y squared = 25 with its tangent at (${num(x)}, ${Y})`}><${Axes} g=${g} xt=${[-5, 5]} yt=${[-5, 5]} />
        <circle cx=${g.X(0)} cy=${g.Y(0)} r=${g.X(5) - g.X(0)} className="cav4-cv" />
        <${Clip} g=${g}>${v ? html`<path d=${`M${g.X(x)} 0V200`} className="cav4-l2" />` : html`<${Curve} g=${g} f=${t => y + m * (t - x)} c="cav4-l2" />`}<path d=${`M${g.X(0)} ${g.Y(0)}L${g.X(x)} ${g.Y(y)}`} className="cav4-ax cav4-ds" /></${Clip}><${Dot} g=${g} x=${x} y=${y} c="var(--pen)" />
        <text x="190" y="50">x = ${num(x)}</text><text x="190" y="76">y ${whole ? '=' : '≈'} ${Y}</text><text x="190" y="110" className="cav4-tk">y ′ = −x / y</text><text x="190" y="136" className="cav4-tr">${v ? 'no slope' : `y ′ ${whole ? '=' : '≈'} ${S.replace(/[{}]/g, '').replace('/', ' / ')}`}</text></svg>
      <${Slide} label="x of the point" val=${num(x)} min=${-5} max=${5} step=${1} v=${x} set=${setX} /></${Fig}>`;
  }

  /* ── section 13: the tangent line in three steps, the section's three examples ── */
  const ex = Math.exp, TS = [
    { t: tex`y=\sqrt{x^2+16}`, f: x => Math.sqrt(x * x + 16), p: [3, 5], m: 3 / 5, w: [[-1.5, 8], [-.6, 9]], xt: [2, 4, 6], yt: [4, 8], r: [
      { f: texd`y_1=\sqrt{9+16}=5`, en: 'Only x = 3 is given: put it in the <b>original</b> function to get y.', ar: 'مديك x بس، فعوّض في <b>الدالة الأصلية</b> عشان تجيب y.' },
      { f: texd`y'=\frac{2x}{2\sqrt{x^2+16}}=\frac{x}{\sqrt{x^2+16}}`, en: '<b>(i)</b> Find y ′ (chain rule).', ar: '<b>أول خطوة:</b> هات المشتقة بالسلسلة.' },
      { f: texd`m=\frac{3}{\sqrt{9+16}}=\frac35`, en: '<b>(ii)</b> The slope is y ′ at the point.', ar: '<b>تاني خطوة:</b> عوّض بالنقطة يطلع الميل.' },
      { f: texd`y-5=\frac35(x-3)`, en: '<b>(iii)</b> Write the line. Opened: y = 3x/5 + 16/5.', ar: '<b>تالت خطوة:</b> اكتب معادلة الخط. ومش شرط تفكها.' }] },
    { t: tex`x^2+y^2=25`, circle: true, p: [3, 4], m: -3 / 4, w: [[-10.2, 10.2], [-5.6, 6.2]], xt: [-5, 5], yt: [], r: [
      { f: texd`3^2+4^2=25`, en: 'The point (3, 4) is given. Check that it is on the curve.', ar: 'النقطة موجودة في السؤال. اتأكد إنها على المنحنى.' },
      { f: texd`2x+2y\,y'=0`, en: '<b>(i)</b> Differentiate both sides.', ar: '<b>أول خطوة:</b> اشتق الطرفين.' },
      { f: texd`6+8y'=0,\quad m=-\frac34`, en: '<b>(ii)</b> Put x = 3 and y = 4 at once.', ar: '<b>تاني خطوة:</b> عوّض بالنقطة على طول.' },
      { f: texd`y-4=-\frac34(x-3)`, en: '<b>(iii)</b> Write the line. Opened: y = −3x/4 + 25/4.', ar: '<b>تالت خطوة:</b> اكتب معادلة الخط.' }] },
    { t: tex`y^2+ye^x=e^{2x}+1`, f: x => (Math.sqrt(5 * ex(2 * x) + 4) - ex(x)) / 2, p: [0, 1], m: 1 / 3, w: [[-3.6, 2.6], [-.5, 3.4]], xt: [-3, -2, -1, 1, 2], yt: [2, 3], r: [
      { f: texd`1^2+1\cdot e^0=e^0+1`, en: 'Point (0, 1): both sides are 2, so it is on the curve.', ar: 'الطرفين بـ 2 عند النقطة، يبقى هي على المنحنى.' },
      { f: texd`2y\,y'+y'e^x+ye^x=2e^{2x}`, en: '<b>(i)</b> Differentiate. y times eˣ is a <b>product</b>: two terms.', ar: '<b>أول خطوة:</b> اشتق. والـ y في الـ e دي <b>ضرب</b>، يعني حدين.' },
      { f: texd`2y'+y'+1=2,\quad m=\frac13`, en: '<b>(ii)</b> Put x = 0, y = 1 and e⁰ = 1.', ar: '<b>تاني خطوة:</b> عوّض بالنقطة، وأي رقم أس صفر بواحد.' },
      { f: texd`y-1=\frac13(x-0)\Rightarrow y=\frac13x+1`, en: '<b>(iii)</b> Do not stop at m: write the line.', ar: '<b>تالت خطوة:</b> ماتقفش عند الميل، اكتب المعادلة.' }] }];
  function StepsIn({ d, ar }) {
    const [i, ctl] = useSteps(4, 3800), g = win(d.w[0], d.w[1], [12, 12, 260, 260 * (d.circle ? (d.w[1][1] - d.w[1][0]) / (d.w[0][1] - d.w[0][0]) : .46)]), [a, b] = d.p, H = Math.ceil(g.box[3] + 22);
    return html`<div className="fig-stage"><div className="cav4-w" dir="ltr">
      <svg className="cav4-svg" viewBox=${`0 0 300 ${H}`} role="img" aria-label=${`The curve, the point (${a}, ${b}) and the tangent line`}><${Axes} g=${g} xt=${d.xt} yt=${d.yt} />${d.circle ? html`<circle cx=${g.X(0)} cy=${g.Y(0)} r=${g.X(5) - g.X(0)} className="cav4-cv" />` : html`<${Clip} g=${g}><${Curve} g=${g} f=${d.f} /></${Clip}>`}
        ${i >= 2 && html`<${Clip} g=${g}><${Curve} g=${g} f=${x => b + d.m * (x - a)} c=${'cav4-l2' + (i < 3 ? ' cav4-ds' : '')} /></${Clip}>`}<${Dot} g=${g} x=${a} y=${b} c="var(--pen)" /><text x=${g.X(a) + (d.circle ? 10 : -4)} y=${g.Y(b) - 10} textAnchor=${d.circle ? 'start' : 'end'} className="cav4-hl">(${a}, ${b})</text></svg>
      <div className="cav4-dv" style=${{ marginTop: '6px' }}><div className="cav4-on" style=${{ display: 'grid', placeContent: 'center' }}>${T(d.r[i].f)}</div></div></div></div>
      <${Cap} ...${d.r[i]} showAr=${ar} /><${Bar} steps=${d.r} i=${i} ctl=${ctl} />`;
  }
  function TanSteps({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav4-w cav4-tb" dir="ltr"><${Chips} items=${['example 1', 'example 2', 'example 3']} on=${k} pick=${setK} /><p className="cav4-eq" style=${{ margin: 0 }}>${T(TS[k].t)}</p></div><${StepsIn} key=${k} d=${TS[k]} ar=${ar} /></figure>`; }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-which-rule': Which, 'ca-product': Product, 'ca-quotient': Quotient, 'ca-chain': Chain, 'ca-factor': Factor, 'ca-sincos': SinCos, 'ca-inout': InOut, 'ca-arc': Arc, 'ca-implicit': Implicit, 'ca-tangent-steps': TanSteps });
})();

/* ── part L5 ── */
// Calculus visuals, Lecture 5 (applications of the derivative): the book's two graphs point by point, the sign chart built line by line, the four ways to bend,
// f, f' and f'' on top of each other, the full cubic question, one graph coloured by f' or by f'', the closed interval, the slanted asymptote, two maximizing and two minimizing problems.
// Every curve is drawn from the function itself (the two book graphs are redrawn from the printed figures); the examples and their numbers are the lecture's, the section's or the book's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.cav5-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav5-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav5-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav5-svg text.cav5-mu{ fill:var(--graphite); font-size:14.5px; } .cav5-svg text.cav5-tk{ fill:var(--cak); font-weight:700; } .cav5-svg text.cav5-tr{ fill:var(--pen); font-weight:700; } .cav5-svg text.cav5-to{ fill:var(--ok); font-weight:700; }
.cav5-svg text.cav5-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav5-svg text.cav5-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav5-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav5-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav5-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav5-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav5-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav5-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav5-ds{ stroke-dasharray:6 5; }
.cav5-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav5-eq small{ font-size:.84rem; color:var(--graphite); }
.cav5-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav5-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav5-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav5-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav5-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav5-ch math{ font-size:1em; }
.cav5-tb{ padding:12px 14px 2px; }
.cav5-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav5-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav5-c3 b{ display:block; font-size:1rem; }
.cav5-ch.cav5-lt{ gap:3px; } .cav5-ch.cav5-lt button{ font-size:.9rem; padding:4px 0; }
.cav5-ch + .cav5-ch{ margin-top:-2px; }
.cav5-c3.cav5-c4{ grid-template-columns:repeat(4, minmax(0,1fr)); } .cav5-c3.cav5-c2{ grid-template-columns:1fr 1fr; }
.cav5-c3 > div.cav5-mx{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .cav5-c3 > div.cav5-mn{ border-color:var(--pen); box-shadow:0 0 0 1px var(--pen); }
.cav5-svg text.cav5-sg{ font:700 19px var(--body); } .cav5-svg .cav5-tp{ fill:var(--pen); }
.cav5-up{ stroke:var(--ok); stroke-width:3.2; fill:none; stroke-linecap:round; } .cav5-dn{ stroke:var(--pen); stroke-width:3.2; fill:none; stroke-linecap:round; }
.cav5-pt{ cursor:pointer; }
`;
  if (!document.getElementById('cav5-css')) { const s = document.createElement('style'); s.id = 'cav5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav5-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav5-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav5-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav5-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav5-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav5-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav5-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav5-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav5-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav5-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav5-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav5-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  const svg = (h, label, body) => html`<svg className="cav5-svg" viewBox=${`0 0 300 ${h}`} role="img" aria-label=${label}>${body}</svg>`;
  const Cells = ({ items, n }) => html`<div className=${'cav5-c3' + (n ? ' cav5-c' + n : '')}>${items.map((c, j) => html`<div key=${j} className=${c[2] || ''} style=${c[3] ? { borderColor: c[3] } : {}}>${T(c[0])}<b>${T(c[1])}</b></div>`)}</div>`;

  /* ── section 1: the book's two graphs, point by point. Each piece is a smooth curve through the printed points, with the printed slopes ── */
  const PG = [
    { p: [[['M', -5, 4.2], [-5, 4.2, -.9, -3.5, 3.3, 0]], [[-3.5, 3.3, 0, -2.7, 5.7, 'v']], [[-2.7, 5.7, 'v', -2, 7.1, 0]], [[-2, 7.1, 0, .5, 2.9, -2.6]], [[.5, 2.9, 2.6, 3, 5.8, 0]], [[3, 5.8, 0, 4, 4.5, 0]], [[4, 4.5, 0, 5, 5, .9]]],
      pts: [
        ['A', -5, 4.2, 'endpoint', 'rel. maximum', 'The function heads <b>down</b> after it. Some people dispute it (no points on its left), but the lecture <b>counts endpoints</b>.', 'الدالة <b>نازلة</b> بعدها. فيه ناس معترضة لأن مفيش نقط على شمالها، بس المحاضرة <b>بتحسب الأطراف</b>.', 0, -10],
        ['B', -3.5, 3.3, 'critical', 'rel. minimum', 'Horizontal tangent, f ′ = 0. Falls before it, rises after it.', 'المماس أفقي يعني المشتقة صفر. نازلة قبلها وطالعة بعدها.', 0, 20],
        ['C', -2.7, 5.7, 'critical', 'none', '<b>Vertical</b> tangent: f ′ does not exist. But the graph rises before and after.', 'المماس <b>رأسي</b> فالمشتقة مش موجودة. بس الرسم طالع قبلها وبعدها.', -13, 5],
        ['D', -2, 7.1, 'critical', 'rel. maximum', 'Horizontal tangent, f ′ = 0. Rises before it, falls after it.', 'المماس أفقي يعني المشتقة صفر. طالعة قبلها ونازلة بعدها.', 0, -10],
        ['E', .5, 2.9, 'critical', 'rel. minimum', '<b>Sharp corner</b>: f ′ does not exist. Falls before it, rises after it.', 'ركن <b>حاد</b> فالمشتقة مش موجودة. نازلة قبلها وطالعة بعدها.', 0, 20],
        ['F', 3, 5.8, 'critical', 'rel. maximum', 'Horizontal tangent, f ′ = 0. Rises before it, falls after it.', 'المماس أفقي يعني المشتقة صفر. طالعة قبلها ونازلة بعدها.', 0, -10],
        ['G', 4, 4.5, 'neither', 'none', 'A <b>hole</b>: f is not defined there, so it cannot be a critical point.', 'دي <b>فتحة</b>: الدالة مش معرّفة عندها، فمش نقطة حرجة أصلًا.', 0, 20],
        ['H', 5, 5, 'endpoint', 'rel. maximum', 'The function heads <b>up</b> to this last point.', 'الدالة <b>طالعة</b> لحد آخر نقطة دي.', -4, -10]] },
    { p: [[['M', -5, 3.8], [-5, 3.8, -1.2, -4, 2.9, 0]], [[-4, 2.9, 0, -1.5, 7.6, 0]], [[-1.5, 7.6, 0, -1, 7.4, -.6]], [['M', -1, 4.9], [-1, 4.9, 1, 0, 5.6, 0]], [[0, 5.6, 0, 1.8, -.4, -14]], [['M', 2.12, 10], [2.12, 10, -16, 3.4, 5, 0]], [[3.4, 5, 0, 5, 6.8, 1.8]]], asy: 2,
      pts: [
        ['A', -5, 3.8, 'endpoint', 'rel. maximum', 'The function heads <b>down</b> after it.', 'الدالة <b>نازلة</b> بعدها.', 0, -10],
        ['B', -4, 2.9, 'critical', 'rel. minimum', 'f ′ = 0. Falls before it, rises after it.', 'المشتقة صفر. نازلة قبلها وطالعة بعدها.', 0, 20],
        ['C', -1.5, 7.6, 'critical', 'rel. maximum', 'f ′ = 0. Rises before it, falls after it.', 'المشتقة صفر. طالعة قبلها ونازلة بعدها.', -4, -9],
        ['D', -1, 4.9, 'critical', 'rel. minimum', 'A <b>jump</b>: f is defined, but f ′ does not exist there.', 'عندها <b>قفزة</b>: الدالة معرّفة بس المشتقة مش موجودة.', -4, 20],
        ['E', 0, 5.6, 'critical', 'rel. maximum', 'f ′ = 0. Increases up to E, then decreases.', 'المشتقة صفر. طالعة لحد E وبعدها نازلة.', 4, -10],
        ['F', 2, 8.1, 'neither', 'none', 'The function goes to <b>infinity</b> here (dashed asymptote). ‡ The text prints x = 3, the figure draws x = 2.', 'الدالة هنا رايحة <b>لما لا نهاية</b> (الخط المتقطع). ‡ الكلام كاتب 3 والرسمة راسماها عند 2.', -11, 4],
        ['G', 3.4, 5, 'critical', 'rel. minimum', 'f ′ = 0. Falls before it, rises after it.', 'المشتقة صفر. نازلة قبلها وطالعة بعدها.', 0, 20],
        ['H', 4.2, 0, 'neither', 'none', 'An ordinary point: it increases before and after.', 'نقطة عادية: طالعة قبلها وبعدها.', 9, 14],
        ['I', 5, 6.8, 'neither', 'none', 'The interval is <b>open</b> here, so f is not defined at 5. It is not an endpoint.', 'الفترة <b>مفتوحة</b> هنا، فالدالة مش معرّفة عند 5، ومش محسوبة طرف.', -4, -10]] }];
  const seg = (g, [x0, y0, m0, x1, y1, m1]) => { const h = (x1 - x0) / 2.6, k = (y1 - y0) / 2, c = (x, y, m, s) => m === 'v' ? [x, y + s * k] : [x + s * h, y + s * h * m], a = c(x0, y0, m0, 1), b = c(x1, y1, m1, -1);
    return `C${g.X(a[0]).toFixed(1)} ${g.Y(a[1]).toFixed(1)} ${g.X(b[0]).toFixed(1)} ${g.Y(b[1]).toFixed(1)} ${g.X(x1).toFixed(1)} ${g.Y(y1).toFixed(1)}`; };
  // height of the point H of graph 2, read from the same curve
  const onSeg = ([x0, y0, m0, x1, y1, m1], x) => { const h = (x1 - x0) / 2.6, q = [x0, x0 + h, x1 - h, x1], w = [y0, y0 + h * m0, y1 - h * m1, y1], B = (p, t) => (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]; let a = 0, b = 1; for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (B(q, m) < x) a = m; else b = m; } return B(w, a); };
  PG[1].pts[7][2] = onSeg(PG[1].p[6][0], 4.2);
  function Points({ ar }) {
    const [k, setK] = useState(0), [i, setI] = useState(0), G = PG[k], g = win([-5.5, 5.5], [1.2, 8.8], [6, 4, 288, 142]), P = G.pts[i], col = { critical: 'var(--cak)', endpoint: 'var(--ok)', neither: 'var(--pen)' };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      <${Chips} items=${['Book graph 1', 'Book graph 2']} on=${k} pick=${j => { setK(j); setI(0); }} />
      ${svg(166, `Book graph ${k + 1}: point ${P[0]} at x = ${P[1]}`, html`
        <path d=${`M6 146H294`} className="cav5-ax" />${[-5, -3, -1, 1, 3, 5].map(v => html`<g key=${v}><path d=${`M${g.X(v)} 143v6`} className="cav5-ax" /><text x=${g.X(v)} y="163" textAnchor="middle" className="cav5-mu">${num(v)}</text></g>`)}
        <${Clip} g=${g}>${G.asy && html`<path d=${`M${g.X(G.asy)} 0V150`} className="cav5-l2 cav5-ds" />`}
          <path d=${G.p.map(q => q.map(s => s[0] === 'M' ? `M${g.X(s[1])} ${g.Y(s[2])}` : seg(g, s)).join('')).join('')} className="cav5-cv" /></${Clip}>
        ${k === 1 && html`<circle cx=${g.X(-1)} cy=${g.Y(7.4)} r="4.5" fill="var(--paper)" stroke="var(--cak)" strokeWidth="2" />`}
        ${G.pts.map((p, j) => { const open = (k === 0 && p[0] === 'G') || (k === 1 && p[0] === 'I'), ghost = k === 1 && p[0] === 'F'; return html`<g key=${j} className="cav5-pt" onClick=${() => setI(j)}>${j === i && html`<circle cx=${g.X(p[1])} cy=${g.Y(p[2])} r="11" fill=${col[p[3]]} opacity=".28" />`}
          ${!ghost && html`<circle cx=${g.X(p[1])} cy=${g.Y(p[2])} r="5" fill=${open ? 'var(--paper)' : col[p[3]]} stroke=${open ? col[p[3]] : 'var(--paper)'} strokeWidth="2" />`}<text x=${g.X(p[1]) + p[7]} y=${g.Y(p[2]) + p[8]} textAnchor="middle" className="cav5-hl" fontWeight="700">${p[0]}</text></g>`; })}`)}
      <div className="cav5-ch cav5-lt" style=${{ margin: '6px 0 0' }}>${G.pts.map((p, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => setI(j)}>${p[0]}</button>`)}</div>
      <${Cells} items=${[['point', `${P[0]} at ${num(P[1])}`], ['type', P[3], '', col[P[3]]], ['rel. extremum', P[4].replace('rel. ', '')]]} /></div></div>
      <${Cap} en=${P[5]} ar=${P[6]} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the sign chart, built in the five steps of the method ── */
  const SC = [
    { t: tex`6x^3+\frac32x^2-3x+3`, d: 'f′(x) = (9x − 3)(2x + 1)', c: ['−1/2', '1/3'], r: [['9x − 3', '−−+'], ['2x + 1', '−++']], s: '+−+', v: ['max', 'min'],
      cr: ['9x − 3 = 0 gives 1/3, and 2x + 1 = 0 gives −1/2.', 'القوس الأول بيدّي <bdi dir="ltr">1/3</bdi> والتاني بيدّي <bdi dir="ltr">−1/2</bdi>.'], ck: 'f ′(−1) = 12, f ′(0) = −3, f ′(1) = 18',
      e: ['Local maximum (−1/2, 33/8), local minimum (1/3, 43/18).', 'القمة <bdi dir="ltr">(−1/2, 33/8)</bdi> والقاع <bdi dir="ltr">(1/3, 43/18)</bdi>.'] },
    { t: tex`2x^3+3x^2-36x`, d: 'f′(x) = 6(x + 3)(x − 2)', c: ['−3', '2'], r: [['x + 3', '−++'], ['x − 2', '−−+']], s: '+−+', v: ['max', 'min'],
      cr: ['x + 3 = 0 gives −3, and x − 2 = 0 gives 2.', 'القوس الأول بيدّي <bdi dir="ltr">−3</bdi> والتاني بيدّي 2.'], ck: 'f ′(−5) = 84, f ′(0) = −36, f ′(3) = 36',
      e: ['Relative maximum (−3, 81), relative minimum (2, −44).', 'القمة <bdi dir="ltr">(−3, 81)</bdi> والقاع <bdi dir="ltr">(2, −44)</bdi>.'] },
    { t: tex`3x^3-2x^4`, d: 'f′(x) = 9x^2(1 − {8x/9})', c: ['0', '9/8'], r: [['9x²', '+++'], ['1 − 8x/9', '++−']], s: '++−', v: ['none', 'max'],
      cr: ['9x² = 0 gives 0, and the bracket gives 9/8.', 'العامل المربع بيدّي 0 والقوس بيدّي <bdi dir="ltr">9/8</bdi>.'], ck: 'f ′(−1) = 17, f ′(1) = 1, f ′(2) = −28',
      e: ['Maximum at x = 9/8. At 0 the sign stays +: <b>no extremum</b>.', 'القمة عند <bdi dir="ltr">9/8</bdi>. وعند الصفر الإشارة ما اتغيرتش: <b>ولا حاجة</b>.'] }];
  function SignIn({ d, ar }) {
    const steps = [
      { en: '<b>Step 1:</b> differentiate and <b>factor</b>.', ar: '<b>الخطوة 1:</b> فاضل وحلل <b>عوامل</b>.' },
      { en: '<b>Steps 2 and 3:</b> ' + d.cr[0] + ' They cut the line into 3 intervals.', ar: '<b>الخطوتين 2 و 3:</b> ' + d.cr[1] + ' وبيقسموا الخط لـ 3 فترات.' },
      { en: '<b>Step 4:</b> the sign of <b>each factor</b> in each interval.', ar: '<b>الخطوة 4:</b> إشارة <b>كل عامل</b> في كل فترة.' },
      { en: 'Multiply the signs. Check: ' + d.ck + '.', ar: 'اضرب الإشارات في بعض، واتأكد بأرقام.' },
      { en: '<b>Step 5:</b> + rises, − falls. ' + d.e[0], ar: '<b>الخطوة 5:</b> الموجب طالع والسالب نازل. ' + d.e[1] }];
    const [i, ctl] = useSteps(steps.length, 3600), X = [70, 145, 220, 295], mid = j => (X[j] + X[j + 1]) / 2, sg = (row, y, on, big) => html`<g className=${pop(on)}>${[...row].map((c, j) => html`<text key=${j} x=${mid(j)} y=${y} textAnchor="middle" className=${'cav5-sg ' + (c === '+' ? 'cav5-to' : 'cav5-tr')}>${c}</text>`)}</g>`;
    // heights of the arrow row: + goes up one level, - goes down one level
    const lv = [0]; [...d.s].forEach((c, j) => lv.push(lv[j] + (c === '+' ? 1 : -1))); const mn = Math.min(...lv), mx = Math.max(...lv), Y = l => 168 - (l - mn) / (mx - mn) * 28;
    return html`<div className="fig-stage"><div className="cav5-w" dir="ltr"><p className="cav5-eq" style=${{ margin: '0 0 4px' }}>${M(d.d)}</p>
      ${svg(188, 'Sign chart of the first derivative', html`
        <path d="M70 24H295" className="cav5-ax" /><g className=${pop(i >= 1)}>${d.c.map((c, j) => html`<g key=${j}><path d=${`M${X[j + 1]} 20V186`} className="cav5-gr cav5-ds" style=${{ stroke: 'var(--graphite)' }} /><circle cx=${X[j + 1]} cy="24" r="4.5" fill="var(--cak)" /><text x=${X[j + 1]} y="14" textAnchor="middle" className="cav5-tk">${c}</text></g>`)}</g>
        ${d.r.map((r, j) => html`<g key=${j}><text x="4" y=${50 + j * 25} className=${pop(i >= 2)}>${r[0]}</text>${sg(r[1], 51 + j * 25, i >= 2)}</g>`)}
        <path d="M4 85H295" className="cav5-gr" /><text x="4" y="106" className=${'cav5-tk ' + pop(i >= 3)}>f ′(x)</text>${sg(d.s, 107, i >= 3)}
        <g className=${pop(i >= 4)}><text x="4" y="156" className="cav5-tk">f</text>${[...d.s].map((c, j) => html`<path key=${j} d=${`M${X[j] + 5} ${Y(lv[j])}L${X[j + 1] - 5} ${Y(lv[j + 1])}`} className=${c === '+' ? 'cav5-up' : 'cav5-dn'} />`)}
          ${d.v.map((v, j) => html`<text key=${j} x=${X[j + 1]} y=${v === 'min' ? Y(lv[j + 1]) + 18 : Y(lv[j + 1]) - (v === 'none' ? 14 : 8)} textAnchor="middle" fontWeight="700" className="cav5-hl">${v}</text>`)}</g>`)}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function SignChart({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav5-w cav5-tb" dir="ltr"><${Chips} items=${SC.map(d => d.t)} on=${k} pick=${setK} /></div><${SignIn} key=${k} d=${SC[k]} ar=${ar} /></figure>`; }

  /* ── section 4: the four scenarios of slide 18, with a tangent that walks along the curve ── */
  const BD = [
    { n: 'f ′ +,  f ″ +', f: x => .5 * x * x + .3 * x, d: x => x + .3, en: 'increasing, concave up: it rises <b>steeper and steeper</b>', ar: 'طالعة و ∪: بتطلع <b>أسرع وأسرع</b>' },
    { n: 'f ′ +,  f ″ −', f: x => -.5 * x * x + 2.3 * x, d: x => 2.3 - x, en: 'increasing, concave down: it rises <b>flatter and flatter</b>', ar: 'طالعة و ∩: بتطلع <b>وبتهدى</b>' },
    { n: 'f ′ −,  f ″ +', f: x => .5 * x * x - 2.3 * x + 2.6, d: x => x - 2.3, en: 'decreasing, concave up: it falls <b>flatter and flatter</b>', ar: 'نازلة و ∪: بتنزل <b>وبتهدى</b>' },
    { n: 'f ′ −,  f ″ −', f: x => -.5 * x * x - .3 * x + 2.6, d: x => -x - .3, en: 'decreasing, concave down: it falls <b>steeper and steeper</b>', ar: 'نازلة و ∩: بتنزل <b>أسرع وأسرع</b>' }];
  function Bend({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(.5), w = BD[k], g = win([-.15, 2.15], [-.35, 3], [8, 6, 284, 132]), m = r5(w.d(x)), up = k % 2 === 0;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      <${Chips} items=${BD.map(b => b.n)} on=${k} pick=${setK} />
      ${svg(144, `A curve that is ${w.en.replace(/<[^>]+>/g, '')}`, html`<${Clip} g=${g}><${Curve} g=${g} f=${w.f} a=${0} b=${2} /><${Curve} g=${g} f=${v => w.f(x) + m * (v - x)} c="cav5-l2" a=${x - .55} b=${x + .55} /></${Clip}><${Dot} g=${g} x=${x} y=${w.f(x)} c="var(--pen)" /><text x=${[50, 205, 205, 50][k]} y=${[45, 118, 45, 118][k]} className="cav5-tk" style=${{ fontSize: '30px' }}>${up ? '∪' : '∩'}</text>`)}
      <${Cells} n="2" items=${[['slope of the tangent', num(m), '', 'var(--pen)'], ['the curve lies', up ? 'above its tangent' : 'below its tangent']]} />
      <${Slide} label="walk to the right" val="" min=${.1} max=${1.9} step=${.1} v=${x} set=${v => setX(r5(v))} /></div></div>
      <${Cap} en=${w.en[0].toUpperCase() + w.en.slice(1) + `. The slope ${up ? '<b>increases</b>' : '<b>decreases</b>'} all the way.`} ar=${w.ar + `. والميل ${up ? '<b>بيزيد</b>' : '<b>بيقل</b>'} طول الطريق.`} showAr=${ar} /></figure>`;
  }

  /* ── section 5: f, f' and f'' of the lecture's x³ + 6x² + 9x, one above the other ── */
  function Three({ ar }) {
    const [x, setX] = useState(-3), R = [-4.25, .45], f = v => v ** 3 + 6 * v * v + 9 * v, d = v => 3 * v * v + 12 * v + 9, e = v => 6 * v + 12;
    const a = win(R, [-5, 5], [30, 4, 262, 64]), b = win(R, [-4, 10], [30, 76, 262, 58]), c = win(R, [-14, 15], [30, 142, 262, 50]), fx = r5(f(x)), dx = r5(d(x)), ex = r5(e(x));
    const row = (g, F, cls, n, y) => html`<g><path d=${`M30 ${g.Y(0)}H292`} className="cav5-ax" /><${Clip} g=${g}><${Curve} g=${g} f=${F} c=${cls} /></${Clip}><text x="2" y=${g.box[1] + g.box[3] / 2 + 5} className="cav5-it">${n}</text><${Dot} g=${g} x=${x} y=${y} c="var(--pen)" r=${5} /></g>`;
    const say = x === -3 ? ['f ′ = 0 and f ″ is negative (∩): a <b>local maximum</b>, (−3, 0).', 'المشتقة الأولى صفر والتانية سالبة ∩: <b>قمة</b> عند <bdi dir="ltr">(−3, 0)</bdi>.'] : x === -1 ? ['f ′ = 0 and f ″ is positive (∪): a <b>local minimum</b>, (−1, −4).', 'المشتقة الأولى صفر والتانية موجبة ∪: <b>قاع</b> عند <bdi dir="ltr">(−1, −4)</bdi>.']
      : x === -2 ? ['f ″ = 0 and its sign changes: the <b>inflection point</b> (−2, −2) ‡. f falls fastest here.', 'المشتقة التانية صفر وإشارتها بتتغير: <b>انقلاب</b> عند <bdi dir="ltr">(−2, −2)</bdi> ‡. وده أسرع نزول.'] : [`f ′ is ${dx > 0 ? 'above' : 'below'} its axis, so f is <b>${dx > 0 ? 'rising' : 'falling'}</b>. f ″ is ${ex > 0 ? 'above' : 'below'} its axis, so f bends <b>${ex > 0 ? '∪' : '∩'}</b>.`, `المشتقة الأولى ${dx > 0 ? 'فوق' : 'تحت'} المحور يبقى f <b>${dx > 0 ? 'طالعة' : 'نازلة'}</b>. والتانية ${ex > 0 ? 'فوق' : 'تحت'} المحور يبقى الشكل <b>${ex > 0 ? '∪' : '∩'}</b>.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      ${svg(196, `f, f prime and f double prime of x cubed + 6x squared + 9x at x = ${x}`, html`<path d=${`M${a.X(x)} 4V192`} className="cav5-gr cav5-ds" style=${{ stroke: 'var(--graphite)' }} />
        ${row(a, f, 'cav5-cv', 'f', fx)}${row(b, d, 'cav5-l3', 'f ′', dx)}${row(c, e, 'cav5-l0', 'f ″', ex)}`)}
      <${Cells} items=${[['f (where)', num(fx)], ['f ′ (slope)', num(dx), '', 'var(--ok)'], ['f ″ (bend)', num(ex), '', 'var(--ink)']]} />
      <${Slide} label="move x" val=${num(x)} min=${-4} max=${0} step=${.5} v=${x} set=${v => setX(r5(v))} /></div></div>
      <${Cap} en=${say[0]} ar=${say[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 6: the full question on x³ - 3x² - 9x + 3 ── */
  const CU = [
    { en: '<b>(i)</b> f(x) = x³ − 3x² − 9x + 3 is a polynomial: the domain is all real numbers.', ar: '<b>الخطوة (i):</b> كثيرة حدود، يبقى الـ domain كل الأعداد الحقيقية.' },
    { en: '<b>(ii)</b> f ′ = 3(x + 1)(x − 3) = 0: critical points (−1, 8) and (3, −24).', ar: '<b>الخطوة (ii):</b> المشتقة صفر عند <bdi dir="ltr">−1</bdi> و 3، والـ y من f الأصلية.' },
    { en: '<b>(iii)</b> f ′(−2) = 15, f ′(0) = −9, f ′(4) = 15: up, down, up.', ar: '<b>الخطوة (iii):</b> جرّب رقم في كل فترة: طالعة، نازلة، طالعة.' },
    { en: '<b>(iv)</b> + to − is a <b>maximum</b> (−1, 8); − to + is a <b>minimum</b> (3, −24).', ar: '<b>الخطوة (iv):</b> من موجب لسالب <b>قمة</b>، ومن سالب لموجب <b>قاع</b>.' },
    { en: '<b>(v)</b> f ″ = 6x − 6 = 0 at x = 1, and f(1) = −8.', ar: '<b>الخطوة (v):</b> المشتقة التانية صفر عند 1، والـ y هناك <bdi dir="ltr">−8</bdi>.' },
    { en: '<b>(vi)</b> ∩ before 1, ∪ after 1: <b>inflection point</b> (1, −8), halfway between max and min ‡.', ar: '<b>الخطوة (vi):</b> قبل 1 ∩ وبعدها ∪: <b>انقلاب</b> <bdi dir="ltr">(1, −8)</bdi>، في النص بين القمة والقاع ‡.' }];
  function Cubic({ ar }) {
    const [i, ctl] = useSteps(CU.length, 4200), f = x => x ** 3 - 3 * x * x - 9 * x + 3, g = win([-3.2, 5.2], [-31, 17], [26, 4, 268, 138]), mid = [-2.1, 0, 2, 4.1].map(g.X), dash = v => html`<path key=${v} d=${`M${g.X(v)} 4V192`} className="cav5-gr cav5-ds" style=${{ stroke: 'var(--graphite)' }} />`;
    const signs = (s, y, on, n) => html`<g className=${pop(on)}><text x="2" y=${y} className="cav5-it">${n}</text>${[...s].map((c, j) => html`<text key=${j} x=${mid[j]} y=${y + 1} textAnchor="middle" className=${'cav5-sg ' + (c === '+' ? 'cav5-to' : 'cav5-tr')}>${c}</text>`)}</g>`;
    const lab = (x, y, t, dx, dy, on, an) => html`<g className=${pop(on)}><${Dot} g=${g} x=${x} y=${y} c="var(--pen)" /><text x=${g.X(x) + dx} y=${g.Y(y) + dy} textAnchor=${an} className="cav5-hl" fontWeight="600">${t}</text></g>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      ${svg(196, 'The graph of x cubed minus 3x squared minus 9x plus 3 with the signs of both derivatives', html`
        <path d=${`M26 ${g.Y(0)}H294M${g.X(0)} 142V4`} className="cav5-ax" />${i >= 1 && [-1, 3].map(dash)}${i >= 4 && dash(1)}
        <${Clip} g=${g}><${Curve} g=${g} f=${f} />${i >= 2 && [[-3.2, -1, 1], [-1, 3, 0], [3, 5.2, 1]].map(([a, b, u]) => html`<${Curve} key=${a} g=${g} f=${f} a=${a} b=${b} c=${u ? 'cav5-up' : 'cav5-dn'} />`)}</${Clip}>
        ${lab(-1, 8, i >= 3 ? 'max (−1, 8)' : '(−1, 8)', 9, -4, i >= 1, 'start')}${lab(3, -24, i >= 3 ? 'min (3, −24)' : '(3, −24)', 0, 18, i >= 1, 'middle')}${lab(1, -8, '(1, −8)', 9, 3, i >= 4, 'start')}
        ${signs('+−−+', 164, i >= 2, 'f ′')}${signs('−−++', 188, i >= 5, 'f ″')}`)}</div></div>
      <${Cap} ...${CU[i]} showAr=${ar} /><${Bar} steps=${CU} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: one graph, coloured by the sign of f' or by the sign of f'' ── */
  const LN = [
    { t: '3x⁴ − 8x³ + 1', f: x => 3 * x ** 4 - 8 * x ** 3 + 1, x: [-1.05, 2.85], y: [-18, 13], d: [[-9, 2, 0], [2, 9, 1]], e: [[-9, 0, 1], [0, 4 / 3, 0], [4 / 3, 9, 1]], p: [[0, 1], [2, -15]], q: [[0, 1], [4 / 3, -229 / 27]], pl: [['(0, 1)', 8, -8, 'start'], ['min (2, −15)', -6, 12, 'end']], ql: [['(0, 1)', 8, -8, 'start'], ['x = 4/3', 10, -2, 'start']],
      s: [['f ′ = 12x²(x − 2) is −, −, +. At 0 it only pauses: a <b>saddle point</b>. Min (2, −15) and <b>no local maximum</b>.', 'الإشارات سالب، سالب، موجب. الصفر <b>saddle point</b>، والقاع <bdi dir="ltr">(2, −15)</bdi>، و <b>مفيش قمة</b>.'], ['f ″ = 12x(3x − 4) is +, −, +: <b>two inflection points</b>, at 0 and at 4/3.', 'الإشارات موجب، سالب، موجب: <b>نقطتين انقلاب</b> عند 0 و <bdi dir="ltr">4/3</bdi>.']] },
    { t: '3x⁴ − 4x³ + 2', f: x => 3 * x ** 4 - 4 * x ** 3 + 2, x: [-.85, 1.6], y: [-.2, 5.2], d: [[-9, 1, 0], [1, 9, 1]], e: [[-9, 0, 1], [0, 2 / 3, 0], [2 / 3, 9, 1]], p: [[0, 2], [1, 1]], q: [[0, 2], [2 / 3, 38 / 27]], pl: [['(0, 2)', 6, -9, 'start'], ['min (1, 1)', 0, 20, 'middle']], ql: [['(0, 2)', 6, -9, 'start'], ['x = 2/3', 0, 20, 'end']],
      s: [['The exam twin. f ′ = 12x²(x − 1) is −, −, +: min (1, 1), <b>no local maximum</b>.', 'دي أخت الامتحان. الإشارات سالب، سالب، موجب: القاع <bdi dir="ltr">(1, 1)</bdi> و <b>مفيش قمة</b>.'], ['f ″ = 12x(3x − 2) is +, −, +: inflection points (0, 2) and (2/3, 38/27).', 'الإشارات موجب، سالب، موجب: الانقلاب <bdi dir="ltr">(0, 2)</bdi> و <bdi dir="ltr">(2/3, 38/27)</bdi>.']] },
    { t: '(x − 3)⁴ + 2', f: x => (x - 3) ** 4 + 2, x: [1.3, 4.7], y: [0, 8], d: [[-9, 3, 0], [3, 9, 1]], e: [[-9, 9, 1]], p: [[3, 2]], q: [], pl: [['min (3, 2)', 0, 20, 'middle']], ql: [],
      s: [['f ′ = 4(x − 3)³ goes − to + at 3: min (3, 2).', 'المشتقة الأولى من سالب لموجب عند 3: القاع <bdi dir="ltr">(3, 2)</bdi>.'], ['f ″ = 12(x − 3)² is 0 at 3 but + on both sides: ∪ everywhere, <b>no inflection point</b>.', 'المشتقة التانية صفر عند 3 بس موجبة من الناحيتين: ∪ على طول و <b>مفيش انقلاب</b>.']] }];
  function Lens({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(0), w = LN[k], g = win(w.x, w.y, [8, 4, 284, 142]), S = m ? w.e : w.d, P = m ? w.q : w.p, L = m ? w.ql : w.pl;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      <${Chips} items=${LN.map(l => l.t)} on=${k} pick=${setK} /><${Chips} items=${['colour by f ′', 'colour by f ″']} on=${m} pick=${setM} />
      ${svg(150, `The graph of ${w.t} coloured by the sign of the ${m ? 'second' : 'first'} derivative`, html`<path d=${`M8 ${g.Y(0)}H292`} className="cav5-ax" />
        <${Clip} g=${g}>${S.map(([a, b, u]) => html`<${Curve} key=${a} g=${g} f=${w.f} a=${Math.max(a, w.x[0])} b=${Math.min(b, w.x[1])} c=${u ? 'cav5-up' : 'cav5-dn'} />`)}</${Clip}>
        ${P.map((p, j) => html`<g key=${j}><${Dot} g=${g} x=${p[0]} y=${p[1]} /><text x=${g.X(p[0]) + L[j][1]} y=${g.Y(p[1]) + L[j][2]} textAnchor=${L[j][3]} className="cav5-hl" fontWeight="600">${L[j][0]}</text></g>`)}`)}
      <p className="cav5-eq" style=${{ fontSize: '.86rem' }}><b style=${{ color: 'var(--ok)' }}>${m ? '∪ f ″ > 0' : '↗ f ′ > 0'}</b> · <b style=${{ color: 'var(--pen)' }}>${m ? '∩ f ″ < 0' : '↘ f ′ < 0'}</b></p></div></div>
      <${Cap} en=${w.s[m][0]} ar=${w.s[m][1]} showAr=${ar} /></figure>`;
  }

  /* ── section 8: the same cubic on [-2, b]: which candidate wins? ── */
  function Closed({ ar }) {
    const [b, setB] = useState(6), f = x => x ** 3 - 3 * x * x - 9 * x + 1, g = win([-2.7, 6.5], [-34, 62], [8, 4, 284, 142]);
    const c = [[-2, 'end'], [-1, 'critical']]; if (b >= 3) c.push([3, b === 3 ? 'critical, end' : 'critical']); if (b !== 3) c.push([b, 'end']);
    const ys = c.map(p => f(p[0])), hi = Math.max(...ys), lo = Math.min(...ys), at = v => c.filter((p, j) => ys[j] === v).map(p => p[0]), two = at(hi).length > 1, pt = (x, y) => `(${num(x)}, ${num(y)})`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      ${svg(158, `x cubed minus 3x squared minus 9x plus 1 on the interval from -2 to ${b}`, html`<path d=${`M8 ${g.Y(0)}H292`} className="cav5-ax" /><path d=${`M${g.X(-2)} 4V146M${g.X(b)} 4V146`} className="cav5-gr cav5-ds" style=${{ stroke: 'var(--graphite)' }} />
        <${Clip} g=${g}><g opacity=".25"><${Curve} g=${g} f=${f} c="cav5-l0" /></g><${Curve} g=${g} f=${f} a=${-2} b=${b} /></${Clip}>
        ${c.map((p, j) => html`<${Dot} key=${j} g=${g} x=${p[0]} y=${ys[j]} c=${ys[j] === hi ? 'var(--ok)' : ys[j] === lo ? 'var(--pen)' : 'var(--cak)'} r=${6} />`)}
        ${at(hi).map(x => html`<text key=${'h' + x} x=${g.X(x) + (x > 4 ? -10 : 4)} y=${g.Y(hi) + (x > 4 ? 6 : -10)} textAnchor=${x > 4 ? 'end' : 'middle'} className="cav5-to cav5-hl">max</text>`)}<text x=${g.X(at(lo)[0])} y=${g.Y(lo) + 20} textAnchor="middle" className="cav5-tr cav5-hl">min</text>`)}
      <${Cells} n=${c.length === 4 ? 4 : 0} items=${c.map((p, j) => [`f(${num(p[0])}) <br/>${p[1]}`, num(ys[j]), ys[j] === hi ? 'cav5-mx' : ys[j] === lo ? 'cav5-mn' : ''])} />
      <${Slide} label="right end of the interval: −2 ≤ x ≤" val=${b} min=${0} max=${6} step=${1} v=${b} set=${setB} /></div></div>
      <${Cap} en=${`Compare <b>only</b> the ends and the critical values inside. Absolute max ${at(hi).map(x => pt(x, hi)).join(' and ')}, absolute min ${pt(at(lo)[0], lo)}.` + (b === 6 ? ' This is the lecture example.' : b < 3 ? ' 3 is outside, so it is not used.' : '')}
        ar=${`قارن <b>بس</b> الأطراف والقيم الحرجة اللي جوه. الأكبر <bdi dir="ltr">${num(hi)}</bdi>${two ? ' في مكانين' : ''} والأصغر <bdi dir="ltr">${num(lo)}</bdi>.` + (b === 6 ? ' وده مثال المحاضرة.' : b < 3 ? ' الـ 3 برا الفترة فمش محسوبة.' : '')} showAr=${ar} /></figure>`;
  }

  /* ── section 10: 12/x + 3x + 1 and its two asymptotes ── */
  function Slant({ ar }) {
    const [x, setX] = useState(2), f = v => 12 / v + 3 * v + 1, g = win([0, 8.4], [0, 32], [30, 12, 256, 142]), two = v => num(Math.round(v * 100) / 100), y = f(x);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      ${svg(176, `12 over x plus 3x plus 1 and the line 3x plus 1, at x = ${x}`, html`<${Axes} g=${g} xt=${[2, 4, 6, 8]} yt=${[10, 20, 30]} /><${Clip} g=${g}><${Curve} g=${g} f=${v => 3 * v + 1} c="cav5-l3 cav5-ds" /><${Curve} g=${g} f=${v => v < .05 ? NaN : f(v)} />
        <path d=${`M${g.X(x)} ${g.Y(y)}V${g.Y(3 * x + 1)}`} className="cav5-l2" /></${Clip}><${Dot} g=${g} x=${x} y=${y} /><text x="205" y=${g.Y(14)} className="cav5-to cav5-hl">y = 3x + 1</text>`)}
      <${Cells} items=${[['curve', two(y), '', 'var(--cak)'], ['line 3x + 1', two(3 * x + 1), '', 'var(--ok)'], ['gap 12/x', two(12 / x), '', 'var(--pen)']]} />
      <${Slide} label="move x" val=${num(x)} min=${.5} max=${8} step=${.5} v=${x} set=${setX} /></div></div>
      <${Cap} en=${x === 2 ? 'f ′(2) = 0 and f ″ is positive: the <b>minimum</b> (2, 13).' : x < 2 ? 'Near 0 the red gap 12/x grows without bound: the <b>y-axis</b> is an asymptote.' : 'The gap 12/x shrinks: the curve stays just above the <b>slanted asymptote</b> y = 3x + 1.'}
        ar=${x === 2 ? 'المشتقة الأولى صفر والتانية موجبة: <b>القاع</b> <bdi dir="ltr">(2, 13)</bdi>.' : x < 2 ? 'قرب الصفر الفرق الأحمر بيكبر من غير حدود: <b>محور y</b> هو asymptote.' : 'الفرق بيصغر: المنحنى فوق الخط <b>المايل</b> بحاجة بسيطة، فهو asymptote.'} showAr=${ar} /></figure>`;
  }

  /* ── sections 11 and 12: optimization. Left the picture, right the objective after the substitution; the slider moves both ── */
  const line = (x1, y1, x2, y2, c, w = 4, k = 0) => html`<path key=${k} d=${`M${x1} ${y1}L${x2} ${y2}`} stroke=${c} strokeWidth=${w} fill="none" strokeLinecap="round" />`;
  const n2 = v => num(Math.round(v * 100) / 100);
  const OP = {
    garden: { t: 'Garden, 300 m', v: 'x', min: 5, max: 145, step: 5, s: 40, best: 75, o: v => 150 * v - v * v, y: [0, 6200], X: [0, 150], xt: [75, 150], u: ' m²', on: 'A = x(150 − x)',
      other: v => ['y = 150 − x', n2(150 - v) + ' m'], draw: v => { const k = .7, w = v * k, h = (150 - v) * k; return html`<g><rect x=${60 - w / 2} y=${76 - h / 2} width=${w} height=${h} fill="color-mix(in srgb, var(--ok) 18%, transparent)" stroke="var(--cak)" strokeWidth="3.5" /><text x="60" y="150" textAnchor="middle" className="cav5-mu">x = ${v}, y = ${150 - v}</text></g>`; },
      say: ['All four sides use exactly 300 m. The area is largest for the <b>square</b> 75 × 75: 5625 m².', 'السور دايمًا 300 متر. وأكبر مساحة لما يبقى <b>مربع</b> 75 في 75، يعني 5625.'], no: ['Same 300 m of fence, but less area. Find the top of the curve.', 'نفس الـ 300 متر بس المساحة أقل. دوّر على قمة المنحنى.'] },
    two: { t: 'Two numbers', v: 'x', min: .5, max: 5.5, step: .5, s: 2, best: 4, o: v => 6 * v * v - v ** 3, y: [0, 36], X: [0, 6], xt: [2, 4, 6], u: '', on: 'Q = 6x² − x³',
      other: v => ['y = 6 − x', n2(6 - v)], draw: v => { const X = 10 + v / 6 * 100; return html`<g>${line(10, 76, X, 76, 'var(--cak)', 9)}${line(X, 76, 110, 76, 'var(--ok)', 9, 1)}<text x=${(10 + X) / 2} y="60" textAnchor="middle" className="cav5-tk">x</text><text x=${(X + 110) / 2} y="60" textAnchor="middle" className="cav5-to">y</text><text x="60" y="104" textAnchor="middle" className="cav5-mu">x + y = 6</text></g>`; },
      say: ['Q = x²y is largest at x = 4, y = 2: Q = 16 · 2 = <b>32</b>.', 'أكبر Q لما <bdi dir="ltr">x = 4</bdi> و <bdi dir="ltr">y = 2</bdi>، وقيمتها <b>32</b>.'], no: ['The sum stays 6, only the split changes. Equal numbers give just 27.', 'المجموع ثابت 6 والتقسيمة بس بتتغير. ولو متساويين Q بـ 27 بس.'] },
    cost: { t: 'Brick and fence', v: 'y', min: 4, max: 20, step: .5, s: 5, best: 10, o: v => 1500 / v + 15 * v, y: [200, 480], X: [2, 21], xt: [5, 10, 15, 20], u: ' $', on: 'C = 1500/y + 15y',
      other: v => ['x = 75/y', n2(75 / v) + ' ft'], draw: v => { const k = 5.2, w = v * k, h = 75 / v * k, l = 60 - w / 2, r = 60 + w / 2, a = 70 - h / 2, b = 70 + h / 2; return html`<g><rect x=${l} y=${a} width=${w} height=${h} fill="color-mix(in srgb, var(--ok) 14%, transparent)" />${line(l, a, r, a, 'var(--pen)', 5)}${line(l, a, l, b, 'var(--pen)', 5, 1)}${line(r, a, r, b, 'var(--pen)', 5, 2)}<path d=${`M${l} ${b}H${r}`} stroke="var(--ok)" strokeWidth="4" strokeDasharray="5 5" /><text x="60" y="144" textAnchor="middle"><tspan className="cav5-tp">brick $10</tspan></text><text x="60" y="162" textAnchor="middle" className="cav5-to">fence $5</text></g>`; },
      say: ['Area always 75 ft². The cheapest: y = 10 ft, x = 7.5 ft, cost <b>$300</b> ‡.', 'المساحة دايمًا 75. وأرخص حل <bdi dir="ltr">y = 10</bdi> و <bdi dir="ltr">x = 7.5</bdi> بتكلفة <b>300 دولار</b> ‡.'], no: ['The area is still 75 ft², but it costs more. Find the bottom of the curve.', 'المساحة لسه 75 بس التكلفة أعلى. دوّر على قاع المنحنى.'] },
    tent: { t: 'Wind shelter', v: 'x', min: 3, max: 9, step: .5, s: 8, best: 5, o: v => 2 * v * v + 500 / v, y: [120, 240], X: [2.4, 9.4], xt: [3, 5, 7, 9], u: ' ft²', on: 'A = 2x² + 500/x',
      other: v => ['y = 250/x²', n2(250 / (v * v)) + ' ft'], draw: v => { const k = 3.4, y = 250 / (v * v) * k, h = v * k, q = v * k * .55, l = 60 - (y + q) / 2, b = 92 + h / 2, P = a => 'M' + a.map(p => p.join(' ')).join('L') + 'Z', S = 'var(--cak)'; return html`<g strokeWidth="2" stroke=${S} strokeLinejoin="round"><path d=${P([[l + q, b - q], [l + q + y, b - q], [l + q + y, b - q - h], [l + q, b - q - h]])} fill="color-mix(in srgb, var(--cak) 16%, var(--paper))" /><path d=${P([[l, b], [l + q, b - q], [l + q, b - q - h], [l, b - h]])} fill="color-mix(in srgb, var(--pen) 26%, var(--paper))" /><path d=${P([[l + y, b], [l + q + y, b - q], [l + q + y, b - q - h], [l + y, b - h]])} fill="color-mix(in srgb, var(--pen) 26%, transparent)" /><path d=${P([[l, b - h], [l + q, b - q - h], [l + q + y, b - q - h], [l + y, b - h]])} fill="color-mix(in srgb, var(--ok) 26%, transparent)" /></g><text x="60" y="152" textAnchor="middle" className="cav5-mu">no front, no floor</text>`; },
      say: ['Volume always 250 ft³. Least canvas: x = 5 ft, y = 10 ft, <b>150 ft²</b> ‡.', 'الحجم دايمًا 250. وأقل قماش <bdi dir="ltr">x = 5</bdi> و <bdi dir="ltr">y = 10</bdi>، يعني <b>150</b> ‡.'], no: ['The volume is still 250 ft³, but it needs more canvas. Find the bottom.', 'الحجم لسه 250 بس القماش أكتر. دوّر على القاع.'] } };
  const optim = names => function Optim({ ar }) {
    const [k, setK] = useState(0), w = OP[names[k]], [v, setV] = useState(OP[names[0]].s), pick = j => { setK(j); setV(OP[names[j]].s); }, g = win(w.X, w.y, [134, 18, 146, 116]), o = w.o(v), ot = w.other(v), hit = v === w.best, say = hit ? w.say : w.no;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav5-w" dir="ltr">
      <${Chips} items=${names.map(n => OP[n].t)} on=${k} pick=${pick} />
      ${svg(168, `${w.t}: ${w.v} = ${v}, objective ${r5(o)}`, html`${w.draw(v)}<text x="207" y="13" textAnchor="middle" className="cav5-tk">${w.on}</text>
        <path d=${`M134 134H286M134 134V20`} className="cav5-ax" />${w.xt.map(q => html`<g key=${q}><path d=${`M${g.X(q)} 131v6`} className="cav5-ax" /><text x=${g.X(q)} y="151" textAnchor="middle" className="cav5-mu">${q}</text></g>`)}<text x="288" y="166" textAnchor="end" className="cav5-it">${w.v}</text>
        <${Clip} g=${g}><${Curve} g=${g} f=${w.o} a=${Math.max(w.X[0], .01)} />${hit && html`<path d=${`M${g.X(v) - 34} ${g.Y(o)}h68`} className="cav5-l2" />`}</${Clip}><${Dot} g=${g} x=${v} y=${o} c=${hit ? 'var(--ok)' : 'var(--pen)'} r=${6} />`)}
      <${Cells} items=${[['you choose ' + w.v, num(v)], ot, [w.on[0], n2(o) + w.u, hit ? 'cav5-mx' : '']]} />
      <${Slide} label=${'change ' + w.v} val=${num(v)} min=${w.min} max=${w.max} step=${w.step} v=${v} set=${q => setV(r5(q))} /></div></div>
      <${Cap} en=${say[0]} ar=${say[1]} showAr=${ar} /></figure>`;
  };

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-points': Points, 'ca-signchart': SignChart, 'ca-bend': Bend, 'ca-three': Three, 'ca-cubic': Cubic, 'ca-lens': Lens, 'ca-closed': Closed, 'ca-slant': Slant, 'ca-garden': optim(['garden', 'two']), 'ca-leastcost': optim(['cost', 'tent']) });
})();

/* ── part L6 ── */
// Calculus visuals, Lecture 6 (exponential and logarithm functions): powers put together line by line, the family b^x = e^(kx), the slope at 0 that defines e, the chain rule with ln b,
// ln x as a mirror image, where the power sits in a logarithm, ln of a fraction unpacked, logarithmic differentiation, maximum and minimum, growth and decay.
// Every curve is drawn from the function itself; the examples and their numbers are the lecture's, the section's, the book's or a final's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cav6-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav6-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav6-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav6-svg text.cav6-mu{ fill:var(--graphite); font-size:14.5px; } .cav6-svg text.cav6-tk{ fill:var(--cak); font-weight:700; } .cav6-svg text.cav6-tr{ fill:var(--pen); font-weight:700; } .cav6-svg text.cav6-to{ fill:var(--ok); font-weight:700; }
.cav6-svg text.cav6-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav6-svg text.cav6-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav6-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav6-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav6-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav6-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav6-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav6-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav6-ds{ stroke-dasharray:6 5; }
.cav6-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav6-eq small{ font-size:.84rem; color:var(--graphite); }
.cav6-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav6-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav6-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav6-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav6-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav6-ch math{ font-size:1em; }
.cav6-rw{ display:flex; flex-wrap:wrap; justify-content:center; gap:0 18px; }
.cav6-tb{ padding:12px 14px 2px; }
.cav6-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav6-c3.cav6-wd{ grid-template-columns:1fr 1fr 1.3fr; }
.cav6-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav6-c3 b{ display:block; font-size:1rem; }
.cav6-dv{ display:grid; gap:5px; }
.cav6-dv > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 6px 5px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav6-dv > div.cav6-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav6-dv > div.cav6-off{ opacity:0; }
.cav6-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); }
.cav6-dv > div > span{ display:block; text-align:center; } .cav6-dv math.tml-display{ margin:0; font-size:1.02em; overflow:hidden; }
.cav6-pw{ display:grid; grid-template-columns:auto 1fr auto; gap:6px; margin:8px 0; }
.cav6-pw > div{ border:2px solid var(--line); border-radius:10px; background:var(--paper); padding:6px 5px; text-align:center; min-height:66px; display:grid; align-content:center; gap:3px; transition:border-color .3s, opacity .3s; }
.cav6-pw > div.cav6-off{ opacity:.15; } .cav6-pw > div.cav6-on{ border-color:var(--cak); background:color-mix(in srgb, var(--cak) 12%, var(--paper)); }
.cav6-pw small{ font:600 .77rem/1.2 var(--body); color:var(--graphite); } .cav6-pw math{ font-size:1.02em; }
.cav6-ln{ margin:0; min-height:44px; text-align:center; font-size:.9rem; line-height:1.4; }
.cav6-un{ display:grid; grid-template-columns:auto 1fr 1fr; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.cav6-un > span{ padding:4px 5px; min-height:38px; display:flex; align-items:center; justify-content:center; font-size:.92rem; border-top:1px solid var(--line); transition:opacity .3s, background .3s; }
.cav6-un > span.cav6-hd{ min-height:26px; border-top:0; font:700 .78rem/1.2 var(--body); color:var(--graphite); }
.cav6-un > span.cav6-off{ opacity:0; } .cav6-un > span.cav6-on{ background:color-mix(in srgb, var(--cak) 13%, var(--paper)); }
.cav6-sg{ display:flex; gap:4px; margin:4px 0 0; } .cav6-sg > div{ flex:1 1 0; min-width:0; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 2px; text-align:center; font:600 .8rem/1.3 var(--body); }
.cav6-sg > div.cav6-on{ border-color:var(--cak); background:color-mix(in srgb, var(--cak) 13%, var(--paper)); }
@media (prefers-reduced-motion: reduce){ .cav6-dv > div, .cav6-pw > div{ transition:none; } }
`;
  if (!document.getElementById('cav6-css')) { const s = document.createElement('style'); s.id = 'cav6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, ln, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (c === 'l' && src[i + 1] === 'n') { i += 2; while (src[i] === ' ') i++; a = '<mi>ln</mi>' + (src[i] === '(' ? '' : '<mspace width="0.17em"></mspace>'); }
        else if (/[a-zA-ZΔ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; let u; if (src[i] === '{') { i++; u = `<mrow>${seq('}')}</mrow>`; i++; } else u = `<mn>${src[i++]}</mn>`; a = `<msup>${a}${u}</msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  // m x + b written the way a person writes it
  const lin = (m, b, f = fr, v = 'x') => { const a = Math.abs(m); const h = r5(m) === 0 ? '' : (m < 0 ? '−' : '') + (r5(a) === 1 ? '' : f(a)) + v; if (r5(b) === 0) return h || '0'; return h ? `${h} ${b < 0 ? '−' : '+'} ${f(Math.abs(b))}` : f(b); };

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav6-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav6-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav6-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav6-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav6-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav6-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav6-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav6-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav6-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav6-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav6-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav6-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  /* worked lines that appear one by one: a = { small label, formula, en, ar } */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200);
    return html`<div className="fig-stage"><div className="cav6-w" dir="ltr"><div className="cav6-dv">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'cav6-off' : j === i ? 'cav6-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav6-w cav6-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };

  /* ── section 0: the lecture's two powers and its equation ── */
  const EL = [[
    { s: 'Same base: 81 = 3⁴', f: texd`\left(\tfrac{1}{81}\right)^{x/2}=(3^{-4})^{x/2}`, en: 'Write every number as a power of the <b>same base</b>.', ar: 'اكتب كل رقم بـ <b>نفس الأساس</b>.' },
    { s: 'Power of a power: multiply', f: texd`3^{-4\cdot\frac x2}`, en: 'Law (iv): the two exponents are <b>multiplied</b>.', ar: 'أس على أس: <b>اضربهم</b> في بعض.' },
    { s: 'The form 3^(kx)', f: texd`3^{-2x}`, en: 'So k = −2.', ar: 'يبقى الـ k بتساوي <bdi dir="ltr">−2</bdi>.' }], [
    { s: 'Bottom: add the exponents', f: texd`\frac{2^{5x+1}}{2\cdot2^{-x}}=\frac{2^{5x+1}}{2^{1-x}}`, en: '2 is 2¹, so the bottom is 2 to the power 1 − x.', ar: 'الـ 2 لوحدها أسها 1، فاجمعها مع أس اللي جنبها.' },
    { s: 'Quotient: subtract', f: texd`2^{5x+1-(1-x)}`, en: 'Law (iii). Keep the <b>bracket</b>: −(1 − x) = −1 + x.', ar: 'القسمة طرح. سيب <b>القوس</b> عشان السالب يدخل على الحدين.' },
    { s: 'The form 2^(kx)', f: texd`2^{6x}`, en: '5x + x = 6x and 1 − 1 = 0. So k = 6.', ar: 'الواحد راح مع الواحد، يبقى الـ k بـ 6.' }], [
    { s: 'The lecture’s equation', f: texd`(2-3x)5^x+4\cdot5^x=0`, en: 'Both terms have the same power, 5 to the x.', ar: 'الحدين فيهم نفس القوة <bdi dir="ltr">5ˣ</bdi>.' },
    { s: 'Take 5^x out', f: texd`5^x[(2-3x)+4]=0`, en: 'A common factor.', ar: 'خدها عامل مشترك.' },
    { s: 'Tidy the bracket', f: texd`5^x[6-3x]=0`, en: 'A product is 0 when one factor is 0.', ar: 'حاصل الضرب صفر لما واحد منهم يبقى صفر.' },
    { s: '5^x is never 0: drop it', f: texd`6-3x=0\Rightarrow x=2`, en: 'Only <b>one</b> solution: an exponential is never zero.', ar: 'حل <b>واحد</b> بس، لأن الـ exponential عمرها ما تبقى صفر.' }]];
  const Laws = ({ ar }) => html`<${Tabbed} tabs=${[tex`3^{kx}`, tex`2^{kx}`, 'solve']} sets=${EL} ar=${ar} />`;

  /* ── section 1: the family y = b^x = e^(kx) ── */
  const BS = [5, 1.8, 1.1, .5], r3 = v => num(Math.round(v * 1000) / 1000);
  function Family({ ar }) {
    const [b, setB] = useState(1.8), g = win([-3, 3], [-.7, 5.6], [8, 12, 272, 150]), k = Math.log(b), z = b === 1 ? 2 : b > 1 ? 0 : 1;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav6-w" dir="ltr">
      <${Chips} items=${BS.map(v => `b = ${v}`)} on=${BS.indexOf(b)} pick=${j => setB(BS[j])} />
      <svg className="cav6-svg" viewBox="0 0 300 178" role="img" aria-label=${`The graph of y = ${b} to the power x through (0, 1)`}><${Axes} g=${g} xt=${[-2, -1, 1, 2]} yt=${[1, 3, 5]} />
        <${Clip} g=${g}>${BS.map(v => html`<${Curve} key=${v} g=${g} f=${x => v ** x} c="cav6-gr" />`)}<${Curve} g=${g} f=${x => b ** x} /></${Clip}><${Dot} g=${g} x=${0} y=${1} c="var(--pen)" /></svg>
      <p className="cav6-eq">${M(`y = ${num(b)}^x = e^{${r5(k) === 0 ? '0' : r3(k) + 'x'}}`)}<br/><small>k = ln ${num(b)} ${r5(k) === Math.round(k * 1000) / 1000 ? '=' : '≈'} ${r3(k)}</small></p>
      <${Slide} label="base b" val=${num(b)} min=${.2} max=${5} step=${.1} v=${b} set=${v => setB(r5(v))} /></div></div>
      <${Cap} en=${['<b>b &gt; 1</b>, so k is positive: always <b>increasing</b>.', '<b>0 &lt; b &lt; 1</b>, so k is negative: always <b>decreasing</b>.', 'b = 1 gives the flat line y = 1. The rule leaves it out.'][z] + ' Every curve passes through (0, 1) and stays above the x-axis.'}
        ar=${['الأساس <b>أكبر من 1</b> والـ k موجبة: المنحنى <b>طالع</b>.', 'الأساس <b>بين 0 و 1</b> والـ k سالبة: المنحنى <b>نازل</b>.', 'الأساس 1 بيدّي خط أفقي، والقاعدة مستثنياه.'][z] + ' كلهم بيعدّوا على <bdi dir="ltr">(0, 1)</bdi> وفوق محور x.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setB(1.8)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 2: the slope at 0 is ln b; for b = e the slope is the height ── */
  function SlopeE({ ar }) {
    const [m, setM] = useState(0), [b, setB] = useState(2), [a, setA] = useState(0), walk = m === 3, B = walk ? Math.E : b, x = walk ? a : 0, y = B ** x, s = y * Math.log(B), g = win([-2.6, 2.2], [-.6, 5], [8, 12, 272, 156]);
    const pick = j => { setM(j); setA(j === 3 ? 1 : 0); if (j < 3) setB([2, Math.E, 3][j]); }, isE = Math.abs(B - Math.E) < 1e-9;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav6-w" dir="ltr">
      <${Chips} items=${['b = 2', 'b = e', 'b = 3', 'walk on e^x'].map((v, j) => j === 3 ? 'walk on ' + mm('e^x') : v)} on=${m} pick=${pick} />
      <svg className="cav6-svg" viewBox="0 0 300 184" role="img" aria-label=${`The curve y = b to the x with its tangent at x = ${x}, slope ${r3(s)}`}><${Axes} g=${g} xt=${[-2, -1, 1, 2]} yt=${[1, 2, 3, 4]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${v => B ** v} /><${Curve} g=${g} f=${v => y + s * (v - x)} c="cav6-l2" /></${Clip}>
        ${walk && html`<path d=${`M${g.X(x)} ${g.Y(0)}V${g.Y(y)}`} className="cav6-l3 cav6-ds" />`}<${Dot} g=${g} x=${x} y=${y} c="var(--pen)" /></svg>
      <p className="cav6-eq">${walk ? html`height ${M('e^{' + num(a) + '} ≈ ' + r3(y))}, slope <b>${r3(s)}</b>` : html`slope at 0: ${M(`m = ln ${isE ? 'e' : num(b)} ${isE ? '=' : '≈'} ${isE ? 1 : r3(s)}`)}`}</p>
      ${walk ? html`<${Slide} label="move the point: x" val=${num(a)} min=${-2} max=${1.5} step=${.1} v=${a} set=${v => setA(r5(v))} />` : html`<${Slide} label="base b" val=${isE ? 'e ≈ 2.718' : num(b)} min=${1.2} max=${4} step=${.1} v=${b} set=${v => { const n = r5(v); setB(n); setM([2, NaN, 3].indexOf(n)); }} />`}</div></div>
      <${Cap} en=${walk ? 'The slope of the red tangent <b>equals the height</b> of the point, everywhere. So the derivative of eˣ is eˣ.' : isE ? 'With b = <b>e</b> the slope at x = 0 is exactly <b>1</b>. That is how e is defined.' : s < 1 ? 'The slope at 0 is <b>less than 1</b>: the base is smaller than e.' : 'The slope at 0 is <b>more than 1</b>: the base is bigger than e.'}
        ar=${walk ? 'ميل المماس الأحمر <b>بيساوي ارتفاع</b> النقطة في كل مكان. عشان كده مشتقة <bdi dir="ltr">eˣ</bdi> هي نفسها.' : isE ? 'مع الأساس <b>e</b> الميل عند الصفر بيبقى <b>1</b> بالظبط. وده تعريف الرقم.' : s < 1 ? 'الميل عند الصفر <b>أقل من 1</b>، يعني الأساس أصغر من e.' : 'الميل عند الصفر <b>أكبر من 1</b>، يعني الأساس أكبر من e.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 3: copy, times the inside, times ln b ── */
  const EC = [
    { t: tex`e^{(2x+5)^3}`, a: tex`e^{(2x+5)^3}`, b: tex`6(2x+5)^2`, c: tex`\ln e=1`, r: tex`y'=6(2x+5)^2\,e^{(2x+5)^3}`, d: ['The exponent needs its own chain rule: 3(2x + 5)² · 2 = 6(2x + 5)².', 'الأس نفسه محتاج سلسلة، وبيطلع <bdi dir="ltr">6(2x + 5)²</bdi>.'], l: ['The base is e, and ln e = 1: nothing to add.', 'الأساس e، والـ ln بتاعته 1، فمفيش حاجة تتزود.'] },
    { t: tex`2^{3x}`, a: tex`2^{3x}`, b: tex`3`, c: tex`\ln 2`, r: tex`y'=3\ln2\cdot2^{3x}`, d: ['The derivative of 3x is 3.', 'مشتقة <bdi dir="ltr">3x</bdi> هي 3.'], l: ['The base is 2, not e: multiply also by <b>ln 2</b>.', 'الأساس 2 مش e، فاضرب كمان في <b>ln 2</b>.'] },
    { t: tex`e^{5x+1}`, a: tex`e^{5x+1}`, b: tex`5`, c: tex`\ln e=1`, r: tex`y'=5e^{5x+1}`, d: ['The derivative of 5x + 1 is 5.', 'مشتقة <bdi dir="ltr">5x + 1</bdi> هي 5.'], l: ['The base is e: nothing to add. (Final 2024/25)', 'الأساس e، فمفيش حاجة تتزود. (فاينل <bdi dir="ltr">2024/25</bdi>)'] }];
  function ChainIn({ d, ar }) {
    const steps = [{ en: '<b>Copy</b> the exponential. The exponent does not change.', ar: '<b>انقل</b> الـ exponential زي ما هي، والأس مايتغيرش.' }, { en: '<b>Times the derivative of the exponent.</b> ' + d.d[0], ar: '<b>اضرب في مشتقة الأس.</b> ' + d.d[1] }, { en: '<b>Times ln of the base.</b> ' + d.l[0], ar: '<b>اضرب في ln الأساس.</b> ' + d.l[1] }, { en: '<b>Write it.</b> The number in front, the exponential at the end.', ar: '<b>اكتبها مرتبة.</b> الرقم قدام والـ exponential في الآخر.' }];
    const [i, ctl] = useSteps(steps.length, 3200), c = j => i < j ? 'cav6-off' : i === j ? 'cav6-on' : '';
    return html`<div className="fig-stage"><div className="cav6-w" dir="ltr"><div className="cav6-pw"><div className=${c(0)}>${T(d.a)}<small>copy</small></div><div className=${c(1)}>${T(d.b)}<small>exponent ′</small></div><div className=${c(2)}>${T(d.c)}<small>ln of the base</small></div></div>
      <p className="cav6-ln" style=${{ visibility: i >= 3 ? 'visible' : 'hidden' }}>${T(d.r)}</p></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function ExpChain({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav6-w cav6-tb" dir="ltr"><${Chips} items=${EC.map(d => d.t)} on=${k} pick=${setK} /></div><${ChainIn} key=${k} d=${EC[k]} ar=${ar} /></figure>`; }

  /* ── section 5: ln x is e^x in the mirror y = x (the same scale on both axes) ── */
  function Mirror({ ar }) {
    const [a, setA] = useState(1), g = win([-4, 6], [-2.6, 4.4], [8, 12, 270, 189]), h = Math.exp(a), eq = a === 0 ? '=' : '≈';
    return html`<figure className="fig"><div className="fig-stage"><div className="cav6-w" dir="ltr">
      <svg className="cav6-svg" viewBox="0 0 300 206" role="img" aria-label=${`y = e to the x and its mirror image y = ln x, with the points (${num(a)}, ${r3(h)}) and (${r3(h)}, ${num(a)})`}><${Axes} g=${g} xt=${[-2, 1, 2, 4]} yt=${[-2, 1, 2, 4]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${x => x} c="cav6-ax cav6-ds" /><${Curve} g=${g} f=${Math.exp} /><${Curve} g=${g} f=${x => x > 0 ? Math.log(x) : NaN} c="cav6-l2" a=${.02} b=${6} /></${Clip}>
        <path d=${`M${g.X(a)} ${g.Y(h)}L${g.X(h)} ${g.Y(a)}`} className="cav6-l3 cav6-ds" /><${Dot} g=${g} x=${a} y=${h} /><${Dot} g=${g} x=${h} y=${a} c="var(--pen)" />
        <text x=${g.X(-3.7)} y=${g.Y(.45)} className="cav6-tk cav6-hl">y = eˣ</text><text x=${g.X(4.1)} y=${g.Y(.55)} className="cav6-tr cav6-hl">y = ln x</text><text x=${g.X(3.95)} y=${g.Y(3.15)} className="cav6-mu cav6-hl">y = x</text></svg>
      <p className="cav6-eq">${M(`e^{${num(a)}} ${eq} ${r3(h)}`)} <small>so</small> ${M(`ln ${r3(h)} ${eq} ${num(a)}`)}</p>
      <${Slide} label="exponent" val=${num(a)} min=${-2} max=${1.4} step=${.1} v=${a} set=${v => setA(r5(v))} /></div></div>
      <${Cap} en=${'Fold along the dashed line y = x: the curve of eˣ lands on the red one. ' + (a < 0 ? 'Here x is between 0 and 1, so ln x is <b>negative</b>.' : a === 0 ? 'ln 1 = <b>0</b>, because e⁰ = 1.' : 'Here x is greater than 1, so ln x is <b>positive</b>.')}
        ar=${'اطوي الورقة على الخط المتقطع <bdi dir="ltr">y = x</bdi>: منحنى ينطبق على التاني. ' + (a < 0 ? 'هنا x بين 0 و 1، فالـ ln <b>سالبة</b>.' : a === 0 ? 'الـ ln بتاعة 1 بـ <b>صفر</b>.' : 'هنا x أكبر من 1، فالـ ln <b>موجبة</b>.')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setA(1)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 6: where is the power? ── */
  const PW = [[
    { s: 'The power is on x, inside', f: texd`y=\ln x^3`, en: 'The 3 belongs to <b>x</b>.', ar: 'الـ 3 دي تبع <b>x</b> اللي جوه.' },
    { s: 'Law IV: bring it down', f: texd`y=3\ln x`, en: 'Allowed, because the power is <b>inside</b> the logarithm.', ar: 'ينفع تنزل، لأن الأس <b>جوه</b> الـ ln.' },
    { s: 'Differentiate', f: texd`y'=\frac3x`, en: 'Only 3 times 1/x.', ar: 'مشتقة الـ ln مضروبة في 3، وخلاص.' }], [
    { s: 'The power is on the whole ln', f: texd`y=(\ln x)^3`, en: 'The 3 belongs to the <b>logarithm</b>. Law IV does not work here.', ar: 'الـ 3 دي تبع <b>الـ ln كلها</b>، فمش هتنزل بقانون LIV.' },
    { s: 'Power rule', f: texd`y'=3(\ln x)^2\cdot(\ln x)'`, en: 'Down, reduce by one, times the inside derivative.', ar: 'نزّل الأس، قلله واحد، واضرب في مشتقة اللي جوه.' },
    { s: 'Result', f: texd`y'=\frac{3(\ln x)^2}{x}`, en: 'The logarithm <b>stays</b> in the answer.', ar: 'الـ ln <b>فضلت</b> في الإجابة.' }], [
    { s: 'The power is on the bracket', f: texd`y=\ln(3-x)^4`, en: 'Inside the logarithm, so law IV works.', ar: 'الأس جوه الـ ln على القوس، يبقى ينفع ينزل.' },
    { s: 'Law IV', f: texd`y=4\ln(3-x)`, en: 'Bring the 4 down first.', ar: 'نزّل الـ 4 الأول.' },
    { s: 'g ′ over g', f: texd`y'=4\cdot\frac{-1}{3-x}=\frac{-4}{3-x}`, en: 'The derivative of 3 − x is <b>−1</b>.', ar: 'مشتقة اللي جوه <b><bdi dir="ltr">−1</bdi></b>، أوعى تنساها.' }], [
    { s: 'The power is on the whole ln', f: texd`y=[\ln(e^{2x}+1)]^2`, en: 'Three layers: a square, a logarithm, an exponential.', ar: 'تلات طبقات: تربيع، وجواه ln، وجواها exponential.' },
    { s: 'Square, then ln, then e', f: texd`2\ln(e^{2x}+1)\cdot\frac{1}{e^{2x}+1}\cdot2e^{2x}`, en: 'From the outside in, one factor for each layer.', ar: 'من بره لجوه، وكل طبقة بتدّي عامل.' },
    { s: 'Result', f: texd`y'=\frac{4e^{2x}\ln(e^{2x}+1)}{e^{2x}+1}`, en: '2 times 2 is 4. This is the lecture example.', ar: 'اتنين في اتنين بـ 4. وده مثال المحاضرة.' }]];
  const PowerPlace = ({ ar }) => html`<${Tabbed} tabs=${[tex`\ln x^3`, tex`(\ln x)^3`, tex`\ln(\;)^4`, tex`[\ln(\;)]^2`]} sets=${PW} ar=${ar} />`;

  /* ── section 7: ln of a product and quotient, one factor at a time ── */
  const UN = [
    { y: texd`y=\ln\frac{\sqrt x\,(x+1)^2(x+2)^3}{4x+1}`, rows: [[tex`\sqrt x`, tex`\tfrac12\ln x`, tex`\frac{1}{2x}`, 'The root is a power ½, so ½ comes down.', 'الجذر أسه نص، فالنص بينزل قدام.'], [tex`(x+1)^2`, tex`+\,2\ln(x+1)`, tex`+\frac{2}{x+1}`, 'On top: <b>plus</b>. The 2 comes down.', 'في البسط يبقى <b>زائد</b>، والـ 2 بتنزل.'], [tex`(x+2)^3`, tex`+\,3\ln(x+2)`, tex`+\frac{3}{x+2}`, 'On top: plus. The 3 comes down.', 'في البسط يبقى زائد، والـ 3 بتنزل.'], [tex`4x+1`, tex`-\ln(4x+1)`, tex`-\frac{4}{4x+1}`, 'In the bottom: <b>minus</b>. The top is 4, the derivative of 4x + 1.', 'في المقام يبقى <b>ناقص</b>، والـ 4 هي مشتقة اللي جوه.']] },
    { y: texd`f=\ln\frac{x^2\sin x}{2x+1}`, rows: [[tex`x^2`, tex`2\ln x`, tex`\frac2x`, 'The 2 comes down.', 'الـ 2 بتنزل قدام.'], [tex`\sin x`, tex`+\ln(\sin x)`, tex`+\cot x`, 'cos x over sin x is <b>cot x</b>.', 'مشتقتها <bdi dir="ltr">cos x / sin x</bdi> يعني <b>cot x</b>.'], [tex`2x+1`, tex`-\ln(2x+1)`, tex`-\frac{2}{2x+1}`, 'In the bottom: <b>minus</b>.', 'في المقام يبقى <b>ناقص</b>.']] }];
  function UnIn({ d, ar }) {
    const n = d.rows.length, steps = [{ en: 'Do not touch the quotient rule. List the factors.', ar: 'سيبك من قاعدة القسمة. اكتب العوامل تحت بعض.' }, ...d.rows.map(r => ({ en: r[3], ar: r[4] })), { en: 'y′ is the <b>last column, added up</b>.', ar: 'المشتقة هي <b>جمع العمود الأخير</b>.' }];
    const [i, ctl] = useSteps(steps.length, 3000);
    return html`<div className="fig-stage"><div className="cav6-w" dir="ltr"><div className="cav6-eq" style=${{ margin: '0 0 6px' }}>${T(d.y)}</div>
      <div className="cav6-un">${['factor', 'ln', 'derivative'].map(x => html`<span key=${x} className="cav6-hd">${x}</span>`)}${d.rows.map((r, j) => [0, 1, 2].map(c => html`<span key=${j + '-' + c} className=${c && i <= j ? 'cav6-off' : (i === j + 1 || (i === n + 1 && c === 2)) ? 'cav6-on' : ''}>${T(r[c])}</span>`))}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Unpack({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav6-w cav6-tb" dir="ltr"><${Chips} items=${['Lecture example', 'Book example']} on=${k} pick=${setK} /></div><${UnIn} key=${k} d=${UN[k]} ar=${ar} /></figure>`; }

  /* ── section 8: logarithmic differentiation ── */
  const LG = [[
    { s: '1 and 2: ln of both sides, expand', f: texd`\ln y=\ln x^x=x\ln x`, en: 'x is in the base <b>and</b> in the exponent. ln brings the exponent down.', ar: 'الـ x في الأساس <b>وفي الأس</b>. الـ ln بتنزّل الأس قدام.' },
    { s: '3: differentiate both sides', f: texd`\frac{y'}{y}=1\cdot\ln x+x\cdot\frac1x`, en: 'Left: y′ over y. Right: a product.', ar: 'الشمال بيبقى <bdi dir="ltr">y′/y</bdi>، واليمين قاعدة ضرب.' },
    { s: 'Tidy', f: texd`\frac{y'}{y}=\ln x+1`, en: 'x times 1/x is 1.', ar: 'الـ x في مقلوبها بـ 1.' },
    { s: '4 and 5: times y, put y back', f: texd`y'=x^x(\ln x+1)`, en: 'Do not leave y in the answer: write <b>xˣ</b>.', ar: 'ماتسيبش y في الإجابة: اكتب <b><bdi dir="ltr">xˣ</bdi></b> مكانها.' }], [
    { s: '1 and 2: ln of both sides, expand', f: texd`\ln f=3\ln(x-2)+4\ln(x-3)` + texd`-5\ln(x+4)`, en: 'Powers come down. The bottom gets a minus.', ar: 'الأسس نزلت، والمقام دخل بالسالب.' },
    { s: '3: differentiate both sides', f: texd`\frac{f'}{f}=\frac{3}{x-2}+\frac{4}{x-3}-\frac{5}{x+4}`, en: 'Each ln becomes a simple fraction.', ar: 'كل ln بقت كسر بسيط.' },
    { s: '4 and 5: times f, put f back', f: texd`f'=\frac{(x-2)^3(x-3)^4}{(x+4)^5}\cdot[\text{line 3}]`, en: 'The bracket is the whole right side of step 3.', ar: 'القوس هو الطرف اليمين كله بتاع الخطوة 3.' }], [
    { s: '1 and 2: ln of both sides, expand', f: texd`\ln y=\tan x\cdot\ln(2x^4+1)`, en: 'The exponent tan x comes down: now it is a product.', ar: 'الأس <bdi dir="ltr">tan x</bdi> نزل قدام، فبقت ضرب.' },
    { s: '3: differentiate both sides', f: texd`\frac{y'}{y}=\sec^2x\ln(2x^4+1)` + texd`+\frac{8x^3}{2x^4+1}\tan x`, en: '(tan x)′ = sec² x, and g′/g for the logarithm.', ar: 'مشتقة الـ tan هي <bdi dir="ltr">sec² x</bdi>، والـ ln مشتقتها <bdi dir="ltr">g′/g</bdi>.' },
    { s: '4 and 5: times y, put y back', f: texd`y'=(2x^4+1)^{\tan x}\cdot[\text{line 3}]`, en: 'The bracket is the whole right side of step 3.', ar: 'القوس هو الطرف اليمين كله بتاع الخطوة 3.' }]];
  const LogSteps = ({ ar }) => html`<${Tabbed} tabs=${[tex`x^x`, 'a fraction', tex`(\;)^{\tan x}`]} sets=${LG} ar=${ar} />`;

  /* ── section 9: walk along the curve and read the sign of f' ── */
  const MX = [
    { c: 'e example', f: x => -1 + (x - 1) ** 2 * Math.exp(x), d: x => Math.exp(x) * (x - 1) * (x + 1), w: [[-4.3, 2.1], [-1.6, 1.7]], xt: [-3, -2, -1, 1], yt: [-1, 1], r: [-4, 1.7], a: -2, z: [-1, 1], sg: [['x < −1', '+'], ['−1 < x < 1', '−'], ['x > 1', '+']], y: tex`f(x)=-1+(x-1)^2e^x`,
      at: [['f ′ = 0 and + turns into −: a <b>relative maximum</b> at (−1, 0.472).', 'المشتقة صفر وبتتحول من + لـ −: <b>عظمى محلية</b> عند <bdi dir="ltr">(−1, 0.472)</bdi>.'], ['f ′ = 0 and − turns into +: a <b>relative minimum</b> at (1, −1).', 'المشتقة صفر وبتتحول من − لـ +: <b>صغرى محلية</b> عند <bdi dir="ltr">(1, −1)</bdi>.']] },
    { c: 'ln example', f: x => x > 0 ? (Math.log(x) + 1) / x : NaN, d: x => -Math.log(x) / x ** 2, w: [[-.4, 6], [-1.4, 1.5]], xt: [1, 2, 3, 4, 5], yt: [-1, 1], r: [.3, 5.6], a: 2, z: [1], sg: [['0 < x < 1', '+'], ['x > 1', '−']], y: tex`f(x)=\frac{\ln x+1}{x}`,
      at: [['f ′ = 0 and f ″(1) = −1 is negative: a <b>relative maximum</b> at (1, 1).', 'المشتقة صفر، والتانية <bdi dir="ltr">−1</bdi> سالبة: <b>عظمى محلية</b> عند <bdi dir="ltr">(1, 1)</bdi>.']] }];
  function Hill({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(-2), w = MX[k], g = win(w.w[0], w.w[1], [8, 12, 270, 120]), y = w.f(x), m = w.d(x), z = w.z.indexOf(x), part = w.z.filter(v => x > v).length, pick = j => { setK(j); setX(MX[j].a); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav6-w" dir="ltr">
      <${Chips} items=${MX.map(v => v.c)} on=${k} pick=${pick} /><p className="cav6-eq" style=${{ margin: '0' }}>${T(w.y)}</p>
      <svg className="cav6-svg" viewBox="0 0 300 146" role="img" aria-label=${`The curve with its tangent at x = ${num(x)}, slope ${r3(m)}`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} />
        <${Clip} g=${g}><${Curve} g=${g} f=${w.f} a=${k ? .05 : undefined} /><${Curve} g=${g} f=${v => y + m * (v - x)} c="cav6-l2" a=${x - .9} b=${x + .9} /></${Clip}>${w.z.map(v => html`<${Dot} key=${v} g=${g} x=${v} y=${w.f(v)} c="var(--ok)" r=${4.5} />`)}<${Dot} g=${g} x=${x} y=${y} c="var(--pen)" /></svg>
      <div className="cav6-sg">${w.sg.map((s, j) => html`<div key=${j} className=${z < 0 && j === part ? 'cav6-on' : ''}>${s[0]}<br/>f ′ is ${s[1]}</div>`)}</div>
      <${Slide} label="move the point: x" val=${num(x)} min=${w.r[0]} max=${w.r[1]} step=${.1} v=${x} set=${v => setX(r5(v))} /></div></div>
      <${Cap} en=${z >= 0 ? w.at[z][0] : `f ′(${num(x)}) ≈ ${r3(m)} is ${m > 0 ? '<b>positive</b>: the curve rises.' : '<b>negative</b>: the curve falls.'}`} ar=${z >= 0 ? w.at[z][1] : `المشتقة هنا <bdi dir="ltr">${r3(m)}</bdi> تقريبًا، ${m > 0 ? '<b>موجبة</b>: المنحنى طالع.' : '<b>سالبة</b>: المنحنى نازل.'}`} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: the quinine of the lecture and the insects of the 2018/19 final ── */
  const r1 = v => num(Math.round(v * 10) / 10), GD = [
    { c: 'Quinine (decay)', P: 50, k: -.06, u: 'mg', tu: 'h', T: 48, w: [[0, 50], [0, 56]], xt: [10, 20, 30, 40], yt: [25, 50], q: 'Q', e: 'Q(t) = 50e^{−0.06t}',
      pt: [['24 hours', 24, 'About <b>11.8 mg</b> is left: put t = 24.', 'فاضل حوالي <b>11.8</b> مللي: عوّض بـ 24.'], ['10 mg', Math.log(.2) / -.06, 'ln 0.2 / (−0.06): about <b>26.8 hours</b>.', 'الوقت حوالي <b>26.8 ساعة</b>، من <bdi dir="ltr">ln 0.2 / (−0.06)</bdi>.'], ['half', Math.log(.5) / -.06, 'The half-life, ln 0.5 / (−0.06): about <b>11.55 hours</b>.', 'الـ half-life حوالي <b>11.55 ساعة</b>، من <bdi dir="ltr">ln 0.5 / (−0.06)</bdi>.']] },
    { c: 'Insects (growth)', P: 300, k: .01, u: 'insects', tu: 'days', T: 145, w: [[0, 150], [0, 1350]], xt: [50, 100], yt: [600, 1200], q: 'P', e: 'P(t) = 300e^{0.01t}',
      pt: [['start', 0, 'P(0) = <b>300</b>, the number in front of e.', 'البداية <b>300</b>، وهي الرقم اللي قدام الـ e.'], ['double', 100 * Math.LN2, '100 ln 2: about <b>69.3 days</b>. Speed there: 0.01 · 600 = 6 per day.', 'الضعف بعد حوالي <b>69.3 يوم</b>، وسرعة الزيادة هناك 6 في اليوم.'], ['1200', 100 * Math.log(4), '100 ln 4: about <b>138.6 days</b>, two doublings.', 'الوقت حوالي <b>138.6 يوم</b>، يعني اتضاعفت مرتين.']] }];
  function Decay({ ar }) {
    const [n, setN] = useState(0), [t, setT] = useState(0), w = GD[n], g = win(w.w[0], w.w[1], [44, 14, 226, 108]), F = v => w.P * Math.exp(w.k * v), y = F(t), j = w.pt.findIndex(p => p[1] === t), pick = i => { setN(i); setT(0); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav6-w" dir="ltr">
      <${Chips} items=${GD.map(v => v.c)} on=${n} pick=${pick} />
      <svg className="cav6-svg" viewBox="0 0 300 144" role="img" aria-label=${`${w.c}: ${r1(y)} ${w.u} at t = ${r1(t)}`}><${Axes} g=${g} xt=${w.xt} yt=${w.yt} xl="t" yl=${w.q} />
        <${Clip} g=${g}><${Curve} g=${g} f=${F} /></${Clip}><path d=${`M${g.X(0)} ${g.Y(y)}H${g.X(t)}V${g.Y(0)}`} className="cav6-l2 cav6-ds" style=${{ strokeWidth: 1.6 }} /><${Dot} g=${g} x=${t} y=${y} c="var(--pen)" /></svg>
      <p className="cav6-eq">${M(w.e)}<br/><small>t ${j > 0 || t % .5 ? '≈' : '='} ${r1(t)} ${w.tu}: ${t === 0 ? '' : '≈ '}${r1(y)} ${w.u}</small></p>
      <${Slide} label="time t" val=${r1(t) + ' ' + w.tu} min=${0} max=${w.T} step=${n ? 1 : .5} v=${t} set=${setT} />
      <${Chips} items=${w.pt.map(p => p[0])} on=${j} pick=${i => setT(w.pt[i][1])} /></div></div>
      <${Cap} en=${j >= 0 ? w.pt[j][2] : n ? 'k is positive: the more insects there are, the <b>faster</b> they grow.' : 'k is negative: the less drug is left, the <b>slower</b> it leaves.'} ar=${j >= 0 ? w.pt[j][3] : n ? 'الـ k موجبة: كل ما العدد كبر الزيادة بقت <b>أسرع</b>.' : 'الـ k سالبة: كل ما الدوا قل، النقصان بقى <b>أبطأ</b>.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-powerlaws': Laws, 'ca-basefamily': Family, 'ca-slope-e': SlopeE, 'ca-exp-chain': ExpChain, 'ca-ln-mirror': Mirror, 'ca-ln-power': PowerPlace, 'ca-ln-unpack': Unpack, 'ca-logdiff': LogSteps, 'ca-hilltop': Hill, 'ca-halflife': Decay });
})();

/* ── part L7 ── */
// Calculus visuals, Lecture 7 (antiderivatives and the definite integral): a family of antiderivatives, formula cards, the power rule backwards in moves,
// Example 1.1 line by line, the inner function and its missing number, sin squared as a wave around one half, top and bottom of a fraction,
// the Fundamental Theorem with a moving upper limit, signed and total area, roots inside roots.
// Every curve and every shaded area is drawn from the function itself; the examples and their numbers are the lecture's, the section's or Sheet 2's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.cav7-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav7-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav7-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav7-svg text.cav7-mu{ fill:var(--graphite); font-size:14.5px; } .cav7-svg text.cav7-tk{ fill:var(--cak); font-weight:700; } .cav7-svg text.cav7-tr{ fill:var(--pen); font-weight:700; } .cav7-svg text.cav7-to{ fill:var(--ok); font-weight:700; }
.cav7-svg text.cav7-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav7-svg text.cav7-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav7-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav7-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav7-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav7-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav7-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav7-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav7-ds{ stroke-dasharray:6 5; }
.cav7-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav7-eq small{ font-size:.84rem; color:var(--graphite); }
.cav7-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav7-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav7-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav7-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav7-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav7-ch math{ font-size:1em; }
.cav7-rw{ display:flex; flex-wrap:wrap; justify-content:center; gap:0 18px; }
.cav7-tb{ padding:12px 14px 2px; }
.cav7-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav7-c3.cav7-wd{ grid-template-columns:1fr 1fr 1.3fr; }
.cav7-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav7-c3 b{ display:block; font-size:1rem; }
.cav7-dv{ display:grid; gap:5px; }
.cav7-dv > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 6px 5px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav7-dv > div.cav7-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav7-dv > div.cav7-off{ opacity:0; }
.cav7-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); }
.cav7-dv > div > span{ display:block; text-align:center; } .cav7-dv math.tml-display{ margin:0; font-size:1.02em; overflow:hidden; }
.cav7-pw{ display:grid; grid-template-columns:auto 1fr auto; gap:6px; margin:8px 0; }
.cav7-pw > div{ border:2px solid var(--line); border-radius:10px; background:var(--paper); padding:6px 8px; text-align:center; min-height:66px; display:grid; align-content:center; gap:3px; transition:border-color .3s, opacity .3s; }
.cav7-pw > div.cav7-off{ opacity:.15; } .cav7-pw > div.cav7-on{ border-color:var(--cak); background:color-mix(in srgb, var(--cak) 12%, var(--paper)); }
.cav7-pw small{ font:600 .77rem/1.2 var(--body); color:var(--graphite); } .cav7-pw math{ font-size:1.2em; }
.cav7-ln{ margin:0; min-height:44px; text-align:center; font-size:.9rem; line-height:1.4; }
.cav7-gh{ stroke:var(--graphite); stroke-width:1.4; fill:none; opacity:.45; } .cav7-up{ fill:color-mix(in srgb, var(--cak) 32%, transparent); } .cav7-dn{ fill:color-mix(in srgb, var(--pen) 30%, transparent); }
.cav7-c4{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; margin-top:6px; } .cav7-c4 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 1px; text-align:center; font-size:.78rem; line-height:1.25; } .cav7-c4 b{ display:block; font-size:.95rem; }
.cav7-fc{ border:2px solid var(--cak); border-radius:12px; background:var(--paper); padding:8px 10px; text-align:center; display:grid; gap:4px; align-content:center; min-height:150px; } .cav7-fc math{ font-size:1.12em; } .cav7-fc small{ font-size:.82rem; color:var(--graphite); }
.cav7-fc button{ justify-self:center; font:600 .9rem/1.2 var(--body); min-height:38px; padding:5px 16px; border-radius:8px; border:0; background:var(--cas); color:#fff; cursor:pointer; }
@media (prefers-reduced-motion: reduce){ .cav7-dv > div, .cav7-pw > div{ transition:none; } }
`;
  if (!document.getElementById('cav7-css')) { const s = document.createElement('style'); s.id = 'cav7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav7-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav7-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav7-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav7-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav7-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav7-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav7-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav7-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav7-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav7-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav7-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav7-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  // the area between the curve and the x-axis from a to b: above the axis in the course colour, below it in red
  const Area = ({ g, f, a, b }) => { if (b <= a) return null; const p = s => { let d = `M${g.X(a).toFixed(2)} ${g.Y(0).toFixed(2)}`; for (let k = 0; k <= 160; k++) { const x = a + (b - a) * k / 160; d += `L${g.X(x).toFixed(2)} ${g.Y(s > 0 ? Math.max(0, f(x)) : Math.min(0, f(x))).toFixed(2)}`; } return d + `L${g.X(b).toFixed(2)} ${g.Y(0).toFixed(2)}Z`; }; return html`<g><path d=${p(1)} className="cav7-up" /><path d=${p(-1)} className="cav7-dn" /></g>`; };
  const n3 = v => num(Math.round(v * 1000) / 1000);

  /* worked lines that appear one by one: a = { small label, formula, en, ar } */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200);
    return html`<div className="fig-stage"><div className="cav7-w" dir="ltr"><div className="cav7-dv">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'cav7-off' : j === i ? 'cav7-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav7-w cav7-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };
  /* ── section 0: one derivative, a whole family of antiderivatives ── */
  const FM = [{ f: x => x ** 3 / 3, d: x => x * x, F: c => '{x^3/3}' + c, D: a => `F′(${num(a)}) = ${a < 0 ? '(' + num(a) + ')' : num(a)}^2 = ${num(a * a)}`, o: 'x² + c' },
    { f: x => x * x, d: x => 2 * x, F: c => 'x^2' + c, D: a => `F′(${num(a)}) = 2 · ${a < 0 ? '(' + num(a) + ')' : num(a)} = ${num(2 * a)}`, o: '⅓x³ + c' }];
  function Family({ ar }) {
    const [k, setK] = useState(0), [c, setC] = useState(1), [a, setA] = useState(1), w = FM[k], g = win([-2.6, 2.6], [-4, 4], [8, 12, 268, 146]), m = w.d(a), dx = .55 / Math.hypot(1, m / 2);
    const tan = (cc, cls) => html`<${Curve} key=${'t' + cc} g=${g} f=${x => w.f(a) + cc + m * (x - a)} c=${cls} a=${a - dx} b=${a + dx} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav7-w" dir="ltr">
      <svg className="cav7-svg" viewBox="0 0 300 170" role="img" aria-label=${`Antiderivative curves for several values of c; the marked one has c = ${c}. At x = ${a} every curve has the slope ${r5(m)}`}><${Axes} g=${g} xt=${[-2, -1, 1, 2]} yt=${[-2, 2]} />
        <${Clip} g=${g}>${[-3, -2, -1, 0, 1, 2, 3].map(v => html`<${Curve} key=${v} g=${g} f=${x => w.f(x) + v} c="cav7-gh" />`)}<${Curve} g=${g} f=${x => w.f(x) + c} />${[-3, -2, -1, 0, 1, 2, 3].filter(v => v !== c).map(v => tan(v, 'cav7-l2'))}${tan(c, 'cav7-l2')}</${Clip}><${Dot} g=${g} x=${a} y=${w.f(a) + c} c="var(--pen)" /></svg>
      <div className="cav7-eq cav7-rw">${M('F(x) = ' + w.F(c === 0 ? '' : c < 0 ? ' − ' + -c : ' + ' + c))}${M(w.D(a))}</div>
      <${Slide} label="constant c" val=${num(c)} min=${-3} max=${3} step=${1} v=${c} set=${setC} /><${Slide} label="point x" val=${num(a)} min=${-1.5} max=${1.5} step=${.5} v=${a} set=${setA} /></div></div>
      <${Cap} en="<b>c</b> only lifts the curve. At the same x all the red tangents are <b>parallel</b>: every curve has the same derivative." ar="الـ <b>c</b> بترفع المنحنى أو تنزله بس. وعند نفس x كل المماسات <b>متوازية</b>، لأن المشتقة واحدة." showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setK(1 - k)}>Show ${w.o}</button><span className="grow"></span><button className="fig-btn" onClick=${() => { setK(0); setC(1); setA(1); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 1: the table as cards; the proof on each card is the derivative going back ── */
  const FC = [[
    [tex`\int a\,dx`, tex`ax+c`, tex`(ax)'=a`], [tex`\int x^n\,dx`, tex`\frac{x^{n+1}}{n+1}+c`, tex`n\ne-1`], [tex`\int\frac1x\,dx`, tex`\ln|x|+c`, tex`(\ln|x|)'=\frac1x`], [tex`\int e^{kx}\,dx`, tex`\frac1ke^{kx}+c`, tex`(e^{kx})'=ke^{kx}`], [tex`\int a^x\,dx`, tex`\frac{a^x}{\ln a}+c`, tex`(a^x)'=a^x\ln a`]], [
    [tex`\int\sin x\,dx`, tex`-\cos x+c`, tex`(\cos x)'=-\sin x`], [tex`\int\cos x\,dx`, tex`\sin x+c`, tex`(\sin x)'=\cos x`], [tex`\int\sec^2x\,dx`, tex`\tan x+c`, tex`(\tan x)'=\sec^2x`], [tex`\int\csc^2x\,dx`, tex`-\cot x+c`, tex`(\cot x)'=-\csc^2x`], [tex`\int\sec x\tan x\,dx`, tex`\sec x+c`, tex`(\sec x)'=\sec x\tan x`], [tex`\int\csc x\cot x\,dx`, tex`-\csc x+c`, tex`(\csc x)'=-\csc x\cot x`]], [
    [tex`\int\sinh x\,dx`, tex`\cosh x+c`, tex`(\cosh x)'=\sinh x`], [tex`\int\cosh x\,dx`, tex`\sinh x+c`, tex`(\sinh x)'=\cosh x`], [tex`\int\operatorname{sech}^2x\,dx`, tex`\tanh x+c`, tex`(\tanh x)'=\operatorname{sech}^2x`], [tex`\int\operatorname{csch}^2x\,dx`, tex`-\coth x+c`, tex`(\coth x)'=-\operatorname{csch}^2x`]], [
    [tex`\int\frac{1}{\sqrt{a^2-x^2}}\,dx`, tex`\sin^{-1}\frac xa+c`, 'root: nothing in front'], [tex`\int\frac{-1}{\sqrt{a^2-x^2}}\,dx`, tex`\cos^{-1}\frac xa+c`, 'root: nothing in front'], [tex`\int\frac{1}{x^2+a^2}\,dx`, tex`\frac1a\tan^{-1}\frac xa+c`, 'no root: 1/a in front'], [tex`\int\frac{-1}{x^2+a^2}\,dx`, tex`\frac1a\cot^{-1}\frac xa+c`, 'no root: 1/a in front'], [tex`\int\frac{1}{x\sqrt{x^2-a^2}}\,dx`, tex`\frac1a\sec^{-1}\frac xa+c`, 'the root form that has 1/a'], [tex`\int\frac{1}{x^2-a^2}\,dx`, tex`-\frac1a\coth^{-1}\frac xa+c`, 'no root: 1/a, with a minus ‡'], [tex`\int\frac{1}{a^2-x^2}\,dx`, tex`\frac1a\tanh^{-1}\frac xa+c`, 'no root: 1/a in front'], [tex`\int\frac{1}{\sqrt{x^2+a^2}}\,dx`, tex`\sinh^{-1}\frac xa+c`, 'root: nothing in front'], [tex`\int\frac{1}{\sqrt{x^2-a^2}}\,dx`, tex`\cosh^{-1}\frac xa+c`, 'root: nothing in front']]];
  function Cards({ ar }) {
    const [k, setK] = useState(0), [i, setI] = useState(0), [on, setOn] = useState(false), d = FC[k][i], go = (kk, j) => { setK(kk); setI(j); setOn(false); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav7-w" dir="ltr"><${Chips} items=${['Basic', 'Trig', 'Hyp.', 'Inverse']} on=${k} pick=${j => go(j, 0)} />
      <div className="cav7-fc"><div>${T(d[0])}</div>${on ? html`<div><b>${T('= ' + d[1])}</b></div><small>${T(d[2])}</small>` : html`<button onClick=${() => setOn(true)}>Show the answer</button>`}</div>
      <p className="cav7-ln" style=${{ minHeight: 0, marginTop: '6px' }}>card ${i + 1} of ${FC[k].length}</p></div></div>
      <${Cap} en="Say the answer <b>out loud</b> first, then look. The small line is your check: the way back, or what stands in front." ar="قول الإجابة <b>بصوتك</b> الأول وبعدين بص. والسطر الصغير للمراجعة: المشتقة، أو اللي واقف قدام القانون." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${i === 0} aria-label="Previous step" onClick=${() => go(k, i - 1)}>‹ Back</button><button className="fig-btn" disabled=${i === FC[k].length - 1} aria-label="Next step" onClick=${() => go(k, i + 1)}>Next ›</button></div></figure>`;
  }

  /* ── section 2: the power rule backwards ── */
  const PU = [
    { t: tex`\frac{1}{x^4}`, w: tex`\int x^{-4}\,dx`, n: tex`-4+1=-3`, q: tex`\frac{x^{-3}}{-3}`, r: tex`-\frac{1}{3x^3}+c`, b: tex`\left(\frac{x^{-3}}{-3}\right)'=x^{-4}` },
    { t: tex`\sqrt[3]{x^2}`, w: tex`\int x^{2/3}\,dx`, n: tex`\frac23+1=\frac53`, q: tex`\frac{x^{5/3}}{5/3}`, r: tex`\frac35x^{5/3}+c`, b: tex`\left(\frac35x^{5/3}\right)'=x^{2/3}` },
    { t: tex`\frac{1}{\sqrt x}`, w: tex`\int x^{-1/2}\,dx`, n: tex`-\frac12+1=\frac12`, q: tex`\frac{x^{1/2}}{1/2}`, r: tex`2\sqrt x+c`, b: tex`(2\sqrt x)'=x^{-1/2}` }];
  const PS = [
    { en: '<b>Rewrite</b> the root or the fraction as a power of x.', ar: '<b>حوّل</b> الجذر أو الكسر لأس الأول.' },
    { en: '<b>Add 1</b> to the power. Careful with negative powers.', ar: '<b>زوّد 1</b> على الأس. وركّز لو الأس سالب.' },
    { en: '<b>Divide by the new power</b>, not by the old one.', ar: '<b>اقسم على الأس الجديد</b>، مش القديم.' },
    { en: 'Tidy up and write <b>+ c</b>.', ar: 'بسّط واكتب <b>الثابت c</b>.' },
    { en: '<b>Check:</b> differentiate it back. You must get the start.', ar: '<b>اتأكد:</b> اشتق الناتج، لازم ترجع للدالة الأصلية.' }];
  function PowIn({ d, ar }) { const [i, ctl] = useSteps(5, 3000), c = j => i < j ? 'cav7-off' : i === j ? 'cav7-on' : '';
    return html`<div className="fig-stage"><div className="cav7-w" dir="ltr"><p className="cav7-ln">${T(d.w)}</p>
      <div className="cav7-pw" style=${{ gridTemplateColumns: '1fr 1fr' }}><div className=${c(1)}>${T(d.n)}<small>add 1</small></div><div className=${c(2)}>${T(d.q)}<small>divide by the new power</small></div></div>
      <p className=${'cav7-ln ' + pop(i >= 3)}>${T(d.r)}</p><p className=${'cav7-ln ' + pop(i >= 4)}>${T(d.b)} ✓</p></div></div><${Cap} ...${PS[i]} showAr=${ar} /><${Bar} steps=${PS} i=${i} ctl=${ctl} />`; }
  function PowUp({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav7-w cav7-tb" dir="ltr"><${Chips} items=${PU.map(d => d.t)} on=${k} pick=${setK} /></div><${PowIn} key=${k} d=${PU[k]} ar=${ar} /></figure>`; }

  /* ── section 3: Example 1.1 c, e, f line by line ── */
  const EX = [[
    { s: 'Roots and fractions become powers', f: texd`3x^{3/4}+7x^{-5}+\tfrac16x^{-1/2}`, en: 'The 6 stays <b>in the bottom</b>, as 1/6.', ar: 'الـ 6 تفضل <b>تحت</b>، يعني سُدس.' },
    { s: 'Add 1, divide by the new power', f: texd`3\cdot\tfrac{x^{7/4}}{7/4}+7\cdot\tfrac{x^{-4}}{-4}+\tfrac16\cdot\tfrac{x^{1/2}}{1/2}`, en: 'Three terms, each one alone.', ar: 'تلات حدود، وكل واحد لوحده.' },
    { s: 'Tidy up, + c', f: texd`\tfrac{12}{7}x^{7/4}-\tfrac74x^{-4}+\tfrac13x^{1/2}+c`, en: 'Dividing by 7/4 is multiplying by 4/7.', ar: 'القسمة على كسر يعني الضرب في مقلوبه.' }], [
    { s: 'A product: open the brackets', f: texd`4w-w^3+4w^{1/3}-w^{7/3}`, en: 'No product rule for integrals. The powers <b>add</b>: 1/3 + 2 = 7/3.', ar: 'مفيش قاعدة ضرب في التكامل. والأسس <b>بتتجمع</b> لما تضرب.' },
    { s: 'Add 1, divide by the new power', f: texd`4\cdot\tfrac{w^2}{2}-\tfrac{w^4}{4}+4\cdot\tfrac{w^{4/3}}{4/3}-\tfrac{w^{10/3}}{10/3}`, en: 'Four terms, four easy integrals.', ar: 'أربع حدود، وأربع تكاملات سهلة.' },
    { s: 'Tidy up, + c', f: texd`2w^2-\tfrac14w^4+3w^{4/3}-\tfrac{3}{10}w^{10/3}+c`, en: 'This one came word for word in the 2024/25 final.', ar: 'المسألة دي جت بالنص في فاينال <bdi dir="ltr">2024/25</bdi>.' }], [
    { s: 'A quotient: divide every term by x³', f: texd`4x^7-2x+\frac{15}{x}`, en: 'No quotient rule for integrals. Divide <b>each</b> term of the top.', ar: 'مفيش قاعدة قسمة في التكامل. اقسم <b>كل</b> حد فوق.' },
    { s: 'Integrate term by term', f: texd`4\cdot\tfrac{x^8}{8}-2\cdot\tfrac{x^2}{2}+15\ln|x|`, en: '15/x is the special case: a <b>logarithm</b>.', ar: 'آخر حد هو الحالة الخاصة: <b>لوغاريتم</b>.' },
    { s: 'Tidy up, + c', f: texd`\tfrac12x^8-x^2+15\ln|x|+c`, en: 'This one came word for word in the 2023/24 final.', ar: 'المسألة دي جت بالنص في فاينال <bdi dir="ltr">2023/24</bdi>.' }]];
  const Rewrite = ({ ar }) => html`<${Tabbed} tabs=${['c) roots', 'e) product', 'f) quotient']} sets=${EX} ar=${ar} />`;

  /* ── section 6: find f, find f', repair the missing number ── */
  const IN = [
    { t: tex`x^2e^{x^3}`, q: tex`\int x^2e^{x^3}\,dx`, f: tex`x^3`, d: tex`3x^2`, m: '3', u: tex`\frac13\int3x^2e^{x^3}\,dx`, r: tex`=\frac13e^{x^3}+c`, n: 'f ′ beside e to the f', a: 'المشتقة جنب e أس الدالة' },
    { t: tex`\frac{x}{x^2+1}`, q: tex`\int\frac{x}{x^2+1}\,dx`, f: tex`x^2+1`, d: tex`2x`, m: '2', u: tex`\frac12\int\frac{2x}{x^2+1}\,dx`, r: tex`=\frac12\ln(x^2+1)+c`, n: 'f ′ over f', a: 'المشتقة على الدالة' },
    { t: tex`(2x-6)^3`, q: tex`\int(2x-6)^3\,dx`, f: tex`2x-6`, d: tex`2`, m: '2', u: tex`\frac12\int2(2x-6)^3\,dx`, r: tex`=\frac{(2x-6)^4}{8}+c`, n: 'f ′ beside a power of f', a: 'المشتقة جنب الدالة أس رقم' }];
  function InsIn({ d, ar }) {
    const st = [{ en: '<b>1.</b> Find the inner function f.', ar: 'الأول: مين <b>الدالة اللي جوه</b>؟' }, { en: '<b>2.</b> Compute its derivative f ′.', ar: 'بعدها: هات <b>مشتقتها</b>.' },
      { en: `<b>3.</b> Only the number <b>${d.m}</b> is missing: put it inside and divide by it outside.`, ar: `ناقص الرقم <b>${d.m}</b> بس: حطه جوه واقسم عليه بره.` }, { en: `<b>4.</b> The form is <b>${d.n}</b>. Use its rule.`, ar: `الشكل بقى <b>${d.a}</b>. طبّق القانون.` }];
    const [i, ctl] = useSteps(4, 3000), c = j => i < j ? 'cav7-off' : i === j ? 'cav7-on' : '';
    return html`<div className="fig-stage"><div className="cav7-w" dir="ltr"><p className="cav7-ln">${T(d.q)}</p>
      <div className="cav7-pw" style=${{ gridTemplateColumns: '1.2fr 1fr 1fr' }}><div className=${c(0)}>${T(d.f)}<small>f</small></div><div className=${c(1)}>${T(d.d)}<small>f ′</small></div><div className=${c(2)}><span>× ${d.m}</span><small>missing</small></div></div>
      <p className=${'cav7-ln ' + pop(i >= 2)}>${T(d.u)}</p><p className=${'cav7-ln ' + pop(i >= 3)}>${T(d.r)}</p></div></div><${Cap} ...${st[i]} showAr=${ar} /><${Bar} steps=${st} i=${i} ctl=${ctl} />`;
  }
  function Inside({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav7-w cav7-tb" dir="ltr"><${Chips} items=${IN.map(d => d.t)} on=${k} pick=${setK} /></div><${InsIn} key=${k} d=${IN[k]} ar=${ar} /></figure>`; }

  /* ── section 8: sin² and cos² are waves around one half ── */
  const PI8 = ['0', 'π/8', 'π/4', '3π/8', 'π/2', '5π/8', '3π/4', '7π/8', 'π', '9π/8', '5π/4', '11π/8', '3π/2', '13π/8', '7π/4', '15π/8', '2π'];
  function Squares({ ar }) {
    const [k, setK] = useState(0), [j, setJ] = useState(8), b = j * Math.PI / 8, s = k ? 1 : -1, f = x => (1 + s * Math.cos(2 * x)) / 2, g = win([0, 6.6], [-.08, 1.15], [24, 14, 250, 120]);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav7-w" dir="ltr"><${Chips} items=${['sin²x', 'cos²x']} on=${k} pick=${setK} />
      <svg className="cav7-svg" viewBox="0 0 300 156" role="img" aria-label=${`The curve ${k ? 'cosine' : 'sine'} squared swings between 0 and 1 around the line one half; the area from 0 to ${PI8[j]} is shaded`}>
        <${Area} g=${g} f=${f} a=${0} b=${b} /><${Axes} g=${g} yt=${[1]} yl="" /><path d=${`M${g.X(0)} ${g.Y(.5)}H${g.X(6.5)}`} className="cav7-l3 cav7-ds" /><${Curve} g=${g} f=${f} b=${2 * Math.PI} /><text x="20" y=${g.Y(.5) + 5} textAnchor="end" className="cav7-to">½</text>
        ${[4, 8, 12, 16].map(q => html`<text key=${q} x=${g.X(q * Math.PI / 8)} y=${g.Y(0) + 17} textAnchor="middle" className="cav7-mu">${PI8[q]}</text>`)}</svg>
      <p className="cav7-eq">${T(k ? tex`\cos^2x=\frac12+\frac12\cos2x` : tex`\sin^2x=\frac12-\frac12\cos2x`)}<br/>${T(k ? tex`\frac x2+\frac{\sin2x}{4}` : tex`\frac x2-\frac{\sin2x}{4}`)} at x = ${PI8[j]}: <b>${n3(b / 2 + s * Math.sin(2 * b) / 4)}</b></p>
      <${Slide} label="area from 0 to x" val=${PI8[j]} min=${0} max=${16} step=${1} v=${j} set=${setJ} /></div></div>
      <${Cap} en="The square is a wave of <b>double angle</b> around the line ½. The ½ gives x/2, the wave gives the sin 2x part." ar="التربيع موجة <b>زاويتها الضعف</b> حوالين خط النص. النص بيدّي أول حد، والموجة بتدّي حد الـ sin." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setK(0); setJ(8); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 9: the top decides ── */
  const TBQ = [
    [[tex`\int\frac{1}{x^2+1}\,dx`, tex`\tan^{-1}x+c`], [tex`\int\frac{1}{x^2+36}\,dx`, tex`\frac16\tan^{-1}\frac x6+c`], [tex`\int\frac{1}{\sqrt{1-x^2}}\,dx`, tex`\sin^{-1}x+c`], [tex`\int\frac{1}{\sqrt{4-x^2}}\,dx`, tex`\sin^{-1}\frac x2+c`]],
    [[tex`\int\frac{x}{x^2+1}\,dx`, tex`\frac12\ln(x^2+1)+c`], [tex`\int\frac{x}{x^2+36}\,dx`, tex`\frac12\ln(x^2+36)+c`], [tex`\int\frac{x}{\sqrt{1-x^2}}\,dx`, tex`-\sqrt{1-x^2}+c`], [tex`\int\frac{x}{\sqrt{4-x^2}}\,dx`, tex`-\sqrt{4-x^2}+c`]],
    [[tex`\int\frac{1+2x}{x^2+1}\,dx`, tex`\tan^{-1}x+\ln(x^2+1)+c`], [tex`\int\frac{1+2x}{x^2+36}\,dx`, tex`\frac16\tan^{-1}\frac x6+\ln(x^2+36)+c`], [tex`\int\frac{1+2x}{\sqrt{1-x^2}}\,dx`, tex`\sin^{-1}x-2\sqrt{1-x^2}+c`], [tex`\int\frac{1+2x}{\sqrt{4-x^2}}\,dx`, tex`\sin^{-1}\frac x2-2\sqrt{4-x^2}+c`]]];
  function TopBottom({ ar }) {
    const [i, setI] = useState(0), [j, setJ] = useState(0), r = j > 1;
    const en = [r ? 'A number on top, root below: <b>inverse sine</b>, nothing in front.' : 'A number on top, no root: <b>inverse tangent</b>, with 1/a in front.', r ? 'An x on top: f ′ beside a <b>power</b> of f. The root comes back.' : 'An x on top: f ′ over f, so a <b>logarithm</b>.', 'Both on top: <b>split</b> it into two fractions, one of each kind.'][i];
    const arr = [r ? 'فوق رقم وتحت جذر: <b>inverse sine</b> ومفيش حاجة قدامه.' : 'فوق رقم ومفيش جذر: <b>inverse tangent</b> وقدامه واحد على a.', r ? 'فوق x: المشتقة جنب <b>أس</b> للدالة، فالجذر بيرجع.' : 'فوق x: المشتقة على الدالة، يعني <b>لوغاريتم</b>.', 'فوق الاتنين: <b>قسّمها</b> كسرين، واحد من كل نوع.'][i];
    return html`<figure className="fig"><div className="fig-stage"><div className="cav7-w" dir="ltr">
      <p className="cav7-eq" style=${{ margin: '0 0 4px' }}><small>top</small></p><${Chips} items=${['1', tex`x`, tex`1+2x`]} on=${i} pick=${setI} />
      <p className="cav7-eq" style=${{ margin: '0 0 4px' }}><small>bottom</small></p><${Chips} items=${[tex`x^2+1`, tex`x^2+36`, tex`\sqrt{1-x^2}`, tex`\sqrt{4-x^2}`]} on=${j} pick=${setJ} />
      <div className="cav7-fc" style=${{ minHeight: '112px' }}><div>${T(TBQ[i][j][0])}</div><div>= ${T(TBQ[i][j][1])}</div></div></div></div>
      <${Cap} en=${en} ar=${arr} showAr=${ar} /><div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setI(0); setJ(0); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 10: the Fundamental Theorem with a moving upper limit ── */
  const FT = [
    { t: tex`x^2-2x`, a: 0, b: 2, st: .25, f: x => x * x - 2 * x, F: x => x ** 3 / 3 - x * x, T: tex`F(x)=\frac{x^3}{3}-x^2`, x: [-.3, 2.5], y: [-1.3, .7], xt: [1, 2], yt: [-1], e: '−4/3', p: v => num(v) },
    { t: tex`\sqrt x-\frac{1}{x^2}`, a: 1, b: 4, st: .25, f: x => x > .05 ? Math.sqrt(x) - 1 / (x * x) : NaN, F: x => 2 / 3 * x ** 1.5 + 1 / x, T: tex`F(x)=\frac23x^{3/2}+x^{-1}`, x: [-.3, 4.6], y: [-.7, 2.3], xt: [1, 2, 3, 4], yt: [1, 2], e: '47/12', p: v => num(v) },
    { t: tex`\sin x`, a: 0, b: Math.PI, st: Math.PI / 12, f: Math.sin, F: x => -Math.cos(x), T: tex`F(x)=-\cos x`, x: [-.3, 3.7], y: [-.35, 1.3], xt: [1, 2, 3], yt: [1], e: '2', p: v => { const k = Math.round(v / Math.PI * 12), G = [12, 6, 4, 3, 2, 1].find(d => k % d === 0), n = k / G, m = 12 / G; return k === 0 ? '0' : (n === 1 ? '' : n) + 'π' + (m === 1 ? '' : '/' + m); } }];
  function Ftc({ ar }) {
    const [k, setK] = useState(0), w = FT[k], N = Math.round((w.b - w.a) / w.st), [j, setJ] = useState(8), t = w.a + j * w.st, g = win(w.x, w.y, [16, 12, 258, 124]), v = w.F(t) - w.F(w.a), end = j === N, pick = q => { setK(q); setJ(Math.round((FT[q].b - FT[q].a) / FT[q].st)); };
    const par = u => u < -5e-4 ? '(' + n3(u) + ')' : n3(u);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav7-w" dir="ltr"><${Chips} items=${FT.map(d => d.t)} on=${k} pick=${pick} />
      <svg className="cav7-svg" viewBox="0 0 300 150" role="img" aria-label=${`The curve with the area from ${w.p(w.a)} to ${w.p(t)} shaded; the integral is ${n3(v)}`}><${Area} g=${g} f=${w.f} a=${w.a} b=${t} /><${Axes} g=${g} xt=${w.xt} yt=${w.yt} /><${Clip} g=${g}><${Curve} g=${g} f=${w.f} /></${Clip}><path d=${`M${g.X(t)} ${g.Y(0)}V${g.Y(w.f(t))}`} className="cav7-l2" /></svg>
      <p className="cav7-eq">${T(w.T)}<br/>F(${w.p(t)}) − F(${w.p(w.a)}) = ${n3(w.F(t))} − ${par(w.F(w.a))} = <b>${end ? w.e : n3(v)}</b></p>
      <${Slide} label="upper limit" val=${w.p(t)} min=${0} max=${N} step=${1} v=${j} set=${setJ} /></div></div>
      <${Cap} en=${k === 0 ? 'The curve is <b>below</b> the axis here, so the integral is <b>negative</b>. Only the two ends enter F.' : 'The shaded area equals <b>F(upper) − F(lower)</b>. Only the two ends enter F.'} ar=${k === 0 ? 'المنحنى هنا <b>تحت</b> المحور، فالتكامل <b>سالب</b>. ومش محتاج غير الطرفين.' : 'المساحة المظللة هي <b>F عند اللي فوق ناقص F عند اللي تحت</b>. ومش محتاج غير الطرفين.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: signed area and total area ── */
  const SG = [
    { t: tex`x^2-2x`, f: x => x * x - 2 * x, F: x => x ** 3 / 3 - x * x, z: [2], n: 12, st: .25, x: [-.2, 3.3], y: [-1.4, 3.3], xt: [1, 2, 3], yt: [2], p: v => num(v) },
    { t: tex`x^2-1`, f: x => x * x - 1, F: x => x ** 3 / 3 - x, z: [1], n: 8, st: .25, x: [-.2, 2.3], y: [-1.4, 3.3], xt: [1, 2], yt: [2], p: v => num(v) },
    { t: tex`\sin x`, f: Math.sin, F: x => -Math.cos(x), z: [Math.PI], n: 16, st: Math.PI / 8, x: [-.3, 6.8], y: [-1.3, 1.3], xt: [2, 4, 6], yt: [1], p: v => PI8[Math.round(v / Math.PI * 8)] }];
  function Signed({ ar }) {
    const [k, setK] = useState(0), w = SG[k], [j, setJ] = useState(12), t = j * w.st, g = win(w.x, w.y, [16, 12, 258, 132]), pick = q => { setK(q); setJ(SG[q].n); };
    let up = 0, dn = 0, a = 0; for (const e of [...w.z.filter(z => z < t), t]) { const v = w.F(e) - w.F(a); if (v > 0) up += v; else dn -= v; a = e; }
    return html`<figure className="fig"><div className="fig-stage"><div className="cav7-w" dir="ltr"><${Chips} items=${SG.map(d => d.t)} on=${k} pick=${pick} />
      <svg className="cav7-svg" viewBox="0 0 300 156" role="img" aria-label=${`Area from 0 to ${w.p(t)}: above the axis ${n3(up)}, below the axis ${n3(dn)}`}><${Area} g=${g} f=${w.f} a=${0} b=${t} /><${Axes} g=${g} xt=${w.xt} yt=${w.yt} /><${Clip} g=${g}><${Curve} g=${g} f=${w.f} /></${Clip}></svg>
      <div className="cav7-c4"><div style=${{ borderColor: 'var(--cak)' }}>above A₁<b>${n3(up)}</b></div><div style=${{ borderColor: 'var(--pen)' }}>below A₂<b>${n3(dn)}</b></div><div>signed<b>${n3(up - dn)}</b></div><div>total<b>${n3(up + dn)}</b></div></div>
      <${Slide} label="from 0 to" val=${w.p(t)} min=${0} max=${w.n} step=${1} v=${j} set=${setJ} /></div></div>
      <${Cap} en="<b>Signed</b> = A₁ − A₂: this is what the integral gives. <b>Total</b> = A₁ + A₂: cut at the zero and add." ar="الـ <b>signed</b> بالطرح، وده اللي التكامل بيديهولك. والـ <b>total</b> بالجمع: اقطع عند الصفر واجمع." showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => pick(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 12: a root inside a root, then the integral (Sheet 2 p and o) ── */
  const RS = [[
    { s: 'Innermost root: halve, then add 5', f: texd`x^5\cdot x^{7/2}=x^{17/2}`, en: 'Start <b>inside</b>. A square root halves the power, multiplying adds.', ar: 'ابدأ <b>من جوه</b>. الجذر بيقسم الأس على 2، والضرب بيجمع.' },
    { s: 'Next root: halve, then add 3', f: texd`x^3\cdot x^{17/4}=x^{29/4}`, en: '17/2 becomes 17/4, then 3 + 17/4 = 29/4.', ar: 'نصّ الأس وبعدين اجمع 3.' },
    { s: 'Next root: halve, then add 1', f: texd`x\cdot x^{29/8}=x^{37/8}`, en: '29/4 becomes 29/8, then 1 + 29/8 = 37/8.', ar: 'نصّ الأس وبعدين اجمع 1.' },
    { s: 'Last root, then integrate', f: texd`\int x^{37/16}\,dx=\tfrac{16}{53}x^{53/16}+c`, en: 'One single power. 37/16 + 1 = 53/16.', ar: 'بقى أس واحد بس. زوّد 1 واقسم على الأس الجديد.' }], [
    { s: 'First root, from the inside', f: texd`\sqrt[3]{x\cdot x^{1/2}}=\sqrt[3]{x^{3/2}}=x^{1/2}`, en: 'A cube root divides the power by <b>3</b>.', ar: 'الجذر التكعيبي بيقسم الأس على <b>3</b>.' },
    { s: 'Second root, from the inside', f: texd`\sqrt[6]{x^5\cdot x^2}=\sqrt[6]{x^7}=x^{7/6}`, en: 'The sixth root divides the power by <b>6</b>.', ar: 'الجذر السادس بيقسم الأس على <b>6</b>.' },
    { s: 'Integrate both', f: texd`\tfrac23x^{3/2}+\tfrac{6}{13}x^{13/6}+c`, en: '1/2 + 1 = 3/2 and 7/6 + 1 = 13/6.', ar: 'زوّد 1 على كل أس واقسم على الجديد.' }]];
  const RootSum = ({ ar }) => html`<${Tabbed} tabs=${[tex`\sqrt{x\sqrt{x^3\sqrt{x^5\sqrt{x^7}}}}`, tex`\sqrt[3]{x\sqrt x}+\sqrt[6]{x^5\sqrt{x^4}}`]} sets=${RS} ar=${ar} />`;

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-antifam': Family, 'ca-formcards': Cards, 'ca-powerup': PowUp, 'ca-rewrite': Rewrite, 'ca-inside': Inside, 'ca-squares': Squares, 'ca-topbottom': TopBottom, 'ca-ftc': Ftc, 'ca-signed': Signed, 'ca-rootsum': RootSum });
})();

/* ── part L8 ── */
// Calculus visuals, Lecture 8 (applications of integration): the 11 graphs to sketch, area with a part below the axis, thin strips between two curves,
// dx or dy, net and total distance, disks, washers, turning about another line, the shell that unrolls, the hanging cable.
// Every curve is drawn from the function itself; the examples and their numbers are the lecture's, the section's, Revision 2's or the book's.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const CSS = `
.cav8-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav8-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav8-svg text{ fill:var(--ink); font:500 15px var(--body); }
.cav8-svg text.cav8-mu{ fill:var(--graphite); font-size:14.5px; } .cav8-svg text.cav8-tk{ fill:var(--cak); font-weight:700; } .cav8-svg text.cav8-tr{ fill:var(--pen); font-weight:700; } .cav8-svg text.cav8-to{ fill:var(--ok); font-weight:700; }
.cav8-svg text.cav8-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav8-svg text.cav8-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav8-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; } .cav8-gr{ stroke:var(--line); stroke-width:1; fill:none; }
.cav8-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav8-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav8-l3{ stroke:var(--ok); stroke-width:2.6; fill:none; } .cav8-l0{ stroke:var(--ink); stroke-width:2.4; fill:none; }
.cav8-ds{ stroke-dasharray:6 5; }
.cav8-eq{ margin:6px 0 0; text-align:center; font-size:1.02rem; line-height:1.5; }
.cav8-eq small{ font-size:.84rem; color:var(--graphite); }
.cav8-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:6px 0 0; font-size:.88rem; line-height:1.3; }
.cav8-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav8-ch{ display:flex; gap:6px; margin:0 0 8px; }
.cav8-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav8-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav8-ch math{ font-size:1em; }
.cav8-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:8px; }
.cav8-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav8-c3 b{ display:block; font-size:1rem; }
.cav8-f1{ fill:var(--cak); opacity:.2; } .cav8-f2{ fill:var(--pen); opacity:.24; } .cav8-f3{ fill:var(--ok); opacity:.24; }
.cav8-st{ stroke:var(--paper); stroke-width:.8; opacity:.62; }
.cav8-c4{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; }
.cav8-c4 button{ position:relative; min-width:0; padding:1px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); color:var(--ink); cursor:pointer; }
.cav8-c4 button[aria-pressed="true"]{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav8-c4 button b{ position:absolute; left:5px; top:2px; font:700 .76rem/1.2 var(--body); color:var(--graphite); }
.cav8-c4 svg{ display:block; width:100%; height:44px; }
.cav8-c4 > span{ display:grid; align-content:center; text-align:center; font:500 .76rem/1.25 var(--body); color:var(--graphite); }
.cav8-c3 b{ white-space:nowrap; }
`;
  if (!document.getElementById('cav8-css')) { const s = document.createElement('style'); s.id = 'cav8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = (v, dec) => { const a = Math.abs(v), s = v < 0 ? '−' : ''; if (dec && Math.abs(a * 1000 - Math.round(a * 1000)) < 1e-9) return num(v);
    for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change while you move something: {a/b} fraction, x^2 or x^{..} power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-ZΔπ]/.test(c)) { i++; a = src[i] === '′' ? (i++, `<mi>${c}</mi><mo>′</mo>`) : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav8-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y', grid }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g>${grid && html`<g>${xt.map(v => html`<path key=${'x' + v} d=${`M${g.X(v)} ${t}v${h}`} className="cav8-gr" />`)}${yt.map(v => html`<path key=${'y' + v} d=${`M${l} ${g.Y(v)}h${w}`} className="cav8-gr" />`)}</g>`}
      <path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav8-ax" />
      ${xt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav8-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav8-mu">${num(v)}</text></g>`)}
      ${yt.filter(v => v).map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav8-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav8-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav8-it">${xl}</text><text x=${ox + 9} y=${t + 4} className="cav8-it">${yl}</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav8-rg"><span>${T(label)}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label.replace(/<[^>]+>/g, '')} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav8-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;

  // the band between two functions, as one closed shape
  const band = (g, f, h, a, b) => { let p = '', q = ''; for (let k = 0; k <= 80; k++) { const x = a + (b - a) * k / 80; p += (k ? 'L' : 'M') + g.X(x).toFixed(2) + ' ' + g.Y(f(x)).toFixed(2); q = 'L' + g.X(x).toFixed(2) + ' ' + g.Y(h(x)).toFixed(2) + q; } return p + q + 'Z'; };
  const n2 = v => num(Math.round(v * 100) / 100);
  const Boxes = ({ items }) => html`<div className="cav8-c3">${items.map(([l, v, c], j) => html`<div key=${j} style=${c ? { borderColor: c } : {}}>${T(l)}<b>${T(v)}</b></div>`)}</div>`;
  const pi_ = v => { const t = n2(v); return t === '0' ? '0' : (t === '1' ? '' : t) + 'π'; };

  /* ── section 0: the 11 special graphs of the section (a = 1 in 5 and 6) ── */
  const sq = Math.sqrt, GL = [
    [[x => x], tex`y=x`, 'A line going <b>up</b>, through 0.', 'خط <b>طالع</b> وبيعدّي بالصفر.'],
    [[x => -x], tex`y=-x`, 'A line going <b>down</b>, through 0.', 'خط <b>نازل</b> وبيعدّي بالصفر.'],
    [[x => x * x], tex`y=x^2`, 'A cup that opens <b>up</b>.', 'كوباية مفتوحة <b>لفوق</b>.'],
    [[x => -x * x], tex`y=-x^2`, 'The same cup, <b>upside down</b>.', 'نفس الكوباية بس <b>مقلوبة</b>.'],
    [[x => x * x + 1], tex`y=x^2+a`, 'The cup shifted <b>up</b> by a (drawn with a = 1).', 'الكوباية <b>مرفوعة</b> بمقدار a (وهنا a بواحد).'],
    [[x => x * x - 1], tex`y=x^2-a`, 'The cup shifted <b>down</b> by a (drawn with a = 1).', 'الكوباية <b>نازلة</b> بمقدار a (وهنا a بواحد).'],
    [[x => x ** 3], tex`y=x^3`, 'Rises from the bottom left to the top right, through 0.', 'طالع من تحت شمال لفوق يمين، وبيعدّي بالصفر.'],
    [[x => -(x ** 3)], tex`y=-x^3`, 'Falls from the top left to the bottom right.', 'نازل من فوق شمال لتحت يمين.'],
    [[x => sq(x)], tex`y=\sqrt x`, 'The <b>upper half</b> of a parabola lying on its side.', 'النص <b>اللي فوق</b> من parabola نايمة على جنبها.'],
    [[x => -sq(x)], tex`y=-\sqrt x`, 'The <b>lower half</b> of the same parabola.', 'النص <b>اللي تحت</b> من نفس الـ parabola.'],
    [[x => sq(x), x => -sq(x)], tex`y^2=x\;\Rightarrow\;y=\pm\sqrt x`, 'Both halves together: one x has two values of y, so it is <b>not a function</b>.', 'النصين مع بعض: كل x ليها قيمتين y، يبقى <b>مش function</b>.']];
  function Gallery({ ar }) {
    const [k, setK] = useState(2), g = win([-2.2, 2.2], [-2.2, 2.2], [0, 0, 64, 44]);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr"><div className="cav8-c4">${GL.map(([fs], j) => html`<button key=${j} aria-pressed=${String(j === k)} aria-label=${'Graph ' + (j + 1)} onClick=${() => setK(j)}><b>${j + 1}</b>
        <svg viewBox="0 0 64 44" aria-hidden="true"><path d="M0 22H64M32 0V44" className="cav8-gr" /><${Clip} g=${g}>${fs.map((f, i) => html`<${Curve} key=${i} g=${g} f=${f} a=${j > 7 ? 0 : -2.2} b=${2.2} />`)}</${Clip}></svg></button>`)}<span>tap a graph</span></div>
      <p className="cav8-eq">${T(GL[k][1])}</p></div></div>
      <${Cap} en=${'(' + (k + 1) + ') ' + GL[k][2]} ar=${GL[k][3]} showAr=${ar} /></figure>`;
  }

  /* ── section 1: Example 2.9, the signed area and the real one ── */
  function Below({ ar }) {
    const [b, setB] = useState(4), f = x => x * x - 3 * x, F = x => x ** 3 / 3 - 1.5 * x * x, g = win([-.4, 4.4], [-2.8, 4.4], [8, 12, 270, 136]);
    const c = Math.min(b, 3), below = -F(c), above = b > 3 ? F(b) - F(3) : 0, w = v => Number.isInteger(b) ? fr(v) : n2(v);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <svg className="cav8-svg" viewBox="0 0 300 154" role="img" aria-label=${`The curve y = x squared minus 3x with the area from 0 to ${b}`}><path d=${band(g, f, () => 0, 0, c)} className="cav8-f2" />${b > 3 && html`<path d=${band(g, f, () => 0, 3, b)} className="cav8-f3" />`}
        <${Axes} g=${g} xt=${[1, 2, 3, 4]} yt=${[-2, 2, 4]} /><${Clip} g=${g}><${Curve} g=${g} f=${f} /></${Clip}>
        ${b > 1 && html`<text x=${g.X(1.5)} y=${g.Y(-1.1)} textAnchor="middle" className="cav8-tr">below</text>`}<${Dot} g=${g} x=${3} y=${0} /></svg>
      <${Boxes} items=${[['below', mm(w(below)), 'var(--pen)'], ['above', mm(w(above)), 'var(--ok)'], ['area', mm(w(below + above)), 'var(--cak)']]} />
      <p className="cav8-eq">one integral: ${M(w(F(b)))}</p>
      <${Slide} label="from 0 to" val=${num(b)} min=${0} max=${4} step=${.25} v=${b} set=${setB} /></div></div>
      <${Cap} en=${b > 3 ? 'The area <b>adds</b> the two parts. One integral does above <b>minus</b> below: not an area.' : 'Below the axis the integral is <b>negative</b>. The area is the same number with a plus.'}
        ar=${b > 3 ? 'المساحة <b>بتجمع</b> الجزئين. التكامل الواحد بيطرح اللي تحت من اللي فوق، وده مش مساحة.' : 'تحت المحور التكامل <b>بيطلع سالب</b>. والمساحة نفس الرقم بس بالموجب.'} showAr=${ar} /></figure>`;
  }

  /* ── section 2: n thin strips, upper minus lower ── */
  const ST = [
    { a: -2, b: 2, f: x => -x * x + 5 * x + 1, h: x => x * x + 5 * x - 7, v: 64 / 3, y: [-15, 10], xt: [-2, -1, 1, 2], yt: [-10, 5], t: '64/3', w: [-2.4, 2.4], en: 'Example 2.8: g is on top, f below.', ar: 'مثال 2.8: الـ g فوق والـ f تحت.' },
    { a: 0, b: 1, f: x => sq(x), h: x => x * x, v: 1 / 3, y: [-.12, 1.15], xt: [.5, 1], yt: [.5, 1], t: '1/3', w: [-.12, 1.2], en: 'Revision 2: √x is on top of x².', ar: 'المراجعة التانية: الجذر فوق التربيع.' },
    { a: 0, b: 2, f: x => Math.max(x * x, 2 - x * x), h: x => Math.min(x * x, 2 - x * x), v: 4, y: [-2.4, 4.3], xt: [1, 2], yt: [-2, 2, 4], t: '4', w: [-.3, 2.4], cut: 1, fs: [x => x * x, x => 2 - x * x], en: 'Example 2.10: at x = 1 the upper curve <b>changes</b>, so we split.', ar: 'مثال 2.10: عند 1 اللي فوق <b>بيتبدّل</b>، فبنقسم.' }];
  function Strips({ ar }) {
    const [k, setK] = useState(0), [n, setN] = useState(6), d = ST[k], g = win(d.w, d.y, [8, 12, 270, 142]), w = (d.b - d.a) / n;
    const R = Array.from({ length: n }, (_, i) => { const l = d.a + i * w; return { l, m: l + w / 2, u: d.f(l), v: d.h(l) }; }), sum = R.reduce((s, r) => s + (r.u - r.v) * w, 0), fs = d.fs || [d.f, d.h];
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <${Chips} items=${['Example 2.8', 'x² and √x', 'they cross']} on=${k} pick=${setK} />
      <svg className="cav8-svg" viewBox="0 0 300 160" role="img" aria-label=${`${n} thin strips between two curves`}>${R.map((r, i) => html`<rect key=${i} x=${g.X(r.l)} y=${g.Y(r.u)} width=${g.X(r.l + w) - g.X(r.l)} height=${g.Y(r.v) - g.Y(r.u)} fill=${d.cut && r.m > d.cut ? 'var(--ok)' : 'var(--cak)'} className="cav8-st" />`)}
        <${Axes} g=${g} xt=${d.xt} yt=${d.yt} /><${Clip} g=${g}><${Curve} g=${g} f=${fs[0]} a=${k === 1 ? 0 : d.w[0]} /><${Curve} g=${g} f=${fs[1]} c="cav8-l2" /></${Clip}></svg>
      <p className="cav8-eq">strips: <b>${num(Math.round(sum * 1000) / 1000)}</b>, integral: ${M(d.t)}</p>
      <${Slide} label="number of strips" val=${n} min=${2} max=${40} step=${2} v=${n} set=${setN} /></div></div>
      <${Cap} en=${d.en + ' One strip = (upper − lower) · Δx.'} ar=${d.ar + ' الشريحة: فوق ناقص تحت، في العرض.'} showAr=${ar} /></figure>`;
  }

  /* ── section 4: section example c, vertical strips or horizontal strips ── */
  const DX = [texd`\int_0^1x^2\,dx+\int_1^2(2-x)\,dx=\frac56`, texd`\int_0^1(2-y-\sqrt y)\,dy=\frac56`];
  function DxDy({ ar }) {
    const [k, setK] = useState(1), [p, setP] = useState(.5), g = win([-.2, 2.3], [-.14, 1.25], [8, 12, 270, 122]), up = x => x <= 1 ? x * x : 2 - x, X = g.X, Y = g.Y;
    const s = k ? `M${X(sq(p))} ${Y(p)}H${X(2 - p)}` : `M${X(p)} ${Y(0)}V${Y(up(p))}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <${Chips} items=${['vertical strips, dx', 'horizontal strips, dy']} on=${k} pick=${j => { setK(j); setP(.5); }} />
      <svg className="cav8-svg" viewBox="0 0 300 156" role="img" aria-label="The region under y = x squared and y = 2 minus x, with one strip"><path d=${band(g, up, () => 0, 0, 2)} className="cav8-f1" /><${Axes} g=${g} xt=${[1, 2]} yt=${[1]} /><${Clip} g=${g}><${Curve} g=${g} f=${x => x * x} a=${0} /><${Curve} g=${g} f=${x => 2 - x} c="cav8-l3" /></${Clip}>
        <path d=${s} stroke="var(--pen)" strokeWidth="9" opacity=".75" fill="none" /></svg>
      <p className="cav8-eq">${k ? html`at y = ${num(p)}: from x = ${n2(sq(p))} to x = ${n2(2 - p)}` : html`at x = ${num(p)}: from y = 0 to y = ${n2(up(p))}`}</p>${T(DX[k])}
      <${Slide} label=${k ? 'move the strip: y' : 'move the strip: x'} val=${num(p)} min=${0} max=${k ? 1 : 2} step=${.05} v=${p} set=${v => setP(r5(v))} /></div></div>
      <${Cap} en=${k ? 'Always from the parabola (left) to the line (right): <b>one integral</b>.' : p <= 1 ? 'The top is the <b>parabola</b> here. After x = 1 it is the line: two integrals.' : 'The top is the <b>line</b> now. The top changed, so we need two integrals.'}
        ar=${k ? 'دايما من الـ parabola (شمال) للخط (يمين): <b>تكامل واحد</b>.' : p <= 1 ? 'اللي فوق هنا الـ <b>parabola</b>، وبعد 1 هيبقى الخط: يعني تكاملين.' : 'اللي فوق بقى <b>الخط</b>. اتغيّر، فمحتاجين تكاملين.'} showAr=${ar} /></figure>`;
  }

  /* ── section 6: thrown up at 19.6 m/sec, net and total ── */
  function Ball({ ar }) {
    const [t, setT] = useState(3), v = x => 19.6 - 9.8 * x, s = 19.6 * t - 4.9 * t * t, tot = t <= 2 ? s : 39.2 - s, g = win([0, 4.2], [-22, 22], [92, 12, 182, 130]), hy = 134 - s / 19.6 * 108, c = Math.min(t, 2);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <svg className="cav8-svg" viewBox="0 0 300 156" role="img" aria-label=${`After ${t} seconds the ball is ${n2(s)} metres high`}><path d="M6 144H52" className="cav8-ax" /><path d=${`M22 134V${t > 2 ? 26 : hy}`} className="cav8-l3" />${t > 2 && html`<path d=${`M36 26V${hy}`} className="cav8-l2" />`}<circle cx=${t > 2 ? 36 : 22} cy=${hy} r="8" fill="var(--cak)" />
        ${t > 0 && html`<path d=${band(g, v, () => 0, 0, c)} className="cav8-f3" />`}${t > 2 && html`<path d=${band(g, v, () => 0, 2, t)} className="cav8-f2" />`}
        <${Axes} g=${g} xt=${[1, 2, 3, 4]} yt=${[-19.6, 19.6]} xl="t" yl="v" /><${Curve} g=${g} f=${v} a=${0} b=${4} /><${Dot} g=${g} x=${t} y=${v(t)} /></svg>
      <${Boxes} items=${[['velocity', n2(v(t))], ['net', n2(s) + ' m', 'var(--cak)'], ['total', n2(tot) + ' m', 'var(--pen)']]} />
      <${Slide} label="time t" val=${num(t) + ' s'} min=${0} max=${4} step=${.1} v=${t} set=${x => setT(r5(x))} /></div></div>
      <${Cap} en=${t <= 2 ? 'Going up: net and total are the <b>same</b> until v = 0 at t = 2.' : t < 4 ? 'Coming down: the red area is taken away from <b>net</b> but added to <b>total</b>.' : 'Back in the hand: <b>net 0</b>, but it travelled <b>39.2 m</b>.'}
        ar=${t <= 2 ? 'وهو طالع الـ net والـ total <b>زي بعض</b>، لحد ما السرعة تبقى صفر عند ثانيتين.' : t < 4 ? 'وهو نازل المساحة الحمرا بتتطرح من الـ <b>net</b> وبتتجمع على الـ <b>total</b>.' : 'رجع للإيد: الـ <b>net صفر</b>، بس هو مشي <b>39.2 متر</b>.'} showAr=${ar} /></figure>`;
  }

  /* ── sections 8 and 9: spin a region about the x-axis; R is the far curve, r the near one ── */
  const DISK = [
    { a: 0, b: 4, R: x => sq(x), F: x => x * x / 2, y: 2.3, xt: [2, 4], yt: [2], l: 'r = √x', en: 'Example 2.11: every slice is a full disk. V = <b>8π</b>.', ar: 'مثال 2.11: كل شريحة قرص مصمت، والحجم <b>8π</b>.' },
    { a: 0, b: 20, R: x => x / 2, F: x => x ** 3 / 12, y: 11, xt: [10, 20], yt: [10], l: 'r = x/2', en: 'Book Example 3: a line spins into a cone. V = <b>2000π/3</b>.', ar: 'مثال 3 في الكتاب: الخط بيلف ويعمل مخروط حجمه <bdi dir="ltr"><b>2000π/3</b></bdi>.' },
    { a: 1, b: 4, R: x => x * x - 4 * x + 5, F: x => x ** 5 / 5 - 2 * x ** 4 + 26 * x ** 3 / 3 - 20 * x * x + 25 * x, y: 5.6, xt: [1, 2, 3, 4], yt: [5], l: 'r = y', en: 'Revision 2: the radius is y, thinnest at x = 2. V = <b>78π/5</b>.', ar: 'المراجعة التانية: نصف القطر هو y، والحجم <bdi dir="ltr"><b>78π/5</b></bdi>.' }];
  const WASH = [
    { a: 0, b: 2, R: () => 1, r: x => x * x / 4, F: x => x - x ** 5 / 80, y: 1.12, xt: [1, 2], yt: [1], en: 'Example 2.12: outer 1 (the line), inner x²/4 (the curve). V = <b>8π/5</b>.', ar: 'مثال 2.12: الكبير الخط والصغير المنحنى، والحجم <bdi dir="ltr"><b>8π/5</b></bdi>.' },
    { a: 0, b: 1, R: x => x, r: x => x * x, F: x => x ** 3 / 3 - x ** 5 / 5, y: 1.12, xt: [.5, 1], yt: [1], en: 'Book Example 4: a cone minus a horn. V = <b>2π/15</b>.', ar: 'مثال 4 في الكتاب: مخروط متشال منه بوق، والحجم <bdi dir="ltr"><b>2π/15</b></bdi>.' }];
  function Spin({ ar, set, tabs, x0 }) {
    const [k, setK] = useState(0), d = set[k], [u, setU] = useState(x0), x = r5(d.a + (d.b - d.a) * u), hole = d.r, g = win([d.a ? d.a - .3 : -(d.b * .06), d.b * 1.05], [-d.y, d.y], [8, 12, hole ? 184 : 262, 126]), X = g.X, Y = g.Y;
    const H = v => Math.abs(Y(v) - Y(0)), e = (p, v) => { const ry = H(v), rx = ry * .2; return `M${X(p) - rx} ${Y(0)}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`; };
    const R = d.R(x), r = hole ? hole(x) : 0, full = d.R(d.b), S = 40 / (hole ? 1 : full);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <${Chips} items=${tabs} on=${k} pick=${j => { setK(j); setU(x0); }} />
      <svg className="cav8-svg" viewBox="0 0 300 150" role="img" aria-label=${`A solid of revolution with the slice at x = ${x}`}><path d=${band(g, d.R, v => -d.R(v), d.a, d.b)} className="cav8-f1" />${hole && html`<path d=${band(g, hole, v => -hole(v), d.a, d.b)} fill="var(--paper)" opacity=".75" />`}
        <path d=${e(d.b, full)} className="cav8-ax" /><path d=${e(d.a, d.R(d.a))} className="cav8-ax" />
        <${Curve} g=${g} f=${d.R} a=${d.a} b=${d.b} /><${Curve} g=${g} f=${v => -d.R(v)} a=${d.a} b=${d.b} c="cav8-cv cav8-ds" />${hole && html`<g><${Curve} g=${g} f=${hole} a=${d.a} b=${d.b} c="cav8-l3" /><${Curve} g=${g} f=${v => -hole(v)} a=${d.a} b=${d.b} c="cav8-l3 cav8-ds" /></g>`}
        <${Axes} g=${g} xt=${d.xt} yt=${d.yt} />
        <path d=${e(x, R) + (hole ? e(x, r) : '')} fill="var(--pen)" fillOpacity=".5" fillRule="evenodd" stroke="var(--pen)" strokeWidth="1.6" /><path d=${`M${X(x)} ${Y(0)}V${Y(R)}`} className="cav8-l0" />
        ${hole && html`<g><path d=${`M${252 - S * R} 68a${S * R} ${S * R} 0 1 0 ${2 * S * R} 0a${S * R} ${S * R} 0 1 0 ${-2 * S * R} 0ZM${252 - S * r} 68a${S * r} ${S * r} 0 1 0 ${2 * S * r} 0a${S * r} ${S * r} 0 1 0 ${-2 * S * r} 0Z`} fill="var(--pen)" fillOpacity=".5" fillRule="evenodd" stroke="var(--pen)" strokeWidth="1.6" /><text x="252" y="130" textAnchor="middle" className="cav8-mu">the slice</text></g>`}</svg>
      <${Boxes} items=${hole ? [['outer R', n2(R), 'var(--cak)'], ['inner r', n2(r), 'var(--ok)'], ['π(R² − r²)', pi_(R * R - r * r), 'var(--pen)']] : [[d.l, n2(R), 'var(--cak)'], ['slice πr²', pi_(R * R), 'var(--pen)'], ['volume so far', pi_(d.F(x) - d.F(d.a))]]} />
      <${Slide} label="move the slice: x" val=${n2(x)} min=${0} max=${1} step=${.05} v=${u} set=${setU} /></div></div><${Cap} en=${d.en} ar=${d.ar} showAr=${ar} /></figure>`;
  }
  const Disk = ({ ar }) => html`<${Spin} ar=${ar} set=${DISK} x0=${.5} tabs=${['y = √x', 'a cone', 'Revision 2']} />`;
  const Washer = ({ ar }) => html`<${Spin} ar=${ar} set=${WASH} x0=${.75} tabs=${['Example 2.12', 'cone minus horn']} />`;

  /* ── section 9: Example 2.13, the radii are measured from the line of rotation ── */
  function Axis({ ar }) {
    const [k, setK] = useState(0), [p, setP] = useState(1), g = win([-2.6, 3.7], [-1.5, 4.5], [8, 12, 268, 142]), X = g.X, Y = g.Y, f = x => 4 - x * x, q = sq(4 - p), rO = k ? 5 - p * p : 3 + q, rI = k ? 1 : 3 - q;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <${Chips} items=${['about x = 3', 'about y = −1 ‡']} on=${k} pick=${j => { setK(j); setP(1); }} />
      <svg className="cav8-svg" viewBox="0 0 300 160" role="img" aria-label="The hill y = 4 minus x squared, the line of rotation and the two radii"><path d=${band(g, f, () => 0, -2, 2)} className="cav8-f1" /><${Axes} g=${g} xt=${[-2, 2]} yt=${[4]} /><${Curve} g=${g} f=${f} a=${-2} b=${2} />
        <path d=${k ? `M8 ${Y(-1)}H276` : `M${X(3)} 12V154`} className="cav8-l0 cav8-ds" /><text x=${k ? 30 : X(3) - 6} y=${k ? Y(-1) - 6 : 26} textAnchor=${k ? 'start' : 'end'} className="cav8-hl">axis</text>
        ${k ? html`<g><path d=${`M${X(p) - 5} ${Y(-1)}V${Y(f(p))}`} className="cav8-l2" /><path d=${`M${X(p) + 5} ${Y(-1)}V${Y(0)}`} className="cav8-l3" strokeWidth="4" /><${Dot} g=${g} x=${p} y=${f(p)} c="var(--pen)" /></g>`
          : html`<g><path d=${`M${X(3)} ${Y(p) - 5}H${X(-q)}`} className="cav8-l2" /><path d=${`M${X(3)} ${Y(p) + 5}H${X(q)}`} className="cav8-l3" /><${Dot} g=${g} x=${-q} y=${p} c="var(--pen)" /><${Dot} g=${g} x=${q} y=${p} c="var(--ok)" /></g>`}</svg>
      <${Boxes} items=${[['outer ' + (k ? '5 − x²' : '3 + √(4 − y)'), n2(rO), 'var(--pen)'], ['inner ' + (k ? '1' : '3 − √(4 − y)'), n2(rI), 'var(--ok)'], ['ring', pi_(rO * rO - rI * rI)]]} />
      <${Slide} label=${k ? 'move the slice: x' : 'move the slice: y'} val=${num(p)} min=${k ? -2 : 0} max=${k ? 2 : 4} step=${.1} v=${p} set=${v => setP(r5(v))} /></div></div>
      <${Cap} en=${k ? 'Our model: a horizontal axis, so the radii are vertical: dx. V = <b>832π/15</b>.' : 'Both radii start at the line x = 3. The <b>far</b> side is the left half. V = <b>64π</b>.'} ar=${k ? 'نموذج من عندنا: المحور أفقي، فالتكامل dx، والحجم <bdi dir="ltr"><b>832π/15</b></bdi>.' : 'الاتنين بيبدأوا من خط الدوران. و<b>البعيد</b> هو النص الشمال. والحجم <b>64π</b>.'} showAr=${ar} /></figure>`;
  }

  /* ── section 10: the shell, and the same shell unrolled ── */
  function Shell({ ar }) {
    const [x, setX] = useState(2), f = v => v + 1, h = v => (v - 1) ** 2, H = f(x) - h(x), g = win([-3.4, 3.6], [-.5, 4.5], [8, 12, 268, 112]), X = g.X, Y = g.Y, rx = X(x) - X(0), ry = rx * .13, el = (y, s = 1) => `M${X(-x)} ${Y(y)}a${rx} ${ry} 0 1 ${s} ${2 * rx} 0a${rx} ${ry} 0 1 ${s} ${-2 * rx} 0Z`;
    const W = 2 * Math.PI * x / (6 * Math.PI) * 280, T2 = H / 2.25 * 36;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <svg className="cav8-svg" viewBox="0 0 300 178" role="img" aria-label=${`The shell of radius ${x} and height ${n2(H)}, and the flat sheet it unrolls into`}><path d=${band(g, f, h, 0, 3)} className="cav8-f1" /><${Axes} g=${g} xt=${[-3, 3]} yt=${[4]} /><${Curve} g=${g} f=${f} a=${0} b=${3} /><${Curve} g=${g} f=${h} a=${0} b=${3} c="cav8-l3" />
        ${x > 0 && H > 0 && html`<g fill="var(--pen)" stroke="var(--pen)"><path d=${`M${X(-x)} ${Y(f(x))}V${Y(h(x))}A${rx} ${ry} 0 0 0 ${X(x)} ${Y(h(x))}V${Y(f(x))}A${rx} ${ry} 0 0 1 ${X(-x)} ${Y(f(x))}Z`} fillOpacity=".3" strokeWidth="1.6" /><path d=${el(f(x))} fillOpacity=".12" strokeWidth="1.6" /></g>`}
        <path d=${`M${X(x)} ${Y(f(x))}V${Y(h(x))}`} stroke="var(--pen)" strokeWidth="6" />
        <rect x=${150 - W / 2} y=${172 - T2} width=${W} height=${T2} fill="var(--pen)" fillOpacity=".3" stroke="var(--pen)" strokeWidth="1.6" /></svg>
      <${Boxes} items=${[['wide 2πx', pi_(2 * x), 'var(--pen)'], ['tall 3x − x²', n2(H), 'var(--pen)'], ['wide · tall', pi_(2 * x * H), 'var(--cak)']]} />
      <${Slide} label="radius of the shell: x" val=${num(x)} min=${0} max=${3} step=${.1} v=${x} set=${v => setX(r5(v))} /></div></div>
      <${Cap} en="The red strip spins about the y-axis: a tube. Unrolled, it is the sheet below. V = <b>27π/2</b>." ar="الشريحة الحمرا بتلف حوالين محور y وتعمل أنبوبة. افردها تبقى الورقة اللي تحت." showAr=${ar} /></figure>`;
  }

  /* ── section 12: Example 2.14, the cable measured with straight pieces ── */
  function Cable({ ar }) {
    const [n, setN] = useState(2), f = x => 10 * Math.cosh(x / 10), g = win([-11.5, 11.5], [8.6, 16.4], [8, 12, 284, 112]), P = Array.from({ length: n + 1 }, (_, i) => { const x = -10 + 20 * i / n; return [x, f(x)]; });
    const L = P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0), X = g.X, Y = g.Y;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav8-w" dir="ltr">
      <svg className="cav8-svg" viewBox="0 0 300 146" role="img" aria-label=${`A hanging cable measured with ${n} straight pieces`}><path d=${`M${X(-10)} ${Y(f(10))}V124M${X(10)} ${Y(f(10))}V124`} className="cav8-l0" /><path d="M8 124H292" className="cav8-ax" /><${Curve} g=${g} f=${f} a=${-10} b=${10} />
        <path d=${'M' + P.map(p => X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('L')} className="cav8-l2" />${P.map((p, i) => html`<circle key=${i} cx=${X(p[0])} cy=${Y(p[1])} r="3.6" fill="var(--pen)" />`)}<text x="150" y="141" textAnchor="middle" className="cav8-mu">20 feet between the poles</text></svg>
      <p className="cav8-eq">${n} ${n === 1 ? 'piece' : 'pieces'}: <b>${L.toFixed(3)} ft</b>, integral: <b>23.504</b></p>
      <${Slide} label="number of straight pieces" val=${n} min=${1} max=${16} step=${1} v=${n} set=${setN} /></div></div>
      <${Cap} en=${n === 1 ? 'One piece is the straight distance, 20 ft. The cable must be longer.' : 'More pieces hug the cable better. The <b>integral</b> is the limit of these sums.'} ar=${n === 1 ? 'حتة واحدة يعني المسافة المستقيمة، 20 قدم. والكابل لازم يكون أطول.' : 'كل ما الحتت تزيد بتلزق في الكابل أكتر. و <b>التكامل</b> هو نهاية المجموع ده.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-gallery': Gallery, 'ca-below': Below, 'ca-strips': Strips, 'ca-dxdy': DxDy, 'ca-ball': Ball, 'ca-disk': Disk, 'ca-washer': Washer, 'ca-axis': Axis, 'ca-shell': Shell, 'ca-cable': Cable });
})();

/* ── part L9 ── */
// Calculus visuals, Lecture 9 (methods of integration): which method to use, why f(ax+b) is divided by a, substitution step by step, completing the square as a real square,
// ILATE and the by-parts arrows, the tabular way, the integral that comes back, the form of partial fractions, cover-up, and substitution with new limits.
// Every curve is drawn from the function itself; the examples and their numbers are the lecture's, the section's or Sheet 3/4's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cav9-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav9-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav9-svg text{ fill:var(--ink); font:500 15px var(--body); direction:ltr; }
.cav9-svg text.cav9-mu{ fill:var(--graphite); font-size:14.5px; } .cav9-svg text.cav9-tk{ fill:var(--cak); font-weight:700; } .cav9-svg text.cav9-tr{ fill:var(--pen); font-weight:700; }
.cav9-svg text.cav9-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav9-svg text.cav9-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav9-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; }
.cav9-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav9-l0{ stroke:var(--graphite); stroke-width:1.8; fill:none; stroke-dasharray:5 5; }
.cav9-ar{ fill:color-mix(in srgb, var(--cak) 26%, transparent); stroke:none; }
.cav9-eq{ margin:4px 0 0; text-align:center; font-size:1rem; line-height:1.5; }
.cav9-eq small{ font-size:.84rem; color:var(--graphite); }
.cav9-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:4px 0 0; font-size:.88rem; line-height:1.3; }
.cav9-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav9-ch{ display:flex; gap:5px; margin:0 0 7px; }
.cav9-ch.cav9-c4{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); }
.cav9-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.1 var(--body); min-height:34px; padding:2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav9-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav9-ch math{ font-size:1em; }
.cav9-tb{ padding:10px 14px 0; }
.cav9-ls{ display:grid; gap:4px; }
.cav9-ls > div{ display:grid; grid-template-columns:58px minmax(0,1fr); gap:4px; align-items:center; min-height:34px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:1px 4px 1px 7px; overflow:hidden; transition:border-color .3s, opacity .3s; }
.cav9-ls > div.cav9-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); }
.cav9-ls > div.cav9-off, .cav9-off{ opacity:0; }
.cav9-ls small{ font:700 .76rem/1.15 var(--body); color:var(--cak); } .cav9-ls > div > span{ text-align:center; font-size:.98rem; }
.cav9-qs{ display:grid; gap:2px; margin:0; padding:0; list-style:none; }
.cav9-qs li{ display:grid; grid-template-columns:18px minmax(0,1fr) 36px; align-items:center; min-height:23px; padding:0 6px; border-radius:6px; font:500 .8rem/1.15 var(--body); color:var(--graphite); margin:0; }
.cav9-qs li b{ text-align:end; } .cav9-qs li.cav9-n b{ color:var(--pen); } .cav9-qs li.cav9-y{ background:color-mix(in srgb, var(--cak) 16%, var(--paper)); color:var(--ink); font-weight:700; } .cav9-qs li.cav9-y b{ color:var(--ok); } .cav9-qs li.cav9-z{ opacity:.45; }
.cav9-ld{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:4px; }
.cav9-ld > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); text-align:center; padding:2px 0; font:800 1rem/1.1 var(--body); color:var(--graphite); }
.cav9-ld small{ display:block; font:500 .74rem/1.2 var(--body); } .cav9-ld > div.cav9-h{ border-color:var(--graphite); color:var(--ink); } .cav9-ld > div.cav9-u{ background:var(--cas); border-color:transparent; color:#fff; }
.cav9-bp{ position:relative; height:104px; margin:6px 0 2px; }
.cav9-bp > div{ position:absolute; width:104px; height:40px; box-sizing:border-box; display:flex; align-items:center; justify-content:center; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); font-size:.96rem; transition:opacity .3s; }
.cav9-bp > svg{ position:absolute; inset:0; width:100%; height:100%; }
.cav9-ln{ margin:0; min-height:36px; text-align:center; font-size:.96rem; line-height:1.5; }
.cav9-tt{ position:relative; display:grid; grid-template-columns:22px minmax(0,1fr) 44px minmax(0,1fr); }
.cav9-tt > span{ height:27px; display:flex; align-items:center; justify-content:center; font-size:.9rem; border-radius:6px; transition:background .3s; }
.cav9-tt > span.cav9-hd{ height:20px; font:700 .76rem/1 var(--body); color:var(--graphite); } .cav9-tt > span.cav9-t{ background:color-mix(in srgb, var(--cak) 22%, var(--paper)); }
.cav9-tt > svg{ position:absolute; top:20px; left:0; width:100%; height:calc(100% - 20px); pointer-events:none; }
.cav9-ff{ display:grid; gap:5px; }
.cav9-ff > div{ display:grid; grid-template-columns:minmax(0,1fr) 16px minmax(0,1.6fr); align-items:center; gap:4px; border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 6px; min-height:56px; text-align:center; }
.cav9-ff small{ display:block; font:500 .76rem/1.2 var(--body); color:var(--graphite); }
.cav9-cf{ width:max-content; max-width:100%; margin:4px auto 6px; text-align:center; font-size:1.05rem; }
.cav9-cf > div:first-child{ border-bottom:2px solid var(--ink); padding-bottom:3px; } .cav9-cf > div:last-child{ display:flex; gap:4px; padding-top:4px; }
.cav9-cf button{ font:600 1rem/1 var(--body); color:var(--ink); background:var(--paper); border:1.5px dashed var(--graphite); border-radius:7px; padding:0 7px; min-height:36px; cursor:pointer; }
.cav9-cf button[aria-pressed="true"]{ background:repeating-linear-gradient(45deg, var(--cak) 0 5px, var(--cas) 5px 10px); border-style:solid; border-color:var(--cak); } .cav9-cf button[aria-pressed="true"] > span{ opacity:.12; }
@media (prefers-reduced-motion: reduce){ .cav9-ls > div, .cav9-bp > div, .cav9-tt > span{ transition:none; } }
`;
  if (!document.getElementById('cav9-css')) { const s = document.createElement('style'); s.id = 'cav9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const fr = v => { const a = Math.abs(v), s = v < 0 ? '−' : ''; for (let q = 1; q <= 60; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change: {a/b} fraction, x^2 power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (/[a-zA-Z]/.test(c)) { i++; a = `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; a = `<msup>${a}<mn>${src[i++]}</mn></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));

  /* a graph window: X, Y turn maths into pixels, the curve is sampled from the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = ''; for (let k = 0; k <= 160; k++) { const x = a + (b - a) * k / 160; d += (k ? 'L' : 'M') + X(x).toFixed(2) + ' ' + Y(f(x)).toFixed(2); } return d; };
    return { X, Y, path, area: (f, a, b) => path(f, a, b) + `L${X(b).toFixed(2)} ${Y(0)}L${X(a).toFixed(2)} ${Y(0)}Z`, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Axes = ({ g, xt = [], yt = [], xl = 'x', yl = 'y' }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g><path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 4}m-4 7l4 -7l4 7`} className="cav9-ax" />
      ${xt.map(([v, s]) => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav9-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav9-mu">${s || num(v)}</text></g>`)}
      ${yt.map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav9-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav9-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav9-it">${xl}</text><text x=${ox + 9} y=${t + 8} className="cav9-it">${yl}</text></g>`; };
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav9-rg"><span>${label}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;
  const Chips = ({ items, on, pick, four }) => html`<div className=${'cav9-ch' + (four ? ' cav9-c4' : '')}>${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  // worked lines that appear one by one: { s: short label, f: formula, en, ar }
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 3600);
    return html`<div className="fig-stage"><div className="cav9-w" dir="ltr"><div className="cav9-ls">${rows.map((r, j) => html`<div key=${j} className=${j > i ? 'cav9-off' : j === i ? 'cav9-on' : ''} aria-hidden=${String(j > i)}><small>${r.s}</small>${T(r.f)}</div>`)}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }
  const Tabbed = ({ tabs, sets, ar }) => { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav9-w cav9-tb" dir="ltr"><${Chips} items=${tabs} on=${k} pick=${setK} /></div><${Lines} key=${k} rows=${sets[k]} ar=${ar} /></figure>`; };

  /* ── section 0: ask the questions in order ── */
  const QS = ['Table, or algebra gets it there?', 'A table function of ax + b?', 'An inside and its derivative?', 'Quadratic below, no real factors?', 'Polynomials, the bottom factors?', 'Two kinds multiplied, or ln alone?'];
  const MT = [['Table', 'الجدول'], ['Table, then divide by a', 'الجدول، وبعدها اقسم على a'], ['Substitution', 'تعويض substitution'], ['Complete the square', 'إكمال المربع'], ['Partial fractions', 'كسور جزئية'], ['By parts', 'تجزئة by parts']];
  const MI = [
    [tex`\frac{x^2+1}{x}`, 0, tex`\tfrac{x^2}{2}+\ln|x|+c`, 'Split it: x + 1/x.', 'قسّم الكسر على حدين.'], [tex`(5x-4)^6`, 1, tex`\tfrac{(5x-4)^7}{35}+c`, 'The inside is linear, a = 5.', 'اللي جوه خطي، والـ a بـ 5.'],
    [tex`\frac{x^3}{x^4+1}`, 2, tex`\tfrac14\ln(x^4+1)+c`, 'x³ is the derivative of the bottom, only 4 is missing.', 'فوق مشتقة المقام، وناقصها 4 بس.'], [tex`\frac{1}{x^2+4x+5}`, 3, tex`\tan^{-1}(x+2)+c`, '16 − 20 is negative, so there are no real factors.', 'الـ <bdi dir="ltr">16 − 20</bdi> سالب، يعني مابيتحللش.'],
    [tex`\frac{5x-3}{x^2-2x-3}`, 4, tex`2\ln|x+1|+3\ln|x-3|+c`, 'The bottom is (x + 1)(x − 3).', 'المقام بيتحلل لقوسين.'], [tex`x\ln x`, 5, tex`\tfrac{x^2}{2}\ln x-\tfrac{x^2}{4}+c`, 'Algebraic times logarithm.', 'جبري مضروب في لوغاريتم.'],
    [tex`xe^{x^2}`, 2, tex`\tfrac12e^{x^2}+c`, 'The power x² has derivative 2x, and x is there.', 'مشتقة الأس فيها x، و x موجودة بره.'], [tex`xe^x`, 5, tex`xe^x-e^x+c`, 'The power is only x, so the x outside is nobody’s derivative.', 'الأس x بس، فالـ x اللي بره مش مشتقة حاجة.']];
  function Method({ ar }) {
    const [k, setK] = useState(6), [, y, ans, en, a] = MI[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="cav9-w" dir="ltr">
      <${Chips} items=${MI.map(r => r[0])} on=${k} pick=${setK} four=${true} />
      <ol className="cav9-qs">${QS.map((q, j) => html`<li key=${j} className=${j < y ? 'cav9-n' : j === y ? 'cav9-y' : 'cav9-z'}><span>${j + 1}</span><span>${q}</span><b>${j < y ? 'no' : j === y ? 'YES' : ''}</b></li>`)}</ol>
      <p className="cav9-eq">${T(tex`\int`)} = ${T(ans)}</p></div></div>
      <${Cap} en=${`<b>${MT[y][0]}.</b> ${en}`} ar=${`<b>${MT[y][1]}.</b> ${a}`} showAr=${ar} /></figure>`;
  }

  /* ── section 1: f(ax) is the same shape, a times narrower ── */
  function Squeeze({ ar }) {
    const [a, setA] = useState(2), g = win([0, 3.4], [-.25, 1.25], [14, 12, 262, 128]);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav9-w" dir="ltr">
      <svg className="cav9-svg" viewBox="0 0 300 148" role="img" aria-label=${`One arch of sin x and one arch of sin ${a}x; the area of the second is 2 over ${a}`}>
        <path d=${g.area(x => Math.sin(a * x), 0, Math.PI / a)} className="cav9-ar" /><${Axes} g=${g} xt=${[[Math.PI, 'π']].concat(a > 1 ? [[Math.PI / a, 'π/' + a]] : [])} />
        <path d=${g.path(Math.sin, 0, Math.PI)} className="cav9-l0" /><path d=${g.path(x => Math.sin(a * x), 0, Math.PI / a)} className="cav9-cv" /></svg>
      <p className="cav9-eq"><small>area under one arch</small> ${M(a === 1 ? '= 2' : `= {1/${a}} · 2 = ${fr(2 / a)}`)}</p>
      <${Slide} label=${a === 1 ? 'y = sin x' : `y = sin ${a}x`} val=${'a = ' + a} min=${1} max=${4} step=${1} v=${a} set=${setA} /></div></div>
      <${Cap} en=${a === 1 ? 'One arch of sin x has area 2. Now make a bigger.' : `Same height, <b>${a} times narrower</b>, so the area is <b>divided by ${a}</b>. That is the 1/a in the rule.`} ar=${a === 1 ? 'المساحة تحت قوس واحد 2. كبّر a وشوف.' : `نفس الارتفاع بس <b>أضيق ${a} مرات</b>، فالمساحة <b>اتقسمت على ${a}</b>.`} showAr=${ar} /></figure>`;
  }

  /* ── section 2: substitution in five steps ── */
  const st = (u, du, sw, it, bk, en, a) => [
    { s: 'choose u', f: u, en: 'u is the <b>inner</b> function. ' + en[0], ar: 'الـ u هي الدالة <b>اللي جوه</b>. ' + a[0] }, { s: 'find du', f: du, en: 'Differentiate u and write dx. ' + en[1], ar: 'اشتق u واكتب dx. ' + a[1] },
    { s: 'swap all', f: sw, en: 'Everything is in u now. <b>No x may stay.</b>', ar: 'كله بقى بـ u. <b>ماينفعش يفضل x.</b>' }, { s: 'integrate', f: it, en: en[2], ar: a[2] }, { s: 'back to x', f: bk, en: 'Put the inside back and keep + c.', ar: 'رجّع اللي جوه مكان u، وماتنساش الثابت.' }];
  const US = [
    st(tex`u=\sqrt x`, tex`du=\frac{1}{2\sqrt x}\,dx`, tex`\int\cos u\,du`, tex`\sin u+c`, tex`\sin\sqrt x+c`, ['It sits inside cos.', 'It is exactly there.', 'The integral of cos is sin.'], ['وهي جوه الـ cos.', 'وهي موجودة بالنص.', 'تكامل الـ cos هو sin.']),
    st(tex`u=x^4+1`, tex`x^3\,dx=\tfrac14\,du`, tex`\frac14\int\frac{du}{u}`, tex`\tfrac14\ln u+c`, tex`\tfrac14\ln(x^4+1)+c`, ['Here it is the bottom.', 'du = 4x³ dx, so divide by 4.', '1 over u gives ln.'], ['وهنا هي المقام.', 'المشتقة فيها 4 زيادة، فاقسم على 4.', 'واحد على u بيدّي ln.']),
    st(tex`u=\ln x`, tex`du=\frac1x\,dx`, tex`\int\frac{du}{u}`, tex`\ln|u|+c`, tex`\ln|\ln x|+c`, ['Its derivative 1/x is there.', 'Nothing is missing.', '1 over u gives ln.'], ['ومشتقتها موجودة جنبها.', 'مفيش حاجة ناقصة.', 'واحد على u بيدّي ln.']),
    st(tex`u=x^2+9`, tex`x\,dx=\tfrac12\,du`, tex`\frac12\int u^{-4}\,du`, tex`-\frac{1}{6u^3}+c`, tex`-\frac{1}{6(x^2+9)^3}+c`, ['It is the bracket.', 'du = 2x dx, so divide by 2.', 'Power −4: add 1, <b>not</b> ln.'], ['وهي القوس.', 'المشتقة فيها 2 زيادة، فاقسم على 2.', 'الأس <bdi dir="ltr">−4</bdi>: زوّد واحد، <b>مش</b> ln.'])];
  const Usub = ({ ar }) => html`<${Tabbed} tabs=${[tex`\frac{\cos\sqrt x}{2\sqrt x}`, tex`\frac{x^3}{x^4+1}`, tex`\frac{1}{x\ln x}`, tex`\frac{x}{(x^2+9)^4}`]} sets=${US} ar=${ar} />`;

  /* ── section 4: completing the square with a real square ── */
  const SQ = [[5, 3], [1, 5], [2, 5]];
  function SquareIn({ p, q, ar }) {
    const k = q - p * p, w = 14 + p * 6, S = 84, x0 = 22, y0 = 8;
    const steps = [{ en: `A square x by x, and a strip ${2 * p} wide.`, ar: `مربع ضلعه x، وشريط عرضه ${2 * p}.` }, { en: `Cut the strip into two <b>halves</b>, ${p} and ${p}, and move one below.`, ar: `اقسم الشريط <b>نصين</b>، ${p} و ${p}، ونزّل واحد تحت.` },
      { en: `It is almost a big square. The corner <b>${p}² = ${p * p}</b> is missing.`, ar: `قرب يبقى مربع كبير، وناقصه الركن ومساحته <b>${p * p}</b>.` },
      { en: k > 0 ? `We added ${p * p}, so subtract it. ${k} is positive: <b>tan⁻¹</b> with w = ${Math.sqrt(k)}.` : `We added ${p * p}, so subtract it. ${num(k)} is negative: there are <b>real roots</b>, so no tan⁻¹.`, ar: k > 0 ? `زودنا ${p * p} فلازم نطرحها. الباقي ${k} موجب، يبقى <b>tan⁻¹</b>.` : `زودنا ${p * p} فلازم نطرحها. الباقي سالب، يبقى فيه <b>جذور حقيقية</b> ومفيش tan⁻¹.` }];
    const [i, ctl] = useSteps(4, 3400), B = 'color-mix(in srgb, var(--cak) 30%, var(--paper))', G = 'color-mix(in srgb, var(--cak) 12%, var(--paper))', L = { stroke: 'var(--ink)', strokeWidth: 1.5 };
    return html`<div className="fig-stage"><div className="cav9-w" dir="ltr"><svg className="cav9-svg" viewBox="0 0 300 144" role="img" aria-label=${`x squared plus ${2 * p}x drawn as a square with two strips`}>
        <rect x=${x0} y=${y0} width=${S} height=${S} fill=${G} ...${L} /><text x=${x0 + S / 2} y=${y0 + S / 2 + 5} textAnchor="middle">x²</text><text x=${x0 - 9} y=${y0 + S / 2 + 5} textAnchor="middle" className="cav9-it">x</text>
        ${i === 0 ? html`<g><rect x=${x0 + S} y=${y0} width=${2 * w} height=${S} fill=${B} ...${L} /><text x=${x0 + S + w} y=${y0 + S / 2 + 5} textAnchor="middle">${2 * p}x</text></g>`
          : html`<g><rect x=${x0 + S} y=${y0} width=${w} height=${S} fill=${B} ...${L} /><rect x=${x0} y=${y0 + S} width=${S} height=${w} fill=${B} ...${L} /><text x=${x0 + S + w / 2} y=${y0 + S / 2 + 5} textAnchor="middle">${p}x</text><text x=${x0 + S / 2} y=${y0 + S + w / 2 + 5} textAnchor="middle">${p}x</text></g>`}
        ${i >= 2 && html`<g><rect x=${x0 + S} y=${y0 + S} width=${w} height=${w} fill="none" stroke="var(--pen)" strokeWidth="2.2" strokeDasharray="4 3" /><text x=${x0 + S + w + 8} y=${y0 + S + w / 2 + 6} className="cav9-tr">corner ${p}² = ${p * p}</text></g>`}
        ${i >= 1 && html`<text x=${x0 + S + w + 8} y=${y0 + 20}>side x + ${p}</text>`}</svg>
      <p className="cav9-eq">${M(`x^2 + ${2 * p}x + ${q}`)} <span className=${i < 2 ? 'cav9-off' : ''}>${M(`= (x + ${p})^2 + ${q} − ${p * p}`)}</span><br/><b className=${i < 3 ? 'cav9-off' : ''}>${M(`= (x + ${p})^2 ${k < 0 ? '−' : '+'} ${Math.abs(k)}`)}</b></p></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Square({ ar }) { const [k, setK] = useState(1); return html`<figure className="fig"><div className="cav9-w cav9-tb" dir="ltr"><${Chips} items=${SQ.map(([p, q]) => mm(`x^2 + ${2 * p}x + ${q}`))} on=${k} pick=${setK} /></div><${SquareIn} key=${k} p=${SQ[k][0]} q=${SQ[k][1]} ar=${ar} /></figure>`; }

  /* ── section 5: ILATE chooses u, then the section's drawing of the two arrows ── */
  const LAD = [['I', 'tan⁻¹'], ['L', 'ln'], ['A', 'xⁿ, 1'], ['T', 'sin, cos'], ['E', 'eˣ']];
  const IL = [
    { t: tex`x\ln x`, k: [1, 2], b: [tex`u=\ln x`, tex`dv=x\,dx`, tex`du=\frac1x\,dx`, tex`v=\frac{x^2}{2}`], l: [tex`\tfrac{x^2}{2}\ln x`, tex`\tfrac{x^2}{2}\ln x-\int\tfrac x2\,dx`, tex`\tfrac{x^2}{2}\ln x-\tfrac{x^2}{4}+c`], n: ['L comes before A, so ln x is u.', 'الـ L قبل الـ A، يبقى ln x هي u.'] },
    { t: tex`xe^x`, k: [2, 4], b: [tex`u=x`, tex`dv=e^x\,dx`, tex`du=dx`, tex`v=e^x`], l: [tex`xe^x`, tex`xe^x-\int e^x\,dx`, tex`xe^x-e^x+c`], n: ['A comes before E, so x is u.', 'الـ A قبل الـ E، يبقى x هي u.'] },
    { t: tex`\ln x`, k: [1, 2], b: [tex`u=\ln x`, tex`dv=1\,dx`, tex`du=\frac1x\,dx`, tex`v=x`], l: [tex`x\ln x`, tex`x\ln x-\int1\,dx`, tex`x\ln x-x+c`], n: ['ln x is alone: the second part is 1.', 'الـ ln لوحدها، فالجزء التاني هو 1.'] },
    { t: tex`2x\tan^{-1}x`, k: [0, 2], b: [tex`u=\tan^{-1}x`, tex`dv=2x\,dx`, tex`du=\frac{dx}{1+x^2}`, tex`v=x^2`], l: [tex`x^2\tan^{-1}x`, tex`x^2\tan^{-1}x-\int\tfrac{x^2}{1+x^2}\,dx`, tex`x^2\tan^{-1}x-x+\tan^{-1}x+c`], n: ['I comes first, so the inverse function is u.', 'الـ I أول واحد، يبقى الدالة العكسية هي u.'] }];
  function IlateIn({ d, ar }) {
    const steps = [{ en: '<b>Which kinds?</b> ' + d.n[0], ar: '<b>أنهي نوعين؟</b> ' + d.n[1] }, { en: 'u on the left. <b>All the rest</b>, with dx, is dv.', ar: 'الـ u على الشمال، و <b>كل الباقي</b> ومعاه dx هو dv.' }, { en: '<b>Differentiate</b> u, <b>integrate</b> dv.', ar: '<b>اشتق</b> u، و <b>كامل</b> dv.' },
      { en: 'Slanted arrow, u times v: the first term.', ar: 'السهم المايل، u في v: ده أول حد.' }, { en: 'Arrow back, with <b>−∫</b>: v times du, still to solve.', ar: 'السهم الراجع وعليه <b>سالب وتكامل</b>: v في du، ولسه هيتحل.' }, { en: 'Solve the easy integral that is left.', ar: 'حل التكامل السهل اللي فاضل.' }];
    const [i, ctl] = useSteps(6, 3400), P = [[0, 0], [164, 0], [0, 62], [164, 62]];
    return html`<div className="fig-stage"><div className="cav9-w" dir="ltr"><div className="cav9-ld">${LAD.map(([c, s], j) => html`<div key=${c} className=${j === d.k[0] ? 'cav9-u' : j === d.k[1] ? 'cav9-h' : ''}>${c}<small>${s}</small></div>`)}</div>
      <div className="cav9-bp" style=${{ width: '268px', margin: '6px auto 2px' }}><svg viewBox="0 0 268 104" className="cav9-svg" style=${{ position: 'absolute' }} aria-hidden="true">
          ${i >= 3 && html`<path d="M106 34L160 68m-10 -1l10 1l-4 -9" fill="none" stroke="var(--cak)" strokeWidth="3" />`}
          ${i >= 4 && html`<g><path d="M161 88H109m8 -6l-8 6l8 6" fill="none" stroke="var(--pen)" strokeWidth="3" /><text x="124" y="78" textAnchor="middle" className="cav9-tr cav9-hl">−∫</text></g>`}</svg>
        ${P.map(([x, y], j) => html`<div key=${j} className=${i < (j < 2 ? 1 : 2) ? 'cav9-off' : ''} style=${{ left: x + 'px', top: y + 'px' }}>${T(d.b[j])}</div>`)}</div>
      <p className="cav9-ln">${i >= 3 ? T(d.l[i - 3]) : ''}</p></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Ilate({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav9-w cav9-tb" dir="ltr"><${Chips} items=${IL.map(d => d.t)} on=${k} pick=${setK} /></div><${IlateIn} key=${k} d=${IL[k]} ar=${ar} /></figure>`; }

  /* ── section 6: the tabular way ── */
  const TA = [
    { t: tex`x^2e^{2x}`, r: [[tex`x^2`, tex`e^{2x}`], [tex`2x`, tex`\tfrac12e^{2x}`], [tex`2`, tex`\tfrac14e^{2x}`], [tex`0`, tex`\tfrac18e^{2x}`]], p: [tex`+x^2\cdot\tfrac12e^{2x}`, tex`-2x\cdot\tfrac14e^{2x}`, tex`+2\cdot\tfrac18e^{2x}`], a: tex`\tfrac12x^2e^{2x}-\tfrac12xe^{2x}+\tfrac14e^{2x}+c` },
    { t: tex`x^3\cos2x`, r: [[tex`x^3`, tex`\cos2x`], [tex`3x^2`, tex`\tfrac12\sin2x`], [tex`6x`, tex`-\tfrac14\cos2x`], [tex`6`, tex`-\tfrac18\sin2x`], [tex`0`, tex`\tfrac1{16}\cos2x`]], p: [tex`+x^3\cdot\tfrac12\sin2x`, tex`-3x^2\cdot(-\tfrac14\cos2x)`, tex`+6x\cdot(-\tfrac18\sin2x)`, tex`-6\cdot\tfrac1{16}\cos2x`], a: tex`\tfrac12x^3\sin2x+\tfrac34x^2\cos2x-\tfrac34x\sin2x-\tfrac38\cos2x+c` },
    { t: tex`x^2e^x`, r: [[tex`x^2`, tex`e^x`], [tex`2x`, tex`e^x`], [tex`2`, tex`e^x`], [tex`0`, tex`e^x`]], p: [tex`+x^2\cdot e^x`, tex`-2x\cdot e^x`, tex`+2\cdot e^x`], a: tex`(x^2-2x+2)e^x+c` }];
  function TabIn({ d, ar }) {
    const n = d.p.length, steps = [{ en: 'Left: differentiate down to <b>0</b>. Right: integrate.', ar: 'الشمال: اشتق لحد <b>الصفر</b>. واليمين: كامل.' }]
      .concat(d.p.map((_, j) => ({ en: `Arrow ${j + 1}, sign <b>${j % 2 ? 'minus' : 'plus'}</b>: this line times the <b>next</b> line on the right.`, ar: `السهم رقم ${j + 1} وإشارته <b>${j % 2 ? 'سالب' : 'موجب'}</b>: السطر ده في السطر <b>اللي بعده</b> على اليمين.` })), [{ en: 'Add the products and write + c.', ar: 'اجمع كل اللي طلع واكتب الثابت.' }]);
    const [i, ctl] = useSteps(steps.length, 3200), m = d.r.length, on = i >= 1 && i <= n ? i - 1 : -1;
    return html`<div className="fig-stage"><div className="cav9-w" dir="ltr"><div className="cav9-tt"><span className="cav9-hd"></span><span className="cav9-hd">differentiate</span><span className="cav9-hd"></span><span className="cav9-hd">integrate</span>
        ${d.r.map((r, j) => [html`<span key=${'s' + j}><b>${j < n ? (j % 2 ? '−' : '+') : ''}</b></span>`, html`<span key=${'d' + j} className=${on === j ? 'cav9-t' : ''}>${T(r[0])}</span>`, html`<span key=${'g' + j}></span>`, html`<span key=${'i' + j} className=${on === j - 1 && on >= 0 ? 'cav9-t' : ''}>${T(r[1])}</span>`])}
        <svg viewBox=${`0 0 100 ${m * 27}`} preserveAspectRatio="none" aria-hidden="true">${d.p.map((_, j) => i > j && html`<path key=${j} d=${`M46 ${j * 27 + 15}L62 ${j * 27 + 39}`} fill="none" stroke=${on === j ? 'var(--pen)' : 'var(--graphite)'} strokeWidth=${on === j ? 3 : 1.6} vectorEffect="non-scaling-stroke" />`)}</svg></div>
      <p className="cav9-ln" style=${{ minHeight: m > 4 ? '52px' : '36px', marginTop: '4px' }}>${i > n ? T(d.a) : on >= 0 ? T(d.p[on]) : ''}</p></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Tabular({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav9-w cav9-tb" dir="ltr"><${Chips} items=${TA.map(d => d.t)} on=${k} pick=${setK} /></div><${TabIn} key=${k} d=${TA[k]} ar=${ar} /></figure>`; }

  /* ── section 7: by parts twice, the integral comes back ── */
  const LP = [[
    { s: 'call it I', f: tex`I=\int e^x\cos x\,dx`, en: 'No derivative here ever becomes 0. Give the integral a <b>name</b>.', ar: 'مفيش مشتقة هنا هتبقى صفر. إدّي التكامل <b>اسم</b>.' },
    { s: '1st: u = cos x', f: tex`e^x\cos x+\int e^x\sin x\,dx`, en: 'du = −sin x dx, and minus times minus is plus.', ar: 'مشتقة cos فيها سالب، وسالب في سالب بموجب.' },
    { s: '2nd: u = sin x', f: tex`e^x\cos x+e^x\sin x-I`, en: '<b>I is back</b>, with a minus.', ar: '<b>الـ I رجعت</b> وقدامها سالب.' },
    { s: 'move I', f: tex`2I=e^x\cos x+e^x\sin x`, en: 'Solve it like an equation.', ar: 'حلها زي أي معادلة.' },
    { s: 'divide by 2', f: tex`I=\tfrac12e^x(\cos x+\sin x)+c`, en: 'Write + c at the end.', ar: 'واكتب الثابت في الآخر.' }], [
    { s: 'call it I', f: tex`I=\int e^x\sin x\,dx`, en: 'Same plan: keep <b>trig</b> as u both times.', ar: 'نفس الخطة: الـ <b>trig</b> هي u في المرتين.' },
    { s: '1st: u = sin x', f: tex`e^x\sin x-\int e^x\cos x\,dx`, en: 'du = cos x dx, so the minus of the formula stays.', ar: 'مشتقة sin موجبة، فسالب القانون بيفضل.' },
    { s: '2nd: u = cos x', f: tex`e^x\sin x-e^x\cos x-I`, en: '<b>I is back</b>, with a minus again.', ar: '<b>الـ I رجعت</b> وقدامها سالب برضه.' },
    { s: 'move I', f: tex`2I=e^x\sin x-e^x\cos x`, en: 'Solve it like an equation.', ar: 'حلها زي أي معادلة.' },
    { s: 'divide by 2', f: tex`I=\tfrac12e^x(\sin x-\cos x)+c`, en: 'Only the sign of cos changed.', ar: 'الفرق بس في إشارة cos.' }], [
    { s: 'call it I', f: tex`I=\int e^x\cos x\,dx`, en: 'Now let us do it <b>wrong</b>.', ar: 'دلوقتي هنحلها <b>غلط</b> عن قصد.' },
    { s: '1st: u = cos x', f: tex`e^x\cos x+\int e^x\sin x\,dx`, en: 'The first step is fine.', ar: 'أول خطوة سليمة.' },
    { s: '2nd: u = eˣ', f: tex`e^x\cos x-e^x\cos x+I`, en: 'We <b>changed the kind</b> of u, and v = −cos x.', ar: 'هنا <b>غيّرنا نوع</b> الـ u، فالخطوة التانية لغت الأولى.' },
    { s: 'what is left', f: tex`I=I`, en: 'True, and useless. Keep the same kind both times.', ar: 'كلام صح ومالوش فايدة. خليك على نفس النوع في المرتين.' }]];
  const Loop = ({ ar }) => html`<${Tabbed} tabs=${[tex`e^x\cos x`, tex`e^x\sin x`, 'the wrong turn']} sets=${LP} ar=${ar} />`;

  /* ── section 11: what to write for each factor ── */
  const L1 = 'linear', L2 = 'linear, repeated', Q1 = 'quadratic, no real roots', Q2 = 'the same, repeated';
  const FO = [
    { t: tex`(x+1)(x-3)`, n: 2, f: [[tex`x+1`, L1, tex`\frac{A}{x+1}`], [tex`x-3`, L1, tex`\frac{B}{x-3}`]], en: 'One number over each linear factor.', ar: 'رقم واحد فوق كل عامل خطي.' },
    { t: tex`(x+2)^2`, n: 2, f: [[tex`(x+2)^2`, L2, tex`\frac{A}{x+2}+\frac{B}{(x+2)^2}`]], en: 'A repeated factor: <b>one fraction for every power</b>, 1 and 2.', ar: 'عامل مكرر: <b>كسر لكل أس</b>، الأول والتاني.' },
    { t: tex`x(x^2+1)^2`, n: 5, f: [[tex`x`, L1, tex`\frac Ax`], [tex`(x^2+1)^2`, Q2, tex`\frac{Bx+C}{x^2+1}+\frac{Dx+E}{(x^2+1)^2}`]], en: 'Over a quadratic write <b>Bx + C</b>, not only a number.', ar: 'فوق التربيعي اكتب <b><bdi dir="ltr">Bx + C</bdi></b>، مش رقم بس.' },
    { t: tex`x^2(x^2+4)`, n: 4, f: [[tex`x^2`, L2, tex`\frac Ax+\frac{B}{x^2}`], [tex`x^2+4`, Q1, tex`\frac{Cx+D}{x^2+4}`]], en: 'x² is the <b>linear</b> factor x, repeated. x² + 4 has no real roots.', ar: 'الـ x² دي عامل <b>خطي</b> مكرر. والتاني مالوش جذور حقيقية.' }];
  function Forms({ ar }) {
    const [k, setK] = useState(0), d = FO[k];
    return html`<figure className="fig"><div className="fig-stage"><div className="cav9-w" dir="ltr"><div className="cav9-ch cav9-c4" style=${{ gridTemplateColumns: '1fr 1fr' }}>${FO.map((o, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${T(o.t)}</button>`)}</div>
      <div className="cav9-ff" style=${{ minHeight: '117px', alignContent: 'center' }}>${d.f.map(([a, s, r], j) => html`<div key=${k + '-' + j}><span>${T(a)}<small>${s}</small></span><b>→</b>${T(r)}</div>`)}</div>
      <p className="cav9-eq"><small>degree of the bottom = ${d.n} = number of letters</small></p></div></div><${Cap} en=${d.en} ar=${d.ar} showAr=${ar} /></figure>`;
  }

  /* ── section 11: the cover-up method ── */
  const sg = r => r < 0 ? `x + ${-r}` : `x − ${r}`, pn = v => v < 0 ? `(${num(v)})` : num(v);
  const CO = [
    { t: tex`\frac{5x-3}{(x+1)(x-3)}`, top: '5x − 3', f: x => 5 * x - 3, w: r => `5·${pn(r)} − 3`, r: [-1, 3] },
    { t: tex`\frac{x^2+1}{(x-1)(x-2)(x-3)}`, top: 'x^2 + 1', f: x => x * x + 1, w: r => `${r}^2 + 1`, r: [1, 2, 3] },
    { t: tex`\frac{x+1}{x(x-2)(x+3)}`, top: 'x + 1', f: x => x + 1, w: r => `${num(r)} + 1`, r: [0, 2, -3] }];
  function Cover({ ar }) {
    const [k, setK] = useState(1), [j, setJ] = useState(0), d = CO[k], r = d.r[j], rest = d.r.filter((_, i) => i !== j).map(s => r - s), bot = rest.reduce((a, b) => a * b, 1), v = d.f(r) / bot, name = s => s === 0 ? 'x' : sg(s);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav9-w" dir="ltr"><${Chips} items=${CO.map(o => o.t)} on=${k} pick=${i => { setK(i); setJ(0); }} />
      <div className="cav9-cf"><div>${M(d.top)}</div><div>${d.r.map((s, i) => html`<button key=${i} aria-pressed=${String(i === j)} aria-label=${'Cover ' + name(s)} onClick=${() => setJ(i)}>${M(s === 0 ? 'x' : `(${sg(s)})`)}</button>`)}</div></div>
      <p className="cav9-eq"><small>put x = ${num(r)} in the rest</small><br/><span style=${{ fontSize: '1.1em' }}>${M(`${'ABC'[j]} = {${d.w(r)}/${rest.length > 1 ? rest.map(pn).join(' · ') : num(rest[0])}} = {${num(d.f(r))}/${num(bot)}}${fr(v) === `{${num(d.f(r))}/${num(bot)}}` ? '' : ' = ' + fr(v)}`)}</span></p></div></div>
      <${Cap} en=${`Tap a factor to cover it: <b>${name(r)}</b> is 0 at x = ${num(r)}. The value goes over the covered factor.`} ar=${`دوس على أي عامل تغطيه. اللي متغطي دلوقتي بيبقى صفر عند <bdi dir="ltr">x = ${num(r)}</bdi>، والناتج هو الرقم اللي فوقه.`} showAr=${ar} /></figure>`;
  }

  /* ── section 12: new variable, new limits, same area (Sheet 3 l) ── */
  function Limits({ ar }) {
    const [b, setB] = useState(2), f = x => x * Math.exp(1 - x * x), h = u => Math.exp(u) / 2, lo = 1 - b * b, A = (Math.E - Math.exp(lo)) / 2;
    const g = win([0, 2.2], [0, 1.4], [20, 8, 252, 62]), q = win([-3.3, 1.35], [0, 1.9], [20, 98, 252, 62]), a3 = A.toFixed(3);
    return html`<figure className="fig"><div className="fig-stage"><div className="cav9-w" dir="ltr">
      <svg className="cav9-svg" viewBox="0 0 300 180" role="img" aria-label=${`The area under x e to the 1 minus x squared from 0 to ${b} equals the area under half e to the u from ${r5(lo)} to 1`}>
        <path d=${g.area(f, 0, b)} className="cav9-ar" /><${Axes} g=${g} xt=${[[1], [2]]} yl="" /><path d=${g.path(f)} className="cav9-cv" /><path d=${`M${g.X(b)} ${g.Y(f(b))}V${g.Y(0)}`} stroke="var(--pen)" strokeWidth="3" /><text x="190" y="26">x · e^(1 − x²)</text>
        <path d=${q.area(h, lo, 1)} className="cav9-ar" /><${Axes} g=${q} xt=${[[-3], [-2], [-1], [1]]} xl="u" yl="" /><path d=${q.path(h)} className="cav9-cv" /><path d=${`M${q.X(lo)} ${q.Y(h(lo))}V${q.Y(0)}`} stroke="var(--pen)" strokeWidth="3" /><text x="60" y="118">½ · e^u</text></svg>
      <p className="cav9-eq"><small>x from 0 to <b>${num(b)}</b>, u = 1 − x² from 1 to <b>${num(lo)}</b></small><br/><b>both areas = ${a3}</b></p>
      <${Slide} label="upper limit of x" val=${num(b)} min=${.5} max=${2} step=${.25} v=${b} set=${setB} /></div></div>
      <${Cap} en="New variable, <b>new limits</b>. The area stays the same, so you never go back to x." ar="متغير جديد يعني <b>حدود جديدة</b>. المساحة هي هي، فمش محتاج ترجع لـ x." showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-method': Method, 'ca-squeeze': Squeeze, 'ca-usub': Usub, 'ca-square': Square, 'ca-ilate': Ilate, 'ca-tabular': Tabular, 'ca-loop': Loop, 'ca-forms': Forms, 'ca-cover': Cover, 'ca-newlimits': Limits });
})();

/* ── part L10 ── */
// Calculus visuals, Lecture 10 (differential equations): does a function satisfy y'' + y = 0, order and degree as a bar chart, the linearity check term by term,
// the six questions, the two rooms of separation, the family y = -1/(x² + C), the substitution, the initial-value problem, factoring first, the constant of ln|y|.
// Every curve is drawn from the function itself; the equations are the lecture's or the notes', and what is ours says so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.cav10-w{ --cak:var(--fig-k, var(--k-calc)); --cas:var(--fig-s, var(--s-calc)); max-width:440px; margin:0 auto; color:var(--ink); }
.cav10-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.cav10-svg text{ fill:var(--ink); font:500 15px var(--body); direction:ltr; unicode-bidi:isolate; }
.cav10-svg text.cav10-mu{ fill:var(--graphite); font-size:14.5px; } .cav10-svg text.cav10-tk{ fill:var(--cak); font-weight:700; } .cav10-svg text.cav10-tr{ fill:var(--pen); font-weight:700; }
.cav10-svg text.cav10-it{ font-style:italic; font-family:"STIX Two Math", Georgia, serif; font-size:17px; }
.cav10-svg text.cav10-hl{ paint-order:stroke; stroke:var(--paper); stroke-width:4px; stroke-linejoin:round; }
.cav10-ax{ stroke:var(--graphite); stroke-width:1.4; fill:none; }
.cav10-cv{ stroke:var(--cak); stroke-width:3; fill:none; stroke-linejoin:round; } .cav10-l2{ stroke:var(--pen); stroke-width:2.6; fill:none; } .cav10-l3{ stroke:var(--ok); stroke-width:3; fill:none; } .cav10-l4{ stroke:var(--graphite); stroke-width:1.4; fill:none; opacity:.55; }
.cav10-ds{ stroke-dasharray:6 5; }
.cav10-eq{ margin:5px 0 0; text-align:center; font-size:1rem; line-height:1.5; } .cav10-eq small{ font-size:.84rem; color:var(--graphite); }
.cav10-rg{ display:grid; grid-template-columns:1fr auto; gap:0 10px; align-items:center; margin:4px 0 0; font-size:.88rem; line-height:1.3; }
.cav10-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:28px; accent-color:var(--cas); }
.cav10-ch{ display:flex; gap:6px; margin:0 0 7px; }
.cav10-ch button{ flex:1 1 0; min-width:0; font:600 .82rem/1.15 var(--body); min-height:36px; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.cav10-ch button[aria-pressed="true"]{ background:var(--cas); border-color:transparent; color:#fff; }
.cav10-tb{ padding:12px 14px 2px; }
.cav10-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin-top:5px; }
.cav10-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 2px; text-align:center; font-size:.8rem; line-height:1.3; }
.cav10-c3 b{ display:block; font-size:1rem; }
.cav10-dv{ display:grid; gap:5px; }
.cav10-dv > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 6px 5px; overflow:hidden; min-height:52px; }
.cav10-dv > div.cav10-on{ border-color:var(--cak); box-shadow:0 0 0 1px var(--cak); } .cav10-dv > div.cav10-off{ opacity:0; }
.cav10-dv small{ display:block; font:700 .78rem/1.3 var(--body); color:var(--cak); } .cav10-dv > div > span{ display:block; text-align:center; } .cav10-dv math.tml-display{ margin:0; overflow:hidden; }
.cav10-tm{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:6px; }
.cav10-tm > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 2px; text-align:center; min-height:86px; display:grid; align-content:center; gap:2px; font-size:.77rem; line-height:1.25; }
.cav10-tm > div.cav10-ok{ border-color:var(--ok); } .cav10-tm > div.cav10-no{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 9%, var(--paper)); }
.cav10-tm b{ font-size:.95rem; } .cav10-tm .cav10-ok b{ color:var(--ok); } .cav10-tm .cav10-no b{ color:var(--pen); } .cav10-tm math{ font-size:1.25em; }
.cav10-qs{ display:grid; gap:4px; }
.cav10-qs > div{ display:grid; grid-template-columns:1fr auto; gap:8px; align-items:center; border-left:3px solid var(--line); padding:2px 0 2px 8px; font-size:.84rem; line-height:1.3; min-height:22px; }
.cav10-qs > div.cav10-on{ border-color:var(--cak); font-weight:600; } .cav10-qs b{ color:var(--cak); } .cav10-qs .cav10-off{ opacity:0; }
.cav10-rm{ display:grid; grid-template-columns:minmax(0,1fr) auto minmax(0,1.15fr); gap:6px; align-items:center; margin-top:6px; }
.cav10-rm > div{ border:2px solid var(--cak); border-radius:10px; background:var(--paper); min-height:88px; padding:6px 3px; text-align:center; display:grid; align-content:center; gap:5px; overflow:hidden; }
.cav10-rm > div.cav10-y{ border-color:var(--pen); } .cav10-rm small{ font:700 .77rem/1.2 var(--body); color:var(--cak); } .cav10-rm .cav10-y small{ color:var(--pen); } .cav10-rm math{ font-size:1.1em; }
.cav10-ln{ margin:0; text-align:center; font-size:.95rem; line-height:1.4; min-height:30px; }
`;
  if (!document.getElementById('cav10-css')) { const s = document.createElement('style'); s.id = 'cav10-css'; s.textContent = CSS; document.head.appendChild(s); }
  const T = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  /* numbers: a real minus sign, no float noise; fractions when a decimal would not end */
  const r5 = v => Math.round(v * 1e5) / 1e5 || 0;
  const num = v => String(r5(v)).replace('-', '−');
  const d2 = v => num(Math.round(v * 100) / 100);
  const fr = v => { const a = Math.abs(v), s = v < 0 ? '−' : ''; for (let q = 1; q <= 200; q++) { const p = Math.round(a * q); if (Math.abs(a * q - p) < 1e-9) return q === 1 ? s + p : `${s}{${p}/${q}}`; } return num(v); };
  /* tiny maths writer for equations whose numbers change: {a/b} fraction, ^{..} or ^2 power, letters italic; the text is ours, never the user's */
  const mm = src => { let i = 0; const seq = end => { let o = ''; while (i < src.length && src[i] !== end) { const c = src[i]; let a;
        if (c === ' ') { i++; continue; }
        if (c === '{') { i++; const n = seq('/'); i++; const d = seq('}'); i++; a = `<mfrac><mrow>${n}</mrow><mrow>${d}</mrow></mfrac>`; }
        else if (/[\d.]/.test(c)) { let s = ''; while (i < src.length && /[\d.]/.test(src[i])) s += src[i++]; a = `<mn>${s}</mn>`; }
        else if (src.startsWith('ln', i)) { i += 2; a = '<mi>ln</mi>'; }
        else if (/[a-zA-Z]/.test(c)) { i++; a = /[′″‴]/.test(src[i] || '') ? `<mi>${c}</mi><mo>${src[i++]}</mo>` : `<mi>${c}</mi>`; }
        else { i++; a = c === '(' || c === ')' ? `<mo stretchy="false">${c}</mo>` : c === '−' && /(^|[=(+·{/]\s*)$/.test(src.slice(0, i - 1)) ? '<mo form="prefix">−</mo>' : `<mo>${c}</mo>`; }
        if (src[i] === '^') { i++; let p; if (src[i] === '{') { i++; p = seq('}'); i++; } else p = /\d/.test(src[i]) ? `<mn>${src[i++]}</mn>` : `<mi>${src[i++]}</mi>`; a = `<msup><mrow>${a}</mrow><mrow>${p}</mrow></msup>`; }
        o += a; } return o; }; return `<math>${seq()}</math>`; };
  const M = s => T(mm(s));
  const plus = v => v === 0 ? '' : v < 0 ? ` − ${num(-v)}` : ` + ${num(v)}`;

  /* a graph window: X, Y turn maths into pixels, Curve samples the function itself */
  const win = ([x0, x1], [y0, y1], [l, t, w, h]) => { const X = x => l + (x - x0) / (x1 - x0) * w, Y = y => t + h - (y - y0) / (y1 - y0) * h;
    const path = (f, a = x0, b = x1) => { let d = '', up = true; for (let k = 0; k <= 200; k++) { const x = a + (b - a) * k / 200, y = f(x); if (!isFinite(y)) { up = true; continue; } const p = Math.max(-2000, Math.min(2000, Y(y))); d += (up ? 'M' : 'L') + X(x).toFixed(2) + ' ' + p.toFixed(2); up = false; } return d; };
    return { X, Y, path, box: [l, t, w, h], x0, x1, y0, y1 }; };
  const Clip = ({ g, children }) => html`<svg x=${g.box[0]} y=${g.box[1]} width=${g.box[2]} height=${g.box[3]} viewBox=${g.box.join(' ')} overflow="hidden">${children}</svg>`;
  const Curve = ({ g, f, c = 'cav10-cv', a, b }) => html`<path d=${g.path(f, a, b)} className=${c} />`;
  const Axes = ({ g, xt = [], yt = [] }) => { const ox = g.X(Math.max(g.x0, Math.min(g.x1, 0))), oy = g.Y(Math.max(g.y0, Math.min(g.y1, 0))), [l, t, w, h] = g.box;
    return html`<g><path d=${`M${l} ${oy}h${w + 6}m-7 -4l7 4l-7 4M${ox} ${t + h}v${-h - 6}m-4 7l4 -7l4 7`} className="cav10-ax" />
      ${xt.map(v => html`<g key=${v}><path d=${`M${g.X(v)} ${oy - 3}v6`} className="cav10-ax" /><text x=${g.X(v)} y=${oy + 17} textAnchor="middle" className="cav10-mu">${num(v)}</text></g>`)}
      ${yt.map(v => html`<g key=${v}><path d=${`M${ox - 3} ${g.Y(v)}h6`} className="cav10-ax" /><text x=${ox - 7} y=${g.Y(v) + 5} textAnchor="end" className="cav10-mu">${num(v)}</text></g>`)}
      <text x=${l + w + 9} y=${oy + 5} className="cav10-it">x</text><text x=${ox + 9} y=${t + 5} className="cav10-it">y</text></g>`; };
  const Dot = ({ g, x, y, c = 'var(--cak)', r = 5.5 }) => html`<circle cx=${g.X(x)} cy=${g.Y(y)} r=${r} fill=${c} stroke="var(--paper)" strokeWidth="2" />`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="cav10-rg"><span>${label}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(r5(+e.target.value))} onChange=${() => {}} aria-label=${label} /></label>`;
  const Chips = ({ items, on, pick }) => html`<div className="cav10-ch">${items.map((s, j) => html`<button key=${j} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${T(s)}</button>`)}</div>`;
  const Reset = ({ go }) => html`<div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${go}>↻ Reset</button></div>`;

  /* ── section 1: put a function in y'' + y = 0 and look at the sum ── */
  const CK = [
    { n: '2 sin x', f: x => 2 * Math.sin(x), s: x => -2 * Math.sin(x) }, { n: 'sin 2x', f: x => Math.sin(2 * x), s: x => -4 * Math.sin(2 * x) },
    { n: 'eˣ', f: Math.exp, s: Math.exp }, { n: 'x²', f: x => x * x, s: () => 2 }];
  function Check({ ar }) {
    const [k, setK] = useState(0), [x, setX] = useState(1), w = CK[k], g = win([-3.3, 3.3], [-4.4, 4.4], [8, 10, 272, 128]);
    const S = v => w.f(v) + w.s(v), ok = k === 0;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav10-w" dir="ltr">
      <${Chips} items=${CK.map(c => c.n)} on=${k} pick=${setK} />
      <svg className="cav10-svg" viewBox="0 0 300 146" role="img" aria-label=${`y = ${w.n}, its second derivative, and their sum`}><${Axes} g=${g} xt=${[-2, 2]} yt=${[-3, 3]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${w.f} /><${Curve} g=${g} f=${w.s} c="cav10-l2 cav10-ds" /><${Curve} g=${g} f=${S} c="cav10-l3" /></${Clip}></svg>
      <div className="cav10-c3"><div style=${{ borderColor: 'var(--cak)' }}>y<b>${d2(w.f(x))}</b></div><div style=${{ borderColor: 'var(--pen)' }}>y″<b>${d2(w.s(x))}</b></div><div style=${{ borderColor: 'var(--ok)' }}>y″ + y<b>${d2(S(x))}</b></div></div>
      <${Slide} label="look at x" val=${num(x)} min=${-3} max=${3} step=${.25} v=${x} set=${setX} /></div></div>
      <${Cap} en=${ok ? 'The green sum y″ + y is <b>0 at every x</b>: y = 2 sin x is a solution.' : 'The green sum y″ + y is <b>not 0 at every x</b>: this is not a solution.' + (k === 1 ? ' At x = 0 it is 0, but one point is not enough.' : '')}
        ar=${ok ? 'المجموع الأخضر <b>صفر عند كل x</b>، يبقى الدالة دي حل.' : 'المجموع الأخضر <b>مش صفر عند كل x</b>، يبقى الدالة دي مش حل.' + (k === 1 ? ' عند الصفر طلع صفر، بس نقطة واحدة مش كفاية.' : '')} showAr=${ar} /><${Reset} go=${() => { setK(0); setX(1); }} /></figure>`;
  }

  /* ── section 3: order = the last bar, degree = its height ── */
  const OD = [
    { t: 'A', q: tex`(y''')^2+(y'')^5+y^7=y`, h: [7, 0, 5, 2], src: ['Lecture example.', 'مثال المحاضرة.'] },
    { t: 'B', q: tex`(y'')^5+y=0`, h: [1, 0, 5, 0], src: ['Lecture example.', 'مثال المحاضرة.'] },
    { t: 'C', q: tex`(y')^4+y'''=x`, h: [0, 4, 0, 1], src: ['Our own example.', 'مثال من عندنا.'] },
    { t: 'D', q: tex`(y'')^2=1+(y')^2`, h: [0, 2, 2, 0], src: ['This was y″ = √(1 + (y′)²): the root is gone first ‡.', 'كانت تحت جذر، وشلنا الجذر الأول ‡.'] }];
  function OrderIn({ d, ar }) {
    const o = d.h.reduce((a, v, j) => v ? j : a, 0), deg = d.h[o], N = ['y', 'y′', 'y″', 'y‴'];
    const steps = [
      { en: 'Each bar is the <b>power</b> on y or on a derivative. ' + d.src[0], ar: 'كل عمود هو <b>الأس</b> اللي على y أو على مشتقة. ' + d.src[1] },
      { en: `<b>Order:</b> go to the last bar on the right, however short. It is ${N[o]}, so the order is <b>${o}</b>.`, ar: `الـ <b>order</b>: روح لآخر عمود على اليمين مهما كان قصير. يبقى الـ order بـ <b>${o}</b>.` },
      { en: `<b>Degree:</b> the height of <b>that</b> bar only, so the degree is <b>${deg}</b>.`, ar: `الـ <b>degree</b>: ارتفاع <b>العمود ده</b> بس، يبقى الـ degree بـ <b>${deg}</b>.` }];
    const [i, ctl] = useSteps(steps.length, 3200), X = j => 52 + j * 66, Y = v => 126 - v * 14;
    return html`<div className="fig-stage"><div className="cav10-w" dir="ltr"><p className="cav10-ln">${T(d.q)}</p>
      <svg className="cav10-svg" viewBox="0 0 300 152" role="img" aria-label="The power on y and on each derivative, as bars"><path d="M16 126H284" className="cav10-ax" />
        ${d.h.map((v, j) => html`<g key=${j}>${v > 0 && html`<rect x=${X(j) - 17} y=${Y(v)} width="34" height=${v * 14} rx="3" fill=${i > 0 && j === o ? 'var(--cak)' : 'var(--line)'} />`}
          <text x=${X(j)} y=${Y(v) - 6} textAnchor="middle" className=${i === 2 && j === o ? 'cav10-tr' : v ? '' : 'cav10-mu'}>${v || '–'}</text><text x=${X(j)} y="146" textAnchor="middle" className=${i > 0 && j === o ? 'cav10-tk' : ''}>${N[j]}</text></g>`)}</svg>
      <div className="cav10-c3" style=${{ gridTemplateColumns: '1fr 1fr' }}><div>order<b>${i > 0 ? o : '?'}</b></div><div>degree<b>${i > 1 ? deg : '?'}</b></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Order({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav10-w cav10-tb" dir="ltr"><${Chips} items=${OD.map(d => d.t)} on=${k} pick=${setK} /></div><${OrderIn} key=${k} d=${OD[k]} ar=${ar} /></figure>`; }

  /* ── section 4: the two properties, term by term (the five equations of slide 31) ── */
  const LN = [
    { q: tex`y''+y=0`, t: [[tex`y''`, 1, 'coefficient 1'], [tex`y`, 1, 'coefficient 1']], en: 'First degree everywhere, constant coefficients.', ar: 'كله درجة أولى، والمعاملات ثوابت.' },
    { q: tex`(y''')^2+(y'')^5+y^7=y`, t: [[tex`(y''')^2`, 0, 'power 2'], [tex`(y'')^5`, 0, 'power 5'], [tex`y^7`, 0, 'power 7'], [tex`y`, 1, 'first degree']], en: 'Property 1 is broken: powers 2, 5 and 7.', ar: 'الخاصية الأولى اتكسرت: فيه أسس 2 و 5 و 7.' },
    { q: tex`yy'''+xy''+x^2y'=y`, t: [[tex`yy'''`, 0, 'coefficient y'], [tex`xy''`, 1, 'coefficient x'], [tex`x^2y'`, 1, 'coefficient x²'], [tex`y`, 1, 'coefficient −1']], en: 'Property 2 is broken: a coefficient is y.', ar: 'الخاصية التانية اتكسرت: فيه معامل هو y نفسها.' },
    { q: tex`y'''+xy''+x^2y'=y`, t: [[tex`y'''`, 1, 'coefficient 1'], [tex`xy''`, 1, 'coefficient x'], [tex`x^2y'`, 1, 'coefficient x²'], [tex`y`, 1, 'coefficient −1']], en: 'Powers of x are allowed. Both properties hold.', ar: 'أي أس على x مسموح. والخاصيتين متحققين.' },
    { q: tex`y'''+xy''+x^2y'=e^y`, t: [[tex`y'''`, 1, 'coefficient 1'], [tex`xy''`, 1, 'coefficient x'], [tex`x^2y'`, 1, 'coefficient x²'], [tex`e^y`, 0, 'y inside a function']], en: 'Property 1 is broken: y is inside e<sup>y</sup>.', ar: 'الخاصية الأولى اتكسرت: الـ y جوه دالة أسية.' }];
  function Linear({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState(null), d = LN[k], lin = d.t.every(t => t[1]), go = j => { setK(j); setG(null); };
    return html`<figure className="fig"><div className="fig-stage"><div className="cav10-w" dir="ltr">
      <${Chips} items=${['1', '2', '3', '4', '5']} on=${k} pick=${go} /><p className="cav10-ln">${T(d.q)}</p>
      <div className="cav10-tm">${d.t.map((t, j) => html`<div key=${k + '-' + j} className=${g == null ? '' : t[1] ? 'cav10-ok' : 'cav10-no'}>${T(t[0])}<span>${g == null ? 'power? coefficient?' : t[2]}</span><b>${g == null ? '?' : t[1] ? '✓' : '✗'}</b></div>`)}</div>
      <div className="cav10-ch" style=${{ margin: '8px 0 0' }}>${['Linear', 'Nonlinear'].map((s, j) => html`<button key=${s} aria-pressed=${String(g === j)} onClick=${() => setG(j)}>${s}</button>`)}</div></div></div>
      <${Cap} en=${g == null ? 'Look at each term, then decide: linear or nonlinear?' : `${(g === 0) === lin ? 'Yes' : 'Not this time'}: it is <b>${lin ? 'linear' : 'nonlinear'}</b>. ${d.en}`}
        ar=${g == null ? 'بص على كل حد لوحده، وقرر: linear ولا nonlinear؟' : `${(g === 0) === lin ? 'صح' : 'مش المرة دي'}، دي <b>${lin ? 'linear' : 'nonlinear'}</b>. ${d.ar}`} showAr=${ar} /><${Reset} go=${() => go(0)} /></figure>`;
  }

  /* ── section 6: the six questions in order ── */
  const SX = [
    { t: tex`y'=2xy^2`, a: ['d: ODE', '1', '1', 'nonlinear: y²', 'only for linear', 'yes: 2x · y²'], v: ['a first order nonlinear ODE. Separate it.', 'معادلة ODE من الـ first order و nonlinear. حلها بالـ separation.'] },
    { t: tex`y''+y=0`, a: ['d: ODE', '2', '1', 'linear', 'yes: f(x) = 0', 'not first order'], v: ['a second order, linear, homogeneous ODE.', 'معادلة ODE من الـ second order و linear و homogeneous.'] },
    { t: tex`(y'')^5+y=0`, a: ['d: ODE', '2', '5', 'nonlinear: power 5', 'only for linear', 'not first order'], v: ['a second order ODE of degree 5, nonlinear.', 'معادلة ODE، الـ order بـ 2 والـ degree بـ 5، و nonlinear.'] }];
  const SQ = [
    ['d or ∂ ?', '<b>Type.</b> d means ODE, ∂ means PDE.', '<b>النوع.</b> حرف d يبقى ODE، ورمز ∂ يبقى PDE.'],
    ['highest derivative?', '<b>Order.</b> Find the highest derivative.', '<b>الـ order.</b> دوّر على أعلى مشتقة.'],
    ['its power?', '<b>Degree.</b> Only the power on that derivative counts.', '<b>الـ degree.</b> الأس اللي على أعلى مشتقة بس.'],
    ['linear?', '<b>Linearity.</b> A power on y, a product with y, or y inside a function breaks it.', '<b>الـ linearity.</b> أس على y، أو y مضروبة في مشتقة، أو y جوه دالة، بيكسرها.'],
    ['homogeneous?', 'Ask this only if the DE is <b>linear</b>: is f(x) = 0?', 'اسأل ده بس لو المعادلة <b>linear</b>: هل اليمين صفر؟'],
    ['separable?', 'Ask this if it is <b>first order</b>: can the x part and the y part be separated?', 'اسأل ده لو <b>first order</b>: ينفع أفصل جزء x عن جزء y؟']];
  function SixIn({ d, ar }) {
    const steps = SQ.map((q, j) => j < 5 ? { en: q[1], ar: q[2] } : { en: q[1] + ' Result: ' + d.v[0], ar: q[2] + ' النتيجة: ' + d.v[1] });
    const [i, ctl] = useSteps(6, 2800);
    return html`<div className="fig-stage"><div className="cav10-w" dir="ltr"><div className="cav10-qs">${SQ.map((q, j) => html`<div key=${j} className=${j === i ? 'cav10-on' : ''}><span>${j + 1}. ${q[0]}</span><b className=${j > i ? 'cav10-off' : ''}>${d.a[j]}</b></div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Six({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav10-w cav10-tb" dir="ltr"><${Chips} items=${SX.map(d => d.t)} on=${k} pick=${setK} /></div><${SixIn} key=${k} d=${SX[k]} ar=${ar} /></figure>`; }

  /* ── section 8: two rooms, y with dy and x with dx ── */
  const RM = [
    { t: tex`2xy^2`, s: [
      [tex`\frac{dy}{dx}`, tex`2x\cdot y^2`, '<b>Factor:</b> an x part times a y part.', '<b>حلّل:</b> جزء x مضروب في جزء y.'],
      [tex`\frac{dy}{y^2}`, tex`2x\,dx`, '<b>Separate:</b> divide by y², multiply by dx. Now each room has one letter.', '<b>افصل:</b> اقسم على y² واضرب في dx. كل أوضة بقى فيها حرف واحد.'],
      [tex`\int y^{-2}\,dy`, tex`\int2x\,dx`, '<b>Integrate</b> both sides.', '<b>كامل</b> الطرفين.'],
      [tex`-\frac1y`, tex`x^2+C`, 'Write <b>one constant</b>, in the x room, now.', 'اكتب <b>ثابت واحد</b> في أوضة x، ودلوقتي حالًا.'],
      [tex`y`, tex`-\frac{1}{x^2+C}`, '<b>Find y:</b> turn both sides over and move the minus.', '<b>هات y:</b> اقلب الطرفين وانقل السالب.']] },
    { t: tex`3x^2y`, s: [
      [tex`\frac{dy}{dx}`, tex`3x^2\cdot y`, '<b>Factor:</b> it is a product already. (Our practice.)', '<b>حلّل:</b> هي مضروبة جاهزة. (تدريب من عندنا.)'],
      [tex`\frac{dy}{y}`, tex`3x^2\,dx`, '<b>Separate:</b> divide by y, multiply by dx.', '<b>افصل:</b> اقسم على y واضرب في dx.'],
      [tex`\int\frac{dy}{y}`, tex`\int3x^2\,dx`, '<b>Integrate</b> both sides.', '<b>كامل</b> الطرفين.'],
      [tex`\ln|y|`, tex`x^3+c`, 'dy over y gives <b>ln|y|</b>. One constant, in the x room.', 'تكامل واحد على y هو <b><bdi dir="ltr">ln|y|</bdi></b>. وثابت واحد في أوضة x.'],
      [tex`y`, tex`Ce^{x^3}`, 'Take e of both sides: the constant becomes <b>multiplied</b>.', 'خد e للطرفين: الثابت بيبقى <b>مضروب</b>.']] },
    { t: tex`\frac xy,\ y(0)=3`, s: [
      [tex`\frac{dy}{dx}`, tex`x\cdot\frac1y`, '<b>Factor:</b> x times 1/y. (Our practice.)', '<b>حلّل:</b> x مضروبة في مقلوب y. (تدريب من عندنا.)'],
      [tex`y\,dy`, tex`x\,dx`, '<b>Separate:</b> y was below the line, so it goes up beside dy.', '<b>افصل:</b> الـ y كانت في المقام، فبتطلع جنب dy.'],
      [tex`\frac{y^2}{2}`, tex`\frac{x^2}{2}+c`, '<b>Integrate,</b> with one constant.', '<b>كامل،</b> ومعاك ثابت واحد.'],
      [tex`y^2`, tex`x^2+C`, 'Times 2, and call 2c by one letter C. The <b>condition</b> x = 0, y = 3 gives C = 9.', 'اضرب في 2 وسمّي الثابت C. و<b>الشرط</b> بيقول لما x بصفر y بـ 3، يبقى C بـ 9.'],
      [tex`y`, tex`\sqrt{x^2+9}`, 'The positive root, because y(0) = 3 is positive.', 'خد الجذر الموجب، لأن y عند الصفر بـ 3 وهي موجبة.']] }];
  function RoomsIn({ d, ar }) {
    const steps = d.s.map(r => ({ en: r[2], ar: r[3] })), [i, ctl] = useSteps(steps.length, 3400), r = d.s[i];
    return html`<div className="fig-stage"><div className="cav10-w" dir="ltr"><div className="cav10-rm"><div className="cav10-y"><small>${i ? 'the y room' : 'left side'}</small>${T(r[0])}</div><b>=</b><div><small>${i ? 'the x room' : 'right side: mixed'}</small>${T(r[1])}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`;
  }
  function Rooms({ ar }) { const [k, setK] = useState(0); return html`<figure className="fig"><div className="cav10-w cav10-tb" dir="ltr"><${Chips} items=${RM.map(d => d.t)} on=${k} pick=${setK} /></div><${RoomsIn} key=${k} d=${RM[k]} ar=${ar} /></figure>`; }

  /* ── section 8: the family y = -1/(x² + C) of y' = 2xy² ── */
  const fam = C => x => -1 / (x * x + C);
  // the curve breaks where x² + C = 0: draw each piece on its own
  const Fam = ({ g, C, c }) => { if (C > 0) return html`<${Curve} g=${g} f=${fam(C)} c=${c} />`; const r = Math.sqrt(-C), e = .02; return html`<g>${[[g.x0, -r - e], [-r + e, r - e], [r + e, g.x1]].filter(p => p[1] > p[0]).map((p, j) => html`<${Curve} key=${j} g=${g} f=${fam(C)} c=${c} a=${p[0]} b=${p[1]} />`)}</g>`; };
  function Family({ ar }) {
    const [C, setC] = useState(1), g = win([-3, 3], [-3, 3], [8, 10, 272, 122]), y = fam(C)(.5), D = .25 + C;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav10-w" dir="ltr">
      <svg className="cav10-svg" viewBox="0 0 300 140" role="img" aria-label=${`The solution y = -1 over (x squared plus ${C}), with other members of the family and the line y = 0`}><${Axes} g=${g} xt=${[-2, 2]} yt=${[-2, 2]} />
        <${Clip} g=${g}>${[-2, -1, .5, 1, 2, 3].filter(v => v !== C).map(v => html`<${Fam} key=${v} g=${g} C=${v} c="cav10-l4" />`)}<${Fam} g=${g} C=${C} c="cav10-cv" /><path d=${`M${g.X(-3)} ${g.Y(0)}H${g.X(3)}`} className="cav10-l3 cav10-ds" /></${Clip}><${Dot} g=${g} x=${.5} y=${y} c="var(--pen)" /></svg>
      <p className="cav10-eq">${M(`y = −{1/x^2${plus(C)}}`)}</p>
      <p className="cav10-eq"><small>at x = 1/2: </small>${M(`y′ = ${fr(1 / (D * D))}`)}<small> and </small>${M(`2xy^2 = ${fr(y * y)}`)} <b style=${{ color: 'var(--ok)' }}>✓</b></p>
      <${Slide} label="the constant C" val=${num(C)} min=${-2} max=${3} step=${.5} v=${C} set=${v => setC(v === 0 ? .5 : v)} /></div></div>
      <${Cap} en=${'Every C gives <b>another solution</b> of y′ = 2xy².' + (C < 0 ? ' Here the curve breaks where x² + C = 0.' : '') + ' The green line y = 0 is a solution too, lost when we divided by y² ‡.'}
        ar=${'كل قيمة للـ C بتدّي <b>حل تاني</b> لنفس المعادلة.' + (C < 0 ? ' هنا المنحنى بيتقطع لما المقام يبقى صفر.' : '') + ' والخط الأخضر حل كمان، وضاع لما قسمنا على y² ‡.'} showAr=${ar} /><${Reset} go=${() => setC(1)} /></figure>`;
  }

  /* worked lines that appear one by one, three on the screen at a time */
  function Lines({ rows, ar }) {
    const [i, ctl] = useSteps(rows.length, 4200), a = Math.max(0, Math.min(rows.length - 3, i - 1));
    return html`<div className="fig-stage"><div className="cav10-w" dir="ltr"><div className="cav10-dv">${rows.slice(a, a + 3).map((r, k) => { const j = a + k; return html`<div key=${j} className=${j > i ? 'cav10-off' : j === i ? 'cav10-on' : ''} aria-hidden=${String(j > i)}><small>${j + 1}. ${r.s}</small>${T(r.f)}</div>`; })}</div></div></div>
      <${Cap} ...${rows[i]} showAr=${ar} /><${Bar} steps=${rows} i=${i} ctl=${ctl} />`;
  }

  /* ── section 9: the substitution (slide 38) ── */
  const SB = [
    { s: 'The question', f: tex`\frac{dy}{dx}=2x(1+y^2)e^{x^2}`, en: 'Separable: the x part is 2x·e<sup>x²</sup>, the y part is 1 + y².', ar: 'المعادلة separable: جزء فيه x بس، وجزء هو <bdi dir="ltr">1 + y²</bdi>.' },
    { s: 'Separate', f: tex`\int\frac{dy}{1+y^2}=\int2xe^{x^2}dx`, en: 'Divide by 1 + y², multiply by dx, integrate.', ar: 'اقسم على <bdi dir="ltr">1 + y²</bdi> واضرب في dx، وكامل.' },
    { s: 'Substitute on the right', f: tex`u=x^2,\quad du=2x\,dx`, en: '2x dx is <b>exactly</b> du, so it disappears.', ar: 'الـ <bdi dir="ltr">2x dx</bdi> هي du <b>بالظبط</b>.' },
    { s: 'The easy integral', f: tex`\int\frac{dy}{1+y^2}=\int e^u\,du`, en: 'Both integrals are now in the table.', ar: 'التكاملين دلوقتي من الجدول على طول.' },
    { s: 'Integrate', f: tex`\tan^{-1}y+C_1=e^u+C_2`, en: 'One constant from each side.', ar: 'ثابت من كل ناحية.' },
    { s: 'Back to x, one constant', f: tex`\tan^{-1}y=e^{x^2}+C`, en: 'Put x² back for u, and C = C₂ − C₁. This is the lecture\'s answer.', ar: 'رجّع x² مكان u، واجمع الثابتين في واحد. دي إجابة المحاضرة.' }];
  const Sub = ({ ar }) => html`<figure className="fig"><${Lines} rows=${SB} ar=${ar} /></figure>`;

  /* ── section 10: the condition picks one curve (slide 39) ── */
  function Ivp({ ar }) {
    const [c, setC] = useState(3), g = win([-3, 1.7], [-1.2, 4], [8, 10, 272, 142]), y0 = 1 - Math.log(c - 1), hit = c === 2;
    const cur = (v, k) => html`<${Curve} key=${v} g=${g} f=${x => 1 - Math.log(v - Math.exp(x))} c=${k} a=${-3} b=${Math.log(v) - 1e-4} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav10-w" dir="ltr">
      <svg className="cav10-svg" viewBox="0 0 300 160" role="img" aria-label=${`The solution with c = ${c} and the point (0, 1)`}><${Axes} g=${g} xt=${[-2, -1, 1]} yt=${[2, 3]} />
        <${Clip} g=${g}>${[1.5, 2, 3, 4].filter(v => v !== c).map(v => cur(v, 'cav10-l4'))}${cur(c, hit ? 'cav10-l3' : 'cav10-cv')}</${Clip}><${Dot} g=${g} x=${0} y=${1} c="var(--pen)" r=${6.5} /><text x=${g.X(0) + 11} y=${g.Y(1) + 17} className="cav10-tr cav10-hl">(0, 1)</text></svg>
      <p className="cav10-eq">${M(`e^x + e^{1 − y} = ${num(c)}`)}<br/><small>at x = 0 this curve has y = ${d2(y0)}</small></p>
      <${Slide} label="the constant c" val=${num(c)} min=${1.5} max=${4} step=${.25} v=${c} set=${setC} /></div></div>
      <${Cap} en=${hit ? 'It passes through the point: <b>c = 2</b>. The solution of the IVP is e<sup>x</sup> + e<sup>1−y</sup> − 2 = 0.' : 'The condition y(0) = 1 is the red point. Move c until the curve passes <b>through it</b>.'}
        ar=${hit ? 'المنحنى عدّى بالنقطة: <b>الـ c بـ 2</b>. ده حل الـ IVP.<span class="ltr">e<sup>x</sup> + e<sup>1−y</sup> − 2 = 0</span>' : 'الشرط <bdi dir="ltr">y(0) = 1</bdi> هو النقطة الحمرا. حرّك c لحد ما المنحنى <b>يعدّي بيها</b>.'} showAr=${ar} /><${Reset} go=${() => setC(3)} /></figure>`;
  }

  /* ── section 11: factor first (slide 40, Mathematics II final 2022/2023) ── */
  const FC = [
    { s: 'The question', f: tex`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`, en: 'It does not look separable. Factor both sides.', ar: 'شكلها مش separable. حلّل الطرفين.' },
    { s: 'Left: take x² out', f: tex`x^2(y+2)\frac{dy}{dx}`, en: 'x² is in both terms on the left.', ar: 'الـ x² موجودة في الحدين اللي على الشمال.' },
    { s: 'Right: group in pairs', f: tex`y(x+2)+(x+2)=(x+2)(y+1)`, en: 'xy + 2y = y(x + 2), and x + 2 stays. Then (x + 2) is common.', ar: 'خد كل حدين مع بعض، وبعدها القوس <bdi dir="ltr">(x + 2)</bdi> عامل مشترك.' },
    { s: 'Separate', f: tex`\frac{y+2}{y+1}\,dy=\frac{x+2}{x^2}\,dx`, en: 'Divide by x² and by (y + 1).', ar: 'اقسم على x² وعلى <bdi dir="ltr">(y + 1)</bdi>.' },
    { s: 'Split each fraction', f: tex`\left(1+\frac1{y+1}\right)dy=\left(\frac1x+\frac2{x^2}\right)dx`, en: 'Because y + 2 = (y + 1) + 1. Now every piece is in the table.', ar: 'لأن <bdi dir="ltr">y + 2 = (y + 1) + 1</bdi>. وكل حتة بقت من الجدول.' },
    { s: 'Integrate, and stop', f: tex`y+\ln|y+1|=\ln|x|-\frac2x+c`, en: 'y cannot be isolated: the implicit answer is final.', ar: 'مش هتعرف تعزل y، فالإجابة الـ implicit دي هي النهائية.' }];
  const Factor = ({ ar }) => html`<figure className="fig"><${Lines} rows=${FC} ar=${ar} /></figure>`;

  /* ── section 12: the constant is multiplied, not added (y' = y/3, an example of Lecture 6) ── */
  function Const({ ar }) {
    const [k, setK] = useState(0), [C, setC] = useState(2), f = k ? x => Math.exp(x / 3) + C : x => C * Math.exp(x / 3), g = win([-3, 3], [-3, 5], [8, 10, 272, 120]);
    const y0 = f(0), s = k ? 1 / 3 : C / 3, ok = Math.abs(s - y0 / 3) < 1e-9;
    return html`<figure className="fig"><div className="fig-stage"><div className="cav10-w" dir="ltr">
      <${Chips} items=${['C times', 'plus C']} on=${k} pick=${setK} />
      <svg className="cav10-svg" viewBox="0 0 300 138" role="img" aria-label="The curve and its tangent at x = 0"><${Axes} g=${g} xt=${[-2, 2]} yt=${[-2, 2, 4]} />
        <${Clip} g=${g}><${Curve} g=${g} f=${f} c=${ok ? 'cav10-l3' : 'cav10-cv'} /><${Curve} g=${g} f=${x => y0 + s * x} c="cav10-l2 cav10-ds" a=${-1.5} b=${1.5} /></${Clip}><${Dot} g=${g} x=${0} y=${y0} c="var(--pen)" /></svg>
      <p className="cav10-eq">${M(k ? `y = e^{x·{1/3}}${plus(C)}` : C === 0 ? 'y = 0' : `y = ${C === 1 ? '' : C === -1 ? '−' : num(C)}e^{x·{1/3}}`)}</p>
      <p className="cav10-eq"><small>at x = 0: </small>${M(`y′ = ${fr(s)}`)}<small> and </small>${M(`{1/3}y = ${fr(y0 / 3)}`)} <b style=${{ color: ok ? 'var(--ok)' : 'var(--pen)' }}>${ok ? '✓' : '✗'}</b></p>
      <${Slide} label="the constant C" val=${num(C)} min=${-2} max=${3} step=${1} v=${C} set=${setC} /></div></div>
      <${Cap} en=${'The DE is y′ = y/3. ' + (k ? (C === 0 ? 'Only with C = 0 does the added form work.' : 'With an <b>added</b> C the slope does not match.') : 'With a <b>multiplied</b> C it works for every C.')}
        ar=${'المعادلة <bdi dir="ltr">y′ = y/3</bdi>. ' + (k ? (C === 0 ? 'الثابت المجموع مابينفعش غير لما يبقى صفر.' : 'لو الثابت <b>مجموع</b>، الميل مابيطلعش مظبوط.') : 'لو الثابت <b>مضروب</b>، بتظبط مع أي قيمة.')} showAr=${ar} /><${Reset} go=${() => { setK(0); setC(2); }} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'ca-de-check': Check, 'ca-de-order': Order, 'ca-de-linear': Linear, 'ca-de-six': Six, 'ca-de-rooms': Rooms, 'ca-de-family': Family, 'ca-de-sub': Sub, 'ca-de-ivp': Ivp, 'ca-de-factor': Factor, 'ca-de-const': Const });
})();
