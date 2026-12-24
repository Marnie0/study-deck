// Head First chapter for Numerical Analysis Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The bisection method: the root-finding problem, the Intermediate Value Theorem, the four figures, the method and its algorithm, stopping, the error bound, the simple exam steps,
// every example of the slides, the solved exercise, the whole of Sheet 3, the floating ball, advantages and drawbacks. The tables and the games compute their numbers here; analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.num = H.chapters.num || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-num5')) {
    const s = document.createElement('style'); s.id = 'hf-css-num5';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math), .hfb .hfp .hf-num5-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.14em; }
.hfb .hf-num5-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-num5-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-num5-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-num5-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-num5-ex > p, .hf-ar .hf-num5-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-num5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-num5-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); display:flex; align-items:center; }
.hfb .hf-num5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-num5-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-num5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-num5-nt{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; font-variant-numeric:tabular-nums; }
.hfb .hf-num5-nt > span{ padding:2px 3px; font:500 13.2px/1.4 var(--body); text-align:center; border-top:1px solid var(--hf-grey2); color:var(--ink); white-space:nowrap; }
.hfb .hf-num5-nt > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); } .hfb .hf-num5-nt > span.on{ background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); font-weight:700; }
.hfb .hf-num5-nt i{ font-style:normal; font-weight:700; } .hfb .hf-num5-nt i.p{ color:var(--ok); } .hfb .hf-num5-nt i.n{ color:var(--hf-red); }
.hfb .hf-num5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:n5; }
.hfb .hf-num5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:n5; }
.hfb .hf-num5-ol li::before{ content:counter(n5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-num5-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-num5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-num5-rp{ display:grid; gap:7px; direction:ltr; }
.hfb .hf-num5-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); }
.hfb .hf-num5-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-num5-rp .os button, .hfb .hf-num5-gm .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-num5-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-num5-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-num5-rp .w, .hfb .hf-num5-gm .w{ margin:0; min-height:42px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-num5-rp .w[dir=rtl], .hf-ar .hf-num5-gm .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-num5-gm{ display:grid; gap:7px; } .hfb .hf-num5-gm .os{ display:grid; grid-template-columns:1fr 1fr; gap:6px; direction:ltr; } .hfb .hf-num5-gm .os button{ min-height:40px; border-color:var(--hf-line); } .hf-ar .hf-num5-gm .os button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-num5-svg{ display:block; width:100%; height:auto; } .hfb .hf-num5-svg text{ fill:var(--ink); font:600 14.5px var(--body); direction:ltr; unicode-bidi:isolate; }
.hfb .hf-num5-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-num5-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; } .hfb .hf-num5-svg .d{ stroke-dasharray:4 4; } .hfb .hf-num5-svg .b{ fill:var(--ok); opacity:.16; }
`;
    document.head.appendChild(s);
  }

  /* the method and its number format, written once for the whole chapter */
  const num = (v, d = 5) => { const q = 10 ** d, r = Math.sign(v) * Math.round(Math.abs(v) * q * (1 + 1e-12)) / q || 0; return (Math.abs(r) < 1e-6 && r ? r.toFixed(d).replace(/0+$/, '') : String(r)).replace('-', '−'); };
  const fv = v => num(v, Math.abs(v) < .001 ? 6 : 4), iv = (a, b, d) => `[${num(a, d)}, ${num(b, d)}]`;
  const bis = (f, a, b, n) => { const R = []; for (let i = 0; i < n; i++) { const m = (a + b) / 2, r = { a, b, m, fa: f(a), fb: f(b), fm: f(m) }; r.left = r.fa * r.fm < 0; R.push(r); if (r.left) b = m; else a = m; } return R; };
  const next = r => r.left ? [r.a, r.m] : [r.m, r.b];
  const F = { ex1: x => x ** 3 + 4 * x * x - 10, f25: x => x ** 3 - x - 1, f22: x => x ** 3 - x - 2, q2: x => x * x + 2 * x - 8, q3: x => x * x + 3 * x - 5, q5: x => x ** 3 - 2 * x * x + 2, cub: x => x ** 3 - 7 * x * x + 14 * x - 6, ball: x => x ** 3 - .165 * x * x + 3.993e-4 };

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-num5-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-num5-tb hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-num5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  // a table of numbers: a cell is a text, or a number whose sign is coloured
  const NT = ({ cols, head, rows, on }) => html`<div className="hf-num5-nt hf-in" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${head.map((h, j) => html`<span key=${'h' + j} className="h">${T(h)}</span>`)}${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === on ? 'on' : ''}>${typeof c === 'number' ? html`<i className=${c > 0 ? 'p' : 'n'}>${fv(c)}</i>` : typeof c === 'string' ? T(c) : c}</span>`))}</div>`;
  const Trace = ({ f, a, b, n, d = 6 }) => html`<${NT} cols="28px 1.5fr 1fr 1fr" head=${['i', 'interval', 'x<sub>i</sub>', 'f(x<sub>i</sub>)']} rows=${bis(f, a, b, n).map((r, i) => [String(i), iv(r.a, r.b, d), num(r.m, 8), r.fm])} />`;

  // the reader does the bisection: at each middle, choose the half that still holds the root
  function Halve({ id, f, a, b, n }) {
    const ar = useAr(), [s, setS] = H.K.useSlot(id, { i: 0, bad: null }), R = bis(f, a, b, n), c = R[s.i], end = next(R[n - 1]), L = x => '<bdi dir="ltr" style="white-space:nowrap">' + x + '</bdi>';
    const pick = left => setS(left === c.left ? { i: s.i + 1, bad: null } : { i: s.i, bad: left }), wrong = c && s.bad != null && (s.bad ? [c.fa, c.fm] : [c.fm, c.fb]);
    const msg = !c ? (ar ? 'خلصت! الجذر بقى محبوس في ' + L(iv(...end)) + '. والقيم: ' + L(R.map(r => num(r.m)).join(', ')) + '.' : 'Done! The root is now in ' + L(iv(...end)) + '. The middles: ' + L(R.map(r => num(r.m)).join(', ')) + '.')
      : wrong ? (ar ? 'لأ: طرفين النص ده ' + L(fv(wrong[0])) + ' و ' + L(fv(wrong[1])) + '، نفس الإشارة. جرب التاني.' : 'No: the ends of that half give ' + L(fv(wrong[0])) + ' and ' + L(fv(wrong[1])) + ', the same sign. Try the other.')
      : ar ? 'الأطراف: ' + L('f(' + num(c.a) + ') = ' + fv(c.fa)) + ' و ' + L('f(' + num(c.b) + ') = ' + fv(c.fb)) + '. الجذر في أنهي نص؟' : 'The ends: ' + L('f(' + num(c.a) + ') = ' + fv(c.fa)) + ' and ' + L('f(' + num(c.b) + ') = ' + fv(c.fb)) + '. Which half has the root?';
    return html`<div className="hf-num5-gm hf-in"><${NT} cols="28px 1.5fr 1fr 1fr" head=${['i', 'interval', 'x<sub>i</sub>', 'f(x<sub>i</sub>)']} on=${s.i} rows=${R.map((r, i) => i <= s.i ? [String(i), iv(r.a, r.b), num(r.m), r.fm] : [String(i), '?', '?', '?'])} />
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${T(msg)}</p>
      ${c ? html`<div className="os"><button onClick=${() => pick(true)}>${T((ar ? 'الشمال ' : 'left ') + L(iv(c.a, c.m)))}</button><button onClick=${() => pick(false)}>${T((ar ? 'اليمين ' : 'right ') + L(iv(c.m, c.b)))}</button></div>` : html`<div><button className="hf-btn" onClick=${() => setS({ i: 0, bad: null })}>${ar ? 'من الأول' : 'Again'}</button></div>`}</div>`;
  }

  // several of our practice questions on one page: each is answered on its own, the reason of the last tap is shown below
  function Rapid({ id, qs, cols }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-num5-rp hf-in">${qs.map(([q], i) => html`<div key=${i}><p className="q">${T((i + 1) + '. ' + q.q)}</p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${cols[i]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // a small graph drawn from the function itself, with its two ends, their signs and the middle
  function Curve({ f, a, b, mid, h = 100, label }) {
    let lo = 0, hi = 0; for (let k = 0; k <= 60; k++) { const y = f(a + (b - a) * k / 60); lo = Math.min(lo, y); hi = Math.max(hi, y); }
    const X = x => 24 + (x - a) / (b - a) * 272, Y = y => 10 + (hi - y) / (hi - lo) * (h - 34), m = (a + b) / 2, r = bis(f, a, b, 1)[0], [na, nb] = next(r), c = y => y > 0 ? 'var(--ok)' : 'var(--hf-red)';
    return html`<svg className="hf-num5-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${mid && html`<rect className="b" x=${X(na)} y="4" width=${X(nb) - X(na)} height=${h - 24} />`}<path className="g" d=${`M6 ${Y(0)}H314`} />
      <path className="c" d=${Array.from({ length: 61 }, (_, k) => { const x = a + (b - a) * k / 60; return (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(f(x)).toFixed(1); }).join('')} />
      ${(mid ? [a, m, b] : [a, b]).map(x => html`<g key=${x}><path className="g d" d=${`M${X(x)} ${h - 20}V${Y(f(x))}`} /><circle cx=${X(x)} cy=${Y(f(x))} r="5.5" fill=${c(f(x))} /><text x=${X(x)} y=${h - 5} textAnchor="middle">${num(x)}</text><text x=${X(x) + (x === b ? -14 : 14)} y=${Math.max(16, Math.min(h - 24, Y(f(x)) + 6))} textAnchor="middle" style=${{ fill: c(f(x)), fontWeight: 800, fontSize: '19px' }}>${f(x) > 0 ? '+' : '−'}</text></g>`)}</svg>`;
  }

  H.chapters.num[5] = {
    title: 'The Bisection Method', kicker: 'Chapter 5', run: 'cut it in half',
    ar: { title: 'طريقة الـ Bisection', kicker: 'الفصل 5', run: 'اقسمها نصين' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.num && window.AR.num.lectures && window.AR.num.lectures[5]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const sheet = t('Sheet 3 and the lecture', 'من Sheet 3 والمحاضرة'), ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const b = s => '<bdi dir="ltr" style="white-space:nowrap">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('I think of a whole number from 1 to 100. You guess, and I only say <b>higher</b> or <b>lower</b>. What is your first guess, and why?', 'أنا في بالي رقم صحيح من 1 لـ 100. إنت بتخمن وأنا بقول <b>أعلى</b> أو <b>أقل</b> بس. أول تخمين هيبقى كام وليه؟')}</${Box}>
          <${P} small=${true}>${X('About 50, because any answer throws <b>half</b> of the numbers away. After 7 guesses there is nowhere left to hide (' + tex`2^7=128` + '). This chapter is that game, played on the x axis. (Our analogy.)', 'تقريبا 50، لأن أي رد هيرمي <b>نص</b> الأرقام. وبعد 7 تخمينات مفيش مكان يستخبى فيه، لأن ' + tex`2^7=128` + '. والفصل ده هو نفس اللعبة بس على محور x. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the usual mistakes.', '<b>خلّي بالك!</b> دي الغلطات المشهورة.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A slide misprint, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز واتصلحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Bring a calculator. You only need plus, times and halves.', 'هات آلة حاسبة. محتاج جمع وضرب وقسمة على 2 بس.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>إيجاد الجذور` : html`Chapter five<br/>Finding roots`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Cut It in Half, Again and Again', 'اقسمها نصين، وكمان مرة، وكمان')}</${H1}></div>
          <${Talk} who="dev">${X('Solve ' + tex`x^3-x-1=0` + '? I know no formula for that.', 'أحل ' + tex`x^3-x-1=0` + '؟ أنا مش عارف ليها قانون.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('You do not need one. Ask me two things: am I <b>below</b> the axis here, and <b>above</b> it there? Then I crossed it in between.', 'مش محتاج قانون. اسألني حاجتين: أنا <b>تحت</b> المحور هنا، و <b>فوقه</b> هناك؟ يبقى أكيد عديت عليه في النص.')}</${Talk}>
          <${P}>${X('That is the whole method: <b>signs</b> and <b>middles</b>. It came as a full essay in two finals.', 'هي دي الطريقة كلها: <b>إشارات</b> و <b>أنصاص</b>. وجت سؤال مقالي كامل في اتنين فاينال.')}</${P}>
          <${Hand} arrow="right">${t('No choice question on it so far: practise the writing!', 'لسه ماجاش عليها سؤال اختياري: اتدرب على الكتابة!')}</${Hand}>`, t('The root-finding problem', 'مسألة إيجاد الجذر')),

        page(html`
          <${H1}>${t('What are we looking for?', 'بندور على إيه؟')}</${H1}>
          <${Def}>${X('<b>The root-finding problem:</b> for a given function f, find a root (solution) of' + texd`f(x)=0` + 'A root is also called a <b>zero</b> of f.', 'مسألة <b>إيجاد الجذر</b>: عندنا دالة f وعايزين حل المعادلة' + texd`f(x)=0` + 'والجذر اسمه كمان <b>zero</b> للدالة.')}</${Def}>
          <${Curve} f=${F.f25} a=${1} b=${1.6} h=${110} label="The curve of x cubed minus x minus 1 crossing the axis" />
          <${P} small=${true}>${X('In a picture: where the curve <b>meets the x axis</b>.', 'وعلى الرسمة: المكان اللي المنحنى <b>بيقابل فيه محور x</b>.')}</${P}>
          <${Talk} who="table">${X('I am an old problem. A <b>Babylonian</b> clay table from about 1700 B.C. gives 1.414222 for ' + tex`\sqrt2` + ', right to within ' + tex`10^{-5}` + '.', 'أنا مسألة قديمة جدا. لوح <b>بابلي</b> من حوالي 1700 قبل الميلاد كاتب 1.414222 لـ ' + tex`\sqrt2` + '، بدقة في حدود ' + tex`10^{-5}` + '.')}</${Talk}>`),

        page(html`
          <${H1}>${t('You cannot skip a floor', 'ماينفعش تعدي دور')}</${H1}>
          <${Def}>${X('<b>Intermediate Value Theorem (IVT):</b> if f is <b>continuous</b> on [a, b] and K is any number between f(a) and f(b), there is a number c in (a, b) with' + texd`f(c)=K`, 'نظرية <b>IVT</b> <bdi dir="ltr">(Intermediate Value Theorem)</bdi>: لو f <b>متصلة</b> على ' + b('[a, b]') + ' و K أي رقم بين ' + b('f(a)') + ' و ' + b('f(b)') + '، يبقى فيه رقم c جوه الفترة بيحقق' + texd`f(c)=K`)}</${Def}>
          <${P} small=${true}>${X('Walk up the stairs from floor 1 to floor 5: at some moment you were on floor 3. No jumps, no skipped floors. (Our analogy.)', 'لو طلعت السلم من الدور 1 للدور 5، أكيد في لحظة كنت في الدور 3. من غير نط مفيش دور بيتعدى. (تشبيه من عندنا.)')}</${P}>
          ${ex(t('We use it with K = 0', 'إحنا بنستخدمها والـ K بصفر'), [t('f(a) and f(b) have <b>opposite signs</b>, so 0 is between them. So there is a p in (a, b) with ' + tex`f(p)=0` + '.', 'لو ' + b('f(a)') + ' و ' + b('f(b)') + ' <b>إشارتهم مختلفة</b> يبقى الصفر بينهم، وبالتالي فيه p جوه الفترة و ' + tex`f(p)=0` + '.'), t('That p is <b>the root</b>.', 'والـ p دي هي <b>الجذر</b>.')], true)}
          <${Hand} red=${true}>${t('Continuous! Remember that word for the end of the chapter.', 'متصلة! افتكر الكلمة دي لآخر الفصل.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The theorem behind bisection', 'النظرية اللي الـ bisection واقف عليها')}</${H1}>
          <${Def}>${X('An equation ' + tex`f(x)=0` + ', where f is a real <b>continuous</b> function, has <b>at least one root</b> between ' + tex`x_\ell` + ' and ' + tex`x_u` + ' if' + texd`f(x_\ell)\,f(x_u)<0`, 'المعادلة ' + tex`f(x)=0` + ' والدالة حقيقية و <b>متصلة</b> ليها <b>جذر واحد على الأقل</b> بين ' + tex`x_\ell` + ' و ' + tex`x_u` + ' لو' + texd`f(x_\ell)\,f(x_u)<0`)}</${Def}>
          <${P} small=${true}>${X(tex`\ell` + ' = lower, u = upper. A <b>negative product</b> simply means that the two values have <b>opposite signs</b>.', 'حرف ' + tex`\ell` + ' يعني lower وحرف u يعني upper. و <b>الضرب السالب</b> معناه ببساطة إن القيمتين <b>إشارتهم مختلفة</b>.')}</${P}>
          <${Talk} who="curve">${X('You never need the product itself, only the <b>two signs</b>. Plus and minus: go. Same sign: no promise.', 'مش محتاج ناتج الضرب نفسه، <b>الإشارتين</b> بس. موجب وسالب: ابدأ. زي بعض: مفيش وعد.')}</${Talk}>
          <${P} small=${true}>${X('Bisection is also called the <b>binary-search</b> method. It was one of the first numerical methods for the root of a non-linear equation.', 'طريقة الـ bisection اسمها كمان <b>binary-search</b>، ومن أول الطرق العددية اللي اتعملت لحل معادلة non-linear.')}</${P}>`, t('The theorem and its figures', 'النظرية والرسومات')),

        page(html`<${Fig} name="nu-5-four" head=${t('The four figures: move the right end', 'الأربع رسومات: حرّك الطرف اليمين')} />`),

        page(html`
          <${H2}>${t('What the four figures say', 'الأربع رسومات بيقولوا إيه')}</${H2}>
          <${TB} head=${true} cols="44px 74px 1fr" rows=${[[t('Fig.', 'رسمة'), t('Signs', 'الإشارات'), t('Roots between them', 'الجذور بينهم')], ['1', t('opposite', 'مختلفة'), t('one: the curve crosses once', 'واحد: المنحنى بيعدي مرة')], ['2', t('same', 'زي بعض'), t('may still exist: it crosses down and comes back up', 'ممكن يبقى فيه: نزل تحت المحور ورجع')], ['3', t('same', 'زي بعض'), t('may be none at all', 'ممكن مايبقاش فيه خالص')], ['4', t('opposite', 'مختلفة'), t('may be more than one', 'ممكن يبقى فيه أكتر من واحد')]]} />
          <${Box} kind="watch">${S('Opposite signs promise <b>at least one</b> root, not exactly one. The same sign promises <b>nothing</b>: there may or may not be a root.', 'الإشارات المختلفة بتضمن جذر <b>على الأقل</b>، مش واحد بالظبط. والإشارات المتشابهة <b>مابتضمنش حاجة</b>: ممكن فيه وممكن لأ.')}</${Box}>
          <${Hand}>${t('"At least one": learn these words.', 'احفظ الكلمتين دول: "على الأقل".')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Is a root guaranteed? (ours)', 'فيه جذر مضمون؟ (من عندنا)')}><${Sort} id="s-g" bins=${[['✓', t('guaranteed', 'مضمون')], ['?', t('no guarantee', 'مش مضمون')]]} items=${[
            [t('continuous, f(1) = −1, f(2) = 5', 'متصلة، والطرفين ' + b('−1') + ' و 5'), 0], [t('continuous, f(0) = 3, f(4) = 1', 'متصلة، والطرفين 3 و 1'), 1], [t('continuous, f(1) = 2, f(3.2) = −0.112', 'متصلة، والطرفين 2 و ' + b('−0.112')), 0],
            [t('1/x with f(−2) = −0.5, f(3) = 0.333', 'الدالة ' + b('1/x') + ' من ' + b('−2') + ' لـ 3'), 1], [t('continuous, f(1) = −5, f(2) = −14', 'متصلة، والطرفين ' + b('−5') + ' و ' + b('−14')), 1], [t('continuous, f(−1) = −1, f(0) = 2', 'متصلة، والطرفين ' + b('−1') + ' و 2'), 0]]} /></${Box}>
          <${P} small=${true}>${X('The trap is <code>1/x</code>: the signs are opposite, but it is <b>not continuous</b> at 0, so the theorem does not apply.', 'الفخ هو <code>1/x</code>: الإشارتين مختلفتين بس هي <b>مش متصلة</b> عند الصفر، فالنظرية ماتنفعش.')}</${P}>`),

        page(html`
          <${H1}>${t('Trap the root, then shrink the trap', 'احبس الجذر وبعدين ضيّق عليه')}</${H1}>
          <${P}>${X('Bisection finds the root <b>between two points</b>, so it is a <b>bracketing method</b>. (Newton-Raphson is an <b>open</b> method.)', 'الطريقة بتدور على الجذر <b>بين نقطتين</b>، فهي <b>bracketing method</b>. أما نيوتن فهي <b>open method</b>.')}</${P}>
          <${OL} items=${[t('Take the mid-point ' + tex`x_m` + ' between ' + tex`x_\ell` + ' and ' + tex`x_u` + '.', 'خد النص ' + tex`x_m` + ' بين ' + tex`x_\ell` + ' و ' + tex`x_u` + '.'), t('Now there are two new intervals: ' + tex`[x_\ell,x_m]` + ' and ' + tex`[x_m,x_u]` + '.', 'بقى عندك فترتين: ' + tex`[x_\ell,x_m]` + ' و ' + tex`[x_m,x_u]` + '.'), t('If ' + tex`f(x_\ell)f(x_m)<0` + ' the root is in the first, otherwise in the second.', 'لو ' + tex`f(x_\ell)f(x_m)<0` + ' الجذر في الأولى، غير كده في التانية.'), t('Repeat. The interval is <b>halved</b> every time and you zero in on the root.', 'كرر. الفترة <b>بتتقسم نصين</b> كل مرة لحد ما تقفل على الجذر.')]} />
          <${Curve} f=${F.f25} a=${1} b=${2} mid=${true} h=${86} label="The middle of [1, 2] is positive, so the left half is kept" />
          <${Hand}>${t('Keep the half where the SIGN CHANGES.', 'خلي النص اللي الإشارة بتتغير فيه.')}</${Hand}>`, t('The idea', 'الفكرة')),

        page(html`
          <${H2}>${t('Only the sign counts', 'المهم الإشارة بس')}</${H2}>
          <${Box} kind="brain">${S('f(a) = −1, f(b) = 5, and at the middle f(m) = −0.0001. Are we done?', 'عند a الدالة ' + b('−1') + ' وعند b بـ 5، وعند النص ' + b('−0.0001') + '. خلصنا كده؟')}</${Box}>
          <${P} small=${true}>${X('No. −0.0001 is small but it is <b>not zero</b>. It is negative like f(a), so the root is in [m, b]. How big the value is does not matter.', 'لأ. القيمة صغيرة بس <b>مش صفر</b>. وهي سالبة زي الطرف a، يبقى الجذر بين m و b. وكبر القيمة مش فارق.')}</${P}>
          <${H2}>${t('Same thing, three names', 'حاجة واحدة وتلات أسامي')}</${H2}>
          <${TB} head=${true} cols="1.7fr .7fr .7fr .8fr" rows=${[[t('Where', 'فين'), t('left', 'شمال'), t('right', 'يمين'), t('middle', 'النص')], [t('Algorithm, course book', 'الـ algorithm وكتاب المادة'), tex`x_\ell`, tex`x_u`, tex`x_m`], [t('Section 1.3.1, Example 1', 'جزء 1.3.1 ومثال 1'), tex`a_1`, tex`b_1`, tex`p_1`], [t('<b>Simple steps, exams</b>', '<b>الخطوات البسيطة والامتحان</b>'), 'a', 'b', tex`x_0`]]} />`),
        page(html`
          <${H1}>${t('The method, word for word', 'الطريقة بالحرف')}</${H1}>
          <${P} small=${true}>${X('Suppose f is <b>continuous</b> on [a, b] and f(a), f(b) have <b>opposite signs</b>. By the IVT a number p exists in (a, b) with ' + tex`f(p)=0` + '. It works when there is more than one root too, but for simplicity we assume the root is <b>unique</b>.', 'نفترض إن f <b>متصلة</b> على ' + b('[a, b]') + ' والطرفين <b>إشارتهم مختلفة</b>. من الـ IVT فيه p جوه الفترة و ' + tex`f(p)=0` + '. الطريقة شغالة لو فيه أكتر من جذر، بس للتبسيط بنفترض إنه <b>واحد</b>.')}</${P}>
          <${Def}>${X('The method calls for a repeated <b>halving (bisecting)</b> of subintervals of [a, b] and, at each step, <b>locating the half</b> containing p.', 'الطريقة: <b>نقسم الفترة نصين</b> كل مرة، وفي كل خطوة <b>نحدد النص</b> اللي فيه p.')}</${Def}>
          ${ex(t('Begin', 'البداية'), [t('Set ' + tex`a_1=a` + ', ' + tex`b_1=b` + ', and let ' + tex`p_1` + ' be the midpoint:', 'حط ' + tex`a_1=a` + ' و ' + tex`b_1=b` + '، و ' + tex`p_1` + ' هي النص:'), texd`p_1=a_1+\frac{b_1-a_1}{2}=\frac{a_1+b_1}{2}`], true)}
          <${P} small=${true}>${X('If ' + tex`f(p_1)=0` + ', then ' + tex`p=p_1` + ' and we are done.', 'لو ' + tex`f(p_1)=0` + ' يبقى ' + tex`p=p_1` + ' وخلصنا.')}</${P}>`, t('The method step by step', 'الطريقة خطوة خطوة')),

        page(html`
          <${H2}>${t('If f(p₁) is not zero', 'لو القيمة عند النص مش صفر')}</${H2}>
          <${P} small=${true}>${X('Then it has the same sign as <b>one</b> of the two ends:', 'يبقى إشارتها زي <b>واحد</b> من الطرفين:')}</${P}>
          ${ex(t('Same sign as f(a₁)', 'نفس إشارة الطرف الشمال'), [t('p is in ' + tex`(p_1,b_1)` + '.', 'الجذر في ' + tex`(p_1,b_1)` + '.'), texd`a_2=p_1,\quad b_2=b_1`])}
          ${ex(t('Opposite sign to f(a₁)', 'عكس إشارة الطرف الشمال'), [t('p is in ' + tex`(a_1,p_1)` + '.', 'الجذر في ' + tex`(a_1,p_1)` + '.'), texd`a_2=a_1,\quad b_2=p_1`])}
          <${P} small=${true}>${X('Then reapply the process to ' + tex`[a_2,b_2]` + ', and so on.', 'وبعدين كرر نفس الكلام على ' + tex`[a_2,b_2]` + ' وهكذا.')}</${P}>
          <${Hand} arrow="right">${t('The middle replaces the end that has ITS sign.', 'النص بياخد مكان الطرف اللي زيه في الإشارة.')}</${Hand}>
          <${Talk} who="dev">${X('So only one end moves each time. The other stays where it is.', 'يعني طرف واحد بس بيتحرك كل مرة، والتاني ثابت مكانه.')}</${Talk}>`),

        page(html`<${Fig} name="nu-5-halving" head=${t('The figure of the slide, step by step', 'رسمة السلايد خطوة خطوة')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Be the method (Sheet 3, question 2)', 'إنت الطريقة (Sheet 3 سؤال 2)')}>${S(tex`x^2+2x-8=0` + ' in [1, 4], two iterations. Choose the half.', 'المعادلة ' + tex`x^2+2x-8=0` + ' على ' + b('[1, 4]') + '، خطوتين. اختار النص الصح.')}
            <${Gap} h=${6} /><${Halve} id="g-q2" f=${F.q2} a=${1} b=${4} n=${2} /></${Box}>
          <${Reveal} id="r-q2">${ex(t('On paper', 'على الورق'), [texd`f(1)=-5,\quad f(4)=16`, texd`x_0=\tfrac{1+4}{2}=2.5,\quad f=3.25>0`, texd`x_1=\tfrac{1+2.5}{2}=1.75,\quad f=-1.4375`, t('Now in [1.75, 2.5]. The exact root is 2.', 'بقى في ' + b('[1.75, 2.5]') + '، والجذر المظبوط 2.')], true)}</${Reveal}>`),

        page(html`${exam(mq('q-q2', /^Usingthebisectionmethodtosolvex2\+2x−8/), sheet)}
          <${Hand}>${t('1.5 is half the LENGTH. The middle needs a + b.', 'الرقم 1.5 ده نص الطول. النص محتاج a + b.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The algorithm in five lines', 'الـ algorithm في خمس سطور')}</${H1}>
          <${OL} items=${[
            t('Choose ' + tex`x_\ell` + ' and ' + tex`x_u` + ' as two guesses for the root such that ' + tex`f(x_\ell)f(x_u)<0` + ': f changes sign between them.', 'اختار ' + tex`x_\ell` + ' و ' + tex`x_u` + ' بحيث ' + tex`f(x_\ell)f(x_u)<0` + '، يعني الدالة بتغير إشارتها بينهم.'),
            t('Estimate the root: ' + tex`x_m=\frac{x_\ell+x_u}{2}`, 'قدر الجذر: ' + tex`x_m=\frac{x_\ell+x_u}{2}`),
            t('Check ' + tex`f(x_\ell)f(x_m)` + ':<br/><b>negative</b>: ' + tex`x_u=x_m` + '<br/><b>positive</b>: ' + tex`x_\ell=x_m` + '<br/><b>zero</b>: the root is ' + tex`x_m` + '. <b>Stop.</b>', 'شوف ' + tex`f(x_\ell)f(x_m)` + ':<br/><b>سالب</b>: ' + tex`x_u=x_m` + '<br/><b>موجب</b>: ' + tex`x_\ell=x_m` + '<br/><b>صفر</b>: الجذر هو ' + tex`x_m` + ' و <b>اقف</b>.'),
            t('Find the new ' + tex`x_m` + ' and the error ' + tex`|\varepsilon_a|` + ' (next page).', 'هات ' + tex`x_m` + ' الجديدة والخطأ ' + tex`|\varepsilon_a|` + ' (الصفحة الجاية).'),
            t('If ' + tex`|\varepsilon_a|>\varepsilon_s` + ' go to step 3, else stop. Also stop if the iterations pass the <b>maximum allowed</b>, and notify the user.', 'لو ' + tex`|\varepsilon_a|>\varepsilon_s` + ' ارجع لخطوة 3، غير كده اقف. وكمان اقف لو عديت <b>أقصى عدد مسموح</b> وبلغ المستخدم.')]} />
          <${Hand}>${t('Negative product: the RIGHT end moves.', 'الضرب سالب: الطرف اليمين هو اللي يتحرك.')}</${Hand}>`, t('The algorithm', 'الـ algorithm')),

        page(html`
          <${H2}>${t('How far did the answer move?', 'الإجابة اتحركت قد إيه؟')}</${H2}>
          <${Def}>${X('<b>Absolute relative approximate error</b>' + texd`|\varepsilon_a|=\left|\frac{x_m^{new}-x_m^{old}}{x_m^{new}}\right|\times100` + 'new = the present iteration, old = the previous one. ' + tex`\varepsilon_s` + ' = the pre-specified tolerance.', 'الـ <b>absolute relative approximate error</b>' + texd`|\varepsilon_a|=\left|\frac{x_m^{new}-x_m^{old}}{x_m^{new}}\right|\times100` + 'الـ new من الخطوة الحالية والـ old من اللي قبلها. و ' + tex`\varepsilon_s` + ' هي الحد المسموح.')}</${Def}>
          ${ex(t('Example: from 1.25 to 1.375', 'مثال: من 1.25 لـ 1.375'), [t('The absolute difference is 0.125.', 'الفرق المطلق 0.125.'), texd`\frac{0.125}{1.375}\times100=9.09\%`], true)}
          <${Box} kind="watch">${S('Divide by the <b>new</b> value. Dividing by the old one, 1.25, gives 10%: wrong.', 'اقسم على القيمة <b>الجديدة</b>. لو قسمت على القديمة 1.25 هتطلع ' + b('10%') + ' وده غلط.')}</${Box}>`),

        page(html`<${Fig} name="nu-5-algo" head=${t('The algorithm at work (5% is our choice)', 'الـ algorithm وهو شغال (الحد المسموح من عندنا)')} />`),

        page(html`
          <${H1}>${t('When do I stop?', 'أقف إمتى؟')}</${H1}>
          ${ex(t('A given number of iterations', 'عدد خطوات محدد'), [t('"Find the first three iterations": calculate that many midpoints and stop. The 2025/2026 final asked this.', 'لو قال "first three iterations" احسب العدد ده من الأنصاص واقف. وده اللي فاينال ' + b('2025/2026') + ' طلبه.')])}
          ${ex(t('A tolerance ε: the three tests in the course files', 'حد مسموح ε: التلات اختبارات اللي في ملفات المادة'), [texd`|p_n-p_{n-1}|<\varepsilon`, texd`\frac{|p_n-p_{n-1}|}{|p_n|}<\varepsilon`, texd`|f(p_n)|<\varepsilon`], true)}
          <${P} small=${true}>${X('Without more knowledge about f or p, the <b>second</b> is the best: it comes closest to testing the <b>relative error</b>. The solved exercise uses the <b>first</b>.', 'لو مانعرفش حاجة زيادة عن الدالة، <b>التاني</b> هو الأحسن لأنه أقرب حاجة للـ <b>relative error</b>. والتمرين المحلول مستخدم <b>الأول</b>.')}</${P}>`, t('When to stop', 'نقف إمتى')),

        page(html`
          <${H1}>${t('Example 1: the big one', 'مثال 1: الكبير')}</${H1}>
          <${P} small=${true}>${X('Lecture example and Sheet 3 question 6: show that' + texd`f(x)=x^3+4x^2-10=0` + 'has a root in [1, 2], and approximate it to at least within ' + tex`10^{-4}` + '.', 'مثال المحاضرة وسؤال 6 في الشيت: اثبت إن' + texd`f(x)=x^3+4x^2-10=0` + 'ليها جذر في ' + b('[1, 2]') + '، وهاته بدقة ' + tex`10^{-4}` + ' على الأقل.')}</${P}>
          ${ex(t('Show it', 'الإثبات'), [texd`f(1)=1+4-10=-5`, texd`f(2)=8+16-10=14`, t('f is <b>continuous</b> and the signs are opposite, so by the <b>IVT</b> there is a root in [1, 2].', 'الدالة <b>متصلة</b> والإشارتين مختلفتين، يبقى من الـ <b>IVT</b> فيه جذر في ' + b('[1, 2]') + '.')], true)}
          <${Curve} f=${F.ex1} a=${1} b=${2} mid=${true} h=${92} label="x cubed plus 4x squared minus 10 on [1, 2]" />
          <${Hand}>${t('"Show that" wants the word continuous.', 'كلمة "اثبت" عايزة منك كلمة متصلة.')}</${Hand}>`, t('Example 1', 'مثال 1')),

        page(html`${exam(mq('q-show', /^Toshowthatf\(x\)=x3\+4x2−10/), sheet)}`),

        page(html`
          ${ex(t('The first steps', 'أول الخطوات'), [texd`p_1=1.5,\quad f=2.375>0`, t('Take [1, 1.5].', 'خد ' + b('[1, 1.5]') + '.'), texd`p_2=1.25,\quad f=-1.796875<0`, t('Take [1.25, 1.5], whose midpoint is 1.375. Go on like this.', 'خد ' + b('[1.25, 1.5]') + ' ونصها 1.375. وكمل كده.')], true)}
          ${exam(mq('q-lec', /f\(1\.5\)=2\.375\.Whichintervalisused/), sheet)}`),

        page(html`
          <${H2}>${t('All 13 iterations', 'الـ 13 خطوة كلهم')}</${H2}>
          <${NT} cols="24px 1fr 1fr 1.35fr 1fr" head=${['n', 'a<sub>n</sub>', 'b<sub>n</sub>', 'p<sub>n</sub>', 'f(p<sub>n</sub>)']} rows=${bis(F.ex1, 1, 2, 13).map((r, i) => [String(i + 1), num(r.a, 6), num(r.b, 6), num(r.m, 9), r.fm])} on=${8} />
          <${P} small=${true}>${X('a and b are shown with 6 decimals; the slide prints 9. Never round while iterating.', 'قيم a و b هنا بـ 6 أرقام عشرية والسلايد كاتب 9. وماتقربش وإنت بتحسب.')}</${P}>
          <${Hand}>${t('Look at row 9. Remember it.', 'بص على الصف 9 وافتكره.')}</${Hand}>`),

        page(html`
          <${H2}>${t('How good is p₁₃?', 'القيمة رقم 13 كويسة قد إيه؟')}</${H2}>
          ${ex(t('Absolute error', 'الخطأ المطلق'), [texd`|p-p_{13}|<|b_{14}-a_{14}|`, texd`=|1.365234375-1.365112305|`, texd`=0.000122070`])}
          ${ex(t('Relative error, since ' + tex`|a_{14}|<|p|`, 'الخطأ النسبي، لأن ' + tex`|a_{14}|<|p|`), [texd`\frac{|p-p_{13}|}{|p|}<\frac{|b_{14}-a_{14}|}{|a_{14}|}\le9.0\times10^{-5}`, t('Below ' + tex`10^{-4}` + ': 13 iterations are enough as a <b>relative</b> error.', 'أقل من ' + tex`10^{-4}` + '، يعني 13 خطوة كفاية كخطأ <b>نسبي</b>.')], true)}
          <${P} small=${true}>${X('‡ The slide prints ' + tex`a_{145}` + '; it must be ' + tex`a_{14}` + '. For an <b>absolute</b> ' + tex`10^{-4}` + ' the bound needs one more: ' + tex`p_{14}=1.365173340` + ', bound 0.000061.', 'السلايد كاتب ' + tex`a_{145}` + ' والصح ' + tex`a_{14}` + ' ‡. ولو عايز ' + tex`10^{-4}` + ' كخطأ <b>مطلق</b> محتاج خطوة كمان: ' + tex`p_{14}=1.365173340` + ' وحدها 0.000061.')}</${P}>`),

        page(html`<${Fig} name="nu-5-bench" head=${t('The bench: all ten equations of the lecture', 'الورشة: العشر معادلات بتوع المحاضرة')} />`),
        page(html`
          <${H1}>${t('A promise you can compute', 'وعد تقدر تحسبه')}</${H1}>
          <${Def}>${X('<b>Theorem:</b> if f is continuous on [a, b] and ' + tex`f(a)f(b)<0` + ', bisection generates a sequence ' + tex`\{p_n\}` + ' that approximates a zero p of f with' + texd`|p_n-p|\le\frac{b-a}{2^n},\quad n\ge1`, '<b>النظرية:</b> لو f متصلة على ' + b('[a, b]') + ' و ' + tex`f(a)f(b)<0` + '، القيم ' + tex`p_n` + ' بتقرب من الجذر p والخطأ' + texd`|p_n-p|\le\frac{b-a}{2^n},\quad n\ge1`)}</${Def}>
          ${ex(t('Why?', 'ليه؟'), [t('The interval is halved each time:', 'الفترة بتتقسم نصين كل مرة:'), texd`b_n-a_n=\frac{b-a}{2^{n-1}}`, t('p is inside it and ' + tex`p_n` + ' is its <b>middle</b>, so the distance is at most <b>half</b> of it.', 'الجذر جواها و ' + tex`p_n` + ' في <b>نصها</b>، فالمسافة بالكتير <b>نص</b> الطول.')])}
          <${Hand}>${t('You know the error BEFORE you start.', 'إنت عارف الخطأ قبل ما تبدأ.')}</${Hand}>`, t('The error bound', 'حد الخطأ')),

        page(html`
          <${H2}>${t('How many iterations do I need?', 'محتاج كام خطوة؟')}</${H2}>
          <${Def}>${X('For an accuracy ε, ' + tex`\frac{b-a}{2^n}\le\varepsilon` + ' gives' + texd`n\ge\frac{\ln\left(\frac{b-a}{\varepsilon}\right)}{\ln2}` + 'Round <b>up</b>. (log to base 10 works too.)', 'لدقة ε، من ' + tex`\frac{b-a}{2^n}\le\varepsilon` + ' يطلع' + texd`n\ge\frac{\ln\left(\frac{b-a}{\varepsilon}\right)}{\ln2}` + 'وقرب <b>لفوق</b>. وممكن تستخدم log للأساس 10.')}</${Def}>
          ${ex(t('Example 1 again: [1, 2], accuracy ' + tex`10^{-3}`, 'مثال 1 تاني: الفترة ' + b('[1, 2]') + ' بدقة ' + tex`10^{-3}`), [texd`n\ge\frac{\ln1000}{\ln2}=9.97`, t('So <b>10 iterations</b>. For ' + tex`10^{-4}` + ': 13.29, so 14.', 'يبقى <b>10 خطوات</b>. ولو ' + tex`10^{-4}` + ' تطلع 13.29 يبقى 14.')], true)}
          <${Box} kind="watch">${S('n counts <b>midpoints</b>. If you call the first one ' + tex`x_0` + ', the n-th midpoint is ' + tex`x_{n-1}` + '.', 'حرف n هو عدد <b>الأنصاص</b>. لو سميت الأول ' + tex`x_0` + ' يبقى رقم n اسمه ' + tex`x_{n-1}` + '.')}</${Box}>`),

        page(html`
          <${H2}>${t('Only a bound: look at row 9', 'ده حد أقصى بس: بص على الصف 9')}</${H2}>
          <${NT} cols="42px 1.3fr 1fr 1.1fr" head=${['', 'value', 'bound', 'real error']} rows=${(() => { const R = bis(F.ex1, 1, 2, 13), z = bis(F.ex1, 1, 2, 60)[59].m, row = i => ['p<sub>' + (i + 1) + '</sub>', num(R[i].m, 9), num(1 / 2 ** (i + 1), 6), num(Math.abs(R[i].m - z), 7)]; return [row(8), row(12), ['root', num(z, 9), '', '']]; })()} on=${0} />
          <${P} small=${true}>${X('For ' + tex`p_9` + ' the bound is about ' + tex`2\times10^{-3}` + ', but the real error is about ' + tex`4.4\times10^{-6}` + ': <b>much smaller</b>.', 'عند ' + tex`p_9` + ' الحد حوالي ' + tex`2\times10^{-3}` + ' والخطأ الحقيقي حوالي ' + tex`4.4\times10^{-6}` + '، يعني <b>أصغر بكتير</b>.')}</${P}>
          <${Talk} who="dev">${X('And p₉ is <b>closer</b> than p₁₃! Why did we go on?', 'والقيمة التاسعة <b>أقرب</b> من رقم 13! إحنا كملنا ليه؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('I only see signs and the length of the bracket. I can pass a very good value and leave it.', 'أنا شايف الإشارات وطول الفترة بس. ممكن أعدي على قيمة ممتازة وأسيبها.')}</${Talk}>
          <${Hand}>${t('The promise improves every step. The luck does not.', 'المضمون بيتحسن كل خطوة. الحظ لأ.')}</${Hand}>`),

        page(html`<${Fig} name="nu-5-bound" head=${t('The bound against the real error', 'الحد الأقصى قصاد الخطأ الحقيقي')} />`),

        page(html`
          <${H1}>${t('Simple steps: write this in the exam', 'الخطوات البسيطة: اكتب ده في الامتحان')}</${H1}>
          <${P} small=${true}>${X('The equation is ' + tex`F(x)=0` + ', ' + tex`x\in[a,b]` + '.', 'المعادلة ' + tex`F(x)=0` + ' والفترة ' + tex`x\in[a,b]` + '.')}</${P}>
          <${OL} items=${[
            t(tex`x_0=\frac{a+b}{2}` + ', then the sign of ' + tex`f(x_0)` + '.', 'احسب ' + tex`x_0=\frac{a+b}{2}` + ' وشوف إشارة ' + tex`f(x_0)` + '.'),
            t('If ' + tex`f(x_0)>0` + ': ' + tex`x_1\in[a,x_0]` + ', so ' + tex`x_1=\frac{a+x_0}{2}` + '. Find the sign of ' + tex`f(x_1)` + '.', 'لو ' + tex`f(x_0)>0` + ' يبقى ' + tex`x_1\in[a,x_0]` + ' و ' + tex`x_1=\frac{a+x_0}{2}` + '. وشوف إشارة ' + tex`f(x_1)` + '.'),
            t('If ' + tex`f(x_1)` + ' is negative: ' + tex`x_2\in[x_1,x_0]` + ', so ' + tex`x_2=\frac{x_1+x_0}{2}` + '. And so on.', 'لو ' + tex`f(x_1)` + ' سالبة يبقى ' + tex`x_2\in[x_1,x_0]` + ' و ' + tex`x_2=\frac{x_1+x_0}{2}` + '، وهكذا.')]} />
          <${Box} kind="watch">${S('‡ These lines are for ' + tex`f(a)<0` + ' and ' + tex`f(b)>0` + '. If f(a) is <b>positive</b>, a positive ' + tex`f(x_0)` + ' sends you to ' + tex`[x_0,b]` + '. Safe for both: take the half whose ends have <b>opposite signs</b>.', 'السطور دي لما ' + tex`f(a)<0` + ' و ' + tex`f(b)>0` + ' ‡. لو الطرف a <b>موجب</b>، القيمة الموجبة بتوديك ' + tex`[x_0,b]` + '. والآمن دايما: خد النص اللي طرفيه <b>إشارتهم مختلفة</b>.')}</${Box}>`, t('Simple steps', 'الخطوات البسيطة')),

        page(html`<${Fig} name="nu-5-signs" head=${t('No interval given? Make a sign table', 'مفيش فترة؟ اعمل جدول إشارات')} />`),

        page(html`
          <${H2}>${t('The exam example: x³ − x − 1', 'مثال الامتحان')}</${H2}>
          <${P} small=${true}>${X('Slide example, Sheet 3 question 4 and an essay of the 2025/2026 final: ' + tex`f(x)=x^3-x-1` + '. No interval, so a <b>sign table</b> with x = 0, 1, 2, ...', 'مثال السلايد وسؤال 4 في الشيت ومقالي فاينال ' + b('2025/2026') + ': ' + tex`f(x)=x^3-x-1` + '. مفيش فترة، يبقى <b>جدول إشارات</b> بـ 0 و 1 و 2.')}</${P}>
          <${NT} cols="1.2fr 1fr 1fr 1fr" head=${['x', '0', '1', '2']} rows=${[['f(x)', ...[0, 1, 2].map(F.f25)]]} />
          <${P} small=${true}>${X('The sign changes between 1 and 2: the root is in [1, 2].', 'الإشارة اتغيرت بين 1 و 2، يبقى الجذر في ' + b('[1, 2]') + '.')}</${P}>
          <${Box} kind="pencil" title=${t('Your turn: three iterations', 'دورك: تلات خطوات')}><${Halve} id="g-f25" f=${F.f25} a=${1} b=${2} n=${3} /></${Box}>`, t('x³ − x − 1', 'المثال الأول')),

        page(html`${exam(mq('q-q4', /^Thefirstthreeapproximationstotherootofx3−x−1/), sheet)}`),

        page(html`
          ${exam(html`${S('<b>Final 2025/2026, essay.</b> Find the first three iterations of ' + tex`f(x)=x^3-x-1` + ' by using the bisection method.', 'مقالي <b>فاينال ' + b('2025/2026') + '</b>: هات أول تلات iterations للدالة ' + tex`f(x)=x^3-x-1` + ' بطريقة الـ bisection.')}
          <${Gap} h=${6} /><${Reveal} id="w-25">${ex(t('What to write', 'تكتب إيه'), [t('Sign table: f(0) = −1, f(1) = −1, f(2) = 5, so the root is in [1, 2].', 'جدول الإشارات: القيم ' + b('−1, −1, 5') + ' عند 0 و 1 و 2، يبقى الجذر في ' + b('[1, 2]') + '.'), texd`x_0=1.5,\ f=0.875\Rightarrow[1,1.5]`, texd`x_1=1.25,\ f=-0.2969\Rightarrow[1.25,1.5]`, texd`x_2=1.375,\ f=0.2246\Rightarrow[1.25,1.375]`, t('The three iterations are <b>1.5, 1.25, 1.375</b>.', 'التلات قيم هم <b>' + b('1.5, 1.25, 1.375') + '</b>.')], true)}</${Reveal}>`)}
          <${Box} kind="watch">${S('Slide error ‡: it prints 1.3125 as the middle of [1.25, 1.5]. That middle is ' + tex`x_2=1.375` + '; ' + tex`x_3=1.3125` + ' comes next. (True root 1.324718.)', 'غلطة سلايد ‡: كاتب 1.3125 على إنها نص ' + b('[1.25, 1.5]') + '. النص ده ' + tex`x_2=1.375` + '، و ' + tex`x_3=1.3125` + ' هي اللي بعدها. والجذر الحقيقي 1.324718.')}</${Box}>`),

        page(html`
          <${H1}>${t('First move to the right: x³ − x − 2', 'أول حركة لليمين')}</${H1}>
          <${P} small=${true}>${X('Sheet 3 question 1 and the essay of <b>Final 2022/2023</b> (version 1): ' + tex`x^3-x-2=0` + ' on [1, 2]. ' + tex`f(1)=-2` + ', ' + tex`f(2)=4` + ': there is a root.', 'سؤال 1 في الشيت ومقالي <b>فاينال ' + b('2022/2023') + '</b> النسخة الأولى: ' + tex`x^3-x-2=0` + ' على ' + b('[1, 2]') + '. الطرفين ' + tex`f(1)=-2` + ' و ' + tex`f(2)=4` + ' يبقى فيه جذر.')}</${P}>
          <${Trace} f=${F.f22} a=${1} b=${2} n=${8} />
          <${P} small=${true}>${X('No number of iterations is given, so write your own rule: stop when ' + tex`|x_n-x_{n-1}|<0.01` + ': ' + tex`|x_7-x_6|=0.0039` + ', so <b>x ≈ 1.52</b>. The true root is 1.521380.', 'مش قايل كام خطوة، يبقى اقف لما ' + tex`|x_n-x_{n-1}|<0.01` + '. عندنا ' + tex`|x_7-x_6|=0.0039` + ' يبقى <b>الجذر 1.52</b> تقريبا، والحقيقي 1.521380.')}</${P}>
          <${Hand} red=${true}>${t('f(1.5) is small. Small does not mean stop!', 'قيمة صغيرة مش معناها اقف!')}</${Hand}>`, t('x³ − x − 2', 'المثال التاني')),

        page(html`${exam(mq('q-q1', /^Determinetherootoftheequationx3−x−2/), sheet)}`),
        page(html`
          <${H1}>${t('One cubic, three roots', 'معادلة واحدة وتلات جذور')}</${H1}>
          <${P} small=${true}>${X('Solved exercise: solutions of' + texd`x^3-7x^2+14x-6=0` + 'accurate to within ' + tex`10^{-2}` + ' on a. [0, 1], b. [1, 3.2], c. [3.2, 4]. Stop when ' + tex`|p_n-p_{n-1}|<10^{-2}` + '.', 'تمرين محلول: حلول' + texd`x^3-7x^2+14x-6=0` + 'بدقة ' + tex`10^{-2}` + ' على تلات فترات: ' + b('[0, 1]') + ' و ' + b('[1, 3.2]') + ' و ' + b('[3.2, 4]') + '. ونقف لما ' + tex`|p_n-p_{n-1}|<10^{-2}` + '.')}</${P}>
          <${NT} cols="1.2fr 1fr 1fr 1fr 1fr" head=${['x', '0', '1', '3.2', '4']} rows=${[['f(x)', ...[0, 1, 3.2, 4].map(F.cub)]]} />
          <${Curve} f=${F.cub} a=${.2} b=${4} h=${116} label="The cubic crosses the axis three times between 0.2 and 4" />
          <${Hand}>${t('The sign flips three times, so three brackets, three roots.', 'الإشارة اتقلبت تلات مرات: تلات فترات وتلات جذور.')}</${Hand}>`, t('Three roots', 'التلات جذور')),

        page(html`
          <${Box} kind="pencil" title=${t('Part b: f(a) is POSITIVE', 'الفترة التانية: الطرف a موجب')}>${S('Careful, the lazy rule fails here. First four steps on [1, 3.2]:', 'خد بالك، القاعدة المحفوظة مش هتنفع هنا. أول أربع خطوات على ' + b('[1, 3.2]') + ':')}<${Gap} h=${5} /><${Halve} id="g-b" f=${F.cub} a=${1} b=${3.2} n=${4} /></${Box}>
          <${P} small=${true}>${X(tex`f(2.1)=1.791` + ' is positive <b>like f(a)</b>, so go <b>right</b>.', 'عند 2.1 القيمة موجبة <b>زي الطرف a</b>، يبقى روح <b>يمين</b>.')}</${P}>`),

        page(html`
          <${H2}>${t('All the midpoints', 'كل الأنصاص')}</${H2}>
          <${NT} cols="26px 1fr 1fr 1fr" head=${['i', 'a. [0, 1]', 'b. [1, 3.2]', 'c. [3.2, 4]']} rows=${(() => { const c = [bis(F.cub, 0, 1, 7), bis(F.cub, 1, 3.2, 8), bis(F.cub, 3.2, 4, 7)]; return Array.from({ length: 8 }, (_, i) => [String(i + 1), ...c.map(R => R[i] ? num(R[i].m, 6) + (R[i].fm > 0 ? ' +' : ' −') : '')]); })()} />
          <${P} small=${true}>${X('The sign beside each number is the sign of f there.', 'الإشارة اللي جنب كل رقم هي إشارة الدالة عنده.')}</${P}>
          <${TB} head=${true} cols="1fr 1.1fr 1fr 1.2fr" rows=${[[t('interval', 'الفترة'), t('last change', 'آخر فرق'), t('answer', 'الإجابة'), t('exact ‡', 'المظبوط ‡')], [b('[0, 1]'), '0.0078', '<b>0.5859</b>', '0.5858'], [b('[1, 3.2]'), '0.0086', '<b>3.0023</b>', '3'], [b('[3.2, 4]'), '0.00625', '<b>3.4188</b>', '3.4142']]} />
          <${P} small=${true}>${X('Exact: ' + tex`2-\sqrt2` + ', 3 and ' + tex`2+\sqrt2` + '. All three answers are within 0.01 ‡.', 'الجذور المظبوطة ' + tex`2-\sqrt2` + ' و 3 و ' + tex`2+\sqrt2` + '، والتلات إجابات في حدود 0.01 ‡.')}</${P}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Sheet 3, question 3', 'سؤال 3 في Sheet 3')}>${S('Show that ' + tex`x^2+3x-5=0` + ' has a root in [1, 2] and find the first three approximations.', 'اثبت إن ' + tex`x^2+3x-5=0` + ' ليها جذر في ' + b('[1, 2]') + ' وهات أول تلات قيم.')}<${Gap} h=${5} /><${Halve} id="g-q3" f=${F.q3} a=${1} b=${2} n=${3} /></${Box}>
          <${P} small=${true}>${X('Write first: f is continuous, ' + tex`f(1)=-1<0` + ', ' + tex`f(2)=5>0` + '. (The exact root is 1.1926.)', 'اكتب الأول: الدالة متصلة و ' + tex`f(1)=-1<0` + ' و ' + tex`f(2)=5>0` + '. والجذر المظبوط 1.1926.')}</${P}>`, t('The rest of Sheet 3', 'باقي Sheet 3')),

        page(html`${exam(mq('q-q3', /^Thefirstthreeapproximationstotherootofx2\+3x−5/), sheet)}`),

        page(html`
          <${Box} kind="pencil" title=${t('Sheet 3, question 5: negative numbers', 'سؤال 5: أرقام سالبة')}>${S(tex`x^3-2x^2+2=0` + ' in [−1, 0], three times. ' + tex`f(-1)=-1` + ', ' + tex`f(0)=2` + '.', 'المعادلة ' + tex`x^3-2x^2+2=0` + ' على ' + b('[−1, 0]') + ' تلات مرات. الطرفين ' + tex`f(-1)=-1` + ' و ' + tex`f(0)=2` + '.')}<${Gap} h=${5} /><${Halve} id="g-q5" f=${F.q5} a=${-1} b=${0} n=${3} /></${Box}>
          <${P} small=${true}>${X('Mind the order: [−1, −0.5] is the <b>left</b> half of [−1, 0]. (The true root is −0.8393.)', 'خد بالك من الترتيب: ' + b('[−1, −0.5]') + ' هي النص <b>الشمال</b> من ' + b('[−1, 0]') + '. والجذر الحقيقي ' + b('−0.8393') + '.')}</${P}>`),

        page(html`${exam(mq('q-q5', /^Usingthebisectionmethodthreetimesforx3−2x2\+2/), sheet)}`),

        page(html`
          <${H1}>${t('A ball in the water', 'كورة في المية')}</${H1}>
          <${P} small=${true}>${X('Course book example: a ball of radius R = 5.5 cm (0.055 m) and specific gravity 0.6 floats. The depth x under water satisfies' + texd`x^3-0.165x^2+3.993\times10^{-4}=0`, 'مثال كتاب المادة: كورة نصف قطرها ' + b('5.5 cm') + ' يعني 0.055 متر و specific gravity 0.6 عايمة. العمق x اللي تحت المية بيحقق' + texd`x^3-0.165x^2+3.993\times10^{-4}=0`)}</${P}>
          ${ex(t('The interval comes from the physics', 'الفترة جاية من الفيزيا'), [t('The depth is between 0 and the diameter 2R:', 'العمق بين صفر والقطر 2R:'), texd`0\le x\le0.11`, texd`f(0)=3.993\times10^{-4}>0`, texd`f(0.11)=-2.662\times10^{-4}<0`], true)}
          <${Curve} f=${F.ball} a=${0} b=${.11} mid=${true} h=${108} label="The ball's cubic on [0, 0.11], positive at 0 and negative at 0.11" />`, t('The floating ball', 'الكورة العايمة')),

        page(html`
          <${H2}>${t('Ten iterations of the ball', 'عشر خطوات للكورة')}</${H2}>
          <${NT} cols="26px 1fr 1fr 1fr 1fr" head=${['i', 'xℓ', 'xᵤ', 'x<sub>m</sub>', '|ε<sub>a</sub>| %']} rows=${(() => { const R = bis(F.ball, 0, .11, 10); return [0, 1, 2, 9].map(i => [String(i + 1), num(R[i].a, 5), num(R[i].b, 5), num(R[i].m, 5), i ? num(Math.abs((R[i].m - R[i - 1].m) / R[i].m) * 100, i > 5 ? 4 : 2) : '']); })()} />
          <${P} small=${true}>${X('Three iterations give 0.06875 with 20%. The book goes on to iteration 10: <b>x ≈ 0.06241</b> with 0.1721%.', 'بعد تلات خطوات 0.06875 والخطأ ' + b('20%') + '. والكتاب كمل لحد 10: <b>العمق 0.06241</b> والخطأ ' + b('0.1721%') + '.')}</${P}>
          ${ex(t('Significant digits at least correct', 'عدد الأرقام المعنوية الصح على الأقل'), [t('The largest m with ' + tex`|\varepsilon_a|\le0.5\times10^{2-m}` + ':', 'أكبر m بتحقق ' + tex`|\varepsilon_a|\le0.5\times10^{2-m}` + ':'), texd`m\le2-\log_{10}(0.3442)=2.463`, t('So <b>m = 2</b>. (0.3442 = 0.1721 / 0.5.) Round <b>down</b> here.', 'يبقى <b>m بتساوي 2</b>. والرقم 0.3442 هو 0.1721 على 0.5. وهنا بنقرب <b>لتحت</b>.')], true)}`),

        page(html`
          <${H1}>${t('Good and bad', 'الحلو والوحش')}</${H1}>
          ${ex(t('Advantages', 'المميزات'), [t('<b>a)</b> <b>Always convergent</b>: it brackets the root, so it is guaranteed to converge.', 'الأولى: <b>دايما بتوصل</b> (always convergent) لأن الجذر محبوس بين نقطتين.'), t('<b>b)</b> The interval is halved, so one can <b>guarantee the error</b>.', 'التانية: الفترة بتتقسم نصين، فتقدر <b>تضمن حد للخطأ</b>.')], true)}
          ${ex(t('Drawbacks', 'العيوب'), [
            t('<b>a)</b> <b>Slow</b>: it only halves the interval.', 'الأول: <b>بطيئة</b>، لأنها تنصيف للفترة وبس.'),
            t('<b>b)</b> If one of the guesses is <b>closer to the root</b>, it takes a <b>larger</b> number of iterations. (It sees only signs ‡.)', 'التاني: لو واحد من التخمينين <b>أقرب للجذر</b> هتاخد خطوات <b>أكتر</b>، لأنها شايفة الإشارات بس ‡.'),
            t('<b>c)</b> If f just <b>touches</b> the axis (' + tex`x^2=0` + '), no two guesses have opposite signs.', 'التالت: لو المنحنى <b>بيلمس</b> المحور بس زي ' + tex`x^2=0` + '، مفيش نقطتين إشارتهم مختلفة.'),
            t('<b>d)</b> It may converge on a <b>singularity</b>, a point where f becomes infinite and reverses sign.', 'الرابع: ممكن تروح لـ <b>singularity</b>، يعني نقطة الدالة عندها لا نهائية وإشارتها بتتقلب.')])}`, t('Advantages and drawbacks', 'المميزات والعيوب')),

        page(html`<${Fig} name="nu-5-fail" head=${t('Watch it fail', 'شوفها وهي بتفشل')} />`),

        page(html`
          <${H2}>${X('The 1/x trap', 'فخ الدالة ' + b('1/x'))}</${H2}>
          ${ex(null, [texd`f(x)=\frac1x,\quad x_\ell=-2,\quad x_u=3`, t(tex`f(x_\ell)f(x_u)<0` + ', so the method <b>starts</b>. But f is <b>not continuous</b> at 0 and has <b>no root</b>.', 'الضرب ' + tex`f(x_\ell)f(x_u)<0` + ' فالطريقة <b>هتبدأ</b>. بس الدالة <b>مش متصلة</b> عند الصفر و <b>مالهاش جذر</b>.')], true)}
          <${NT} cols="28px 1.5fr 1fr 1fr" head=${['i', 'interval', 'x<sub>i</sub>', 'f(x<sub>i</sub>)']} rows=${bis(x => 1 / x, -2, 3, 5).map((r, i) => [String(i), iv(r.a, r.b), num(r.m), r.fm])} />
          <${Talk} who="lens">${X('The middles go to 0, but |f| <b>grows</b>. At a real root |f| shrinks.', 'الأنصاص رايحة للصفر، بس قيمة الدالة <b>بتكبر</b>. عند الجذر الحقيقي بتصغر.')}</${Talk}>
          <${Hand} red=${true}>${t('This is why the theorem says "continuous".', 'عشان كده النظرية قالت "متصلة".')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: Bisection and Newton. (Our own dialogue.)', 'الليلة: الـ bisection ونيوتن. (حوار من عندنا.)')} />
          <${Chat} names=${['Bisection', 'Newton']} lines=${A ? [
            [0, 'أنا <b>دايما بوصل</b>. الجذر محبوس عندي بين نقطتين.'], [1, 'وبتوصل بعد قد إيه؟ أنا <b>open method</b>: تخمين واحد ومماس، وبجري.'],
            [0, 'وساعات بتجري بعيد عن الجذر. أنا أقدر <b>أضمن الخطأ</b> قبل ما أبدأ.'], [1, 'صح. بس محتاج 10 خطوات عشان ' + tex`10^{-3}` + '.'],
            [0, 'يبقى أبدأ أنا بـ <b>الإشارات</b> بس، وأديك <b>أول قيمة كويسة</b>.'], [1, 'اتفقنا، وأنا أكمل بسرعة. وده فعلا استخدامك المشهور.']
          ] : [
            [0, 'I <b>always converge</b>. The root is trapped between my two points.'], [1, 'After how long? I am an <b>open method</b>: one guess, one tangent, and I run.'],
            [0, 'Sometimes away from the root. I can <b>guarantee the error</b> before I start.'], [1, 'True. But you need 10 steps for ' + tex`10^{-3}` + '.'],
            [0, 'Then I go first, with <b>signs</b> only, and give you a <b>good first approximation</b>.'], [1, 'Deal, and I finish fast. That is what you are often used for.']]} />`),

        page(html`<${Dumb} qa=${A ? [
          ['هو لازم أحسب حاصل الضرب؟', 'لأ. بص على الإشارتين بس. الضرب السالب هو نفس معنى الإشارتين المختلفتين.'],
          ['لو القيمة عند النص صفر بالظبط؟', 'يبقى النص هو الجذر. اقف.'],
          ['أقرب وأنا بحسب؟', 'لأ. قرب بس الرقم اللي بتكتبه في الآخر.'],
          ['لو الإشارتين زي بعض يبقى مفيش جذر؟', 'مش شرط. ممكن فيه جذرين. جرب نقط تانية جوه الفترة.'],
          ['كل خطوة بتكسبني كام رقم عشري؟', 'تقريبا رقم واحد كل 3 أو 4 خطوات، لأن ' + tex`2^{10}\approx10^3` + ' ‡.']
        ] : [
          ['Do I have to compute the product?', 'No. Look at the two signs. A negative product means nothing more than opposite signs.'],
          ['What if f at the middle is exactly 0?', 'Then the middle is the root. Stop.'],
          ['Do I round while I iterate?', 'No. Round only the number you write at the end.'],
          ['Same signs: so there is no root?', 'Not certain. There may be two. Try other points inside.'],
          ['How many decimals do I win per step?', 'About one decimal for every 3 or 4 steps, because ' + tex`2^{10}\approx10^3` + ' ‡.']]} />`, t('Questions', 'أسئلة')),

        page(html`<${Box} kind="exam" title=${ours}>${own('o-1', [4, 4, 2, 2], /^Bisectionisusedforx2−2/, /^Howmanyiterationsguarantee/, /^Bisectiononx2−3=0/, /alwaysconverges/)}</${Box}>`, t('Practice', 'تدريب')),
        page(html`<${Box} kind="exam" title=${ours}>${own('o-2', [4, 4, 2], /^Twosuccessivemidpoints/, /^Afterthreemidpointson/, /^Forcosx−x=0/)}</${Box}>`),
        page(html`<${Box} kind="exam" title=${ours}>${own('o-3', [2, 1], /canNOTbracket/, /^Inthealgorithm,whatdoyoudo/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الشرط: الدالة <b>متصلة</b> والطرفين <b>إشارتهم مختلفة</b>، يبقى فيه جذر <b>على الأقل</b>.', 'النص: ' + tex`x_0=\frac{a+b}{2}` + '. وخلي النص اللي <b>الإشارة بتتغير</b> فيه.', 'طريقة <b>bracketing</b> واسمها كمان <b>binary-search</b>.', 'مفيش فترة؟ <b>جدول إشارات</b> بـ 0 و 1 و 2.', 'الخطأ: ' + tex`\left|\frac{new-old}{new}\right|\times100` + '، والقسمة على <b>الجديدة</b>.', 'الحد: ' + tex`\frac{b-a}{2^n}` + '. وعدد الخطوات بنقربه <b>لفوق</b>.', 'أول تلات قيم لـ ' + tex`x^3-x-1` + ' هم ' + b('1.5, 1.25, 1.375') + '، وجذر ' + tex`x^3-x-2` + ' هو 1.52.', 'المميزات: دايما بتوصل، والخطأ مضمون.', 'العيوب: بطيئة، والتخمين القريب مابيفيدش، واللمس، والـ singularity.'
          ] : [
            'Condition: f <b>continuous</b> and <b>opposite signs</b> at the ends: <b>at least one</b> root.', 'Middle: ' + tex`x_0=\frac{a+b}{2}` + '. Keep the half where the <b>sign changes</b>.', 'A <b>bracketing</b> method, also called <b>binary-search</b>.', 'No interval? A <b>sign table</b> with 0, 1, 2, ...', 'Error: ' + tex`\left|\frac{new-old}{new}\right|\times100` + ', divided by the <b>new</b> value.', 'Bound: ' + tex`\frac{b-a}{2^n}` + '. Round the number of iterations <b>up</b>.', 'First three for ' + tex`x^3-x-1` + ': 1.5, 1.25, 1.375. The root of ' + tex`x^3-x-2` + ' is 1.52.', 'Good: always convergent, guaranteed error.', 'Bad: slow; a near guess does not help; touching curves; singularities.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can trap any root', 'دلوقتي تقدر تحبس أي جذر')}</${H1}>
            <${P}>${t('Two signs, one middle, and patience.', 'إشارتين ونص وشوية صبر.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
