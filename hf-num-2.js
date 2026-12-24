// Head First chapter for Numerical Analysis Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The Jacobi iterative method: the two assumptions, solving for the diagonal unknown, the formula with old values only, the first example, the exam system, the matrix form,
// the algorithm, the stopping tests, Example 1, the order of the equations, the solved exercises and Sheet 1. Every iteration table is computed here in full precision; analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num2')) {
    const s = document.createElement('style'); s.id = 'hf-css-num2';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-num2-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-num2-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-num2-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num2-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num2-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num2-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num2-ex > p, .hf-ar .hf-num2-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num2-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-num2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-num2-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-num2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num2-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:n2; }
.hfb .hf-num2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n2; }
.hfb .hf-num2-ol li::before{ content:counter(n2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num2-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num2-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-num2-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-num2-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-num2-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-num2-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-num2-rp .tf .os{ margin:0; }
.hfb .hf-num2-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-num2-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num2-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num2-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-num2-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hfp math .tml-right{ text-align:right; } .hfb .hfp math .tml-left{ text-align:left; } .hfb .hfp math mtable{ margin:0 auto; }
.hfb .hf-num2-it{ direction:ltr; display:grid; gap:2px; font-variant-numeric:tabular-nums; } .hfb .hf-num2-it > span{ font:500 13.5px/1.35 var(--body); padding:2px 1px; text-align:center; background:var(--hf-grey); color:var(--ink); border-radius:3px; white-space:nowrap; } .hfb .hf-num2-it > span.h{ background:var(--hf-line); color:var(--paper); font-weight:800; } .hfb .hf-num2-it > span.k{ font-weight:800; background:var(--hf-grey2); } .hfb .hf-num2-it > span.hi{ background:color-mix(in srgb, var(--ok) 20%, var(--paper)); font-weight:700; }
.hfb .hf-num2-it sub, .hfb .hf-num2-fl sub, .hfb .hf-num2-fl sup{ font-size:.72em; line-height:0; }
.hfb .hf-num2-fl{ direction:ltr; display:grid; gap:5px; } .hfb .hf-num2-fl .r{ display:grid; grid-template-columns:62px minmax(0,1fr) 92px; gap:8px; align-items:center; font:600 14.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-num2-fl input{ width:100%; min-width:0; box-sizing:border-box; min-height:34px; padding:3px 8px; font:600 16px/1.2 var(--body); border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); text-align:center; } .hfb .hf-num2-fl input.ok{ border-color:var(--ok); } .hfb .hf-num2-fl input.no{ border-color:var(--hf-red); } .hfb .hf-num2-fl .m{ font:700 13.5px/1.2 var(--body); } .hfb .hf-num2-fl .m.ok{ color:var(--ok); } .hfb .hf-num2-fl .m.no{ color:var(--hf-red); }
.hfb .hf-num2-lp{ direction:ltr; display:grid; grid-template-columns:1fr 18px 1fr 18px 1fr; gap:3px; align-items:center; text-align:center; font:700 13.5px/1.25 var(--body); color:var(--ink); } .hf-ar .hf-num2-lp{ font-family:"IBM Plex Sans Arabic", var(--body); } .hfb .hf-num2-lp > div{ border:1.8px solid var(--hf-line); border-radius:9px; padding:8px 3px; background:var(--paper); } .hfb .hf-num2-lp > i{ font-style:normal; color:var(--hf-red); font-size:18px; } .hfb .hf-num2-lp > p{ grid-column:1 / -1; margin:2px 0 0; color:var(--hf-red); font:inherit; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num2-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-num2-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-num2-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  /* the systems and the method: every table on the pages is computed from these */
  const SY = {
    s1: { A: [[5, -2, 3], [-3, 9, 1], [2, -1, -7]], b: [-1, 2, 3], d: 3 }, ex: { A: [[4, -1, 0], [-1, 4, -1], [0, -1, 4]], b: [3, 2, 3], d: 3 },
    e1: { A: [[10, -1, 2, 0], [-1, 11, -1, 3], [2, -1, 10, -1], [0, 3, -1, 8]], b: [6, 25, -11, 15], d: 4 }, so: { A: [[3, -1, 1], [3, 6, 2], [3, 3, 7]], b: [1, 0, 4], d: 6 },
    c4: { A: [[4, 1, -1, 1], [1, 4, -1, -1], [-1, -1, 5, 1], [1, -1, 1, 3]], b: [-2, -1, 0, 1], d: 4 }, i: { A: [[4, 2, -2], [1, -3, -1], [3, -1, 4]], b: [0, 7, 5], d: 4 },
    iii: { A: [[6, 2, -1], [1, 5, 1], [2, 1, 4]], b: [4, 3, 27], d: 4, v: ['x', 'y', 'z'] }, or: { A: [[1, 8, 2], [2, -1, 7], [9, 1, -1]], b: [11, 8, 9], d: 0 } };
  const run = (S, n) => { const R = [S.b.map(() => 0)]; for (let k = 0; k < n; k++) R.push(S.A.map((r, i) => (S.b[i] - r.reduce((s, a, j) => j === i ? s : s + a * R[k][j], 0)) / r[i])); return R; };
  const fx = (v, d) => { const s = v.toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
  // the table of iterations: rows from..to, one column per unknown; hi = highlighted rows
  const It = ({ s, from = 0, to, hi = [], d }) => { const S = SY[s], R = run(S, to), rows = []; for (let k = from; k <= to; k++) rows.push(k);
    return html`<div className="hf-num2-it hf-in" style=${{ gridTemplateColumns: `28px repeat(${S.b.length}, minmax(0,1fr))` }}><span className="h">k</span>${S.b.map((_, j) => html`<span key=${'h' + j} className="h">${S.v ? S.v[j] : html`x<sub>${j + 1}</sub>`}</span>`)}
      ${rows.map(k => [html`<span key=${k} className="k">${k}</span>`, ...R[k].map((v, j) => html`<span key=${k + '-' + j} className=${hi.includes(k) ? 'hi' : ''}>${fx(v, d == null ? S.d : d)}</span>`)])}</div>`; };
  // type your own iteration: numbers or fractions such as -3/7, checked against the computed row
  const read = s => { const m = /^([+-]?\d*\.?\d+)(?:\/(\d*\.?\d+))?$/.exec(String(s).replace(/[−–]/g, '-').replace(/,/g, '.').replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/٫/g, '.').replace(/\s/g, '')); return m ? m[1] / (m[2] || 1) : NaN; };
  function Fill({ id, s, k }) {
    const ar = useAr(), S = SY[s], row = run(S, k)[k], [v, setV] = H.K.useSlot(id, {}), [c, setC] = H.K.useSlot(id + ':c', false), good = row.map((a, j) => Math.abs(read(v[j]) - a) <= .6 * 10 ** -S.d);
    return html`<div className="hf-num2-fl hf-in">${row.map((a, j) => html`<label key=${j} className="r"><span>x<sub>${j + 1}</sub><sup>(${k})</sup> =</span><input type="text" autoComplete="off" value=${v[j] || ''} aria-label=${`x${j + 1} in iteration ${k}`} className=${c && v[j] ? good[j] ? 'ok' : 'no' : ''} onInput=${e => { setV(Object.assign({}, v, { [j]: e.target.value })); setC(false); }} onChange=${() => {}} />
        <span className=${'m ' + (good[j] ? 'ok' : 'no')}>${c && v[j] ? good[j] ? '✓' : '✗ ' + fx(a, S.d) : ''}</span></label>`)}
      <div className="hf-row"><button className="hf-btn solid" disabled=${!Object.values(v).some(Boolean)} onClick=${() => setC(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(Object.fromEntries(row.map((a, j) => [j, fx(a, S.d)]))); setC(true); }}>${ar ? 'ورّيني الإجابة' : 'Show me'}</button></div></div>`;
  }

  H.chapters.num[2] = {
    title: 'Jacobi Iterative Method', kicker: 'Chapter 2', run: 'guess, improve, repeat',
    ar: { title: 'طريقة Jacobi التكرارية', kicker: 'الفصل 2', run: 'خمّن وحسّن وكرّر' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Code, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[2]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      // several questions of the doctors about one system: the system is printed once above them, each question keeps its own choices, source and reasons
      const same = (id, sys, cols, ...qs) => html`${T(sys)}<${Rapid} id=${id} cols=${cols} qs=${qs.map(([re, en]) => { const g = get(re); return g && [Object.assign({}, g[0], { q: en }), g[1]]; }).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      // the systems of the lecture, the papers and the sheet, as display maths
      const sysS1 = texd`\begin{aligned}5x_1-2x_2+3x_3&=-1\\-3x_1+9x_2+x_3&=2\\2x_1-x_2-7x_3&=3\end{aligned}`;
      const sysEx = texd`\begin{aligned}4x_1-x_2&=3\\-x_1+4x_2-x_3&=2\\-x_2+4x_3&=3\end{aligned}`;
      const sysE1 = texd`\begin{aligned}10x_1-x_2+2x_3&=6\\-x_1+11x_2-x_3+3x_4&=25\\2x_1-x_2+10x_3-x_4&=-11\\3x_2-x_3+8x_4&=15\end{aligned}`;
      const formula = texd`x_i^{(k)}=\frac{1}{a_{ii}}\left[b_i-\sum_{j\ne i}a_{ij}x_j^{(k-1)}\right]`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You must guess a number, and after each guess a friend tells you a <b>better</b> one, computed from yours. When do you stop asking?', 'بتخمّن رقم، وبعد كل تخمين صاحبك بيحسبلك من رقمك رقم <b>أحسن</b>. هتبطّل تسأله إمتى؟')}</${Box}>
          <${P} small=${true}>${X('When the new number is the same as the old one. That is this whole chapter: guess, improve, compare, stop. (Our picture of it, not the slides\'.)', 'لما الرقم الجديد يطلع زي القديم. وده الفصل كله: خمّن، حسّن، قارن، اقف. (التشبيه من عندنا مش من السلايدز.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint of the slides, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Keep a calculator next to you.', 'خلي الآلة الحاسبة جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>طريقة Jacobi` : html`Chapter two<br/>The Jacobi method`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Guess. Improve. Repeat.', 'خمّن. حسّن. كرّر.')}</${H1}></div>
          <${Talk} who="dev">${X('Three equations, three unknowns. I start with zeros? They are <b>wrong</b>!', 'تلات معادلات وتلات مجاهيل، وأبدأ بأصفار؟ ما هي <b>غلط</b>!')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Of course. But every row of mine is <b>less wrong</b> than the row before.', 'طبعًا غلط. بس كل صف عندي <b>أقل غلطًا</b> من اللي قبله.')}</${Talk}>
          <div className="hf-num2-lp hf-in"><div>${t('old values', 'القيم القديمة')}</div><i>→</i><div>${t('formula', 'القانون')}</div><i>→</i><div>${t('new values', 'القيم الجديدة')}</div><p>↺ ${t('the new become the old', 'الجديدة بتبقى هي القديمة')}</p></div>
          <${Hand} arrow="up">${t('One trip round this loop is one iteration.', 'كل لفة هنا اسمها iteration.')}</${Hand}>`, t('Direct and iterative', 'مباشرة وتكرارية')),

        page(html`
          <${H1}>${t('Two ways to solve Ax = b', 'طريقتين لحل النظام')}</${H1}>
          <${P} small=${true}>${X('<b>The problem:</b> a <b>system of linear equations</b> ' + tex`Ax=b` + ', n equations in n unknowns.', '<b>المطلوب:</b> نحل <b>نظام معادلات خطية</b> ' + tex`Ax=b` + '، عدد المعادلات قد عدد المجاهيل.')}</${P}>
          ${ex(t('Direct method', 'الطريقة المباشرة'), [t('For example Gaussian elimination. A <b>fixed number of steps</b>, then the solution.', 'مثالها Gaussian elimination. <b>عدد خطوات ثابت</b> وبعدها الحل.'), t('The course book warns: for a large set of equations it is <b>prone to large round-off errors</b>.', 'كتاب المادة بيحذّر: مع النظم الكبيرة <b>معرضة لأخطاء تقريب كبيرة</b>.')])}
          ${ex(t('Iterative method', 'الطريقة التكرارية'), [t('Start from a guess, put it in a formula, get a better approximation, repeat <b>until the values stop changing</b>.', 'نبدأ بتخمين، نعوض في قانون، يطلع تقريب أحسن، ونكرر <b>لحد ما القيم تثبت</b>.'), t('Book: it gives <b>control of the round-off error</b>, and a good first guess makes it faster.', 'الكتاب: بتخلينا <b>نتحكم في خطأ التقريب</b>، والتخمين الكويس في الأول بيسرعها.')], true)}
          <${Hand}>${t('This course: Jacobi now, Gauss-Seidel in Lecture 3.', 'عندنا Jacobi دلوقتي، و Gauss-Seidel في المحاضرة 3.')}</${Hand}>`),

        page(html`
          <${Box} kind="watch">${S('Jacobi is for <b>linear systems</b>. It does not find roots of non-linear equations, eigenvalues or integrals. All three are wrong options here:', 'طريقة Jacobi للنظم <b>الخطية</b> بس. مش بتجيب جذور معادلة غير خطية ولا eigenvalues ولا تكامل. والتلاتة دول اختيارات غلط هنا:')}</${Box}>
          ${exam(mq('q-purpose', /mainpurpose/))}`),

        page(html`
          <${H1}>${t('Two assumptions', 'شرطين قبل ما نبدأ')}</${H1}>
          <${P} small=${true}>${X('The system is written like this:', 'النظام مكتوب كده:')}${X(texd`\begin{aligned}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n&=b_1\\a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n&=b_2\\\vdots\quad&\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{nn}x_n&=b_n\end{aligned}`, texd`\begin{aligned}a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n&=b_1\\a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n&=b_2\\\vdots\quad&\\a_{n1}x_1+a_{n2}x_2+\cdots+a_{nn}x_n&=b_n\end{aligned}`)}</${P}>
          <${Def}>${X('<b>1.</b> The system has a <b>unique solution</b>.<br/><b>2.</b> The coefficient matrix A has <b>no zeros on its main diagonal</b>: ' + tex`a_{11},a_{22},\dots,a_{nn}` + ' are nonzero.', 'الشرط <b>الأول:</b> النظام له <b>حل وحيد</b>.<br/>الشرط <b>التاني:</b> مفيش <b>أصفار على القطر الرئيسي</b> للمصفوفة A، يعني ' + tex`a_{11},a_{22},\dots,a_{nn}` + ' كلهم مش صفر.')}</${Def}>
          <${P} small=${true}>${X('In ' + tex`a_{ij}` + ', i is the equation (row) and j is the unknown (column).', 'في ' + tex`a_{ij}` + ' الرقم i هو المعادلة (الصف)، و j هو المجهول (العمود).')}</${P}>
          <${Talk} who="lens">${X('"State the two assumptions" is a full question. Learn both.', 'سؤال "اذكر الشرطين" سؤال كامل لوحده. احفظ الاتنين.')}</${Talk}>`, t('Two assumptions', 'الشرطين')),

        page(html`
          <${Dumb} qa=${A ? [['ليه ممنوع الصفر على القطر؟', 'لأننا بنقسم المعادلة رقم i على ' + tex`a_{ii}` + '. لو صفر يبقى قسمة على صفر.'], ['طب لو لقيت صفر على القطر؟', 'غيّر <b>ترتيب المعادلات</b> الأول. الحل مش هيتغير.']] : [['Why no zero on the diagonal?', 'Equation i is divided by ' + tex`a_{ii}` + '. A zero there means division by zero.'], ['And if I find a zero there?', 'Change the <b>order of the equations</b> first. The solution stays the same.']]} />
          <${Box} kind="pencil">${S('These are the diagonals of three systems with a unique solution. Can Jacobi start as they are?', 'دي أقطار 3 أنظمة ليها حل وحيد. ينفع نبدأ بيها زي ما هي؟')}<${Gap} h=${4} />
            <${Sort} id="s-diag" bins=${[[t('yes', 'ينفع'), t('Jacobi can start', 'ينفع نبدأ')], [t('swap', 'بدّل'), t('swap the equations first', 'بدّل المعادلات الأول')]]} items=${[[b('5, 9, −7'), 0], [b('4, 0, 3'), 1], [b('10, 11, 10, 8'), 0]]} /></${Box}>`),

        page(html`
          <${H1}>${t('Every equation has one job', 'كل معادلة ليها شغلانة')}</${H1}>
          <${P} small=${true}>${X('Equation 1 gives ' + tex`x_1` + ', equation 2 gives ' + tex`x_2` + ', and so on: each is solved for its <b>diagonal unknown</b>.', 'المعادلة الأولى بتطلع ' + tex`x_1` + ' والتانية ' + tex`x_2` + ' وهكذا: كل معادلة بنحلها لـ <b>مجهول القطر</b>.')}</${P}>
          <${Def}>${X('<b>The rewritten equations</b>' + texd`x_1=\tfrac{1}{a_{11}}(b_1-a_{12}x_2-\cdots-a_{1n}x_n)` + texd`x_2=\tfrac{1}{a_{22}}(b_2-a_{21}x_1-\cdots-a_{2n}x_n)` + texd`\vdots` + texd`x_n=\tfrac{1}{a_{nn}}(b_n-a_{n1}x_1-\cdots-a_{n,n-1}x_{n-1})`, '<b>المعادلات بعد إعادة الكتابة</b>' + texd`x_1=\tfrac{1}{a_{11}}(b_1-a_{12}x_2-\cdots-a_{1n}x_n)` + texd`x_2=\tfrac{1}{a_{22}}(b_2-a_{21}x_1-\cdots-a_{2n}x_n)` + texd`\vdots` + texd`x_n=\tfrac{1}{a_{nn}}(b_n-a_{n1}x_1-\cdots-a_{n,n-1}x_{n-1})`)}</${Def}>
          <${Hand}>${t('Right side, minus the other terms, all over the diagonal.', 'الطرف اليمين ناقص باقي الحدود، والكل على القطر.')}</${Hand}>`, t('Rewrite the equations', 'إعادة الكتابة')),

        page(html`<${Fig} name="nu-2-rewrite" head=${t('One equation becomes one formula', 'معادلة واحدة بتبقى قانون')} />`),

        page(html`
          <${Box} kind="pencil">${S('Match each equation with its rewritten form. Look at the signs!', 'وصّل كل معادلة بشكلها بعد إعادة الكتابة. ركّز في الإشارات!')}<${Gap} h=${6} />
          <${Match} id="m-rw" left=${[tex`4x_1-x_2=3`, tex`x_1+4x_2=3`, tex`x_1-4x_2=3`]} right=${[tex`x_2=\tfrac14[3-x_1]`, tex`x_2=-\tfrac14[3-x_1]`, tex`x_1=\tfrac14[3+x_2]`]} answer=${[2, 0, 1]} /></${Box}>
          <${Box} kind="watch">${S('<b>Two sign rules.</b> A term that moves to the other side changes sign: ' + tex`-x_2` + ' becomes ' + tex`+x_2` + '. And if the diagonal is <b>negative</b>, divide <b>everything</b> by the negative number.', '<b>قاعدتين للإشارات.</b> الحد اللي بيتنقل بيعكس إشارته: ' + tex`-x_2` + ' بتبقى ' + tex`+x_2` + '. ولو القطر <b>سالب</b> اقسم <b>كل الحدود</b> على السالب.')}</${Box}>
          <${P} small=${true}>${X('(The three equations are ours.)', '(المعادلات التلاتة من عندنا.)')}</${P}>`),

        page(html`
          <${H1}>${t('From guess to sequence', 'من تخمين لمتتابعة')}</${H1}>
          <${OL} items=${A ? ['خد <b>تخمين مبدئي</b> ' + tex`x^{(0)}` + '. في المادة دي <b>أصفار لكل المجاهيل</b> إلا لو السؤال ادى بداية تانية.', 'عوض بيه في كل الأطراف اليمين، يطلع <b>التقريب الأول</b> ' + tex`x^{(1)}` + '. كده خلصنا <b>iteration</b> واحدة.', 'عوض بـ ' + tex`x^{(1)}` + ' يطلع <b>التقريب التاني</b> ' + tex`x^{(2)}` + '، وكمّل.'] : ['Make an <b>initial guess</b> ' + tex`x^{(0)}` + '. In this course it is <b>zero for all unknowns</b> unless the question gives another start.', 'Put it in all the right-hand sides: the <b>first approximation</b> ' + tex`x^{(1)}` + '. That is one <b>iteration</b>.', 'Put ' + tex`x^{(1)}` + ' in to get the <b>second approximation</b> ' + tex`x^{(2)}` + ', and so on.']} />
          <${P} small=${true}>${X('The iterations form a <b>sequence of approximations</b>:' + texd`x^{(k)}=(x_1^{(k)},\dots,x_n^{(k)})^t` + texd`k=1,2,3,\dots`, 'التكرار بيعمل <b>متتابعة من التقريبات</b>:' + texd`x^{(k)}=(x_1^{(k)},\dots,x_n^{(k)})^t` + texd`k=1,2,3,\dots`)}</${P}>
          <${Box} kind="watch">${S(tex`x_2^{(3)}` + ' is the unknown ' + tex`x_2` + ' in <b>iteration 3</b>. The number in brackets is <b>not a power</b>.', 'الرمز ' + tex`x_2^{(3)}` + ' معناه المجهول ' + tex`x_2` + ' في <b>الدورة التالتة</b>. اللي بين القوسين <b>مش أس</b>.')}</${Box}>`, t('The formula', 'القانون')),

        page(html`
          <${H1}>${t('The Jacobi formula', 'قانون Jacobi')}</${H1}>
          <${Def}>${X('For each ' + tex`k\ge1` + ' and ' + tex`i=1,2,\dots,n` + ':' + texd`x_i^{(k)}=\frac{1}{a_{ii}}\left[\sum_{j=1,\ j\ne i}^{n}\left(-a_{ij}x_j^{(k-1)}\right)+b_i\right]`, 'لكل ' + tex`k\ge1` + ' و ' + tex`i=1,2,\dots,n` + ':' + texd`x_i^{(k)}=\frac{1}{a_{ii}}\left[\sum_{j=1,\ j\ne i}^{n}\left(-a_{ij}x_j^{(k-1)}\right)+b_i\right]`)}</${Def}>
          <${K.UL} items=${A ? ['في الجمع ' + tex`j\ne i` + ' يعني سيب المجهول اللي بتحسبه.', 'باقي الحدود بتنزل بإشارة <b>معكوسة</b>.', 'أهم حاجة ' + tex`(k-1)` + ': كل القيم اللي على اليمين من الدورة <b>القديمة</b>.'] : [tex`j\ne i` + ' means: leave out the unknown you are computing.', 'The other terms come in with the <b>opposite</b> sign.', tex`(k-1)` + ' is the key: every value on the right is from the <b>previous</b> iteration.']} />
          <${Talk} who="dev">${X('I already have the new ' + tex`x_1` + ' on my paper. Can I use it for ' + tex`x_2` + '?', 'أنا حسبت ' + tex`x_1` + ' الجديدة خلاص. أستخدمها في ' + tex`x_2` + '؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('<b>No.</b> Not even then. Old values only, until the row is full.', '<b>لأ.</b> حتى لو حسبتها. القديم بس، لحد ما الصف يخلص.')}</${Talk}>`),

        page(html`
          <${P} small=${true}>${X('For 3 unknowns, row 2 in iteration 2: both ' + tex`x_1` + ' and ' + tex`x_3` + ' carry the superscript (1).', 'مع 3 مجاهيل، الصف التاني في الدورة التانية: ' + tex`x_1` + ' و ' + tex`x_3` + ' <b>الاتنين</b> من الدورة الأولى.')}</${P}>
          ${exam(mq('q-form', /formulaforx2/))}`),

        page(html`<${Fig} name="nu-2-oldnew" head=${t('Where do the arrows start?', 'الأسهم طالعة منين؟')} />`),

        page(html`
          <${H2}>${t('The first iteration is free', 'الدورة الأولى ببلاش')}</${H2}>
          <${P} small=${true}>${X('With ' + tex`x^{(0)}=0` + ' every term on the right disappears except the constant:', 'لو ' + tex`x^{(0)}=0` + ' كل الحدود على اليمين بتختفي إلا الثابت:')}</${P}>
          <${Def}>${X(texd`x_i^{(1)}=\frac{b_i}{a_{ii}}` + 'Each right-hand side over its diagonal coefficient, <b>with its sign</b>.', texd`x_i^{(1)}=\frac{b_i}{a_{ii}}` + 'كل طرف يمين على معامل القطر بتاعه، <b>بالإشارة</b>.')}</${Def}>
          <${P} small=${true}>${X('Try it on the system of <b>three</b> exam papers:', 'جرّبها على النظام اللي جه في <b>3 امتحانات</b>:')}${T(sysEx)}</${P}>
          ${ex(t('Rewrite once, use it for ever', 'اكتبها مرة واستخدمها على طول'), [texd`x_1=\tfrac{3+x_2}{4}`, texd`x_2=\tfrac{2+x_1+x_3}{4}`, texd`x_3=\tfrac{3+x_2}{4}`], true)}`, t('The exam system', 'نظام الامتحانات')),

        page(html`
          <${Box} kind="pencil">${S('<b>Iteration 1</b>, from zeros (3 decimals, or a fraction like 3/4):', '<b>الدورة الأولى</b> من أصفار (3 أرقام عشرية، أو كسر زي ' + b('3/4') + '):')}<${Gap} h=${4} /><${Fill} id="f-ex1" s="ex" k=${1} />
          <${Gap} h=${8} />${S('<b>Iteration 2</b>, from the three values above:', '<b>الدورة التانية</b> من التلات قيم اللي فوق:')}<${Gap} h=${4} /><${Fill} id="f-ex2" s="ex" k=${2} /></${Box}>`),

        page(html`${exam(same('r-ex', sysEx, [4, 1], [/formulaforx3/, 'First iteration of x<sub>3</sub>, from zero:'], [/^ThefirstiterationoftheJacobimethodtosolve/, 'The first iteration, from zero:']), t('One system, three papers', 'نظام واحد في 3 امتحانات'))}`),

        page(html`${exam(same('r-ex2', sysEx, [2, 1], [/^Usingx\(0\)=0,thevalues/, 'x<sub>1</sub>, x<sub>2</sub>, x<sub>3</sub> of the first iteration, from zero:'], [/^TheseconditerationoftheJacobimethod\(start/, 'The second iteration, from zero:']), t('Same system again', 'نفس النظام تاني'))}`),

        page(html`
          <${H1}>${t('The lecture\'s first example', 'المثال الأول في المحاضرة')}</${H1}>
          <${P} small=${true}>${X('Apply Jacobi. Continue until two successive approximations are <b>identical when rounded to three significant digits</b>.', 'طبّق Jacobi، وكمّل لحد ما تقريبين ورا بعض يبقوا <b>متطابقين بعد التقريب لـ 3 أرقام معنوية</b>.')}${T(sysS1)}</${P}>
          ${ex(t('Rewrite', 'إعادة الكتابة'), [texd`x_1=-\tfrac15+\tfrac25x_2-\tfrac35x_3`, texd`x_2=\tfrac29+\tfrac39x_1-\tfrac19x_3`, texd`x_3=-\tfrac37+\tfrac27x_1-\tfrac17x_2`], true)}
          <${Box} kind="watch">${S('In row 3 the diagonal is <b>−7</b>, so <b>all</b> the signs change.', 'في المعادلة التالتة القطر ' + b('<b>−7</b>') + '، فـ <b>كل</b> الإشارات اتقلبت.')}</${Box}>
          <${P} small=${true}>${X('(The slide prints ' + tex`x_n` + ' in place of ' + tex`x_3` + ' ‡.)', '(السلايد كاتبة ' + tex`x_n` + ' مكان ' + tex`x_3` + ' بالغلط ‡.)')}</${P}>`, t('First example', 'المثال الأول')),

        page(html`
          ${ex(t('Iteration 1: from 0, 0, 0', 'الدورة الأولى: من أصفار'), [texd`x_1^{(1)}=-\tfrac15=-0.200`, texd`x_2^{(1)}=\tfrac29=0.222`, texd`x_3^{(1)}=-\tfrac37=-0.429`], true)}
          ${ex(t('Iteration 2: from row 1 only', 'الدورة التانية: من الصف الأول بس'), [texd`x_1^{(2)}=-\tfrac15+\tfrac25(0.2222)-\tfrac35(-0.4286)` + texd`=0.146`, texd`x_2^{(2)}=\tfrac29+\tfrac39(-0.2)-\tfrac19(-0.4286)` + texd`=0.203`, texd`x_3^{(2)}=-\tfrac37+\tfrac27(-0.2)-\tfrac17(0.2222)` + texd`=-0.517`], true)}
          <${Hand}>${t('Minus times minus: look at −3/5 (−0.4286).', 'سالب في سالب بموجب: ركز في أول سطر.')}</${Hand}>`),

        page(html`${exam(same('r-s1', sysS1, 1, [/^ThefirstiterationoftheJacobimethodforthefollowing/, 'The first iteration, using x<sup>(0)</sup> = 0:'], [/^TheseconditerationoftheJacobimethodforthefollowing/, 'The second iteration, using x<sup>(0)</sup> = 0:']))}`),

        page(html`<${Fig} name="nu-2-live" head=${t('Live: where does each number come from?', 'لايف: كل رقم جاي منين؟')} />`, t('Live iterator', 'الحساب لايف')),

        page(html`
          <${H2}>${t('The full table', 'الجدول كامل')}</${H2}>
          <${It} s="s1" to=${7} hi=${[6, 7]} />
          <${P} small=${true}>${X('Rows 6 and 7 agree to three significant digits, so <b>stop</b>:' + texd`x_1=0.186,\ x_2=0.331,\ x_3=-0.423`, 'الصف 6 والصف 7 زي بعض في 3 أرقام معنوية، يبقى <b>نقف</b>:' + texd`x_1=0.186,\ x_2=0.331,\ x_3=-0.423`)}</${P}>
          <${P} small=${true}>${X('Check with the exact solution ‡: ' + tex`\tfrac{59}{317}=0.1861` + ', ' + tex`\tfrac{105}{317}=0.3312` + ', ' + tex`-\tfrac{134}{317}=-0.4227` + '.', 'للتأكد، الحل المظبوط ‡: ' + tex`\tfrac{59}{317}=0.1861` + ' و ' + tex`\tfrac{105}{317}=0.3312` + ' و ' + tex`-\tfrac{134}{317}=-0.4227` + '.')}</${P}>
          <${Hand}>${t('The slide fills k = 0 to 3 and leaves the rest to you. Its last row says x2 again; it is x3 ‡.', 'السلايد مالية لحد الدورة 3 وسايبة الباقي ليك. وآخر صف مكتوب إكس 2 والصح إكس 3 ‡.')}</${Hand}>`),

        page(html`${exam(mq('q-s1c', /untiltwosuccessive/), fromLec)}`),

        page(html`
          <${H2}>${t('Final 2022/2023: 20 marks', 'فاينل 2022/2023: 20 درجة')}</${H2}>
          <${P} small=${true}>${X('Find the <b>second</b> iteration of the Jacobi method, using ' + tex`x^{(0)}=0` + '.', 'المطلوب <b>الدورة التانية</b> بطريقة Jacobi والبداية ' + tex`x^{(0)}=0` + '.')}${T(sysS1)}</${P}>
          <${Fill} id="f-s1" s="s1" k=${2} />
          <${K.H3}>${t('What to write on the paper', 'تكتب إيه في الورقة')}</${K.H3}>
          <${OL} items=${A ? ['المعادلات التلاتة بعد <b>إعادة الكتابة</b>.', 'الدورة <b>الأولى</b> كلها: ' + b('−0.200, 0.222, −0.429') + '.', 'التعويض بالأرقام في الدورة التانية.', 'الناتج: ' + b('0.146, 0.203, −0.517') + '.'] : ['The three <b>rewritten</b> equations.', 'All of iteration <b>1</b>: −0.200, 0.222, −0.429.', 'The substitution of iteration 2, with numbers.', 'The result: 0.146, 0.203, −0.517.']} />`),

        page(html`
          <${H1}>${t('Cut A into three', 'نقسم A لتلات أجزاء')}</${H1}>
          <${Def}>${X(texd`A=D-L-U` + '<b>D</b>: the <b>diagonal</b> of A.<br/><b>L</b>: the part <b>below</b> the diagonal, signs changed.<br/><b>U</b>: the part <b>above</b> the diagonal, signs changed.', texd`A=D-L-U` + 'المصفوفة <b>D</b>: <b>القطر</b> بس.<br/>المصفوفة <b>L</b>: اللي <b>تحت</b> القطر بإشارة معكوسة.<br/>المصفوفة <b>U</b>: اللي <b>فوق</b> القطر بإشارة معكوسة.')}</${Def}>
          ${ex(t('From Ax = b to the matrix form', 'من النظام للشكل المصفوفي'), [texd`(D-L-U)x=b`, texd`Dx=(L+U)x+b`, texd`x=D^{-1}(L+U)x+D^{-1}b`], true)}
          <${P} small=${true}>${X(tex`D^{-1}` + ' exists because no diagonal entry is zero (assumption 2). It is diagonal, with entries ' + tex`\frac{1}{a_{11}},\dots,\frac{1}{a_{nn}}` + '.', 'المعكوس ' + tex`D^{-1}` + ' موجود لأن مفيش صفر على القطر (الشرط التاني). وهو مصفوفة قطرية أرقامها ' + tex`\frac{1}{a_{11}},\dots,\frac{1}{a_{nn}}` + '.')}</${P}>`, t('Matrix form', 'الشكل المصفوفي')),

        page(html`
          <${H2}>${t('The matrix form', 'الشكل المصفوفي')}</${H2}>
          <${P} small=${true}>${X('Old values on the right, new on the left:', 'القديم على اليمين والجديد على الشمال:')}</${P}>
          <${Def}>${X(texd`x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b` + texd`k=1,2,3,\dots`, texd`x^{(k)}=D^{-1}(L+U)x^{(k-1)}+D^{-1}b` + texd`k=1,2,3,\dots`)}</${Def}>
          ${ex(t('The short form', 'الشكل المختصر'), [texd`T=D^{-1}(L+U),\quad c=D^{-1}b`, texd`x^{(k)}=Tx^{(k-1)}+c`, t('(The slide\'s superscripts are broken on this line; this is the correct reading ‡.)', '(الأسس في السلايد متلخبطة في السطر ده، والصح هو المكتوب هنا ‡.)')], true)}
          <${Dumb} qa=${A ? [['ليه L و U بإشارة معكوسة؟', 'لأن القانون مكتوب بالناقص: ' + tex`A=D-L-U` + '. والميزة إنهم بيتنقلوا للناحية التانية <b>بالموجب</b>.']] : [['Why are the signs of L and U changed?', 'Because the splitting is written with minus: ' + tex`A=D-L-U` + '. So they arrive on the other side with a <b>plus</b>.']]} />`),

        page(html`<${Fig} name="nu-2-split" head=${t('A falls apart, T and c appear', 'المصفوفة بتتقسم و T و c بيظهروا')} />`),

        page(html`
          <${H2}>${t('T and c of the first example', 'المصفوفة T و c في المثال الأول')}</${H2}>
          ${T(texd`T=\begin{bmatrix}0&\frac25&-\frac35\\\frac39&0&-\frac19\\\frac27&-\frac17&0\end{bmatrix}`)}${T(texd`c=\begin{bmatrix}-\frac15\\\frac29\\-\frac37\end{bmatrix}`)}
          <${P} small=${true}>${X('These are exactly the coefficients of the <b>rewritten equations</b>. The diagonal of T is <b>always 0</b>: an unknown never appears in its own formula.', 'دي نفس أرقام المعادلات بعد <b>إعادة الكتابة</b> بالظبط. وقطر T <b>دايمًا أصفار</b>: المجهول مش بيظهر في قانون نفسه.')}</${P}>`),

        page(html`
          <${H1}>${t('Teach it to a computer', 'علّمها للكمبيوتر')}</${H1}>
          <${P} small=${true}>${X('<b>Input:</b> ' + tex`A=[a_{ij}]` + ', b, the start ' + tex`XO=x^{(0)}` + ', the tolerance TOL and the maximum number of iterations N.', '<b>المدخلات:</b> المصفوفة ' + tex`A=[a_{ij}]` + '، و b، والبداية ' + tex`XO=x^{(0)}` + '، والسماحية TOL، وأقصى عدد دورات N.')}</${P}>
          <${TB} cols="58px 1fr" rows=${[
            ['Step 1', t('Set ' + tex`k=1` + '.', 'خلي ' + tex`k=1` + '.')], ['Step 2', t('While ' + tex`k\le N` + ' do Steps 3 to 6.', 'طول ما ' + tex`k\le N` + ' نفّذ الخطوات من 3 لـ 6.')],
            ['Step 3', t('For i = 1, …, n:', 'لكل مجهول i:') + texd`x_i=\tfrac{1}{a_{ii}}\Big[\sum_{j\ne i}(-a_{ij}XO_j)+b_i\Big]`],
            ['Step 4', t('If ' + tex`\|x-XO\|<TOL` + ' then OUTPUT x; STOP.', 'لو ' + tex`\|x-XO\|<TOL` + ' اطبع x وقف.')], ['Step 5', t('Set ' + tex`k=k+1` + '.', 'زوّد العداد: ' + tex`k=k+1` + '.')],
            ['Step 6', t('For i = 1, …, n set ' + tex`XO_i=x_i` + '.', 'لكل مجهول خلي ' + tex`XO_i=x_i` + '.')], ['Step 7', t('OUTPUT x; STOP.', 'اطبع x وقف.')]]} />
          <${Hand}>${t('Seven steps, in the slide\'s order.', 'سبع خطوات بترتيب السلايد.')}</${Hand}>`, t('The algorithm', 'الخوارزمية')),

        page(html`<${Fig} name="nu-2-algo" head=${t('Run it, one step at a time', 'شغّلها خطوة خطوة')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: XO and x', 'ضيوف الليلة: XO و x')} />
          <${Chat} names=${['XO', 'x']} lines=${A ? [[0, 'أنا القيم <b>القديمة</b>. من غيري مفيش حساب.'], [1, 'وأنا <b>الجديدة</b>! ليه محدش بيستخدمني على طول؟'], [0, 'لأن الطرف اليمين بيقرا مني <b>أنا بس</b>.'], [1, 'يعني أقعد أستنى؟'], [0, 'لحد الخطوة 6. ساعتها قيمك بتتنسخ فيا.'], [1, 'والخطوة 4 بتعمل إيه؟'], [0, 'بتقارننا. لو قربنا من بعض كفاية <b>نقف</b>.'], [1, 'ولو عمرنا ما قربنا؟'], [0, 'ساعتها N بتوقفنا بدل ما نلف للأبد.']] : [[0, 'I hold the <b>old</b> values. Nothing is computed without me.'], [1, 'And I am the <b>new</b> ones! Why does nobody use me at once?'], [0, 'Because the right side reads <b>only me</b>.'], [1, 'So I just wait?'], [0, 'Until Step 6. Then your values are copied into me.'], [1, 'And what does Step 4 do?'], [0, 'It compares us. Close enough? <b>Stop</b>.'], [1, 'And if we never get close?'], [0, 'Then N stops us, or we would loop for ever.']]} />
          <${Grow} />
          <${Hand}>${t('Two exits: Step 4 (TOL) or Step 7 (N).', 'مخرجين: الخطوة 4 (السماحية) أو الخطوة 7 (العدد).')}</${Hand}>`),

        page(html`
          <${H1}>${t('When do we stop?', 'نقف إمتى؟')}</${H1}>
          <${TB} cols="1fr 1.2fr" head=${true} rows=${[[t('The question says', 'السؤال بيقول'), t('You stop when', 'تقف لما')], [t('"identical when rounded to three significant digits"', 'متطابقين لحد 3 أرقام معنوية'), t('two rows look the same after rounding (first example)', 'صفين يبقوا زي بعض بعد التقريب (المثال الأول)')], [t('a tolerance, ' + tex`10^{-3}`, 'سماحية ' + tex`10^{-3}`), t('the relative norm is below it (Example 1)', 'الـ norm النسبية تبقى أقل منها (Example 1)')], [t('"find the first k iterations"', 'هات أول كام iteration'), t('you have done k iterations, nothing more', 'تخلص العدد ده وبس')]]} />
          <${Def}>${X('<b>Infinity norm</b> ' + tex`\|x\|_\infty` + ': the <b>largest absolute value</b> in the vector.' + texd`\|(1,2,-3)\|_\infty=3`, 'الـ <b>infinity norm</b> ورمزها ' + tex`\|x\|_\infty` + ' هي <b>أكبر قيمة مطلقة</b> في المتجه.' + texd`\|(1,2,-3)\|_\infty=3`)}</${Def}>
          <${Hand}>${t('Drop the signs, take the biggest.', 'سيبك من الإشارات وخد الأكبر.')}</${Hand}>`, t('Stopping', 'الوقوف')),

        page(html`
          <${H2}>${t('The relative test', 'الشرط النسبي')}</${H2}>
          <${Def}>${X(texd`\frac{\|x^{(k)}-x^{(k-1)}\|_\infty}{\|x^{(k)}\|_\infty}<10^{-3}`, texd`\frac{\|x^{(k)}-x^{(k-1)}\|_\infty}{\|x^{(k)}\|_\infty}<10^{-3}`)}</${Def}>
          <${OL} items=${A ? ['اطرح القديم من الجديد، مجهول مجهول.', 'خد <b>أكبر فرق</b> من غير إشارة.', 'اقسمه على أكبر قيمة مطلقة في الصف <b>الجديد</b>.', 'قارن الناتج بالسماحية.'] : ['Subtract the old iteration from the new one, unknown by unknown.', 'Take the <b>largest absolute difference</b>.', 'Divide by the largest absolute value of the <b>new</b> iteration.', 'Compare with the tolerance.']} />
          ${ex(t('With numbers', 'بالأرقام'), [t('Old (1.02, 1.97, −0.96), new (1.00, 2.00, −1.01).', 'القديم ' + b('(1.02, 1.97, −0.96)') + ' والجديد ' + b('(1.00, 2.00, −1.01)') + '.'), t('Differences 0.02, 0.03, 0.05.', 'الفروق ' + b('0.02, 0.03, 0.05') + '.'), texd`\tfrac{0.05}{2.00}=0.025`, t('Not below ' + tex`10^{-3}` + ': <b>continue</b>.', 'مش أقل من ' + tex`10^{-3}` + ': <b>نكمل</b>.')], true)}
          <${P} small=${true}>${X('Step 4 of the algorithm uses the plain change; the course book also gives this relative one.', 'الخطوة 4 في الخوارزمية بتستخدم الفرق نفسه، والكتاب بيدّي الشرط النسبي ده كمان.')}</${P}>`),

        page(html`<${Fig} name="nu-2-norm" head=${t('Stop or go on?', 'نقف ولا نكمل؟')} />`),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-norm', [4, 1], /^Ifx\(4\)=/, /whatisdoneinthestep/)}</${Box}>`),

        page(html`
          <${H1}>${t('Example 1: four unknowns', 'مثال 1: أربع مجاهيل')}</${H1}>
          <${P} small=${true}>${X('Start at zero, stop with the relative norm below ' + tex`10^{-3}` + '. The unique solution is ' + tex`(1,2,-1,1)^t` + '. It is also <b>Sheet 1, system (ii)</b>.', 'البداية أصفار، ونقف لما الـ norm النسبية تقل عن ' + tex`10^{-3}` + '. والحل الوحيد ' + tex`(1,2,-1,1)^t` + '. وده كمان <b>النظام التاني في شيت 1</b>.')}${T(sysE1)}</${P}>
          ${ex(t('First: the order', 'أولًا: الترتيب'), [t('The slide puts the largest coefficient of each row on the diagonal (it writes ' + tex`|b_{ii}|\ge b_{ij}` + ') so that the method converges. Here 10, 11, 10, 8 are already there.', 'السلايد بتحط أكبر معامل في كل صف على القطر (كاتباها ' + tex`|b_{ii}|\ge b_{ij}` + ') عشان الطريقة تقرب. وهنا ' + b('10, 11, 10, 8') + ' في مكانهم جاهزين.')])}
          <${Hand}>${t('x4 is missing in row 1, x1 in row 4: coefficient 0.', 'فيه مجهول ناقص في الصف الأول والرابع: معامله صفر.')}</${Hand}>`, t('Example 1', 'مثال 1')),

        page(html`
          ${ex(t('Second: rewrite', 'ثانيًا: إعادة الكتابة'), [texd`x_1=\tfrac{1}{10}x_2-\tfrac15x_3+\tfrac35`, texd`x_2=\tfrac{1}{11}x_1+\tfrac{1}{11}x_3-\tfrac{3}{11}x_4+\tfrac{25}{11}`, texd`x_3=-\tfrac15x_1+\tfrac{1}{10}x_2+\tfrac{1}{10}x_4-\tfrac{11}{10}`, texd`x_4=-\tfrac38x_2+\tfrac18x_3+\tfrac{15}{8}`], true)}
          ${ex(t('Iteration 1', 'الدورة الأولى'), [texd`x_1=\tfrac35=0.6000,\quad x_2=\tfrac{25}{11}=2.2727`, texd`x_3=-\tfrac{11}{10}=-1.1000,\quad x_4=\tfrac{15}{8}=1.8750`])}
          ${ex(t('Iteration 2, one line', 'الدورة التانية، سطر واحد'), [texd`x_1^{(2)}=\tfrac{2.2727}{10}-\tfrac{-1.1}{5}+0.6=1.0473`])}
          <${P} small=${true}>${X('‡ The slide prints ' + tex`x_3^{(1)}=1.1000` + ' without the minus; its own table has −1.1000.', '‡ السلايد كاتبة ' + tex`x_3^{(1)}=1.1000` + ' من غير السالب، وجدولها نفسه فيه ' + b('−1.1000') + '.')}</${P}>`),

        page(html`
          <${H2}>${t('Ten iterations', 'عشر دورات')}</${H2}>
          <${It} s="e1" to=${10} hi=${[10]} />
          <${P} small=${true}>${X('‡ The slide\'s table has 0.9739 for ' + tex`x_4^{(4)}` + '; full precision gives 0.9738.', '‡ جدول السلايد فيه 0.9739 لـ ' + tex`x_4^{(4)}` + '، والحساب الكامل بيدي 0.9738.')}</${P}>
          <${Hand}>${t('See them walk to 1, 2, −1, 1?', 'شايف القيم ماشية ناحية الحل إزاي؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Why stop at ten?', 'ليه وقفنا عند عشرة؟')}</${H2}>
          <${Def}>${X(texd`\frac{\|x^{(10)}-x^{(9)}\|_\infty}{\|x^{(10)}\|_\infty}=\frac{8.0\times10^{-4}}{1.9998}<10^{-3}` + 'The true error is ' + tex`\|x^{(10)}-x\|_\infty=0.0002` + '.', texd`\frac{\|x^{(10)}-x^{(9)}\|_\infty}{\|x^{(10)}\|_\infty}=\frac{8.0\times10^{-4}}{1.9998}<10^{-3}` + 'والخطأ الحقيقي ' + tex`\|x^{(10)}-x\|_\infty=0.0002` + '.')}</${Def}>
          ${ex(t('Two details ‡', 'تفصيلتين ‡'), [t('The slide names ' + tex`x_2` + ' in this fraction. The largest change belongs to ' + tex`x_4` + ' (1.0006 to 0.9998); ' + tex`x_2` + ' moves by only 0.0006 to 0.0007.', 'السلايد كاتبة ' + tex`x_2` + ' في الكسر ده. وأكبر تغيير في الحقيقة من ' + tex`x_4` + ' (من 1.0006 لـ 0.9998)، أما ' + tex`x_2` + ' فاتغيرت 0.0006 لـ 0.0007 بس.'), t('At k = 9 the norm test already gives ' + tex`\tfrac{0.0018}{2.0004}=0.0009` + '. But if each change is divided by its <b>own</b> unknown, as the slide\'s sup{…} is written, k = 9 gives 0.0017 and ten are needed.', 'عند الدورة 9 الشرط كان متحقق: ' + tex`\tfrac{0.0018}{2.0004}=0.0009` + '. لكن لو قسمنا كل فرق على المجهول <b>بتاعه</b> زي ما السلايد كاتبة، الدورة 9 بتدي 0.0017 ونحتاج عشرة.')], true)}
          <${Hand}>${t('In the exam follow the slide: ten.', 'في الامتحان امشي مع السلايد: عشرة.')}</${Hand}>`),

        page(html`<${Fig} name="nu-2-settle" head=${t('Watch the values settle', 'اتفرج على القيم وهي بتثبت')} />`),
        page(html`${exam(mq('q-e1', /^InExample1thefirst/), fromLec)}`),

        page(html`
          <${H1}>${t('Look at the diagonal first', 'بص على القطر الأول')}</${H1}>
          <${P} small=${true}>${X('In each row the diagonal coefficient should be the <b>largest in absolute value</b>. If not, <b>exchange the equations</b>. The solution does not change, but the iteration may converge instead of moving away.', 'لازم معامل القطر في كل صف يبقى <b>الأكبر من غير إشارة</b>. لو لأ <b>بدّل المعادلات</b>. الحل مش هيتغير، لكن الطريقة هتقرب بدل ما تبعد.')}</${P}>
          ${ex(t('Example ‡', 'مثال ‡'), [texd`\begin{aligned}x_1+8x_2+2x_3&=11\\2x_1-x_2+7x_3&=8\\9x_1+x_2-x_3&=9\end{aligned}`, t('Row 3 has the large ' + tex`x_1` + ', row 1 the large ' + tex`x_2` + ', row 2 the large ' + tex`x_3` + '.', 'الصف التالت فيه أكبر ' + tex`x_1` + '، والأول أكبر ' + tex`x_2` + '، والتاني أكبر ' + tex`x_3` + '.'), t('Use the order <b>row 3, row 1, row 2</b>: the diagonal is 9, 8, 7.', 'الترتيب: <b>التالت وبعده الأول وبعده التاني</b>، والقطر ' + b('9, 8, 7') + '.')], true)}
          <${P} small=${true}>${X('A stronger condition, <b>diagonal dominance</b> (the diagonal at least the <b>sum</b> of the others), comes in Lecture 3.', 'فيه شرط أقوى اسمه <b>diagonal dominance</b> (القطر على الأقل قد <b>مجموع</b> الباقي)، وشرحه في المحاضرة 3.')}</${P}>`, t('Order and convergence', 'الترتيب والتقارب')),

        page(html`<${Fig} name="nu-2-order" head=${t('Swap two equations, watch the values', 'بدّل معادلتين وشوف القيم')} />`),

        page(html`
          <${Dumb} qa=${A ? [['ينفع أحسب ' + tex`x_3` + ' قبل ' + tex`x_1` + '؟', 'أيوه. <b>جوه الدورة الواحدة</b> الترتيب مش فارق في Jacobi، لأن كل القيم على اليمين قديمة.'], ['يبقى ترتيب المعادلات كمان مش فارق؟', 'لأ، ده <b>فارق جدًا</b>. ترتيب المعادلات بيحدد مين على القطر، وده اللي بيخلي القيم تقرب أو تهرب.'], ['لو بدأت بالحل المظبوط نفسه؟', 'أول دورة هترجّع نفس القيم. الحل ثابت مش بيتحرك.']] : [['May I compute ' + tex`x_3` + ' before ' + tex`x_1` + '?', 'Yes. <b>Inside one iteration</b> the order does not matter in Jacobi: all the values on the right are old.'], ['Then the order of the equations does not matter either?', 'It matters <b>a lot</b>. It decides who is on the diagonal, and so whether the values converge or run away.'], ['What if I start at the exact solution?', 'The first iteration returns the same values. The solution does not move.']]} />
          <${Hand}>${t('Order of computing: free. Order of equations: not free.', 'ترتيب الحساب براحتك، ترتيب المعادلات لأ.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Solved exercise: 6 decimals', 'تمرين محلول: 6 أرقام عشرية')}</${H2}>
          <${P} small=${true}>${X('Find the first <b>five</b> iterations with ' + tex`x^{(0)}=0` + ':', 'هات أول <b>خمس</b> دورات والبداية ' + tex`x^{(0)}=0` + ':')}${T(texd`\begin{aligned}3x_1-x_2+x_3&=1\\3x_1+6x_2+2x_3&=0\\3x_1+3x_2+7x_3&=4\end{aligned}`)}</${P}>
          ${ex(t('Rewrite', 'إعادة الكتابة'), [texd`x_1=\tfrac13x_2-\tfrac13x_3+\tfrac13`, texd`x_2=-\tfrac12x_1-\tfrac13x_3`, texd`x_3=-\tfrac37x_1-\tfrac37x_2+\tfrac47`], true)}
          ${ex(t('Iteration 1', 'الدورة الأولى'), [texd`x_1=\tfrac13=0.333333,\quad x_2=\tfrac06=0`, texd`x_3=\tfrac47=0.571429`])}`, t('Solved exercises', 'تمارين محلولة')),

        page(html`
          ${ex(t('Iteration 2', 'الدورة التانية'), [texd`x_1=\tfrac13(0)-\tfrac13(0.571429)+\tfrac13` + texd`=0.142857`, texd`x_2=-\tfrac12(0.333333)-\tfrac13(0.571429)` + texd`=-0.357143`, texd`x_3=-\tfrac37(0.333333)-\tfrac37(0)+\tfrac47` + texd`=0.428571`], true)}
          <${It} s="so" from=${1} to=${5} />
          <${P} small=${true}>${X('They move towards the exact solution 0.035088, −0.236842, 0.657895 ‡.', 'القيم بتقرب من الحل المظبوط ' + b('0.035088, −0.236842, 0.657895') + ' ‡.')}</${P}>`),

        page(html`${exam(mq('q-so', /^TheseconditerationoftheJacobimethod,usingx\(0\)=0,forthissystem/), fromLec)}`),

        page(html`
          <${H2}>${t('Exercise c, solved here ‡', 'تمرين c، محلول هنا ‡')}</${H2}>
          <${P} small=${true}>${X('The exercise lists it but shows no solution.', 'التمرين كاتبه من غير حل، فحليناه إحنا.')}${T(texd`\begin{aligned}4x_1+x_2-x_3+x_4&=-2\\x_1+4x_2-x_3-x_4&=-1\\-x_1-x_2+5x_3+x_4&=0\\x_1-x_2+x_3+3x_4&=1\end{aligned}`)}</${P}>
          ${ex(t('Rewrite', 'إعادة الكتابة'), [texd`x_1=\tfrac14[-2-x_2+x_3-x_4]`, texd`x_2=\tfrac14[-1-x_1+x_3+x_4]`, texd`x_3=\tfrac15[x_1+x_2-x_4]`, texd`x_4=\tfrac13[1-x_1+x_2-x_3]`], true)}
          <${Hand}>${t('Divide by 4, 4, 5, 3.', 'القسمة على 4 و 4 و 5 و 3.')}</${Hand}>`),

        page(html`
          <${It} s="c4" from=${1} to=${5} d=${6} />
          <${P} small=${true}>${X('Exact solution: −0.753425, 0.041096, −0.280822, 0.691781.', 'الحل المظبوط: ' + b('−0.753425, 0.041096, −0.280822, 0.691781') + '.')}</${P}>
          <${Box} kind="brain">${S('After five iterations ' + tex`x_1` + ' is −0.713 and the solution is −0.753. Is something wrong?', 'بعد خمس دورات ' + tex`x_1` + ' بـ ' + b('−0.713') + ' والحل ' + b('−0.753') + '. فيه حاجة غلط؟')}<${Gap} h=${4} />
            <${Reveal} id="r-c4">${S('No. The question asked for five iterations, not for the solution. More iterations bring it closer.', 'لأ. المطلوب خمس دورات مش الحل النهائي. ولو كملنا هيقرب أكتر.')}</${Reveal}></${Box}>
          <${Talk} who="clock">${X('An iterative method is never "finished". It is <b>close enough</b>.', 'الطريقة التكرارية عمرها ما "بتخلص". هي بتبقى <b>قريبة كفاية</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Sheet 1 (i): the slow one', 'شيت 1، النظام الأول: البطيء')}</${H2}>
          ${T(texd`\begin{aligned}4x_1+2x_2-2x_3&=0\\x_1-3x_2-x_3&=7\\3x_1-x_2+4x_3&=5\end{aligned}`)}
          ${ex(t('Rewrite', 'إعادة الكتابة'), [texd`x_1=\tfrac14[-2x_2+2x_3]`, texd`x_2=-\tfrac13[7-x_1+x_3]`, texd`x_3=\tfrac14[5-3x_1+x_2]`], true)}
          <${It} s="i" from=${1} to=${4} />
          <${P} small=${true}>${X('It tends <b>slowly</b> to (1, −2, 0): after 25 iterations it is (0.9969, −1.9953, −0.0056).', 'بيقرب <b>ببطء</b> من ' + b('(1, −2, 0)') + ': بعد 25 دورة بقى ' + b('(0.9969, −1.9953, −0.0056)') + '.')}</${P}>`, t('Sheet 1', 'شيت 1')),

        page(html`${exam(same('r-i', texd`\begin{aligned}4x_1+2x_2-2x_3&=0\\x_1-3x_2-x_3&=7\\3x_1-x_2+4x_3&=5\end{aligned}`, [2, 1], [/^Solving.*,thefirstiteration/, 'The first iteration, from zero:'], [/^Solving.*,theseconditeration/, 'The second iteration, from zero:']), t('Sheet 1', 'شيت 1'))}<${P} small=${true}>${X('<b>Why is this system slow?</b> In rows 1 and 3 the diagonal 4 only <b>equals</b> the sum of the others (2 + 2 and 3 + 1).', '<b>ليه النظام ده بطيء؟</b> في الصف الأول والتالت القطر 4 <b>بيساوي</b> مجموع الباقي بس ' + b('(2 + 2, 3 + 1)') + '.')}</${P}>`),

        page(html`
          <${H2}>${t('Sheet 1 (iii): x, y, z', 'شيت 1، النظام التالت')}</${H2}>
          ${T(texd`\begin{aligned}6x+2y-z&=4\\x+5y+z&=3\\2x+y+4z&=27\end{aligned}`)}
          ${ex(t('Rewrite', 'إعادة الكتابة'), [texd`x=\tfrac16[4-2y+z]`, texd`y=\tfrac15[3-x-z]`, texd`z=\tfrac14[27-2x-y]`], true)}
          <${It} s="iii" from=${1} to=${5} />
          <${P} small=${true}>${X('The solution is <b>(2, −1, 6)</b>. Fast: the diagonal is larger than the sum of the others in every row.', 'الحل <b>' + b('(2, −1, 6)') + '</b>. وسريع لأن القطر أكبر من مجموع الباقي في كل صف.')}</${P}>`),

        page(html`${exam(mq('q-iii', /^AniterativeJacobi/), t('Sheet 1', 'شيت 1'))}`),

        page(html`
          <${H2}>${t('Three ways to lose marks', 'تلات طرق تضيّع الدرجة')}</${H2}>
          <${Box} kind="watch"><${OL} items=${A ? ['<b>قيمة جديدة في نفس الدورة.</b> دي Gauss-Seidel، ونتيجتها غالبًا موجودة وسط الاختيارات.', '<b>نسيان القطر السالب.</b> في ' + tex`2x_1-x_2-7x_3=3` + ' اقسم على ' + b('−7') + ' يطلع ' + tex`x_3^{(1)}=-0.429` + '.', '<b>التقريب وانت شغال.</b> سيب الأرقام كاملة على الآلة، وقرّب اللي بتكتبه بس.'] : ['<b>A new value in the same iteration.</b> That is Gauss-Seidel, and its numbers are usually among the wrong options.', '<b>Forgetting a negative diagonal.</b> In ' + tex`2x_1-x_2-7x_3=3` + ' divide by −7: ' + tex`x_3^{(1)}=-0.429` + '.', '<b>Rounding while iterating.</b> Keep full calculator precision, and round only what you write.']} /></${Box}>
          <${K.H3}>${t('What the papers ask', 'الامتحانات بتسأل في إيه')}</${K.H3}>
          <${K.UL} items=${A ? ['النظام ' + tex`5x_1-2x_2+3x_3=-1` + ' وأخواته: الدورة الأولى والتانية، وجه مقالي كمان.', 'النظام ' + tex`4x_1-x_2=3` + ' وأخواته: 0.75 و 0.5 و 0.75، وبعدها 0.875 للكل.', 'هدف الطريقة، وقانون ' + tex`x_2^{(2)}` + '.', 'المصفوفات والخوارزمية وشرط الوقوف ما جوش في الورق اللي معانا، بس هم في المحاضرة.'] : ['The system ' + tex`5x_1-2x_2+3x_3=-1` + ' …: iterations 1 and 2, once as an essay.', 'The system ' + tex`4x_1-x_2=3` + ' …: 0.75, 0.5, 0.75, then 0.875 for all.', 'The purpose of the method, and the formula of ' + tex`x_2^{(2)}` + '.', 'Matrix form, algorithm, stopping test: in no paper on file, but in the lecture.']} />`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${Box} kind="exam" title=${t('Practice questions (ours)', 'أسئلة تدريب من عندنا')}>${own('o-a', [1, 2], /^Whichcondition/, /^Trueorfalse/)}</${Box}>`),
        page(html`
          <${Bullets} items=${A ? ['طريقة Jacobi بتحل نظام معادلات <b>خطية</b> بالتكرار.', 'الشرطين: <b>حل وحيد</b>، و <b>مفيش أصفار على القطر</b>.', 'كل معادلة بنطلع منها <b>مجهول القطر</b>.', 'كل القيم على اليمين <b>قديمة</b> ' + tex`(k-1)` + '.', 'من أصفار، الدورة الأولى ' + tex`b_i/a_{ii}` + ' بالإشارة.', 'التقسيم ' + tex`A=D-L-U` + '، والشكل ' + tex`x^{(k)}=Tx^{(k-1)}+c` + '.', 'في الخوارزمية بنقف بالسماحية TOL أو بالعدد N.', 'الـ infinity norm هي أكبر قيمة مطلقة، وبنقسم على الصف <b>الجديد</b>.', 'أكبر معامل في كل صف يبقى <b>على القطر</b>، ولو لأ بدّل المعادلات.', 'قرّب اللي بتكتبه بس.'] : ['Jacobi solves a system of <b>linear</b> equations by iteration.', 'Two assumptions: a <b>unique solution</b> and <b>no zeros on the diagonal</b>.', 'Each equation is solved for its <b>diagonal unknown</b>.', 'All values on the right are <b>old</b>, ' + tex`(k-1)` + '.', 'From zero, iteration 1 is ' + tex`b_i/a_{ii}` + ', with the sign.', tex`A=D-L-U` + ' and ' + tex`x^{(k)}=Tx^{(k-1)}+c` + '.', 'The algorithm stops by TOL or by N.', 'The infinity norm is the largest absolute value; divide by the <b>new</b> row.', 'The largest coefficient of each row goes <b>on the diagonal</b>; if not, exchange equations.', 'Round only what you write.']} />
          ${T(formula)}`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can solve a system with a table', 'بقيت تحل نظام كامل بجدول')}</${H1}>
            <${P}>${t('Old row in, new row out, until nothing changes.', 'صف قديم يدخل وصف جديد يطلع، لحد ما مفيش حاجة تتغير.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
