// Visuals for the Statistics and Probability notes (names 'st-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fst-accent')) { const s = document.createElement('style'); s.id = 'fst-accent'; s.textContent = '[data-fig^="st-"]{ --fig-k: var(--k-hci); --fig-s: var(--s-hci); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Statistics visuals, Lecture 1: raw data into a frequency table, a stem-and-leaf display, histogram and polygon, ogive, population and sample,
// the four levels of measurement, bar and pie chart. Every count, height, angle and total is computed here from the lecture's own numbers.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.stv1-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv1-w p{ margin:0; }
.stv1-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv1-svg text{ fill:var(--ink); font:600 15px var(--body); }
.stv1-svg text.stv1-mu{ fill:var(--graphite); } .stv1-svg text.stv1-k{ fill:var(--fig-k); font-weight:800; }
.stv1-ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.stv1-b{ fill:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); stroke:var(--fig-k); stroke-width:1.8; transition:opacity .4s; }
.stv1-ln{ fill:none; stroke:var(--pen); stroke-width:3; stroke-linejoin:round; stroke-linecap:round; }
.stv1-l2{ fill:none; stroke:var(--ok); stroke-width:3; stroke-linejoin:round; stroke-linecap:round; }
.stv1-raw{ display:grid; grid-template-columns:repeat(10, minmax(0,1fr)); gap:2px; margin-bottom:8px; }
.stv1-raw span{ text-align:center; font:600 .84rem/1.6 var(--mono); border-radius:4px; background:var(--paper); border:1px solid var(--line); transition:background .3s, opacity .3s; }
.stv1-raw span.stv1-on{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); border-color:var(--fig-k); }
.stv1-raw span.stv1-dn{ opacity:.45; }
.stv1-raw span u{ text-decoration:none; color:var(--fig-k); font-weight:800; }
.stv1-tb{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.stv1-tb > div{ display:grid; grid-template-columns:68px minmax(0,1fr) 46px; align-items:center; min-height:22px; padding:0 9px; border-top:1px solid var(--line); font:600 .88rem/1.5 var(--mono); }
.stv1-tb > div:first-child{ border-top:0; } .stv1-tb > div > :last-child{ text-align:right; }
.stv1-tb > div.stv1-on{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.stv1-tb.stv1-st > div{ grid-template-columns:30px minmax(0,1fr) 38px; padding:0 9px; } .stv1-tb.stv1-st > div > :first-child{ border-right:2px solid var(--ink); color:var(--fig-k); font-weight:800; }
.stv1-tb.stv1-st > div > :nth-child(2){ padding-left:9px; white-space:pre; letter-spacing:.01em; } .stv1-tb mark{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); color:var(--ink); border-radius:3px; }
.stv1-tb .stv1-mu{ color:var(--graphite); font-weight:500; }
.stv1-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.stv1-tabs button, .stv1-go{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv1-go{ background:var(--fig-s); border-color:transparent; color:#fff; padding:5px 14px; }
.stv1-two{ display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:7px; }
.stv1-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 7px; text-align:center; min-width:0; }
.stv1-card small{ display:block; font-size:.8rem; color:var(--graphite); } .stv1-card b{ font-size:1.05rem; }
.stv1-card.stv1-on{ border-color:var(--fig-k); }
.stv1-chips{ display:flex; flex-wrap:wrap; gap:5px; margin-top:8px; align-items:center; justify-content:center; font-weight:600; }
.stv1-chips span{ border:1.5px solid var(--line); border-radius:6px; padding:3px 7px; background:var(--paper); font:600 .84rem/1.2 var(--mono); } .stv1-chips span.stv1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.stv1-q{ display:grid; grid-template-columns:minmax(0,1fr) 48px; gap:8px; align-items:center; border-bottom:1px dotted var(--line); padding:5px 2px; font-weight:600; transition:opacity .3s; } .stv1-q b{ text-align:center; border-radius:6px; padding:2px 0; color:#fff; background:var(--graphite); } .stv1-q b.stv1-y{ background:var(--ok); } .stv1-q.stv1-of{ opacity:.35; }
.stv1-lad{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:4px; align-items:end; margin-top:9px; } .stv1-lad div{ border:1.5px solid var(--line); border-radius:6px 6px 0 0; background:var(--paper); text-align:center; font:700 .8rem/1.2 var(--body); padding:6px 0; color:var(--graphite); } .stv1-lad div.stv1-in{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); border-color:var(--fig-k); color:var(--ink); } .stv1-lad div.stv1-on{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv1-row{ display:grid; grid-template-columns:minmax(0,1fr) 32px 24px 32px 50px 48px; gap:3px; align-items:center; text-align:center; font-weight:600; padding:2px 0; } .stv1-row > :first-child{ text-align:left; } .stv1-row button{ font:800 1rem/1 var(--body); min-height:30px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; padding:0; } .stv1-row button:disabled{ opacity:.35; }
.stv1-row i{ display:inline-block; width:11px; height:11px; border-radius:3px; margin-right:5px; }
@media (prefers-reduced-motion: reduce){ .stv1-b, .stv1-raw span, .stv1-q{ transition:none; } }
`;
  if (!document.getElementById('stv1-css')) { const s = document.createElement('style'); s.id = 'stv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  const sum = a => a.reduce((x, y) => x + y, 0), bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const Tabs = ({ n, items, v, set, label }) => html`<div className="stv1-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} aria-label=${label ? label + ' ' + x : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  const IPODS = [8, 25, 11, 15, 29, 22, 10, 5, 17, 21, 22, 13, 26, 16, 18, 12, 9, 26, 20, 16, 23, 14, 19, 23, 20, 16, 27, 16, 21, 14];
  const ATM = [43, 55, 36, 43, 29, 67, 70, 41, 38, 50, 39, 62, 58, 55, 63, 44, 57, 24, 80, 59, 29, 46, 39, 48, 68, 77, 32, 50, 67, 56];

  /* ── section 9: 30 raw numbers fall into five classes, one class at a time ── */
  const K5 = 5, LO = Math.min(...IPODS), HI = Math.max(...IPODS), RAWW = (HI - LO) / K5, WD = Math.ceil(RAWW);
  const CL = Array.from({ length: K5 }, (_, c) => { const a = LO + c * WD, b = a + WD; return { a, b, name: c === K5 - 1 ? `${a}-${b}` : `${a}-`, f: IPODS.filter(x => x >= a && x < b).length }; });
  const tally = n => ('|||||'.repeat(Math.floor(n / 5)).match(/.{5}/g) || []).concat(n % 5 ? '|'.repeat(n % 5) : []).join(' ');
  function RawTable({ ar }) {
    const steps = [
      { en: '<b>Raw data</b>: iPods sold on 30 days. You cannot see anything in it yet.', ar: 'دي <b>raw data</b>: مبيعات 30 يوم، ولسه مش باين منها حاجة.' },
      { en: `Smallest ${LO}, largest ${HI}. Width = (${HI} − ${LO}) / ${K5} = ${RAWW}, rounded up to <b>${WD}</b>.`, ar: `أصغر رقم ${LO} وأكبر رقم ${HI}، وطول الفئة ${bd(`(${HI} − ${LO}) / ${K5} = ${RAWW}`)} نقربه لـ <b>${WD}</b>.` },
      ...CL.map(c => ({ en: `Class ${c.name}: from ${c.a} up to <b>less than ${c.b}</b>. Count: <b>${c.f}</b>.`, ar: `الفئة ${bd(c.name)}: من ${c.a} لحد <b>أقل من ${c.b}</b>، والعدد <b>${c.f}</b>.` })),
      { en: `Check: ${CL.map(c => c.f).join(' + ')} = <b>${sum(CL.map(c => c.f))}</b>. Nobody is lost.`, ar: `راجع المجموع: ${bd(CL.map(c => c.f).join(' + ') + ' = ' + sum(CL.map(c => c.f)))}، يبقى مفيش رقم ضاع.` }];
    const [i, ctl] = useSteps(steps.length, 2800), cur = i - 2;
    const cls = x => i === 1 ? (x === LO || x === HI ? 'stv1-on' : '') : i < 1 || i === steps.length - 1 ? '' : x >= CL[cur].a && x < CL[cur].b ? 'stv1-on' : x < CL[cur].a ? 'stv1-dn' : '';
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <div className="stv1-raw">${IPODS.map((x, j) => html`<span key=${j} className=${cls(x)}>${x}</span>`)}</div>
      <div className="stv1-tb">${CL.map((c, j) => html`<div key=${j} className=${j === cur ? 'stv1-on' : ''}><span>${i > 0 ? c.name : '?'}</span><span>${j <= cur ? tally(c.f) : ''}</span><b>${j <= cur ? c.f : ''}</b></div>`)}
        <div className=${i === steps.length - 1 ? 'stv1-on' : ''}><span>Total</span><span></span><b>${i === steps.length - 1 ? IPODS.length : ''}</b></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: the ATM numbers split into stem and leaf ── */
  const STEMS = Array.from({ length: Math.floor(Math.max(...ATM) / 10) - Math.floor(Math.min(...ATM) / 10) + 1 }, (_, j) => j + Math.floor(Math.min(...ATM) / 10));
  function StemLeaf({ ar }) {
    const steps = [
      { en: 'The ATM was used this many times on 30 days. Cut each number: <b>tens</b> = stem, <b>units</b> = leaf.', ar: 'عدد مرات استخدام الـ ATM في 30 يوم. اقطع كل رقم: <b>العشرات</b> هي الـ stem و <b>الآحاد</b> هي الـ leaf.' },
      { en: `Write the stems ${STEMS[0]} to ${STEMS[STEMS.length - 1]} in a column and draw the line.`, ar: `اكتب الـ stems من ${STEMS[0]} لـ ${STEMS[STEMS.length - 1]} تحت بعض، وارسم الخط.` },
      ...['first', 'second', 'third'].map((w, k) => ({ en: `Read the <b>${w} line</b> of data. Put each leaf beside its stem, in the order you meet it.`, ar: `اقرا <b>السطر ${['الأول', 'التاني', 'التالت'][k]}</b>، وحط كل ورقة قدام الـ stem بتاعها زي ما بتقابلها.` })),
      { en: 'Now the second plot: the leaves of each stem <b>in order</b>.', ar: 'دلوقتي الرسمة التانية: <b>رتب</b> أوراق كل stem من الصغير للكبير.' },
      { en: `Count the leaves: ${STEMS.map(s => ATM.filter(x => Math.floor(x / 10) === s).length).join(' + ')} = <b>${ATM.length}</b>. Every value is still there.`, ar: `عد الأوراق: ${bd(STEMS.map(s => ATM.filter(x => Math.floor(x / 10) === s).length).join(' + ') + ' = ' + ATM.length)}، وكل رقم لسه موجود.` }];
    const [i, ctl] = useSteps(steps.length, 3600), line = i - 2;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <div className="stv1-raw">${ATM.map((x, j) => html`<span key=${j} className=${line >= 0 && line < 3 ? (Math.floor(j / 10) === line ? 'stv1-on' : Math.floor(j / 10) < line ? 'stv1-dn' : '') : ''}><u>${Math.floor(x / 10)}</u>${x % 10}</span>`)}</div>
      <div className="stv1-tb stv1-st">${STEMS.map(s => { let L = ATM.map((x, j) => [x, j]).filter(([x, j]) => Math.floor(x / 10) === s && i > 1 && (line >= 3 || Math.floor(j / 10) <= line)); if (i >= 5) L = L.sort((a, b) => a[0] - b[0]);
        return html`<div key=${s}><span>${i > 0 ? s : ''}</span><span>${L.map(([x, j], k) => html`<${React.Fragment} key=${j}>${k ? ' ' : ''}${line < 3 && Math.floor(j / 10) === line ? html`<mark>${x % 10}</mark>` : x % 10}</${React.Fragment}>`)}</span><span className="stv1-mu">${i === 6 ? L.length : ''}</span></div>`; })}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: bars, midpoints, two empty classes, then the line ── */
  const SETS = [{ a: 8, w: 4, f: [5, 13, 2, 15, 7, 8] }, { a: LO, w: WD, f: CL.map(c => c.f) }];
  function HistPoly({ ar }) {
    const [d, setD] = useState(0), D = SETS[d], n = D.f.length, mid = j => D.a + D.w * (j + .5);
    const steps = [
      { en: `<b>Histogram</b>: one bar for each class, height = frequency. The bars touch: <b>no gap</b>.`, ar: 'الـ <b>histogram</b>: عمود لكل فئة وارتفاعه التكرار، والأعمدة <b>لازقة</b> في بعض.' },
      { en: `A dot above the <b>midpoint</b> of each class: ${D.f.map((_, j) => mid(j)).join(', ')}.`, ar: `نقطة فوق <b>مركز</b> كل فئة: ${bd(D.f.map((_, j) => mid(j)).join(', '))}.` },
      { en: `Add an <b>empty class at each end</b>: midpoints ${mid(-1)} and ${mid(n)}, frequency 0.`, ar: `زود <b>فئة فاضية من كل ناحية</b>: المراكز ${mid(-1)} و ${mid(n)} والتكرار صفر.` },
      { en: 'Join the dots with straight lines: this is the <b>polygon</b>.', ar: 'وصّل النقط بخطوط مستقيمة، وده هو الـ <b>polygon</b>.' }];
    const [i, ctl] = useSteps(4, 3200);
    const X0 = 26, sw = 288 / (n + 2), mx = Math.max(...D.f), Y = v => 166 - 136 * v / mx, X = x => X0 + (x - (D.a - D.w)) / D.w * sw;
    const pts = Array.from({ length: n + 2 }, (_, j) => [X(mid(j - 1)), Y(j && j <= n ? D.f[j - 1] : 0)]);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <${Tabs} n=${2} items=${['Lecture example', 'iPods']} v=${d} set=${setD} />
      <svg className="stv1-svg" viewBox="0 0 320 190" role="img" aria-label=${`Histogram with bar heights ${D.f.join(', ')}` + (i === 3 ? ' and its polygon' : '')}>
        ${D.f.map((f, j) => html`<g key=${j}><rect className="stv1-b" opacity=${i ? .55 : 1} x=${X(D.a + D.w * j)} y=${Y(f)} width=${sw} height=${166 - Y(f)} />${i === 0 && html`<text x=${X(mid(j))} y=${Y(f) - 6} textAnchor="middle">${f}</text>`}</g>`)}
        <path className="stv1-ax" d="M22 8V166H318" />
        ${i === 0 ? Array.from({ length: n + 1 }, (_, j) => html`<text key=${j} className="stv1-mu" x=${X(D.a + D.w * j)} y="184" textAnchor="middle">${D.a + D.w * j}</text>`) : Array.from({ length: n + 2 }, (_, j) => (i > 1 || (j > 0 && j <= n)) && html`<text key=${j} className="stv1-k" x=${pts[j][0]} y="184" textAnchor="middle" style=${{ fontSize: d ? '14.5px' : '15px' }}>${mid(j - 1)}</text>`)}
        ${i === 3 && html`<path className="stv1-ln" d=${'M' + pts.map(p => p.join(' ')).join('L')} />`}
        ${i > 0 && pts.map((p, j) => (i > 1 || (j > 0 && j <= n)) && html`<circle key=${j} cx=${p[0]} cy=${p[1]} r="5" fill="var(--pen)" />`)}</svg></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: the running total, up and down ── */
  const SAL = { a: 10, w: 10, f: [6, 12, 13, 9, 10] }, SN = sum(SAL.f), LIM = Array.from({ length: SAL.f.length + 1 }, (_, j) => SAL.a + SAL.w * j), UP = LIM.map((_, j) => sum(SAL.f.slice(0, j))), DOWN = UP.map(x => SN - x);
  const MC = UP.findIndex(x => x >= SN / 2) - 1, SMED = LIM[MC] + (SN / 2 - UP[MC]) / SAL.f[MC] * SAL.w;
  function Ogive({ ar }) {
    const steps = [
      { en: `Salaries of ${SN} workers. Nobody earns <b>less than ${LIM[0]}</b>, so we start at 0.`, ar: `مرتبات ${SN} عامل. مفيش حد مرتبه <b>أقل من ${LIM[0]}</b>، يبقى نبدأ من صفر.` },
      ...SAL.f.map((f, j) => ({ en: `Less than ${LIM[j + 1]}: ${UP[j]} + ${f} = <b>${UP[j + 1]}</b>.`, ar: `أقل من ${LIM[j + 1]}: ${bd(`${UP[j]} + ${f} = <b>${UP[j + 1]}</b>`)}.` })),
      { en: `<b>Descending</b> ("or more"): start at ${SN} and subtract: ${DOWN.join(', ')}.`, ar: `الـ <b>descending</b> (كام واحد عنده القيمة أو أكتر): ابدأ من ${SN} واطرح: ${bd(DOWN.join(', '))}.` },
      { en: `The two curves cross at height ${SN} / 2 = <b>${SN / 2}</b>, above the <b>median</b> ‡ (about ${SMED.toFixed(1)}).`, ar: `المنحنيين بيتقاطعوا عند نص العدد <b>${SN / 2}</b>، فوق الـ <b>median</b> ‡ (حوالي ${SMED.toFixed(1)}).` }];
    const [i, ctl] = useSteps(steps.length, 2700), up = Math.min(i, 5), X = v => 38 + (v - 10) * 5.4, Y = v => 160 - v * 2.8, P = (a, k) => 'M' + a.slice(0, k + 1).map((v, j) => X(LIM[j]) + ' ' + Y(v)).join('L');
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <svg className="stv1-svg" viewBox="0 0 320 184" role="img" aria-label="Cumulative frequency curve of 50 salaries">
        ${[0, 25, 50].map(v => html`<g key=${v}><path d=${`M34 ${Y(v)}H314`} stroke="var(--line)" strokeWidth="1.2" /><text className="stv1-mu" x="28" y=${Y(v) + 5} textAnchor="end">${v}</text></g>`)}
        <path className="stv1-ax" d="M34 8V160H316" />${LIM.map(v => html`<text key=${v} className="stv1-mu" x=${X(v)} y="179" textAnchor="middle">${v}</text>`)}
        ${i > 5 && html`<path className="stv1-l2" d=${P(DOWN, 5)} />`}<path className="stv1-ln" d=${P(UP, up)} />
        ${UP.slice(0, up + 1).map((v, j) => html`<circle key=${j} cx=${X(LIM[j])} cy=${Y(v)} r=${j === i ? 6.5 : 4.5} fill="var(--pen)" />`)}
        ${i > 5 && html`<g><text x="236" y="34" textAnchor="end" style=${{ fill: 'var(--pen)' }}>less than</text><text x="250" y="150" textAnchor="end" style=${{ fill: 'var(--ok)' }}>or more</text></g>`}
        ${i === 7 && html`<g><path d=${`M${X(SMED)} ${Y(25)}V160`} stroke="var(--fig-k)" strokeWidth="2" strokeDasharray="4 4" /><circle cx=${X(SMED)} cy=${Y(25)} r="7" fill="none" stroke="var(--fig-k)" strokeWidth="3" /></g>`}</svg>
      <div className="stv1-chips"><b>f</b>${SAL.f.map((f, j) => html`<span key=${j} className=${i === j + 1 ? 'stv1-on' : ''}>${f}</span>`)}<b>→ ${i > 5 ? SN : UP[up]}</b></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: one parameter, many statistics (60 viewers: our own numbers) ── */
  const VIEW = Array.from({ length: 60 }, (_, j) => (j * 37 + 11) % 60 < 36), PAR = VIEW.filter(Boolean).length / VIEW.length * 100;
  function PopSample({ ar }) {
    const [S, setS] = useState([[3, 8, 14, 21, 25, 32, 40, 47, 51, 58]]);
    const st = s => s.filter(j => VIEW[j]).length * 10, cur = S[0];
    const draw = () => { const a = VIEW.map((_, j) => j); for (let k = 0; k < 10; k++) { const r = k + Math.floor(Math.random() * (60 - k)); [a[k], a[r]] = [a[r], a[k]]; } setS([a.slice(0, 10)].concat(S).slice(0, 5)); };
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <svg className="stv1-svg" viewBox="0 0 320 122" role="img" aria-label="60 viewers; 10 of them are in the sample">${VIEW.map((v, j) => { const x = 20 + (j % 12) * 25.4, y = 14 + Math.floor(j / 12) * 23.5, on = cur.includes(j); return html`<g key=${j} opacity=${on ? 1 : .42}>${on && html`<circle cx=${x} cy=${y} r="11" fill="none" stroke="var(--fig-k)" strokeWidth="2.6" />`}<circle cx=${x} cy=${y} r="7" fill=${v ? 'var(--ok)' : 'var(--graphite)'} /></g>`; })}</svg>
      <div className="stv1-two"><div className="stv1-card"><small>Population: all 60</small><b>${PAR}% yes</b><small>parameter, fixed</small></div><div className="stv1-card stv1-on"><small>Sample: 10 circled</small><b>${st(cur)}% yes</b><small>statistic, it changes</small></div></div>
      <div className="stv1-chips"><button className="stv1-go" onClick=${draw}>New sample</button>${S.map((s, j) => html`<span key=${j} className=${j ? '' : 'stv1-on'}>${st(s)}%</span>`)}</div></div></div>
      <${Cap} en="Green = says yes. In real life we see only the circles, and <b>infer</b> the rest. (The 60 viewers are our example.)" ar="الأخضر قال أيوه. في الحقيقة إحنا بنشوف الدواير بس، و <b>بنستنتج</b> الباقي. (الـ 60 مشاهد مثال من عندنا.)" showAr=${ar} /></figure>`;
  }

  /* ── section 5: three questions climb the four levels ── */
  const LEV = ['Nominal', 'Ordinal', 'Interval', 'Ratio'];
  const IT = [['Eye color', 0, 'Blue, brown: only names.', 'أزرق وبني: مجرد أسماء.'], ['Religion', 0, 'Categories without any order.', 'فئات من غير أي ترتيب.'], ['Taste rank', 1, 'Rank 1 is before rank 2, but by how much? Nobody knows.', 'المركز الأول قبل التاني، بس بفرق قد إيه؟ محدش يعرف.'],
    ['Temp. in °F', 2, '80 is 10 more than 70, but 0 °F does not mean "no heat". ‡', 'درجة 80 أكتر من 70 بـ 10، بس صفر فهرنهايت مش معناه مفيش حرارة ‡.'], ['Salary', 3, 'A salary of 0 means no salary: a true zero. ‡', 'مرتب صفر معناه مفيش مرتب: صفر حقيقي ‡.'], ['Weight', 3, 'Weight 0 means no weight: a true zero. ‡', 'وزن صفر معناه مفيش وزن: صفر حقيقي ‡.']];
  function Levels({ ar }) {
    const [k, setK] = useState(2), [name, lv, en, a] = IT[k], Q = ['Is there an order?', 'Do differences have a meaning?', 'Does 0 mean "none"?'];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <${Tabs} n=${3} items=${IT.map(x => x[0])} v=${k} set=${setK} />
      ${Q.map((q, j) => html`<div key=${j} className=${'stv1-q' + (j > lv ? ' stv1-of' : '')}><span>${j + 1}. ${q}</span><b className=${j < lv ? 'stv1-y' : ''}>${j < lv ? 'Yes' : j === lv ? 'No' : '–'}</b></div>`)}
      <div className="stv1-lad">${LEV.map((l, j) => html`<div key=${l} className=${j === lv ? 'stv1-on' : j < lv ? 'stv1-in' : ''} style=${{ paddingBottom: 6 + j * 13 + 'px' }}>${l}</div>`)}</div></div></div>
      <${Cap} en=${`<b>${name}</b> is <b>${LEV[lv].toLowerCase()}</b>. ${en}`} ar=${`النتيجة <b>${LEV[lv].toLowerCase()}</b>. ${a}`} showAr=${ar} /></figure>`;
  }

  /* ── section 13: one table, two graphs ── */
  const COL = ['var(--fig-k)', 'var(--ok)', 'var(--pen)'];
  function BarPie({ ar }) {
    const [f, setF] = useState([10, 14, 6]), n = sum(f), N = ['Very', 'Somewhat', 'None'], mx = Math.max(...f, 1);
    const at = d => [246 + 58 * Math.sin(d * Math.PI / 180), 64 - 58 * Math.cos(d * Math.PI / 180)];
    let s = 0; const A = f.map(v => { const a = s, w = 360 * v / n; s += w; return [a, a + w]; });
    const set = (j, d) => setF(f.map((v, k) => k === j ? v + d : v));
    return html`<figure className="fig"><div className="fig-stage"><div className="stv1-w" dir="ltr">
      <svg className="stv1-svg" viewBox="0 0 320 128" role="img" aria-label=${`Bar chart with heights ${f.join(', ')} and the pie chart of the same table`}>
        ${f.map((v, j) => html`<g key=${j}><rect x=${20 + j * 48} y=${120 - 92 * v / mx} width="34" height=${92 * v / mx} fill=${COL[j]} /><text x=${37 + j * 48} y=${114 - 92 * v / mx} textAnchor="middle">${v}</text></g>`)}<path className="stv1-ax" d="M10 6V120H162" />
        ${A.map(([a, b], j) => f[j] === n ? html`<circle key=${j} cx="246" cy="64" r="58" fill=${COL[j]} />` : f[j] ? html`<path key=${j} d=${`M246 64L${at(a).join(' ')}A58 58 0 ${b - a > 180 ? 1 : 0} 1 ${at(b).join(' ')}Z`} fill=${COL[j]} stroke="var(--paper)" strokeWidth="2.5" />` : null)}</svg>
      ${N.map((x, j) => html`<div key=${x} className="stv1-row"><span><i style=${{ background: COL[j] }}></i>${x}</span><button aria-label=${'One less: ' + x} disabled=${f[j] === 0 || n === 1} onClick=${() => set(j, -1)}>−</button><b>${f[j]}</b><button aria-label=${'One more: ' + x} disabled=${f[j] > 29} onClick=${() => set(j, 1)}>+</button><span>${(100 * f[j] / n).toFixed(1)}%</span><b>${+(360 * f[j] / n).toFixed(1)}°</b></div>`)}</div></div>
      <${Cap} en=${`Angle = 360° × f / n. Here n = <b>${n}</b>. Change a frequency: the angles always add to 360°.`} ar=${`الزاوية هي 360 في التكرار النسبي، والعدد هنا <b>${n}</b>. غيّر أي تكرار: مجموع الزوايا دايمًا 360.`} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-raw-table': RawTable, 'st-stem-leaf': StemLeaf, 'st-hist-poly': HistPoly, 'st-ogive': Ogive, 'st-pop-sample': PopSample, 'st-levels': Levels, 'st-bar-pie': BarPie });
})();

/* ── part L2 ── */
// Statistics visuals, Lecture 2: slots for repeated trials, events of a die as sets, the long run, the 36 pairs of two dice, A or B in a deck, the contingency table,
// red balls added until one half. Every count, fraction and decimal is computed here from the lecture's own numbers; the long run is a seeded simulation of ours.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.stv2-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv2-w p{ margin:0; }
.stv2-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv2-svg text{ fill:var(--ink); font:600 15px var(--body); }
.stv2-svg text.stv2-mu{ fill:var(--graphite); } .stv2-svg text.stv2-k{ fill:var(--fig-k); font-weight:800; }
.stv2-tabs{ display:grid; gap:5px; margin-bottom:7px; }
.stv2-tabs button, .stv2-pm button, .stv2-go{ font:700 .82rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv2-tabs button[aria-pressed="true"], .stv2-go{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv2-pm{ display:grid; grid-template-columns:44px minmax(0,1fr) 44px; gap:6px; align-items:center; text-align:center; font-weight:700; margin:6px 0; } .stv2-pm button{ font-size:1.05rem; } .stv2-pm button:disabled{ opacity:.35; }
.stv2-out{ margin-top:8px !important; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 8px; text-align:center; font:700 .9rem/1.45 var(--mono); overflow-wrap:anywhere; }
.stv2-out b{ color:var(--fig-k); }
.stv2-g{ display:grid; gap:2px; } .stv2-g > *{ min-width:0; text-align:center; font:600 .76rem/1 var(--mono); border-radius:4px; }
.stv2-g button, .stv2-g .stv2-c{ height:25px; line-height:23px; padding:0; border:1px solid var(--line); background:var(--paper); color:var(--ink); transition:opacity .3s, background .3s; }
.stv2-g button{ cursor:pointer; }
.stv2-g .stv2-h{ line-height:25px; color:var(--graphite); font-weight:800; }
.stv2-g .stv2-on{ background:color-mix(in srgb, var(--fig-k) 32%, var(--paper)); border-color:var(--fig-k); font-weight:800; }
.stv2-g .stv2-b2{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); border-color:var(--ok); font-weight:800; }
.stv2-g .stv2-tw{ background:var(--fig-s); border-color:transparent; color:#fff; font-weight:800; }
.stv2-g .stv2-of{ opacity:.24; }
@media (prefers-reduced-motion: reduce){ .stv2-g > *{ transition:none !important; } }
.stv2-sl{ display:flex; gap:5px; align-items:center; justify-content:center; margin:2px 0 8px; } .stv2-sl span{ border:1.5px solid var(--fig-k); border-radius:8px; width:36px; text-align:center; background:var(--paper); padding:2px 0 3px; } .stv2-sl small{ display:block; font-size:.76rem; color:var(--graphite); } .stv2-sl b{ font-size:1.05rem; } .stv2-sl i{ font-style:normal; font-weight:800; font-size:1.05rem; color:var(--fig-k); white-space:nowrap; }
.stv2-ch{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; min-height:84px; align-content:flex-start; } .stv2-ch span{ border:1px solid var(--line); border-radius:5px; padding:2px 5px; font:600 .8rem/1.25 var(--mono); background:var(--paper); }
.stv2-dk > *{ font-size:.74rem; letter-spacing:-.04em; } .stv2-ct > *{ font-size:.8rem; } .stv2-ct .stv2-h{ font-family:var(--body); font-size:.76rem; letter-spacing:-.02em; }
.stv2-lg{ display:flex; gap:12px; justify-content:center; font-weight:600; } .stv2-lg i{ display:inline-block; width:11px; height:11px; border-radius:50%; margin-right:4px; }
`;
  if (!document.getElementById('stv2-css')) { const s = document.createElement('style'); s.id = 'stv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  const bd = s => `<bdi dir="ltr">${s}</bdi>`, gcd = (a, b) => b ? gcd(b, a % b) : a, R = n => Array.from({ length: n }, (_, j) => j);
  // n out of d: as counted, in lowest terms, as a decimal
  const dec = x => +x.toFixed(4) === +x.toFixed(10) ? '= ' + +x.toFixed(4) : '≈ ' + x.toFixed(4);
  const fr = (n, d) => { const g = gcd(n, d) || 1; return `${n}/${d}` + (n && n !== d && g > 1 ? ` = ${n / g}/${d / g}` : '') + ' ' + dec(n / d); };
  const Tabs = ({ n, items, v, set, label }) => html`<div className="stv2-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} aria-label=${label ? label + ' ' + x : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const PM = ({ v, set, lo, hi, what, children }) => html`<div className="stv2-pm"><button aria-label=${'Less: ' + what} disabled=${v <= lo} onClick=${() => set(v - 1)}>−</button><span>${children}</span><button aria-label=${'More: ' + what} disabled=${v >= hi} onClick=${() => set(v + 1)}>+</button></div>`;
  const Out = ({ s }) => html`<p className="stv2-out" dangerouslySetInnerHTML=${{ __html: s }}></p>`;
  const Fg = ({ children, cap, ar, steps, i, ctl }) => html`<figure className="fig"><div className="fig-stage"><div className="stv2-w" dir="ltr">${children}</div></div><${Cap} ...${cap || steps[i]} showAr=${ar} />${steps && html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}</figure>`;

  /* ── section 0: one slot for every trial, N ways in each ── */
  const TR = [['Coin', ['H', 'T'], 5], ['Employee', ['M', 'W'], 4], ['Die', ['1', '2', '3', '4', '5', '6'], 3]];
  function Slots({ ar }) {
    const [k, setK] = useState(0), [m0, setM] = useState(3), [, O, hi] = TR[k], m = Math.min(m0, hi), N = O.length, tot = N ** m;
    const nth = j => R(m).map(p => O[Math.floor(j / N ** (m - 1 - p)) % N]).join(k === 2 ? ',' : ''), show = tot <= 16 ? R(tot) : R(k === 2 ? 11 : 15);
    return html`<${Fg} ar=${ar} cap=${{ en: `Every trial has <b>${N}</b> results, so multiply ${N} once for each trial: <b>${N}<sup>${m}</sup> = ${tot}</b> outcomes.`, ar: `عدد نتايج كل محاولة <b>${N}</b>، فاضرب ${N} في نفسها مرة لكل محاولة: ${bd(`<b>${N}<sup>${m}</sup> = ${tot}</b>`)} نتيجة.` }}>
      <${Tabs} n=${3} items=${TR.map(x => x[0])} v=${k} set=${setK} />
      <${PM} v=${m} set=${setM} lo=${1} hi=${hi} what="trials">m = ${m} trial${m > 1 ? 's' : ''}</${PM}>
      <div className="stv2-sl">${R(m).map(p => html`<span key=${p}><small>${p + 1}</small><b>${N}</b></span>`)}<i>= ${tot}</i></div>
      <div className="stv2-ch">${show.map(j => html`<span key=${j}>${nth(j)}</span>`)}${tot > 16 && html`<span>...</span><span>${nth(tot - 1)}</span>`}</div></${Fg}>`;
  }

  /* ── section 6: events of one die as sets ── */
  const S6 = [1, 2, 3, 4, 5, 6], EV = [['Even', [2, 4, 6], 'More than 3', [4, 5, 6]], ['Even', [2, 4, 6], 'Odd', [1, 3, 5]], ['Get 1', [1], 'Get 2', [2]], ['Less than 4', [1, 2, 3], 'Odd', [1, 3, 5]]];
  const OPS = [['A', 'B', 'A ∩ B', 'A ∪ B', 'not A'], [(a) => a, (a, b) => b, (a, b) => a && b, (a, b) => a || b, a => !a]];
  const SAY = [['The event A alone.', 'الحدث A لوحده.'], ['The event B alone.', 'الحدث B لوحده.'], ['<b>and</b>: the outcomes in both circles.', 'كلمة <b>and</b>: النتايج اللي في الدايرتين مع بعض.'], ['<b>or</b>: everything inside the two circles, each outcome once.', 'كلمة <b>or</b>: كل اللي جوه الدايرتين، وكل نتيجة مرة واحدة.'], ['The <b>complement</b>: everything in S outside A.', 'الـ <b>complement</b>: كل اللي في S بره A.']];
  let uid = 0;
  function Sets({ ar }) {
    const [k, setK] = useState(0), [o, setO] = useState(2), [cid] = useState(() => 'stv2-cp' + (++uid)), [na, A, nb, B] = EV[k];
    const a = x => A.includes(x), b = x => B.includes(x), hit = S6.filter(x => OPS[1][o](a(x), b(x))), both = S6.filter(x => a(x) && b(x)), all = S6.filter(x => a(x) || b(x));
    const xa = both.length ? 122 : 86, xb = both.length ? 198 : 234, cy = 82, r = 58;
    const at = {}, put = (L, cx) => L.forEach((x, j) => { at[x] = [cx, cy + (j - (L.length - 1) / 2) * 32 + 5]; });
    put(A.filter(x => !b(x)), both.length ? xa - 26 : xa); put(B.filter(x => !a(x)), both.length ? xb + 26 : xb); put(both, 160);
    S6.filter(x => !a(x) && !b(x)).forEach((x, j) => { at[x] = both.length ? [j % 2 ? 294 : 26, 146] : [70 + j * 60, 156]; });
    const on = 'color-mix(in srgb, var(--fig-k) 34%, var(--paper))', cir = x => html`<circle cx=${x} cy=${cy} r=${r} />`;
    const ex = both.length ? ['A and B share outcomes: <b>not</b> mutually exclusive.', 'بين A و B نتايج مشتركة، يبقى <b>مش</b> mutually exclusive.'] : all.length === 6 ? ['A and B: nothing in common and nothing left out: mutually exclusive <b>and</b> complementary.', 'بين A و B مافيش مشترك ومافيش حاجة بره: mutually exclusive <b>وكمان</b> complement لبعض.'] : ['A and B: nothing in common, so mutually exclusive, but <b>not</b> complementary.', 'بين A و B مافيش مشترك: mutually exclusive، بس <b>مش</b> complement لبعض.'];
    return html`<${Fg} ar=${ar} cap=${{ en: SAY[o][0] + ' ' + ex[0], ar: SAY[o][1] + ' ' + ex[1] }}>
      <${Tabs} n=${2} items=${EV.map(e => e[0] + ' / ' + e[2])} v=${k} set=${setK} />
      <svg className="stv2-svg" viewBox="0 0 320 168" role="img" aria-label=${`Die: A is ${na}, B is ${nb}, ${OPS[0][o]} holds ${hit.join(', ') || 'nothing'}`}>
        <defs><clipPath id=${cid}>${cir(xa)}</clipPath></defs>
        <rect x="2" y="2" width="316" height="164" rx="8" fill=${o === 4 ? on : 'var(--paper)'} stroke="var(--graphite)" strokeWidth="1.6" />
        <g fill=${o === 0 || o === 3 ? on : 'var(--paper)'}>${o !== 1 && cir(xa)}</g><g fill=${on}>${(o === 1 || o === 3) && cir(xb)}</g>
        ${o === 2 && html`<g fill=${on} clipPath=${`url(#${cid})`}>${cir(xb)}</g>`}
        <g fill="none" stroke="var(--fig-k)" strokeWidth="2.4">${cir(xa)}</g><g fill="none" stroke="var(--ok)" strokeWidth="2.4">${cir(xb)}</g>
        <text x="10" y="21" className="stv2-mu">S</text><text x=${xa - 48} y="24" textAnchor="middle" className="stv2-k">A</text><text x=${xb + 48} y="24" textAnchor="middle" style=${{ fill: 'var(--ok)' }}>B</text>
        ${S6.map(x => html`<text key=${x} x=${at[x][0]} y=${at[x][1]} textAnchor="middle" style=${{ fontSize: '18px', fontWeight: 800, opacity: hit.includes(x) ? 1 : .45 }}>${x}</text>`)}</svg>
      <div style=${{ height: '7px' }}></div><${Tabs} n=${5} items=${OPS[0]} v=${o} set=${setO} />
      <${Out} s=${`${OPS[0][o]} = {${hit.join(', ')}}<br/><b>P = ${fr(hit.length, 6)}</b>`} /></${Fg}>`;
  }

  /* ── section 4: the relative frequency settles (seeded, so everybody sees the same run first) ── */
  const rnd = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const LR = [['Coin: heads', 2, '1/2'], ['Die: a six', 6, '1/6']], AT = [10, 50, 200, 1000];
  function LongRun({ ar }) {
    const [k, setK] = useState(0), [seed, setSeed] = useState(5), [, d, name] = LR[k], p = 1 / d;
    const run = (() => { const g = rnd(seed * 7919 + k), out = []; let c = 0; for (let j = 1; j <= 1000; j++) { if (Math.floor(g() * d) === 0) c++; out.push(c); } return out; })();
    const steps = AT.map((n, j) => ({ en: `${n} trials: relative frequency <b>${run[n - 1]}/${n} = ${+(run[n - 1] / n).toFixed(3)}</b>.` + (j === 3 ? ' More trials, closer to the theory: the <b>law of large numbers</b>.' : ` The theory says ${name}.`), ar: `بعد ${n} محاولة، النسبة ${bd(`<b>${run[n - 1]}/${n} = ${+(run[n - 1] / n).toFixed(3)}</b>`)}.` + (j === 3 ? ' كل ما كررت أكتر قربت من النظري: ده الـ <b>law of large numbers</b>.' : ` والنظري ${bd(name)}.`) }));
    const [i, ctl] = useSteps(4, 3200), n = AT[i], X = j => 36 + 276 * Math.log10(j) / 3, Y = v => 150 - 136 * v;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tabs} n=${2} items=${LR.map(x => x[0])} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <svg className="stv2-svg" viewBox="0 0 320 172" role="img" aria-label=${`Relative frequency after ${n} trials: ${(run[n - 1] / n).toFixed(3)}`}>
        <path d="M36 10V150H314" fill="none" stroke="var(--graphite)" strokeWidth="1.6" />${[0, .5, 1].map(v => html`<text key=${v} className="stv2-mu" x="30" y=${Y(v) + 5} textAnchor="end">${v}</text>`)}
        ${[1, 10, 100, 1000].map(v => html`<text key=${v} className="stv2-mu" x=${v === 1000 ? 316 : X(v)} y="168" textAnchor=${v === 1000 ? 'end' : 'middle'}>${v}</text>`)}
        <path d=${`M36 ${Y(p)}H314`} stroke="var(--ok)" strokeWidth="2.4" strokeDasharray="6 4" /><text x="312" y=${Y(p) - 26} textAnchor="end" style=${{ fill: 'var(--ok)' }}>theory ${name}</text>
        <path d=${'M' + run.slice(0, n).map((c, j) => X(j + 1).toFixed(1) + ' ' + Y(c / (j + 1)).toFixed(1)).join('L')} fill="none" stroke="var(--fig-k)" strokeWidth="2.6" strokeLinejoin="round" /><circle cx=${X(n)} cy=${Y(run[n - 1] / n)} r="5.5" fill="var(--pen)" /></svg>
      <div style=${{ textAlign: 'center', marginTop: '5px' }}><button className="stv2-go" style=${{ padding: '4px 14px' }} onClick=${() => { setSeed(seed + 1); ctl.go(3); }}>Another run</button></div></${Fg}>`;
  }

  /* ── section 8: the 36 pairs; tap a rule or build your own event ── */
  const PAIRS = R(36).map(j => [Math.floor(j / 6) + 1, j % 6 + 1]), prime = n => n > 1 && R(n).slice(2).every(d => n % d);
  const DE = [['Sum', null], ['5 or 11', (a, b) => a + b === 5 || a + b === 11], ['E and O', (a, b) => a % 2 === 0 && b % 2 === 1], ['E or O', (a, b) => a % 2 === 0 || b % 2 === 1], ['Doubles', (a, b) => a === b], ['Prime sum', (a, b) => prime(a + b)]];
  const DS = [null, ['The two sums never happen together, so their counts just add.', 'المجموعين مستحيل يحصلوا مع بعض، فاجمع العددين.'], ['E = first die even, O = second die odd. <b>And</b>: 3 rows × 3 columns.', 'الحدث E الأول زوجي و O التاني فردي. ومع <b>and</b>: 3 صفوف في 3 أعمدة.'], ['<b>Or</b>: 18 + 18 − 9, because the 9 common pairs were counted twice.', 'مع <b>or</b>: ' + bd('18 + 18 − 9') + ' لأن الـ 9 المشتركين اتعدوا مرتين.'], ['Both dice show the same number: the diagonal.', 'الزهرين نفس الرقم: القطر.'], ['The sum is 2, 3, 5, 7 or 11.', 'المجموع 2 أو 3 أو 5 أو 7 أو 11.']];
  function DiceGrid({ ar }) {
    const [k, setK] = useState(0), [s, setS] = useState(9), [mine, setMine] = useState([]), own = k === 6;
    const hit = PAIRS.map(([a, b], j) => own ? mine.includes(j) : k ? DE[k][1](a, b) : a + b === s), n = hit.filter(Boolean).length;
    const tap = j => { const base = own ? mine : R(36).filter(q => hit[q]); setMine(base.includes(j) ? base.filter(q => q !== j) : base.concat(j)); setK(6); };
    const cap = own ? { en: 'Your own event: tap pairs to add or remove them.', ar: 'الحدث بتاعك إنت: دوس على أي زوج تضيفه أو تشيله.' } : k ? { en: DS[k][0], ar: DS[k][1] } : { en: `Sum = ${s}: <b>${n}</b> ${n > 1 ? 'pairs' : 'pair'}. Row = first die, column = second die.`, ar: `المجموع ${s} ليه <b>${n}</b> من الـ 36. الصف هو الزهر الأول والعمود هو التاني.` };
    return html`<${Fg} ar=${ar} cap=${cap}>
      <${Tabs} n=${3} items=${DE.map(x => x[0])} v=${k} set=${setK} />
      ${k === 0 && html`<${PM} v=${s} set=${setS} lo=${2} hi=${12} what="sum">Sum = ${s}</${PM}>`}
      <div className="stv2-g" style=${{ gridTemplateColumns: '20px repeat(6, minmax(0,1fr))' }}><span></span>${S6.map(c => html`<span key=${c} className="stv2-h">${c}</span>`)}
        ${S6.map(r => [html`<span key=${'h' + r} className="stv2-h">${r}</span>`].concat(S6.map(c => { const j = (r - 1) * 6 + c - 1; return html`<button key=${r + '-' + c} className=${hit[j] ? 'stv2-on' : ''} aria-pressed=${String(!!hit[j])} aria-label=${`First ${r}, second ${c}`} onClick=${() => tap(j)}>${r},${c}</button>`; })))}</div>
      <${Out} s=${`<b>P = ${fr(n, 36)}</b>`} /></${Fg}>`;
  }

  /* ── section 7: A or B in the deck, the common cards are counted twice ── */
  const SU = [['♠', 0], ['♥', 1], ['♦', 1], ['♣', 0]], RK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], DECK = R(52).map(j => [Math.floor(j / 13), RK[j % 13]]);
  const face = r => 'JQK'.includes(r), CQ = [['jack', c => c[1] === 'J', 'spade', c => c[0] === 0], ['jack', c => c[1] === 'J', 'ace', c => c[1] === 'A'], ['heart', c => c[0] === 1, 'face card', c => face(c[1])], ['king', c => c[1] === 'K', 'queen', c => c[1] === 'Q']];
  function Cards({ ar }) {
    const [k, setK] = useState(2), [na, fa, nb, fb] = CQ[k], a = DECK.filter(fa).length, b = DECK.filter(fb).length, c = DECK.filter(x => fa(x) && fb(x)).length, u = DECK.filter(x => fa(x) || fb(x)).length;
    const steps = [{ en: 'The whole deck: <b>52</b> cards, 4 suits of 13.', ar: 'الكوتشينة كلها <b>52</b> كارت: 4 أنواع وكل نوع 13.' }, { en: `Count every <b>${na}</b>: ${a}.`, ar: `عِد كل <b>${na}</b>: طلعوا ${a}.` }, { en: `Now count every <b>${nb}</b>: ${b}.`, ar: `دلوقتي عِد كل <b>${nb}</b>: طلعوا ${b}.` },
      c ? { en: `The dark cards are both, so they were counted <b>twice</b>: ${c}.`, ar: `الكروت الغامقة فيها الصفتين، يعني اتعدت <b>مرتين</b>: ${c}.` } : { en: 'No card is both: <b>mutually exclusive</b>, nothing to subtract.', ar: 'مافيش كارت فيه الصفتين: <b>mutually exclusive</b>، مفيش حاجة تتطرح.' },
      { en: `${na} <b>or</b> ${nb}: ${a} + ${b} − ${c} = <b>${u}</b> cards.`, ar: `الناتج: ${bd(`${a} + ${b} − ${c} = <b>${u}</b>`)} كارت.` }];
    const [i, ctl] = useSteps(5, 2600), cls = x => { const A = i > 0 && fa(x), B = i > 1 && fb(x); return A && B ? 'stv2-tw' : A ? 'stv2-on' : B ? 'stv2-b2' : i > 3 ? 'stv2-of' : ''; };
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tabs} n=${2} items=${CQ.map(q => q[0] + ' or ' + q[2])} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv2-g stv2-dk" style=${{ gridTemplateColumns: '15px repeat(13, minmax(0,1fr))' }}>${SU.map(([s, red], r) => [html`<span key=${s} className="stv2-h" style=${{ color: red ? 'var(--pen)' : 'var(--ink)' }}>${s}</span>`].concat(DECK.slice(r * 13, r * 13 + 13).map(x => html`<span key=${s + x[1]} className=${'stv2-c ' + cls(x)}>${x[1]}</span>`)))}</div>
      <${Out} s=${i === 0 ? 'n(S) = 52' : i === 1 ? `${a}/52` : i < 4 ? `${a}/52 + ${b}/52${i === 3 ? ` − <b>${c}/52</b>` : ''}` : `${a}/52 + ${b}/52 − ${c}/52<br/><b>= ${fr(u, 52)}</b>`} /></${Fg}>`;
  }

  /* ── section 10: 160 defective motors; tap a cell, choose the question ── */
  const MT = [[23, 13, 12, 14], [25, 15, 18, 12], [5, 11, 10, 2]], MC = ['Misal.', 'Miss.', 'Meas.', 'Other'], MF = ['misaligned', 'missing component', 'measurement', 'other'], sum = a => a.reduce((x, y) => x + y, 0), RT = MT.map(sum), CT = R(4).map(c => sum(MT.map(r => r[c]))), GT = sum(RT);
  function CTable({ ar }) {
    const [m, setM] = useState(3), [[r, c], setRC] = useState([0, 0]), v = MT[r][c], or = RT[r] + CT[c] - v;
    const cls = (i, j) => m === 0 ? (i === r && j === 4 ? 'stv2-tw' : '') : m === 1 ? (i === 3 && j === c ? 'stv2-tw' : '') : m === 2 ? (i === r && j === c ? 'stv2-tw' : '') : i === r && j === c ? 'stv2-tw' : i === r ? 'stv2-on' : j === c && i < 4 ? 'stv2-b2' : '';
    const cap = [{ en: `<b>Marginal</b>: shift ${r + 1} alone. Use its edge total.`, ar: `سؤال <b>marginal</b>: صف shift ${r + 1} لوحده. خد المجموع اللي على الطرف.` }, { en: `<b>Marginal</b>: ${MF[c]} alone. Use the total at the bottom.`, ar: `سؤال <b>marginal</b>: عيب ${MF[c]} لوحده. خد المجموع اللي تحت.` }, { en: `<b>Joint</b>: shift ${r + 1} <b>and</b> ${MF[c]}. Use the inside cell.`, ar: `سؤال <b>joint</b>: من shift ${r + 1} <b>وكمان</b> ${MF[c]}. خد الخانة اللي جوه.` }, { en: `Shift ${r + 1} <b>or</b> ${MF[c]}: the dark cell is in both totals, so subtract it once.`, ar: `سؤال <b>or</b>: الخانة الغامقة موجودة في المجموعين، فاطرحها مرة.` }][m];
    const cell = (x, i, j) => i < 3 && j < 4 ? html`<button key=${i + '-' + j} className=${cls(i, j)} aria-label=${`Shift ${i + 1}, ${MF[j]}: ${x}`} onClick=${() => setRC([i, j])}>${x}</button>` : html`<span key=${i + '-' + j} className=${'stv2-c ' + cls(i, j)}>${x}</span>`;
    return html`<${Fg} ar=${ar} cap=${cap}>
      <${Tabs} n=${4} items=${['Row', 'Column', 'And', 'Or']} v=${m} set=${setM} />
      <div className="stv2-g stv2-ct" style=${{ gridTemplateColumns: '40px repeat(5, minmax(0,1fr))' }}><span className="stv2-h">Shift</span>${MC.concat('Total').map(x => html`<span key=${x} className="stv2-h">${x}</span>`)}
        ${MT.concat([CT]).map((row, i) => [html`<span key=${'h' + i} className="stv2-h">${i < 3 ? i + 1 : 'Total'}</span>`].concat(row.concat(i < 3 ? RT[i] : GT).map((x, j) => cell(x, i, j))))}</div>
      <${Out} s=${m === 3 ? `(${RT[r]} + ${CT[c]} − ${v}) / ${GT}<br/><b>= ${fr(or, GT)}</b>` : `<b>${fr([RT[r], CT[c], v][m], GT)}</b>`} /></${Fg}>`;
  }

  /* ── section 12: red balls are added until P(red) is one half ── */
  const BG = [18, 13, 9], BC = ['#D64545', '#3B6FD4', '#D9A400'];
  function AddBalls({ ar }) {
    const [x, setX] = useState(0), n = sum(BG) + x, red = BG[0] + x, done = red * 2 === n, L = R(BG[0]).map(() => 0).concat(R(BG[1]).map(() => 1), R(BG[2]).map(() => 2), R(x).map(() => 0));
    return html`<${Fg} ar=${ar} cap=${done ? { en: `<b>x = ${x}</b>. Exactly half are red. The total is now ${n}, so P(yellow) = ${BG[2]}/${n}.`, ar: `عند <b>${x}</b> كور بقى النص أحمر بالظبط. والإجمالي بقى ${n}، يبقى احتمال الأصفر ${bd(BG[2] + '/' + n)}.` } : { en: `Add red balls until P(red) = 1/2. Now ${red} of ${n}: ${red * 2 < n ? 'still less than half' : 'more than half'}.`, ar: `زوّد كور حمرا لحد ما احتمال الأحمر يبقى نص. دلوقتي ${red} من ${n}: ${red * 2 < n ? 'لسه أقل من النص' : 'أكتر من النص'}.` }}>
      <svg className="stv2-svg" viewBox="0 0 320 112" role="img" aria-label=${`${red} red, ${BG[1]} blue and ${BG[2]} yellow balls`}>${L.map((c, j) => { const X = 18 + (j % 12) * 25.8, Y = 13 + Math.floor(j / 12) * 23; return html`<g key=${j}><circle cx=${X} cy=${Y} r="9" fill=${BC[c]} />${j >= 40 && html`<path d=${`M${X - 4} ${Y}h8M${X} ${Y - 4}v8`} stroke="var(--paper)" strokeWidth="2.4" />`}</g>`; })}</svg>
      <div className="stv2-lg">${['red', 'blue', 'yellow'].map((w, j) => html`<span key=${w}><i style=${{ background: BC[j] }}></i>${w} ${j ? BG[j] : red}</span>`)}</div>
      <${PM} v=${x} set=${setX} lo=${0} hi=${10} what="red balls">x = ${x}</${PM}>
      <${Out} s=${`P(red) = (18 + ${x}) / (40 + ${x})<br/><b>= ${fr(red, n)}</b>${done ? ' ✓' : ''}`} /></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-slots': Slots, 'st-sets': Sets, 'st-longrun': LongRun, 'st-dice-grid': DiceGrid, 'st-cards': Cards, 'st-ctable': CTable, 'st-add-balls': AddBalls });
})();

/* ── part L3 ── */
// Statistics visuals, Lecture 3: a table that shrinks to its known row, two dice with a condition and the independence test, P(A|B) against P(B|A), two draws with and without
// replacement, the Bayes tree branch by branch, Bayes with 100 squares. Every probability is computed here from the lecture's own numbers.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.stv3-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv3-w p{ margin:0; }
.stv3-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv3-svg text{ fill:var(--ink); font:600 15px var(--body); }
.stv3-svg text.stv3-mu{ fill:var(--graphite); } .stv3-svg text.stv3-k{ fill:var(--fig-k); font-weight:800; }
.stv3-tabs{ display:grid; gap:5px; margin-bottom:7px; }
.stv3-tabs button, .stv3-pm button, .stv3-go{ font:700 .82rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv3-tabs button[aria-pressed="true"], .stv3-go{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv3-pm{ display:grid; grid-template-columns:44px minmax(0,1fr) 44px; gap:6px; align-items:center; text-align:center; font-weight:700; margin:6px 0; } .stv3-pm button{ font-size:1.05rem; } .stv3-pm button:disabled{ opacity:.35; }
.stv3-out{ margin-top:8px !important; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 8px; text-align:center; font:700 .9rem/1.45 var(--mono); overflow-wrap:anywhere; }
.stv3-out b{ color:var(--fig-k); }
.stv3-g{ display:grid; gap:2px; } .stv3-g > *{ min-width:0; text-align:center; font:600 .76rem/1 var(--mono); border-radius:4px; }
.stv3-g button, .stv3-g .stv3-c{ height:25px; line-height:23px; padding:0; border:1px solid var(--line); background:var(--paper); color:var(--ink); transition:opacity .3s, background .3s; }
.stv3-g button{ cursor:pointer; }
.stv3-g .stv3-h{ line-height:25px; color:var(--graphite); font-weight:800; }
.stv3-g .stv3-on{ background:color-mix(in srgb, var(--fig-k) 32%, var(--paper)); border-color:var(--fig-k); font-weight:800; }
.stv3-g .stv3-b2{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); border-color:var(--ok); font-weight:800; }
.stv3-g .stv3-tw{ background:var(--fig-s); border-color:transparent; color:#fff; font-weight:800; }
.stv3-g .stv3-of{ opacity:.24; }
@media (prefers-reduced-motion: reduce){ .stv3-g > *{ transition:none !important; } }
.stv3-bt > *{ font-size:.86rem; } .stv3-g.stv3-bt .stv3-c{ height:29px; line-height:27px; } .stv3-g.stv3-bt .stv3-h{ line-height:29px; font-family:var(--body); font-size:.82rem; } .stv3-g .stv3-x{ text-decoration:line-through; opacity:.4; }
.stv3-lb{ font-weight:700; margin:0 0 4px !important; color:var(--graphite); font-size:.82rem; }
.stv3-bag{ display:flex; flex-wrap:wrap; gap:5px; justify-content:center; border:2px solid var(--line); border-top:0; border-radius:0 0 18px 18px; padding:8px 10px; max-width:220px; margin:0 auto; background:var(--paper); }
.stv3-bag i, .stv3-dr i{ display:inline-block; width:24px; height:24px; border-radius:50%; transition:opacity .4s; } .stv3-bag i.stv3-go2{ opacity:.13; }
.stv3-dr{ display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:8px; } .stv3-dr div{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 6px; text-align:center; min-height:62px; font-weight:700; } .stv3-dr div.stv3-now{ border-color:var(--fig-k); } .stv3-dr small{ display:block; font-size:.78rem; color:var(--graphite); font-weight:600; } .stv3-dr div i{ width:18px; height:18px; vertical-align:-4px; margin-right:6px; }
.stv3-hd{ display:grid; grid-template-columns:repeat(20, minmax(0,1fr)); gap:3px; } .stv3-hd i{ display:block; aspect-ratio:1; border-radius:3px; border:2px solid var(--line); background:var(--paper); transition:opacity .4s, background .4s; }
.stv3-ky{ display:flex; gap:4px 12px; flex-wrap:wrap; justify-content:center; margin-top:8px; font-weight:600; min-height:40px; align-content:flex-start; } .stv3-ky i{ display:inline-block; width:12px; height:12px; border-radius:3px; margin-right:4px; border:2px solid var(--line); vertical-align:-1px; }
`;
  if (!document.getElementById('stv3-css')) { const s = document.createElement('style'); s.id = 'stv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const bd = s => `<bdi dir="ltr">${s}</bdi>`, gcd = (a, b) => b ? gcd(b, a % b) : a, R = n => Array.from({ length: n }, (_, j) => j);
  // n out of d: as counted, in lowest terms, as a decimal
  const dec = x => +x.toFixed(4) === +x.toFixed(10) ? '= ' + +x.toFixed(4) : '≈ ' + x.toFixed(4);
  const fr = (n, d) => { const g = gcd(n, d) || 1; return `${n}/${d}` + (n && n !== d && g > 1 ? ` = ${n / g}/${d / g}` : '') + ' ' + dec(n / d); };
  const Tabs = ({ n, items, v, set, label }) => html`<div className="stv3-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} aria-label=${label ? label + ' ' + x : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const PM = ({ v, set, lo, hi, what, children }) => html`<div className="stv3-pm"><button aria-label=${'Less: ' + what} disabled=${v <= lo} onClick=${() => set(v - 1)}>−</button><span>${children}</span><button aria-label=${'More: ' + what} disabled=${v >= hi} onClick=${() => set(v + 1)}>+</button></div>`;
  const Out = ({ s }) => html`<p className="stv3-out" dangerouslySetInnerHTML=${{ __html: s }}></p>`;
  const Fg = ({ children, cap, ar, steps, i, ctl }) => html`<figure className="fig"><div className="fig-stage"><div className="stv3-w" dir="ltr">${children}</div></div><${Cap} ...${cap || steps[i]} showAr=${ar} />${steps && html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}</figure>`;

  /* ── section 2: the known event is the new total ── */
  const BL = [[30, 20, 17], [15, 10, 8]], sum = a => a.reduce((x, y) => x + y, 0), BR = BL.map(sum), BC = R(3).map(c => BL[0][c] + BL[1][c]), BT = sum(BR), NM = ['Male', 'Female', 'A', 'B', 'O'], TOT = BR.concat(BC);
  function Shrink({ ar }) {
    const [g, setG] = useState(0), [w0, setW] = useState(2), row = g < 2, opts = row ? [2, 3, 4] : [0, 1], w = opts.includes(w0) ? w0 : opts[0], r = row ? g : w, c = (row ? w : g) - 2, v = BL[r][c], plain = TOT[w];
    const cell = (i, j) => { const x = i < 2 ? (j < 3 ? BL[i][j] : BR[i]) : j < 3 ? BC[j] : BT, inG = row ? i === g : j === g - 2, hit = i === r && j === c, tot = row ? i === g && j === 3 : i === 2 && j === g - 2;
      return html`<span key=${i + '-' + j} className=${'stv3-c ' + (hit ? 'stv3-tw' : tot ? 'stv3-b2' : inG ? 'stv3-on' : i === 2 && j === 3 ? 'stv3-x' : 'stv3-of')}>${x}</span>`; };
    return html`<${Fg} ar=${ar} cap=${{ en: `Only the ${TOT[g]} ${row ? NM[g].toLowerCase() + ' patients' : 'patients of group ' + NM[g]} are left, so divide by <b>${TOT[g]}</b>, not by ${BT}.`, ar: `بعد الشرط فاضل <b>${TOT[g]}</b> مريض بس، فاقسم على ${TOT[g]} مش على ${BT}.` }}>
      <p className="stv3-lb">We know (after the bar):</p><${Tabs} n=${5} label="Given" items=${NM} v=${g} set=${setG} />
      <div className="stv3-g stv3-bt" style=${{ gridTemplateColumns: '58px repeat(4, minmax(0,1fr))' }}><span></span>${['A', 'B', 'O', 'Total'].map(x => html`<span key=${x} className="stv3-h">${x}</span>`)}${[0, 1, 2].map(i => [html`<span key=${'h' + i} className="stv3-h">${['Male', 'Female', 'Total'][i]}</span>`].concat(R(4).map(j => cell(i, j))))}</div>
      <p className="stv3-lb" style=${{ marginTop: '7px' }}>We want (before the bar):</p><${Tabs} n=${opts.length} label="Wanted" items=${opts.map(j => NM[j])} v=${opts.indexOf(w)} set=${j => setW(opts[j])} />
      <${Out} s=${`<b>P(${NM[w]} | ${NM[g]}) = ${fr(v, TOT[g])}</b><br/>P(${NM[w]}) = ${fr(plain, BT)}`} /></${Fg}>`;
  }

  /* ── sections 1 and 5: two dice, the first one is even ── */
  const PAIRS = R(36).map(j => [Math.floor(j / 6) + 1, j % 6 + 1]), WB = [['Sum = 8', (a, b) => a + b === 8], ['Sum = 7', (a, b) => a + b === 7], ['Second odd', (a, b) => b % 2 === 1], ['First is 5', a => a === 5]];
  function DiceGiven({ ar }) {
    const [k, setK] = useState(0), [nm, f] = WB[k], A = PAIRS.map(([a]) => a % 2 === 0), B = PAIRS.map(([a, b]) => f(a, b)), nA = A.filter(Boolean).length, nB = B.filter(Boolean).length, nAB = B.filter((x, j) => x && A[j]).length, ind = nAB * 36 === nA * nB;
    const gone = PAIRS.filter((_, j) => B[j] && !A[j]).map(p => `(${p})`);
    const steps = [{ en: `B = "${nm}": <b>${nB}</b> of the 36 pairs.`, ar: `الحدث B هو ${bd(nm)}: ليه <b>${nB}</b> من الـ 36 زوج.` }, { en: `We learn A: the <b>first die is even</b>. Only ${nA} pairs are left.`, ar: `عرفنا A: <b>الزهر الأول زوجي</b>. فاضل ${nA} زوج بس.` }, { en: `Inside them B has <b>${nAB}</b>.` + (gone.length && gone.length < 4 ? ` Gone: ${gone.join(' ')}.` : ''), ar: `جواهم الحدث B ليه <b>${nAB}</b>.` + (gone.length && gone.length < 4 ? ` واللي اتشال: ${bd(gone.join(' '))}.` : '') },
      ind ? { en: 'The condition changed nothing: A and B are <b>independent</b>.', ar: 'الشرط ماغيرش حاجة: الحدثين <b>independent</b>.' } : { en: 'The probability changed: A and B are <b>dependent</b>.' + (nAB ? '' : ' They are mutually exclusive.'), ar: 'الاحتمال اتغير: الحدثين <b>dependent</b>.' + (nAB ? '' : ' ودول mutually exclusive.') }];
    const [i, ctl] = useSteps(4, 3000);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tabs} n=${2} items=${WB.map(x => x[0])} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv3-g" style=${{ gridTemplateColumns: '20px repeat(6, minmax(0,1fr))' }}>${R(6).map(r => [html`<span key=${'h' + r} className="stv3-h">${r + 1}</span>`].concat(R(6).map(c => { const j = r * 6 + c; return html`<span key=${j} className=${'stv3-c ' + (i > 0 && !A[j] ? 'stv3-of' : B[j] ? 'stv3-tw' : i > 0 ? 'stv3-on' : '')}>${r + 1},${c + 1}</span>`; })))}</div>
      <${Out} s=${`P(B) = ${fr(nB, 36)}<br/><b>${i < 2 ? (i ? 'P(B|A) = ? / ' + nA : '&nbsp;') : 'P(B|A) = ' + fr(nAB, nA)}</b>`} /></${Fg}>`;
  }

  /* ── section 1: same top, two bottoms ── */
  const VN = [160, 40, 60], VS = 400;
  function TwoBars({ ar }) {
    const [k, setK] = useState(0), M = VN[0] + VN[1], S = VN[1] + VN[2], on = 'color-mix(in srgb, var(--fig-k) 34%, var(--paper))', both = 'var(--fig-s)';
    return html`<${Fg} ar=${ar} cap=${k ? { en: `We know <b>M</b>: the big circle is the whole world, ${M} persons. S is ${VN[1]} of them.`, ar: `عارفين <b>M</b>: الدايرة الكبيرة بقت هي العالم كله، ${M} شخص، و S منهم ${VN[1]}.` } : { en: `We know <b>S</b>: the small circle is the whole world, ${S} persons. M is ${VN[1]} of them.`, ar: `عارفين <b>S</b>: الدايرة الصغيرة بقت هي العالم كله، ${S} شخص، و M منهم ${VN[1]}.` }}>
      <${Tabs} n=${2} items=${['P(M | S)', 'P(S | M)']} v=${k} set=${setK} />
      <svg className="stv3-svg" viewBox="0 0 320 172" role="img" aria-label=${`M only ${VN[0]}, both ${VN[1]}, S only ${VN[2]}, outside ${VS - sum(VN)}`}>
        <rect x="2" y="2" width="316" height="168" rx="8" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="1.6" />
        <circle cx=${k ? 122 : 222} cy="86" r=${k ? 76 : 54} fill=${on} />
        <defs><clipPath id="stv3-lens"><circle cx="122" cy="86" r="76" /></clipPath></defs><circle cx="222" cy="86" r="54" fill=${both} clipPath="url(#stv3-lens)" />
        <circle cx="122" cy="86" r="76" fill="none" stroke="var(--fig-k)" strokeWidth="2.4" opacity=${k ? 1 : .4} /><circle cx="222" cy="86" r="54" fill="none" stroke="var(--ok)" strokeWidth="2.4" opacity=${k ? .4 : 1} />
        <text x="96" y="92" textAnchor="middle" opacity=${k ? 1 : .45}>${VN[0]}</text><text x="183" y="92" textAnchor="middle" style=${{ fill: '#fff', fontWeight: 800 }}>${VN[1]}</text><text x="240" y="92" textAnchor="middle" opacity=${k ? .45 : 1}>${VN[2]}</text><text x="296" y="158" textAnchor="middle" opacity=".45">${VS - sum(VN)}</text>
        <text x="96" y="36" className="stv3-k" textAnchor="middle">M</text><text x="236" y="54" textAnchor="middle" style=${{ fill: 'var(--ok)', fontWeight: 800 }}>S</text></svg>
      <${Out} s=${`P(both) / P(${k ? 'M' : 'S'})<br/><b>${VN[1]} / ${k ? M : S} ${dec(VN[1] / (k ? M : S))}</b>`} /></${Fg}>`;
  }

  /* ── section 4: two red balls, with and without replacement ── */
  const RED = 5, BLUE = 4, CR = '#D64545', CB = '#3B6FD4';
  function Draw({ ar }) {
    const [k, setK] = useState(0), n = RED + BLUE, r2 = k ? RED : RED - 1, n2 = k ? n : n - 1;
    const steps = [{ en: `${RED} red and ${BLUE} blue balls. We want <b>both</b> draws red.`, ar: `عندنا ${RED} حمر و ${BLUE} زرق، وعايزين <b>الاتنين</b> حمر.` }, { en: `First draw, red: <b>${RED}/${n}</b>.`, ar: `السحبة الأولى حمرا: ${bd(`<b>${RED}/${n}</b>`)}.` }, k ? { en: 'We <b>put it back</b>: the bag is the same as before.', ar: '<b>رجّعنا</b> الكورة: الصندوق زي ما كان.' } : { en: `We <b>keep it out</b>: ${r2} red are left, ${n2} balls in all.`, ar: `الكورة <b>مارجعتش</b>: فاضل ${r2} حمر من ${n2} كور.` }, { en: `Second draw, red: <b>${r2}/${n2}</b>.`, ar: `السحبة التانية حمرا: ${bd(`<b>${r2}/${n2}</b>`)}.` }, { en: `Multiply. The draws are <b>${k ? 'independent' : 'dependent'}</b>.`, ar: `اضرب الاتنين. والسحبتين <b>${k ? 'independent' : 'dependent'}</b>.` }];
    const [i, ctl] = useSteps(5, 2800);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tabs} n=${2} items=${['Without replacement', 'With replacement']} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv3-bag">${R(n).map(j => html`<i key=${j} className=${(j === 0 && (i === 1 || (i > 1 && !k))) || (j === 1 && i > 2) ? 'stv3-go2' : ''} style=${{ background: j < RED ? CR : CB }}></i>`)}</div>
      <div className="stv3-dr"><div className=${i === 1 ? 'stv3-now' : ''}><small>First draw</small>${i > 0 && html`<i style=${{ background: CR }}></i>${RED}/${n}`}</div><div className=${i === 3 ? 'stv3-now' : ''}><small>Second draw</small>${i > 2 && html`<i style=${{ background: CR }}></i>${r2}/${n2}`}</div></div>
      <${Out} s=${i < 4 ? 'P(red and red) = ?' : `${RED}/${n} × ${r2}/${n2}<br/><b>= ${fr(RED * r2, n * n2)}</b>`} /></${Fg}>`;
  }

  /* ── section 6: the tree, branch by branch. Exact fractions [top, bottom] throughout ── */
  const mul = (a, b) => [a[0] * b[0], a[1] * b[1]], add = (a, b) => [a[0] * b[1] + b[0] * a[1], a[1] * b[1]], low = ([a, b]) => { const g = gcd(a, b) || 1; return [a / g, b / g]; }, V = f => f[0] / f[1], one = [1, 1], T = (t, b) => low([t, b]);
  const TREES = [
    { tab: 'Machines', who: 'machine', c: ['x', 'y', 'z'], p: [[1, 3], [1, 3], [1, 3]], q: [T(1, 10), T(2, 10), T(1, 10)], res: 'D', no: 'G', f: 0, en: 'a <b>defective</b> bullet', ar: 'طلقة <b>معيبة</b>' },
    { tab: 'Coins', who: 'coin', c: ['1', '2', '3'], p: [[1, 3], [1, 3], [1, 3]], q: [mul([1, 2], [1, 2]), mul([1, 3], [1, 3]), mul([2, 3], [2, 3])], res: 'HH', no: 'other', f: 1, en: '<b>two heads</b>', ar: '<b>وشين head</b>' },
    { tab: 'Loans', who: 'officer', c: ['T', 'S'], p: [T(75, 100), T(25, 100)], q: [T(76, 100), T(68, 100)], res: 'A', no: 'R', f: 0, en: 'an <b>approved</b> application', ar: 'طلب <b>اتقبل</b>' },
    { tab: 'Printer', who: 'cause', c: ['H', 'S', 'O'], p: [T(1, 100), T(6, 100), T(3, 100)], q: [T(9, 10), T(2, 10), T(5, 10)], res: 'F', no: 'ok', f: 0, en: 'a <b>failure</b>', ar: '<b>عطل</b>' }];
  function Tree({ ar }) {
    const [k, setK] = useState(0), t = TREES[k], n = t.c.length, sh = (x, d = 4) => t.f ? low(x).join('/') : String(+V(x).toFixed(d)), pp = t.p.map((p, j) => mul(p, t.q[j])), tot = low(pp.reduce(add)), post = pp.map(x => low([x[0] * tot[1], x[1] * tot[0]])), ps = low(t.p.reduce(add)), best = post.reduce((b, x, j) => V(x) > V(post[b]) + 1e-12 ? j : b, 0);
    const sp = j => k < 2 ? '1/3' : sh(t.p[j]);
    const steps = [{ en: `The first branches are the <b>causes</b>.` + (V(ps) === 1 ? ' They add to 1.' : ` Here they add to ${sh(ps)}, as in the question.`), ar: 'الفروع الأولى هي <b>الأسباب</b>.' + (V(ps) === 1 ? ' مجموعها 1.' : ` ومجموعها هنا ${sh(ps)} زي السؤال.`) },
      { en: `From every cause draw the <b>results</b>: ${t.res} and ${t.no}. Each pair adds to 1.`, ar: `من كل سبب ارسم <b>النتايج</b>: ${t.res} و ${t.no}. وكل زوج مجموعه 1.` },
      { en: `We saw ${t.en}. Keep the ${t.res} paths and <b>multiply</b> along each one.`, ar: `اللي حصل: ${t.ar}. سيب مسارات ${t.res} بس، و <b>اضرب</b> على كل مسار.` },
      { en: `<b>Add</b> the paths: P(${t.res}) = ${sh(tot)}.`, ar: `<b>اجمع</b> المسارات: ${bd(`P(${t.res}) = ${sh(tot)}`)}.` },
      { en: `<b>Divide</b> each path by the total. Together: 1. Most likely: <b>${t.c[best]}</b>.`, ar: `<b>اقسم</b> كل مسار على المجموع. ومجموعهم 1، والأقرب <b>${t.c[best]}</b>.` }];
    const [i, ctl] = useSteps(5, 3400), H = n === 3 ? 62 : 80, y = j => 16 + H / 2 + j * H - 8, my = (y(0) + y(n - 1)) / 2;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tabs} n=${4} items=${TREES.map(x => x.tab)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <svg className="stv3-svg" viewBox=${`0 0 320 ${n * H + 6}`} role="img" aria-label=${`Tree of ${t.tab}: ` + t.c.map((c, j) => `${c} ${sp(j)}, ${t.res} ${sh(t.q[j])}`).join('; ')}>${t.c.map((c, j) => { const a = y(j) - 15, b = y(j) + 15, no = low([t.q[j][1] - t.q[j][0], t.q[j][1]]), dim = i > 1 ? .25 : 1; return html`<g key=${c}>
        <path d=${`M8 ${my}L52 ${y(j)}`} stroke="var(--graphite)" strokeWidth="2" /><text x="58" y=${y(j) + 5}><tspan className="stv3-k" style=${{ fill: 'var(--fig-k)', fontWeight: 800 }}>${c}</tspan> ${sp(j)}</text>
        ${i > 0 && html`<g><path d=${`M112 ${y(j)}L142 ${a}`} stroke=${i > 1 ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${i > 1 ? 3 : 2} /><text x="148" y=${a + 5} style=${{ fontWeight: i > 1 ? 800 : 600 }}>${t.res} ${sh(t.q[j])}</text><g opacity=${dim}><path d=${`M112 ${y(j)}L142 ${b}`} stroke="var(--graphite)" strokeWidth="2" /><text x="148" y=${b + 5}>${t.no} ${sh(no)}</text></g></g>`}
        ${i > 1 && html`<text x="314" y=${a + 5} textAnchor="end" className="stv3-k">${sh(pp[j])}</text>`}</g>`; })}</svg>
      <${Out} s=${i < 3 ? (i === 2 ? 'path = P(cause) × P(' + t.res + '|cause)' : '&nbsp;') : i === 3 ? pp.map(x => sh(x)).join(' + ') + `<br/><b>= ${sh(tot)}</b>` : t.c.map((c, j) => `P(${c}|${t.res}) = <b>${k === 1 ? post[j].join('/') + ' ≈ ' + V(post[j]).toFixed(3) : dec(V(post[j])).slice(2)}</b>`).join('<br/>')} /></${Fg}>`;
  }

  /* ── section 11 and 9: Bayes with 100 squares ── */
  const HU = [{ tab: 'Rain, given clouds', c: ['rain', 'dry'], n: [10, 90], e: [5, 35], res: 'cloudy', unit: 'mornings', what: [['10 of 100 days are rainy.', 'من كل 100 يوم فيه 10 أيام مطر.'], ['Half of the rainy days start cloudy: <b>5</b>. All cloudy days: 40, so 35 are dry.', 'نص أيام المطر بتبدأ بسحاب: <b>5</b>. وأيام السحاب كلها 40، يبقى 35 منهم من غير مطر.'], ['This morning is <b>cloudy</b>: only those 40 squares are left.', 'النهارده الصبح <b>سحاب</b>: فاضل الـ 40 مربع دول بس.']] },
    { tab: 'Terry, given approved', c: ['Terry', 'Sanger'], n: [75, 25], e: [57, 17], res: 'approved', unit: 'applications', what: [['Terry handled 75 of 100 applications, Sanger 25.', 'من كل 100 طلب، Terry خد 75 و Sanger خد 25.'], ['Approved: 76% of 75 = <b>57</b>, and 68% of 25 = <b>17</b>.', 'اللي اتقبل: 76% من 75 يعني <b>57</b>، و 68% من 25 يعني <b>17</b>.'], ['The application was <b>approved</b>: only 57 + 17 = 74 squares are left.', 'الطلب <b>اتقبل</b>: فاضل ' + bd('57 + 17 = 74') + ' مربع بس.']] }];
  function Hundred({ ar }) {
    const [k, setK] = useState(0), h = HU[k], tot = sum(h.e), COL = ['var(--fig-k)', 'var(--ok)'];
    const steps = h.what.map(x => ({ en: x[0], ar: x[1] })).concat({ en: `Count: <b>${h.e[0]}</b> of the ${tot} are ${h.c[0]}. That is all Bayes does.`, ar: `عِد: <b>${h.e[0]}</b> من الـ ${tot} هما ${h.c[0]}. وده كل اللي Bayes بيعمله.` });
    const [i, ctl] = useSteps(4, 3600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tabs} n=${2} items=${HU.map(x => x.tab)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv3-hd" role="img" aria-label=${`100 ${h.unit}: ${h.n[0]} ${h.c[0]}, ${h.n[1]} ${h.c[1]}; ${h.res}: ${h.e.join(' and ')}`}>${R(100).map(j => { const g = j < h.n[0] ? 0 : 1, e = j - (g ? h.n[0] : 0) < h.e[g]; return html`<i key=${j} style=${{ borderColor: COL[g], background: i > 0 && e ? COL[g] : 'var(--paper)', opacity: i > 1 && !e ? .16 : 1 }}></i>`; })}</div>
      <div className="stv3-ky">${h.c.map((c, g) => html`<span key=${c}><i style=${{ borderColor: COL[g] }}></i>${c} ${i > 1 ? h.e[g] : h.n[g]}</span>`)}${i > 0 && html`<span><i style=${{ background: 'var(--graphite)', borderColor: 'var(--graphite)' }}></i>filled = ${h.res}</span>`}</div>
      <${Out} s=${i < 3 ? `P(${h.c[0]} | ${h.res}) = ?` : `<b>${h.e[0]}/${tot} ${dec(h.e[0] / tot)}</b>`} /></${Fg}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-shrink': Shrink, 'st-dice-given': DiceGiven, 'st-two-bars': TwoBars, 'st-draw': Draw, 'st-tree': Tree, 'st-hundred': Hundred });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Statistics visuals, Lecture 4: a distribution built from three tosses, which table is valid, at least / at most lighting the bars, the slider that finds k,
// the mean as a balance point, the variance column by column, same mean with another spread, probability graph and histogram.
// Every sum, bar, mean, variance and verdict is computed here from the lecture's, the book's and the board's own numbers.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.stv4-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv4-w p{ margin:0; }
.stv4-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv4-svg text{ fill:var(--ink); font:600 15px var(--body); text-anchor:middle; }
.stv4-svg text.stv4-mu{ fill:var(--graphite); } .stv4-svg text.stv4-k{ fill:var(--fig-k); font-weight:800; } .stv4-svg text.stv4-no{ fill:var(--pen); font-weight:800; }
.stv4-ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.stv4-b{ fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); stroke:var(--graphite); stroke-width:1.4; transition:fill .3s; }
.stv4-b.stv4-on{ fill:color-mix(in srgb, var(--fig-k) 62%, var(--paper)); stroke:var(--fig-k); stroke-width:2; }
.stv4-b.stv4-no{ fill:color-mix(in srgb, var(--pen) 45%, var(--paper)); stroke:var(--pen); }
.stv4-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.stv4-tabs button, .stv4-go{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv4-tabs button[aria-pressed="true"], .stv4-go{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv4-go{ padding:5px 13px; } .stv4-go:disabled{ opacity:.45; cursor:default; }
.stv4-pm{ display:grid; grid-template-columns:1fr 24px 1fr; align-items:center; text-align:center; gap:2px; font-weight:800; font-size:1.05rem; }
.stv4-pm button{ font-size:1.1rem; }
.stv4-eq{ margin-top:7px; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 8px; text-align:center; font:700 .9rem/1.5 var(--mono); }
.stv4-eq span{ display:block; } .stv4-eq .stv4-mu{ color:var(--graphite); font-weight:500; } .stv4-eq b{ color:var(--fig-k); }
.stv4-eq.stv4-ok{ border-color:var(--ok); } .stv4-eq.stv4-ok b{ color:var(--ok); } .stv4-eq.stv4-no{ border-color:var(--pen); } .stv4-eq.stv4-no b{ color:var(--pen); }
.stv4-sl{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:9px; align-items:center; margin-top:7px; font-weight:700; }
.stv4-sl input{ width:100%; min-width:0; accent-color:var(--fig-k); height:30px; margin:0; }
.stv4-out{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:5px; margin-bottom:6px; }
.stv4-out div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); text-align:center; padding:3px 0; font:700 .92rem/1.35 var(--mono); transition:background .3s; }
.stv4-out div small{ display:block; font:800 .84rem/1.25 var(--body); color:var(--fig-k); min-height:1.25em; }
.stv4-out div.stv4-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); }
.stv4-tb{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.stv4-tb > div{ display:grid; min-height:22px; align-items:center; border-top:1px solid var(--line); font:600 .84rem/1.55 var(--mono); text-align:center; }
.stv4-tb > div:first-child{ border-top:0; font:800 .8rem/1.6 var(--body); color:var(--graphite); } .stv4-tb > div:last-child{ border-top:2px solid var(--ink); font-weight:800; }
.stv4-tb span.stv4-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); color:var(--ink); }
.stv4-tb span.stv4-no{ color:var(--pen); font-weight:800; }
.stv4-ck{ display:grid; grid-template-columns:22px minmax(0,1fr); gap:5px; align-items:center; font-weight:600; padding:3px 2px; } .stv4-ck b{ color:var(--ok); font-size:1.05rem; text-align:center; } .stv4-ck.stv4-no b{ color:var(--pen); }
.stv4-two{ display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:7px; }
.stv4-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; } .stv4-card small{ display:block; font-size:.8rem; color:var(--graphite); } .stv4-card b{ font-size:1.05rem; } .stv4-card.stv4-on{ border-color:var(--fig-k); }
@media (prefers-reduced-motion:reduce){ .stv4-b, .stv4-out div{ transition:none; } }
`;
  if (!document.getElementById('stv4-css')) { const s = document.createElement('style'); s.id = 'stv4-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── helpers ── */
  const sum = a => a.reduce((x, y) => x + y, 0), near = (a, b) => Math.abs(a - b) < 1e-9;
  const num = (v, d = 4) => String(+(+v).toFixed(d)).replace('-', '−');          // shortest form, a real minus sign
  const fix = (v, d = 2) => (+v).toFixed(d).replace('-', '−');
  const bd = s => '<bdi dir="ltr">' + s + '</bdi>';
  const mean = (x, p) => sum(x.map((v, i) => v * p[i])), ex2 = (x, p) => sum(x.map((v, i) => v * v * p[i])), vari = (x, p) => ex2(x, p) - mean(x, p) ** 2;
  const Tabs = ({ n, items, v, set }) => html`<div className="stv4-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((t, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${t}</button>`)}</div>`;
  const Slide = ({ label, v, max, min = 0, set, out }) => html`<div className="stv4-sl"><span>${label}</span><input type="range" min=${min} max=${max} step="1" value=${v} aria-label=${label} onChange=${e => set(+e.target.value)} /><span>${out}</span></div>`;
  const fig = (body, tail) => html`<figure className="fig"><div className="fig-stage"><div className="stv4-w" dir="ltr">${body}</div></div>${tail}</figure>`;

  // the lecture's own tables
  const EX2 = { x: [0, 1, 2, 3], p: [.20, .15, .25, .40] }, ERR = { x: [0, 1, 2, 3, 4], p: [.73, .16, .06, .04, .01] }, EX4 = { x: [0, 1, 2, 3, 4, 5], p: [.02, .20, .30, .30, .10, .08] }, CARS = { x: [0, 1, 2, 3, 4], p: [.10, .20, .30, .30, .10] };

  /* ── section 3: eight results become a distribution ── */
  const TOSS = Array.from({ length: 8 }, (_, i) => [4, 2, 1].map(b => i & b ? 'H' : 'T').join(''));
  const heads = o => o.split('H').length - 1;
  const VAR = [{ n: 'x = heads', f: heads }, { n: 'x = heads − tails', f: o => 2 * heads(o) - o.length }];
  function Coins({ ar }) {
    const [k, setK] = useState(0), f = VAR[k].f, vals = [...new Set(TOSS.map(f))].sort((a, b) => a - b), cnt = v => TOSS.filter(o => f(o) === v).length;
    const steps = [
      { en: 'Three tosses: <b>8 results</b>, all equally likely.', ar: 'تلات رميات: <b>8 نواتج</b> متساوية في الاحتمال.' },
      { en: `Write the <b>value of x</b> under each result${k ? ': heads minus tails' : ': its number of heads'}.`, ar: `اكتب <b>قيمة x</b> تحت كل ناتج: ${k ? 'عدد الـ heads ناقص عدد الـ tails' : 'عدد الـ heads فيه'}.` },
      ...vals.map(v => ({ en: `x = <b>${num(v)}</b> comes from ${cnt(v)} of the 8 results: P = ${cnt(v)}/8.`, ar: `القيمة <b>${bd(num(v))}</b> جاية من ${cnt(v)} من 8 نواتج، يبقى احتمالها ${bd(cnt(v) + '/8')}.` })),
      { en: `Check: ${vals.map(v => cnt(v) + '/8').join(' + ')} = <b>${sum(vals.map(cnt)) / 8}</b>.${k ? ' x may be negative, a probability may not.' : ''}`, ar: `راجع المجموع: ${bd(vals.map(v => cnt(v) + '/8').join(' + ') + ' = ' + sum(vals.map(cnt)) / 8)}.${k ? ' قيمة x ممكن تبقى سالبة، والاحتمال لأ.' : ''}` }];
    const [i, ctl] = useSteps(steps.length, 2600), cur = i - 2, Y = c => 112 - 27 * c;
    return fig(html`<${Tabs} n=${2} items=${VAR.map(v => v.n)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv4-out">${TOSS.map(o => html`<div key=${o} className=${cur >= 0 && f(o) === vals[cur] ? 'stv4-on' : ''}>${o}<small>${i ? num(f(o)) : ''}</small></div>`)}</div>
      <svg className="stv4-svg" viewBox="0 0 320 134" role="img" aria-label=${'Bars drawn so far: ' + (vals.filter((_, j) => j <= cur).map(v => `P(${num(v)}) = ${cnt(v)}/8`).join(', ') || 'none')}>
        ${vals.map((v, j) => html`<g key=${v}>${j <= cur && html`<rect className=${'stv4-b' + (j === cur || cur >= vals.length ? ' stv4-on' : '')} x=${27 + j * 72} y=${Y(cnt(v))} width="50" height=${112 - Y(cnt(v))} />`}${j <= cur && html`<text x=${52 + j * 72} y=${Y(cnt(v)) - 6}>${cnt(v)}/8</text>`}<text className="stv4-mu" x=${52 + j * 72} y="130">${i ? num(v) : '?'}</text></g>`)}
        <path className="stv4-ax" d="M12 112H308" /></svg>`,
      html`<${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`);
  }

  /* ── section 4: valid or not? ── */
  const JUDGE = [
    { n: 'Lecture a', x: [1, 2, 3], p: [-1, 0, 2] }, { n: 'Lecture b', x: [2, 4, 6], p: [.25, .35, .30] }, { n: 'Lecture c', x: [0, 1, 2], p: [2 / 7, 4 / 7, 1 / 7], s: ['2/7', '4/7', '1/7'] }, { n: 'Board 1', x: [-1, 0, 1], p: [1 / 3, 1 / 3, 1 / 3], s: ['1/3', '1/3', '1/3'] },
    { n: 'Book a', x: [0, 1, 2, 3], p: [.08, .11, .39, .27] }, { n: 'Book b', x: [2, 3, 4, 5], p: [.25, .34, .28, .13] }, { n: 'Book c', x: [7, 8, 9], p: [.70, .50, -.20] }, { n: 'Board 2', x: [-2, -1, 0, 2, 1], p: [-1, 0, .3, 1, .4] }];
  const badP = v => v < 0 || v > 1 + 1e-9;
  function Valid({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState({}), T = JUDGE[k], S = sum(T.p), c1 = !T.p.some(badP), c2 = near(S, 1), ok = c1 && c2, seen = g[k] != null;
    const hi = Math.max(1, ...T.p), lo = Math.min(0, ...T.p), H = 78, Y = v => 8 + H * (hi - v) / (hi - lo), W = 300 / T.x.length;
    const bad = T.p.filter(badP).map(v => num(v)).join(' and ');
    const en = !seen ? 'Two conditions: every P(x) from 0 to 1, and a sum of 1. Is this table valid?' : ok ? `<b>Valid.</b> Both conditions hold.${T.x.some(v => v < 0) ? ' A negative x is allowed.' : ''}` : `<b>Not valid.</b> ${!c1 && c2 ? 'The sum is 1, but that does not save it.' : c1 ? 'Each value is fine, but the sum is not 1.' : 'A probability breaks condition 1.'}`;
    const a = !seen ? 'الشرطين: كل احتمال من 0 لـ 1، والمجموع واحد. الجدول ده valid؟' : ok ? `الجدول <b>valid</b>، الشرطين متحققين.${T.x.some(v => v < 0) ? ' وعادي إن x تبقى سالبة.' : ''}` : `الجدول <b>مش valid</b>. ${!c1 && c2 ? 'المجموع واحد بس ده مش كفاية.' : c1 ? 'كل احتمال سليم لوحده، بس المجموع مش واحد.' : 'فيه احتمال كسر الشرط الأول.'}`;
    return fig(html`<${Tabs} n=${4} items=${JUDGE.map(t => t.n)} v=${k} set=${setK} />
      <div className="stv4-tb">${[['x', T.x.map(v => num(v))], ['P(x)', T.s || T.p.map(v => num(v))]].map(([h, r], j) => html`<div key=${h} style=${{ gridTemplateColumns: `44px repeat(${T.x.length}, minmax(0,1fr))` }}><span>${h}</span>${r.map((v, i) => html`<span key=${i} className=${seen && j && badP(T.p[i]) ? 'stv4-no' : ''}>${v}</span>`)}</div>`)}</div>
      <svg className="stv4-svg" viewBox="0 0 320 96" role="img" aria-label="The probabilities as bars; a negative one goes below the line"><path d=${`M10 ${Y(1)}H310`} stroke="var(--ok)" strokeWidth="1.8" strokeDasharray="5 4" /><text x="305" y=${Y(1) + 15} style=${{ fill: 'var(--ok)', textAnchor: 'end' }}>1</text>
        ${T.p.map((v, i) => html`<rect key=${i} className=${'stv4-b ' + (badP(v) ? 'stv4-no' : 'stv4-on')} x=${10 + W * i + W * .28} y=${Math.min(Y(v), Y(0))} width=${W * .44} height=${Math.max(1.5, Math.abs(Y(v) - Y(0)))} />`)}<path className="stv4-ax" d=${`M10 ${Y(0)}H310`} /></svg>
      ${seen ? html`<div><div className=${'stv4-ck' + (c1 ? '' : ' stv4-no')}><b>${c1 ? '✓' : '✗'}</b><span>0 ≤ P(x) ≤ 1${c1 ? '' : ' fails: ' + bad}</span></div><div className=${'stv4-ck' + (c2 ? '' : ' stv4-no')}><b>${c2 ? '✓' : '✗'}</b><span>ΣP(x) = ${num(S)}</span></div></div>`
        : html`<div className="stv4-two" style=${{ marginBottom: '13px' }}><button className="stv4-go" onClick=${() => setG(Object.assign({}, g, { [k]: 1 }))}>Valid</button><button className="stv4-go" onClick=${() => setG(Object.assign({}, g, { [k]: 0 }))}>Not valid</button></div>`}`,
      html`<${Cap} en=${(seen ? (g[k] === +ok ? 'Right! ' : 'Look again. ') : '') + en} ar=${(seen ? (g[k] === +ok ? 'صح! ' : 'بص تاني. ') : '') + a} showAr=${ar} />`);
  }

  /* ── section 6: words light the bars ── */
  const WORDS = [['exactly', '=', (x, a) => x === a, 'الرقم نفسه بس'], ['less than', '<', (x, a) => x < a, 'الرقم نفسه بره'], ['at most', '≤', (x, a) => x <= a, 'الرقم داخل واللي أقل منه'], ['more than', '>', (x, a) => x > a, 'الرقم نفسه بره'], ['at least', '≥', (x, a) => x >= a, 'الرقم داخل واللي أكبر منه']];
  function Words({ ar }) {
    const [w, setW] = useState(4), [a, setA] = useState(2), [name, sg, fit, arNote] = WORDS[w];
    const yes = EX2.x.filter(x => fit(x, a)), no = EX2.x.filter(x => !fit(x, a)), P = L => sum(L.map(x => EX2.p[x])), add = L => L.map(x => fix(EX2.p[x])).join(' + ');
    return fig(html`<div className="stv4-tabs" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${WORDS.map((t, j) => html`<button key=${j} aria-pressed=${String(w === j)} onClick=${() => setW(j)}>${t[0]}</button>`)}
        <div className="stv4-pm"><button aria-label="Smaller number" disabled=${a === 0} onClick=${() => setA(a - 1)}>−</button><span>${a}</span><button aria-label="Larger number" disabled=${a === 3} onClick=${() => setA(a + 1)}>+</button></div></div>
      <svg className="stv4-svg" viewBox="0 0 320 128" role="img" aria-label=${'Lit bars: ' + (yes.join(', ') || 'none')}>${EX2.x.map((x, j) => html`<g key=${x}><rect className=${'stv4-b' + (fit(x, a) ? ' stv4-on' : '')} x=${20 + j * 74} y=${106 - 200 * EX2.p[j]} width="58" height=${200 * EX2.p[j]} /><text x=${49 + j * 74} y=${100 - 200 * EX2.p[j]}>${fix(EX2.p[j])}</text><text className=${fit(x, a) ? 'stv4-k' : 'stv4-mu'} x=${49 + j * 74} y="124">${x}</text></g>`)}<path className="stv4-ax" d="M10 106H310" /></svg>
      <div className="stv4-eq"><span>P(x ${sg} ${a}) = <b>${fix(P(yes))}</b></span><span className="stv4-mu">${yes.length ? add(yes) : 'no value fits'}</span><span className="stv4-mu">${yes.length && no.length ? `or 1 − ${no.length > 1 ? '(' + add(no) + ')' : add(no)}` : yes.length ? 'all the values' : 'impossible'}</span></div>`,
      html`<${Cap} en=${`<b>${name[0].toUpperCase() + name.slice(1)} ${a}</b>: ${yes.length ? 'x = ' + yes.join(', ') : 'no value of x'}. The number ${a} is <b>${fit(a, a) ? 'in' : 'out'}</b>.`} ar=${`معنى <b>${bd(name + ' ' + a)}</b>: ${arNote}. ${yes.length ? 'القيم هي ' + bd(yes.join(', ')) : 'مفيش ولا قيمة تنفع'}.`} showAr=${ar} />`);
  }

  /* ── section 8: slide the constant until the bars add to 1 ── */
  const FIND = [
    { n: 'one missing', s: 'C', x: [1, 2, 3, 4], base: [.13, .11, 0, .23], co: [0, 0, 1, 0], den: 100, max: 80, t0: 35, lab: ['0.13', '0.11', 'C', '0.23'], eq: '0.47 + C = 1', ans: 'C = 0.53' },
    { n: 'fractions', s: 'C', x: [1, 2, 3, 4], base: [1 / 4, 0, 1 / 2, 1 / 8], co: [0, 1, 0, 0], den: 40, max: 14, t0: 10, lab: ['1/4', 'C', '1/2', '1/8'], eq: '7/8 + C = 1', ans: 'C = 1/8' },
    { n: 'k, 2k, 3k', s: 'k', x: [0, 1, 2], base: [0, 0, 0], co: [1, 2, 3], den: 60, max: 18, t0: 4, lab: ['k', '2k', '3k'], eq: '6k = 1', ans: 'k = 1/6' },
    { n: 'c(x² + 4)', s: 'c', x: [0, 1, 2, 3], base: [0, 0, 0, 0], co: [0, 1, 2, 3].map(x => x * x + 4), den: 300, max: 16, t0: 3, lab: ['4c', '5c', '8c', '13c'], eq: '30c = 1', ans: 'c = 1/30' }];
  function FindK({ ar }) {
    const [k, setK] = useState(2), [t, setT] = useState(FIND.map(f => f.t0)), F = FIND[k], c = t[k] / F.den, p = F.base.map((b, i) => b + F.co[i] * c), S = sum(p), ok = near(S, 1), sol = (1 - sum(F.base)) / sum(F.co);
    const set = v => setT(t.map((x, j) => j === k ? v : x)), W = 300 / p.length, mx = .66, Y = v => 104 - 84 * v / mx;
    return fig(html`<${Tabs} n=${4} items=${FIND.map(f => f.n)} v=${k} set=${setK} />
      <svg className="stv4-svg" viewBox="0 0 320 124" role="img" aria-label=${'Bars with heights ' + p.map(v => num(v, 3)).join(', ')}>${p.map((v, i) => { const h = Math.min(v, mx); return html`<g key=${i}><rect className=${'stv4-b' + (F.co[i] ? ' stv4-on' : '')} x=${10 + W * i + W * .16} y=${Y(h)} width=${W * .68} height=${104 - Y(h)} /><text className=${F.co[i] ? 'stv4-k' : ''} x=${10 + W * (i + .5)} y=${Y(h) - 5}>${F.lab[i]}</text><text className="stv4-mu" x=${10 + W * (i + .5)} y="121">${F.x[i]}</text></g>`; })}<path className="stv4-ax" d="M10 104H310" /></svg>
      <svg className="stv4-svg" viewBox="0 0 320 24" aria-hidden="true"><rect x="10" y="6" width="300" height="12" rx="4" fill="var(--paper)" stroke="var(--graphite)" /><rect x="10" y="6" width=${Math.min(300, 200 * S)} height="12" rx="4" fill=${ok ? 'var(--ok)' : S > 1 ? 'var(--pen)' : 'var(--fig-k)'} /><path d="M210 1V23" stroke="var(--ink)" strokeWidth="3" /></svg>
      <div className=${'stv4-eq ' + (ok ? 'stv4-ok' : S > 1 ? 'stv4-no' : '')}><span>${F.eq}${ok ? html`${' → '}<b>${F.ans}</b>` : ''}</span><span>sum = <b>${num(S, 3)}</b></span></div>
      <${Slide} label=${F.s} v=${t[k]} max=${F.max} set=${set} out=${html`<button className="stv4-go" disabled=${ok} onClick=${() => set(Math.round(sol * F.den))}>Solve</button>`} />`,
      html`<${Cap} en=${ok ? `The bars add to <b>1</b>: ${F.s} = ${num(c, 4)}. Every P(x) is between 0 and 1.` : `Now ${F.s} = ${num(c, 3)} and the sum is ${S > 1 ? '<b>too big</b>' : '<b>too small</b>'}. Slide until it reaches the black line, 1.`} ar=${ok ? `المجموع بقى <b>واحد</b> بالظبط، و ${bd(F.s + ' = ' + num(c, 4))}، وكل احتمال بين 0 و 1.` : `المجموع ${S > 1 ? '<b>أكبر من الواحد</b>' : '<b>أقل من الواحد</b>'}. حرك لحد الخط الأسود.`} showAr=${ar} />`);
  }

  /* ── section 10: the mean is where the bar balances ── */
  const BAL = [['Page errors', ERR], ['Cars sold', CARS], ['Example 4', EX4]];
  function Balance({ ar }) {
    const [k, setK] = useState(0), D = BAL[k][1], hi = Math.max(...D.x), [q, setQ] = useState(BAL.map(b => Math.max(...b[1].x) * 50)), p = q[k] / 100, m = mean(D.x, D.p), d = m - p, ok = Math.abs(d) < .005;
    const X = v => 34 + 252 * v / hi, ang = ok ? 0 : Math.sign(d) * Math.min(8, 1.5 + 5 * Math.abs(d)), set = v => setQ(q.map((x, j) => j === k ? v : x));
    return fig(html`<${Tabs} n=${3} items=${BAL.map(b => b[0])} v=${k} set=${setK} />
      <svg className="stv4-svg" viewBox="0 0 320 166" role="img" aria-label=${ok ? 'The beam is level' : d > 0 ? 'The beam falls to the right' : 'The beam falls to the left'}>
        <g transform=${`rotate(${ang.toFixed(2)} ${X(p).toFixed(1)} 118)`}>${D.x.map((x, i) => html`<g key=${x}><rect className="stv4-b stv4-on" x=${X(x) - 16} y=${115 - 108 * D.p[i]} width="32" height=${108 * D.p[i]} /><text x=${X(x)} y=${D.p[i] > .6 ? 62 : 109 - 108 * D.p[i]}>${num(D.p[i]).replace(/^0/, '')}</text><text className="stv4-mu" x=${X(x)} y="135">${x}</text></g>`)}<path d="M12 118H308" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" /></g>
        <path d=${`M${X(p)} 121l13 24h-26z`} fill=${ok ? 'var(--ok)' : 'var(--fig-k)'} /><text className="stv4-k" x=${X(p)} y="163">${num(p, 2)}</text></svg>
      <div className=${'stv4-eq' + (ok ? ' stv4-ok' : '')}><span className="stv4-mu">Σ x P(x) =</span><span className="stv4-mu">${D.x.map((x, i) => num(x * D.p[i])).join(' + ')}</span><span>${ok ? html`${'μ = '}<b>${num(m)}</b>` : 'μ = ?'}</span></div>
      <${Slide} label="pivot" v=${q[k]} max=${hi * 100} set=${set} out=${html`<button className="stv4-go" disabled=${ok} onClick=${() => set(Math.round(m * 100))}>Balance</button>`} />`,
      html`<${Cap} en=${ok ? `Level! The balance point is the <b>mean</b>, ${num(m)}. It need not be one of the values of x.` : `Each block weighs P(x). The beam falls to the <b>${d > 0 ? 'right' : 'left'}</b>: move the pivot that way.`} ar=${ok ? `اتزنت! نقطة الاتزان هي <b>المتوسط</b> ${num(m)}، ومش شرط تبقى من قيم x.` : `وزن كل بلوك هو احتماله. المسطرة نازلة <b>${d > 0 ? 'يمين' : 'شمال'}</b>، حرك السناد للناحية دي.`} showAr=${ar} />`);
  }

  /* ── sections 11 and 12: the variance, column by column, with both formulas ── */
  const METH = [{ n: 'Lecture formula', D: EX4, c: x => x * x, h: ['x²', 'x²P'] }, { n: 'Definition (book)', D: CARS, c: (x, m) => (x - m) ** 2, h: ['(x−μ)²', '(x−μ)²P'] }];
  function VarCols({ ar }) {
    const [k, setK] = useState(0), M = METH[k], { x, p } = M.D, m = mean(x, p), A = x.map(v => M.c(v, m)), B = A.map((v, i) => v * p[i]), SB = sum(B), V = vari(x, p), f = v => num(v, 3);
    const steps = [
      { en: `Given: x and P(x). They add to ${num(sum(p))}, so the table is valid.`, ar: `المعطى x واحتمالاتها، والمجموع ${num(sum(p))} يبقى الجدول سليم.` },
      { en: `Column <b>xP(x)</b>: multiply across, then add. The mean is <b>μ = ${f(m)}</b>.`, ar: `عمود <b>xP</b>: اضرب كل صف واجمع. المتوسط <b>${f(m)}</b>.` },
      k ? { en: `Subtract μ = ${f(m)} from each x and <b>square</b> the difference.`, ar: `اطرح المتوسط ${f(m)} من كل x، و <b>ربع</b> الفرق.` } : { en: '<b>Square x only</b>. P(x) is never squared.', ar: 'ربع <b>x بس</b>. الاحتمال عمره ما بيتربع.' },
      k ? { en: `Multiply by P(x) and add: the sum ${f(SB)} <b>is already the variance</b>.`, ar: `اضرب في الاحتمال واجمع: المجموع ${f(SB)} هو <b>الـ variance على طول</b>.` } : { en: `Multiply by P(x) and add: Σx²P(x) = <b>${f(SB)}</b>. Not the variance yet!`, ar: `اضرب في الاحتمال واجمع: الناتج <b>${f(SB)}</b>، ولسه دي مش الـ variance!` },
      k ? { en: `σ² = <b>${f(V)}</b>. Check: Σx²P(x) − μ² = ${f(ex2(x, p))} − ${f(m * m)} gives the same.`, ar: `التباين <b>${f(V)}</b>، والقانون التاني بيدي نفس الرقم: ${bd(f(ex2(x, p)) + ' − ' + f(m * m))}.` } : { en: `Subtract <b>μ²</b>, not μ: ${f(SB)} − ${f(m * m)} = <b>${f(V)}</b>, the variance.`, ar: `اطرح <b>مربع المتوسط</b> مش المتوسط: ${bd(`${f(SB)} − ${f(m * m)} = ${f(V)}`)}، وده التباين.` },
      { en: `Take the root: σ = √${f(V)} = <b>${f(Math.sqrt(V))}</b>, the standard deviation.`, ar: `خد الجذر: <b>${f(Math.sqrt(V))}</b>، وده الـ standard deviation.` }];
    const [i, ctl] = useSteps(steps.length, 3200), cols = [x.map(v => num(v)), p.map(v => fix(v)), x.map((v, j) => fix(v * p[j])), A.map(f), B.map(f)], sums = ['Σ', fix(sum(p)), fix(m), '', f(SB)], show = c => c < 2 || i >= c - 1, G = { gridTemplateColumns: '28px 44px 50px minmax(0,1fr) minmax(0,1.1fr)' };
    const cell = (v, c, key) => html`<span key=${key} className=${i > 0 && i < 4 && c === i + 1 ? 'stv4-on' : ''}>${show(c) ? v : ''}</span>`;
    return fig(html`<${Tabs} n=${2} items=${METH.map(t => t.n)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv4-tb"><div style=${G}>${['x', 'P(x)', 'xP', ...M.h].map((h, c) => cell(h, c, c))}</div>${x.map((_, r) => html`<div key=${r} style=${G}>${cols.map((c, j) => cell(c[r], j, j))}</div>`)}<div style=${G}>${sums.map((s, c) => cell(s, c, c))}</div></div>
      <div className="stv4-two"><div className=${'stv4-card' + (i === 4 ? ' stv4-on' : '')}><small>variance σ²</small><b>${i >= (k ? 3 : 4) ? f(V) : '?'}</b></div><div className=${'stv4-card' + (i === 5 ? ' stv4-on' : '')}><small>st. deviation σ</small><b>${i >= 5 ? f(Math.sqrt(V)) : '?'}</b></div></div>`,
      html`<${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} />`);
  }

  /* ── section 11: the mean stays, the spread changes (our own numbers) ── */
  const NAR = [0, .1, .8, .1, 0], WIDE = [.4, .1, 0, .1, .4], SX = [0, 1, 2, 3, 4];
  function Spread({ ar }) {
    const [t, setT] = useState(3), p = NAR.map((a, i) => a + (WIDE[i] - a) * t / 10), m = mean(SX, p), s = Math.sqrt(vari(SX, p)), X = v => 40 + 60 * v;
    return fig(html`<svg className="stv4-svg" viewBox="0 0 320 170" role="img" aria-label=${'Mean ' + num(m) + ', standard deviation ' + num(s, 2)}>
        ${SX.map((x, i) => html`<g key=${x}><rect className="stv4-b stv4-on" x=${X(x) - 21} y=${124 - 128 * p[i]} width="42" height=${128 * p[i]} /><text x=${X(x)} y=${118 - 128 * p[i]}>${fix(p[i])}</text><text className="stv4-mu" x=${X(x)} y="141">${x}</text></g>`)}<path className="stv4-ax" d="M10 124H310" />
        <path d=${`M${X(m - s)} 156H${X(m + s)}M${X(m - s)} 150v12M${X(m + s)} 150v12`} stroke="var(--pen)" strokeWidth="3" fill="none" /><path d=${`M${X(m)} 147l8 15h-16z`} fill="var(--ok)" /></svg>
      <div className="stv4-two"><div className="stv4-card"><small>mean μ (center)</small><b style=${{ color: 'var(--ok)' }}>${num(m)}</b></div><div className="stv4-card"><small>σ (spread)</small><b style=${{ color: 'var(--pen)' }}>${fix(s, 3)}</b></div></div>
      <${Slide} label="spread" v=${t} max=${10} set=${setT} out="" />`,
      html`<${Cap} en="Push the probability to the ends. The <b>mean does not move</b>; the <b>standard deviation</b> grows. (Our own numbers.)" ar="زق الاحتمال للأطراف. <b>المتوسط ثابت</b> مكانه، والـ <b>standard deviation</b> هو اللي بيكبر. (أرقام من عندنا.)" showAr=${ar} />`);
  }

  /* ── section 9: the graph and the histogram of the book's table ── */
  const BK = { x: [1, 2, 3, 4], e: [2, 1, 4, 1] }, ASK = [['P(x > 1)', x => x > 1], ['P(0 < x < 2)', x => x > 0 && x < 2], ['P(x ≥ 2)', x => x >= 2], ['P(x > 2)', x => x > 2]];
  const gcd = (a, b) => b ? gcd(b, a % b) : a, fr = (a, b) => { const g = gcd(a, b); return b / g === 1 ? String(a / g) : a / g + '/' + b / g; };
  function GraphHist({ ar }) {
    const [h, setH] = useState(0), [k, setK] = useState(0), fit = ASK[k][1], X = v => 160 + 64 * (v - 2.5), Y = e => 118 - 23 * e, on = BK.x.filter(fit), tot = sum(on.map(x => BK.e[x - 1]));
    return fig(html`<${Tabs} n=${2} items=${['Graph (lines)', 'Histogram (bars)']} v=${h} set=${setH} />
      <svg className="stv4-svg" viewBox="0 0 320 140" role="img" aria-label=${(h ? 'Histogram' : 'Probability graph') + ' with heights 1/4, 1/8, 1/2, 1/8'}>${BK.x.map((x, i) => html`<g key=${x}>${h ? html`<rect className=${'stv4-b' + (fit(x) ? ' stv4-on' : '')} x=${X(x - .5)} y=${Y(BK.e[i])} width="64" height=${118 - Y(BK.e[i])} />` : html`<path d=${`M${X(x)} 118V${Y(BK.e[i])}`} stroke=${fit(x) ? 'var(--fig-k)' : 'var(--graphite)'} strokeWidth=${fit(x) ? 6 : 3} />`}<text className=${fit(x) ? 'stv4-k' : ''} x=${X(x)} y=${Y(BK.e[i]) - 6}>${fr(BK.e[i], 8)}</text>${!h && html`<text className="stv4-mu" x=${X(x)} y="136">${x}</text>`}</g>`)}
        ${h && [.5, 1.5, 2.5, 3.5, 4.5].map(v => html`<text key=${v} className="stv4-mu" x=${X(v)} y="136">${v}</text>`)}<path className="stv4-ax" d="M14 118H306" /></svg>
      <${Tabs} n=${2} items=${ASK.map(a => a[0])} v=${k} set=${setK} />
      <div className="stv4-eq"><span>${on.map(x => fr(BK.e[x - 1], 8)).join(' + ')} = <b>${fr(tot, 8)}</b></span></div>`,
      html`<${Cap} en=${h ? 'Histogram: touching bars, <b>width 1</b>, each centred on its x (edges at the halves). Same heights.' : 'Graph: one <b>vertical line</b> above each x, and its height is P(x).'} ar=${h ? 'الـ histogram أعمدة لازقة وعرض كل واحد <b>1</b>، وقيمة x في النص. نفس الارتفاعات.' : 'الـ graph خط رأسي فوق كل x، وطوله هو <b>احتمالها</b>.'} showAr=${ar} />`);
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-coins3': Coins, 'st-valid': Valid, 'st-words': Words, 'st-findk': FindK, 'st-balance': Balance, 'st-varcols': VarCols, 'st-spread': Spread, 'st-graphhist': GraphHist });
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Statistics visuals, Lecture 5: success and failure strings counted, the binomial with sliders for n and p, at least / at most with the shorter way,
// the Poisson with a rate slider, changing the mean with the interval, the binomial turning into the Poisson, and a binomial-or-Poisson chooser.
// Every probability, mean and deviation is computed here from n, p and μ.
(function () {
  const { useState } = React;
  const { html, Cap } = window.FIGKIT;
  const CSS = `
.stv5-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv5-w p{ margin:0; }
.stv5-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv5-svg text{ fill:var(--ink); font:600 15px var(--body); text-anchor:middle; }
.stv5-svg text.stv5-mu{ fill:var(--graphite); } .stv5-svg text.stv5-k{ fill:var(--fig-k); font-weight:800; } .stv5-svg text.stv5-l{ text-anchor:start; }
.stv5-ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.stv5-b{ fill:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); stroke:var(--graphite); stroke-width:1.1; }
.stv5-b.stv5-on{ fill:color-mix(in srgb, var(--fig-k) 70%, var(--paper)); stroke:var(--fig-k); }
.stv5-tabs{ display:grid; gap:5px; margin-bottom:7px; }
.stv5-tabs button, .stv5-go{ font:700 .82rem/1.2 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv5-tabs button[aria-pressed="true"], .stv5-go{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv5-go:disabled, .stv5-pm button:disabled{ opacity:.45; cursor:default; }
.stv5-pm{ display:grid; grid-template-columns:44px minmax(0,1fr) 44px; align-items:center; text-align:center; gap:5px; font-weight:700; margin-bottom:7px; } .stv5-pm button{ font:800 1.1rem/1 var(--body); min-height:36px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.stv5-eq{ margin-top:6px; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 7px; text-align:center; font:700 .88rem/1.55 var(--mono); }
.stv5-eq > span{ display:block; } .stv5-eq .stv5-mu{ color:var(--graphite); font-weight:500; } .stv5-eq b{ color:var(--fig-k); } .stv5-eq sup{ font-size:.72em; line-height:0; }
.stv5-sl{ display:grid; grid-template-columns:20px minmax(0,1fr) 44px; gap:8px; align-items:center; margin-top:4px; font:700 .92rem/1.2 var(--mono); } .stv5-sl.stv5-wd{ grid-template-columns:auto minmax(0,1fr) auto; }
.stv5-sl input{ width:100%; min-width:0; accent-color:var(--fig-k); height:28px; margin:0; } .stv5-sl > :last-child{ text-align:right; }
.stv5-ch{ display:flex; flex-wrap:wrap; justify-content:center; gap:4px; } .stv5-ch span{ border:1.5px solid var(--line); border-radius:5px; padding:1px 4px; background:var(--paper); font:600 .82rem/1.3 var(--mono); color:var(--graphite); opacity:.6; } .stv5-ch span.stv5-on{ opacity:1; border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); color:var(--ink); font-weight:800; }
.stv5-ch.stv5-sm{ gap:3px 2px; } .stv5-ch.stv5-sm span{ font-size:.76rem; padding:1px; border-width:1px; }
.stv5-two{ display:grid; grid-template-columns:1fr 1fr; gap:7px; margin-top:7px; }
.stv5-card{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 6px; text-align:center; min-width:0; } .stv5-card small{ display:block; font-size:.8rem; color:var(--graphite); } .stv5-card b{ font-size:1rem; font-variant-numeric:tabular-nums; } .stv5-card.stv5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 14%, var(--paper)); }
.stv5-qb{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:10px 11px; min-height:84px; box-sizing:border-box; font-weight:600; font-size:.95rem; line-height:1.4; }
.stv5-two .stv5-go.stv5-yes{ background:var(--ok); color:var(--paper); } .stv5-two .stv5-go.stv5-non{ background:var(--paper); color:var(--graphite); border-color:var(--line); }
`;
  if (!document.getElementById('stv5-css')) { const s = document.createElement('style'); s.id = 'stv5-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── helpers ── */
  const sum = a => a.reduce((x, y) => x + y, 0), seq = n => Array.from({ length: n }, (_, i) => i);
  const num = (v, d = 4) => String(+(+v).toFixed(d)).replace('-', '−'), fix = (v, d = 4) => (+v).toFixed(d);
  const bd = s => '<bdi dir="ltr">' + s + '</bdi>';
  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const C = (n, x) => { let r = 1; for (let i = 1; i <= x; i++) r = r * (n - x + i) / i; return Math.round(r); };
  const bin = (n, p, x) => { if (x > n) return 0; let v = 1; for (let i = 1; i <= x; i++) v *= (n - x + i) / i * p; return v * (1 - p) ** (n - x); };   // n!/(x!(n−x)!) p^x q^(n−x)
  const poi = (m, x) => { let v = Math.exp(-m); for (let i = 1; i <= x; i++) v *= m / i; return v; };                                                   // μ^x e^−μ / x!
  const Tabs = ({ n, items, v, set }) => html`<div className="stv5-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((t, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${t}</button>`)}</div>`;
  const Slide = ({ label, v, min = 0, max, set, out, wide }) => html`<div className=${'stv5-sl' + (wide ? ' stv5-wd' : '')}><span>${label}</span><input type="range" min=${min} max=${max} step="1" value=${v} aria-label=${label} onChange=${e => set(+e.target.value)} /><span>${out}</span></div>`;
  const Pm = ({ v, min, max, set, what, children }) => html`<div className="stv5-pm"><button aria-label=${'Less: ' + what} disabled=${v <= min} onClick=${() => set(v - 1)}>−</button><span>${children}</span><button aria-label=${'More: ' + what} disabled=${v >= max} onClick=${() => set(v + 1)}>+</button></div>`;
  const fig = (body, tail) => html`<figure className="fig"><div className="fig-stage"><div className="stv5-w" dir="ltr">${body}</div></div>${tail}</figure>`;

  /* ── section 2: where the number of combinations comes from ── */
  const STR = [{ n: '4 free throws', t: 4, p: .8, x: 2, s: 'he scores', a: 'الكورة تدخل' }, { n: '3 coin tosses', t: 3, p: .5, x: 1, s: 'a head', a: 'تطلع head' }, { n: '5 flights', t: 5, p: .2, x: 1, s: 'a late flight', a: 'الرحلة تتأخر' }];
  function Strings({ ar }) {
    const [k, setK] = useState(0), [xs, setX] = useState(STR.map(s => s.x)), D = STR[k], x = xs[k], q = 1 - D.p;
    const all = seq(2 ** D.t).map(i => seq(D.t).map(b => i >> (D.t - 1 - b) & 1 ? 'F' : 'S').join('')), hit = all.filter(s => s.split('S').length - 1 === x), one = D.p ** x * q ** (D.t - x);
    return fig(html`<${Tabs} n=${3} items=${STR.map(s => s.n)} v=${k} set=${setK} />
      <${Pm} v=${x} min=${0} max=${D.t} what="successes" set=${v => setX(xs.map((y, j) => j === k ? v : y))}>x = ${x} of ${D.t}</${Pm}>
      <div className=${'stv5-ch' + (D.t > 4 ? ' stv5-sm' : '')}>${all.map(s => html`<span key=${s} className=${hit.includes(s) ? 'stv5-on' : ''}>${s}</span>`)}</div>
      <div className="stv5-eq"><span className="stv5-mu">one string: (${num(D.p)})<sup>${x}</sup>(${num(q)})<sup>${D.t - x}</sup> = ${num(one, 5)}</span><span className="stv5-mu">strings: ${D.t}!/(${x}! ${D.t - x}!) = ${C(D.t, x)}</span><span>P(${x}) = ${hit.length} × ${num(one, 5)} = <b>${fix(hit.length * one)}</b></span></div>`,
      html`<${Cap} en=${`S = ${D.s}, F = not. <b>${hit.length}</b> of the ${all.length} strings ${hit.length === 1 ? 'has' : 'have'} exactly ${x} S, and each one has the same probability.`} ar=${`حرف S يعني ${D.a}، و F يعني لأ. فيه <b>${hit.length}</b> من ${all.length} ترتيب فيهم ${x} نجاح بالظبط، وكلهم بنفس الاحتمال.`} showAr=${ar} />`);
  }

  /* ── section 3: the formula with sliders ── */
  const PRE = [['Example 6', 10, 10, 2], ['Sports cars', 30, 8, 3], ['10 coins', 10, 50, 5]];
  function Binomial({ ar }) {
    const [s, setS] = useState([10, 10, 2]), [n, pp, x0] = s, p = pp / 100, q = 1 - p, x = Math.min(x0, n), P = seq(n + 1).map(i => bin(n, p, i)), mx = Math.max(...P), W = 300 / (n + 1), m = n * p, X = v => 10 + W * (v + .5), step = n > 20 ? 5 : n > 10 ? 2 : 1;
    const set = (i, v) => setS(s.map((y, j) => j === i ? v : j === 2 ? Math.min(y, i === 0 ? v : n) : y));
    return fig(html`<${Tabs} n=${3} items=${PRE.map(r => r[0])} v=${PRE.findIndex(r => r[1] === n && r[2] === pp && r[3] === x)} set=${j => setS(PRE[j].slice(1))} />
      <svg className="stv5-svg" viewBox="0 0 320 112" role="img" aria-label=${`Binomial bars for n = ${n}, p = ${num(p)}`}>${P.map((v, i) => html`<rect key=${i} className=${'stv5-b' + (i === x ? ' stv5-on' : '')} x=${X(i) - W * .42} y=${84 - 78 * v / mx} width=${W * .84} height=${Math.max(.5, 78 * v / mx)} />`)}<path className="stv5-ax" d="M8 84H312" />${seq(n + 1).filter(i => i % step === 0).map(i => html`<text key=${i} className="stv5-mu" x=${X(i)} y="110">${i}</text>`)}<path d=${`M${X(m)} 86l6 10h-12z`} fill="var(--ok)" /></svg>
      <div className="stv5-eq"><span>P(${x}) = ${C(n, x)} (${num(p)})<sup>${x}</sup> (${num(q)})<sup>${n - x}</sup> = <b>${fix(P[x])}</b></span><span className="stv5-mu">μ = ${num(m, 2)} · σ² = ${num(m * q, 3)} · σ = ${num(Math.sqrt(m * q), 3)}</span></div>
      <${Slide} label="n" v=${n} min=${1} max=${30} set=${v => set(0, v)} out=${n} /><${Slide} label="p" v=${pp} min=${1} max=${99} set=${v => set(1, v)} out=${fix(p, 2)} /><${Slide} label="x" v=${x} max=${n} set=${v => set(2, v)} out=${x} />`,
      html`<${Cap} en=${`n = ${n} trials, q = 1 − p = ${num(q)}. The green mark is the mean <b>np = ${num(m, 2)}</b>: the bars gather around it.`} ar=${`عدد المحاولات ${n} و ${bd('q = 1 − p = ' + num(q))}. العلامة الخضرا هي المتوسط <b>${bd('np = ' + num(m, 2))}</b>، والأعمدة متجمعة حواليه.`} showAr=${ar} />`);
  }

  /* ── section 4: the words again, now with the shorter way ── */
  const N5 = 5, WD = [['none', x => x === 0], ['at least 1', x => x >= 1], ['at least 2', x => x >= 2], ['at most 3', x => x <= 3], ['more than 2', x => x > 2], ['fewer than 2', x => x < 2]];
  function BinWords({ ar }) {
    const [k, setK] = useState(1), [t, setT] = useState(20), p = t / 100, P = seq(N5 + 1).map(i => bin(N5, p, i)), f = WD[k][1], yes = seq(N5 + 1).filter(f), no = seq(N5 + 1).filter(x => !f(x)), comp = no.length < yes.length, S = L => sum(L.map(x => P[x])), mx = Math.max(...P), nm = L => L.map(x => `P(${x})`).join(' + ');
    return fig(html`<${Tabs} n=${3} items=${WD.map(w => w[0])} v=${k} set=${setK} />
      <svg className="stv5-svg" viewBox="0 0 320 122" role="img" aria-label=${'Lit bars: ' + yes.join(', ')}>${P.map((v, i) => html`<g key=${i}><rect className=${'stv5-b' + (f(i) ? ' stv5-on' : '')} x=${15 + i * 49} y=${98 - 74 * v / mx} width="44" height=${Math.max(.6, 74 * v / mx)} /><text x=${37 + i * 49} y=${92 - 74 * v / mx} style=${{ fontSize: '14px' }}>${fix(v, 3)}</text><text className=${f(i) ? 'stv5-k' : 'stv5-mu'} x=${37 + i * 49} y="118">${i}</text></g>`)}<path className="stv5-ax" d="M8 98H312" /></svg>
      <div className="stv5-eq"><span>${comp ? (no.length > 1 ? `1 − [${nm(no)}]` : `1 − ${nm(no)}`) : nm(yes)}</span><span>${comp ? `= 1 − ${fix(S(no))} ` : ''}= <b>${fix(S(yes))}</b></span></div>
      <${Slide} label="p" v=${t} min=${5} max=${95} set=${setT} out=${fix(p, 2)} />`,
      html`<${Cap} en=${`n = 5, <b>${WD[k][0]}</b>: x = ${yes.join(', ')}. ${comp ? `The complement needs only <b>${no.length}</b> term${no.length > 1 ? 's' : ''} instead of ${yes.length}.` : `Add ${yes.length === 1 ? 'one term' : yes.length + ' terms'} directly.`}`} ar=${`معنى <b>${bd(WD[k][0])}</b> إن القيم ${bd(yes.join(', '))}. ${comp ? `الـ complement: تحسب <b>${no.length}</b> بس بدل ${yes.length}.` : 'اجمع على طول، دي الناحية الأقصر.'}`} showAr=${ar} />`);
  }

  /* ── section 9: one slider, the whole Poisson distribution ── */
  const TOP = 24;
  function Pois({ ar }) {
    const [t, setT] = useState(6), [x, setX] = useState(2), m = t / 2, P = seq(TOP + 1).map(i => poi(m, i)), mx = Math.max(...P), X = v => 16 + 12 * v;
    return fig(html`<svg className="stv5-svg" viewBox="0 0 320 124" role="img" aria-label=${'Poisson bars for a mean of ' + num(m)}>${P.map((v, i) => html`<rect key=${i} className=${'stv5-b' + (i === x ? ' stv5-on' : '')} x=${X(i) - 5} y=${96 - 90 * v / mx} width="10" height=${Math.max(.5, 90 * v / mx)} />`)}<path className="stv5-ax" d="M6 96H316" />${[0, 5, 10, 15, 20].map(i => html`<text key=${i} className="stv5-mu" x=${X(i)} y="122">${i}</text>`)}<path d=${`M${X(m)} 98l6 10h-12z`} fill="var(--ok)" /></svg>
      <div className="stv5-eq"><span>P(${x}) = ${num(m)}<sup>${x}</sup> e<sup>−${num(m)}</sup> / ${x}! = <b>${fix(P[x])}</b></span><span className="stv5-mu">P(0) = e<sup>−${num(m)}</sup> ${P[0] < .00005 ? '≈ 0' : '= ' + fix(P[0])}</span></div>
      <div className="stv5-two"><div className="stv5-card"><small>mean = variance</small><b>${num(m)}</b></div><div className="stv5-card"><small>σ = √μ</small><b>${fix(Math.sqrt(m), 3)}</b></div></div>
      <${Slide} label="μ" v=${t} min=${1} max=${24} set=${setT} out=${num(m)} /><${Slide} label="x" v=${x} max=${TOP} set=${setX} out=${x} />`,
      html`<${Cap} en=${`One number, μ, fixes everything. ${m < 4 ? 'Small μ: a <b>long tail to the right</b> (positively skewed).' : 'Larger μ: still skewed, but <b>more symmetrical</b>.'} x has no upper limit.`} ar=${`رقم واحد بس، ${bd('μ')}، بيحدد كل حاجة. ${m < 4 ? 'لما يبقى صغير الديل <b>طويل ناحية اليمين</b> (positively skewed).' : 'لما بيكبر الشكل بيقرب <b>من التماثل</b>.'} و x مالهاش حد أقصى.`} showAr=${ar} />`);
  }

  /* ── section 11: change the mean before anything else ── */
  const UN = [{ n: 'Highway', what: 'accidents', w: 'حوادث', m: 2, t: 1, u: 'week', us: 'weeks', st: 1, k: 4, v: 2 }, { n: 'Messages', what: 'messages', w: 'رسايل', m: 7, t: 2, u: 'hour', us: 'hours', st: 1, k: 8, v: 8 }, { n: 'Booth', what: 'customers', w: 'زباين', m: 4, t: 5, u: 'min', us: 'min', st: 5, k: 4, v: 2 }, { n: 'Teller', what: 'people', w: 'أشخاص', m: 6, t: 60, u: 'min', us: 'min', st: 5, k: 12, v: 2 }];
  function Unit({ ar }) {
    const [k, setK] = useState(0), [vs, setV] = useState(UN.map(u => u.v)), U = UN[k], t2 = vs[k] * U.st, m2 = U.m * t2 / U.t, top = Math.max(U.k * U.st, U.t), W = v => 296 * v / top, un = v => v === 1 ? U.u : U.us;
    return fig(html`<${Tabs} n=${2} items=${UN.map(u => u.n)} v=${k} set=${setK} />
      <svg className="stv5-svg" viewBox="0 0 320 128" role="img" aria-label=${`${U.m} in ${U.t} ${un(U.t)} becomes ${num(m2)} in ${t2} ${un(t2)}`}><text className="stv5-l" x="12" y="18">given: ${U.m} ${U.what} in ${U.t} ${un(U.t)}</text><rect className="stv5-b" x="12" y="26" width=${W(U.t)} height="24" rx="4" />
        <text className="stv5-l stv5-k" x="12" y="82">asked: ${num(m2)} in ${t2} ${un(t2)}</text><rect className="stv5-b stv5-on" x="12" y="90" width=${W(t2)} height="24" rx="4" />${seq(Math.floor(top / U.st) + 1).map(i => html`<path key=${i} d=${`M${12 + W(i * U.st)} 116v7`} stroke="var(--graphite)" strokeWidth="1.4" />`)}</svg>
      <${Slide} wide=${true} label="interval" v=${vs[k]} min=${1} max=${U.k} set=${v => setV(vs.map((y, j) => j === k ? v : y))} out=${t2 + ' ' + un(t2)} />
      <div className="stv5-eq"><span>μ₂ = ${U.m} × ${t2} / ${U.t} = <b>${num(m2, 3)}</b></span><span className="stv5-mu">P(0) = e<sup>−${num(m2, 3)}</sup> = ${poi(m2, 0) < .00005 ? 'almost 0' : fix(poi(m2, 0))}</span></div>`,
      html`<${Cap} en=${`${t2 === U.t ? 'Same interval, same mean.' : `The interval is <b>${num(t2 / U.t, 3)}</b> times the given one, so the mean is multiplied by ${num(t2 / U.t, 3)} too.`} Do this <b>before</b> the formula.`} ar=${`${t2 === U.t ? 'نفس الفترة يبقى نفس المتوسط.' : `الفترة الأصلية اتضربت في <b>${num(t2 / U.t, 3)}</b>، يبقى المتوسط كمان يتضرب في ${num(t2 / U.t, 3)}.`} اعمل ده <b>قبل</b> القانون.`} showAr=${ar} />`);
  }

  /* ── section 12: large n, small p ── */
  const NS = [10, 20, 50, 100, 1000, 8000];
  function Limit({ ar }) {
    const [k, setK] = useState(2), [i, setI] = useState(0), m = [2, 4, 8][k], n = NS[i], p = m / n, B = seq(19).map(x => bin(n, p, x)), Q = seq(19).map(x => poi(m, x)), mx = Math.max(...B, ...Q), X = v => 20 + 15.6 * v, Y = v => 100 - 92 * v / mx, S = a => sum(a.slice(0, 7)), gap = Math.max(...B.map((v, x) => Math.abs(v - Q[x])));
    return fig(html`<${Tabs} n=${3} items=${['np = 2', 'np = 4', 'np = 8']} v=${k} set=${setK} />
      <svg className="stv5-svg" viewBox="0 0 320 122" role="img" aria-label=${`Binomial bars with n = ${n} and Poisson dots with mean ${m}`}>${B.map((v, x) => html`<rect key=${x} className="stv5-b" x=${X(x) - 6.5} y=${Y(v)} width="13" height=${Math.max(.5, 100 - Y(v))} />`)}<path className="stv5-ax" d="M8 100H314" /><path d=${'M' + Q.map((v, x) => X(x) + ' ' + Y(v).toFixed(1)).join('L')} fill="none" stroke="var(--pen)" strokeWidth="1.6" />${Q.map((v, x) => html`<circle key=${x} cx=${X(x)} cy=${Y(v)} r="4" fill="var(--pen)" />`)}${[0, 6, 12, 18].map(x => html`<text key=${x} className="stv5-mu" x=${X(x)} y="119">${x}</text>`)}</svg>
      <${Slide} label="n" v=${i} max=${NS.length - 1} set=${setI} out=${n} />
      <div className="stv5-two"><div className="stv5-card"><small>${'binomial P(x < 7)'}</small><b>${fix(S(B))}</b></div><div className="stv5-card"><small>${'Poisson P(x < 7)'}</small><b style=${{ color: 'var(--pen)' }}>${fix(S(Q))}</b></div></div>`,
      html`<${Cap} en=${`Bars: binomial, n = ${n}, p = ${num(p, 4)}. Dots: Poisson, μ = np = ${m}. ${gap < .002 ? '<b>You cannot see the difference.</b>' : gap < .02 ? 'Almost the same.' : 'Still far apart: n is small and p is not close to 0.'}`} ar=${`الأعمدة binomial بـ ${bd(`n = ${n}, p = ${num(p, 4)}`)}، والنقط Poisson بـ ${bd('μ = ' + m)}. ${gap < .002 ? '<b>الفرق مابقاش باين.</b>' : gap < .02 ? 'قربوا جدا من بعض.' : 'لسه بعيد: n صغيرة و p مش قريبة من الصفر.'}`} showAr=${ar} />`);
  }

  /* ── section 13: which one is it? ── */
  const PB = [
    { q: 'Five flights a day. Any flight is late with probability 0.20. What is the probability that none is late?', n: 5, p: .2, f: x => x === 0, w: 'P(0)' }, { q: 'A washing machine breaks down 3 times a month on average. Exactly 2 breakdowns next month?', m: 3, f: x => x === 2, w: 'P(2)' },
    { q: 'One out of 10 vouchers has an error. 20 vouchers are selected. No errors at all?', n: 20, p: .1, f: x => x === 0, w: 'P(0)' }, { q: 'On average 4 customers arrive in 5 minutes. Exactly 6 in 10 minutes?', m: 8, how: '4 × 10 / 5 = ', f: x => x === 6, w: 'P(6)' },
    { q: '8% of sports car buyers are men. 30 owners are selected. Exactly 3 men?', n: 30, p: .08, f: x => x === 3, w: 'P(3)' }, { q: 'On average 4 radioactive particles pass a counter in 1 millisecond. Exactly 6?', m: 4, f: x => x === 6, w: 'P(6)' },
    { q: '3% of items are defective. 20 items are picked. At least one defective?', n: 20, p: .03, f: x => x >= 1, w: 'P(x ≥ 1)' }, { q: 'On average 180 cars an hour pass a point. Less than 2 in one minute?', m: 3, how: '180 / 60 = ', f: x => x < 2, w: 'P(x < 2)' }];
  function Choose({ ar }) {
    const [i, setI] = useState(0), [a, setA] = useState({}), Q = PB[i], isP = Q.m != null, seen = a[i] != null, ok = seen && a[i] === +isP, val = isP ? sum(seq(60).filter(Q.f).map(x => poi(Q.m, x))) : sum(seq(Q.n + 1).filter(Q.f).map(x => bin(Q.n, Q.p, x))), right = PB.filter((r, j) => a[j] === +(r.m != null)).length;
    const cls = j => 'stv5-go' + (!seen ? '' : j === +isP ? ' stv5-yes' : ' stv5-non');
    return fig(html`<${Pm} v=${i} min=${0} max=${PB.length - 1} what="question number" set=${setI}>Question ${i + 1} of ${PB.length}</${Pm}>
      <div className="stv5-qb">${Q.q}</div>
      <div className="stv5-two">${['Binomial', 'Poisson'].map((t, j) => html`<button key=${t} className=${cls(j)} onClick=${() => !seen && setA(Object.assign({}, a, { [i]: j }))}>${t}${seen && j === +isP ? ' ✓' : ''}</button>`)}</div>
      <div className="stv5-eq" style=${{ minHeight: '58px' }}>${seen ? html`<span>${isP ? `μ = ${Q.how || ''}${num(Q.m)}` : `n = ${Q.n}, p = ${num(Q.p)}, q = ${num(1 - Q.p)}`}</span>` : html`<span className="stv5-mu">Is there a number of trials n?</span>`}${seen ? html`<span>${Q.w} = <b>${fix(val)}</b></span>` : html`<span className="stv5-mu">Or an average per period?</span>`}</div>`,
      html`<${Cap} en=${!seen ? `Choose first, then see the numbers. Right so far: ${right}.` : `${ok ? 'Right! ' : 'Not this one. '}${isP ? 'An <b>average in a period</b> and no n: Poisson.' : 'A <b>fixed number of trials</b> and a probability: binomial.'}`} ar=${!seen ? `اختار الأول وبعدين شوف الأرقام. الصح لحد دلوقتي ${right}.` : `${ok ? 'صح! ' : 'مش دي. '}${isP ? 'فيه <b>متوسط في فترة</b> ومفيش n، يبقى Poisson.' : 'فيه <b>عدد محاولات ثابت</b> واحتمال، يبقى binomial.'}`} showAr=${ar} />`);
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-strings': Strings, 'st-binomial': Binomial, 'st-bin-words': BinWords, 'st-poisson': Pois, 'st-unit': Unit, 'st-limit': Limit, 'st-choose': Choose });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Statistics visuals, Lecture 6: the mean as a balance point, the median by crossing out, the mode as the tallest stack, averages of a frequency table,
// spread around one mean, the variance table row by row, quartiles on a number line, skewness with the three averages. Everything is computed from the data.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.stv6-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv6-w p{ margin:0; }
.stv6-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv6-svg text{ fill:var(--ink); font:600 15px var(--body); } .stv6-svg text.stv6-mu{ fill:var(--graphite); } .stv6-svg text.stv6-k{ fill:var(--fig-k); font-weight:800; }
.stv6-ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.stv6-tabs{ display:grid; gap:6px; margin-bottom:8px; }
.stv6-tabs button{ font:700 .84rem/1.2 var(--body); min-height:36px; padding:5px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv6-rg{ display:block; width:100%; margin:8px 0 6px; accent-color:var(--fig-k); min-height:24px; }
.stv6-cd{ display:grid; gap:6px; margin-top:6px; } .stv6-cd div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); text-align:center; padding:5px 2px; min-width:0; }
.stv6-cd small{ display:block; font-size:.8rem; color:var(--graphite); } .stv6-cd b{ font:800 1.02rem/1.25 var(--mono); }
.stv6-cd div.stv6-r{ border-color:var(--pen); } .stv6-cd div.stv6-g{ border-color:var(--ok); } .stv6-cd div.stv6-p{ border-color:var(--fig-k); }
.stv6-row{ display:grid; gap:2px; margin:6px 0 10px; } .stv6-row span{ position:relative; text-align:center; font:700 .82rem/1.9 var(--mono); border:1.3px solid var(--line); border-radius:4px; background:var(--paper); transition:opacity .3s, background .3s; }
.stv6-row span.stv6-x{ opacity:.42; } .stv6-row span.stv6-x::after{ content:""; position:absolute; left:8%; right:8%; top:50%; height:2px; background:var(--pen); transform:rotate(-32deg); }
.stv6-row span.stv6-on{ background:color-mix(in srgb, var(--ok) 24%, var(--paper)); border-color:var(--ok); } .stv6-row span.stv6-q{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); border-color:var(--fig-k); }
.stv6-f{ text-align:center; font:700 .92rem/1.45 var(--mono); min-height:2.9em; display:grid; place-content:center; margin-top:7px !important; border-top:1.5px dashed var(--line); padding-top:5px; }
.stv6-tb{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.stv6-tb > div{ display:grid; min-height:23px; align-items:center; text-align:center; border-top:1px solid var(--line); font:600 .84rem/1.4 var(--mono); padding:0 3px; } .stv6-tb > div:first-child{ border-top:0; font:800 .82rem/1.5 var(--body); background:var(--fig-s); color:#fff; }
.stv6-tb > div.stv6-t{ border-top:2px solid var(--ink); font-weight:800; } .stv6-tb > div.stv6-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.stv6-tb span.stv6-hi{ background:color-mix(in srgb, var(--ok) 26%, var(--paper)); border-radius:4px; }
@media (prefers-reduced-motion: reduce){ .stv6-row span{ transition:none; } }
`;
  if (!document.getElementById('stv6-css')) { const s = document.createElement('style'); s.id = 'stv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const sum = a => a.reduce((x, y) => x + y, 0), up = a => a.slice().sort((x, y) => x - y), bd = s => `<bdi dir="ltr">${s}</bdi>`, r2 = (x, d = 2) => String(+x.toFixed(d)).replace('-', '−');
  const med = a => { const s = up(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  const Tabs = ({ items, v, set }) => html`<div className="stv6-tabs" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Range = ({ v, set, min, max, step = 1, label }) => html`<input className="stv6-rg" type="range" min=${min} max=${max} step=${step} value=${v} aria-label=${label} onInput=${e => set(+e.target.value)} onChange=${e => set(+e.target.value)} />`;
  const Cards = ({ items }) => html`<div className="stv6-cd" style=${{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>${items.map(([s, b, c]) => html`<div key=${s} className=${c || ''}><small>${s}</small><b>${b}</b></div>`)}</div>`;

  /* ── section 0: equal weights on a beam. The beam is level only when the support is under the mean ── */
  function Balance({ ar }) {
    const [x, setX] = useState(9), D = [6, 7, 8, x], m = sum(D) / 4, X = v => 14 + v * 12.2, seen = {};
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr">
      <svg className="stv6-svg" viewBox="0 0 320 130" role="img" aria-label=${`Weights at ${D.join(', ')}; the beam balances at ${r2(m)}`}>
        <path d="M8 74H312" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" />
        ${D.map((v, j) => { const k = seen[v] = (seen[v] || 0) + 1; return html`<circle key=${j} cx=${X(v)} cy=${64 - (k - 1) * 16} r="6.2" fill=${j === 3 ? 'var(--pen)' : 'var(--fig-k)'} stroke="var(--paper)" strokeWidth="1.5" />`; })}
        <text x=${Math.min(296, Math.max(24, X(x)))} y=${x > 5 && x < 9 ? 30 : 48} textAnchor="middle" style=${{ fill: 'var(--pen)' }}>${x}</text>
        <path d=${`M${X(med(D))} 80v14`} stroke="var(--ok)" strokeWidth="4" strokeLinecap="round" /><path d=${`M${X(m)} 78l-13 26h26z`} fill="var(--fig-k)" />
        <text className="stv6-k" x=${Math.min(286, Math.max(34, X(m)))} y="123" textAnchor="middle">${r2(m)}</text></svg>
      <${Range} v=${x} set=${setX} min=${0} max=${24} label="The fourth value" />
      <${Cards} items=${[['Mean ▲', r2(m), 'stv6-p'], ['Median', r2(med(D)), 'stv6-g'], ['Deviations add to', r2(sum(D.map(v => v - m)))]]} /></div></div>
      <${Cap} en=${`Data 6, 7, 8 and <b>${x}</b>. Drag the red weight far away: the mean runs after it, the median hardly moves.`} ar=${`البيانات 6 و 7 و 8 و <b>${x}</b>. ابعد الوزن الأحمر: الـ mean بيجري وراه، والـ median يكاد ميتحركش.`} showAr=${ar} /></figure>`;
  }

  /* ── section 2: arrange, then cross out from both ends ── */
  const MD = [[5, 10, 20, 8, 17], [33, 52, 30, 42, 12, 40, 18, 5, 46, 60, 27, 38]];
  function CrossIn({ d, ar }) {
    const s = up(d), n = s.length, pairs = Math.ceil(n / 2) - 1, odd = n % 2, pos = (n + 1) / 2, a = s[Math.ceil(n / 2) - 1], b = s[Math.floor(n / 2)];
    const steps = [{ en: `${n} values, <b>not arranged</b>. The middle of this list means nothing.`, ar: `عندنا ${n} ${n < 11 ? 'أرقام' : 'رقم'} <b>مش مترتبين</b>. اللي في النص هنا مالوش معنى.` }, { en: `Arrange them. Position = (${n} + 1) / 2 = <b>${pos}</b>.`, ar: `رتبهم. المكان ${bd(`(${n} + 1) / 2 = <b>${pos}</b>`)}.` },
      ...Array.from({ length: pairs }, (_, k) => ({ en: `Cross out the smallest and the largest left: ${s[k]} and ${s[n - 1 - k]}.`, ar: `اشطب أصغر رقم وأكبر رقم باقيين: ${s[k]} و ${s[n - 1 - k]}.` })),
      odd ? { en: `One value is left: median = <b>${a}</b>.`, ar: `فاضل رقم واحد، يبقى الـ median هو <b>${a}</b>.` } : { en: `Two values are left: (${a} + ${b}) / 2 = <b>${(a + b) / 2}</b>. The position was ${pos}, the median is ${(a + b) / 2}.`, ar: `فاضل رقمين: ${bd(`(${a} + ${b}) / 2 = <b>${(a + b) / 2}</b>`)}. المكان كان ${pos} لكن الـ median هو ${(a + b) / 2}.` }];
    const [i, ctl] = useSteps(steps.length, 2300), L = i ? s : d, gone = Math.min(Math.max(i - 1, 0), pairs), end = i === steps.length - 1;
    return html`<div><div className="stv6-w" dir="ltr"><div className="stv6-row" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,${n < 7 ? '46px' : '1fr'}))`, justifyContent: 'center' }}>${L.map((x, j) => html`<span key=${j} className=${j < gone || j >= n - gone ? 'stv6-x' : end ? 'stv6-on' : ''}>${x}</span>`)}</div>
      <p className="stv6-f">${end ? `median = ${r2(med(d))}` : i ? `position ${pos}` : 'raw data'}</p></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></div>`;
  }
  function MedianCross({ ar }) { const [d, setD] = useState(0);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr"><${Tabs} items=${['n odd (5 values)', 'n even (12 values)']} v=${d} set=${setD} /></div><${CrossIn} key=${d} d=${MD[d]} ar=${ar} /></div></figure>`; }

  /* ── section 3: the tallest stack ── */
  const MO = [[8, 3, 5, 7, 5, 3, 6, 5], [11, 8, 10, 17, 8, 12, 17, 6, 17, 8], [8, 3, 5, 7, 5, 3, 8, 7, 5, 3, 8, 7]];
  const modes = d => { const c = {}; d.forEach(x => { c[x] = (c[x] || 0) + 1; }); const k = Object.keys(c).map(Number), mx = Math.max(...Object.values(c)); return { c, k: up(k), mx, m: k.every(x => c[x] === mx) && k.length > 1 ? [] : up(k.filter(x => c[x] === mx)) }; };
  function ModeStacks({ ar }) {
    const [d, setD] = useState(0), { c, k, mx, m } = modes(MO[d]), X = j => 160 + (j - (k.length - 1) / 2) * 42;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr"><${Tabs} items=${['One mode', 'Two modes', 'No mode']} v=${d} set=${setD} />
      <p style=${{ textAlign: 'center', fontWeight: 600 }}>${MO[d].join(', ')}</p>
      <svg className="stv6-svg" viewBox="0 0 320 124" role="img" aria-label=${k.map(x => `${x} appears ${c[x]} times`).join(', ')}><path className="stv6-ax" d="M20 98H300" />${k.map((x, j) => html`<g key=${x}>${Array.from({ length: c[x] }, (_, q) => html`<rect key=${q} x=${X(j) - 15} y=${74 - q * 27} width="30" height="24" rx="5" fill=${m.includes(x) ? 'var(--ok)' : 'var(--graphite)'} opacity=${m.includes(x) ? 1 : .45} />`)}<text className=${m.includes(x) ? '' : 'stv6-mu'} x=${X(j)} y="117" textAnchor="middle">${x}</text></g>`)}</svg></div></div>
      <${Cap} en=${m.length ? `The tallest stack${m.length > 1 ? 's have' : ' has'} ${mx} blocks: mode = <b>${m.join(', ')}</b>. The answer is the <b>value</b>, not the count ${mx}.` : `Every stack has ${mx} blocks. No value is more frequent: <b>no mode</b>.`}
        ar=${m.length ? `أعلى عمود فيه ${mx} مرات، يبقى الـ mode هو <b>${m.join(' و ')}</b>. الإجابة هي <b>القيمة</b> مش عدد المرات ${mx}.` : `كل الأعمدة فيها ${mx}، ومفيش رقم مميز، يبقى <b>مفيش mode</b>.`} showAr=${ar} /></figure>`;
  }

  /* ── section 5: mean, mode and median of a table, with the book's formulas ── */
  const GT = [{ a: 10, w: 10, f: [2, 5, 3] }, { a: 10, w: 10, f: [20, 15, 30, 10, 25] }];
  function GroupIn({ g, ar }) {
    const n = g.f.length, L = g.f.map((_, j) => g.a + j * g.w), x = L.map(l => l + g.w / 2), xf = x.map((v, j) => v * g.f[j]), N = sum(g.f), cf = g.f.map((_, j) => sum(g.f.slice(0, j + 1)));
    const M = g.f.indexOf(Math.max(...g.f)), f1 = g.f[M - 1] || 0, f3 = g.f[M + 1] || 0, mode = L[M] + f3 / (f1 + f3) * g.w, D = cf.findIndex(c => c >= N / 2), P = cf[D] - g.f[D], md = L[D] + (N / 2 - P) / g.f[D] * g.w, mean = sum(xf) / N;
    const steps = [
      { f: 'x = (lower + upper) / 2', en: 'We do not know the exact values, so the <b>midpoint x</b> speaks for its class.', ar: 'القيم الأصلية مش معانا، فـ <b>المركز x</b> بيمثل الفئة كلها.' },
      { f: `mean = ${sum(xf)} / ${N} = ${r2(mean)}`, en: 'Multiply x by f, add, divide by <b>Σf</b> (not by the number of classes).', ar: 'اضرب x في f واجمع واقسم على <b>مجموع التكرارات</b>، مش على عدد الفئات.' },
      { f: `f₁ = ${f1}   f₃ = ${f3}`, en: `<b>Mode</b>: the largest frequency is ${g.f[M]}. Take the one before it, f₁, and the one after it, f₃.`, ar: `الـ <b>mode</b>: أكبر تكرار هو ${g.f[M]}. خد اللي قبله f₁ واللي بعده f₃.` },
      { f: `mode = ${L[M]} + ${f3}/(${f1} + ${f3}) × ${g.w} = ${r2(mode)}`, en: 'Lower limit + f₃ / (f₁ + f₃) × width.', ar: 'الحد الأدنى زائد نصيب f₃ من f₁ و f₃ في طول الفئة.' },
      { f: `position = ${N} / 2 = ${N / 2}`, en: `<b>Median</b>: the first C.f that reaches ${N / 2} is ${cf[D]}. Before it: C.F.P. = ${P}.`, ar: `الـ <b>median</b>: أول متجمع وصل لـ ${N / 2} هو ${cf[D]}، واللي قبله ${P} وده الـ C.F.P.` },
      { f: `median = ${L[D]} + (${N / 2} − ${P})/${g.f[D]} × ${g.w} = ${r2(md)}`, en: 'Lower limit + (position − C.F.P.) / F × width.', ar: 'الحد الأدنى زائد (المكان ناقص C.F.P.) على تكرار الفئة في طولها.' }];
    const [i, ctl] = useSteps(6, 4200), col = '1.25fr .75fr .8fr 1fr .85fr', hi = (j, c) => (c === 'x' && i === 0) || (c === 'xf' && i === 1) || (c === 'f' && (i === 2 || i === 3) && Math.abs(j - M) === 1) || (c === 'cf' && i > 3 && (j === D || j === D - 1)) || (c === 'f' && i === 5 && j === D) ? 'stv6-hi' : '';
    return html`<div><div className="stv6-w" dir="ltr"><div className="stv6-tb"><div style=${{ gridTemplateColumns: col }}>${['Class', 'f', 'x', 'xf', 'C.f'].map(h => html`<span key=${h}>${h}</span>`)}</div>
      ${g.f.map((f, j) => html`<div key=${j} className=${(i === 2 || i === 3) && j === M || i > 3 && j === D ? 'stv6-on' : ''} style=${{ gridTemplateColumns: col }}><span>${j === n - 1 ? `${L[j]}-${L[j] + g.w}` : L[j] + '-'}</span><span className=${hi(j, 'f')}>${f}</span><span className=${hi(j, 'x')}>${x[j]}</span><span className=${hi(j, 'xf')}>${i > 0 ? xf[j] : ''}</span><span className=${hi(j, 'cf')}>${i > 3 ? cf[j] : ''}</span></div>`)}
      <div className="stv6-t" style=${{ gridTemplateColumns: col }}><span>Σ</span><span>${N}</span><span></span><span>${i > 0 ? sum(xf) : ''}</span><span></span></div></div>
      <p className="stv6-f" style=${{ fontSize: '.84rem' }}>${steps[i].f}</p></div><${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></div>`;
  }
  function GroupedTable({ ar }) { const [d, setD] = useState(0);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr"><${Tabs} items=${['Sheet 2', 'Book exercise']} v=${d} set=${setD} /></div><${GroupIn} key=${d} g=${GT[d]} ar=${ar} /></div></figure>`; }

  /* ── section 7: same mean, any spread ── */
  function Spread({ ar }) {
    const [d, setD] = useState(1), D = [10 - d, 10, 10 + d], v = sum(D.map(x => (x - 10) ** 2)) / 2, X = x => 20 + x * 14;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr">
      <p style=${{ textAlign: 'center', fontWeight: 700 }}>Data: ${D.join(', ')}</p><svg className="stv6-svg" viewBox="0 0 320 96" role="img" aria-label=${`Three values ${D.join(', ')} around the mean 10`}><path className="stv6-ax" d="M14 58H306" />${[0, 5, 10, 15, 20].map(x => html`<g key=${x}><path className="stv6-ax" d=${`M${X(x)} 54v8`} /><text className="stv6-mu" x=${X(x)} y="80" textAnchor="middle">${x}</text></g>`)}
        ${d > 0 && html`<path d=${`M${X(10 - d)} 26H${X(10 + d)}`} stroke="var(--pen)" strokeWidth="3" />`}<path d=${`M${X(10)} 14V92`} stroke="var(--fig-k)" strokeWidth="2" strokeDasharray="4 4" />${D.map((x, j) => html`<circle key=${j} cx=${X(x)} cy=${d ? 44 : 46 - j * 15} r="8" fill=${j === 1 ? 'var(--fig-k)' : 'var(--pen)'} />`)}</svg>
      <${Range} v=${d} set=${setD} min=${0} max=${10} label="Distance from the mean" />
      <${Cards} items=${[['Mean', 10, 'stv6-p'], ['Range', 2 * d, 'stv6-r'], ['s', r2(Math.sqrt(v)), 'stv6-g']]} /></div></div>
      <${Cap} en=${d ? `The mean stays 10. s² = (${d * d} + 0 + ${d * d}) / 2 = ${v}, so s = <b>${r2(Math.sqrt(v))}</b>.` : 'No variation at all: range, variance and s are <b>zero</b>. Never negative.'} ar=${d ? `الـ mean ثابت عند 10. والتباين ${bd(`(${d * d} + 0 + ${d * d}) / 2 = ${v}`)} يبقى الـ s هو <b>${r2(Math.sqrt(v))}</b>.` : 'مفيش أي اختلاف: الـ range والـ variance والـ s كلهم <b>صفر</b>. وعمرهم ما يبقوا سالب.'} showAr=${ar} /></figure>`;
  }

  /* ── section 8: the variance table, one row at a time ── */
  const VT = [82, 95, 67, 92];
  function VarTable({ ar }) {
    const n = VT.length, m = sum(VT) / n, dv = VT.map(x => x - m), sq = dv.map(x => x * x), S = sum(sq), s2 = S / (n - 1);
    const steps = [{ f: `mean = ${sum(VT)} / ${n} = ${m}`, en: 'Step 1: the <b>mean</b> of the four scores.', ar: 'الخطوة 1: هات <b>المتوسط</b> بتاع الأربع درجات.' },
      ...VT.map((x, j) => ({ f: `${x} − ${m} = ${r2(dv[j])},   (${r2(dv[j])})² = ${sq[j]}`, en: `Subtract the mean from ${x}, then <b>square</b>.${dv[j] < 0 ? ' The minus disappears.' : ''}`, ar: `اطرح المتوسط من ${x} وبعدين <b>ربّع</b>.${dv[j] < 0 ? ' وعلامة السالب بتختفي.' : ''}` })),
      { f: `Σ = ${S}`, en: `Deviations add to <b>${sum(dv)}</b>: a free check. The squares add to <b>${S}</b>.`, ar: `مجموع الانحرافات <b>${sum(dv)}</b> ودي مراجعة ببلاش. ومجموع المربعات <b>${S}</b>.` },
      { f: `s² = ${S} / (${n} − 1) = ${s2.toFixed(2)}`, en: 'A <b>sample</b>: divide by n − 1 = 3, not by 4.', ar: `دي <b>عينة</b>: اقسم على 3 مش على 4.` },
      { f: `s = √${s2.toFixed(2)} = ${Math.sqrt(s2).toFixed(2)}`, en: 'The <b>standard deviation</b> is the square root. Do not stop at the variance!', ar: 'الـ <b>standard deviation</b> هو الجذر. متقفش عند الـ variance!' }];
    const [i, ctl] = useSteps(steps.length, 3000), c = '1fr 1.2fr 1.3fr';
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr"><div className="stv6-tb"><div style=${{ gridTemplateColumns: c }}><span>x</span><span>x − mean</span><span>(x − mean)²</span></div>
      ${VT.map((x, j) => html`<div key=${x} className=${i === j + 1 ? 'stv6-on' : ''} style=${{ gridTemplateColumns: c }}><span>${x}</span><span>${i > j ? r2(dv[j]) : ''}</span><span>${i > j ? sq[j] : ''}</span></div>`)}
      <div className="stv6-t" style=${{ gridTemplateColumns: c }}><span>${sum(VT)}</span><span>${i > n ? sum(dv) : ''}</span><span>${i > n ? S : ''}</span></div></div>
      <p className="stv6-f">${steps[i].f}</p></div></div><${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: positions first, then values ── */
  const QD = [[47, 28, 39, 51, 33, 37, 59, 24, 33], [15, 8, 29, 33, 26, 17, 18, 11, 21, 41, 12]];
  const at = (s, p) => Number.isInteger(p) ? [s[p - 1]] : [s[Math.floor(p) - 1], s[Math.floor(p)]];
  function QuartIn({ d, ar }) {
    const s = up(d), n = s.length, p = [1, 2, 3].map(k => (n + 1) * k / 4), v = p.map(q => at(s, q)), Q = v.map(a => sum(a) / a.length);
    const say = k => v[k].length > 1 ? `(${v[k][0]} + ${v[k][1]}) / 2 = ${Q[k]}` : String(Q[k]);
    const st = k => ({ f: `Q${k + 1} = ${say(k)}`, en: `Q${k + 1}: position (${n} + 1) × ${k + 1}/4 = <b>${p[k]}</b>${v[k].length > 1 ? ', between two values: take the average' : ''}.`, ar: `مكان الـ Q${k + 1} هو ${bd(`(${n} + 1) × ${k + 1}/4 = <b>${p[k]}</b>`)}${v[k].length > 1 ? '، بين رقمين، يبقى خد متوسطهم' : ''}.` });
    const steps = [{ f: `n = ${n}`, en: '<b>Rank</b> the data first.', ar: 'أول حاجة <b>رتب</b> البيانات.' }, { ...st(1), en: st(1).en.replace('Q2:', 'Q2 is the <b>median</b>:') }, st(0), st(2), { f: `IQR = ${Q[2]} − ${Q[0]} = ${Q[2] - Q[0]}`, en: 'The <b>IQR</b> is the width of the middle 50%.', ar: 'الـ <b>IQR</b> هو عرض الـ 50% اللي في النص.' }];
    const [i, ctl] = useSteps(5, 3400), show = [i > 1, i > 0, i > 2], lo = s[0], hi = s[n - 1], X = x => 18 + 284 * (x - lo) / (hi - lo), k = [-1, 1, 0, 2, -1][i];
    return html`<div><div className="stv6-w" dir="ltr"><div className="stv6-row" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${s.map((x, j) => { const hit = q => Number.isInteger(p[q]) ? j === p[q] - 1 : j === Math.floor(p[q]) - 1 || j === Math.floor(p[q]); return html`<span key=${j} className=${k >= 0 && hit(k) ? 'stv6-q' : ''}>${x}</span>`; })}</div>
      <svg className="stv6-svg" viewBox="0 0 320 86" role="img" aria-label=${`Quartiles ${Q.join(', ')} on a number line`}>${i === 4 && html`<rect x=${X(Q[0])} y="34" width=${X(Q[2]) - X(Q[0])} height="22" fill="color-mix(in srgb, var(--ok) 30%, var(--paper))" stroke="var(--ok)" strokeWidth="2" />`}<path className="stv6-ax" d="M10 45H310" />${s.map((x, j) => html`<circle key=${j} cx=${X(x)} cy="45" r="4.5" fill="var(--graphite)" />`)}
        ${Q.map((q, j) => show[j] && html`<g key=${j}><path d=${`M${X(q)} 26V64`} stroke="var(--fig-k)" strokeWidth="3" /><text className="stv6-k" x=${X(q)} y="19" textAnchor="middle">${'Q' + (j + 1)}</text><text x=${X(q)} y="81" textAnchor="middle">${q}</text></g>`)}</svg>
      <p className="stv6-f" style=${{ minHeight: '1.6em' }}>${steps[i].f}</p></div><${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></div>`;
  }
  function Quartiles({ ar }) { const [d, setD] = useState(0);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr"><${Tabs} items=${['Lecture: 9 ages', 'Book: 11 values']} v=${d} set=${setD} /></div><${QuartIn} key=${d} d=${QD[d]} ar=${ar} /></div></figure>`; }

  /* ── section 12: one curve, bent from left to right. Mode, median and mean are computed from the curve (a beta curve, scale 0 to 100) ── */
  function Skew({ ar }) {
    const [k, setK] = useState(4), a = 4 - k / 2, b = 4 + k / 2, F = x => x ** (a - 1) * (1 - x) ** (b - 1), G = Array.from({ length: 401 }, (_, j) => j / 400), Y = G.map(F), top = Math.max(...Y), tot = sum(Y);
    let c = 0, md = 0; for (let j = 0; j < 401; j++) { c += Y[j]; if (c >= tot / 2) { md = G[j] - (c - tot / 2) / Y[j] / 400 + 1 / 800; break; } }
    const mo = (a - 1) / (a + b - 2), me = a / (a + b), X = x => 12 + 296 * x, H = x => 118 - 100 * F(x) / top, V = [['mode', mo, 'var(--ok)'], ['median', md, 'var(--fig-k)'], ['mean', me, 'var(--pen)']], o = k >= 0 ? V : V.slice().reverse(), z = x => Math.round(x * 100);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv6-w" dir="ltr">
      <svg className="stv6-svg" viewBox="0 0 320 128" role="img" aria-label=${k ? `Curve with the long tail on the ${k > 0 ? 'right' : 'left'}` : 'Symmetric curve'}><path d=${'M' + G.filter((_, j) => j % 5 === 0).map(x => X(x).toFixed(1) + ' ' + H(x).toFixed(1)).join('L') + 'Z'} fill="color-mix(in srgb, var(--fig-k) 14%, var(--paper))" stroke="var(--ink)" strokeWidth="2.4" strokeLinejoin="round" /><path className="stv6-ax" d="M8 118H312" />${V.map(([n, x, cl], j) => html`<path key=${n} d=${`M${X(x)} 118V${H(x)}`} stroke=${cl} strokeWidth=${k ? 3 : 5 - j * 2 + 2} />`)}</svg>
      <${Range} v=${k} set=${setK} min=${-5} max=${5} label="Skewness, from left to right" />
      <${Cards} items=${o.map(([n, x]) => [n, z(x), n === 'mean' ? 'stv6-r' : n === 'mode' ? 'stv6-g' : 'stv6-p'])} /></div></div>
      <${Cap} en=${k > 0 ? 'Long tail on the <b>right</b>: <b>positive</b> skewness. mode &lt; median &lt; mean.' : k < 0 ? 'Long tail on the <b>left</b>: <b>negative</b> skewness. mean &lt; median &lt; mode.' : '<b>Symmetric</b>: mean = median = mode. Skewness is zero.'} ar=${k > 0 ? `الديل الطويل <b>يمين</b>، يبقى الالتواء <b>موجب</b>: ${bd('mode &lt; median &lt; mean')}.` : k < 0 ? `الديل الطويل <b>شمال</b>، يبقى الالتواء <b>سالب</b>: ${bd('mean &lt; median &lt; mode')}.` : 'المنحنى <b>متماثل</b>: التلاتة متساويين، والالتواء صفر.'} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-balance6': Balance, 'st-median-cross': MedianCross, 'st-mode-stacks': ModeStacks, 'st-grouped': GroupedTable, 'st-spread6': Spread, 'st-var-table': VarTable, 'st-quartiles': Quartiles, 'st-skew': Skew });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Statistics visuals, Lecture 7: the bell and its facts, mean and standard deviation, the z ruler, reading the course table, the six cases, a full problem from x to z,
// backwards from an area to x, uniform and exponential areas. Curves, areas and answers are computed here (the area function gives all 360 cells of the course table).
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.stv7-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.stv7-w p{ margin:0; }
.stv7-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv7-svg text{ fill:var(--ink); font:600 15px var(--body); text-anchor:middle; }
.stv7-svg text.stv7-mu{ fill:var(--graphite); } .stv7-svg text.stv7-k{ fill:var(--fig-k); font-weight:800; } .stv7-svg text.stv7-p{ fill:var(--pen); font-weight:800; } .stv7-svg text.stv7-s{ text-anchor:start; } .stv7-svg text.stv7-e{ text-anchor:end; }
.stv7-ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.stv7-c{ fill:none; stroke:var(--ink); stroke-width:2.4; stroke-linejoin:round; }
.stv7-c.stv7-on{ stroke:var(--fig-k); stroke-width:3.4; } .stv7-c.stv7-of{ stroke:var(--graphite); stroke-width:1.6; opacity:.55; }
.stv7-f{ fill:color-mix(in srgb, var(--fig-k) 42%, var(--paper)); } .stv7-g{ fill:color-mix(in srgb, var(--pen) 16%, var(--paper)); }
.stv7-v{ stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:4 3; fill:none; } .stv7-v2{ stroke:var(--fig-k); stroke-width:2.2; fill:none; } .stv7-br{ stroke:var(--pen); stroke-width:2.2; fill:none; }
.stv7-tabs{ display:grid; gap:5px; margin-bottom:7px; }
.stv7-tabs button{ font:700 .82rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv7-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; margin-top:6px; }
.stv7-l{ display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:25px; font:600 .86rem/1.35 var(--mono); } .stv7-l small{ font:600 .8rem/1.2 var(--body); color:var(--graphite); } .stv7-l b{ color:var(--fig-k); } .stv7-l.stv7-of{ visibility:hidden; }
.stv7-fr{ display:inline-grid; vertical-align:middle; text-align:center; line-height:1.15; } .stv7-fr i{ font-style:normal; padding:0 3px; } .stv7-fr i:first-child{ border-bottom:1.5px solid currentColor; }
.stv7-big{ text-align:center; font:700 1rem/1.5 var(--mono); } .stv7-big b{ color:var(--fig-k); }
.stv7-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font:600 .8rem/1.9 var(--mono); text-align:center; }
.stv7-tb span{ border-top:1px solid var(--line); } .stv7-tb .stv7-h{ border-top:0; color:var(--graphite); background:color-mix(in srgb, var(--graphite) 12%, var(--paper)); } .stv7-tb .stv7-r{ color:var(--graphite); background:color-mix(in srgb, var(--graphite) 12%, var(--paper)); }
.stv7-tb .stv7-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); color:var(--ink); } .stv7-tb .stv7-hit{ background:var(--fig-s); color:#fff; font-weight:800; }
.stv7-rg{ display:grid; grid-template-columns:38px minmax(0,1fr) 38px; gap:8px; align-items:center; margin-top:4px; } .stv7-rg input{ width:100%; min-width:0; accent-color:var(--fig-s); height:30px; margin:0; } .stv7-rg button{ font:800 1.05rem/1 var(--body); min-height:34px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; padding:0; }
`;
  if (!document.getElementById('stv7-css')) { const s = document.createElement('style'); s.id = 'stv7-css'; s.textContent = CSS; document.head.appendChild(s); }

  // area under the standard normal curve from 0 to |z|, by its series; ar4 gives the number the course table prints (z with two decimals, area with four)
  const area = z => { const x = Math.abs(z) / Math.SQRT2; let s = 0, t = x; for (let n = 0; n < 300 && Math.abs(t) > 1e-17;) { s += t / (2 * n + 1); n++; t *= -x * x / n; } return s / Math.sqrt(Math.PI); };
  const r2 = z => Math.sign(z) * Math.round(Math.abs(z) * 100 + 1e-7) / 100, ar4 = z => Math.round(area(r2(z)) * 1e4), f4 = n => (n / 1e4).toFixed(4), tab = n => f4(n).slice(1);
  const mn = v => String(v).replace('-', '−'), bd = s => `<bdi dir="ltr">${s}</bdi>`;
  // P(lo < Z < hi) from table numbers; null = no limit on that side
  const solve = (lo, hi) => {
    const a = lo == null ? null : ar4(lo), b = hi == null ? null : ar4(hi), T = (op, p, q, v) => ({ op, ex: `${p} ${op} ${q}`, ans: f4(v) });
    if (hi == null) return lo > 0 ? T('−', '0.5', tab(a), 5000 - a) : T('+', '0.5', tab(a), 5000 + a);
    if (lo == null) return hi < 0 ? T('−', '0.5', tab(b), 5000 - b) : T('+', '0.5', tab(b), 5000 + b);
    return lo < 0 && hi > 0 ? T('+', tab(a), tab(b), a + b) : T('−', tab(Math.max(a, b)), tab(Math.min(a, b)), Math.abs(a - b)); };
  const Tabs = ({ n, items, v, set, label }) => html`<div className="stv7-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} aria-label=${label ? label + ' ' + x : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fr = ({ a, b }) => html`<span className="stv7-fr"><i>${a}</i><i>${b}</i></span>`;

  // the bell on a z axis: 41 px for one standard deviation, centre at 160
  const ZX = z => 160 + 41 * Math.max(-3.65, Math.min(3.65, z)), BASE = 104, TOP = 92, ZY = z => BASE - TOP * Math.exp(-z * z / 2);
  const pts = (a, b) => Array.from({ length: 61 }, (_, i) => { const z = a + (b - a) * i / 60; return ZX(z).toFixed(1) + ' ' + ZY(z).toFixed(1); }).join('L');
  const fill = (a, b) => { a = a == null ? -3.65 : a; b = b == null ? 3.65 : b; return `M${ZX(a)} ${BASE}L${pts(a, b)}L${ZX(b)} ${BASE}Z`; };
  const Bell = ({ children, over, label, h = 146 }) => html`<svg className="stv7-svg" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}>${children}<path className="stv7-c" d=${'M' + pts(-3.65, 3.65)} /><path className="stv7-ax" d=${`M6 ${BASE}H314`} />${over}</svg>`;

  /* ── section 1: the facts of the bell, one at a time ── */
  function Facts({ ar }) {
    const steps = [
      { en: 'The normal curve is <b>bell shaped</b>.', ar: 'المنحنى الـ normal شكله زي <b>الجرس</b>.' },
      { en: '<b>Symmetrical</b> around the mean μ: fold it there and the two halves match.', ar: '<b>متماثل</b> حوالين المتوسط: لو طويته من النص الناحيتين هيركبوا على بعض.' },
      { en: '<b>Mean = median = mode</b>, all under the top.', ar: 'المتوسط والـ median والـ mode <b>متساويين</b>، والتلاتة تحت القمة.' },
      { en: 'The <b>tails</b> go to −∞ and +∞. They get closer to the axis and never touch it.', ar: 'الطرفين <b>(tails)</b> رايحين لما لا نهاية، وبيقربوا من المحور من غير ما يلمسوه.' },
      { en: 'The <b>total area is 1</b>.', ar: '<b>المساحة الكلية بتساوي 1</b>.' },
      { en: 'So each half is <b>0.5</b>. You will use this 0.5 in almost every problem.', ar: 'يبقى كل نص مساحته <b>0.5</b>، وهنستخدمها في كل مسألة تقريباً.' }];
    const [i, ctl] = useSteps(steps.length, 3000);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Bell} label=${'The normal curve. ' + steps[i].en.replace(/<[^>]+>/g, '')} over=${html`<g>
          ${i > 0 && html`<path className="stv7-v" d=${`M160 ${BASE}V6`} />`}
          ${i === 2 ? html`<g><text className="stv7-k" x="160" y="122">mean = median = mode</text></g>` : i > 0 ? html`<text x="160" y="122">μ</text>` : null}
          ${i === 3 && html`<g><path className="stv7-v2" d="M40 88H8M16 82L8 88L16 94M280 88H312M304 82L312 88L304 94" /><text className="stv7-k" x="26" y="122">−∞</text><text className="stv7-k" x="294" y="122">+∞</text></g>`}
          ${i === 4 && html`<text className="stv7-k" x="160" y="76">1</text>`}${i === 5 && html`<g><text className="stv7-k" x="134" y="82">0.5</text><text className="stv7-p" x="186" y="82">0.5</text></g>`}</g>`}>
        ${(i === 1 || i === 5) && html`<g><path className="stv7-f" d=${fill(null, 0)} /><path className="stv7-g" d=${fill(0, null)} /></g>`}${i === 4 && html`<path className="stv7-f" d=${fill(null, null)} />`}</${Bell}></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 2: the two figures of the slide ── */
  const FAM = [{ v: [[50, 5], [50, 10], [50, 16]], a: 0, b: 100, t: [0, 25, 50, 75, 100] }, { v: [[20, 5], [30, 5], [40, 5]], a: 0, b: 60, t: [0, 20, 30, 40, 60] }];
  function MuSigma({ ar }) {
    const [d, setD] = useState(0), [k, setK] = useState(2), F = FAM[d], [mu, sd] = F.v[k];
    const X = x => 14 + 292 * (x - F.a) / (F.b - F.a), Y = (x, m, s) => 122 - 112 * 5 / s * Math.exp(-((x - m) ** 2) / (2 * s * s));
    const P = (m, s) => 'M' + Array.from({ length: 121 }, (_, i) => { const x = F.a + (F.b - F.a) * i / 120; return X(x).toFixed(1) + ' ' + Y(x, m, s).toFixed(1); }).join('L');
    const cap = d === 0 ? [`μ stays 50, σ = <b>${sd}</b>. ${k === 0 ? 'Smallest σ: <b>high and narrow</b>.' : k === 2 ? 'Largest σ: <b>low and wide</b>.' : 'In between.'} The centre never moves and the area is always 1.`, `المتوسط ثابت 50 والـ σ دلوقتي <b>${sd}</b>. ${k === 0 ? 'أصغر σ: المنحنى <b>عالي وضيق</b>.' : k === 2 ? 'أكبر σ: المنحنى <b>واطي وعريض</b>.' : 'في النص بينهم.'} المركز مابيتحركش والمساحة دايماً 1.`]
      : [`σ stays 5, μ = <b>${mu}</b>. The same shape, only <b>moved</b>: larger μ, further right.`, `الـ σ ثابتة 5 والمتوسط <b>${mu}</b>. نفس الشكل بالظبط بس <b>اتحرك</b>: كل ما المتوسط يكبر يروح يمين.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Tabs} n=${2} items=${['Change σ', 'Change μ']} v=${d} set=${setD} />
      <svg className="stv7-svg" viewBox="0 0 320 146" role="img" aria-label=${`Normal curve with mean ${mu} and standard deviation ${sd}, beside two others`}>
        ${F.v.map(([m, s], j) => j !== k && html`<path key=${j} className="stv7-c stv7-of" d=${P(m, s)} />`)}<path className="stv7-v" d=${`M${X(mu)} 122V8`} /><path className="stv7-c stv7-on" d=${P(mu, sd)} /><path className="stv7-ax" d="M8 122H312" />
        ${F.t.map(v => html`<text key=${v} className=${v === mu ? 'stv7-k' : 'stv7-mu'} x=${Math.min(X(v), 304)} y="141">${v}</text>`)}</svg>
      <div style=${{ height: '7px' }}></div><${Tabs} n=${3} items=${F.v.map(([m, s]) => d ? 'μ = ' + m : 'σ = ' + s)} v=${k} set=${setK} /></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 4: the same point on two rulers, x and z ── */
  const ZM = 50, ZS = 10;
  function ZRuler({ ar }) {
    const [x, setX] = useState(60), z = (x - ZM) / ZS, zt = mn(+z.toFixed(1)), n = +Math.abs(z).toFixed(1), set = v => setX(Math.max(20, Math.min(80, v)));
    const en = z === 0 ? 'x is the mean itself, so <b>z = 0</b>.' : `x = ${x} is <b>${n}</b> standard deviation${n === 1 ? '' : 's'} to the <b>${z > 0 ? 'right' : 'left'}</b> of the mean${z < 0 ? ', so z is <b>negative</b>' : ''}.`;
    const a = z === 0 ? 'القيمة دي هي المتوسط نفسه، يبقى z بصفر.' : `القيمة ${x} بعيدة عن المتوسط <b>${n}</b> standard deviation ناحية <b>${z > 0 ? 'اليمين' : 'الشمال'}</b>${z < 0 ? '، فـ z <b>سالبة</b>' : ''}.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <svg className="stv7-svg" viewBox="0 0 320 166" role="img" aria-label=${`x = ${x} on the x ruler is z = ${zt} on the z ruler`}>
        <path className="stv7-c" d=${'M' + pts(-3.65, 3.65)} />${z !== 0 && html`<path className="stv7-br" d=${`M160 ${ZY(z) - 0}H${ZX(z)}`} />`}<path className="stv7-v2" d=${`M${ZX(z)} ${ZY(z)}V150`} /><circle cx=${ZX(z)} cy=${ZY(z)} r="5" fill="var(--fig-k)" />
        <path className="stv7-ax" d="M6 104H314M6 140H314" />${[-3, -2, -1, 0, 1, 2, 3].map(q => html`<g key=${q}><path className="stv7-ax" d=${`M${ZX(q)} 100V108M${ZX(q)} 136V144`} /><text className="stv7-mu" x=${ZX(q)} y="124">${ZM + ZS * q}</text><text className="stv7-mu" x=${ZX(q)} y="161">${mn(q)}</text></g>`)}
        <text className="stv7-s" x="6" y="96">x</text><text className="stv7-s" x="4" y="135">z</text></svg>
      <div className="stv7-rg"><button aria-label="Smaller x" onClick=${() => set(x - 1)}>−</button><input type="range" min="20" max="80" step="1" value=${x} aria-label="The value x" onChange=${e => set(+e.target.value)} /><button aria-label="Larger x" onClick=${() => set(x + 1)}>+</button></div>
      <div className="stv7-bx stv7-big">z = <${Fr} a=${x + ' − ' + ZM} b=${ZS} /> = <b>${zt}</b></div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /></figure>`;
  }

  /* ── section 5: row, column, cell: a window of the course table around the wanted z ── */
  const TZ = [2.23, -2.23, 0.67, 1.96, 0.5, 0.05];
  function ZTable({ ar }) {
    const [k, setK] = useState(0), z = TZ[k], p = Math.abs(z).toFixed(2), row = +p.slice(0, 3), col = +p.slice(3), A = tab(ar4(z));
    const r0 = Math.max(0, Math.round(row * 10) - 2), c0 = Math.max(0, Math.min(5, col - 2)), rows = [0, 1, 2, 3, 4].map(j => (r0 + j) / 10), cols = [0, 1, 2, 3, 4].map(j => c0 + j), cl = '.0' + col;
    const steps = [
      { en: `Write z with two decimals: <b>${p}</b>${z < 0 ? '. Drop the minus sign for now' : ''}.`, ar: `اكتب z برقمين بعد العلامة: <b>${p}</b>${z < 0 ? '، وسيب السالب دلوقتي' : ''}.` },
      { en: `First column = integer + first decimal: row <b>${row.toFixed(1)}</b>.`, ar: `العمود الأول فيه الرقم الصحيح وأول رقم عشري: صف <b>${row.toFixed(1)}</b>.` },
      { en: `Top row = second decimal: column <b>${cl}</b>.`, ar: `السطر اللي فوق فيه تاني رقم عشري: عمود <b>${cl}</b>.` },
      { en: `They meet at <b>${A}</b>: the area from 0 to ${p}.`, ar: `بيتقابلوا عند <b>${A}</b>: ودي المساحة من 0 لـ ${p}.` },
      z < 0 ? { en: `The curve is symmetrical, so the area from ${mn(z)} to 0 is the same <b>${A}</b>. An area is never negative.`, ar: `المنحنى متماثل، فالمساحة من ${bd(mn(z))} لـ 0 هي نفسها <b>${A}</b>. والمساحة عمرها ما تبقى سالبة.` }
        : z === 0.5 ? { en: 'Careful: <b>0.5</b> is row 0.5, column .00. Do not mix it with 0.05.', ar: 'خد بالك: الـ <b>0.5</b> هي صف 0.5 وعمود .00، مش زي 0.05.' }
        : z === 0.05 ? { en: 'Careful: <b>0.05</b> is row 0.0, column .05. Do not mix it with 0.5.', ar: 'خد بالك: الـ <b>0.05</b> هي صف 0.0 وعمود .05، مش زي 0.5.' }
        : { en: `This is not the final answer yet. The table gives only the piece from 0 to ${p}.`, ar: `دي لسه مش الإجابة. الجدول بيدي الحتة من 0 لـ ${p} بس.` }];
    const [i, ctl] = useSteps(steps.length, 2900);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Tabs} n=${6} items=${TZ.map(mn)} v=${k} set=${j => { setK(j); ctl.replay(); }} label="z =" />
      <div className="stv7-tb" style=${{ gridTemplateColumns: '36px repeat(5, minmax(0,1fr))' }}><span className="stv7-h">z</span>${cols.map(c => html`<span key=${'h' + c} className=${'stv7-h' + (i > 1 && c === col ? ' stv7-on' : '')}>.0${c}</span>`)}
        ${rows.map(r => html`<${React.Fragment} key=${r}><span className=${'stv7-r' + (i > 0 && r === row ? ' stv7-on' : '')}>${r.toFixed(1)}</span>${cols.map(c => html`<span key=${c} className=${i > 2 && r === row && c === col ? 'stv7-hit' : (i > 0 && r === row) || (i > 1 && c === col) ? 'stv7-on' : ''}>${tab(ar4(r + c / 100))}</span>`)}</${React.Fragment}>`)}</div>
      <div className="stv7-bx stv7-big">${z < 0 && i === 4 ? `P(${mn(z)} < Z < 0)` : `P(0 < Z < ${p})`} = <b>${i > 2 ? A : '?'}</b></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: the six cases, with the lecture's own numbers ── */
  const pz = (lo, hi) => 'P(' + (lo == null ? `Z < ${mn(hi)}` : hi == null ? `Z > ${mn(lo)}` : `${mn(lo)} < Z < ${mn(hi)}`) + ')';
  const SIX = [[1.6, null], [null, -2.23], [null, 1.52], [-2.26, null], [-0.5, 1], [1, 1.6]];
  function SixCases({ ar }) {
    const [k, setK] = useState(0), [lo, hi] = SIX[k], S = solve(lo, hi), one = lo == null || hi == null, z = lo == null ? hi : lo, tail = one && S.op === '−', same = !one && S.op === '−';
    const steps = [
      { en: `Shade what is wanted. ${tail ? 'The zero is <b>not</b> inside: a tail, less than half.' : one ? 'The zero <b>is</b> inside: more than half.' : same ? 'Both limits are on the <b>same side</b> of 0.' : 'The limits are on <b>opposite sides</b> of 0.'}`, ar: `ظلل المطلوب. ${tail ? 'الصفر <b>مش جواه</b>: يبقى طرف، أقل من النص.' : one ? 'الصفر <b>جواه</b>: يبقى أكبر من النص.' : same ? 'الحدين في <b>نفس الناحية</b> من الصفر.' : 'كل حد في <b>ناحية</b> من الصفر.'}` },
      one ? { en: `The table gives only the piece from 0 to ${Math.abs(z)}: <b>${tab(ar4(z))}</b>.`, ar: `الجدول بيدي الحتة من 0 لـ ${Math.abs(z)} بس: <b>${tab(ar4(z))}</b>.` } : { en: `The table gives two pieces from 0: <b>${tab(ar4(lo))}</b> and <b>${tab(ar4(hi))}</b>.`, ar: `الجدول بيدي حتتين من الصفر: <b>${tab(ar4(lo))}</b> و <b>${tab(ar4(hi))}</b>.` },
      { en: tail ? '<b>Subtract</b> the piece from the half.' : one ? 'A whole half <b>plus</b> the piece.' : same ? '<b>Subtract</b> the smaller piece from the larger.' : '<b>Add</b> the two pieces.', ar: tail ? '<b>اطرح</b> الحتة دي من النص.' : one ? 'نص كامل <b>زائد</b> الحتة.' : same ? '<b>اطرح</b> الصغيرة من الكبيرة.' : '<b>اجمع</b> الحتتين.' }];
    const [i, ctl] = useSteps(3, 3400), br = (a, y) => html`<path className="stv7-br" d=${`M${ZX(0)} ${y}H${ZX(a)}M${ZX(0)} ${y - 5}V${y + 5}M${ZX(a)} ${y - 5}V${y + 5}`} />`;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Tabs} n=${2} items=${SIX.map(s => pz(...s))} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Bell} h=${146} label=${pz(lo, hi) + ' shaded under the bell'} over=${html`<g><path className="stv7-v" d=${`M160 ${BASE}V12`} /><text x="160" y="121">0</text>${[lo, hi].map((v, j) => v != null && html`<g key=${j}><path className="stv7-v2" d=${`M${ZX(v)} ${BASE + 4}V${ZY(v)}`} /><text className="stv7-k" x=${ZX(v)} y="121">${mn(v)}</text></g>`)}
          ${i > 0 && (one ? br(z, 130) : html`<g>${br(lo, 129)}${br(hi, same ? 139 : 129)}</g>`)}</g>`}><path className="stv7-f" d=${fill(lo, hi)} /></${Bell}>
      <div className="stv7-bx stv7-big">${i < 2 ? '? ' : S.ex} = <b>${i < 2 ? '?' : S.ans}</b></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: a whole problem, line by line ── */
  const PB = [
    { n: 'Computer', m: 50, s: 10, lo: 45, hi: 60, en: 'Time to build a computer, in minutes. Between 45 and 60?', ar: 'وقت تجميع كمبيوتر بالدقايق. احتمال يبقى بين 45 و 60؟' },
    { n: 'Income', m: 1000, s: 100, lo: null, hi: 790, en: 'Weekly income of shift foremen. Less than 790?', ar: 'الدخل الأسبوعي لمشرفي الوردية. احتمال يبقى أقل من 790؟' },
    { n: 'Income 2', m: 1000, s: 100, lo: 840, hi: 1200, en: 'The same income. Between 840 and 1200?', ar: 'نفس الدخل. احتمال يبقى بين 840 و 1200؟' },
    { n: 'Fires', m: 4300, s: 750, lo: 2500, hi: 4200, en: 'Acres burned per year. Between 2500 and 4200?', ar: 'مساحة حرائق الغابات في السنة. احتمال تبقى بين 2500 و 4200؟' },
    { n: 'X > 44', m: 32, s: 5, lo: 44, hi: null, en: 'Revision sheet: P(X > 44)?', ar: 'من شيت المراجعة: احتمال X تبقى أكبر من 44؟' },
    { n: 'X < 35', m: 25, s: 4, lo: null, hi: 35, en: 'Revision sheet: P(X < 35)?', ar: 'من شيت المراجعة: احتمال X تبقى أقل من 35؟' }];
  function XtoZ({ ar }) {
    const [k, setK] = useState(0), Q = PB[k], L = [Q.lo, Q.hi].filter(v => v != null), zs = v => r2((v - Q.m) / Q.s), zl = Q.lo == null ? null : zs(Q.lo), zh = Q.hi == null ? null : zs(Q.hi), S = solve(zl, zh);
    const why = L.length === 1 ? (S.op === '−' ? ['A tail: <b>subtract</b> from 0.5.', 'طرف: <b>اطرح</b> من 0.5.'] : ['More than half: <b>add</b> 0.5.', 'أكبر من النص: <b>زود</b> 0.5.']) : S.op === '+' ? ['Opposite sides of 0: <b>add</b>.', 'كل واحدة في ناحية: <b>اجمع</b>.'] : ['Both on the same side of 0: <b>subtract</b>, larger minus smaller.', 'الاتنين في نفس الناحية: <b>اطرح</b> الصغيرة من الكبيرة.'];
    const steps = [
      { en: `${Q.en} Here μ = ${Q.m}, σ = ${Q.s}.`, ar: `${Q.ar} المتوسط ${Q.m} والـ σ بتساوي ${Q.s}.` },
      { en: 'Draw the bell and <b>shade</b> what is wanted.', ar: 'ارسم الجرس و<b>ظلل</b> المطلوب.' },
      { en: 'Change every x to <b>z</b>: subtract μ, divide by σ.', ar: 'حول كل x لـ <b>z</b>: اطرح المتوسط واقسم على σ.' },
      { en: 'Read the area from 0 to each z in the table. Ignore the minus sign.', ar: 'اقرا من الجدول المساحة من 0 لكل z، وسيب السالب.' },
      { en: `${why[0]} Answer: <b>${S.ans}</b>.`, ar: `${why[1]} الناتج <b>${S.ans}</b>.` }];
    const [i, ctl] = useSteps(steps.length, 3600);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Tabs} n=${3} items=${PB.map(p => p.n)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Bell} h=${142} label=${`Bell with mean ${Q.m}; the limits are ${L.join(' and ')}`} over=${html`<g><path className="stv7-v" d=${`M160 ${BASE}V12`} /><text className="stv7-mu" x="160" y="139">${i < 2 ? 'μ = ' + Q.m : 'z = 0'}</text>
          ${i > 0 && L.map(v => html`<g key=${v}><path className="stv7-v2" d=${`M${ZX(zs(v))} ${BASE + 4}V${ZY(zs(v))}`} /><text className="stv7-k" x=${ZX(zs(v))} y="121">${i < 2 ? v : mn(zs(v).toFixed(2))}</text></g>`)}</g>`}>${i > 0 && html`<path className="stv7-f" d=${fill(zl, zh)} />`}</${Bell}>
      <div className="stv7-bx">${L.map(v => html`<div key=${v} className=${'stv7-l' + (i > 1 ? '' : ' stv7-of')}><span>z = <${Fr} a=${v + ' − ' + Q.m} b=${Q.s} /> = <b>${mn(zs(v).toFixed(2))}</b></span><span style=${{ visibility: i > 2 ? 'visible' : 'hidden' }}><small>area</small> ${tab(ar4(zs(v)))}</span></div>`)}
        <div className=${'stv7-l' + (i > 3 ? '' : ' stv7-of')}><span>${S.ex}</span><b>= ${S.ans}</b></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the table from the inside to the edge (mean 100, standard deviation 15: our numbers) ── */
  const nearest = A => { let b = 0; for (let j = 0; j < 360; j++) if (Math.abs(ar4(j / 100) - A) < Math.abs(ar4(b / 100) - A)) b = j; return b / 100; };
  const BK = [{ n: 'Top 2.5%', t: 250, up: 1 }, { n: 'Top 1%', t: 100, up: 1 }, { n: 'Bottom 10%', t: 1000, up: 0 }], BM = 100, BS = 15;
  function Backwards({ ar }) {
    const [k, setK] = useState(0), Q = BK[k], A = 5000 - Q.t, z0 = nearest(A), z = Q.up ? z0 : -z0, exact = ar4(z0) === A, x = (BM + z * BS).toFixed(2).replace(/0$/, '');
    const steps = [
      { en: `μ = ${BM}, σ = ${BS} (our numbers). Which x has <b>${Q.n.split(' ')[1]}</b> of the data ${Q.up ? 'above' : 'below'} it?`, ar: `المتوسط ${BM} والـ σ بتساوي ${BS} (أرقام من عندنا). أنهي x ${Q.up ? 'فوقها' : 'تحتها'} <b>${bd(Q.n.split(' ')[1])}</b> من البيانات؟` },
      { en: `The area between 0 and the boundary: 0.5 − ${f4(Q.t)} = <b>${f4(A)}</b>.`, ar: `المساحة بين الصفر والحد: ${bd(`0.5 − ${f4(Q.t)} = <b>${f4(A)}</b>`)}.` },
      { en: `Look for it <b>inside</b> the table. ${exact ? 'It is there' : `The nearest is ${tab(ar4(z0))}`}: row ${z0.toFixed(2).slice(0, 3)}, column .0${z0.toFixed(2).slice(3)}.`, ar: `دور عليها <b>جوه</b> الجدول. ${exact ? 'موجودة' : `الأقرب ${tab(ar4(z0))}`} عند صف ${z0.toFixed(2).slice(0, 3)} وعمود .0${z0.toFixed(2).slice(3)}.` },
      { en: Q.up ? 'The boundary is right of the mean: z stays <b>positive</b>.' : 'The boundary is left of the mean: give z a <b>minus sign</b>.', ar: Q.up ? 'الحد على يمين المتوسط: z تفضل <b>موجبة</b>.' : 'الحد على شمال المتوسط: حط لـ z <b>سالب</b>.' },
      { en: `Back to x: μ + zσ = <b>${x}</b>.`, ar: `ارجع لـ x: المتوسط زائد z في σ، يطلع <b>${x}</b>.` }];
    const [i, ctl] = useSteps(steps.length, 3500);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Tabs} n=${3} items=${BK.map(p => p.n)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Bell} h=${142} label=${`${Q.n} of the area is shaded; the boundary is x = ${x}`} over=${html`<g><path className="stv7-v" d=${`M160 ${BASE}V12`} /><text className="stv7-mu" x="160" y="121">${BM}</text><path className="stv7-v2" d=${`M${ZX(z)} ${BASE + 4}V${ZY(z) - 6}`} />
          <text className="stv7-k" x=${ZX(z)} y="121">${i > 3 ? x : 'x = ?'}</text><text className="stv7-k" x=${ZX(z)} y="139">${i > 2 ? 'z = ' + mn(z.toFixed(2)) : ''}</text>${i > 0 && html`<text className="stv7-p" x=${ZX(z / 2)} y="84">${tab(A)}</text>`}</g>`}>
        <path className="stv7-f" d=${Q.up ? fill(z, null) : fill(null, z)} />${i > 0 && html`<path className="stv7-g" d=${fill(Math.min(z, 0), Math.max(z, 0))} />`}</${Bell}>
      <div className="stv7-bx stv7-big">${i > 3 ? `${BM} ${z < 0 ? '−' : '+'} ${z0.toFixed(2)}(${BS})` : i > 2 ? 'x = μ + zσ' : i > 1 ? 'area → z' : 'x'} = <b>${i > 3 ? x : i === 2 ? z0.toFixed(2) : '?'}</b></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: a rectangle and a falling curve ── */
  const p4 = v => v.toFixed(4), ex = v => Math.exp(-v);
  const UE = [
    { n: 'Gasoline', kind: 'u', a: 2000, b: 5000, q: [[2500, 3000], [4000, null], [2500, 2500]], ax: [2000, 5000], en: 'Uniform from 2000 to 5000 gallons: a rectangle of height 1/3000.', ar: 'توزيع uniform من 2000 لـ 5000 جالون: مستطيل ارتفاعه 1 على 3000.' },
    { n: 'Battery', kind: 'e', l: .05, q: [[10, 15], [20, null]], ax: [0, 60], en: 'Exponential, λ = 0.05 per hour: μ = σ = 1/0.05 = 20 hours.', ar: 'توزيع exponential والـ λ بتساوي 0.05 في الساعة: المتوسط والـ σ الاتنين 20 ساعة.' },
    { n: 'Counter', kind: 'e', l: .1, q: [[null, 5], [10, null], [5, 8]], ax: [0, 30], en: '6 services per hour = 6/60, so λ = 0.1 per minute.', ar: 'بيخلص 6 عملاء في الساعة، يعني λ بتساوي 0.1 في الدقيقة.' }];
  function FlatFall({ ar }) {
    const [d, setD] = useState(0), [k, setK] = useState(0), D = UE[d], [lo, hi] = D.q[k], u = D.kind === 'u', [A, B] = D.ax;
    const X = x => u ? 40 + 240 * (x - A) / (B - A) : 16 + 288 * x / B, Y = x => u ? 44 : 116 - 104 * ex(D.l * x);
    const curve = (a, b) => Array.from({ length: 61 }, (_, i) => { const x = a + (b - a) * i / 60; return X(x).toFixed(1) + ' ' + Y(x).toFixed(1); }).join('L');
    const nm = ([a, b]) => a == null ? `X < ${b}` : b == null ? `X ${u ? '≥' : '>'} ${a}` : a === b ? `X = ${a}` : `${a} to ${b}`;
    const a = lo == null ? A : lo, b = hi == null ? B : hi, L = v => +(D.l * v).toFixed(2);
    const E = v => +p4(ex(D.l * v)), num = lo == null ? `1 − ${p4(E(hi))}` : hi == null ? null : `${p4(E(lo))} − ${p4(E(hi))}`, line = u ? `${b - a} × 1/${B - A}` : lo == null ? `1 − e^(−${L(hi)})` : hi == null ? `e^(−${L(lo)})` : `e^(−${L(lo)}) − e^(−${L(hi)})`;
    const val = p4(u ? (b - a) / (B - A) : lo == null ? 1 - E(hi) : hi == null ? E(lo) : E(lo) - E(hi));
    const cap = u ? (a === b ? ['One single value: base 0, so the area is <b>0</b>.', 'قيمة واحدة بس: القاعدة صفر، يبقى المساحة <b>صفر</b>.'] : ['Probability = <b>base × height</b> of the shaded part.', 'الاحتمال هو <b>القاعدة في الارتفاع</b> للجزء المظلل.'])
      : lo == null ? ['Less than: <b>1 minus</b> the tail.', 'أقل من: <b>1 ناقص</b> الطرف.'] : hi == null ? ['More than: the <b>tail</b>, one single power of e.', 'أكبر من: <b>الطرف</b>، يعني e أس رقم واحد.'] : ['Between: tail from the first <b>minus</b> tail from the second.', 'بين قيمتين: الطرف من الأولى <b>ناقص</b> الطرف من التانية.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv7-w" dir="ltr">
      <${Tabs} n=${3} items=${UE.map(x => x.n)} v=${d} set=${j => { setD(j); setK(0); }} />
      <svg className="stv7-svg" viewBox="0 0 320 140" role="img" aria-label=${`${u ? 'Uniform rectangle' : 'Falling exponential curve'}; shaded: ${nm([lo, hi])}`}>
        ${a !== b ? html`<path className="stv7-f" d=${`M${X(a)} 116L${curve(a, b)}L${X(b)} 116Z`} />` : html`<path className="stv7-v2" d=${`M${X(a)} 116V44`} />`}
        ${u ? html`<g><path className="stv7-c" d="M40 116V44H280V116" /><text x="160" y="34">height 1/3000</text></g>` : html`<path className="stv7-c" d=${'M' + curve(0, B)} />`}<path className="stv7-ax" d="M8 116H312" />
        ${[lo, hi].filter((v, j, z) => v != null && z.indexOf(v) === j).map(v => html`<text key=${v} className="stv7-k" x=${X(v)} y="135">${v}</text>`)}${u ? html`<g><text className="stv7-mu" x="26" y="135">2000</text><text className="stv7-mu" x="294" y="135">5000</text></g>` : html`<text className="stv7-mu" x="16" y="135">0</text>`}</svg>
      <div style=${{ height: '6px' }}></div><${Tabs} n=${D.q.length} items=${D.q.map(nm)} v=${k} set=${setK} />
      <div className="stv7-bx stv7-big" style=${{ minHeight: u ? null : '3em' }}>${!u && num ? html`<div>${line}</div>` : null}${u || !num ? line : num} = <b>${val}</b></div></div></div>
      <${Cap} en=${D.en + ' ' + cap[0]} ar=${D.ar + ' ' + cap[1]} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-normal-facts': Facts, 'st-mu-sigma': MuSigma, 'st-z-ruler': ZRuler, 'st-z-table': ZTable, 'st-six-cases': SixCases, 'st-x-to-z': XtoZ, 'st-area-to-x': Backwards, 'st-flat-fall': FlatFall });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Statistics visuals, Lecture 8: all samples of size 2, sample means piling up into a bell, the standard error, probability of a sample mean, building a confidence interval,
// 20 intervals that catch or miss the mean, what makes an interval wide, z or t. Everything is computed here; random samples come from a fixed sequence, so they are always the same.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const XB = html`<span style=${{ textDecoration: 'overline' }}>x</span>`; // x-bar: the code font has no combining bar
  const CSS = `
.stv8-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.35; }
.stv8-w p{ margin:0; }
.stv8-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.stv8-svg text{ fill:var(--ink); font:600 15px var(--body); text-anchor:middle; }
.stv8-svg text.stv8-mu{ fill:var(--graphite); } .stv8-svg text.stv8-k{ fill:var(--fig-k); font-weight:800; } .stv8-svg text.stv8-p{ fill:var(--pen); font-weight:800; } .stv8-svg text.stv8-s{ text-anchor:start; } .stv8-svg text.stv8-e{ text-anchor:end; }
.stv8-ax{ fill:none; stroke:var(--graphite); stroke-width:1.6; }
.stv8-c{ fill:none; stroke:var(--ink); stroke-width:2.4; stroke-linejoin:round; }
.stv8-c.stv8-on{ stroke:var(--fig-k); stroke-width:3.4; } .stv8-c.stv8-of{ stroke:var(--graphite); stroke-width:1.6; opacity:.55; }
.stv8-f{ fill:color-mix(in srgb, var(--fig-k) 42%, var(--paper)); } .stv8-g{ fill:color-mix(in srgb, var(--pen) 16%, var(--paper)); }
.stv8-v{ stroke:var(--graphite); stroke-width:1.5; stroke-dasharray:4 3; fill:none; } .stv8-v2{ stroke:var(--fig-k); stroke-width:2.2; fill:none; } .stv8-br{ stroke:var(--pen); stroke-width:2.2; fill:none; }
.stv8-tabs{ display:grid; gap:5px; margin-bottom:7px; }
.stv8-tabs button{ font:700 .82rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv8-bx{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; margin-top:6px; }
.stv8-l{ display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:25px; font:600 .86rem/1.35 var(--mono); } .stv8-l small{ font:600 .8rem/1.2 var(--body); color:var(--graphite); } .stv8-l b{ color:var(--fig-k); } .stv8-l.stv8-of{ visibility:hidden; }
.stv8-fr{ display:inline-grid; vertical-align:middle; text-align:center; line-height:1.15; } .stv8-fr i{ font-style:normal; padding:0 3px; } .stv8-fr i:first-child{ border-bottom:1.5px solid currentColor; }
.stv8-big{ text-align:center; font:700 1rem/1.5 var(--mono); } .stv8-big b{ color:var(--fig-k); }
.stv8-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font:600 .8rem/1.9 var(--mono); text-align:center; }
.stv8-tb span{ border-top:1px solid var(--line); } .stv8-tb .stv8-h{ border-top:0; color:var(--graphite); background:color-mix(in srgb, var(--graphite) 12%, var(--paper)); } .stv8-tb .stv8-r{ color:var(--graphite); background:color-mix(in srgb, var(--graphite) 12%, var(--paper)); }
.stv8-tb .stv8-on{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); color:var(--ink); } .stv8-tb .stv8-hit{ background:var(--fig-s); color:#fff; font-weight:800; }
.stv8-rg{ display:grid; grid-template-columns:38px minmax(0,1fr) 38px; gap:8px; align-items:center; margin-top:4px; } .stv8-rg input{ width:100%; min-width:0; accent-color:var(--fig-s); height:30px; margin:0; } .stv8-rg button{ font:800 1.05rem/1 var(--body); min-height:34px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; padding:0; }
.stv8-ls{ display:grid; grid-template-columns:1fr 1fr; gap:4px 6px; margin-bottom:4px; } .stv8-ls span{ display:flex; justify-content:space-between; border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:2px 9px; font:600 .84rem/1.55 var(--mono); } .stv8-ls span.stv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .stv8-ls span.stv8-of{ color:transparent; border-style:dashed; } .stv8-ls b{ color:var(--fig-k); } .stv8-ls span.stv8-of b{ color:transparent; }
.stv8-row{ display:grid; grid-template-columns:62px minmax(0,1fr); gap:6px; align-items:center; margin-bottom:5px; font-weight:700; font-size:.82rem; } .stv8-row .stv8-tabs{ margin:0; }
.stv8-go{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin-top:6px; } .stv8-go button{ font:700 .82rem/1.15 var(--body); min-height:36px; padding:4px; border-radius:8px; border:0; background:var(--fig-s); color:#fff; cursor:pointer; } .stv8-go button.stv8-pl{ background:var(--paper); color:var(--ink); border:1.5px solid var(--line); } .stv8-go button:disabled{ opacity:.45; }
.stv8-hb{ fill:color-mix(in srgb, var(--fig-k) 45%, var(--paper)); stroke:var(--fig-k); stroke-width:1; }
.stv8-ci{ stroke-width:3; stroke-linecap:round; } .stv8-in{ stroke:var(--ok); fill:var(--ok); } .stv8-out{ stroke:var(--pen); fill:var(--pen); } path.stv8-out{ stroke-dasharray:5 6; }
`;
  if (!document.getElementById('stv8-css')) { const s = document.createElement('style'); s.id = 'stv8-css'; s.textContent = CSS; document.head.appendChild(s); }

  // area under the standard normal curve from 0 to |z|, by its series; ar4 gives the number the course table prints (z with two decimals, area with four)
  const area = z => { const x = Math.abs(z) / Math.SQRT2; let s = 0, t = x; for (let n = 0; n < 300 && Math.abs(t) > 1e-17;) { s += t / (2 * n + 1); n++; t *= -x * x / n; } return s / Math.sqrt(Math.PI); };
  const r2 = z => Math.sign(z) * Math.round(Math.abs(z) * 100 + 1e-7) / 100, ar4 = z => Math.round(area(r2(z)) * 1e4), f4 = n => (n / 1e4).toFixed(4), tab = n => f4(n).slice(1);
  const mn = v => String(v).replace('-', '−'), bd = s => `<bdi dir="ltr">${s}</bdi>`;
  // P(lo < Z < hi) from table numbers; null = no limit on that side
  const solve = (lo, hi) => {
    const a = lo == null ? null : ar4(lo), b = hi == null ? null : ar4(hi), T = (op, p, q, v) => ({ op, ex: `${p} ${op} ${q}`, ans: f4(v) });
    if (hi == null) return lo > 0 ? T('−', '0.5', tab(a), 5000 - a) : T('+', '0.5', tab(a), 5000 + a);
    if (lo == null) return hi < 0 ? T('−', '0.5', tab(b), 5000 - b) : T('+', '0.5', tab(b), 5000 + b);
    return lo < 0 && hi > 0 ? T('+', tab(a), tab(b), a + b) : T('−', tab(Math.max(a, b)), tab(Math.min(a, b)), Math.abs(a - b)); };
  const Tabs = ({ n, items, v, set, label }) => html`<div className="stv8-tabs" style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} aria-label=${label ? label + ' ' + x : null} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Fr = ({ a, b }) => html`<span className="stv8-fr"><i>${a}</i><i>${b}</i></span>`;

  // the bell on a z axis: 41 px for one standard deviation, centre at 160
  const ZX = z => 160 + 41 * Math.max(-3.65, Math.min(3.65, z)), BASE = 104, TOP = 92, ZY = z => BASE - TOP * Math.exp(-z * z / 2);
  const pts = (a, b) => Array.from({ length: 61 }, (_, i) => { const z = a + (b - a) * i / 60; return ZX(z).toFixed(1) + ' ' + ZY(z).toFixed(1); }).join('L');
  const fill = (a, b) => { a = a == null ? -3.65 : a; b = b == null ? 3.65 : b; return `M${ZX(a)} ${BASE}L${pts(a, b)}L${ZX(b)} ${BASE}Z`; };
  const Bell = ({ children, over, label, h = 146 }) => html`<svg className="stv8-svg" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label}>${children}<path className="stv8-c" d=${'M' + pts(-3.65, 3.65)} /><path className="stv8-ax" d=${`M6 ${BASE}H314`} />${over}</svg>`;
  const r4 = v => +v.toFixed(4), sum = a => a.reduce((x, y) => x + y, 0);

  /* ── section 2: every sample of size 2, and where its mean lands ── */
  const POP = [[2, 2, 4, 6], [3, 5, 7, 9], [4, 6, 10, 12], [2, 6, 8, 10]];
  function Samples({ ar }) {
    const [k, setK] = useState(0), D = POP[k], S = D.flatMap((a, i) => D.slice(i + 1).map(b => [a, b, (a + b) / 2])), N = S.length, tot = sum(S.map(s => s[2])), mu = sum(D) / D.length;
    const steps = [
      { en: `Population: <b>${D.join(', ')}</b>. Its mean is ${sum(D)}/${D.length} = <b>${mu}</b>. There are 4C2 = ${N} samples of size 2.`, ar: `الـ population: ${bd(`<b>${D.join(', ')}</b>`)} ومتوسطه ${bd(`${sum(D)}/${D.length} = <b>${mu}</b>`)}. وعدد العينات بحجم 2 هو ${N}.` },
      ...S.map(([a, b, m]) => ({ en: `Sample (${a}, ${b}): mean (${a} + ${b})/2 = <b>${m}</b>.`, ar: `العينة ${bd(`(${a}, ${b})`)}: متوسطها ${bd(`(${a} + ${b})/2 = <b>${m}</b>`)}.` })),
      { en: `Mean of the sample means: ${tot}/${N} = <b>${tot / N}</b>. It equals μ = ${mu}.`, ar: `متوسط المتوسطات: ${bd(`${tot}/${N} = <b>${tot / N}</b>`)}، ونفس متوسط الـ population بالظبط.` }];
    const [i, ctl] = useSteps(steps.length, 2300), hi = D[3], X = v => 22 + 276 * (v - D[0]) / (hi - D[0]), shown = S.slice(0, Math.min(i, N)), end = i > N;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      <${Tabs} n=${4} items=${POP.map(p => p.join(', '))} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <div className="stv8-ls">${S.map(([a, b, m], j) => html`<span key=${j} className=${j >= i ? 'stv8-of' : j === i - 1 ? 'stv8-on' : ''}><i style=${{ fontStyle: 'normal' }}>${a}, ${b}</i><b>${m}</b></span>`)}</div>
      <svg className="stv8-svg" viewBox="0 0 320 106" role="img" aria-label=${`Means of the samples so far: ${shown.map(s => s[2]).join(', ') || 'none'}; population mean ${mu}`}>
        <path className="stv8-v" d=${`M${X(mu)} 84V18`} style=${end ? { stroke: 'var(--fig-k)', strokeWidth: 3 } : null} /><text className="stv8-k" x=${X(mu)} y="14">μ = ${mu}</text>
        ${shown.map(([, , m], j) => { const h = shown.slice(0, j).filter(s => s[2] === m).length; return html`<circle key=${j} cx=${X(m)} cy=${74 - h * 19} r="8.5" fill=${j === i - 1 ? 'var(--pen)' : 'var(--fig-k)'} />`; })}
        <path className="stv8-ax" d="M8 85H312" />${Array.from({ length: hi - D[0] + 1 }, (_, j) => D[0] + j).map(v => html`<text key=${v} className="stv8-mu" x=${X(v)} y="102">${v}</text>`)}</svg></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 4: sample means pile up into a bell, whatever the population looks like ── */
  const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const SH = [{ n: 'Flat', ar: 'مسطح', f: u => 10 * u, m: 5, s: 10 / Math.sqrt(12) }, { n: 'Skewed', ar: 'مايل', f: u => 10 * u ** 3, m: 2.5, s: Math.sqrt(100 / 7 - 6.25) }, { n: 'Two humps', ar: 'بقمتين', f: u => u < .5 ? 1 + 4 * u : 5 + 4 * u, m: 5, s: Math.sqrt(9 + 1 / 3) }], NS = [1, 2, 5, 30], MAXK = 1000, CACHE = {};
  const means = (a, n) => CACHE[a + '-' + n] || (CACHE[a + '-' + n] = (() => { const r = rng(1000 * a + n + 7); return Array.from({ length: MAXK }, () => { let t = 0; for (let j = 0; j < n; j++) t += SH[a].f(r()); return t / n; }); })());
  function Clt({ ar }) {
    const [a, setA] = useState(1), [c, setC] = useState(0), [k, setK] = useState(200), P = SH[a], n = NS[c], M = means(a, n).slice(0, k), w = .25, B = Array(40).fill(0); M.forEach(m => B[Math.min(39, Math.floor(m / w))]++);
    const se = P.s / Math.sqrt(n), top = Math.max(k * w / (se * Math.sqrt(2 * Math.PI)), ...B, 1), X = v => 12 + 29.6 * v, Y = v => 116 - 104 * v / top, avg = k ? sum(M) / k : 0, sd = k > 1 ? Math.sqrt(sum(M.map(m => (m - avg) ** 2)) / k) : 0;
    const cap = n === 1 ? [`n = 1: each "sample" is one value, so the pile copies the <b>population</b> itself (${P.n.toLowerCase()}).`, `العينة رقم واحد بس، فالكومة شكلها زي <b>الـ population</b> نفسه (${P.ar}).`]
      : n < 30 ? [`n = ${n}: the middle fills up and the pile gets narrower. Dashed: the bell of the theorem.`, `حجم العينة ${n}: النص بيتملي والكومة بتضيق. المتقطع هو جرس الـ theorem.`]
      : [`n = 30: <b>a bell</b>, although the population is ${P.n.toLowerCase()}. That is the central limit theorem.`, `حجم العينة 30: <b>جرس</b>، مع إن الـ population ${P.ar}. وده هو الـ central limit theorem.`];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      <${Tabs} n=${3} items=${SH.map(s => s.n)} v=${a} set=${j => { setA(j); setC(0); setK(200); }} /><${Tabs} n=${4} items=${NS.map(x => 'n = ' + x)} v=${c} set=${setC} />
      <svg className="stv8-svg" viewBox="0 0 320 136" role="img" aria-label=${`Histogram of ${k} sample means, sample size ${n}, population ${P.n}`}>
        ${B.map((b, j) => b > 0 && html`<rect key=${j} className="stv8-hb" x=${X(j * w)} y=${Y(b)} width=${29.6 * w} height=${116 - Y(b)} />`)}
        ${n > 1 && html`<path d=${'M' + Array.from({ length: 121 }, (_, j) => { const v = j / 12; return X(v).toFixed(1) + ' ' + Y(k * w * Math.exp(-((v - P.m) ** 2) / (2 * se * se)) / (se * Math.sqrt(2 * Math.PI))).toFixed(1); }).join('L')} fill="none" stroke="var(--pen)" strokeWidth="2" strokeDasharray="5 4" />`}
        <path className="stv8-ax" d="M8 116H312" /><path className="stv8-v2" d=${`M${X(P.m)} 112V120`} />${[0, 5, 10].map(v => v !== P.m && html`<text key=${v} className="stv8-mu" x=${X(v)} y="133">${v}</text>`)}<text className="stv8-k" x=${X(P.m)} y="133">μ = ${P.m}</text></svg>
      <div className="stv8-go"><button onClick=${() => setK(Math.min(MAXK, k + 1))} disabled=${k >= MAXK}>+ 1 sample</button><button onClick=${() => setK(Math.min(MAXK, k + 200))} disabled=${k >= MAXK}>+ 200</button><button className="stv8-pl" onClick=${() => setK(0)}>Clear</button></div>
      <div className="stv8-bx" style=${{ textAlign: 'center', fontWeight: 600 }}>${k} means: average <b>${k ? avg.toFixed(2) : '–'}</b>, spread <b>${k > 1 ? sd.toFixed(2) : '–'}</b> (σ/√n = ${se.toFixed(2)})</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 4: one bulb or the mean of n bulbs ── */
  const SEN = [1, 4, 16];
  function StdError({ ar }) {
    const [k, setK] = useState(2), n = SEN[k], se = 40 / Math.sqrt(n), z = r2(-25 / se), a4 = ar4(z), X = v => 14 + 292 * (v - 680) / 240, Y = (v, s) => 124 - 112 * 10 / s * Math.exp(-((v - 800) ** 2) / (2 * s * s));
    const cv = (s, a, b) => Array.from({ length: 161 }, (_, i) => { const v = a + (b - a) * i / 160; return X(v).toFixed(1) + ' ' + Y(v, s).toFixed(1); }).join('L');
    const cap = [n === 1 ? 'One bulb: divide by <b>σ = 40</b>. A life under 775 hours is quite common.' : `Mean of ${n} bulbs: divide by the <b>standard error</b> 40/√${n} = <b>${se}</b>. ${n === 16 ? 'This is the slide example.' : 'The curve is narrower than for one bulb.'}`,
      n === 1 ? 'لمبة واحدة: اقسم على <b>σ</b> وهي 40. وعمر أقل من 775 ساعة عادي يحصل.' : `متوسط ${n === 4 ? '4 لمبات' : n + ' لمبة'}: اقسم على الـ <b>standard error</b> وهو ${bd(`40/√${n} = <b>${se}</b>`)}. ${n === 16 ? 'وده مثال السلايد.' : 'المنحنى أضيق من بتاع لمبة واحدة.'}`];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      <${Tabs} n=${3} items=${SEN.map(x => x === 1 ? '1 bulb' : 'n = ' + x)} v=${k} set=${setK} />
      <svg className="stv8-svg" viewBox="0 0 320 146" role="img" aria-label=${`Curve of the mean of ${n} bulbs, standard error ${se}, the part below 775 shaded`}>
        <path className="stv8-f" d=${`M${X(680)} 124L${cv(se, 680, 775)}L${X(775)} 124Z`} />${n > 1 && html`<path className="stv8-c stv8-of" d=${'M' + cv(40, 680, 920)} />`}<path className="stv8-c stv8-on" d=${'M' + cv(se, 680, 920)} />
        <path className="stv8-v2" d=${`M${X(775)} 128V60`} style=${{ stroke: 'var(--pen)' }} /><path className="stv8-ax" d="M8 124H312" /><text className="stv8-p" x=${X(775) - 6} y="142">775</text><text x=${X(800) + 8} y="142">800</text><text className="stv8-mu" x="26" y="142">680</text><text className="stv8-mu" x="294" y="142">920</text></svg>
      <div className="stv8-bx"><div className="stv8-l"><span>z = <${Fr} a="775 − 800" b=${n === 1 ? '40' : `40/√${n}`} /></span><b>= ${mn(z.toFixed(2))}</b></div>
        <div className="stv8-l"><span>${n === 1 ? 'P(X < 775)' : html`<span>P(${XB} ${'<'} 775)</span>`}</span><b>= ${f4(5000 - a4)}</b></div></div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 5: probability of a sample mean, line by line ── */
  const MP = [
    { n: 'Bulbs', m: 800, s: 40, k: 16, lo: null, hi: 775, en: 'Mean life of 16 bulbs. Less than 775 hours?', ar: 'متوسط عمر 16 لمبة. احتمال يبقى أقل من 775 ساعة؟' },
    { n: 'Wages a', m: 455, s: 60, k: 36, lo: 469, hi: 480, en: 'Mean weekly wage of 36 workers. Between 469 and 480?', ar: 'متوسط أجر 36 عامل. احتمال يبقى بين 469 و 480؟' },
    { n: 'Wages b', m: 455, s: 60, k: 36, lo: 440, hi: 470, en: '<b>Within 15</b> of the mean: from 455 − 15 to 455 + 15.', ar: 'كلمة <b>within 15</b> معناها من 440 لـ 470.' },
    { n: 'Wages c', m: 455, s: 60, k: 36, lo: null, hi: 435, en: '<b>Lower by 20 or more</b>: at most 455 − 20 = 435.', ar: 'أقل من المتوسط <b>بـ 20 أو أكتر</b>: يعني 435 أو أقل.' },
    { n: 'Auditor', m: 260, s: 45, k: 36, lo: null, hi: 250, en: 'Summer 2022/23: mean of 36 accounts. Less than 250?', ar: 'سمر 2022/23: متوسط 36 حساب. احتمال يبقى أقل من 250؟' },
    { n: 'New job', m: 80, s: 6, k: 16, lo: 76, hi: 78, en: 'Final 2022/23: mean learning time of 16 workers. Between 76 and 78?', ar: 'فاينال 2022/23: متوسط وقت تعلم 16 عامل. احتمال يبقى بين 76 و 78؟' }];
  function MeanZ({ ar }) {
    const [k, setK] = useState(0), Q = MP[k], se = Q.s / Math.sqrt(Q.k), L = [Q.lo, Q.hi].filter(v => v != null), zs = v => r2((v - Q.m) / se), zl = Q.lo == null ? null : zs(Q.lo), zh = Q.hi == null ? null : zs(Q.hi), S = solve(zl, zh);
    const why = L.length === 1 ? ['A tail: <b>subtract</b> from 0.5.', 'طرف: <b>اطرح</b> من 0.5.'] : S.op === '+' ? ['Opposite sides: <b>add</b>.', 'كل واحدة في ناحية: <b>اجمع</b>.'] : ['Same side: <b>subtract</b>.', 'نفس الناحية: <b>اطرح</b>.'];
    const steps = [
      { en: `${Q.en} μ = ${Q.m}, σ = ${Q.s}, n = ${Q.k}.`, ar: `${Q.ar} المتوسط ${Q.m} والـ σ بتساوي ${Q.s} والعينة ${Q.k}.` },
      { en: `The question is about a <b>mean</b>, so first the standard error: <b>${se}</b>.`, ar: `السؤال عن <b>متوسط</b>، فالأول الـ standard error: <b>${se}</b>.` },
      { en: `Change to z: divide by <b>${se}</b>, not by ${Q.s}.`, ar: `حول لـ z: اقسم على <b>${se}</b> مش على ${Q.s}.` },
      { en: `Read the table. ${why[0]} Answer: <b>${S.ans}</b>.`, ar: `اقرا الجدول. ${why[1]} الناتج <b>${S.ans}</b>.` }];
    const [i, ctl] = useSteps(steps.length, 3800);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      <${Tabs} n=${3} items=${MP.map(p => p.n)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <${Bell} h=${142} label=${`Bell of the sample mean, centre ${Q.m}, limits ${L.join(' and ')}`} over=${html`<g><path className="stv8-v" d=${`M160 ${BASE}V12`} /><text className="stv8-mu" x="160" y="139">${i < 2 ? 'μ = ' + Q.m : 'z = 0'}</text>
          ${L.map(v => html`<g key=${v}><path className="stv8-v2" d=${`M${ZX(zs(v))} ${BASE + 4}V${ZY(zs(v))}`} /><text className="stv8-k" x=${ZX(zs(v))} y="121">${i < 2 ? v : mn(zs(v).toFixed(2))}</text></g>`)}</g>`}><path className="stv8-f" d=${fill(zl, zh)} /></${Bell}>
      <div className="stv8-bx"><div className=${'stv8-l' + (i > 0 ? '' : ' stv8-of')}><span>σ/√n = ${Q.s}/√${Q.k}</span><b>= ${se}</b></div>
        ${L.map(v => html`<div key=${v} className=${'stv8-l' + (i > 1 ? '' : ' stv8-of')}><span>z = <${Fr} a=${v + ' − ' + Q.m} b=${se} /> = <b>${mn(zs(v).toFixed(2))}</b></span><span style=${{ visibility: i > 2 ? 'visible' : 'hidden' }}>${tab(ar4(zs(v)))}</span></div>`)}
        <div className=${'stv8-l' + (i > 2 ? '' : ' stv8-of')}><span>${S.ex}</span><b>= ${S.ans}</b></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: the interval, limit by limit ── */
  const CB = [
    { n: 'Slides', x: 40, s: 5, k: 81, z: 1.96, l: 95, d: 3, q: 's', en: '81 observations, mean 40, s = 5.', ar: 'عينة 81 قيمة متوسطها 40 والـ s بتساوي 5.' },
    { n: 'Managers', x: 45420, s: 2050, k: 256, z: 1.96, l: 95, d: 3, q: 'σ', en: '256 managers, mean $45420, σ = 2050.', ar: 'عينة 256 مدير متوسطهم 45420 دولار والـ σ بتساوي 2050.' },
    { n: 'Textbooks', x: 48.4, s: 4.5, k: 36, z: 1.65, l: 90, d: 2, q: 'σ', en: '36 textbooks, mean $48.40, σ = 4.50.', ar: 'عينة 36 كتاب متوسط سعرهم 48.40 دولار والـ σ بتساوي 4.50.' },
    { n: '46 men', x: 86, s: 6.2, k: 46, z: 1.96, l: 95, d: 2, q: 's', en: 'Final 2024/25: 46 men, mean 86 inches, s = 6.2.', ar: 'فاينال 2024/25: عينة 46 راجل متوسطهم 86 بوصة والـ s بتساوي 6.2.' },
    { n: 'Rent', x: 1000, s: 200, k: 60, z: 1.96, l: 95, d: 2, q: 'σ', en: 'Final 2023/24: 60 apartments, mean $1000, σ = 200.', ar: 'فاينال 2023/24: عينة 60 شقة متوسط إيجارهم 1000 دولار والـ σ بتساوي 200.' },
    { n: 'Coupon', x: 24.7, s: 6.6, k: 100, z: 1.96, l: 95, d: 2, q: 's', en: 'Final 2022/23: 100 customers, mean $24.7, s = 6.6.', ar: 'فاينال 2022/23: عينة 100 عميل متوسطهم 24.7 دولار والـ s بتساوي 6.6.' }];
  function CiBuild({ ar }) {
    const [k, setK] = useState(0), Q = CB[k], E = Q.z * Q.s / Math.sqrt(Q.k), f = v => (Math.round(v * 10 ** Q.d + 1e-6) / 10 ** Q.d).toFixed(Q.d), lo = f(Q.x - E), hi = f(Q.x + E);
    const steps = [
      { en: `${Q.en} ${Q.l}% interval, z = ${Q.z}. The <b>point estimate</b> of μ is <span style="text-decoration:overline">x</span> = ${Q.x}.`, ar: `${Q.ar} الفترة ${bd(Q.l + '%')} والـ z بتساوي ${Q.z}. الـ <b>point estimate</b> هو ${Q.x}.` },
      { en: `The error: z times ${Q.q}/√n = <b>${f(E)}</b>.`, ar: `مقدار الخطأ E: الـ z في الـ standard error، يطلع <b>${f(E)}</b>.` },
      { en: `Lower limit: <span style="text-decoration:overline">x</span> − E = <b>${lo}</b>.`, ar: `الحد الأدنى: المتوسط ناقص الخطأ، يطلع <b>${lo}</b>.` },
      { en: `Upper limit: <span style="text-decoration:overline">x</span> + E = <b>${hi}</b>.`, ar: `الحد الأعلى: المتوسط زائد الخطأ، يطلع <b>${hi}</b>.` },
      { en: `Check: the middle of the interval must be <span style="text-decoration:overline">x</span> = ${Q.x}. We are ${Q.l}% confident that μ is inside.`, ar: `راجع: نص الفترة لازم يبقى ${Q.x}. وإحنا واثقين ${bd(Q.l + '%')} إن المتوسط الحقيقي جواها.` }];
    const [i, ctl] = useSteps(steps.length, 3500);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      <${Tabs} n=${3} items=${CB.map(p => p.n)} v=${k} set=${j => { setK(j); ctl.replay(); }} />
      <svg className="stv8-svg" viewBox="0 0 320 96" role="img" aria-label=${`Interval from ${lo} to ${hi} around ${Q.x}`}>
        <path className="stv8-ax" d="M8 58H312" />${i > 1 && html`<path className="stv8-v2" style=${{ strokeWidth: 7 }} d=${`M62 58H${i > 2 ? 258 : 160}`} />`}
        ${i > 0 && html`<g>${(i > 2 ? [[62, 160], [160, 258]] : i > 1 ? [[62, 160]] : []).map(([a, b]) => html`<text key=${a} className="stv8-p" x=${(a + b) / 2} y="46">E</text>`)}</g>`}
        <path className="stv8-ax" d="M160 48V68" /><circle cx="160" cy="58" r="6" fill="var(--ink)" /><text x="160" y="22"><tspan style=${{ textDecoration: 'overline' }}>x</tspan> = ${Q.x}</text>
        ${i > 1 && html`<g><path className="stv8-v2" d="M62 46V70" style=${{ strokeWidth: 3 }} /><text className="stv8-k" x="62" y="89">${lo}</text></g>`}${i > 2 && html`<g><path className="stv8-v2" d="M258 46V70" style=${{ strokeWidth: 3 }} /><text className="stv8-k" x="258" y="89">${hi}</text></g>`}</svg>
      <div className="stv8-bx"><div className=${'stv8-l' + (i > 0 ? '' : ' stv8-of')}><span>E = ${Q.z} × <${Fr} a=${Q.s} b=${'√' + Q.k} /></span><b>= ${f(E)}</b></div>
        <div className=${'stv8-l' + (i > 1 ? '' : ' stv8-of')}><span>${Q.x} − ${f(E)}</span><b>= ${lo}</b></div><div className=${'stv8-l' + (i > 2 ? '' : ' stv8-of')}><span>${Q.x} + ${f(E)}</span><b>= ${hi}</b></div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 7: what 95% means: 20 samples, 20 intervals (population mean 50, standard error 2: our numbers) ── */
  const LV = [[90, 1.645], [95, 1.96], [99, 2.58]], GS = [], batch = b => GS[b] || (GS[b] = (() => { const r = rng(102 + 97 * b); return Array.from({ length: 20 }, () => 50 + 2 * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())); })());
  function CiCatch({ ar }) {
    const [k, setK] = useState(1), [b, setB] = useState(0), [lv, z] = LV[k], E = 2 * z, hit = m => Math.abs(m - 50) <= E, M = batch(b), now = M.filter(hit).length, all = Array.from({ length: b + 1 }, (_, j) => batch(j)).flat(), got = all.filter(hit).length, X = v => 160 + 11.6 * (v - 50);
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      <${Tabs} n=${3} items=${LV.map(l => l[0] + '%')} v=${k} set=${setK} label="Confidence level" />
      <svg className="stv8-svg" viewBox="0 0 320 196" role="img" aria-label=${`20 confidence intervals at ${lv}%; ${now} of them contain the population mean`}><text className="stv8-k" x="160" y="14">μ</text><path className="stv8-v2" d="M160 19V194" />
        ${M.map((m, j) => html`<g key=${j} className=${hit(m) ? 'stv8-in' : 'stv8-out'}><path className=${'stv8-ci ' + (hit(m) ? 'stv8-in' : 'stv8-out')} d=${`M${X(m - E).toFixed(1)} ${26 + j * 8.7}H${X(m + E).toFixed(1)}`} /><circle cx=${X(m)} cy=${26 + j * 8.7} r="3.4" /></g>`)}</svg>
      <div className="stv8-go" style=${{ gridTemplateColumns: '1.4fr 1fr' }}><button onClick=${() => setB(b + 1)} disabled=${b >= 49}>20 new samples</button><button className="stv8-pl" onClick=${() => setB(0)}>Start again</button></div>
      <div className="stv8-bx" style=${{ textAlign: 'center', fontWeight: 600 }}>Now <b>${now} of 20</b> contain μ. So far: <b>${got} of ${all.length}</b> (${(100 * got / all.length).toFixed(1)}%)</div></div></div>
      <${Cap} en=${`Each line is the interval of one sample. A solid line contains μ, a <b>dashed</b> one misses it. In the long run about <b>${lv}%</b> contain it.`} ar=${`كل خط هو فترة من عينة واحدة. المتصل جواه المتوسط، و<b>المتقطع</b> فاته. ومع عينات كتير حوالي <b>${bd(lv + '%')}</b> هيبقى جواهم المتوسط.`} showAr=${ar} /></figure>`;
  }

  /* ── section 10: three knobs and the width (starting from the example: mean 150, s = 16, n = 64) ── */
  const WN = [36, 64, 256], WS = [8, 16, 24], WL = [[90, 1.65], [95, 1.96], [99, 2.58]];
  function CiWidth({ ar }) {
    const [a, setA] = useState(1), [c, setC] = useState(1), [l, setL] = useState(1), n = WN[a], s = WS[c], [lv, z] = WL[l], E = z * s / Math.sqrt(n), E0 = 3.92, X = v => 160 + 13 * (v - 150), F = v => v.toFixed(2), d = E - E0;
    const same = Math.abs(d) < .005, en = same && a === 1 && c === 1 && l === 1 ? 'The starting interval. Change <b>one</b> thing and compare with the grey one.' : same ? 'The changes cancel: the same width as at the start.' : d < 0 ? '<b>Narrower</b> than the grey one.' : '<b>Wider</b> than the grey one.';
    const er = same && a === 1 && c === 1 && l === 1 ? 'دي فترة البداية. غيّر حاجة <b>واحدة</b> وقارن بالرمادي.' : same ? 'التغييرات لغت بعض: نفس عرض البداية.' : d < 0 ? '<b>أضيق</b> من الرمادي.' : '<b>أوسع</b> من الرمادي.';
    const row = (nm, items, v, set) => html`<div className="stv8-row"><span>${nm}</span><${Tabs} n=${3} items=${items} v=${v} set=${set} label=${nm} /></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      ${row('n', WN, a, setA)}${row('s', WS, c, setC)}${row('level', WL.map(x => x[0] + '%'), l, setL)}
      <svg className="stv8-svg" viewBox="0 0 320 98" role="img" aria-label=${`Interval 150 plus or minus ${F(E)}, compared with 150 plus or minus 3.92`}><path className="stv8-v" d="M160 6V76" /><path d=${`M${X(150 - E0)} 22H${X(150 + E0)}`} stroke="var(--graphite)" strokeWidth="6" strokeLinecap="round" opacity=".6" /><path d=${`M${X(150 - E)} 50H${X(150 + E)}`} stroke="var(--fig-k)" strokeWidth="10" strokeLinecap="round" /><circle cx="160" cy="50" r="4" fill="var(--paper)" />
        <path className="stv8-ax" d="M8 74H312" />${[140, 145, 150, 155, 160].map(v => html`<text key=${v} className=${v === 150 ? 'stv8-k' : 'stv8-mu'} x=${X(v)} y="92">${v}</text>`)}</svg>
      <div className="stv8-bx stv8-big">E = ${z} × <${Fr} a=${s} b=${'√' + n} /> = <b>${F(E)}</b></div></div></div>
      <${Cap} en=${`150 ± <b>${F(E)}</b>. ${en} <b>n up: narrower. s or level up: wider.</b>`} ar=${`الفترة ${bd(`150 ± <b>${F(E)}</b>`)}. ${er} <b>لو n كبرت تضيق، ولو s أو الـ level زادوا توسع.</b>`} showAr=${ar} /></figure>`;
  }

  /* ── section 11: z or t, with the real t curve ── */
  // density of t by its formula (gamma by halves), area by Simpson's rule, critical value by bisection; checked against the course's t table
  const gam = x => x === 1 ? 1 : x === .5 ? Math.sqrt(Math.PI) : (x - 1) * gam(x - 1), tpdf = (x, v) => gam((v + 1) / 2) / (Math.sqrt(v * Math.PI) * gam(v / 2)) * (1 + x * x / v) ** (-(v + 1) / 2);
  const tarea = (x, v) => { const N = 400, h = x / N; let s = tpdf(0, v) + tpdf(x, v); for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * tpdf(i * h, v); return s * h / 3; };
  const tcrit = (tail, v) => { let a = 0, b = 70; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (tarea(m, v) < .5 - tail) a = m; else b = m; } return (a + b) / 2; };
  const TN = [5, 10, 25, 100];
  function ZorT({ ar }) {
    const [known, setKn] = useState(1), [c, setC] = useState(2), [norm, setNo] = useState(0), n = TN[c], big = n >= 30, isN = norm === 0, v = n - 1, r = big ? 'z' : !isN ? '-' : known === 0 ? 'z' : 't';
    const st = known === 0 ? 'σ' : 's', res = r === '-' ? 'neither z nor t' : html`<span>${XB} ± ${r} · ${st}/√n</span>`;
    const cap = r === '-' ? ['Small sample and the population is <b>not normal</b>: a nonparametric method is needed, and it is not in this course.', 'عينة صغيرة والـ population <b>مش normal</b>: محتاجين طريقة nonparametric، ودي بره المادة.']
      : r === 't' ? [`σ unknown, small sample, normal population: <b>t with df = ${v}</b>. For 95%, t = <b>${tcrit(.025, v).toFixed(3)}</b> instead of 1.96: heavier tails, wider interval.`, `الـ σ مش معروفة والعينة صغيرة والـ population normal: <b>t</b> والـ df بتساوي ${v}. عند ${bd('95%')} الـ t بتساوي <b>${tcrit(.025, v).toFixed(3)}</b> بدل 1.96، والفترة أوسع.`]
      : known === 0 ? [big ? 'σ is known and the sample is large: <b>z with σ</b>.' : 'σ is known and the population is normal: <b>z with σ</b>, even for a small sample.', big ? 'الـ σ معروفة والعينة كبيرة: <b>z</b> مع σ.' : 'الـ σ معروفة والـ population normal: <b>z</b> مع σ حتى لو العينة صغيرة.']
      : ['σ is unknown but the sample is large: <b>z with s</b>.', 'الـ σ مش معروفة بس العينة كبيرة: <b>z</b> ونحط s مكانها.'];
    const X = z => 160 + 34 * z, cv = f => 'M' + Array.from({ length: 121 }, (_, i) => { const z = -4.4 + 8.8 * i / 120; return X(z).toFixed(1) + ' ' + (88 - 200 * f(z)).toFixed(1); }).join('L'), row = (nm, items, val, set) => html`<div className="stv8-row"><span>${nm}</span><${Tabs} n=${items.length} items=${items} v=${val} set=${set} label=${nm} /></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv8-w" dir="ltr">
      ${row('σ is', ['known', 'unknown'], known, setKn)}${row('n', TN, c, setC)}${row('population', ['normal', 'not normal'], norm, setNo)}
      <svg className="stv8-svg" viewBox="0 0 320 108" role="img" aria-label=${r === 't' ? `The t curve with ${v} degrees of freedom over the z curve` : 'The z curve'}>
        <path className=${'stv8-c' + (r === 'z' ? ' stv8-on' : ' stv8-of')} d=${cv(z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI))} />${r === 't' && html`<path className="stv8-c" style=${{ stroke: 'var(--pen)', strokeWidth: 3.2 }} d=${cv(z => tpdf(z, v))} />`}<path className="stv8-ax" d="M8 88H312" />${[-3, 0, 3].map(z => html`<text key=${z} className="stv8-mu" x=${X(z)} y="105">${mn(z)}</text>`)}
        <text className="stv8-k" x="232" y="24">${r === '-' ? '' : 'z'}</text>${r === 't' && html`<text className="stv8-p" x="262" y="46">t, df = ${v}</text>`}</svg>
      <div className="stv8-bx stv8-big"><b>${res}</b></div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-all-samples': Samples, 'st-clt': Clt, 'st-std-error': StdError, 'st-mean-z': MeanZ, 'st-ci-build': CiBuild, 'st-ci-catch': CiCatch, 'st-ci-width': CiWidth, 'st-z-or-t': ZorT });
})();

/* ── part L9 ── */
// Statistics visuals, Lecture 9 (tests of hypothesis): the court with its two errors, the rejection region that moves with alpha and with the sign in H1, reading the z and t tables,
// the which-test chooser, the five steps as a machine on the doctors' own examples (z, t, proportion), and the p-value as an area.
// Every area, critical value, statistic and decision is computed here (normal and t distributions); the examples and their numbers are the lecture's, the sheet's or the book's.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.stv9-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv9-w p{ margin:0; }
.stv9-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.stv9-svg text{ fill:var(--ink); font:600 15px var(--body); }
.stv9-svg text.stv9-mu{ fill:var(--graphite); } .stv9-svg text.stv9-r{ fill:var(--pen); font-weight:800; } .stv9-svg text.stv9-k{ fill:var(--fig-k); font-weight:800; }
.stv9-ax{ fill:none; stroke:var(--graphite); stroke-width:1.5; }
.stv9-cv{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linejoin:round; } .stv9-cv.stv9-of{ stroke:var(--graphite); stroke-width:1.6; stroke-dasharray:5 4; }
.stv9-in{ fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .stv9-rj{ fill:color-mix(in srgb, var(--pen) 55%, var(--paper)); }
.stv9-ct{ fill:none; stroke:var(--pen); stroke-width:2; }
.stv9-ch{ display:grid; gap:5px; margin-bottom:7px; }
.stv9-ch button, .stv9-go{ font:700 .84rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv9-ch button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv9-go{ background:var(--fig-s); border-color:transparent; color:#fff; padding:4px 12px; } .stv9-go.stv9-lt{ background:var(--paper); color:var(--ink); border-color:var(--line); }
.stv9-row{ display:flex; gap:7px; flex-wrap:wrap; align-items:center; justify-content:center; margin-top:7px; }
.stv9-g{ display:grid; grid-template-columns:78px 1fr 1fr; gap:4px; margin-top:6px; }
.stv9-g > div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); text-align:center; padding:2px; font-size:.82rem; line-height:1.2; min-width:0; }
.stv9-g > div.stv9-hd{ border-color:transparent; background:none; color:var(--graphite); font-weight:600; padding:2px 0; display:grid; align-content:center; } .stv9-g > div b{ display:block; font-size:1rem; }
.stv9-g > div.stv9-ok{ border-color:var(--ok); } .stv9-g > div.stv9-no{ border-color:var(--pen); } .stv9-g > div.stv9-on{ box-shadow:0 0 0 2px var(--fig-k); }
.stv9-g > div.stv9-dm{ opacity:.45; }
.stv9-rg{ display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:0 8px; font-weight:600; } .stv9-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:30px; accent-color:var(--fig-s); }
.stv9-v{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 8px; text-align:center; font-weight:700; margin-top:6px; } .stv9-v small{ display:block; font-weight:600; font-size:.82rem; color:var(--graphite); }
.stv9-v.stv9-no{ border-color:var(--pen); } .stv9-v.stv9-ok{ border-color:var(--ok); }
.stv9-sel{ width:100%; font:700 .9rem/1.2 var(--body); min-height:36px; padding:4px 8px; border-radius:8px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); margin-bottom:6px; }
.stv9-dt{ display:flex; flex-wrap:wrap; gap:4px; justify-content:center; margin-bottom:5px; } .stv9-dt span{ border:1.5px solid var(--line); border-radius:6px; background:var(--paper); padding:2px 6px; font-weight:600; font-size:.84rem; white-space:nowrap; }
.stv9-st{ display:grid; grid-template-columns:21px minmax(0,1fr); gap:0 7px; align-items:center; min-height:25px; } .stv9-st > i{ font:800 .78rem/19px var(--body); width:19px; height:19px; border-radius:50%; text-align:center; background:var(--line); color:var(--ink); }
.stv9-st.stv9-on > i{ background:var(--fig-s); color:#fff; } .stv9-st > div{ font-weight:600; } .stv9-st > div.stv9-f{ display:flex; flex-wrap:wrap; align-items:center; gap:1px 5px; min-height:42px; }
.stv9-fr{ display:inline-grid; text-align:center; font-style:normal; vertical-align:middle; line-height:1.3; } .stv9-fr > span{ padding:0 3px; } .stv9-fr > span:first-child{ border-bottom:1.5px solid var(--ink); }
.stv9-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); font:600 .86rem/1.5 var(--mono); } .stv9-tb > span{ text-align:center; padding:4px 0; border-top:1px solid var(--line); border-left:1px solid var(--line); }
.stv9-tb > span.stv9-hd{ background:var(--paper-2); color:var(--graphite); } .stv9-tb > span.stv9-ln{ background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); color:var(--ink); } .stv9-tb > span.stv9-hit{ background:var(--fig-s); color:#fff; }
.stv9-q{ font-weight:700; margin:0 0 4px !important; }
@media (prefers-reduced-motion: no-preference){ .stv9-bl{ animation:stv9-drop .7s cubic-bezier(.4,0,.7,1); } @keyframes stv9-drop{ from{ transform:translateY(-70px); opacity:.2; } to{ transform:none; opacity:1; } } }
`;
  if (!document.getElementById('stv9-css')) { const s = document.createElement('style'); s.id = 'stv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const H = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`, bd = s => `<bdi dir="ltr">${s}</bdi>`;
  const mi = s => String(s).replace(/-/g, '−'), fx = (v, d) => mi((+v).toFixed(d));

  /* the two distributions, computed */
  const LG = z => { const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; if (z < .5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - LG(1 - z); z -= 1; let x = .99999999999980993; g.forEach((v, i) => { x += v / (z + i + 1); }); const t = z + 7.5; return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(x); };
  const nPdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), tPdf = df => { const c = Math.exp(LG((df + 1) / 2) - LG(df / 2)) / Math.sqrt(df * Math.PI); return x => c * Math.pow(1 + x * x / df, -(df + 1) / 2); };
  const area0 = (f, x) => { const n = 400, h = x / n; let s = f(0) + f(x); for (let i = 1; i < n; i++) s += f(i * h) * (i % 2 ? 4 : 2); return s * h / 3; };   // area from 0 to x, as in the course's normal table
  const inv = (f, p) => { let a = 0, b = 60; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (area0(f, m) < .5 - p) a = m; else b = m; } return (a + b) / 2; };   // leaves p in the right tail
  const Phi = x => .5 + area0(nPdf, x), zc = p => { const q = inv(nPdf, p); return Math.abs(q - 1.645) < .001 ? 1.645 : +q.toFixed(2); }, tc = (p, df) => +inv(tPdf(df), p).toFixed(3);

  const Chips = ({ items, v, set, n, label }) => html`<div className="stv9-ch" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Slide = ({ label, val, min, max, step, v, set }) => html`<label className="stv9-rg"><span>${label}</span><b>${val}</b><input type="range" min=${min} max=${max} step=${step} value=${v} onInput=${e => set(+e.target.value)} onChange=${() => {}} aria-label=${label} /></label>`;

  /* the curve with its rejection region (red) and the test statistic dropped on it. tail: -1 left, 1 right, 0 both */
  function Bell({ pdf = nPdf, tail, c, stat, name = 'z', h = 116, cut = true, drop, txt }) {
    const R = Math.max(3.8, stat == null ? 0 : Math.abs(stat) + .5), X = v => 160 + v / R * 152, B = h - 21, Y = v => B - (B - 26) * pdf(v) / pdf(0);
    const line = (a, b) => Array.from({ length: 61 }, (_, i) => { const v = a + (b - a) * i / 60; return X(v).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('L'), ar = (a, b) => `M${X(a)} ${B}L${line(a, b)}L${X(b)} ${B}Z`;
    const cs = tail === 0 ? [-c, c] : [tail * c], sx = stat == null ? 0 : X(stat), lab = stat == null ? '' : `${name} = ${mi(txt == null ? stat : txt)}`, hw = lab.length * 4.3 + 3;
    return html`<svg className="stv9-svg" viewBox=${`0 0 320 ${h}`} role="img" aria-label=${`Curve of ${name}${cut ? ', critical value ' + cs.map(mi).join(' and ') : ''}${lab ? ', test statistic ' + lab : ''}`}>
      <path className="stv9-in" d=${ar(-R, R)} />${cut && tail <= 0 && html`<path className="stv9-rj" d=${ar(-R, -c)} />`}${cut && tail >= 0 && html`<path className="stv9-rj" d=${ar(c, R)} />`}
      <path className="stv9-cv" d=${'M' + line(-R, R)} /><path className="stv9-ax" d=${`M4 ${B}H316`} /><text className="stv9-mu" x="160" y=${h - 5} textAnchor="middle">0</text>
      ${cut && cs.map(v => html`<g key=${v}><path className="stv9-ct" d=${`M${X(v)} ${B + 4}V${B - 34}`} /><text className="stv9-r" x=${X(v)} y=${h - 5} textAnchor="middle">${mi(v)}</text></g>`)}
      ${stat != null && html`<g key=${drop} className=${drop != null ? 'stv9-bl' : ''}><path d=${`M${sx} 20V${B}`} stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="3 3" /><circle cx=${sx} cy=${B} r="6" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.6" /><text x=${Math.max(hw, Math.min(320 - hw, sx))} y="14" textAnchor="middle">${lab}</text></g>`}</svg>`;
  }

  /* ── section 1: the court. The truth is chosen, the evidence is random, the cut-off line decides ── */
  const AL = [.1, .05, .01], SH = 2.5;   // SH: how far the evidence moves when the defendant is guilty (our choice for the picture)
  function Court({ ar }) {
    const [g, setG] = useState(0), [k, setK] = useState(1), [cnt, setC] = useState([[0, 0], [0, 0]]), [last, setL] = useState(null), a = AL[k], c = zc(a), beta = Phi(c - SH);
    const reset = () => { setC([[0, 0], [0, 0]]); setL(null); };
    const run = n => { const m = cnt.map(r => r.slice()); let z = 0, r = 0; for (let i = 0; i < n; i++) { z = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()) + (g ? SH : 0); r = z > c ? 1 : 0; m[r][g]++; } setC(m); setL({ z, r, n }); };
    const X = v => 12 + (v + 3) / 9 * 300, B = 74, Y = (v, m) => B - 62 * nPdf(v - m) / nPdf(0), ln = (x, y, m) => Array.from({ length: 61 }, (_, i) => { const v = x + (y - x) * i / 60; return X(v).toFixed(1) + ' ' + Y(v, m).toFixed(1); }).join('L');
    const err = g ? [-3, c] : [c, 6], m = g ? SH : 0, cell = (r, t, name) => html`<div className=${(r === t ? 'stv9-ok' : 'stv9-no') + (last && last.r === r && t === g ? ' stv9-on' : '') + (t === g ? '' : ' stv9-dm')}>${name}<b>${cnt[r][t]}</b></div>`;
    const pc = v => (100 * v).toFixed(0) + '%';
    const bad = cnt[g ? 0 : 1][g], tot = cnt[0][g] + cnt[1][g];
    const en = last && last.n > 1 ? `<b>${bad}</b> errors in ${tot} cases = ${pc(bad / tot)}. The chance was ${g ? `β = <b>${pc(beta)}</b>` : `α = <b>${pc(a)}</b>`}. A smaller α makes β bigger ‡.` : last ? (last.r === g ? `Correct decision: ${g ? 'a guilty person convicted.' : 'an innocent person acquitted.'}` : g ? '<b>Type II error:</b> a guilty person was acquitted. A false \\H was not rejected.' : '<b>Type I error:</b> an innocent person was convicted. A true \\H was rejected.') : `Red = the chance of an error. Now it is ${g ? `β = <b>${pc(beta)}</b>` : `α = <b>${pc(a)}</b>`}. Try some cases, and move α.`;
    const aa = last && last.n > 1 ? `فيه <b>${bad}</b> غلطة في ${tot} قضية، يعني ${pc(bad / tot)}. والاحتمال كان ${g ? `β بـ <b>${pc(beta)}</b>` : `α بـ <b>${pc(a)}</b>`}. لو صغّرت α الـ β بتكبر ‡.` : last ? (last.r === g ? `قرار سليم: ${g ? 'مذنب واتحكم عليه.' : 'بريء وخرج براءة.'}` : g ? 'دي <b>Type II error</b>: مذنب خد براءة، يعني \\H غلط وما رفضناهوش.' : 'دي <b>Type I error</b>: بريء اتسجن، يعني \\H صح ورفضناه.') : `الأحمر هو احتمال الغلط، ودلوقتي ${g ? `الـ β بـ <b>${pc(beta)}</b>` : `الـ α بـ <b>${pc(a)}</b>`}. جرّب كام قضية، وغيّر α.`;
    const h0 = s => s.replace(/\\H/g, bd('H<sub>0</sub>'));
    return html`<figure className="fig"><div className="fig-stage"><div className="stv9-w" dir="ltr">
      <${Chips} label="The truth" items=${['Truth: innocent', 'Truth: guilty']} v=${g} set=${j => { setG(j); setL(null); }} />
      <${Chips} label="Significance level" items=${AL.map(x => 'α = ' + x)} v=${k} set=${j => { setK(j); reset(); }} />
      <svg className="stv9-svg" viewBox="0 0 320 96" role="img" aria-label=${`Evidence curve; convict to the right of ${c}`}>
        <path className="stv9-rj" d=${`M${X(err[0])} ${B}L${ln(err[0], err[1], m)}L${X(err[1])} ${B}Z`} /><path className=${'stv9-cv' + (g ? ' stv9-of' : '')} d=${'M' + ln(-3, 6, 0)} /><path className=${'stv9-cv' + (g ? '' : ' stv9-of')} d=${'M' + ln(-3, 6, SH)} />
        <path className="stv9-ax" d=${`M8 ${B}H314`} /><path className="stv9-ct" d=${`M${X(c)} ${B + 4}V2`} /><text className="stv9-mu" x="60" y="92" textAnchor="middle">← acquit</text><text className="stv9-r" x="262" y="92" textAnchor="middle">convict →</text>
        ${last && html`<circle cx=${Math.max(8, Math.min(312, X(last.z)))} cy=${B} r="6.5" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.6" />`}</svg>
      <div className="stv9-g"><div className="stv9-hd"></div><div className="stv9-hd">H₀ true (innocent)</div><div className="stv9-hd">H₀ false (guilty)</div>
        <div className="stv9-hd">Do not reject</div>${cell(0, 0, 'Correct')}${cell(0, 1, 'Type II (β)')}<div className="stv9-hd">Reject H₀</div>${cell(1, 0, 'Type I (α)')}${cell(1, 1, 'Correct')}</div>
      <div className="stv9-row"><button className="stv9-go" onClick=${() => run(1)}>One case</button><button className="stv9-go" onClick=${() => run(100)}>100 cases</button><button className="stv9-go stv9-lt" onClick=${reset}>Clear</button></div></div></div>
      <${Cap} en=${h0(en)} ar=${h0(aa)} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the sign in H1 and alpha move the red region ── */
  const SG = [{ s: '≠', t: 0, w: '"different", "has changed"', a: 'مختلف، اتغير' }, { s: '<', t: -1, w: '"less than", "decreased"', a: 'أقل من، قل' }, { s: '>', t: 1, w: '"more than", "increased"', a: 'أكتر من، زاد' }], A5 = [.1, .05, .03, .02, .01];
  const isRej = (t, z, c) => t === 0 ? Math.abs(z) > c : t < 0 ? z < -c : z > c;
  function Tails({ ar }) {
    const [k, setK] = useState(0), [j, setJ] = useState(1), [z, setZ] = useState(-1.8), S = SG[k], a = A5[j], c = zc(S.t ? a : a / 2), rej = isRej(S.t, z, c), rule = S.t === 0 ? `|z| > ${c}` : S.t < 0 ? `z < −${c}` : `z > ${c}`;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv9-w" dir="ltr">
      <${Chips} label="Sign in H1" items=${SG.map(x => `H₁: μ ${x.s} μ₀`)} v=${k} set=${setK} /><${Chips} label="Significance level" items=${A5.map(x => x.toFixed(2))} v=${j} set=${setJ} />
      <${Bell} tail=${S.t} c=${c} stat=${z} h=${122} />
      <${Slide} label="Move the test statistic" val=${'z = ' + mi(z)} min=${-4} max=${4} step=${.05} v=${z} set=${setZ} />
      <div className=${'stv9-v ' + (rej ? 'stv9-no' : 'stv9-ok')}><small>Reject H₀ if ${rule}</small>${rej ? 'In the red: reject H₀' : 'Outside the red: do not reject H₀'}</div></div></div>
      <${Cap} en=${`${S.w}: ${S.t ? `the whole α = <b>${a}</b> is in the <b>${S.t < 0 ? 'left' : 'right'}</b> tail.` : `<b>two</b> tails, each α/2 = <b>${+(a / 2).toFixed(4)}</b>.`}`}
        ar=${`الكلمات ${S.a}: ${S.t ? `الـ α كلها (<b>${a}</b>) في الناحية <b>${S.t < 0 ? 'الشمال' : 'اليمين'}</b>.` : `<b>ناحيتين</b>، كل واحدة فيها <b>${+(a / 2).toFixed(4)}</b>.`}`} showAr=${ar} /></figure>`;
  }

  /* ── section 4: from alpha to the critical value, inside a piece of the real table ── */
  const TBS = [{ n: '0.01, two tails', a: .01, two: 1, rows: [2.4, 2.5, 2.6], cols: [.06, .07, .08, .09], hit: [2.5, .08] }, { n: '0.05, one tail', a: .05, two: 0, rows: [1.5, 1.6, 1.7], cols: [.03, .04, .05, .06], hit: [1.6, .04], hit2: [1.6, .05] },
    { n: 't, n = 25', t: 25, a: .01, two: 1, rows: [23, 24, 25], cols: [.1, .05, .025, .01] }];
  function Tables({ ar }) {
    const [d, setD] = useState(0), [i, ctl] = useSteps(4, 3600), D = TBS[d], p = D.two ? D.a / 2 : D.a, df = D.t && D.t - 1, need = +(.5 - p).toFixed(4);
    const val = (r, c) => D.t ? tc(c / 2, r).toFixed(3) : area0(nPdf, r + c).toFixed(4).slice(1), hr = r => i >= (D.t ? 1 : 2) && r === (D.t ? df : D.hit[0]), hc = c => i >= 2 && c === (D.t ? D.a : D.hit[1]) || (i >= 2 && D.hit2 && c === D.hit2[1]);
    const cr = D.t ? tc(p, df) : zc(p), v1 = D.hit && val(...D.hit), v2 = D.hit2 && val(...D.hit2);
    const steps = D.t ? [
      { en: `n = ${D.t}, σ unknown: the t table. Two-tailed, so open the <b>two-tailed page</b>. Its columns are α itself: do <b>not</b> halve it again.`, ar: `العينة ${D.t} و σ مش معروفة يبقى جدول t. الاختبار من ناحيتين، فافتح <b>صفحة الـ two-tailed</b>. الأعمدة فيها α نفسها، <b>ما تقسمهاش</b> تاني.` },
      { en: `Row: df = n − 1 = ${D.t} − 1 = <b>${df}</b>.`, ar: `الصف: درجات الحرية ${bd(`${D.t} − 1 = <b>${df}</b>`)}.` },
      { en: `Column: α = <b>${D.a}</b>. The two meet at <b>${cr}</b>.`, ar: `العمود عند <b>${D.a}</b>، والاتنين بيتقابلوا عند <b>${cr}</b>.` },
      { en: `Critical values: <b>−${cr} and ${cr}</b>. Area ${p} in each tail.`, ar: `القيم الحرجة ${bd(`<b>±${cr}</b>`)}، وفي كل ناحية مساحة ${p}.` }] : [
      { en: D.two ? `Two tails: divide α. ${D.a} / 2 = <b>${p}</b> in each tail.` : `One tail: the whole α = <b>${p}</b> stays in it. No dividing.`, ar: D.two ? `ناحيتين يبقى نقسم: ${bd(`${D.a} / 2 = <b>${p}</b>`)} في كل ناحية.` : `ناحية واحدة: الـ α كلها <b>${p}</b> فيها، من غير قسمة.` },
      { en: `The table gives the area from 0 to z. So look for 0.5 − ${p} = <b>${need.toFixed(4)}</b>.`, ar: `الجدول بيدي المساحة من صفر لحد z. يبقى ندور على ${bd(`0.5 − ${p} = <b>${need.toFixed(4)}</b>`)}.` },
      { en: D.hit2 ? `${need.toFixed(4)} is exactly between <b>${v1}</b> and <b>${v2}</b>.` : `The slide marks <b>${v1}</b>. (${val(D.hit[0], .07)} at 2.57 is just as close.)`, ar: D.hit2 ? `المساحة دي بالظبط بين <b>${v1}</b> و <b>${v2}</b>.` : `السلايد معلّمة على <b>${v1}</b>. (والـ ${val(D.hit[0], .07)} عند 2.57 قريبة زيها.)` },
      { en: D.hit2 ? `Row + column: 1.64 or 1.65. The course uses 1.64, <b>1.645</b> and 1.65: take the one the question gives.` : `Row 2.5 + column .08 = <b>2.58</b>. Critical values: −2.58 and 2.58.`, ar: D.hit2 ? `الصف زائد العمود: 1.64 أو 1.65. المنهج بيستخدم 1.64 و <b>1.645</b> و 1.65، خد اللي السؤال مديهولك.` : `الصف 2.5 زائد العمود 0.08 يبقى <b>2.58</b>، موجب وسالب.` }];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv9-w" dir="ltr">
      <${Chips} label="Example" items=${TBS.map(x => x.n)} v=${d} set=${setD} />
      <${Bell} pdf=${D.t ? tPdf(df) : nPdf} name=${D.t ? 't' : 'z'} tail=${D.two ? 0 : 1} c=${cr} cut=${i === 3 || (!D.t && i === 0)} h=${100} key=${d} />
      <div className="stv9-tb" style=${{ gridTemplateColumns: `52px repeat(4, minmax(0,1fr))`, marginTop: '6px' }}><span className="stv9-hd">${D.t ? 'df' : 'z'}</span>${D.cols.map(c => html`<span key=${c} className=${hc(c) ? 'stv9-ln' : 'stv9-hd'}>${String(c).slice(1)}</span>`)}
        ${D.rows.map(r => html`<${React.Fragment} key=${r}><span className=${hr(r) ? 'stv9-ln' : 'stv9-hd'}>${r}</span>${D.cols.map(c => html`<span key=${c} className=${hr(r) && hc(c) ? 'stv9-hit' : ''}>${val(r, c)}</span>`)}</${React.Fragment}>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: which test? Three questions, in the slide's order ── */
  const fr = (a, b) => `<span class="stv9-fr"><span>${a}</span><span>${b}</span></span>`;
  function Chooser({ ar }) {
    const [q, setQ] = useState(0), [s, setS] = useState(1), [n, setN] = useState(25), big = n >= 30;
    const R = q === 1 ? ['Proportion test, z', `z = ${fr('p̂ − p', '√(pq/n)')}`, 'If np &gt; 5 and nq &gt; 5. In the lecture: Crest toothpaste, calculator chips.', 'بشرط np و nq أكبر من 5. أمثلة المحاضرة: معجون Crest وشرايح الآلات الحاسبة.']
      : q === 2 ? ['ANOVA, F', `F = ${fr('MSB', 'MSW')}`, 'Three or more means in one test: Lecture 10.', 'تلات متوسطات أو أكتر في اختبار واحد: محاضرة 10.']
        : s === 0 ? ['z test, with σ', `z = ${fr('<i style="font-style:normal;text-decoration:overline">x</i> − μ', 'σ/√n')}`, big ? 'σ is known, so z. In the lecture: J S Company, Vodafone.' : 'σ is known, so z even for a small n, if the population is normal. In the book: Sweden Food Corporation, n = 20.', big ? 'الـ σ معروفة يبقى z. أمثلة المحاضرة: مكاتب J S Company ومكالمات Vodafone.' : 'الـ σ معروفة يبقى z حتى والعينة صغيرة، بشرط population توزيعه normal. مثال الكتاب: شركة الأغذية، 20 عامل.']
          : big ? ['z test, with s', `z = ${fr('<i style="font-style:normal;text-decoration:overline">x</i> − μ', 's/√n')}`, n === 30 ? 'n = 30 exactly: the lecture is silent, the revision sheet says n ≥ 30 is large. So z.' : 'σ is unknown but n is large, so z with s. In Sheet 2: the diet program, n = 56.', n === 30 ? 'العينة 30 بالظبط: المحاضرة ساكتة، وورقة المراجعة بتعتبر 30 فأكتر كبيرة. يبقى z.' : 'الـ σ مش معروفة بس العينة كبيرة، يبقى z ومعاها s. مثال Sheet 2: برنامج الدايت، 56 مشترك.']
            : ['t test', `t = ${fr('<i style="font-style:normal;text-decoration:overline">x</i> − μ', 's/√n')}<span>df = n − 1 = ${n - 1}</span>`, 'σ is unknown <b>and</b> n is small (normal population). In the lecture: CEOs, Never Die batteries.', 'الـ σ مش معروفة <b>و</b> العينة صغيرة، والـ population تقريبًا normal. أمثلة المحاضرة: سن المديرين والبطاريات.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv9-w" dir="ltr">
      <p className="stv9-q">1. What is the question about?</p><${Chips} label="The question is about" items=${['one mean', 'a percentage', '3 or more means']} v=${q} set=${setQ} />
      <div style=${{ opacity: q ? .3 : 1 }}><p className="stv9-q">2. Is σ of the <u>population</u> given?</p><${Chips} label="Sigma is known" items=${['Yes: σ', 'No: only s']} v=${q ? -1 : s} set=${j => { setQ(0); setS(j); }} />
        <${Slide} label=${'3. Sample size: ' + (big ? 'large' : 'small')} val=${'n = ' + n} min=${5} max=${80} step=${1} v=${n} set=${setN} /></div>
      <div className="stv9-v"><small>Use</small>${R[0]}<div className="stv9-row" style=${{ fontSize: '1.05rem', gap: '14px' }}>${H(R[1])}</div></div></div></div>
      <${Cap} en=${R[2]} ar=${R[3]} showAr=${ar} /></figure>`;
  }

  /* ── sections 6 to 11: the five steps on the doctors' examples. sg: the sign in H1; cr: the critical value the course uses, when it differs from the common table ── */
  const EXZ = [
    { n: 'Slide 1: is μ = 50?', sg: '≠', mu: '50', x: '49', sd: '5', N: 36, a: .05, d: 1, k: 'μ ≠ 50 is given', ka: 'مكتوب إنها لا تساوي 50', en: 'No evidence against 50.', ar: 'مفيش دليل ضد الـ 50.' },
    { n: 'Slide 2: μ > 10', sg: '>', mu: '10', x: '12', sd: '3', N: 36, a: .02, d: 0, k: 'μ > 10 is given', ka: 'مكتوب إنها أكبر من 10', en: 'The mean is more than 10.', ar: 'المتوسط أكبر من 10.' },
    { n: 'Slide 3: μ < 220', sg: '<', mu: '220', x: '215', sd: '15', N: 64, a: .03, d: 2, k: 'μ < 220 is given', ka: 'مكتوب إنها أقل من 220', en: 'The mean is less than 220.', ar: 'المتوسط أقل من 220.' },
    { n: 'Mean 50.1', sg: '≠', mu: '50.1', x: '53.2', sd: '4', N: 36, a: .05, d: 2, k: '"not equal to 50.1"', ka: 'لا يساوي 50.1', en: 'The mean is not 50.1.', ar: 'المتوسط مش 50.1.' },
    { n: 'Vodafone calls', sg: '≠', mu: '12.44', x: '13.71', sd: '2.65', N: 150, a: .01, d: 2, k: '"different from 12.44"', ka: 'مختلف عن 12.44', en: 'The mean call is different from 12.44 minutes. (The question says 2%, the slide solves with 0.01; both reject ‡.)', ar: 'متوسط المكالمة مختلف عن 12.44 دقيقة. (السؤال قايل 2% والسلايد حلت بـ 0.01، والاتنين رفض ‡.)' },
    { n: 'J S Company desks', sg: '≠', mu: '200', x: '203.5', sd: '16', N: 50, a: .01, d: 2, k: '"has changed"', ka: 'اتغير', en: 'The sample does not show that production has changed from 200.', ar: 'العينة ما أثبتتش إن الإنتاج اتغير عن 200.' },
    { n: 'School nurse', sg: '>', mu: '145', x: '147', sd: '20', N: 200, a: .05, d: 3, k: '"has increased"', ka: 'زاد', en: 'The data do not prove that they are taller now.', ar: 'البيانات ما أثبتتش إنهم بقوا أطول.' },
    { n: 'SAT scores of girls', sg: '>', mu: '600', x: '641', sd: '100', N: 20, a: .05, d: 3, cutd: 1, k: '"higher than 600"', ka: 'أعلى من 600', en: 'Girls score better than 600 on average. (1.8336: the sheet cuts it to 1.833 ‡.)', ar: 'متوسط البنات أعلى من 600. (القيمة 1.8336 والشيت كاتبها 1.833 ‡.)' },
    { n: 'Diet program (Sheet 2)', sg: '>', mu: '22', x: '23.5', sd: '10.2', S: 's', N: 56, a: .05, cr: 1.64, d: 2, k: '"over 22"', ka: 'أكتر من 22', en: 'The brochure\'s statement cannot be substantiated.', ar: 'كلام الإعلان مالوش دليل كفاية.' }];
  const EXT = [
    { n: 'Age of CEOs', T: 1, sg: '≠', mu: '48', x: '46', sd: '5', S: 's', N: 25, a: .01, d: 0, k: '"different from 1991"', ka: 'مختلف', en: 'The mean age is not different from that of 1991.', ar: 'متوسط السن ما اختلفش عن 1991.' },
    { n: 'Never Die batteries', T: 1, sg: '<', mu: '65', x: '63', sd: '2', S: 's', N: 15, a: .05, d: 3, k: '"at least 65" goes to H₀', ka: 'على الأقل 65 بتروح <bdi dir="ltr">H₀</bdi>', en: 'The company\'s claim is not supported.', ar: 'كلام الشركة مش مظبوط.' },
    { n: 'Production line', T: 1, sg: '≠', mu: '60', x: '56.42', sd: '10.04', S: 's', N: 26, a: .02, d: 2, k: '"varies from 60"', ka: 'بيختلف عن 60', en: 'Not enough evidence that the average varies from 60 ‡.', ar: 'مفيش دليل كفاية إن المتوسط مختلف عن 60 ‡.' },
    { n: 'Walking age (book)', T: 1, sg: '≠', mu: '12.5', x: '12.9', sd: '0.80', S: 's', N: 18, a: .01, d: 3, k: '"different from 12.5"', ka: 'مختلف عن 12.5', en: 'The mean age is not different from 12.5 months. (The book prints 2.567, the one-tailed value ‡.)', ar: 'متوسط السن مش مختلف عن 12.5 شهر. (الكتاب كاتب 2.567 بتاعة ناحية واحدة ‡.)' }];
  const EXP = [
    { n: 'Crest toothpaste', P: 1, sg: '≠', mu: '0.312', x: '0.29', N: 400, a: .01, d: 2, k: '"different"', ka: 'مختلف', en: 'The share of Crest is not different from 31.2%.', ar: 'نصيب Crest ما اختلفش عن 31.2%.' },
    { n: 'Calculator chips', P: 1, sg: '>', mu: '0.04', x: '0.07', c: 14, N: 200, a: .05, cr: 1.65, se: 4, d: 2, k: '"not more than 4%" goes to H₀', ka: 'مش أكتر من 4% بتروح <bdi dir="ltr">H₀</bdi>', en: 'The machine needs an adjustment.', ar: 'الماكينة محتاجة ضبط.' },
    { n: 'Governor (book)', P: 1, sg: '<', mu: '0.80', x: '0.775', c: 1550, N: 2000, a: .05, d: 2, k: '"at least 80%" goes to H₀', ka: 'على الأقل 80% بتروح <bdi dir="ltr">H₀</bdi>', en: 'The evidence does not support his return. (The book draws two tails: only the left one is right ‡.)', ar: 'الدليل مش في صالح رجوعه. (الكتاب راسم ناحيتين، والصح الشمال بس ‡.)' }];
  const solve = e => { const t = e.sg === '≠' ? 0 : e.sg === '<' ? -1 : 1, q = +(1 - e.mu).toFixed(4), raw = e.P ? Math.sqrt(e.mu * q / e.N) : e.sd / Math.sqrt(e.N), se = e.se ? +raw.toFixed(e.se) : raw, ex = (e.x - e.mu) / se, st = e.cutd ? Math.trunc(ex * 10 ** e.d) / 10 ** e.d : +ex.toFixed(e.d), p = t ? e.a : e.a / 2, c = e.cr || (e.T ? tc(p, e.N - 1) : zc(p)); return { t, q, se, st, p, c, rej: isRej(t, st, c) }; };
  const HS = { '≠': '=', '<': '≥', '>': '≤' };
  function Machine({ ar, list }) {
    const [k, setK] = useState(0), e = list[k], r = solve(e), v = e.T ? 't' : 'z', par = e.P ? 'p' : 'μ', xs = e.P ? 'p̂' : 'x̄', S = e.S || 'σ', [i, ctl] = useSteps(6, 3800), dif = +(e.x - e.mu).toFixed(4), seT = String(+r.se.toFixed(4));
    const side = r.t === 0 ? ['both tails', 'الناحيتين'] : r.t < 0 ? ['the left tail', 'الناحية الشمال'] : ['the right tail', 'الناحية اليمين'], rule = r.t === 0 ? `|${v}| > ${r.c}` : r.t < 0 ? `${v} < −${r.c}` : `${v} > ${r.c}`, H0 = bd('H₀'), lt = s => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const steps = [
      { en: `Write the data first. ${par} comes from the claim, ${xs} from the sample. Key words: <b>${lt(e.k)}</b>.`, ar: `اكتب المعطيات الأول: ${bd(par)} من الادعاء و ${bd(xs)} من العينة. الكلمة المفتاح: <b>${e.ka}</b>.` },
      { en: `<b>Step 1:</b> the hypotheses. The equal sign is in H₀. H₁ has ${lt(e.sg)}, so reject in <b>${side[0]}</b>.`, ar: `<b>خطوة 1:</b> الفرضين. اليساوي في ${H0}، والرفض في <b>${side[1]}</b>.` },
      { en: `<b>Step 2:</b> the level of significance. ${r.t ? 'One tail: α is not divided.' : 'Two tails: divide α by 2.'}`, ar: `<b>خطوة 2:</b> مستوى المعنوية. ${r.t ? 'ناحية واحدة: من غير قسمة.' : 'ناحيتين: اقسم على 2.'}` },
      { en: `<b>Step 3:</b> the test statistic. ${e.P ? `np = ${+(e.N * e.mu).toFixed(1)} and nq = ${+(e.N * r.q).toFixed(1)}, both &gt; 5: use z.` : e.T ? `Small n and only s: use <b>t</b>, df = ${e.N - 1}.` : e.S ? 'Only s, but n is large: use <b>z</b>.' : 'σ is known: use <b>z</b>.'}`, ar: `<b>خطوة 3:</b> المحسوبة. ${e.P ? `عندنا np بـ ${+(e.N * e.mu).toFixed(1)} و nq بـ ${+(e.N * r.q).toFixed(1)}، الاتنين أكبر من 5: استخدم z.` : e.T ? `العينة صغيرة ومعانا s بس: استخدم <b>t</b> بدرجات حرية ${e.N - 1}.` : e.S ? 'معانا s بس، لكن العينة كبيرة: استخدم <b>z</b>.' : 'الـ σ معروفة: استخدم <b>z</b>.'}` },
      { en: `<b>Step 4:</b> the decision rule. Critical value from the ${v} table: <b>${r.t === 0 ? '±' : r.t < 0 ? '−' : ''}${r.c}</b>.`, ar: `<b>خطوة 4:</b> قاعدة القرار. القيمة الحرجة من جدول ${v}: ${bd(`<b>${r.t === 0 ? '±' : r.t < 0 ? '−' : ''}${r.c}</b>`)}.` },
      { en: `<b>Step 5:</b> decide and say it in words. ${e.en}`, ar: `<b>خطوة 5:</b> القرار، وجملة بالكلام: ${e.ar}` }];
    steps.forEach(s => ['en', 'ar'].forEach(l => { s[l] = s[l].replaceAll('x̄', '<span style="text-decoration:overline">x</span>'); })); // the text font has no combining bar
    const Row = ({ j, f, children }) => html`<div className=${'stv9-st ' + pop(i >= j) + (i === j ? ' stv9-on' : '')}><i>${j}</i><div className=${f ? 'stv9-f' : ''}>${children}</div></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv9-w" dir="ltr">
      <select className="stv9-sel" aria-label="Choose an example" value=${k} onChange=${x => { setK(+x.target.value); ctl.go(0); }}>${list.map((x, j) => html`<option key=${j} value=${j}>${x.n}</option>`)}</select>
      <div className="stv9-dt">${[`${par} = ${e.mu}`, `${xs} = ${e.c ? `${e.c}/${e.N} = ` : ''}${e.x}`, !e.P && `${S} = ${e.sd}`, `n = ${e.N}`, `α = ${e.a}`].filter(Boolean).map(x => html`<span key=${x}>${x.startsWith('x̄') ? html`<i style=${{ fontStyle: 'normal', textDecoration: 'overline' }}>x</i>${x.slice(2)}` : x}</span>`)}</div>
      ${Row({ j: 1, children: `H₀: ${par} ${HS[e.sg]} ${e.mu}   H₁: ${par} ${e.sg} ${e.mu}`.replace('   ', '\u2003') })}
      ${Row({ j: 2, children: `α = ${e.a}${r.t ? ', all in one tail' : ` → ${+r.p.toFixed(4)} in each tail`}` })}
      ${Row({ j: 3, f: 1, children: H(`<span>${v} =</span>${fr(`${e.x} − ${e.mu}`, e.P ? `√(${e.mu} × ${r.q}/${e.N})` : `${e.sd}/√${e.N}`)}<span>=</span>${fr(mi(dif), seT)}<span>= <b>${fx(r.st, e.d)}</b></span>`) })}
      ${Row({ j: 4, children: `Reject H₀ if ${rule}` })}
      <div className=${pop(i >= 4)}><${Bell} pdf=${e.T ? tPdf(e.N - 1) : nPdf} name=${v} tail=${r.t} c=${r.c} stat=${i === 5 ? r.st : null} txt=${fx(r.st, e.d)} drop=${k} h=${98} /></div>
      ${Row({ j: 5, children: html`<b style=${{ color: r.rej ? 'var(--pen)' : 'var(--ok)' }}>${r.rej ? 'Reject H₀, accept H₁' : 'Do not reject H₀'}</b>` })}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }
  const MachineZ = p => html`<${Machine} ...${p} list=${EXZ} />`, MachineT = p => html`<${Machine} ...${p} list=${EXT} />`, MachineP = p => html`<${Machine} ...${p} list=${EXP} />`;

  /* ── section 12: the p-value is the area beyond the statistic ── */
  function PValue({ ar }) {
    const [z, setZ] = useState(3.19), [two, setT] = useState(0), [j, setJ] = useState(2), a = AL[j], A = +area0(nPdf, z).toFixed(4), p = +((two ? 1 : 2) * (.5 - A)).toFixed(4), rej = p < a, B = 92, X = v => 160 + v * 38, Y = v => B - 72 * nPdf(v) / nPdf(0);
    const ln = (x, y) => Array.from({ length: 61 }, (_, i) => { const v = x + (y - x) * i / 60; return X(v).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('L');
    return html`<figure className="fig"><div className="fig-stage"><div className="stv9-w" dir="ltr">
      <${Chips} label="Tails" items=${['Two-tailed', 'One-tailed']} v=${two} set=${setT} /><${Chips} label="Significance level" items=${AL.map(x => 'α = ' + x)} v=${j} set=${setJ} />
      <svg className="stv9-svg" viewBox="0 0 320 114" role="img" aria-label=${`p-value ${p}, the area beyond z = ${z}`}><path className="stv9-in" d=${`M${X(-4)} ${B}L${ln(-4, 4)}L${X(4)} ${B}Z`} /><path className="stv9-rj" d=${`M${X(z)} ${B}L${ln(z, 4)}L${X(4)} ${B}Z`} />${!two && html`<path className="stv9-rj" d=${`M${X(-4)} ${B}L${ln(-4, -z)}L${X(-z)} ${B}Z`} />`}
        <path className="stv9-cv" d=${'M' + ln(-4, 4)} /><path className="stv9-ax" d=${`M4 ${B}H316`} />${(two ? [z] : [-z, z]).map((v, q) => html`<g key=${q}><path className="stv9-ct" d=${`M${X(v)} ${B + 4}V${B - 30}`} />${(z > .5 || v > 0) && html`<text className="stv9-r" x=${Math.min(296, Math.max(24, X(v)))} y="109" textAnchor="middle">${fx(v, 2)}</text>`}</g>`)}</svg>
      <${Slide} label="Move the test statistic" val=${'|z| = ' + z.toFixed(2)} min=${0} max=${3.9} step=${.01} v=${z} set=${setZ} />
      <div className=${'stv9-v ' + (rej ? 'stv9-no' : 'stv9-ok')}><small>p = ${two ? '' : '2 × '}(0.5 − ${A.toFixed(4)}) = ${p.toFixed(4)}</small>${p.toFixed(4)} ${rej ? '<' : '≥'} ${a}: ${rej ? 'reject H₀' : 'do not reject H₀'}</div></div></div>
      <${Cap} en="Red area = the <b>p-value</b>. Farther from 0, smaller p. The start (3.19, two-tailed, 0.01) is Sweden Food Corporation ‡." ar="المساحة الحمرا هي الـ <b>p-value</b>. كل ما تبعد عن الصفر بتصغر. البداية هي مثال شركة الأغذية من الكتاب ‡." showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-court': Court, 'st-tails': Tails, 'st-crit-table': Tables, 'st-which-test': Chooser, 'st-steps-z': MachineZ, 'st-steps-t': MachineT, 'st-steps-p': MachineP, 'st-pvalue': PValue });
})();

/* ── part L10 ── */
// Statistics visuals, Lecture 10 (one-way ANOVA): between and within with groups you can drag, the F curve and its right tail, the sums of the lecture's three machines step by step,
// the ANOVA table filled cell by cell, the example with different sample sizes, and the exam's partial tables as a puzzle.
// Every sum, mean square, F and critical value is computed here from the data; the data are the lecture's, the sheet's or the exams'.
(function () {
  const { useState, useRef } = React;
  const { html, useSteps, Cap, Bar, pop } = window.FIGKIT;
  const CSS = `
.stv10-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.88rem; line-height:1.3; }
.stv10-w p{ margin:0; }
.stv10-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; }
.stv10-svg text{ fill:var(--ink); font:600 15px var(--body); } .stv10-svg text.stv10-mu{ fill:var(--graphite); } .stv10-svg text.stv10-r{ fill:var(--pen); font-weight:800; }
.stv10-ax{ fill:none; stroke:var(--graphite); stroke-width:1.5; } .stv10-cv{ fill:none; stroke:var(--fig-k); stroke-width:2.6; stroke-linejoin:round; }
.stv10-in{ fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .stv10-rj{ fill:color-mix(in srgb, var(--pen) 55%, var(--paper)); } .stv10-ct{ fill:none; stroke:var(--pen); stroke-width:2; }
.stv10-dg{ cursor:grab; touch-action:pan-y; } .stv10-bg{ fill:var(--paper); stroke:var(--line); stroke-width:1.5; }
.stv10-ch{ display:grid; gap:5px; margin-bottom:7px; }
.stv10-ch button, .stv10-go{ font:700 .84rem/1.15 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; }
.stv10-ch button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.stv10-mv{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin:5px 0 7px; } .stv10-mv > div{ display:grid; grid-template-columns:30px 1fr 30px; align-items:center; text-align:center; font-weight:700; font-size:.84rem; } .stv10-mv button{ font:800 1rem/1 var(--body); min-height:30px; padding:0; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.stv10-c3{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin-top:6px; } .stv10-c3 > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 2px; text-align:center; font-size:.8rem; line-height:1.25; } .stv10-c3 b{ display:block; font-size:1rem; }
.stv10-c3 > div.stv10-no{ border-color:var(--pen); } .stv10-c3 > div.stv10-ok{ border-color:var(--ok); }
.stv10-rg{ display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:0 8px; font-weight:600; } .stv10-rg input{ grid-column:1 / -1; width:100%; margin:0; min-height:30px; accent-color:var(--fig-s); }
.stv10-v{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 8px; text-align:center; font-weight:700; margin-top:6px; } .stv10-v.stv10-no{ border-color:var(--pen); } .stv10-v.stv10-ok{ border-color:var(--ok); }
.stv10-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); } .stv10-tb > *{ text-align:center; padding:3px 1px; border:0; border-top:1px solid var(--line); border-left:1px solid var(--line); font:600 .84rem/1.4 var(--body); color:var(--ink); min-width:0; min-height:25px; box-sizing:border-box; background:var(--paper); }
.stv10-tb > .stv10-hd{ background:var(--paper-2); color:var(--graphite); font-weight:700; } .stv10-tb > .stv10-on{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); font-weight:800; } .stv10-tb > .stv10-ln{ background:color-mix(in srgb, var(--fig-k) 11%, var(--paper)); } .stv10-tb > .stv10-xx{ background:var(--paper-2); }
.stv10-tb > button{ cursor:pointer; min-height:34px; } .stv10-tb > button.stv10-as{ color:var(--fig-k); font-weight:800; font-size:1rem; }
.stv10-tb.stv10-sm > *{ padding:1px; min-height:22px; line-height:1.45; } .stv10-tb.stv10-sm > .stv10-ln{ font-size:.82rem; }
.stv10-ls{ display:grid; gap:1px; margin-top:6px; } .stv10-ls > div{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; gap:6px; align-items:baseline; padding:2px 5px; border-radius:6px; font-weight:600; font-size:.82rem; } .stv10-ls > div > b:last-child{ text-align:right; } .stv10-ls > div.stv10-on{ background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); }
.stv10-ls span{ color:var(--graphite); }
`;
  if (!document.getElementById('stv10-css')) { const s = document.createElement('style'); s.id = 'stv10-css'; s.textContent = CSS; document.head.appendChild(s); }
  const sum = a => a.reduce((x, y) => x + y, 0), bd = s => `<bdi dir="ltr">${s}</bdi>`, n4 = v => String(+(+v).toFixed(4)), f4 = v => (+v).toFixed(4), f2 = v => (+v).toFixed(2);
  const Chips = ({ items, v, set, n, label }) => html`<div className="stv10-ch" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;

  /* one-way ANOVA of any groups */
  const anova = G => { const T = G.map(sum), n = sum(G.map(g => g.length)), k = G.length, S = sum(T), Q = sum(G.map(g => sum(g.map(x => x * x)))), br = sum(T.map((t, i) => t * t / G[i].length)), cf = S * S / n, SSB = br - cf, SSW = Q - br;
    return { T, n, k, S, Q, br, cf, SSB, SSW, SST: SSB + SSW, d1: k - 1, d2: n - k, MSB: SSB / (k - 1), MSW: SSW / (n - k), F: SSB / (k - 1) / (SSW / (n - k)) }; };
  /* the F distribution: density, area to the right (substitution x = u/(1-u) keeps it smooth), critical value */
  const LG = z => { const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; if (z < .5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - LG(1 - z); z -= 1; let x = .99999999999980993; g.forEach((v, i) => { x += v / (z + i + 1); }); const t = z + 7.5; return .5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t + Math.log(x); };
  const fPdf = (a, b) => { const c = Math.exp(LG((a + b) / 2) - LG(a / 2) - LG(b / 2)) * Math.pow(a / b, a / 2); return x => x < 0 ? 0 : c * Math.pow(x, a / 2 - 1) * Math.pow(1 + a * x / b, -(a + b) / 2); };
  const right = (f, x0) => { const u0 = x0 / (1 + x0), n = 600, h = (1 - u0) / n, g = u => u >= 1 ? 0 : f(u / (1 - u)) / ((1 - u) * (1 - u)); let s = g(u0) + g(1); for (let i = 1; i < n; i++) s += g(u0 + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  const fCrit = (al, a, b) => { const f = fPdf(a, b); let lo = 0, hi = 60; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (right(f, m) > al) lo = m; else hi = m; } return (lo + hi) / 2; };

  const JUG = [[54, 49, 52, 55, 48], [53, 56, 57, 51, 59], [49, 53, 47, 50, 54]], MET = [[4, 6, 8], [7, 9, 8, 8], [10, 12]];

  /* ── section 1: drag a machine's five values: the spread inside stays, the distance between changes ── */
  const COL = ['var(--fig-k)', 'var(--ok)', 'var(--ink)'];
  function Between({ ar }) {
    const [mv, setM] = useState([0, 0, 0]), [sp, setS] = useState(1), at = useRef(null), W = [.5, 1, 2], G = JUG.map((g, i) => { const m = sum(g) / g.length; return g.map(x => m + mv[i] + (x - m) * W[sp]); }), R = anova(G), FC = 6.93, rej = R.F > FC;
    const X = v => 16 + (v - 36) / 34 * 292, lim = v => Math.max(-6, Math.min(6, v)), move = (i, d) => setM(mv.map((v, j) => j === i ? lim(+(v + d).toFixed(1)) : v));
    const down = i => e => { at.current = { i, x: e.clientX, m: mv[i], w: e.currentTarget.ownerSVGElement.getBoundingClientRect().width }; if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId); };
    const drag = e => { const a = at.current; if (!a) return; const d = (e.clientX - a.x) / a.w * 320 / 292 * 34; setM(mv.map((v, j) => j === a.i ? lim(+(a.m + d).toFixed(1)) : v)); }, up = () => { at.current = null; };
    const same = mv.every(v => v === 0) && sp === 1, gm = R.S / R.n;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv10-w" dir="ltr">
      <svg className="stv10-svg" viewBox="0 0 320 124" role="img" aria-label=${`Three groups of five values with means ${G.map(g => f2(sum(g) / g.length)).join(', ')}; F = ${f2(R.F)}`}>
        <path d=${`M${X(gm)} 2V122`} stroke="var(--graphite)" strokeWidth="1.4" strokeDasharray="4 4" />
        ${G.map((g, i) => { const m = sum(g) / g.length, y = 22 + i * 40; return html`<g key=${i} className="stv10-dg" onPointerDown=${down(i)} onPointerMove=${drag} onPointerUp=${up} onPointerCancel=${up}><rect className="stv10-bg" x="2" y=${y - 17} width="316" height="34" rx="8" fillOpacity=".55" />
          <path d=${`M${X(gm)} ${y}H${X(m)}`} stroke="var(--pen)" strokeWidth="3" />${g.map((v, j) => html`<circle key=${j} cx=${X(v)} cy=${y} r="6" fill=${COL[i]} fillOpacity=".55" />`)}<path d=${`M${X(m)} ${y - 13}V${y + 13}`} stroke=${COL[i]} strokeWidth="4" /></g>`; })}</svg>
      <div className="stv10-mv">${G.map((g, i) => html`<div key=${i}><button aria-label=${'Move machine ' + (i + 1) + ' left'} onClick=${() => move(i, -1)}>‹</button><span><i style=${{ fontStyle: 'normal', textDecoration: 'overline' }}>x</i> = ${(sum(g) / g.length).toFixed(1)}</span><button aria-label=${'Move machine ' + (i + 1) + ' right'} onClick=${() => move(i, 1)}>›</button></div>`)}</div>
      <${Chips} label="Spread inside each machine" items=${['Spread × 0.5', '× 1 (lecture)', '× 2']} v=${sp} set=${setS} />
      <div className="stv10-c3"><div>Between<b>MSB ${f2(R.MSB)}</b></div><div>Within<b>MSW ${f2(R.MSW)}</b></div><div className=${rej ? 'stv10-no' : 'stv10-ok'}>${rej ? 'Reject H₀' : 'Do not reject'}<b>F = ${f2(R.F)}</b></div></div></div></div>
      <${Cap} en=${same ? 'The lecture\'s three machines: F = <b>3.16</b>, less than 6.93. Drag a row, or use the arrows ‡.' : rej ? `F is above <b>6.93</b>: the means are too far apart for this spread.` : `F is below <b>6.93</b>: the distances can be random for this spread.`} ar=${same ? 'التلات ماكينات بتوع المحاضرة: الـ F بـ <b>3.16</b>، أقل من 6.93. اسحب أي صف، أو استخدم الأسهم ‡.' : rej ? 'الـ F عدّت <b>6.93</b>: المتوسطات بعيدة أوي بالنسبة للتشتت ده.' : 'الـ F أقل من <b>6.93</b>: الفرق ممكن يبقى صدفة مع التشتت ده.'} showAr=${ar} /></figure>`;
  }

  /* ── section 2: the F curve. cr: the value the paper gives, when it is not the exact one ── */
  const CV = [{ n: 'Lecture', a: .01, d: [2, 12], F: anova(JUG).F }, { n: 'Revision', a: .05, d: [3, 18], F: 9.69, hid: 1 }, { n: 'Sheet 2', a: .05, d: [3, 28], F: 8.45, cr: 3.28 }, { n: 'Methods', a: .05, d: [2, 6], F: anova(MET).F }].map(c => Object.assign(c, { ex: +fCrit(c.a, ...c.d).toFixed(2) }));
  function FCurve({ ar }) {
    const [k, setK] = useState(0), C = CV[k], [F, setF] = useState(+CV[0].F.toFixed(2)), f = fPdf(...C.d), c = C.cr || C.ex, rej = F > c, B = 100, X = v => 18 + v / 11 * 292, mx = Math.max(...Array.from({ length: 60 }, (_, i) => f(.02 + i * .05))), Y = v => B - 84 * f(v) / mx;
    const ln = (a, b) => Array.from({ length: 101 }, (_, i) => { const v = a + (b - a) * i / 100; return X(v).toFixed(1) + ' ' + Y(v).toFixed(1); }).join('L');
    return html`<figure className="fig"><div className="fig-stage"><div className="stv10-w" dir="ltr">
      <${Chips} label="Example" items=${CV.map(x => x.n)} v=${k} set=${j => { setK(j); setF(+CV[j].F.toFixed(2)); }} />
      <svg className="stv10-svg" viewBox="0 0 320 122" role="img" aria-label=${`F curve with ${C.d.join(' and ')} degrees of freedom, critical value ${c}, F = ${F}`}><path className="stv10-in" d=${`M${X(0)} ${B}L${ln(.0001, 11)}L${X(11)} ${B}Z`} /><path className="stv10-rj" d=${`M${X(c)} ${B}L${ln(c, 11)}L${X(11)} ${B}Z`} /><path className="stv10-cv" d=${'M' + ln(.0001, 11)} /><path className="stv10-ax" d=${`M${X(0)} 10V${B}H314`} />
        <text className="stv10-mu" x=${X(0)} y="118" textAnchor="middle">0</text><path className="stv10-ct" d=${`M${X(c)} ${B + 4}V${B - 40}`} /><text className="stv10-r" x=${X(c)} y="118" textAnchor="middle">${c}</text>
        <path d=${`M${X(F)} 34V${B}`} stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="3 3" /><circle cx=${X(F)} cy=${B} r="6" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.6" /><text x=${Math.max(52, Math.min(284, X(F)))} y="28" textAnchor="middle">F = ${f2(F)}</text></svg>
      <label className="stv10-rg"><span>Move F</span><b>df = ${C.d[0]} and ${C.d[1]}, α = ${C.a}</b><input type="range" min="0" max="11" step="0.01" value=${F} onInput=${e => setF(+e.target.value)} onChange=${() => {}} aria-label="Move F" /></label>
      <div className=${'stv10-v ' + (rej ? 'stv10-no' : 'stv10-ok')}>${f2(F)} ${rej ? '>' : F === c ? '=' : '<'} ${c}: ${rej ? 'reject H₀' : 'do not reject H₀'}</div></div></div>
      <${Cap} en=${`Starts at 0, long tail to the <b>right</b>, and only that tail is red: α is not divided. ${C.cr ? `The sheet gives ${C.cr}; the exact value is ${C.ex} ‡.` : C.hid ? `The sheet gives <b>${c}</b> without its α: it is the 0.05 value ‡.` : `Critical value: <b>${c}</b>.`}`} ar=${`بيبدأ من صفر وديله طويل ناحية <b>اليمين</b>، والأحمر هناك بس: الـ α ما بتتقسمش. ${C.cr ? `الشيت مدي ${C.cr}، والقيمة بالظبط ${C.ex} ‡.` : C.hid ? `الورقة مدية <b>${c}</b> من غير α، ودي قيمة 0.05 ‡.` : `القيمة الحرجة <b>${c}</b>.`}`} showAr=${ar} /></figure>`;
  }

  /* ── sections 7 and 10: from the data to SSB and SSW ── */
  function Sums({ ar, G, names, unit }) {
    const R = anova(G), rows = Math.max(...G.map(g => g.length)), eq = G.every(g => g.length === G[0].length), T2 = R.T.map((t, i) => `${t}²/${G[i].length}`), qs = G.map(g => sum(g.map(x => x * x)));
    const steps = [
      { en: `Add each column: the totals <b>${R.T.join(', ')}</b>. Under each write its size.`, ar: `اجمع كل عمود: المجاميع <b>${bd(R.T.join(', '))}</b>. وتحت كل واحد اكتب عدده.` },
      { en: `All values: n = ${G.map(g => g.length).join(' + ')} = <b>${R.n}</b>, and Σx = <b>${R.S}</b>.`, ar: `كل القيم: العدد ${bd(`${G.map(g => g.length).join(' + ')} = <b>${R.n}</b>`)}، والمجموع <b>${R.S}</b>.` },
      { en: `Square <b>each value</b>, then add: ${qs.join(' + ')} = <b>${R.Q}</b>.`, ar: `ربّع <b>كل رقم</b> وبعدين اجمع: ${bd(`${qs.join(' + ')} = <b>${R.Q}</b>`)}.` },
      { en: `The bracket: square each <b>total</b> and divide by ${eq ? 'its size' : '<b>its own</b> size'}: <b>${n4(R.br)}</b>. SSB and SSW both need it.`, ar: `القوس: ربّع كل <b>مجموع</b> واقسمه على ${eq ? 'عدده' : '<b>عدده هو</b>'}: <b>${n4(R.br)}</b>. وهنستخدمه مرتين.` },
      { en: `SSB = bracket − (Σx)²/n = ${n4(R.br)} − ${n4(R.cf)} = <b>${n4(R.SSB)}</b>.`, ar: `الـ SSB هي القوس ناقص مربع المجموع على العدد: ${bd(`${n4(R.br)} − ${n4(R.cf)} = <b>${n4(R.SSB)}</b>`)}.` },
      { en: `SSW = Σx² − bracket = ${R.Q} − ${n4(R.br)} = <b>${n4(R.SSW)}</b>.`, ar: `الـ SSW هي مجموع المربعات ناقص القوس: ${bd(`${R.Q} − ${n4(R.br)} = <b>${n4(R.SSW)}</b>`)}.` }];
    const [i, ctl] = useSteps(6, 3600), L = [['Σx', R.T.join(' + '), R.S, 1], ['Σx²', qs.join(' + '), R.Q, 2], ['[ ]', T2.join(' + '), n4(R.br), 3], ['SSB', '[ ] − (Σx)²/n', n4(R.SSB), 4], ['SSW', 'Σx² − [ ]', n4(R.SSW), 5]];
    return html`<figure className="fig"><div className="fig-stage"><div className="stv10-w" dir="ltr">
      <div className="stv10-tb stv10-sm" style=${{ gridTemplateColumns: `46px repeat(${G.length}, minmax(0,1fr))` }}><span className="stv10-hd"></span>${names.map(x => html`<span key=${x} className="stv10-hd">${x}</span>`)}
        ${Array.from({ length: rows }, (_, r) => html`<${React.Fragment} key=${r}><span className="stv10-hd">${unit} ${r + 1}</span>${G.map((g, c) => html`<span key=${c} className=${i === 2 && g[r] != null ? 'stv10-ln' : ''}>${g[r] == null ? '' : i === 2 ? `${g[r]}²=${g[r] * g[r]}` : g[r]}</span>`)}</${React.Fragment}>`)}
        <span className="stv10-hd">Tᵢ</span>${R.T.map((t, c) => html`<span key=${c} className=${i === 0 || i === 3 ? 'stv10-on' : 'stv10-ln'}>${t}</span>`)}<span className="stv10-hd">nᵢ</span>${G.map((g, c) => html`<span key=${c} className=${i === 1 || i === 3 ? 'stv10-on' : ''}>${g.length}</span>`)}</div>
      <div className="stv10-ls">${L.map(([a, b, c, s]) => html`<div key=${a} className=${pop(i >= s) + (i === s ? ' stv10-on' : '')}><b>${a}</b><span>${b}</span><b>${c}</b></div>`)}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }
  const Jugs = p => html`<${Sums} ...${p} G=${JUG} names=${['Machine 1', 'Machine 2', 'Machine 3']} unit="h" />`, Methods = p => html`<${Sums} ...${p} G=${MET} names=${['Method A', 'Method B', 'Method C']} unit="no." />`;

  /* ── section 8: the lecture's ANOVA table, cell by cell ── */
  const COLS = '56px 1.35fr .55fr 1.15fr .8fr', HEAD = ['Source', 'SS', 'df', 'MS', 'F'];
  function Fill({ ar }) {
    const R = anova(JUG), C = [['ssb', f4(R.SSB)], ['ssw', f4(R.SSW)], ['sst', f4(R.SST)], ['d1', R.d1], ['d2', R.d2], ['dt', R.n - 1], ['msb', f4(R.MSB)], ['msw', f4(R.MSW)], ['F', f2(R.F)]], V = Object.fromEntries(C);
    const steps = [
      { en: 'SSB from the last figure: how far the machine totals are from each other.', ar: 'الـ SSB من الرسمة اللي فاتت: الفرق <b>بين</b> الماكينات.' }, { en: 'SSW: the spread <b>inside</b> the machines.', ar: 'الـ SSW: التشتت <b>جوه</b> كل ماكينة.' },
      { en: `SST = SSB + SSW: the column adds. Check: ${R.Q} − ${f4(R.cf)} = <b>${V.sst}</b>.`, ar: `الـ SST جمع العمود. وللمراجعة: ${bd(`${R.Q} − ${f4(R.cf)} = <b>${V.sst}</b>`)}.` },
      { en: `k − 1 = ${R.k} − 1 = <b>${R.d1}</b>.`, ar: `درجات حرية البسط: ${bd(`${R.k} − 1 = <b>${R.d1}</b>`)}.` }, { en: `n − k = ${R.n} − ${R.k} = <b>${R.d2}</b>.`, ar: `درجات حرية المقام: ${bd(`${R.n} − ${R.k} = <b>${R.d2}</b>`)}.` }, { en: `n − 1 = <b>${R.n - 1}</b>, and ${R.d1} + ${R.d2} = ${R.n - 1}: this column adds too.`, ar: `الإجمالي <b>${R.n - 1}</b>، وهو جمع ${R.d1} و ${R.d2}: العمود ده كمان بيتجمع.` },
      { en: `MSB = ${V.ssb} / ${R.d1} = <b>${V.msb}</b>. Same row: SS over df.`, ar: `نفس الصف، SS على df: ${bd(`${V.ssb} / ${R.d1} = <b>${V.msb}</b>`)}.` }, { en: `MSW = ${V.ssw} / ${R.d2} = <b>${V.msw}</b>. MSB + MSW is <b>not</b> a total: leave that cell empty.`, ar: `الصف التاني: ${bd(`${V.ssw} / ${R.d2} = <b>${V.msw}</b>`)}. العمود ده <b>ما بيتجمعش</b>، سيب خانة Total فاضية.` },
      { en: `F = ${V.msb} / ${V.msw} = <b>${V.F}</b>. Less than 6.93: do not reject H₀.`, ar: `الـ F تساوي ${bd(`${V.msb} / ${V.msw} = <b>${V.F}</b>`)}، أقل من 6.93: <b>مش هنرفض</b> ${bd('H₀')}.` }];
    const [i, ctl] = useSteps(9, 2800), src = { sst: ['ssb', 'ssw'], dt: ['d1', 'd2'], msb: ['ssb', 'd1'], msw: ['ssw', 'd2'], F: ['msb', 'msw'] }[C[i][0]] || [];
    const cell = id => { if (!id) return html`<span className="stv10-xx"></span>`; const j = C.findIndex(c => c[0] === id); return html`<span className=${j === i ? 'stv10-on' : src.includes(id) ? 'stv10-ln' : ''}>${j <= i ? V[id] : '?'}</span>`; };
    return html`<figure className="fig"><div className="fig-stage"><div className="stv10-w" dir="ltr"><div className="stv10-tb" style=${{ gridTemplateColumns: COLS }}>${HEAD.map(x => html`<span key=${x} className="stv10-hd">${x}</span>`)}
      <span className="stv10-hd">Between</span>${cell('ssb')}${cell('d1')}${cell('msb')}${cell('F')}<span className="stv10-hd">Within</span>${cell('ssw')}${cell('d2')}${cell('msw')}${cell()}<span className="stv10-hd">Total</span>${cell('sst')}${cell('dt')}${cell()}${cell()}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 11: the partial tables of the papers. You tap a cell; it opens only when it can be found from what is already there ── */
  const PZ = [{ n: 'Revision', g: { d1: 3, ssw: 158.2, d2: 18, sst: 413.8182, dt: 21 }, cr: 3.16 }, { n: 'Sheet 2', g: { d1: 3, msw: .243, sst: 12.965, dt: 31 }, cr: 3.28 }, { n: '2024/25', g: { ssb: 266, msb: 133, sst: 926, dt: 35 }, cr: 3.16 }, { n: '2022/23', g: { ssb: 250, msb: 125, F: 3.35, d2: 12, dt: 14 }, cr: 3.88, no: 1 }];
  // each rule: target, the cells it needs, the calculation, how to write it
  const RU = [['sst', ['ssb', 'ssw'], (a, b) => a + b, '+'], ['ssb', ['sst', 'ssw'], (a, b) => a - b, '−'], ['ssw', ['sst', 'ssb'], (a, b) => a - b, '−'], ['dt', ['d1', 'd2'], (a, b) => a + b, '+'], ['d1', ['dt', 'd2'], (a, b) => a - b, '−'], ['d2', ['dt', 'd1'], (a, b) => a - b, '−'],
    ['d1', ['ssb', 'msb'], (a, b) => a / b, '/'], ['msb', ['ssb', 'd1'], (a, b) => a / b, '/'], ['ssb', ['msb', 'd1'], (a, b) => a * b, '×'], ['d2', ['ssw', 'msw'], (a, b) => a / b, '/'], ['msw', ['ssw', 'd2'], (a, b) => a / b, '/'], ['ssw', ['msw', 'd2'], (a, b) => a * b, '×'],
    ['F', ['msb', 'msw'], (a, b) => a / b, '/'], ['msw', ['msb', 'F'], (a, b) => a / b, '/'], ['msb', ['F', 'msw'], (a, b) => a * b, '×']];
  const NM = { ssb: 'SSB', ssw: 'SSW', sst: 'SST', d1: 'df between', d2: 'df within', dt: 'df total', msb: 'MSB', msw: 'MSW', F: 'F' }, ALL = Object.keys(NM);
  const show = (id, v) => id === 'F' ? f2(v) : n4(v), rule = (id, K) => RU.find(r => r[0] === id && r[1].every(x => x in K));
  function Puzzle({ ar }) {
    const [k, setK] = useState(0), [K, setV] = useState(PZ[0].g), [msg, setMsg] = useState(null), P = PZ[k], left = ALL.filter(x => !(x in K)), open = j => { setK(j); setV(PZ[j].g); setMsg(null); };
    const tap = id => { const r = rule(id, K); if (!r) { const need = RU.filter(x => x[0] === id).map(x => x[1].map(y => NM[y]).join(' and ')); setMsg({ no: 1, en: `Not yet. ${NM[id]} needs ${need.join(', or ')}.`, ar: `لسه بدري. الخانة دي محتاجة ${need.map(bd).join('، أو ')}.` }); return false; }
      const v = r[2](K[r[1][0]], K[r[1][1]]), nv = id[0] === 'd' ? Math.round(v) : v, s = `${NM[id]} = ${show(r[1][0], K[r[1][0]])} ${r[3]} ${show(r[1][1], K[r[1][1]])} = <b>${show(id, nv)}</b>`; setV(Object.assign({}, K, { [id]: nv })); setMsg({ id, from: r[1], en: s, ar: `الحساب: ${bd(s)}` }); return true; };
    const hint = () => { const id = left.find(x => rule(x, K)); if (id) tap(id); };
    const cell = id => { if (!id) return html`<span className="stv10-xx"></span>`; const on = msg && msg.id === id; return id in K ? html`<span style=${{ minHeight: 34, display: 'grid', alignContent: 'center' }} className=${on ? 'stv10-on' : msg && msg.from && msg.from.includes(id) ? 'stv10-ln' : ''}>${show(id, K[id])}</span>` : html`<button className="stv10-as" aria-label=${'Find ' + NM[id]} onClick=${() => tap(id)}>?</button>`; };
    const done = !left.length, rej = done && K.F > P.cr;
    return html`<figure className="fig"><div className="fig-stage"><div className="stv10-w" dir="ltr">
      <${Chips} label="Paper" items=${PZ.map(x => x.n)} v=${k} set=${open} />
      <div className="stv10-tb" style=${{ gridTemplateColumns: COLS }}>${HEAD.map(x => html`<span key=${x} className="stv10-hd">${x}</span>`)}<span className="stv10-hd">Between</span>${cell('ssb')}${cell('d1')}${cell('msb')}${cell('F')}<span className="stv10-hd">Within</span>${cell('ssw')}${cell('d2')}${cell('msw')}${cell()}<span className="stv10-hd">Total</span>${cell('sst')}${cell('dt')}${cell()}${cell()}</div>
      <div className="stv10-c3"><div>Treatments k<b>${'d1' in K ? `${K.d1} + 1 = ${K.d1 + 1}` : '?'}</b></div><div>Sample size n<b>${'dt' in K ? `${K.dt} + 1 = ${K.dt + 1}` : '?'}</b></div><div className=${done ? rej ? 'stv10-no' : 'stv10-ok' : ''}>Critical ${P.cr}<b>${done ? rej ? 'Reject H₀' : 'Not rejected' : '?'}</b></div></div>
      <div style=${{ display: 'flex', gap: 7, justifyContent: 'center', marginTop: 8 }}><button className="stv10-go" style=${{ padding: '4px 12px' }} disabled=${done} onClick=${hint}>Fill one for me</button><button className="stv10-go" style=${{ padding: '4px 12px' }} onClick=${() => open(k)}>Start again</button></div></div></div>
      <${Cap} en=${(msg ? msg.en : 'Tap a <b>?</b> that you can already calculate.') + (done ? ` Finished: F = ${f2(K.F)} ${rej ? '&gt;' : '&lt;'} ${P.cr}.` : '')} ar=${(msg ? msg.ar : 'دوس على أي <b>؟</b> تقدر تحسبها من اللي قدامك.') + (done ? ` خلصت: ${bd(`F = ${f2(K.F)} ${rej ? '&gt;' : '&lt;'} ${P.cr}`)}.` : '')} showAr=${ar} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'st-between-within': Between, 'st-f-curve': FCurve, 'st-jugs': Jugs, 'st-anova-fill': Fill, 'st-methods': Methods, 'st-anova-puzzle': Puzzle });
})();
