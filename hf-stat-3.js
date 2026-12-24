// Head First chapter for Statistics Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Conditional probability by formula, counting and tables, the multiplication rule, independent against mutually exclusive, Bayes' theorem with the tree and all the lecture's examples, the exam types.
// Every fact comes from the lecture's notes; analogies, dialogues and drills marked "ours" are ours. The arithmetic is worked out by cal().
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat3')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat3';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-stat3-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-stat3-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-stat3-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-stat3-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-stat3-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-stat3-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat3-ex > p, .hf-ar .hf-stat3-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat3-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-stat3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-stat3-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-stat3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-stat3-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:st; }
.hfb .hf-stat3-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:st; }
.hfb .hf-stat3-ol li::before{ content:counter(st); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-stat3-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-stat3-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-stat3-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-stat3-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-stat3-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-stat3-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-stat3-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-stat3-rp .tf .os{ margin:0; }
.hfb .hf-stat3-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-stat3-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-stat3-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-stat3-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-stat3-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-stat3-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-stat3-svg{ display:block; width:100%; height:auto; } .hfb .hf-stat3-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-stat3-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-stat3-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-stat3-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-stat3-svg .k{ fill:none; stroke:var(--ok); stroke-width:2.4; } .hfb .hf-stat3-svg .d{ stroke-dasharray:5 4; } .hfb .hf-stat3-svg text.r{ fill:var(--hf-red); } .hfb .hf-stat3-svg text.b{ fill:var(--hf-k); }
.hfb .hf-stat3-cx{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hfb .hf-stat3-cx small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-stat3-cx pre{ margin:4px 0 2px; padding:5px 8px; font:600 12.4px/1.42 var(--mono); background:var(--hf-grey); border-radius:6px; white-space:pre; overflow:hidden; }
.hfb .hf-stat3-ds{ display:grid; grid-template-columns:repeat(11, minmax(0,1fr)); gap:3px; align-items:end; direction:ltr; } .hfb .hf-stat3-ds span{ display:block; text-align:center; font:700 13px/1.2 var(--body); color:var(--ink); } .hfb .hf-stat3-ds i{ display:block; background:color-mix(in srgb, var(--hf-k) 32%, var(--paper)); border:1.5px solid var(--hf-k); border-radius:3px 3px 0 0; }
.hfb .hf-stat3-gt > span{ justify-content:center; padding:4px 3px; font-size:13.5px; } .hfb .hf-stat3-gt > span.y{ background:color-mix(in srgb, var(--hf-k) 26%, var(--paper)); font-weight:800; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-stat3-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-stat3-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-stat3-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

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
    return html`<div className="hf-stat3-rp hf-in">${one && html`<div className="hf-stat3-cx" dir="ltr">${same && html`<small>${srcs}</small>`}${T(cs[0][0] + (lead ? '<b>' + lead + '...</b>' : ''))}</div>`}${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + body[i])} <small>${!q.src || same ? '' : shortSrc(q.src)}</small></p>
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
  const Tab = ({ head, names, rows, hi = [], cols }) => html`<div className="hf-stat3-tb hf-stat3-gt hf-in" dir="ltr" style=${{ gridTemplateColumns: cols || `auto repeat(${rows[0].length + 1}, minmax(0,1fr))` }}>${head.concat('Total').map((c, j) => html`<span key=${'h' + j} className="h">${c}</span>`)}${totals(rows).map((r, i) => [html`<span key=${'n' + i} className="k">${names.concat('Total')[i]}</span>`].concat(r.map((c, j) => html`<span key=${i + '-' + j} className=${hi.includes(i + ',' + j) ? 'y' : ''}>${c}</span>`)))}</div>`;

  const Pt = ({ x, y, red }) => html`<circle cx=${x} cy=${y} r="5" fill=${red ? 'var(--hf-red)' : 'var(--hf-k)'} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat3-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  H.chapters.stat[3] = {
    title: "Conditional Probability and Bayes' Theorem", kicker: 'Chapter 3', run: 'given that ...',
    ar: { title: 'الاحتمال الشرطي ونظرية Bayes', kicker: 'الفصل 3', run: 'بشرط إن ...' },
    pages(K, kit) {
      const { H1, H2, P, UL, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[3]) || {}).quiz || [];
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
      // Bayes from the lists of causes: products, their total, and each answer
      const bay = (p, q) => { const m = p.map((x, i) => x * q[i]), s = m.reduce((a, x) => a + x, 0); return { m, s, r: m.map(x => x / s) }; }, f3 = (x, n = 3) => String(+x.toFixed(n));
      const BY = ({ names, p, q, ps, what, n = 4 }) => { const B = bay(p, q), z = p.reduce((a, x) => a + x, 0); return html`<${TB} head=${true} cols="1.25fr .8fr .9fr 1fr 1fr" rows=${[[t('Cause', 'السبب'), 'P(c)', `P(${what}|c)`, t('Product', 'الضرب'), `P(c|${what})`]].concat(names.map((c, i) => [c, b(ps ? ps[i] : f3(p[i])), b(f3(q[i], 4)), b(f3(B.m[i], n)), '<b>' + b(f3(B.r[i])) + '</b>']), [[t('Total', 'المجموع'), b(f3(z)), '', b(f3(B.s, n)), b(f3(B.r.reduce((a, x) => a + x, 0)))]])} />`; };
      const fromBook = t('From the lecture and the book', 'من المحاضرة والكتاب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('I draw a card and hide it. The chance that it is a jack is 4/52. Then I tell you: "<b>it is red</b>". Is the chance still 4/52?', 'سحبت كارت وخبيته. احتمال يبقى jack هو ' + b('4/52') + '. بعدها قلتلك: "<b>الكارت أحمر</b>". لسه الاحتمال ' + b('4/52') + '؟')}</${Box}>
          <${P} small=${true}>${X('All black cards just left the game. You now count inside <b>26</b> cards, not 52. News changes the sample space: that is the whole chapter.', 'كل الكروت السودا خرجت من اللعبة. بقيت بتعد جوه <b>26</b> كارت مش 52. المعلومة الجديدة بتغير الـ sample space: وده الفصل كله.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slip in the slides, corrected, or a small addition of ours.', 'غلطة في السلايدز واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 2: and, or, tables.', 'محتاج من محاضرة 2: and و or والجداول.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>الشرطي و Bayes` : html`Chapter three<br/>Conditional and Bayes`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Now you know something', 'دلوقتي عندك معلومة')}</${H1}></div>
          <${Talk} who="cust">${X('The printer is broken. Is it the hardware, or the software?', 'الطابعة عطلانة. العيب في الـ hardware ولا في الـ software؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('You saw the <b>result</b>. You ask about the <b>cause</b>. By the end of this chapter you will answer with a number.', 'إنت شفت <b>النتيجة</b>، وبتسأل عن <b>السبب</b>. على آخر الفصل هترد برقم.')}</${Talk}>
          <${P}>${X('First one small bar: <b>|</b>. It means <b>given</b>.', 'الأول شرطة صغيرة: <b>|</b>. معناها <b>بشرط</b>.')}</${P}>
          <${Hand} arrow="right">${t('Bayes was a written question in final after final!', 'نظرية Bayes بتيجي مقالي في الفاينل!')}</${Hand}>`, t('Conditional probability', 'الاحتمال الشرطي')),

        page(html`
          <${H1}>${t('Given that ...', 'بشرط إن ...')}</${H1}>
          <${Def}>${X('<b>Conditional probability:</b> the probability that an event will occur <b>given that another event has already occurred</b>. ' + tex`P(B|A)` + ' is read "the probability of B given that A has already occurred".', 'الـ <b>conditional probability</b>: احتمال حدث <b>بعد ما عرفنا إن حدث تاني حصل</b>. و ' + tex`P(B|A)` + ' بتتقري: احتمال B بشرط إن A حصل.')}</${Def}>
          ${ex(null, [texd`P(B|A)=\frac{P(A\ and\ B)}{P(A)}`, texd`P(A|B)=\frac{P(A\ and\ B)}{P(B)}`, t('Top: always the <b>joint</b> one. Bottom: the event <b>after the bar</b>, the known one.', 'البسط دايمًا <b>المشترك</b>. والمقام هو اللي <b>بعد الشرطة</b>، يعني اللي عرفناه.')], true)}
          <${P} small=${true}>${X('If the known event has probability 0, the answer is <b>undefined</b> (book: ' + tex`P(B)>0` + ').', 'لو الحدث المعروف احتماله صفر، الناتج <b>undefined</b> (الكتاب شارط ' + tex`P(B)>0` + ').')}</${P}>
          <${P} small=${true}>${X('‡ The slide says "the conditional probability <b>of A</b> is written as P(B|A)". It should say <b>of B</b>, as its next line reads it.', '‡ السلايد كاتبة إن ' + b('P(B|A)') + ' هو "conditional probability <b>of A</b>"، والصح <b>of B</b> زي السطر اللي بعده.')}</${P}>`),

        page(html`
          <${H2}>${t('Words that hide a bar', 'كلمات مستخبي فيها الشرطة')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${[[b('"given that"'), b('"knowing that"')], [b('"if ... what is ..."'), b('"of those who"')], [b('"on condition that"'), t('on the board: | = <b>if</b>, <b>given</b>', 'على السبورة: الشرطة يعني <b>if</b> أو <b>given</b>')]]} />
          ${ex(t('Example 7: a jack, given that it is red', 'المثال 7: كارت jack بشرط إنه أحمر'), [texd`P(jack|red)=\frac{P(jack\cap red)}{P(red)}`, texd`=\frac{2/52}{26/52}=\frac{2}{26}`, t('The sample space <b>shrank</b> from 52 cards to the 26 red ones, and 2 of them are jacks.', 'الـ sample space <b>صغر</b> من 52 كارت لـ 26 كارت أحمر، فيهم 2 jack.')], true)}
          <${Talk} who="dice">${X('Shortcut: throw away everything that is no longer possible, then count again.', 'الاختصار: ارمي كل اللي بقى مستحيل، وعِد من الأول.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Shrink, then count', 'صغّر وبعدين عِد')}</${H1}>
          ${ex(null, [texd`P(B|A)=\frac{n(A\cap B)}{n(A)}`], true)}
          ${ex(t('Example 8, last part: two dice', 'المثال 8، آخر جزء: زهرين'), [t('If the first die shows an even number, what is the probability that the sum = 8?', 'لو الزهر الأول زوجي، احتمال المجموع 8 كام؟'), t('Even first die: 18 pairs. Inside them: (2,6), (4,4), (6,2).', 'الأول زوجي: 18 زوج. وجواهم: ' + b('(2,6), (4,4), (6,2)') + '.'), texd`P(8|E)=\frac{3/36}{18/36}=\frac{3}{18}`])}
          <${P} small=${true}>${X('Without the condition ' + tex`P(8)=\frac{5}{36}` + '. The pairs (3,5) and (5,3) left: their first die is odd.', 'من غير الشرط ' + tex`P(8)=\frac{5}{36}` + '. والزوجين ' + b('(3,5)') + ' و ' + b('(5,3)') + ' خرجوا: الأول فيهم فردي.')}</${P}>`, t('Counting', 'بالعد')),

        page(html`<${P} small=${true}>${X('Sum = 8 is the lecture\'s event. The other three are ours.', 'المجموع 8 هو مثال المحاضرة. والتلاتة التانيين من عندنا.')}</${P}>
          <${Fig} name="st-dice-given" head=${t('We learn that the first die is even', 'عرفنا إن الزهر الأول زوجي')} />`),

        page(html`
          <${H2}>${t('Two children (board example)', 'طفلين (مثال السبورة)')}</${H2}>
          <${P} small=${true}>${X('A family has two children. What is the probability that <b>both are boys</b>, given that <b>at least one</b> is a boy?', 'عيلة عندها طفلين. احتمال <b>الاتنين ولاد</b> كام، بشرط إن <b>واحد على الأقل</b> ولد؟')}</${P}>
          <${Svg} h=${56} label="BB, BG and GB stay, GG is crossed out">${['BB', 'BG', 'GB', 'GG'].map((c, i) => html`<g key=${c} opacity=${i === 3 ? .4 : 1}><rect x=${8 + i * 78} y="8" width="70" height="38" rx="7" className=${i ? 'g' : 'c'} /><text x=${43 + i * 78} y="33" textAnchor="middle">${c}</text>${i === 3 && html`<path className="l" d=${`M${12 + i * 78} 42L${74 + i * 78} 12`} />`}</g>`)}</${Svg}>
          ${ex(null, [t('GG is impossible now. Three outcomes are left, and one is BB:', 'الـ GG بقت مستحيلة. فاضل تلات نتايج، واحدة منهم BB:'), texd`\frac{1/4}{3/4}=\frac13`], true)}
          <${Box} kind="watch">${S('Not ' + tex`\frac12` + '! BG and GB are two different families.', 'مش ' + tex`\frac12` + '! لأن BG و GB نتيجتين مختلفتين.')}</${Box}>
          <${Talk} who="dev">${X('So "at least one" throws out <b>one</b> outcome only.', 'يعني "at least one" رمت نتيجة <b>واحدة</b> بس.')}</${Talk}>`),

        page(html`
          <${P} small=${true}>${X('Board example, 400 persons. M only 160, both 40, S only 60. So <b>M = 200</b> and <b>S = 100</b>.', 'مثال السبورة، 400 شخص. الـ M لوحده 160، والمشترك 40، و S لوحده 60. يبقى <b>M = 200</b> و <b>S = 100</b>.')}</${P}>
          <${Fig} name="st-two-bars" head=${t('P(M|S) is not P(S|M)', 'الاحتمالين مش زي بعض')} />`),

        page(html`${exam(rq('r-lec1', 4, /^Acardisdrawnatrandomfromadeck/, /^Yourolltwodice\.Ifthefirstdie/, /^Afamilyhastwochildren/))}`),
        page(html`
          <${H1}>${t('In a table: a new total', 'في الجدول: إجمالي جديد')}</${H1}>
          <${Def}>${X('<b>Inside cell ÷ total of the <u>given</u> row or column.</b><br/>Not over the grand total: the most common mistake in the exam.', '<b>الخانة اللي جوه ÷ مجموع الصف أو العمود <u>المعروف</u>.</b><br/>مش على الإجمالي الكبير: دي أشهر غلطة في الامتحان.')}</${Def}>
          <${Tab} head=${['', 'A', 'B', 'O']} names=${['Male', 'Female']} rows=${[[30, 20, 17], [15, 10, 8]]} hi=${['0,0', '0,3']} />
          ${ex(t('100 patients (course book)', 'عدد 100 مريض (كتاب المادة)'), [t('Male <b>and</b> group B: ', 'ذكر <b>و</b> فصيلة B: ') + b(D3(20, 100)), t('Female <b>and</b> group A: ', 'أنثى <b>و</b> فصيلة A: ') + b(D3(15, 100)), t('Group A <b>given</b> male:', 'فصيلة A <b>بشرط</b> إنه ذكر:'), cal(tex`P(A|male)`, '30/67', 'd', 3)], true)}
          <${Hand} red=${true}>${t('"And" uses 100. "Given" uses 67.', 'مع and على 100، ومع given على 67.')}</${Hand}>`, t('Conditional from a table', 'من الجدول')),

        page(html`<${Fig} name="st-shrink" head=${t('Choose what you know', 'اختار المعلومة اللي عارفها')} />`),

        page(html`
          ${ex(t('Revision 2, 2(c): the clients', 'سؤال 2 المطلوب c: العملاء'), [t('10 clients like commodities, 5 of them are bankers:', 'اللي بيحبوا commodities 10، منهم 5 بنكرز:'), texd`P(banker|commod.)=\frac{5/331}{10/331}`, cal('', '5/10', 'd')], true)}
          ${ex(t('Revision ONLINE 2023, table of 900', 'مراجعة 2023: جدول الـ 900'), [t('B2 = 220, 230, 150 (600). A3 = 50, 150 (200).', 'صف B2 فيه 220 و 230 و 150 (600). وعمود A3 فيه 50 و 150 (200).'), cal(tex`P(A_1|B_2)`, '220/600', 'd', 3), cal(tex`P(B_1|A_3)`, '50/200', 'd')])}
          <${Box} kind="watch">${S('Table of 1100: ' + tex`P(B_1|A_2)=\frac{117}{320}` + ', <b>not</b> ' + tex`\frac{117}{500}` + '. The known event is A2 (total 320). 500 is the total of B1.', 'جدول الـ 1100: ' + tex`P(B_1|A_2)=\frac{117}{320}` + ' <b>مش</b> ' + tex`\frac{117}{500}` + '. المعروف هو A2 ومجموعه 320. أما 500 فده مجموع B1.')}</${Box}>`),

        page(html`${exam(rq('r-900', 4, /P\(A1\|B2\)=$/))}`),
        page(html`${exam(rq('r-1100', 2, /P\(B1\|A2\)=117\/500$/))}
          <${Talk} who="table">${X('Cover every row and column except the known one with your hand. What is left is your new table.', 'غطي بإيدك كل الصفوف والأعمدة ما عدا المعروف. اللي فاضل هو جدولك الجديد.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Three machines (board table)', 'تلات ماكينات (جدول السبورة)')}</${H2}>
          <${Tab} head=${['', 'M1', 'M2', 'M3']} names=${['Good', 'Defective']} rows=${[[180, 200, 450], [20, 100, 50]]} hi=${['0,3']} cols="78px repeat(4, minmax(0,1fr))" />
          ${ex(null, [cal(tex`P(M_1|good)`, '180/830', 'd', 3), cal(tex`P(M_2|good)`, '200/830', 'd', 3), t('Given S itself nothing changes: ' + tex`P(M_1|S)=\frac{200}{1000}` + '.', 'لو الشرط هو S كلها مافيش حاجة بتتغير: ' + tex`P(M_1|S)=\frac{200}{1000}` + '.')], true)}
          ${ex(t('Book exercise 5: skilled workers', 'تمرين 5 في الكتاب: العمال'), [t('Skilled 370, 410, 55 (835). Unskilled 30, 90, 45 (165). Sections 400, 500, 100.', 'الـ skilled: 370, 410, 55 (835). والتالت مجموعه 100، منهم 45 unskilled.'), t('First section, on condition that he is skilled: ', 'القسم الأول بشرط إنه skilled: ') + b(D3(370, 835)), t('Unskilled, on condition that he is from the third section: ', 'واحد unskilled بشرط إنه من القسم التالت: ') + b(D3(45, 100))])}`),

        page(html`${exam(rq('r-tab2', [4, 4], /^Inasurveyof331clients/, /^100patients:67males/))}`),

        page(html`${exam(rq('r-obese', 2, /isTallgiventhattheindividualisObese/))}
          <${Hand} red=${true}>${t('0.36 is 18/50: P(Obese | Tall). Wrong direction!', 'الرقم 0.36 هو 18 على 50: الاتجاه المعكوس!')}</${Hand}>`),
        page(html`${exam(rq('r-ind', 2, /P\(A\|I\)=0\.33$/, /P\(III\|A\)=0\.27$/))}`),
        page(html`${exam(rq('r-shop', 2, /isunder30giventhatheisamale/))}`),
        page(html`${exam(rq('r-fac', 2, /^Afactoryhas835skilled/), t('From the book', 'من الكتاب'))}
          <${Talk} who="dev">${X('Before you divide, say it aloud: "I already know that ...". That event is the bottom.', 'قبل ما تقسم قول لنفسك: "أنا عارف إن ...". الحدث ده هو المقام.')}</${Talk}>`),
        page(html`${exam(rq('r-edu', 2, /isafemalegiventhatthepersonhascollege/, /isafemalegiventhatthepersonhaselementary/))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, Final 2023/2024, part D', 'مقالي، فاينل 2023/2024، المطلوب D')}>${S('Rows: stock A. Columns: stock B. Find the probability that A <b>increases, given that</b> B is unchanged.', 'الصفوف: السهم A. والأعمدة: السهم B. هات احتمال إن A <b>يزيد بشرط</b> إن B ثابت.')}
          <${Tab} head=${['A \\ B', 'Incr.', 'No ch.', 'Decr.']} names=${['Increase', 'No change', 'Decrease']} rows=${[[20, 10, 5], [10, 25, 10], [5, 5, 10]]} cols="84px repeat(4, minmax(0,1fr))" />
          <${Gap} h=${6} /><${Reveal} id="w-stock">${ex(null, [cal('', '0.10 ÷ 0.40', 'd'), t('Only the column "B unchanged" counts: 10 of 40.', 'عمود "B ثابت" بس هو اللي يهمنا: 10 من 40.')], true)}</${Reveal}></${Box}>
          <${Box} kind="watch">${S('Revision 2, 1(b): "a defective motor <b>produced by</b> shift 3 is not misaligned" was solved as a joint probability, ' + b(D3(23, 160, 5)) + '. Read as "given shift 3" it is ' + b(D3(23, 28, 4)) + ' ‡. Follow the word <b>given</b>.', 'سؤال ' + b('1(b)') + ' في <bdi dir="ltr">Revision 2</bdi> (موتور من shift 3 ومش misaligned) اتحل joint: ' + b(D3(23, 160, 5)) + '. ولو معناه "بشرط shift 3" يبقى ' + b(D3(23, 28, 4)) + ' ‡. دوّر على كلمة <b>given</b>.')}</${Box}>`),
        page(html`
          <${H1}>${t('No table? Use the formula', 'مافيش جدول؟ القانون')}</${H1}>
          <${P} small=${true}>${X('Course book, flights. Departs on time: ' + tex`P(D)=0.83` + '. Arrives on time: ' + tex`P(A)=0.82` + '. Both: ' + tex`P(D\cap A)=0.78` + '.', 'مثال الطيارة في الكتاب. تقوم في ميعادها: ' + tex`P(D)=0.83` + '. توصل في ميعادها: ' + tex`P(A)=0.82` + '. الاتنين: ' + tex`P(D\cap A)=0.78` + '.')}</${P}>
          ${ex(t('(a) Arrives on time, given it departed on time', 'المطلوب a: توصل، بشرط إنها قامت في ميعادها'), [cal(tex`P(A|D)`, '0.78 ÷ 0.83', 'd', 2), t('‡ The book prints 0.82 in the bottom, but its result 0.94 comes from 0.83.', '‡ الكتاب كاتب 0.82 في المقام، بس الناتج 0.94 بيطلع من 0.83.')], true)}
          ${ex(t('(b) Departed on time, given it arrived on time', 'المطلوب b: قامت، بشرط إنها وصلت في ميعادها'), [cal(tex`P(D|A)`, '0.78 ÷ 0.82', 'd', 2)], true)}
          ${ex(t('The formula also works backwards', 'القانون بيتقلب'), [texd`P(A\cap B)=P(A|B)\,P(B)`, texd`P(B)=\frac{P(A\cap B)}{P(A|B)}`])}`, t('From given probabilities', 'من احتمالات معطاة')),

        page(html`${exam(rq('r-fl', [4], /^Aflightdepartsontime/), fromBook)}
          <${Box} kind="exam" title=${t('Practice (ours)', 'تدريب من عندنا')}>${own('o-pb', [4], /^P\(A∩B\)=0\.18/)}</${Box}>`),

        page(html`
          <${H1}>${t('Multiply along the way', 'اضرب وانت ماشي')}</${H1}>
          <${Def}>${X('<b>General multiplication rule:</b>' + texd`P(A\cap B)=P(A|B)\,P(B)` + texd`=P(B|A)\,P(A)`, '<b>قاعدة الضرب العامة:</b>' + texd`P(A\cap B)=P(A|B)\,P(B)` + texd`=P(B|A)\,P(A)`)}</${Def}>
          ${ex(t('Without replacement (book)', 'من غير إرجاع (الكتاب)'), [t('A box has n white and m red balls. The first is white: ' + tex`\frac{n}{n+m}` + '. It is <b>not</b> returned, so:', 'صندوق فيه n أبيض و m أحمر. الأولى بيضا: ' + tex`\frac{n}{n+m}` + '. و <b>مارجعتش</b>، يبقى:'), texd`P(red|white)=\frac{m}{m+n-1}`, t('The total lost one ball. The red ones did not.', 'الإجمالي نقص كورة. الحمر زي ما هما.')], true)}
          ${ex(t('Remember the committee? (Lecture 2)', 'فاكر اللجنة؟ (محاضرة 2)'), [t('Four women: the same rule four times.', 'أربع ستات: نفس القاعدة أربع مرات.'), cal('', '4/12 × 3/11 × 2/10 × 1/9', 'c')])}`, t('The multiplication rule', 'قاعدة الضرب')),

        page(html`
          <${P} small=${true}>${X('5 red and 4 blue balls, two are drawn. Both red?', 'عندك 5 حمر و 4 زرق، وسحبنا اتنين. الاتنين حمر؟')}</${P}>
          <${Fig} name="st-draw" head=${t('Keep it out, or put it back?', 'ترجّعها ولا لأ؟')} />`),

        page(html`
          ${ex(t('Without replacement', 'من غير إرجاع'), [cal('', '5/9 × 4/8', 'cd', 3)], true)}
          ${ex(t('With replacement', 'مع الإرجاع'), [cal('', '5/9 × 5/9', 'cd', 3)])}
          <${Box} kind="exam" title=${t('Practice (ours)', 'تدريب من عندنا')}>${own('o-55', [4], /^Aboxhas5redand4blueballs/)}</${Box}>`),

        page(html`
          <${H1}>${t('Independent: no effect', 'مستقلين: مافيش تأثير')}</${H1}>
          <${Def}>${X('Two events are <b>independent</b> if the probability of one event occurring is <b>unaffected</b> by the occurrence or nonoccurrence of the other. If it is affected, they are <b>dependent</b>.', 'حدثين <b>independent</b> لو حدوث واحد أو عدم حدوثه <b>مابيأثرش</b> على احتمال التاني. ولو بيأثر يبقوا <b>dependent</b>.')}</${Def}>
          ${ex(t('For independent events only', 'للـ independent بس'), [texd`P(A\cap B)=P(A)\,P(B)`, texd`P(A|B)=P(A)`], true)}
          ${ex(t('Book: airline reservations', 'الكتاب: حجز الطيران'), [t('60% of the members of an association made reservations. Two are selected. The number of members is very large, so R1 and R2 are independent:', 'عندنا 60% من الأعضاء حجزوا. واخترنا اتنين. والعدد كبير جدًا، يبقى R1 و R2 مستقلين:'), cal('', '0.60 × 0.60')])}
          <${Hand}>${t('The bar changed nothing? Independent.', 'الشرط ماغيرش حاجة؟ يبقى independent.')}</${Hand}>`, t('Independent events', 'الأحداث المستقلة')),

        page(html`
          <${H2}>${t('The exam favourite: two items', 'محبوب الامتحانات: قطعتين')}</${H2}>
          <${P} small=${true}>${X('A process gives <b>0.1</b> defective items. Two items are chosen. Good = 0.9.', 'خط إنتاج بيطلع <b>0.1</b> معيب. واخترنا قطعتين. السليم = 0.9.')}</${P}>
          <${TB} head=${true} cols="1fr 1.35fr .5fr" rows=${[[t('Event', 'الحدث'), t('Work', 'الحل'), 'P'], [t('both good', 'الاتنين سليم'), b('0.9 × 0.9'), f3(.9 * .9)], [t('both defective', 'الاتنين معيب'), b('0.1 × 0.1'), f3(.1 * .1)], [t('exactly one good', 'واحدة بس سليمة'), b('2 × 0.9 × 0.1'), f3(2 * .9 * .1)], [t('at least one good', 'عبارة at least one سليمة'), b('1 − 0.01'), f3(1 - .1 * .1)]]} />
          <${P} small=${true}>${X(`Check: ${f3(.81)} + ${f3(.18)} + ${f3(.01)} = ${f3(.81 + .18 + .01)}. Why the 2? Good then defective, or defective then good.`, 'مراجعة: ' + b(`0.81 + 0.18 + 0.01 = ${f3(.81 + .18 + .01)}`) + '. وليه 2؟ سليم وبعده معيب، أو معيب وبعده سليم.')}</${P}>
          <${Box} kind="watch">${S('"<b>Exactly</b> one" is 0.18. "<b>At least</b> one" is 0.99. The final gave you 0.18 for "at least one": <b>False</b>.', 'عبارة "<b>exactly</b> one" بـ 0.18. وعبارة "<b>at least</b> one" بـ 0.99. الفاينل كتبلك 0.18 مع "at least one": <b>False</b>.')}</${Box}>`),

        page(html`${exam(rq('r-def2', 2, /^Twoormoreeventsaresaidtobe/, /^60percentofthemembers/))}`),
        page(html`${exam(rq('r-def3', 2, /itemswillbothbenon-defective/, /itemswillbothbedefective/, /^Theoverallproportion.*Atleastoneoftwo/))}`),

        page(html`
          <${H2}>${t('Test: are they independent?', 'اختبار: مستقلين ولا لأ؟')}</${H2}>
          ${ex(null, [t('Compare ' + tex`P(A\cap B)` + ' with ' + tex`P(A)P(B)` + '. Equal: independent.', 'قارن ' + tex`P(A\cap B)` + ' بـ ' + tex`P(A)P(B)` + '. متساويين: independent.')], true)}
          ${ex(t('The blood table', 'جدول الدم'), [t('P(A | male) = ' + D3(30, 67) + ', and P(A) = ' + D3(45, 100) + '. Close, but not equal: <b>not exactly</b> independent.', 'عندنا ' + b('P(A|male) = ' + D3(30, 67)) + ' و ' + b('P(A) = ' + D3(45, 100)) + '. قريبين بس مش متساويين: <b>مش بالظبط</b> independent.')])}
          <${TB} head=${true} cols=".8fr 1.1fr 1.2fr" rows=${[['', t('Mutually exclusive', 'الـ mutually exclusive'), t('Independent', 'الـ independent')], [t('Meaning', 'المعنى'), t('cannot occur together', 'مايحصلوش سوا'), t('no effect on each other', 'مافيش تأثير')], ['A and B', '0', b('P(A) × P(B)')], ['A or B', b('P(A) + P(B)'), b('P(A) + P(B) − P(A)P(B)')], [t('Example', 'مثال'), t('jack and ace, one card', 'كارت واحد: jack و ace'), t('two different dice', 'زهرين مختلفين')]]} />
          <${P} small=${true}>${X('If both probabilities are above 0, mutually exclusive events are <b>dependent</b>: when one occurs, the other becomes impossible ‡.', 'لو الاحتمالين أكبر من صفر، الـ mutually exclusive يبقوا <b>dependent</b>: لما واحد يحصل، التاني بيبقى مستحيل ‡.')}</${P}>`),

        page(html`
          <${Fireside} sub=${t('Exclusive and Independent (ours)', 'الليلة: exclusive و independent. (حوار من عندنا.)')} />
          <${Chat} names=${['Exclusive', 'Independent']} lines=${A ? [[0, 'لو أنا هنا، التاني <b>مستحيل</b> ييجي.'], [1, 'وأنا مايهمنيش التاني جه ولا لأ.'], [0, 'يعني إحنا زي بعض؟'], [1, 'عكس بعض! إنت بتأثر عليه <b>أقوى</b> تأثير.'], [0, 'صح. المشترك عندي <b>صفر</b>.'], [1, 'وعندي أنا <b>حاصل ضرب</b>.']] : [[0, 'If I am here, the other one <b>cannot</b> come.'], [1, 'I do not care if they came.'], [0, 'So we are the same?'], [1, 'No! You have the <b>strongest</b> effect.'], [0, 'True. My common part is <b>0</b>.'], [1, 'And mine is a <b>product</b>.']]} />
          <${Box} kind="exam" title=${t('Practice (ours)', 'تدريب من عندنا')}>${own('o-ind', [2], /^P\(A\)=0\.6,P\(B\)=0\.5/)}</${Box}>`),

        page(html`<${Box} kind="pencil" title=${t('Which one? (ours)', 'أنهي واحد؟ (من عندنا)')}>
          <${Sort} id="s-ei" bins=${[['ME', 'mutually exclusive'], ['IN', 'independent']]} items=${[[t('one die: 2, and 5', 'زهر واحد: 2 و 5'), 0], [t('two dice: first 2, second 5', 'زهرين: الأول 2 والتاني 5'), 1], [t('two tosses: H first, H second', 'رميتين: H وبعدها H'), 1], [t('one card: heart, and spade', 'كارت واحد: heart و spade'), 0]]} /></${Box}>
          <${Dumb} qa=${A ? [['في السحب مع الإرجاع، السحبتين إيه؟', 'مستقلين: الصندوق رجع زي ما كان.'], ['ومن غير إرجاع؟', 'يبقوا dependent: الصندوق اتغير.'], ['هو ' + b('P(A|B)') + ' ممكن يساوي ' + b('P(A)') + '؟', 'أيوه، وده معنى independent.']] : [['Two draws with replacement?', 'Independent: the box is back as it was.'], ['And without replacement?', 'Dependent: the box changed.'], ['Can P(A|B) equal P(A)?', 'Yes: that is what independent means.']]} />`),
        page(html`
          <${H1}>${t('Backwards: Bayes', 'بالعكس: Bayes')}</${H1}>
          <${Talk} who="cust">${X('Three machines make bullets. I hold a <b>defective</b> one. Which machine made it?', 'تلات ماكينات بيعملوا طلقات. معايا واحدة <b>معيبة</b>. مين عملها؟')}</${Talk}>
          <${P} small=${true}>${X('Use Bayes when:', 'استخدم Bayes لما:')}</${P}>
          <${UL} items=${A ? ['الحاجة ممكن تيجي من <b>كذا سبب</b> (ماكينات، عملات، صناديق، موظفين).', 'عارفين كل سبب بيدي النتيجة دي بنسبة كام.', 'النتيجة <b>حصلت خلاص</b>، وعايزين احتمال <b>السبب</b>.'] : ['Something can come from <b>several causes</b> (machines, coins, urns, officers).', 'We know how often each cause gives the result.', 'The result <b>has happened</b>, and we want the probability of a <b>cause</b>.']} />
          ${ex(t('Book definition', 'تعريف الكتاب'), [t('A formula that describes how to <b>update</b> the probabilities of hypotheses when given evidence.', 'قانون بيوصف إزاي <b>نحدّث</b> احتمالات الفروض لما ييجي دليل.'), texd`P(H|E)=\frac{P(E|H)}{P(E)}\,P(H)`, t('P(H): before the evidence. P(H|E): after it.', 'الـ ' + b('P(H)') + ' قبل الدليل، و ' + b('P(H|E)') + ' بعده.')], true)}`, t("Bayes' theorem", 'نظرية Bayes')),

        page(html`
          <${H2}>${t('The general form', 'الصورة العامة')}</${H2}>
          ${ex(null, [t('If ' + tex`B_1,\dots,B_m` + ' form a <b>partition</b> of the sample space:', 'لو ' + tex`B_1,\dots,B_m` + ' <b>مقسمين</b> الـ sample space كلها:'), texd`P(B_j|A)=\frac{P(A|B_j)P(B_j)}{\sum_i P(A|B_i)P(B_i)}`], true)}
          <${H2}>${t('In four steps', 'في أربع خطوات')}</${H2}>
          <${OL} items=${A ? ['سمّي الأحداث، واكتب احتمال كل <b>سبب</b>، واحتمال <b>النتيجة بشرط السبب</b>.', '<b>اضرب</b> كل اتنين.', '<b>اجمع</b> النواتج: ده الاحتمال الكلي للنتيجة.', '<b>اقسم</b> ناتج السبب المطلوب على المجموع.'] : ['Name the events. Write P(<b>cause</b>) and P(<b>result</b> | cause).', '<b>Multiply</b> each pair.', '<b>Add</b> the products: the total probability of the result.', '<b>Divide</b> the product of the wanted cause by the total.']} />
          <${Box} kind="relax">${S('Free check: the answers of all the causes add to <b>1</b>, and every answer lies between 0 and 1, because the top is one of the terms of the bottom.', 'مراجعة ببلاش: إجابات كل الأسباب مجموعها <b>1</b>، وكل إجابة بين 0 و 1، لأن البسط واحد من حدود المقام.')}</${Box}>`),

        page(html`
          <${P} small=${true}>${X('<b>Multiply</b> along a path, <b>add</b> between paths.', '<b>اضرب</b> على المسار، و <b>اجمع</b> بين المسارات.')}</${P}>
          <${Fig} name="st-tree" head=${t('The tree, branch by branch', 'الـ tree فرع فرع')} />`),

        page(html`
          <${H2}>${t('Example 1: a defective bullet', 'المثال 1: طلقة معيبة')}</${H2}>
          <${P} small=${true}>${X('Machines x, y, z of <b>equal capacities</b> produce defectives with probabilities 0.1, 0.2, 0.1. A bullet is defective. Did it come from x?', 'ماكينات x و y و z <b>بنفس القدرة</b>، ونسب المعيب 0.1 و 0.2 و 0.1. طلعت طلقة معيبة. احتمال إنها من x؟')}</${P}>
          <${BY} names=${['x', 'y', 'z']} p=${[1 / 3, 1 / 3, 1 / 3]} ps=${['1/3', '1/3', '1/3']} q=${[.1, .2, .1]} what="D" />
          ${ex(null, [texd`P(x|D)=\frac{\frac13(0.1)}{\frac13(0.1)+\frac13(0.2)+\frac13(0.1)}`, texd`=0.25`], true)}
          <${P} small=${true}>${X('"Equal capacities" means ' + tex`\frac13` + ' each. Then ' + tex`\frac13` + ' cancels:' + texd`\frac{0.1}{0.1+0.2+0.1}=0.25`, 'معنى "equal capacities" إن كل واحدة ' + tex`\frac13` + '. وساعتها ' + tex`\frac13` + ' بتروح:' + texd`\frac{0.1}{0.1+0.2+0.1}=0.25`)}</${P}>
          <${P} small=${true}>${X('The good bullets: 0.9, 0.8, 0.9. We do not need them here.', 'السليم: 0.9 و 0.8 و 0.9. مش محتاجينه هنا.')}</${P}>`, t('Examples 1 and 2', 'المثال 1 و 2')),

        page(html`
          <${H2}>${t('Example 2: which coin? (Sheet 1)', 'المثال 2: أنهي عملة؟ (Sheet 1)')}</${H2}>
          <${P} small=${true}>${X('3 coins look the same: one ideal, two biased with P(head) = ' + tex`\frac13` + ' and ' + tex`\frac23` + '. One is taken at random and tossed <b>twice</b>: two heads. Was it the ideal one?', 'تلات عملات شكل بعض: واحدة سليمة، واتنين مغشوشين احتمال الـ head فيهم ' + tex`\frac13` + ' و ' + tex`\frac23` + '. أخدنا واحدة ورميناها <b>مرتين</b>: طلعت head مرتين. احتمال إنها السليمة؟')}</${P}>
          ${ex(t('Two independent tosses: square it', 'رميتين مستقلين: ربّع'), [cal(tex`P(HH|1st)`, '1/2 × 1/2', 'c'), cal(tex`P(HH|2nd)`, '1/3 × 1/3', 'c'), cal(tex`P(HH|3rd)`, '2/3 × 2/3', 'c')])}
          ${ex(null, [texd`P(1st|HH)=\frac{\frac{1}{12}}{\frac{1}{12}+\frac{1}{27}+\frac{4}{27}}=\frac{9}{29}`, t('About ' + f3(9 / 29) + '. The others: ' + tex`\frac{4}{29}` + ' and ' + tex`\frac{16}{29}` + '.', 'حوالي ' + f3(9 / 29) + '. والباقي: ' + tex`\frac{4}{29}` + ' و ' + tex`\frac{16}{29}` + '.')], true)}
          <${Hand} red=${true}>${t('Got 1/3? You forgot to square: two tosses!', 'طلعلك تلت؟ يبقى نسيت تربّع: دول رميتين!')}</${Hand}>`),

        page(html`${exam(rq('r-b1', [4], /^Threemachinesx,y,andzofequal/, /^Thereare3coins/))}`),
        page(html`
          <${H2}>${t('Example 3: two loan officers', 'المثال 3: موظفين القروض')}</${H2}>
          <${P} small=${true}>${X('Sanger (S) handled 25% of the applications and Terry (T) 75%. Sanger: 32% rejected (R), 68% approved (A). Terry: 24% rejected, 76% approved. One application was <b>approved</b>. Was it Terry?', 'الموظف Sanger (S) خد 25% من الطلبات، و Terry (T) خد 75%. عند Sanger: 32% رفض (R) و 68% قبول (A). وعند Terry: 24% رفض و 76% قبول. طلب <b>اتقبل</b>. احتمال إنه Terry؟')}</${P}>
          <${BY} names=${['Terry', 'Sanger']} p=${[.75, .25]} q=${[.76, .68]} what="A" />
          ${ex(null, [texd`P(T|A)=\frac{(0.75)(0.76)}{(0.75)(0.76)+(0.25)(0.68)}`, cal('', '0.57 ÷ 0.74', 'd'), t('‡ The slide prints 0.7707, and "0.0.76" in the data.', '‡ السلايد كاتبة 0.7707، وكاتبة "0.0.76" في المعطيات.')], true)}`, t('Examples 3 and 4', 'المثال 3 و 4')),

        page(html`
          <${H2}>${t('And if it was rejected?', 'ولو الطلب اترفض؟')}</${H2}>
          <${P} small=${true}>${X('Choose the branch that matches the result: now 0.24 and 0.32.', 'اختار الفرع اللي يطابق النتيجة: دلوقتي 0.24 و 0.32.')}</${P}>
          <${BY} names=${['Terry', 'Sanger']} p=${[.75, .25]} q=${[.24, .32]} what="R" />
          ${ex(null, [cal(tex`P(T|R)`, '0.18 ÷ (0.18 + 0.08)', 'd', 3)], true)}
          <${Box} kind="watch">${S('Here the causes are <b>not</b> equally likely: 0.75 and 0.25 do <b>not</b> cancel, as the 1/3 did before.', 'هنا الأسباب <b>مش</b> متساوية: 0.75 و 0.25 <b>مابيروحوش</b> زي ما التلت راح قبل كده.')}</${Box}>
          <${Talk} who="dev">${X('Terry rejects <b>less</b> often than Sanger, but he handles three times the work. So he is still the likely one.', 'الموظف Terry بيرفض <b>أقل</b> من Sanger، بس بياخد 3 أضعاف الشغل. عشان كده لسه هو الأقرب.')}</${Talk}>`),

        page(html`
          <${P} small=${true}>${X('The same answers without any formula. The squares are out of 100:', 'نفس الإجابات من غير أي قانون. المربعات من 100:')}</${P}>
          <${Fig} name="st-hundred" head=${t('Just count the squares', 'عِد المربعات وبس')} />`),

        page(html`
          <${H2}>${t('Example 4: three urns, two balls', 'المثال 4: تلات صناديق وكورتين')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr 1fr 1fr .8fr" rows=${[['', t('white', 'أبيض'), t('black', 'أسود'), t('red', 'أحمر'), t('all', 'الكل')], ...[[1, 2, 3], [2, 1, 1], [4, 5, 3]].map((u, i) => ['Urn ' + (i + 1), ...u.map(String), String(u[0] + u[1] + u[2])])]} />
          <${P} small=${true}>${X('One urn at random, <b>two balls</b>: they are white and red (event A). Did they come from urn 2 <b>or</b> 3?', 'صندوق عشوائي، وسحبنا <b>كورتين</b>: طلعوا أبيض وأحمر (الحدث A). احتمال إنهم من صندوق 2 <b>أو</b> 3؟')}</${P}>
          ${ex(t('Order not stated: take both orders', 'الترتيب مش مذكور: خد الترتيبين'), [cal(tex`P(A|U_1)`, '1/6 × 3/5 + 3/6 × 1/5', 'r'), cal(tex`P(A|U_2)`, '2/4 × 1/3 + 1/4 × 2/3', 'r'), cal(tex`P(A|U_3)`, '4/12 × 3/11 + 3/12 × 4/11', 'r')], true)}
          <${Hand}>${t('White then red, plus red then white. No replacement.', 'أبيض بعده أحمر، زائد أحمر بعده أبيض. ومن غير إرجاع.')}</${Hand}>`),

        page(html`
          ${ex(t('Every urn has 1/3', 'كل صندوق احتماله 1/3'), [texd`P(U_2|A)=\frac{\frac13\cdot\frac13}{\frac13\cdot\frac15+\frac13\cdot\frac13+\frac13\cdot\frac{2}{11}}`, cal('', '55/118', 'd', 3)], true)}
          ${ex(t('Do not stop here ‡', 'ماتقفش هنا ‡'), [t('The solved sheet stops, but the question says urn 2 <b>or</b> 3. ' + tex`P(U_3|A)=\frac{30}{118}` + ', and the urns are mutually exclusive, so add:', 'الحل المطبوع وقف هنا، بس السؤال طالب 2 <b>أو</b> 3. و ' + tex`P(U_3|A)=\frac{30}{118}` + '، والصناديق متنافية، فاجمع:'), cal('', '55/118 + 30/118', 'cd', 3), t('Check:', 'مراجعة:') + cal('1 − P(U1|A) = ', '1 - 33/118', 'c')], true)}
          <${Talk} who="lens">${X('Read the last line of the question twice. "Or" was there all the time.', 'اقرا آخر سطر في السؤال مرتين. كلمة "or" كانت موجودة من الأول.')}</${Talk}>`),

        page(html`${exam(rq('r-b2', [4], /^Ofallloanapplications/, /^Urn1:1white/))}`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, Summer Final 2022/2023 (13 points)', 'مقالي، الفاينل الصيفي 2022/2023 (13 درجة)')}>${S('U1: 2 red, 1 green. U2: 1 red, 2 green. An urn is chosen at random, then two balls. The <b>first is red and the second is green</b>. Probability that it was U1?', 'صندوق U1 فيه 2 أحمر و 1 أخضر. و U2 فيه 1 أحمر و 2 أخضر. اخترنا صندوق عشوائي وسحبنا كورتين: <b>الأولى حمرا والتانية خضرا</b>. احتمال إنه U1؟')}
          <${Gap} h=${6} /><${Reveal} id="w-urn">${ex(null, [t('The order is stated: <b>one order only</b>.', 'الترتيب مذكور: <b>ترتيب واحد بس</b>.'), cal(tex`P(A|U_1)`, '2/3 × 1/2', 'r'), cal(tex`P(A|U_2)`, '1/3 × 2/2', 'r'), cal(tex`P(A)`, '1/2 × 1/3 + 1/2 × 1/3', 'r'), texd`P(U_1|A)=\frac{\frac12\cdot\frac13}{\frac13}=\frac12`], true)}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('When P(E) is a gift', 'لما المقام يبقى هدية')}</${H1}>
          <${P} small=${true}>${X('If the question gives ' + tex`P(E)` + ' directly, no tree is needed:' + texd`P(H|E)=\frac{P(E|H)\,P(H)}{P(E)}`, 'لو السؤال مدّيك ' + tex`P(E)` + ' جاهز، مش محتاج tree:' + texd`P(H|E)=\frac{P(E|H)\,P(H)}{P(E)}`)}</${P}>
          ${ex(t('King, given a face card', 'كارت king بشرط إنه face'), [t('Every king is a face card, so ' + tex`P(Face|King)=1` + '. And ' + tex`P(King)=\frac{1}{13}` + ', ' + tex`P(Face)=\frac{3}{13}` + ':', 'كل king هو face، يبقى ' + tex`P(Face|King)=1` + '. و ' + tex`P(King)=\frac{1}{13}` + ' و ' + tex`P(Face)=\frac{3}{13}` + ':'), cal('', '1 × 1/13 ÷ 3/13', 'r')])}
          ${ex(t('Fire and smoke', 'الحريق والدخان'), [t('Dangerous fires are rare (1%), smoke is fairly common (10%), and 90% of dangerous fires make smoke:', 'الحريق الخطير نادر (1%)، والدخان منتشر (10%)، و 90% من الحرايق دي بتعمل دخان:'), cal('', '0.90 × 0.01 ÷ 0.10', 'd'), t('Only 9%, although 90% of fires make smoke.', 'يعني 9% بس، مع إن 90% من الحرايق بتعمل دخان.')], true)}`, t('When the total is given', 'لما المجموع معطى')),

        page(html`
          ${ex(t('Picnic: rain or not?', 'الرحلة: هتمطر؟'), [t('50% of rainy days start cloudy. 40% of days start cloudy. 10% of days are rainy (3 of 30). This morning is cloudy.', 'عندنا 50% من أيام المطر بتبدأ بسحاب. و 40% من الأيام بتبدأ بسحاب. و 10% من الأيام مطر (3 من 30). والنهارده سحاب.'), cal('', '0.5 × 0.1 ÷ 0.4', 'd')], true)}
          ${exam(rq('r-b3', [4], /^Dangerousfiresarerare/, /^50%ofallrainydays/), fromBook)}`),
        page(html`
          <${H1}>${t('The most likely cause', 'أكتر سبب محتمل')}</${H1}>
          <${Box} kind="pencil" title=${t('Written, Final 2023/2024', 'مقالي، فاينل 2023/2024')}>${S('Printer problems: hardware 0.01, software 0.06, other 0.03. P(failure | each): 0.9, 0.2, 0.5. A printer failed. What is the most likely cause?', 'مشاكل الطابعة: hardware 0.01 و software 0.06 و other 0.03. واحتمال العطل مع كل واحدة: 0.9 و 0.2 و 0.5. الطابعة عطلت. إيه أكتر سبب محتمل؟')}
          <${Gap} h=${6} /><${Reveal} id="w-print"><${BY} names=${['Hardware', 'Software', 'Other']} p=${[.01, .06, .03]} q=${[.9, .2, .5]} what="F" /><${Gap} h=${6} /><${P} small=${true}>${X('Same bottom for all: the <b>largest product</b> wins: <b>other</b>.', '<b>أكبر ناتج ضرب</b> بيكسب: <b>other</b>.')}</${P}></${Reveal}></${Box}>
          <${Box} kind="watch">${S('Not the largest rate (hardware, 0.9). Not the most common (software, 0.06). <b>Multiply first.</b>', 'مش الأعلى نسبة، ومش الأكتر انتشارًا. <b>اضرب الأول.</b>')}</${Box}>`, t('Exam types', 'أشكال الامتحان')),

        page(html`
          <${H2}>${t('Two boxes (Final 2022/2023 BS212)', 'صندوقين (فاينل 2022/2023 كود BS212)')}</${H2}>
          <${P} small=${true}>${X('Box A: one <b>penny</b> and one <b>dime</b>. Box B: two dimes. A random box, then a random coin.', 'صندوق A فيه <b>penny</b> و <b>dime</b>. وصندوق B فيه 2 dime. صندوق عشوائي، وبعده عملة عشوائية.')}</${P}>
          ${ex(t('With the tree: read it', 'مع اتجاه الـ tree: اقراها على طول'), [texd`P(D|A)=\frac12`])}
          ${ex(t('Back along the tree: Bayes', 'عكس الـ tree: يبقى Bayes'), [texd`P(A|D)=\frac{\frac12\cdot\frac12}{\frac12\cdot\frac12+\frac12\cdot1}=\frac13`, t(tex`P(A|P)=1` + ': only box A has a penny.', 'أما ' + tex`P(A|P)=1` + ' لأن الـ penny في A بس.')], true)}
          <${TB} cols="1fr 1.5fr" rows=${[[b('P(D|A)'), t('cause → result', 'من السبب للنتيجة')], [b('P(A|D)'), t('result → cause', 'من النتيجة للسبب')]]} />
          <${Hand}>${t('First question: which direction is it?', 'أول سؤال: الاتجاه أنهي؟')}</${Hand}>`),

        page(html`${exam(rq('r-box', 2, /IfboxAisselectedinthefirststep/, /Ifadime\(D\)isselectedinthesecond/, /Ifapenny\(P\)isselectedinthesecond/))}`),

        page(html`<${Box} kind="exam" title=${t('Practice (ours)', 'تدريب من عندنا')}>${own('o-tot', [4], /^Machine1makes60%/)}</${Box}>
          <${Dumb} qa=${A ? [['إمتى أستخدم Bayes وإمتى أستخدم المجموع بس؟', 'المجموع هو احتمال <b>النتيجة</b>. و Bayes يكمّل ويقسم عشان يجيب <b>السبب</b>.'], ['ولو الإجابات مجموعها مش 1؟', 'فيه ناتج ضرب غلط أو سبب ناسيه.']] : [['When do I need only the total, not Bayes?', 'The total is the probability of the <b>result</b>. Bayes goes on and divides, to find the <b>cause</b>.'], ['What if my answers do not add to 1?', 'A product is wrong, or a cause is missing.']]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, Midterm 2022/2023, both models', 'مقالي، ميدترم 2022/2023، النموذجين')}>${X(texd`P(A_1)=0.2,\quad P(A_2)=0.5` + texd`P(B|A_1)=0.45,\ P(B|A_2)=0.55` + 'Model A: find ' + tex`P(A_1|B)` + '. Model B: find ' + tex`P(A_2|B)` + '.', texd`P(A_1)=0.2,\quad P(A_2)=0.5` + texd`P(B|A_1)=0.45,\ P(B|A_2)=0.55` + 'نموذج A طلب ' + tex`P(A_1|B)` + '، ونموذج B طلب ' + tex`P(A_2|B)` + '.')}
          <${Gap} h=${6} /><${Reveal} id="w-mid">${ex(null, [cal(tex`P(B)`, '0.45 × 0.2 + 0.55 × 0.5'), cal(tex`P(A_1|B)`, '0.09 ÷ 0.365', 'd'), cal(tex`P(A_2|B)`, '0.275 ÷ 0.365', 'd')], true)}</${Reveal}></${Box}>
          <${Box} kind="watch">${S('0.2 + 0.5 is not 1. Write one line in the exam: "we take B as coming only from A1 and A2".', 'مجموع ' + b('0.2 + 0.5') + ' مش 1. اكتب سطر في الامتحان: هنعتبر إن B بييجي من A1 و A2 بس.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Match the question to the tool (ours)', 'وصّل السؤال بالأداة (من عندنا)')}>
          <${Match} id="m-tool" left=${[t('two balls, both red', 'كورتين والاتنين حمر'), t('a table, "given male"', 'جدول، وبشرط ذكر'), t('it is defective: which machine?', 'طلعت معيبة: أنهي ماكينة؟'), t('two items, independent', 'قطعتين مستقلين')]} right=${[t('cell ÷ total of that row', 'الخانة على مجموع الصف'), 'Bayes', tex`P(A)\,P(B)`, tex`P(A)\,P(B|A)`]} answer=${[3, 0, 1, 2]} /></${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'القانون: المشترك على <b>اللي بعد الشرطة</b>.', 'بالعد: صغّر الـ sample space وعِد من الأول.', 'في الجدول: الخانة على مجموع الصف أو العمود <b>المعروف</b>.', 'خد بالك: ' + b('P(A|B)') + ' مش هي ' + b('P(B|A)') + '.', 'قاعدة الضرب: ' + tex`P(A\cap B)=P(B|A)P(A)` + '. ومن غير إرجاع الإجمالي بينقص واحد.', 'الـ independent: ' + tex`P(A\cap B)=P(A)P(B)` + '. والـ mutually exclusive: المشترك صفر.', 'نظرية Bayes: اكتب، اضرب، اجمع، اقسم. والإجابات مجموعها 1.', 'الأسباب متساوية؟ احتمالها بيروح. مش متساوية؟ سيبه.', 'كورتين والترتيب مش مذكور: خد الترتيبين.', 'أكتر سبب محتمل هو صاحب <b>أكبر ناتج ضرب</b>.'
          ] : [
            'The formula: joint over <b>what is after the bar</b>.', 'Counting: shrink the sample space, then count again.', 'Table: the cell over the total of the <b>known</b> row or column.', 'P(A|B) is not P(B|A).', 'Multiplication: ' + tex`P(A\cap B)=P(B|A)P(A)` + '. Without replacement the total drops by 1.', 'Independent: ' + tex`P(A\cap B)=P(A)P(B)` + '. Mutually exclusive: the common part is 0.', 'Bayes: write, multiply, add, divide. All the answers add to 1.', 'Equally likely causes cancel. Others do not.', 'Two balls, order not stated: take both orders.', 'The most likely cause has the <b>largest product</b>.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can reason backwards now', 'دلوقتي تعرف ترجع للسبب')}</${H1}>
            <${P}>${t('From the news to the cause, with a number.', 'من النتيجة للسبب، وبالأرقام.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
