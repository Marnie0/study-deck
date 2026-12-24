// Head First chapter for Statistics Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Probability: experiment, sample space and events, the two properties, the classical rule and the three approaches, mutually exclusive events, and / or / not, cards, two dice, coins,
// contingency tables, finding an unknown, choosing several people. Every fact comes from the lecture's notes; analogies, dialogues and drills marked "ours" are ours. The arithmetic is worked out by cal().
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat2')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat2';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-stat2-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-stat2-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-stat2-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-stat2-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-stat2-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-stat2-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat2-ex > p, .hf-ar .hf-stat2-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat2-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-stat2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-stat2-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-stat2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-stat2-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:st; }
.hfb .hf-stat2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:st; }
.hfb .hf-stat2-ol li::before{ content:counter(st); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-stat2-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-stat2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-stat2-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-stat2-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-stat2-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-stat2-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-stat2-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-stat2-rp .tf .os{ margin:0; }
.hfb .hf-stat2-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-stat2-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-stat2-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-stat2-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-stat2-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-stat2-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-stat2-svg{ display:block; width:100%; height:auto; } .hfb .hf-stat2-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-stat2-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-stat2-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-stat2-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-stat2-svg .k{ fill:none; stroke:var(--ok); stroke-width:2.4; } .hfb .hf-stat2-svg .d{ stroke-dasharray:5 4; } .hfb .hf-stat2-svg text.r{ fill:var(--hf-red); } .hfb .hf-stat2-svg text.b{ fill:var(--hf-k); }
.hfb .hf-stat2-cx{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hfb .hf-stat2-cx small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-stat2-cx pre{ margin:4px 0 2px; padding:5px 8px; font:600 12.4px/1.42 var(--mono); background:var(--hf-grey); border-radius:6px; white-space:pre; overflow:hidden; }
.hfb .hf-stat2-ds{ display:grid; grid-template-columns:repeat(11, minmax(0,1fr)); gap:3px; align-items:end; direction:ltr; } .hfb .hf-stat2-ds span{ display:block; text-align:center; font:700 13px/1.2 var(--body); color:var(--ink); } .hfb .hf-stat2-ds i{ display:block; background:color-mix(in srgb, var(--hf-k) 32%, var(--paper)); border:1.5px solid var(--hf-k); border-radius:3px 3px 0 0; }
.hfb .hf-stat2-gt > span{ justify-content:center; padding:4px 3px; font-size:13.5px; } .hfb .hf-stat2-gt > span.y{ background:color-mix(in srgb, var(--hf-k) 26%, var(--paper)); font-weight:800; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-stat2-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-stat2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-stat2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model ([AB])/g, ' $1').replace(/(Midterm \S+) A, \1 B/, '$1 A, B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  // a question over a table: [the shared text with the table, the question itself]
  const cutQ = q => { const m = /^([\s\S]*<\/pre>)(?:<br\s*\/?>)?([\s\S]+)$/.exec(q) || /^([\s\S]{60,}?)<br\s*\/?>([\s\S]+)$/.exec(q); return m ? [m[1], m[2]] : ['', q]; };
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    const cs = qs.map(([q]) => cutQ(q.q)), one = cs[0] && cs[0][0] && cs.every(c => c[0] === cs[0][0]);
    const srcs = one ? shortSrc([...new Set(qs.flatMap(([q]) => q.src ? q.src.split(', ') : []))].sort().join(', ')) : '', same = !!srcs;   // one table: its papers are named once
    let body = one ? cs.map(c => c[1]) : qs.map(([q]) => q.q), lead = '';
    if (one && body.length > 1 && !body.some(x => /</.test(x))) { let n = 0; while (n < body[0].length && body.every(x => x[n] === body[0][n])) n++; n = body[0].lastIndexOf(' ', n) + 1; if (n > 24) { lead = body[0].slice(0, n); body = body.map(x => '... ' + x.slice(n)); } }
    return html`<div className="hf-stat2-rp hf-in">${one && html`<div className="hf-stat2-cx" dir="ltr">${same && html`<small>${srcs}</small>`}${T(cs[0][0] + (lead ? '<b>' + lead + '...</b>' : ''))}</div>`}${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + body[i])} <small>${!q.src || same ? '' : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // exact arithmetic: cal(left side, '4/52 + 13/52 - 1/52') draws the sum and works out the result itself, as counted, in lowest terms and as a decimal
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a) || 1, low = ([a, b]) => { const g = gcd(a, b); return [a / g, b / g]; };
  const num = s => { const [n, d] = s.split('/'), f = x => { const k = (x.split('.')[1] || '').length; return [Math.round(+x * 10 ** k), 10 ** k]; }, a = f(n); if (d == null) return a[1] === 1 ? a : low(a); const b = f(d); return a[1] === 1 && b[1] === 1 ? [a[0], b[0]] : low([a[0] * b[1], a[1] * b[0]]); };
  const work = s => { const t = s.match(/[\d./]+|[+\-×÷()]/g); let i = 0;
    const atom = () => { if (t[i] === '(') { i++; const v = sum(); i++; return v; } return num(t[i++]); };
    const prod = () => { let v = atom(); while (t[i] === '×' || t[i] === '÷') { const o = t[i++], w = atom(); v = o === '×' ? [v[0] * w[0], v[1] * w[1]] : [v[0] * w[1], v[1] * w[0]]; } return v; };
    const sum = () => { let v = prod(); while (t[i] === '+' || t[i] === '-') { const g = t[i++] === '+' ? 1 : -1, w = prod(); v = v[1] === w[1] ? [v[0] + g * w[0], v[1]] : low([v[0] * w[1] + g * w[0] * v[1], v[1] * w[1]]); } return v; };
    return sum(); };
  const mm = x => `<math><mstyle displaystyle="true">${x}</mstyle></math>`, fm = ([a, b]) => b === 1 ? `<mn>${a}</mn>` : `<mfrac><mn>${a}</mn><mn>${b}</mn></mfrac>`;
  const draw = s => s.match(/[\d./]+|[+\-×÷()]/g).map(k => /^\d/.test(k) ? (k.includes('/') ? `<mfrac><mn>${k.split('/')[0]}</mn><mn>${k.split('/')[1]}</mn></mfrac>` : `<mn>${k}</mn>`) : `<mo>${k === '-' ? '−' : k}</mo>`).join('');
  const dec = (v, n) => { const x = v[0] / v[1], ok = Math.abs(+x.toFixed(n) - x) < 1e-12; return `<mo>${ok ? '=' : '≈'}</mo><mn>${+x.toFixed(n)}</mn>`; };
  // show: c = as counted, r = lowest terms, d = decimal (n digits)
  const cal = (left, s, show = 'cd', n = 4) => { const v = work(s), l = low(v), one = !/[+\-×÷]/.test(s), fr = /\//.test(s) || /÷/.test(s), out = [];
    if (fr && show.includes('c') && !one) out.push(mm('<mo>=</mo>' + fm(v))); if (fr && show.includes('r') && l[1] !== v[1]) out.push(mm('<mo>=</mo>' + fm(l))); if ((show.includes('d') || !fr) && l[1] !== 1) out.push(mm(dec(v, n))); else if (l[1] === 1 && !out.length) out.push(mm('<mo>=</mo>' + fm(l)));
    return `<span class="mw mw-d">${left ? (/ $/.test(left) ? left + mm(draw(s)) : left + ' ' + mm('<mo>=</mo>' + draw(s))) : mm(draw(s))} ${out.join(' ')}</span>`; };

  // a contingency table: the totals are added here, hi = cells to colour as 'row,column' (0 = first data row / column)
  const totals = rows => { const r = rows.map(x => x.concat(x.reduce((a, c) => a + c, 0))); return r.concat([r[0].map((_, j) => r.reduce((a, x) => a + x[j], 0))]); };
  const Tab = ({ head, names, rows, hi = [], cols }) => html`<div className="hf-stat2-tb hf-stat2-gt hf-in" dir="ltr" style=${{ gridTemplateColumns: cols || `auto repeat(${rows[0].length + 1}, minmax(0,1fr))` }}>${head.concat('Total').map((c, j) => html`<span key=${'h' + j} className="h">${c}</span>`)}${totals(rows).map((r, i) => [html`<span key=${'n' + i} className="k">${names.concat('Total')[i]}</span>`].concat(r.map((c, j) => html`<span key=${i + '-' + j} className=${hi.includes(i + ',' + j) ? 'y' : ''}>${c}</span>`)))}</div>`;

  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat2-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  H.chapters.stat[2] = {
    title: 'Probability: Events and Rules', kicker: 'Chapter 2', run: 'and, or, not',
    ar: { title: 'الاحتمالات: الأحداث والقواعد', kicker: 'الفصل 2', run: 'و، أو، مش' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[2]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      const D3 = (n, d, k = 3) => { const x = n / d; return n + '/' + d + (Math.abs(+x.toFixed(k) - x) < 1e-12 ? ' = ' : ' ≈ ') + +x.toFixed(k); };
      const SUMS = Array.from({ length: 11 }, (_, i) => { const s = i + 2; let n = 0; for (let a = 1; a < 7; a++) for (let c = 1; c < 7; c++) if (a + c === s) n++; return [s, n]; });
      const MOT = [[23, 13, 12, 14], [25, 15, 18, 12], [5, 11, 10, 2]], CLI = [[30, 25, 15, 2, 0], [29, 34, 12, 0, 5], [50, 35, 29, 5, 10], [21, 14, 10, 3, 2]];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend offers a bet: "Roll two dice. If the sum is <b>7</b> you win, if it is <b>12</b> I win." Do you take it?', 'واحد صاحبك عرض عليك رهان: "ارمي زهرين. لو المجموع <b>7</b> تكسب إنت، ولو <b>12</b> أكسب أنا". توافق؟')}</${Box}>
          <${P} small=${true}>${X('Take it! Six pairs give 7, only one gives 12. You just did probability: you <b>counted</b>. Most of this chapter is careful counting. (Our example.)', 'وافق فورًا! ستة أزواج بيدوك 7، وزوج واحد بس بيدي 12. إنت كده حسبت احتمال: <b>عديت</b>. ومعظم الفصل ده عد بتركيز. (مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the slides or a solved sheet, corrected, or a small addition of ours.', 'غلطة في السلايدز أو في حل مطبوع واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need nothing but fractions.', 'مش محتاج غير الكسور.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>الأحداث والقواعد` : html`Chapter two<br/>Events and rules`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('What are the chances?', 'الفرصة قد إيه؟')}</${H1}></div>
          <${Talk} who="dev">${X('Nobody knows what the die will show. So how can there be <b>mathematics</b> about it?', 'محدش عارف الزهر هيطلع إيه. يبقى إزاي فيه <b>رياضة</b> على حاجة زي دي؟')}</${Talk}>
          <${Talk} who="dice" flip=${true}>${X('You do not know <b>which</b> face. But you know <b>all six</b> of them. Start from the list.', 'إنت مش عارف <b>أنهي</b> وش. بس عارف <b>الستة كلهم</b>. ابدأ من القايمة.')}</${Talk}>
          <${P}>${X('Three words will run the whole chapter: <b>and</b>, <b>or</b>, <b>not</b>.', 'تلات كلمات ماشيين معانا الفصل كله: <b>and</b> و <b>or</b> و <b>not</b>.')}</${P}>
          <${Hand} arrow="right">${t('Dice, cards and tables come in every exam!', 'الزهر والكوتشينة والجداول في كل امتحان!')}</${Hand}>`, t('Experiment and sample space', 'التجربة والـ sample space')),

        page(html`
          <${H1}>${t('List everything', 'الأول، قايمة بكل حاجة')}</${H1}>
          <${Def}>${X('<b>Experiment:</b> any process of observation that has an <b>uncertain outcome</b>.<br/><b>Outcome:</b> any particular result of an experiment.<br/><b>Sample space S:</b> the collection of the <b>all</b> outcomes for an experiment. Its elements are <b>sample points</b>.', 'الـ <b>experiment</b>: أي عملية ملاحظة نتيجتها <b>مش مضمونة</b>.<br/>الـ <b>outcome</b>: نتيجة واحدة محددة من التجربة.<br/>الـ <b>sample space S</b>: مجموعة <b>كل</b> النتايج الممكنة. وعناصرها اسمها <b>sample points</b>.')}</${Def}>
          ${ex(t('From the lecture', 'من المحاضرة'), [t('Inspect a tennis ball: S = {good, defective}.', 'بتفحص كورة تنس: ' + b('S = {good, defective}')), t('Pick two employees, man or woman:', 'بتختار موظفين اتنين، راجل ولا ست:') + texd`S=\{(M,M),(M,W),(W,M),(W,W)\}`], true)}
          <${P} small=${true}>${X('The book adds: an experiment leads to <b>one and only one</b> of several possible outcomes. It also writes S as ' + tex`\Omega` + '. Revision 2: any process that yields a measurement or observation.', 'الكتاب بيزود: التجربة بتطلع <b>نتيجة واحدة بس</b> من كذا نتيجة ممكنة، وساعات بيكتب S بالرمز ' + tex`\Omega` + '. و Revision 2: أي عملية بتدي قياس أو ملاحظة.')}</${P}>
          <${Hand}>${t('(M,W) and (W,M) are two different outcomes.', 'راجل وبعده ست، غير ست وبعدها راجل.')}</${Hand}>`),

        page(html`
          <${H2}>${t('How many outcomes?', 'كام نتيجة؟')}</${H2}>
          <${P} small=${true}>${X('N results in one trial, repeated m times:' + texd`\text{number of outcomes}=N^m`, 'لو المحاولة الواحدة ليها N نتيجة، وكررتها m مرة:' + texd`\text{number of outcomes}=N^m`)}</${P}>
          <${TB} head=${true} cols="1.1fr 1.75fr .5fr" rows=${[[t('Experiment', 'التجربة'), 'S', 'n(S)'], [t('one coin', 'عملة مرة'), '{H, T}', String(2)], [t('two tosses', 'عملة مرتين'), '{HH, HT, TH, TT}', String(2 ** 2)], [t('three tosses', 'عملة 3 مرات'), '{HHH, ..., TTT}', String(2 ** 3)], [t('one die', 'زهر واحد'), '{1, 2, 3, 4, 5, 6}', '6'], [t('two dice', 'زهرين'), '{(1,1), ..., (6,6)}', String(6 ** 2)]].map((r, i) => i ? [r[0], b(r[1]), r[2]] : r)} />
          <${P} small=${true}>${X('Afraid of missing one? Draw a <b>tree</b>: from every branch, one branch for H and one for T. Three tosses:', 'خايف تنسى نتيجة؟ ارسم <b>tree</b>: من كل فرع طلّع فرع H وفرع T. في 3 رميات:')}</${P}>
          <${Svg} h=${118} label="Tree diagram of three coin tosses with 8 ends">${[0, 1].map(i => { const y1 = 31 + i * 56; return html`<g key=${i}><path className="g" d=${`M10 59L62 ${y1}`} /><text x="68" y=${y1 + 5}>${'HT'[i]}</text>${[0, 1].map(j => { const y2 = y1 - 14 + j * 28; return html`<g key=${j}><path className="g" d=${`M84 ${y1}L136 ${y2}`} /><text x="142" y=${y2 + 5}>${'HT'[j]}</text>${[0, 1].map(k => { const y3 = y2 - 7 + k * 14; return html`<g key=${k}><path className="g" d=${`M158 ${y2}L210 ${y3}`} /><text x="218" y=${y3 + 5} style=${{ fontSize: '13px' }}>${'HT'[i] + 'HT'[j] + 'HT'[k]}</text></g>`; })}</g>`; })}</g>`; })}</${Svg}>`),

        page(html`<${Fig} name="st-slots" head=${t('One slot for every trial', 'خانة لكل محاولة')} />`),

        page(html`
          <${H1}>${t('Events: pieces of S', 'الأحداث: حتت من S')}</${H1}>
          <${Def}>${X('<b>Event:</b> a collection of <b>one or more</b> of the outcomes for an experiment. A capital letter: E. ' + tex`P(E)` + ' is the probability that E will occur.', 'الـ <b>event</b>: مجموعة من نتيجة <b>أو أكتر</b> من نتايج التجربة. بنسميه بحرف كبير E، و ' + tex`P(E)` + ' هو احتمال إنه يحصل.')}</${Def}>
          <${TB} head=${true} cols="1fr 1.7fr" rows=${[[t('Kind', 'النوع'), t('What it holds (one die)', 'فيه إيه (زهر واحد)')], [t('simple ' + tex`E_i`, 'الـ simple ' + tex`E_i`), t('<b>one and only one</b> outcome: {1}', 'نتيجة <b>واحدة بس</b>: ' + b('{1}'))], [t('compound', 'الـ compound'), t('<b>more than one</b>: {2, 4, 6}', '<b>أكتر من واحدة</b>: ' + b('{2, 4, 6}'))], [t('impossible', 'الـ impossible'), t('no element: the number 7', 'ولا عنصر: رقم 7')], [t('certain (sure)', 'الـ certain أو sure'), t('all of S: a number less than 7', 'كل S: رقم أقل من 7')]]} />
          <${P} small=${true}>${X('The book adds <b>mutually exclusive</b> events (soon) and <b>independent</b> events: one does not affect the other (Lecture 3).', 'الكتاب كمان بيعد معاهم <b>mutually exclusive</b> (جاي كمان شوية) و <b>independent</b>: حدوث واحد مابيأثرش على التاني (المحاضرة 3).')}</${P}>
          ${ex(t('Did A happen? (book)', 'الحدث A حصل؟ (الكتاب)'), [t('Pick a person in this class. S: everybody in it. A: all males. A <b>occurs</b> if the person we pick is male, a member of A.', 'التجربة: بتختار حد من الفصل. و S كل اللي في الفصل. و A كل الولاد. الحدث A <b>حصل</b> لو اللي اخترته ولد.')])}`, t('Events', 'الأحداث')),

        page(html`
          <${Box} kind="pencil" title=${t('What kind of event? (ours)', 'نوع الحدث إيه؟ (من عندنا)')}>
          <${Sort} id="s-kind" bins=${[['1', 'simple'], ['2+', 'compound'], ['0', 'impossible'], ['S', 'certain']]} items=${[[t('a die shows 4', 'الزهر طلع 4'), 0], [t('a die shows more than 4', 'الزهر طلع أكتر من 4'), 1], [t('a die shows 9', 'الزهر طلع 9'), 2], [t('a die shows 1 to 6', 'الزهر طلع من 1 لـ 6'), 3], [t('two coins: both heads', 'عملتين: الاتنين head'), 0], [t('two coins: exactly one head', 'عملتين: head واحدة بالظبط'), 1], [t('two dice: the sum is 1', 'زهرين: المجموع 1'), 2]]} /></${Box}>`),

        page(html`${exam(rq('r-def', 2, /^Anoperationwhichresultsinsomewell/, /^Thesetofoneormorethanoneoutcome/))}
          <${Box} kind="watch">${S('"<b>One or more</b>" defines an <b>event</b>. "<b>More than one</b>" defines a <b>compound</b> event. The midterm 2021/2022 key marked "one or more" <b>True</b> for compound too; the lecture is stricter.', 'جملة <b>"one or more"</b> تعريف الـ <b>event</b>. وجملة <b>"more than one"</b> تعريف الـ <b>compound</b>. نموذج إجابة ميدترم ' + b('2021/2022') + ' اعتبر "one or more" <b>True</b> للـ compound كمان، بس المحاضرة أدق.')}</${Box}>`),

        page(html`
          <${H1}>${t('A number from 0 to 1', 'رقم من صفر لواحد')}</${H1}>
          <${Def}>${X('<b>The probability of an event</b> is a number that measures the <b>chance, or likelihood</b>, that the event will occur when the experiment is carried out.', 'الـ <b>probability</b>: رقم بيقيس <b>فرصة</b> إن الحدث يحصل لما نعمل التجربة.')}</${Def}>
          <${Svg} h=${64} label="A line from 0, impossible, to 1, certain"><path className="c" d="M20 24H300" /><${Pt} x=${20} y=${24} red=${true} /><${Pt} x=${300} y=${24} red=${true} /><${Pt} x=${160} y=${24} /><text x="20" y="46" textAnchor="middle">0</text><text x="160" y="46" textAnchor="middle">0.5</text><text x="300" y="46" textAnchor="middle">1</text><text x="8" y="62">never occurs</text><text x="312" y="62" textAnchor="end">certain to occur</text></${Svg}>
          ${ex(t('Property 1', 'الخاصية الأولى'), [texd`0\le P(E)\le 1`, t('Impossible event M: ' + tex`P(M)=0` + '. Sure event C: ' + tex`P(C)=1` + '.', 'الحدث المستحيل M: ' + tex`P(M)=0` + '. والمؤكد C: ' + tex`P(C)=1` + '.')], true)}
          <${P} small=${true}>${X('Close to 1: a high likelihood. Close to 0: a small one. (One slide writes "the event A" in this sentence; it means E ‡.)', 'قريب من 1 يبقى فرصته عالية، وقريب من 0 يبقى فرصته قليلة. (سلايد كاتبة الحدث A في الجملة دي، والمقصود E ‡.)')}</${P}>
          <${Box} kind="watch">${S('An answer such as −1.5 or 1.2 means only one thing: <b>you made a mistake</b>.', 'لو طلعلك ' + b('−1.5') + ' أو ' + b('1.2') + ' يبقى معناها حاجة واحدة: <b>فيه غلطة في الحل</b>.')}</${Box}>`, t('Probability and its properties', 'الاحتمال وخواصه')),

        page(html`
          <${H2}>${t('Everything together makes 1', 'الكل مع بعض بيساوي واحد')}</${H2}>
          ${ex(t('Property 2', 'الخاصية التانية'), [t('The sum of the probabilities of <b>all simple events</b> is always 1:', 'مجموع احتمالات <b>كل الـ simple events</b> دايمًا واحد:') + texd`\sum P(E_i)=P(E_1)+P(E_2)+\cdots=1`], true)}
          <${P} small=${true}>${X('One toss: ' + tex`P(H)+P(T)=1` + '. Two tosses:' + texd`P(HH)+P(HT)+P(TH)+P(TT)=1`, 'في رمية واحدة: ' + tex`P(H)+P(T)=1` + '. وفي رميتين:' + texd`P(HH)+P(HT)+P(TH)+P(TT)=1`)}</${P}>
          ${ex(t('A biased coin (Revision ONLINE 2023)', 'عملة مش متوازنة (Revision ONLINE 2023)'), [t('If ' + tex`P(H)=\frac23` + ', the tail gets what is left:', 'لو ' + tex`P(H)=\frac23` + ' يبقى الـ tail ليه الباقي:'), cal(tex`P(T)`, '1 - 2/3', 'c')])}
          <${Talk} who="dice">${X('The two sides are not equally likely any more. The sum is <b>still</b> 1.', 'الوشين مابقوش متساويين. بس المجموع <b>لسه</b> واحد.')}</${Talk}>`),

        page(html`${exam(rq('r-prop', [2, 1], /^Whichofthefollowingprobabilitycannotexist/, /^Whichofthefollowingstatementisnottrueaboutprobability/))}`),
        page(html`${exam(rq('r-prop2', 2, /^Probabilityofaneventisanumber/, /^Theprobabilityofaneventisalwayslessthanzero/, /^Ifyoutossacoinonce,thecoinisbias/))}`),
        page(html`
          <${H1}>${t('Count, then divide', 'عِد وبعدين اقسم')}</${H1}>
          <${Def}>${X('<b>Classical rule</b>, when all outcomes are <b>equally likely</b>:' + texd`P(E)=\frac{n(E)}{n(S)}` + 'favorable outcomes over the total number of outcomes.', 'لما كل النتايج <b>فرصتها متساوية</b>:' + texd`P(E)=\frac{n(E)}{n(S)}` + 'يعني النتايج اللي تنفعك على النتايج كلها.')}</${Def}>
          ${ex(t('Examples 2 and 3', 'المثالين 2 و 3'), [t('One toss: ' + tex`P(head)=\frac12` + ' and ' + tex`P(tail)=\frac12` + '.', 'رمية عملة: ' + tex`P(head)=\frac12` + ' و ' + tex`P(tail)=\frac12` + '.'), t('An even number with a die, A = {2, 4, 6}:', 'عدد زوجي في الزهر، ' + b('A = {2, 4, 6}') + ':'), cal(tex`P(A)`, '3/6', 'r'), t('The odd numbers {1, 3, 5} (book) give the same.', 'والفردي ' + b('{1, 3, 5}') + ' (الكتاب) نفس الناتج.')], true)}
          ${ex(t('Count carefully (Revision 1)', 'عِد بتركيز (Revision 1)'), [t('x is one of −2, −1, 0, 1, 2. When is ' + tex`x^2>0` + '? Always, except at 0:', 'الرقم x واحد من ' + b('−2, −1, 0, 1, 2') + '. إمتى ' + tex`x^2>0` + '؟ دايمًا ما عدا عند 0:') + texd`P=\frac45`])}`, t('The classical rule', 'القاعدة الـ classical')),

        page(html`
          <${H2}>${t('number = probability × total', 'العدد = الاحتمال × الإجمالي')}</${H2}>
                    ${ex(t('Bad eggs and lottery tickets', 'البيض الفاسد وتذاكر اليانصيب'), [t('680 eggs, P(bad) = 0.05:', 'عندك 680 بيضة، واحتمال الفاسد 0.05:') + cal('', '0.05 × 680'), t('6000 tickets sold, she wins with probability 8/100. How many did she buy? (Not 750.)', 'اتباع 6000 تذكرة، واحتمال تكسب ' + b('8/100') + '. اشترت كام؟ (مش 750.)') + cal('', '0.08 × 6000')], true)}
          ${ex(t('Pens (Sheet 2): 144 pens, 20 defective', 'الأقلام (Sheet 2): من 144 فيه 20 معيب'), [cal(tex`P(good)`, '(144 - 20) ÷ 144', 'cr')])}
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('Book exercises 1 and 2', 'تمارين الكتاب 1 و 2'), 'P'], [t('GPS: 28 cars of 44', 'معاها GPS: 28 من 44'), b(D3(28, 44))], [t('no GPS', 'من غير GPS'), b(D3(16, 44))], [t('junior: 9 of 35 students', 'طالب junior: من 35 فيه 9'), b(D3(9, 35))], [t('freshman: 5 of 35', 'طالب freshman: من 35 فيه 5'), b(D3(5, 35))]]} />`),

        page(html`${exam(rq('r-cls', [4, 4, 3], /^Whatwillbetheprobabilityofgettingoddnumbers/, /^Supposeanumberxischosen/, /^Astockofpensconsists/))}`),

        page(html`${exam(rq('r-mix', 2, /^Thecollectionofthealloutcomes/, /^Aneventthatincludesoneofthefinal/, /^Theprobabilityofselectingabadegg/))}`),

        page(html`
          <${H1}>${t('Three approaches', 'تلات طرق للاحتمال')}</${H1}>
          <${TB} head=${true} cols="1fr 1fr 1.3fr" rows=${[[t('Approach', 'الطريقة'), t('Kind', 'النوع'), t('Based on', 'مبنية على')], ['Classical', 'Objective', t('equally likely outcomes', 'نتايج متساوية الفرصة')], ['Empirical', 'Objective', t('relative frequencies', 'نسب حصلت فعلًا')], ['Subjective', 'Subjective', t('available information', 'المعلومات المتاحة')]]} />
          <${UL} items=${A ? ['الـ <b>classical</b>: من الـ sample space، وبتفترض نتايج متساوية.', 'الـ <b>empirical</b> (أو relative frequency): <b>نسبة المرات</b> اللي حصل فيها قبل كده. يعني خبرة فعلية.', 'الـ <b>subjective</b>: تقدير شخصي من رأيك وخبرتك ومعلوماتك واعتقادك. لما النتايج <b>مش</b> متساوية والتجربة ماينفعش تتكرر.'] : ['<b>Classical</b>: uses the sample space and assumes equally likely outcomes.', '<b>Empirical</b> (relative frequency): the <b>fraction of the time</b> it happened in the past.', '<b>Subjective</b>: judgment, experience, information, belief. When outcomes are <b>not</b> equally likely and we cannot repeat.']} />
          ${ex(t('Book example: space missions', 'مثال الكتاب: رحلات الفضاء'), [t('3 of 113 ended in disaster, 110 were successful:', 'من 113 رحلة، 3 خلصوا بكارثة، يبقى 110 نجحوا:'), cal(tex`P(success)`, '110/113', 'd', 3)], true)}`, t('Three approaches', 'تلات طرق')),

        page(html`
          <${P} small=${true}>${X('<b>Law of large numbers:</b> repeat an experiment again and again, and the relative frequency approaches the theoretical probability. More observations, a better estimate.', 'الـ <b>law of large numbers</b>: كل ما تكرر التجربة، الـ relative frequency بتقرب من الاحتمال النظري. مشاهدات أكتر يعني تقدير أدق.')}</${P}>
          <${Fig} name="st-longrun" head=${t('Watch it settle', 'اتفرج عليها وهي بتثبت')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Classical and Empirical. (Our own dialogue.)', 'الليلة: classical و empirical. (حوار من عندنا.)')} />
          <${Chat} names=${['Classical', 'Empirical']} lines=${A ? [[0, 'أنا <b>مابرميش</b> الزهر أصلًا. ستة وشوش، يبقى سدس.'], [1, 'وأنا ارميه ألف مرة وأقولك طلع كام.'], [0, 'وليه التعب؟'], [1, 'عشان ممكن يكون زهر مغشوش. إنت بس <b>مفترض</b> إنهم متساويين.'], [0, 'طب احسبلي سحب كارت من 52.'], [1, 'دي بتاعتك. بس نجاح رحلة فضا؟ مافيهاش وشوش متساوية.'], [0, 'عندك حق. دي ' + b('110/113') + ' بتاعتك.']] : [[0, 'I <b>never roll</b> the die. Six faces, so one sixth.'], [1, 'I roll it a thousand times and tell you what came.'], [0, 'Why all that work?'], [1, 'The die may be loaded. You only <b>assume</b> equal faces.'], [0, 'Then do a card from 52.'], [1, 'That one is yours. But a space mission? No equal faces there.'], [0, 'True. 110/113 is yours.']]} />
          <${Box} kind="brain">${S('"I think we have a 70% chance to win the match." Which approach? <b>Subjective</b>: a personal judgment, and the match cannot be repeated. (Ours.)', 'واحد قال "فرصتنا نكسب الماتش 70%". أنهي طريقة؟ <b>subjective</b>: رأي شخصي، والماتش مش هيتعاد. (من عندنا.)')}</${Box}>`),

        page(html`
          <${H1}>${t('Never together', 'عمرهم ما يحصلوا سوا')}</${H1}>
          <${Def}>${X('A and B are <b>mutually exclusive</b> if they have <b>no sample space outcomes in common</b>. They cannot occur together:' + texd`A\cap B=\varnothing,\qquad P(A\cap B)=0`, 'الحدثين <b>mutually exclusive</b> لو <b>مافيش بينهم ولا نتيجة مشتركة</b>. مستحيل يحصلوا مع بعض:' + texd`A\cap B=\varnothing,\qquad P(A\cap B)=0`)}</${Def}>
          <${Svg} h=${104} label="Left: two separate circles, mutually exclusive. Right: two circles that overlap."><rect x="2" y="2" width="150" height="80" rx="6" className="g" /><rect x="168" y="2" width="150" height="80" rx="6" className="g" /><circle className="c" cx="44" cy="42" r="28" /><circle className="k" cx="110" cy="42" r="28" /><circle className="c" cx="226" cy="42" r="30" /><circle className="k" cx="262" cy="42" r="30" /><text x="44" y="47" textAnchor="middle">A</text><text x="110" y="47" textAnchor="middle">B</text><text x="210" y="47" textAnchor="middle">A</text><text x="278" y="47" textAnchor="middle">B</text><text x="76" y="100" textAnchor="middle">mutually exclusive</text><text x="244" y="100" textAnchor="middle">can occur together</text></${Svg}>
          <${P} small=${true}>${X('Book example: male and female in the same person. In a table, look for a <b>zero cell</b>.', 'مثال الكتاب: نفس الشخص مايبقاش ذكر وأنثى. وفي الجدول، دوّر على <b>خانة فيها صفر</b>.')}</${P}>
          <${Box} kind="watch">${S('Midterm 2021/2022, both models: "The event that the person is a male or a female is called mutually exclusive events". The key says <b>False</b>: "male or female" is <b>one</b> event, the union, and it is sure. As two events, male and female <b>are</b> mutually exclusive.', 'ميدترم ' + b('2021/2022') + ' بنموذجيه سأل: عن "a male or a female". الإجابة الرسمية <b>False</b>: ده حدث <b>واحد</b> (union) ومؤكد. لكن male و female كحدثين <b>فعلًا</b> mutually exclusive.')}</${Box}>`, t('Mutually exclusive events', 'الـ mutually exclusive')),

        page(html`
          ${ex(t('Example 4: stocks and bonds', 'المثال 4: stocks و bonds'), [t('460 persons: 120 own stocks (A), 155 own bonds (B), 225 own neither (C), 40 own <b>both</b>.', 'عندنا 460 شخص: 120 معاهم stocks (الحدث A)، و 155 معاهم bonds (الحدث B)، و 225 مامعاهمش ولا ده ولا ده (الحدث C)، و 40 معاهم <b>الاتنين</b>.')], true)}
          <${Svg} h=${112} label="Venn diagram: 80 stocks only, 40 both, 115 bonds only, 225 neither"><rect x="2" y="2" width="316" height="108" rx="6" className="g" /><circle className="c" cx="110" cy="56" r="46" /><circle className="k" cx="168" cy="56" r="50" /><text x="88" y="61" textAnchor="middle">${120 - 40}</text><text x="139" y="61" textAnchor="middle" className="r">40</text><text x="188" y="61" textAnchor="middle">${155 - 40}</text><text x="274" y="61" textAnchor="middle">C: 225</text><text x="60" y="22" textAnchor="middle" className="b">A</text><text x="222" y="22" textAnchor="middle">B</text></${Svg}>
          <${UL} items=${A ? ['الـ A مع B: <b>لأ</b>. واحد من الـ 40 يحقق الاتنين.', 'الـ A مع C: <b>أيوه</b>. والـ B مع C: <b>أيوه</b>. مافيش مشترك.', 'راجع الأرقام: ' + b(`120 + 155 − 40 = ${120 + 155 - 40}`) + ' و ' + b(`235 + 225 = ${235 + 225}`) + '.'] : ['A and B: <b>no</b>. One of the 40 makes both happen.', 'A and C: <b>yes</b>. B and C: <b>yes</b>. Nothing in common.', `Check: 120 + 155 − 40 = ${120 + 155 - 40}, and 235 + 225 = ${235 + 225}.`]} />
          <${P} small=${true}>${X('<b>Lawyers and commodities</b> (Revision 2): the cell where they meet is 0, so they are mutually exclusive. And two different <b>rows</b> (or two different columns) are always mutually exclusive.', '<b>المحامين والـ commodities</b> <bdi dir="ltr">(Revision 2)</bdi>: خانة تقاطعهم 0، يبقوا mutually exclusive. وأي <b>صفين</b> مختلفين أو عمودين مختلفين دايمًا mutually exclusive.')}</${P}>`),

        page(html`${exam(rq('r-me', [1], /^Ifoneeventoccurs,anothereventcannothappen/, /^TwoeventsAandBaremutuallyexclusiveif/, /^Twomutuallyexclusiveeventscannotoccur/))}`),
        page(html`
          <${H1}>${t('And. Or.', 'و. أو.')}</${H1}>
          <${Def}>${X('<b>Intersection</b> ' + tex`A\cap B` + ': the outcomes belonging to <b>both</b> A and B. The word is <b>and</b>.<br/><b>Union</b> ' + tex`A\cup B` + ': the outcomes belonging to <b>either</b> A or B. The word is <b>or</b>, and the outcomes in both are included.', 'الـ <b>intersection</b> ' + tex`A\cap B` + ': النتايج اللي في <b>الاتنين مع بعض</b>. الكلمة <b>and</b>.<br/>الـ <b>union</b> ' + tex`A\cup B` + ': النتايج اللي في A <b>أو</b> في B، والمشترك داخل معاهم. الكلمة <b>or</b>.')}</${Def}>
          <${TB} head=${true} cols=".6fr 1fr 1.7fr" rows=${[[t('Word', 'الكلمة'), t('Event', 'الحدث'), t('What to do', 'تعمل إيه')], ['and', 'intersection', t('take the common part', 'خد المشترك')], ['or', 'union', t('add, minus the common part', 'اجمع، واطرح المشترك')], ['not', 'complement', t('1 − P', b('1 − P'))]]} />
          <${Talk} who="dev">${X('In daily talk "tea or coffee" means <b>one</b> of them.', 'في كلامنا العادي "شاي أو قهوة" يعني <b>واحد</b> منهم.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('In probability, whoever takes <b>both</b> is still in the "or".', 'في الاحتمالات، اللي ياخد <b>الاتنين</b> برضه جوه الـ or.')}</${Talk}>`, t('Intersection, union, addition', 'التقاطع والاتحاد والجمع')),

        page(html`<${Fig} name="st-sets" head=${t('And, or, not on one die', 'كلمات and و or و not على زهر واحد')} />`),

        page(html`
          <${H1}>${t('The rules of addition', 'قواعد الجمع')}</${H1}>
          ${ex(t('General rule: always true', 'القاعدة العامة: دايمًا صح'), [texd`P(A\ or\ B)=P(A)+P(B)-P(A\ and\ B)`, t('The common part sits inside P(A) and inside P(B): counted twice, so subtract it <b>once</b>.', 'المشترك موجود جوه P(A) وجوه P(B): يعني اتعد مرتين، فاطرحه <b>مرة</b>.')], true)}
          ${ex(t('Special rule: only if mutually exclusive', 'القاعدة الخاصة: للـ mutually exclusive بس'), [texd`P(A\ or\ B)=P(A)+P(B)`])}
          ${ex(t('Book: failing first-year courses', 'الكتاب: سقوط سنة أولى'), [t('16% fail chemistry, 11% fail math, 5% fail both. <b>At least one</b> of the two means the union:', 'عندك 16% بيسقطوا كيميا، و 11% رياضة، و 5% في الاتنين. و <b>at least one</b> يعني الـ union:'), cal('', '0.16 + 0.11 - 0.05')])}
          <${Hand}>${t('No word about "both"? Ask yourself: can it happen?', 'السؤال ساكت عن الاتنين؟ اسأل: ينفع يحصلوا سوا؟')}</${Hand}>`),

        page(html`
          ${ex(t('Book exercise 3: general rule', 'تمرين 3: القاعدة العامة'), [cal('(a) ', '0.58 + 0.66 - 0.57'), cal('(b) ', '0.72 + 0.42 - 0.39')])}
          ${ex(t('Book exercise 4: mutually exclusive', 'تمرين 4: mutually exclusive'), [cal('(a) ', '0.47 + 0.32'), cal('(b) ', '0.16 + 0.59')])}
          ${ex(t('Three events (book reference list)', 'تلات أحداث (قايمة قوانين الكتاب)'), [texd`P(A\cup B\cup C)=P(A)+P(B)+P(C)`, texd`-P(A\cap B)-P(A\cap C)`, texd`-P(B\cap C)+P(A\cap B\cap C)`, t('Add the three, subtract every pair, and give the middle back: it was added three times and subtracted three times.', 'اجمع التلاتة، واطرح كل اتنين مع بعض، ورجّع اللي في النص: لأنه اتجمع 3 مرات واتطرح 3 مرات.')], true)}`),

        page(html`${exam(mq('q-union', /^Iftwoeventsarenotmutuallyexclusiveevents/))}`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-1', [4, 4, 4], /^P\(A\)=0\.45/, /^Acoinistossedfourtimes/, /^Of300people,140drinktea/)}</${Box}>`),

        page(html`
          <${H1}>${t('Meet the deck', 'اتعرف على الكوتشينة')}</${H1}>
          <${TB} cols="1fr 1.6fr" rows=${[[t('All', 'الكل'), t(`<b>52</b> cards = 4 suits × 13`, '<b>52</b> كارت: 4 أنواع في 13')], [t('Black: 26', 'أسود: 26'), t('spades ♠ and clubs ♣', 'الـ spades ♠ والـ clubs ♣')], [t('Red: 26', 'أحمر: 26'), t('hearts ♥ and diamonds ♦', 'الـ hearts ♥ والـ diamonds ♦')], [t('Each rank: 4', 'كل رقم: 4'), t('4 aces, 4 tens, 4 kings, ...', 'زي 4 aces')], [t('Face cards: 12', 'الـ face cards: 12'), t('jack, queen, king: 3 a suit', 'هما jack و queen و king')]]} />
          ${ex(t('Example 6', 'المثال 6'), [t('Jack ' + tex`\frac{4}{52}` + ', spade ' + tex`\frac{13}{52}` + '. Jack <b>or ace</b>: no card is both,', 'الـ jack احتماله ' + tex`\frac{4}{52}` + ' والـ spade ' + tex`\frac{13}{52}` + '. و jack <b>أو ace</b> مافيش كارت فيه الاتنين:'), cal('', '4/52 + 4/52 - 0/52', 'c')], true)}
          ${ex(t('Jack or spade: one card is both', 'سؤال jack أو spade: كارت واحد فيه الاتنين'), [cal('', '4/52 + 13/52 - 1/52', 'c')], true)}`, t('Playing cards', 'الكوتشينة')),

        page(html`<${Fig} name="st-cards" head=${t('Who was counted twice?', 'مين اتعد مرتين؟')} />`),

        page(html`
          ${ex(t('The exam favourite: a heart or a face card', 'محبوب الامتحانات: heart أو face card'), [cal('', '13/52 + 12/52 - 3/52', 'crd', 3), t('Midterm 2021/2022 and Final 2022/2023.', 'جه في ميدترم ' + b('2021/2022') + ' وفاينل ' + b('2022/2023') + '.')], true)}
          <${Box} kind="watch">${S(`The trap value 0.4807 is 25/52: 13 + 12 with the 3 common cards counted twice.`, 'الرقم الفخ 0.4807 هو ' + b('25/52') + '، يعني ' + b('13 + 12') + ' والـ 3 المشتركين اتعدوا مرتين.')}</${Box}>
          <${TB} head=${true} cols="1.35fr 1.1fr" rows=${[[t('Drawing one card', 'سحب كارت واحد'), 'P'], [t('jack <b>and</b> red', 'كارت jack <b>و</b> أحمر'), b('2/52 = 1/26')], [t('king <b>and</b> black', 'كارت king <b>و</b> أسود'), b('2/52 = 1/26')], [t('king <b>or</b> queen', 'كارت king <b>أو</b> queen'), b('8/52 = 2/13')], [t('ace, king or ten', 'كارت ace أو king أو ten'), b(D3(12, 52, 4))], [t('face card', 'كارت face'), b('12/52 = 3/13')], [t('ace alone, or queen alone', 'الـ ace لوحده، أو queen لوحده'), b('4/52 = 1/13')]]} />
          <${P} small=${true}>${X('The paper cuts 0.2308 to 0.2307. Accept it.', 'الورقة قطعت 0.2308 وكتبتها 0.2307. اعتبرها صح.')}</${P}>`),

        page(html`${exam(rq('r-card1', [4, 3], /^Whatistheprobabilityofdrawinganacefroma/, /^Acardisdrawnfromapackof52cards\.Theprobabilitythatitisafacecard/, /theprobabilityofgettingakingoraqueen/))}`),
        page(html`${exam(rq('r-card3', 2, /heartorafacecard\(king,queen,orjack\)is0\.4807/, /heartorafacecard\(king,queen,orjack\)is1126/))}`),
        page(html`${exam(rq('r-card2', 2, /^Theprobabilityofobtaininganace,king,oraten/, /theprobabilityofgettingakingofablacksuit/, /theprobabilityofgettingaJackandaredcard/))}`),
        page(html`
          <${H1}>${t('Two dice, 36 pairs', 'زهرين، 36 زوج')}</${H1}>
          <${P} small=${true}>${X('Example 8. Roll two dice, or one die twice: 6 × 6 = <b>36</b> equally likely pairs. (3,4) and (4,3) are <b>two</b> outcomes; (4,4) is <b>one</b>.', 'المثال 8. ارمي زهرين، أو زهر مرتين: ' + b('6 × 6 = 36') + ' زوج متساويين الفرصة. الزوج ' + b('(3,4)') + ' غير ' + b('(4,3)') + '، يعني <b>نتيجتين</b>. لكن ' + b('(4,4)') + ' <b>واحدة</b>.')}</${P}>
          <div className="hf-stat2-ds hf-in" role="img" aria-label="Number of pairs for each sum from 2 to 12">${SUMS.map(([s, n]) => html`<div key=${s}><span>${n}</span><i style=${{ height: n * 13 + 'px' }}></i><span>${s}</span></div>`)}</div>
          <${P} small=${true}>${X('Top: pairs. Bottom: the sum. It climbs 1, 2, 3 ... to <b>6</b> at the sum 7, then goes down again. Learn this picture.', 'فوق عدد الأزواج، وتحت المجموع. بيطلع 1 و 2 و 3 لحد <b>6</b> عند المجموع 7، وينزل تاني. احفظ الرسمة دي.')}</${P}>
          ${ex(t('Sum = 9', 'المجموع 9'), [t('(3,6), (4,5), (5,4), (6,3):', 'الأزواج: ' + b('(3,6), (4,5), (5,4), (6,3)')), cal('', '4/36', 'r')], true)}
          ${ex(t('Sum = 5 or 11: never together, so add', 'المجموع 5 أو 11: مستحيل سوا، فاجمع'), [cal('', '4/36 + 2/36', 'c')])}`, t('Two dice', 'الزهرين')),

        page(html`<${Fig} name="st-dice-grid" head=${t('Tap a rule, or tap your own pairs', 'اختار حدث، أو دوس على أزواجك')} />`),

        page(html`
          <${P} small=${true}>${X('<b>E</b>: the first die is even. <b>O</b>: the second die is odd.', 'الحدث <b>E</b>: الزهر الأول زوجي. والحدث <b>O</b>: التاني فردي.')}</${P}>
          ${ex(t('E and O: 3 × 3 pairs', 'سؤال E and O: عندك 3 في 3'), [cal(tex`P(E\cap O)`, '9/36', 'r')])}
          ${ex(t('E or O', 'سؤال E or O'), [cal('', '18/36 + 18/36 - 9/36', 'c')], true)}
          ${ex(t('Both dice the same: (1,1) to (6,6)', 'الزهرين نفس الرقم: من (1,1) لـ (6,6)'), [cal('', '6/36', 'r'), t('One <b>named</b> double, such as (6,6) or (3,3), is only ' + tex`\frac{1}{36}` + '.', 'لكن رقم <b>محدد</b> في المرتين زي ' + b('(6,6)') + ' أو ' + b('(3,3)') + ' زوج واحد: ' + tex`\frac{1}{36}` + '.')])}
          ${ex(t('Prime sum: 2, 3, 5, 7, 11 (Revision 1)', 'المجموع prime: 2 و 3 و 5 و 7 و 11'), [cal('', '(1+2+4+6+2) ÷ 36', 'cr')], true)}
          <${P} small=${true}>${X('"Sum 8 <b>given</b> that the first die is even" is a new kind of question: Lecture 3.', 'أما "المجموع 8 <b>بشرط</b> الأول زوجي": المحاضرة 3.')}</${P}>`),

        page(html`${exam(rq('r-dice1', [4, 4, 2], /^Ifyourolltwodice,theprobabilityofgettingasumas3is/, /^Whatistheprobabilityofgettingthesumasaprimenumber/, /thesumeither8or9/))}`),
        page(html`${exam(rq('r-dice2', [4, 4], /thesum=9is/, /thesum=8is/, /gettingasumas2is1/, /gettingasumas4is3/))}`),

        page(html`
          <${H1}>${t('Not A', 'مش A')}</${H1}>
          <${Def}>${X('<b>Complement of A</b>, written ' + tex`\overline{A}` + ': the event that A does <b>not</b> occur. All the outcomes of S outside A.' + texd`P(A)+P(\overline{A})=1` + texd`P(A)=1-P(\overline{A})`, 'الـ <b>complement</b> بتاع A، ورمزه ' + tex`\overline{A}` + ': إن A <b>مايحصلش</b>. كل نتايج S اللي بره A.' + texd`P(A)+P(\overline{A})=1` + texd`P(A)=1-P(\overline{A})`)}</${Def}>
          ${ex(null, [t('P(E) = 0.07:', 'لو احتمال E هو 0.07:') + cal(tex`P(not\ E)`, '1 - 0.07'), t('A computer works with probability 0.7, so it is defective with:', 'الكمبيوتر شغال باحتمال 0.7، يبقى معيب باحتمال:') + cal('', '1 - 0.7')])}
          ${ex(t('Neither ... nor = not (or)', 'جملة neither ... nor هي عكس or'), [t('8 orange, 7 white, 6 blue balls. Neither orange nor blue:', 'صندوق فيه 8 برتقالي و 7 أبيض و 6 أزرق. لا برتقالي ولا أزرق:'), cal('', '1 - 14/21', 'cr'), t('Of course: that is the white balls, 7 of 21.', 'طبيعي: دول الكور البيضا، 7 من 21.')], true)}`, t('The complement and coins', 'الـ complement والعملات')),

        page(html`
          <${H2}>${t('"At least one": a shortcut', 'اختصار at least one')}</${H2}>
          ${ex(null, [texd`P(\text{at least one})=1-P(\text{none})`, t('Three coins, at least one head. Only TTT has none:', 'في 3 عملات، at least one head. بس TTT مافيهاش:'), cal('', '1 - 1/8', 'c')], true)}
          <${TB} head=${true} cols="1.2fr 1.3fr .6fr" rows=${[[t('Two tosses', 'رميتين'), t('Outcomes', 'النتايج'), 'P'], [t('at <b>least</b> one head', 'عبارة at <b>least</b> one head'), b('HH, HT, TH'), b('3/4')], [t('at <b>most</b> one head', 'عبارة at <b>most</b> one head'), b('HT, TH, TT'), b('3/4')], [t('two tails', 'اتنين tails'), b('TT'), b('1/4')]]} />
          <${P} small=${true}>${X('<b>At least</b> one: one or more. <b>At most</b> one: one or none. S = {HH, HT, TH, TT}. (Board example.)', 'يعني <b>at least</b> one: واحدة أو أكتر. و <b>at most</b> one: واحدة أو ولا واحدة. و ' + b('S = {HH, HT, TH, TT}') + '. (مثال السبورة.)')}</${P}>`),

        page(html`${exam(rq('r-coin', [4, 4, 4], /^WhatwillbethevalueofP\(notE\)/, /^Theprobabilityofgettingtwotails/, /^Whatistheprobabilityofgettingatleastoneheadifthree/, /^Ifthreeunbiasedcoinsaretossed/))}`),
        page(html`${exam(rq('r-coin2', [4, 2], /^Inabox,thereare8orange/, /gettingthenumber6bothtimes/, /gettingthenumber3bothtimes/))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the words (ours)', 'وصّل الكلام (من عندنا)')}>
          <${Match} id="m-words" left=${['A and B', 'A or B', 'not A', t('at least one', 'at least one'), 'neither A nor B']} right=${[tex`1-P(none)`, tex`P(A\cap B)`, tex`1-P(A\cup B)`, tex`P(A\cup B)`, tex`1-P(A)`]} answer=${[1, 3, 4, 0, 2]} /></${Box}>
          <${Box} kind="watch">${S('Complementary events are always mutually exclusive. The reverse is <b>false</b>: on a die, 1 and 2 cannot meet, but they leave out 3, 4, 5, 6.', 'أي حدث وعكسه دايمًا mutually exclusive. لكن العكس <b>غلط</b>: في الزهر، 1 و 2 مايتقابلوش، بس سايبين بره 3 و 4 و 5 و 6.')}</${Box}>`),
        page(html`
          <${H1}>${t('The contingency table', 'الـ contingency table')}</${H1}>
          <${P} small=${true}>${X('It classifies the same people (or items) by <b>two</b> characteristics: one in the rows, one in the columns, totals at the edges.', 'بيقسم نفس الناس (أو الحاجات) بـ <b>صفتين</b>: واحدة في الصفوف، وواحدة في الأعمدة، والمجاميع على الأطراف.')}</${P}>
          <${TB} head=${true} cols="1fr 1.9fr" rows=${[[t('Question', 'السؤال'), t('Answer, over the grand total', 'الإجابة، على الإجمالي الكبير')], [t('<b>marginal</b>: one event', 'الـ <b>marginal</b>: حدث واحد'), t('the <b>edge total</b> of its row or column', '<b>المجموع اللي على الطرف</b>')], [t('<b>joint</b>: A and B', 'الـ <b>joint</b>: الاتنين سوا'), t('the <b>inside cell</b> where they meet', '<b>الخانة اللي جوه</b> عند التقاطع')], [t('<b>either-or</b>', 'سؤال <b>or</b>'), t('row total + column total − the common cell', 'مجموع الصف + مجموع العمود − الخانة المشتركة')]]} />
          <${P} small=${true}>${X('Two different rows with "or"? The common part is 0: just add.', 'صفين مختلفين مع or؟ المشترك صفر: اجمع بس.')}</${P}>
          <${Talk} who="table">${X('I come in <b>every</b> paper. Edge, cell, or both minus the cell: that is all of me.', 'أنا باجي في <b>كل</b> ورقة. طرف، أو خانة، أو الاتنين ناقص الخانة: ده أنا كلي.')}</${Talk}>`, t('Contingency tables', 'الجداول')),

        page(html`<${Fig} name="st-ctable" head=${t('160 defective motors (Revision 2)', 'عدد 160 موتور معيب (Revision 2)')} />`),

        page(html`
          <${H2}>${t('Revision 2, Question 1', 'سؤال 1 من Revision 2')}</${H2}>
          <${Tab} head=${[t('Shift', 'Shift'), 'Misal.', 'Miss.', 'Meas.', 'Other']} names=${['1', '2', '3']} rows=${MOT} hi=${['0,0']} />
          ${ex(t('(a) Measurement outside the limits', 'المطلوب a: المقاس بره الحدود'), [cal('', '40/160', 'd')])}
          ${ex(t('(b) Shift 3 and not misaligned', 'المطلوب b: من shift 3 ومش misaligned'), [cal('', '28/160 - 5/160', 'cd', 5), t('The sheet cuts it to 0.1437. Read as "<b>given</b> shift 3" it would be 23/28 ≈ 0.8214 ‡, but the solved sheet uses the joint one.', 'الشيت قطعها 0.1437. ولو قريتها "<b>بشرط</b> shift 3" تبقى ' + b('23/28 ≈ 0.8214') + ' ‡، بس الحل المطبوع أخدها joint.')])}`),

        page(html`
          ${ex(t('(c) Misaligned or shift 1', 'المطلوب c: misaligned أو shift 1'), [cal('', '53/160 + 62/160 - 23/160', 'cd'), t('‡ The sheet prints 102/160 = 0.6375, a slip: 53 + 62 − 23 = 92.', '‡ الشيت كاتبة ' + b('102/160 = 0.6375') + ' ودي غلطة جمع: ' + b('53 + 62 − 23 = 92') + '.')], true)}
          <${TB} head=${true} cols="1.5fr 1.1fr" rows=${[[t('Book exercises 5 and 6', 'تمارين الكتاب 5 و 6'), 'P'], [t('1000 workers: section 1 has 400', 'من 1000 عامل، القسم الأول 400'), b('0.4')], [t('section 2: 500, section 3: 100', 'القسم التاني 500 والتالت 100'), b('0.5, 0.1')], [t('70 students: Business 30', 'من 70 طالب، تجارة 30'), b(D3(30, 70))], [t('Arts 35', 'آداب 35'), b(D3(35, 70))], [t('Business or Arts', 'تجارة أو آداب'), b(D3(65, 70))], [t('others 5', 'كليات تانية 5'), b(D3(5, 70))]]} />
          <${P} small=${true}>${X('(In exercise 5, 835 of the 1000 are skilled and 165 unskilled.)', '(في تمرين 5: من الـ 1000 فيه 835 skilled و 165 unskilled.)')}</${P}>`),

        page(html`
          <${H2}>${t('Revision 2, Question 2: 331 clients', 'سؤال 2: عدد 331 عميل')}</${H2}>
          <${Tab} head=${['', 'Stock', 'Bond', 'Paper', 'Com.', 'Opt.']} names=${['Doctor', 'Lawyer', 'Banker', 'Other']} rows=${CLI} hi=${['1,3', '2,3']} cols="60px repeat(6, minmax(0,1fr))" />
          <${P} small=${true}>${X('Paper = commercial paper, Com. = commodities, Opt. = stock options.', 'العمود Paper هو commercial paper، و Com. هو commodities، و Opt. هو stock options.')}</${P}>
          ${ex(t('(a) Neither a doctor nor a lawyer', 'المطلوب a: لا دكتور ولا محامي'), [cal('', '129/331 + 50/331', 'cd'), t('Or ' + tex`1-\frac{72+80}{331}` + '. (The sheet cuts it to 0.5407.)', 'أو ' + tex`1-\frac{72+80}{331}` + '. (الشيت قطعها 0.5407.)')], true)}
          ${ex(t('(b) Banker and commodities', 'المطلوب b: بنكر و commodities'), [cal('', '5/331', 'd')])}`),

        page(html`
          ${ex(t('(d) Not in stock options', 'المطلوب d: مش stock options'), [t('That column adds to 17:', 'مجموع العمود ده 17:'), cal('', '1 - 17/331', 'cd'), t('‡ The solved sheet took the wrong column, Stocks (130), and printed 0.3927. Even with 130 the result would be ' + b(String(+(201 / 331).toFixed(4))) + '.', '‡ الحل المطبوع أخد عمود Stocks (130) بالغلط وكتب 0.3927. وحتى مع 130 الناتج ' + b(String(+(201 / 331).toFixed(4))) + '.')], true)}
          ${ex(t('(e) Lawyer and commodities: mutually exclusive?', 'المطلوب e: المحامي والـ commodities متنافيين؟'), [t('The cell is <b>0</b>, so yes.', 'الخانة <b>0</b>، يبقى أيوه.')])}
          <${P} small=${true}>${X('Part (c) says "<b>if</b> the main interest is commodities": that is conditional, Lecture 3.', 'المطلوب c فيه "<b>if</b> the main interest is commodities": ده conditional، المحاضرة 3.')}</${P}>
          <${Box} kind="watch">${S('Two seconds that save marks: read the column <b>name</b> before you read its total. Even a solved sheet took the wrong one.', 'ثانيتين يوفروا درجات: اقرا <b>اسم</b> العمود قبل ما تقرا مجموعه. حتى الحل المطبوع أخد العمود الغلط.')}</${Box}>`),

        page(html`
          <${H2}>${t('Revision ONLINE 2023: table of 900', 'مراجعة 2023: جدول الـ 900')}</${H2}>
          <${Tab} head=${['', 'A1', 'A2', 'A3']} names=${['B1', 'B2']} rows=${[[100, 150, 50], [220, 230, 150]]} />
          <${P} small=${true}>${X('Marginals: ' + [320, 380, 200, 300, 600].map(x => b(x + '/900')).join(', ') + ' for A1, A2, A3, B1, B2.', 'الـ marginals بترتيب A1 و A2 و A3 و B1 و B2: ' + b([320, 380, 200, 300, 600].map(x => x + '/900').join(', ')))}</${P}>
          ${ex(null, [cal(tex`P(A_1\cup A_3)`, '320/900 + 200/900', 'cd'), t('Two columns: nothing to subtract.', 'عمودين مختلفين: مفيش طرح.'), cal(tex`P(B_1\cap A_3)`, '50/900', 'd')], true)}
          ${ex(null, [cal(tex`P(A_2\cup B_2)`, '380/900 + 600/900 - 230/900', 'crd')], true)}
          <${P} small=${true}>${X('The sheet cuts the first two to 0.57 and 0.05.', 'الشيت قطعت أول اتنين 0.57 و 0.05.')}</${P}>`),

        page(html`
          <${H2}>${t('Same revision: table of 1100', 'نفس المراجعة: جدول الـ 1100')}</${H2}>
          <${Tab} head=${['', 'A1', 'A2', 'A3']} names=${['B1', 'B2']} rows=${[[223, 117, 160], [212, 203, 185]]} hi=${['0,2', '1,2']} />
          ${ex(null, [cal(tex`P(A_1\cup A_2)`, '435/1100 + 320/1100', 'cd'), cal(tex`P(A_3\cup B_1)`, '345/1100 + 500/1100 - 160/1100', 'cd'), cal(tex`P(B_2\cap A_3)`, '185/1100', 'd')], true)}
          <${Hand} red=${true}>${t('A column or a row: subtract their cell.', 'عمود أو صف: اطرح خانة التقاطع.')}</${Hand}>`),
        page(html`${exam(rq('r-1100', 2, /=169\/220$/))}
          <${Dumb} qa=${A ? [['ليه بنطرح المشترك مرة مش مرتين؟', 'لأنه لازم <b>يفضل</b> معدود مرة: اللي معاه الاتنين برضه جوه الـ or.'], ['امتى أعمل ' + b('1 − P') + '؟', 'لما "العكس" أسهل في العد: at least one، أو neither، أو not.']] : [['Why subtract the common part once and not twice?', 'It must <b>stay</b> counted once: whoever is in both is still in the "or".'], ['When do I use 1 − P?', 'When the opposite is easier to count: "at least one", "neither", "not".']]} />`),
        page(html`${exam(rq('r-obese', 2, /isTallisequalto0\.244/, /isObeseandTallisequalto0\.088/))}
          <${Hand}>${t('Tall alone: the edge. Obese and tall: the cell.', 'الـ Tall لوحده: الطرف. و Obese مع Tall: الخانة.')}</${Hand}>`),
        page(html`${exam(rq('r-ind', 2, /P\(IV\)=0\.27$/, /P\(IandA\)=0\.31$/, /P\(IIorB\)=0\.95$/))}`),
        page(html`${exam(rq('r-ind2', 2, /P\(A\)=0\.50$/, /P\(IandII\)=0\.53$/, /P\(AorB\)=1$/))}`),
        page(html`${exam(rq('r-shop', 2, /personisunder30is0\.3$/, /isafemaleandunder30is0\.85/, /isamaleor"30orover"is0\.95/))}`),
        page(html`${exam(rq('r-edu1', 2, /tableiscalledcontingencytable/, /hascollegeeducationis0\.195/, /personisamaleis0\.44/))}`),
        page(html`${exam(rq('r-edu2', 2, /hassecondaryeducationis0\.39/, /personisafemaleis0\.56/, /hascollegeeducationorafemaleis0\.755/))}`),
        page(html`${exam(rq('r-edu3', 2, /isafemaleandhaselementaryeducationis0\.252/, /isamaleandhascollegeeducationis0\.22/, /hassecondaryeducationorafemaleis0\.25/))}`),
        page(html`${exam(rq('r-edu4', 2, /elementaryeducationandcollegeeducationis0\.61/, /secondaryeducationandcollegeeducationis0\.585/))}
          <${Hand}>${t('Two rows of the same table never meet.', 'صفين في نفس الجدول عمرهم ما يتقابلوا.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, Final 2023/2024', 'مقالي، فاينل 2023/2024')}>${S('Two stocks on one day (%). Rows: A. Columns: B.', 'سهمين في يوم واحد (%). الصفوف A والأعمدة B.')}
          <${Tab} head=${['A \\ B', 'Incr.', 'No ch.', 'Decr.']} names=${['Increase', 'No change', 'Decrease']} rows=${[[20, 10, 5], [10, 25, 10], [5, 5, 10]]} cols="84px repeat(4, minmax(0,1fr))" />
          <${P} small=${true}>${X('A. Both prices unchanged. B. Stock A increases. C. Stock B is unchanged. (3 points each; D is conditional: Lecture 3.)', 'المطلوب A: السعرين ثابتين. المطلوب B: السهم A زاد. المطلوب C: السهم B ثابت. (كل واحد 3 درجات، و D ده conditional في المحاضرة 3.)')}</${P}>
          <${Gap} h=${6} /><${Reveal} id="w-stock">${ex(null, [t('A. Inside cell: ', 'المطلوب A، الخانة اللي جوه: ') + b(D3(25, 100)), t('B. Row total: ', 'المطلوب B، مجموع الصف: ') + b(D3(35, 100)), t('C. Column total: ', 'المطلوب C، مجموع العمود: ') + b(D3(40, 100))], true)}</${Reveal}></${Box}>`),
        page(html`
          <${H1}>${t('Ten marks: find the unknown', 'عشر درجات: هات المجهول')}</${H1}>
          <${P} small=${true}>${X('A written question in <b>three finals</b>. The method never changes:', 'سؤال مقالي جه في <b>3 امتحانات فاينل</b>. والطريقة ثابتة:')}</${P}>
          <${OL} items=${A ? ['سمّي المجهول <b>بحرف</b>.', 'حوّل الجملة <b>لمعادلة</b>.', 'حل.', 'راجع إن كل الاحتمالات مجموعها <b>واحد</b>.'] : ['Give the unknown a <b>letter</b>.', 'Write the condition as an <b>equation</b>.', 'Solve.', 'Check that all the probabilities add to <b>1</b>.']} />
          ${ex(t('Type 1: a missing number (Final 2024/2025)', 'النوع 1: عدد ناقص (فاينل 2024/2025)'), [t('8 red balls and w white. P(white) is half of P(red):', 'صندوق فيه 8 حمر و w بيض. احتمال الأبيض نص احتمال الأحمر:'), texd`\frac{w}{8+w}=\frac12\cdot\frac{8}{8+w}`, texd`w=4`, t('The bottoms are equal, so they cancel. Check: ', 'المقامين زي بعض فبيروحوا. مراجعة: ') + cal('', '4/12 + 8/12', 'cr')], true)}
          <${Hand}>${t('The check costs ten seconds. Do it.', 'المراجعة بتاخد 10 ثواني. اعملها.')}</${Hand}>`, t('Finding an unknown', 'إيجاد المجهول')),

        page(html`
          ${ex(t('Type 2: balls are added (Final 2022/2023)', 'النوع 2: زودنا كور (فاينل 2022/2023)'), [t('18 red, 13 blue, 9 yellow. Red balls are added until P(red) = ½. P(yellow)?', 'عندك 18 أحمر و 13 أزرق و 9 أصفر. زودنا أحمر لحد ما ' + tex`P(red)=\frac12` + '. احتمال الأصفر كام؟'), texd`\frac{18+x}{40+x}=\frac12`, texd`36+2x=40+x\ \Rightarrow\ x=4`, cal(tex`P(yellow)`, '9 ÷ (40 + 4)', 'cd')], true)}
          <${Box} kind="watch">${S('The yellow balls did not change, but the <b>total</b> did: over 44, not over 40.', 'عدد الأصفر ماتغيرش، بس <b>الإجمالي</b> اتغير: على 44 مش على 40.')}</${Box}>
          <${Talk} who="dev">${X('And blue is 13/44, red 22/44. Together 44/44. It checks!', 'والأزرق ' + b('13/44') + ' والأحمر ' + b('22/44') + '. المجموع ' + b('44/44') + '. تمام!')}</${Talk}>`),

        page(html`<${Fig} name="st-add-balls" head=${t('Add red balls until it is one half', 'زوّد أحمر لحد ما يبقى النص')} />`),

        page(html`
          ${ex(t('Type 3: not equally likely (Final 2022/2023)', 'النوع 3: مش متساوية (فاينل 2022/2023)'), [t('E1 is <b>four times</b> as likely as each of E2, E3, E4. Let each small one be x:', 'أربع نتايج. الـ E1 فرصتها <b>أربع أضعاف</b> كل واحدة من E2 و E3 و E4. سمّي الصغيرة x:'), texd`4x+x+x+x=1\ \Rightarrow\ x=\frac17`, cal(tex`P(E_1)`, '4 × 1/7', 'cd', 3)], true)}
          <${Box} kind="watch">${S('Do <b>not</b> write ' + tex`4\cdot\frac14` + '. The four outcomes are not equally likely, so the classical rule is not allowed. Use "the sum is 1".', 'أوعى تكتب ' + tex`4\cdot\frac14` + '. النتايج مش متساوية، فالقاعدة الـ classical مش مسموحة. استخدم "المجموع واحد".')}</${Box}>
          <${Box} kind="pencil" title=${t('Your turn (ours)', 'دورك (من عندنا)')}>${S('E1 is twice as likely as E2, and E2 is as likely as E3. Find ' + tex`P(E_1)` + '.', 'الـ E1 ضعف E2، والـ E2 زي E3. هات ' + tex`P(E_1)` + '.')}
          <${Gap} h=${6} /><${Reveal} id="w-own">${ex(null, [t('2x + x + x = 1, so x = 1/4 and P(E1) = 2/4 = <b>1/2</b>.', 'المعادلة ' + b('2x + x + x = 1') + ' يبقى ' + b('x = 1/4') + ' والناتج ' + b('2/4 = 1/2') + '.')])}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Choosing a committee', 'اختيار لجنة')}</${H1}>
          <${P} small=${true}>${X('Revision 1: the board of Misr insurance company has 8 men and 4 women. A search committee of <b>four</b> is chosen at random. Nobody is chosen twice, so every choice lowers <b>both</b> the count and the total by 1.', 'من <bdi dir="ltr">Revision 1</bdi>: مجلس إدارة مصر للتأمين فيه 8 رجالة و 4 ستات. هنختار لجنة من <b>4</b> عشوائي. محدش بيتاخد مرتين، فبعد كل اختيار <b>العدد والإجمالي</b> بيقلوا واحد.')}</${P}>
          ${ex(t('(1) All four are women', 'المطلوب 1: الأربعة ستات'), [cal('', '4/12 × 3/11 × 2/10 × 1/9', 'cd', 3)], true)}
          ${ex(t('(2) All four are men', 'المطلوب 2: الأربعة رجالة'), [cal('', '8/12 × 7/11 × 6/10 × 5/9', 'cd')], true)}
          ${ex(t('(3) Do the two add to 1?', 'المطلوب 3: مجموعهم واحد؟'), [t('<b>No</b>: about 0.1434. The committee can also be <b>mixed</b>. The two events are mutually exclusive, not complementary.', '<b>لأ</b>: حوالي 0.1434. اللجنة ممكن تبقى <b>مختلطة</b>. الحدثين mutually exclusive بس مش complement لبعض.'), t('(The slides print no answer for this part.)', '(السلايدز ماكتبتش إجابة الجزء ده.)')])}
          <${P} small=${true}>${X('The <b>multiplication rule</b>: more in Lecture 3.', 'دي الـ <b>multiplication rule</b>: كاملة في المحاضرة 3.')}</${P}>`, t('Choosing without replacement', 'اختيار من غير إرجاع')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>sample space</b> كل النتايج، والـ <b>event</b> نتيجة أو أكتر، والـ <b>compound</b> أكتر من واحدة.', 'عدد النتايج ' + tex`N^m` + '.', 'الاحتمال من 0 لـ 1، ومجموع الكل <b>واحد</b>.', 'الـ classical <b>للمتساويين بس</b>. والـ empirical من الواقع، والـ subjective رأي.', 'الـ mutually exclusive: ' + tex`P(A\cap B)=0` + '.', 'مع <b>or</b>: اجمع و <b>اطرح المشترك مرة</b>.', 'مع <b>not</b> و neither و at least one: ' + b('1 − P') + '.', 'الكوتشينة: 52، والنوع 13، والرقم 4، والـ face 12.', 'الزهرين: 36 زوج، والمجموع 7 أكترهم (6).', 'الجدول: الطرف marginal، والخانة joint، وكله على <b>الإجمالي</b>.', 'المجهول: حرف، معادلة، حل، راجع إن المجموع 1.'
          ] : [
            '<b>Sample space</b>: all outcomes. <b>Event</b>: one or more. <b>Compound</b>: more than one.', 'Number of outcomes: ' + tex`N^m` + '.', 'A probability lies from 0 to 1, and all of them add to <b>1</b>.', 'Classical: <b>equally likely only</b>. Empirical: past data. Subjective: judgment.', 'Mutually exclusive: ' + tex`P(A\cap B)=0` + '.', '<b>Or</b>: add, then <b>subtract the common part once</b>.', '<b>Not</b>, neither, at least one: 1 − P.', 'Deck: 52, a suit 13, a rank 4, face cards 12.', 'Two dice: 36 pairs, and the sum 7 has the most (6).', 'Table: edge = marginal, cell = joint, always over the <b>grand total</b>.', 'Unknown: letter, equation, solve, check that the sum is 1.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can count your chances now', 'دلوقتي تعرف تحسب فرصتك')}</${H1}>
            <${P}>${t('And, or, not. Next: what happens when you already know something.', 'اتعلمنا and و or و not. الجاي: لما تكون عارف معلومة قبل ما تحسب.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
