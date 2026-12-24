// Head First chapter for Statistics and Probability Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Discrete random variables: the two definitions, discrete and continuous, the probability distribution and its two conditions, building it from coins, valid or not, words into symbols,
// finding a constant, graph and histogram, mean, standard deviation and variance with both formulas. Every fact and example comes from the lecture's notes; what is marked "ours" is ours.
// Tables, sums, means and variances are computed here from x and P(x).
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat4')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat4';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.28em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math), .hfb .hfp .hf-stat4-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.14em; }
.hfb .hf-stat4-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-stat4-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-stat4-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-stat4-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat4-ex > p, .hf-ar .hf-stat4-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat4-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-stat4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-stat4-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-stat4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-stat4-nt{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; background:var(--paper); }
.hfb .hf-stat4-nt > span{ padding:3px 1px; font:600 13.5px/1.3 var(--body); font-variant-numeric:tabular-nums; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; text-align:center; }
.hfb .hf-stat4-nt > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); } .hfb .hf-stat4-nt > span.k{ font-weight:800; background:var(--hf-grey); }
.hfb .hf-stat4-nt > span.s{ font-weight:800; border-top:2px solid var(--hf-line); } .hfb .hf-stat4-nt > span.on{ background:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); } .hfb .hf-stat4-nt > span.no{ color:var(--hf-red); font-weight:800; }
.hfb .hf-stat4-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c5; }
.hfb .hf-stat4-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c5; }
.hfb .hf-stat4-ol li::before{ content:counter(c5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-stat4-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-stat4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-stat4-rp{ display:grid; gap:6px; direction:ltr; text-align:left; }
.hfb .hf-stat4-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-stat4-rp .q small, .hfb .hf-stat4-rp .st small{ font:600 12.5px/1.2 var(--body); color:var(--graphite); } .hfb .hf-stat4-rp .hf-stat4-nt{ margin:4px 0; }
.hfb .hf-stat4-rp .st{ margin:0; font:500 13.5px/1.35 var(--body); color:var(--ink); border-bottom:1.5px solid var(--hf-line); padding-bottom:5px; } .hfb .hf-stat4-rp .st small{ display:block; margin-bottom:2px; }
.hfb .hf-stat4-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-stat4-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-stat4-rp .tf .os{ margin:0; }
.hfb .hf-stat4-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-stat4-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-stat4-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-stat4-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-stat4-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; text-align:right; }
.hfb .hf-stat4-svg{ display:block; width:100%; height:auto; } .hfb .hf-stat4-svg text{ fill:var(--ink); font:600 14.5px var(--body); text-anchor:middle; direction:ltr; unicode-bidi:isolate; } .hfb .hf-stat4-svg text.b{ fill:var(--hf-k); font-weight:800; }
.hfb .hf-stat4-svg .r{ fill:color-mix(in srgb, var(--hf-k) 35%, var(--paper)); stroke:var(--hf-k); stroke-width:1.8; } .hfb .hf-stat4-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.5; } .hfb .hf-stat4-svg .l{ fill:none; stroke:var(--hf-k); stroke-width:4; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const sum = a => a.reduce((x, y) => x + y, 0);
  const F = (v, d) => (+v).toFixed(d).replace('-', '−'), N = (v, d = 4) => String(+(+v).toFixed(d)).replace('-', '−');   // fixed and shortest numbers, with a real minus sign
  const Ex = ({ t, k, children }) => html`<div className=${'hf-stat4-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-stat4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-stat4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  // a table of numbers, always left to right. rows: arrays; head: first row dark; side: first column grey; last: a sum row; mark(i, j) returns extra classes
  const NT = ({ rows, cols, head, side, last, mark }) => html`<div className="hf-stat4-nt hf-in" style=${{ gridTemplateColumns: cols || `repeat(${rows[0].length}, minmax(0,1fr))` }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${[head && i === 0 ? 'h' : side && j === 0 ? 'k' : '', last && i === rows.length - 1 ? 's' : '', mark ? mark(i, j) || '' : ''].join(' ')}>${T(String(c))}</span>`))}</div>`;
  // a distribution lying down: x on top, P(x) under it
  const Dist = ({ x, p, d = 2, s, on, no }) => html`<${NT} side=${true} cols=${`46px repeat(${x.length}, minmax(0,1fr))`} rows=${[['x', ...x.map(v => N(v))], ['P(x)', ...(s || p.map(v => F(v, d)))]]} mark=${(i, j) => j && on && on(x[j - 1]) ? 'on' : i && j && no && no(p[j - 1]) ? 'no' : ''} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat4-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model /g, ' ');
  // the text of a question; a <pre> table inside it becomes a real table that fits the page
  const QT = ({ s }) => html`<span>${String(s).split(/<pre>|<\/pre>/).map((x, i) => i % 2 ? html`<${NT} key=${i} side=${true} rows=${(r => r.map(y => y.length < Math.max(...r.map(z => z.length)) ? [''].concat(y) : y))(x.trim().split('\n').map(y => y.trim().split(/\s+/)))} />` : html`<${React.Fragment} key=${i}>${T(x.replace(/^\s*<br\s*\/?>/, ''))}</${React.Fragment}>`)}</span>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below. stem: text all of them share, shown once
  function Rapid({ id, qs, cols = 4, stem }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    const cut = q => { if (!stem) return ['', q]; const m = stem.exec(q), k = m ? m.index + m[0].length : 0; return [q.slice(0, k), q.slice(k).replace(/^\s*<br\s*\/?>/, '')]; };
    return html`<div className="hf-stat4-rp hf-in">${stem && html`<div className="st"><small>${strip(qs[0][0].src || '')}</small><${QT} s=${cut(qs[0][0].q)[0]} /></div>`}${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><div className="q"><${QT} s=${(i + 1) + '. ' + cut(q.q)[1]} /> <small>${!q.src || stem ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></div>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  // the course's own tables
  const EX2 = { x: [0, 1, 2, 3], p: [.20, .15, .25, .40] }, ERR = { x: [0, 1, 2, 3, 4], p: [.73, .16, .06, .04, .01] }, EX4 = { x: [0, 1, 2, 3, 4, 5], p: [.02, .20, .30, .30, .10, .08] }, CARS = { x: [0, 1, 2, 3, 4], p: [.10, .20, .30, .30, .10] };
  const NEWS = { x: [15, 16, 17, 18, 19, 20], p: [.05, .10, .25, .30, .20, .10] }, B13 = { x: [0, 1, 2, 3], p: [.1, .3, .5, .1] }, PROF = { x: [4.5, 1.2, -2.3], p: [.32, .51, .17] };
  const mean = D => sum(D.x.map((v, i) => v * D.p[i])), ex2 = D => sum(D.x.map((v, i) => v * v * D.p[i])), vari = D => ex2(D) - mean(D) ** 2;
  // the working tables: x, P, xP and, for the lecture formula, x² and x²P; for the book's definition (x − μ)² and (x − μ)²P
  const MeanT = ({ D, d = 2 }) => html`<${NT} head=${true} last=${true} rows=${[['x', 'P(x)', 'x P(x)'], ...D.x.map((x, i) => [N(x), F(D.p[i], 2), F(x * D.p[i], d)]), ['Σ', F(sum(D.p), 2), F(mean(D), d)]]} mark=${(i, j) => i > D.x.length && j === 2 ? 'on' : ''} />`;
  const VarT = ({ D, d = 2, e = 2 }) => html`<${NT} head=${true} last=${true} rows=${[['x', 'P(x)', 'x P(x)', 'x²', 'x² P(x)'], ...D.x.map((x, i) => [N(x), F(D.p[i], 2), F(x * D.p[i], d), N(x * x), F(x * x * D.p[i], e)]), ['Σ', F(sum(D.p), 2), F(mean(D), d), '', F(ex2(D), e)]]} mark=${(i, j) => i > D.x.length && (j === 2 || j === 4) ? 'on' : ''} />`;
  const DefT = ({ D }) => { const m = mean(D), q = D.x.map((x, i) => (x - m) ** 2 * D.p[i]); return html`<${NT} head=${true} last=${true} cols="28px 1fr 1.25fr 1.1fr 1.35fr" rows=${[['x', 'P(x)', 'x − μ', '(x−μ)²', '(x−μ)²P'], ...D.x.map((x, i) => [x, F(D.p[i], 2), F(x - m, 1), F((x - m) ** 2, 2), F(q[i], 3)]), ['Σ', F(sum(D.p), 2), '', '', F(sum(q), 3)]]} mark=${(i, j) => i > D.x.length && j === 4 ? 'on' : ''} />`; };
  const TOSS = ['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT'], heads = o => o.split('H').length - 1;

  H.chapters.stat[4] = {
    title: 'Discrete Random Variables', kicker: 'Chapter 4', run: 'numbers from luck',
    ar: { title: 'المتغيرات العشوائية الـ discrete', kicker: 'الفصل 4', run: 'أرقام من الحظ' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[4]) || {}).quiz || [];
      const norm = s => strip(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(w => w && noref(w))] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const sq = (id, stem, ...res) => html`<${Rapid} id=${id} stem=${stem} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب'), ours = t('Practice questions (ours)', 'أسئلة تدريب من عندنا');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A friend tosses a coin three times and pays you 1 pound for every head. Before he starts: how much will you get? And how sure are you?', 'صاحبك هيرمي عملة تلات مرات، وهيديك جنيه على كل head. قبل ما يبدأ: هتاخد كام؟ ومتأكد قد إيه؟')}</${Box}>
          <${P} small=${true}>${X('You cannot name one number. But you can list <b>every possible number</b> with its <b>probability</b>. That list is this whole chapter. (Our example.)', 'مش هتعرف تقول رقم واحد. بس تقدر تكتب <b>كل الأرقام الممكنة</b> وقدام كل رقم <b>احتماله</b>. القايمة دي هي الفصل كله. (مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 2: the sample space and P.', 'محتاج من محاضرة 2: الـ sample space والاحتمال.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>المتغيرات العشوائية` : html`Chapter four<br/>Random variables`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Numbers from Luck', 'أرقام من الحظ')}</${H1}></div>
          <${Talk} who="dice">${X('I give you outcomes: HHT, a six, a rainy day. I never promise anything.', 'أنا بدّيك نواتج: HHT، أو ستة، أو يوم مطر. ومابوعدش بحاجة.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('And I turn them into <b>numbers</b>, each with its <b>probability</b>. Then we can calculate.', 'وأنا بحولهم <b>لأرقام</b>، وقدام كل رقم <b>احتماله</b>. وساعتها نقدر نحسب.')}</${Talk}>
          <${P}>${X('Three jobs: <b>check</b> the table, <b>read</b> probabilities from it, and find its <b>mean</b> and <b>standard deviation</b>.', 'عندنا تلات شغلانات: <b>نراجع</b> الجدول، و <b>نقرا</b> منه الاحتمالات، ونجيب <b>المتوسط</b> و <b>الانحراف المعياري</b>.')}</${P}>
          <${Hand} arrow="right">${t('One table with 5 true or false items: a favourite of the finals!', 'جدول وتحته 5 جمل صح وغلط: حبيب الفاينل!')}</${Hand}>`, t('Random variable', 'المتغير العشوائي')),

        page(html`
          <${H1}>${t('One thing, two definitions', 'حاجة واحدة وتعريفين')}</${H1}>
          <${Def}>${X('<b>1.</b> A <b>random variable</b> is a variable whose value is <b>determined by the outcome of an experiment</b>. It represents an uncertain outcome.', 'التعريف الأول: الـ <b>random variable</b> متغير قيمته <b>بتتحدد من نتيجة تجربة</b>. يعني ناتج مش مؤكد.')}</${Def}>
          <${Def}>${X('<b>2.</b> A <b>random variable</b> is a <b>function</b> that associates a <b>real number</b> with each element in the sample space.', 'التعريف التاني: هو <b>function</b> بتدي <b>رقم حقيقي</b> لكل عنصر في الـ sample space.')}</${Def}>
          <${P} small=${true}>${X('The course book says the same as 2: a function that assigns a real number to each element in the sample space of a random experiment.', 'كتاب المادة بيقول نفس التعريف التاني بالظبط: رقم حقيقي لكل عنصر في الـ sample space.')}</${P}>
          <${P} small=${true}>${X('Toss a coin <b>twice</b>, x = the number of heads:', 'ارمي عملة <b>مرتين</b>، و x هي عدد الـ heads:')}</${P}>
          <${NT} side=${true} cols="80px repeat(4, 1fr)" rows=${[['outcome', 'HH', 'HT', 'TH', 'TT'], ['x', ...['HH', 'HT', 'TH', 'TT'].map(heads)]]} />
          <${Hand} red=${true}>${t('HH is an outcome. 2 is a value of x. Always a number!', 'الـ HH ناتج، والـ 2 هي قيمة x. دايمًا رقم!')}</${Hand}>`),

        page(html`
          <${H1}>${t('Do you count it or measure it?', 'بتعده ولا بتقيسه؟')}</${H1}>
          <${Def}>${X('<b>Discrete random variable:</b> assumes <b>countable values</b>. The book: only certain clearly separated values, usually the result of <b>counting</b>.', 'الـ <b>discrete</b>: قيمه <b>بتتعد</b> (countable values). والكتاب: قيم منفصلة عن بعض، وغالبًا جاية من <b>العد</b>.')}</${Def}>
          <${Def}>${X('<b>Continuous random variable</b> (book): can assume an <b>infinite number of values</b> within a given range, usually the result of some type of <b>measurement</b>.', 'الـ <b>continuous</b> (الكتاب): بياخد <b>عدد لا نهائي من القيم</b> جوه مدى معين، وغالبًا جاي من <b>قياس</b>.')}</${Def}>
          <${Svg} h=${74} label="Separate points at 0, 1, 2, 3 against one solid line"><path className="g" d="M14 26H140" />${[0, 1, 2, 3].map(v => html`<g key=${v}><circle cx=${24 + v * 35} cy="26" r="6" fill="var(--hf-k)" /><text x=${24 + v * 35} y="50">${v}</text></g>`)}<path className="l" d="M180 26H306" /><text x="243" y="50">0 → 3</text><text x="77" y="70" className="b">heads</text><text x="243" y="70" className="b">time</text></${Svg}>
          <${Box} kind="watch">${S('Quick test: "<b>the number of</b> ..." is discrete. "The time, length, distance or weight of ..." is continuous.', 'اختبار سريع: لو قال <b>the number of</b> تبقى discrete. ولو قال time أو length أو distance أو weight تبقى continuous.')}</${Box}>`, t('Discrete and continuous', 'الـ discrete والـ continuous')),

        page(html`
          <${H2}>${t('All twelve examples', 'الاتناشر مثال كلهم')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr" rows=${A ? [['بيتعد (discrete)', 'بيتقاس (continuous)'], ['عدد الموظفين في شركة (محاضرة)', 'المسافة اللي الطلبة بتقطعها للكلية'], ['عدد الـ heads في 3 رميات (محاضرة)', 'وقت السواقة للشغل'], ['عدد عملاء البنك في ساعة معينة (محاضرة)', 'مدة نومة العصر'], ['عدد الطلبة في الفصل، وعدد الأولاد في الأسرة', 'مدة مكالمة تليفون معينة'], ['عدد العربيات اللي بتدخل المغسلة في ساعة', 'طول كل برنامج في الراديو'], ['عدد القروض في بنك مصر الأسبوع اللي فات', 'وزن كل طالب في الفصل']] : [['Discrete (count)', 'Continuous (measure)'], ['employees working at a company (lecture)', 'the distance students travel to class'], ['heads obtained in three tosses of a coin (lecture)', 'the time it takes to drive to work'], ['customers visiting a bank during any given hour (lecture)', 'the length of an afternoon nap'], ['students in a class, children in a family', 'the length of time of a particular phone call'], ['cars entering a carwash in an hour', 'the length of each program on the radio'], ['loans, or home mortgages approved, at Misr Bank last week', 'the weight of each student in this class']]} />
          <${P} small=${true}>${X('In the left column every line starts with "the number of". What is not marked (lecture) is from the book.', 'كل سطر في العمود الأول بيبدأ بـ "عدد". واللي مش مكتوب جنبه محاضرة يبقى من الكتاب.')}</${P}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>D</b> discrete or <b>C</b> continuous? (Our own list.)', 'الحرف <b>D</b> discrete و <b>C</b> continuous. (من عندنا.)')}
          <${Sort} id="s-dc" bins=${[['D', 'discrete'], ['C', 'continuous']]} items=${[
            [t('goals in a match', 'عدد الأهداف في ماتش'), 0], [t('the time of a 100 m race', 'زمن سباق 100 متر'), 1], [t('the temperature at noon', 'درجة الحرارة الضهر'), 1], [t('broken bulbs in a box', 'عدد اللمبات المكسورة في كرتونة'), 0],
            [t('the weight of a parcel', 'وزن طرد'), 1], [t('messages you get today', 'عدد الرسايل النهارده'), 0], [t('the height of a tree', 'طول شجرة'), 1], [t('sixes in ten throws', 'عدد الستات في 10 رميات زهر'), 0]]} /></${Box}>
          <${Hand}>${t('A very big count is still a count: discrete.', 'العدد الكبير أوي برضه عدد: discrete.')}</${Hand}>`),

        page(html`${exam(rq('r-def', 2, /^Arandomvariableisafunction/, /countablevaluesiscalledadiscrete/, /countablevaluesiscalledacontinuous/))}
          <${Hand}>${t('Two papers asked "countable": once discrete, once continuous. Read to the last word.', 'كلمة countable جت مرتين: مرة discrete ومرة continuous. اقرا لآخر كلمة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The table that tells everything', 'الجدول اللي بيقول كل حاجة')}</${H1}>
          <${Def}>${X('<b>Probability distribution of a discrete random variable:</b> lists <b>all the possible values</b> that the random variable can assume and their <b>corresponding probabilities</b>.', 'الـ <b>probability distribution</b>: قايمة فيها <b>كل القيم الممكنة</b> للمتغير، وقدام كل قيمة <b>احتمالها</b>.')}</${Def}>
          <${Dist} x=${EX2.x} p=${EX2.p} />
          <${P}>${X('It must satisfy <b>two conditions</b>:', 'ولازم يحقق <b>شرطين</b>:')}</${P}>
          ${ex(t('Condition 1: each one', 'الشرط الأول: كل واحد لوحده'), [texd`0\le P(x)\le 1\ \text{for each }x`], true)}
          ${ex(t('Condition 2: all together', 'الشرط التاني: كلهم مع بعض'), [texd`\sum P(x)=1`], true)}
          <${Hand}>${t('0 and 1 themselves are allowed.', 'الصفر والواحد نفسهم مسموحين.')}</${Hand}>`, t('Probability distribution', 'التوزيع الاحتمالي')),

        page(html`
          <${H2}>${t('How the book says it', 'الكتاب بيقولها إزاي')}</${H2}>
          <${P} small=${true}>${X('A listing of all the outcomes of an experiment and the probability associated with each outcome. Three characteristics:', 'قايمة بكل نواتج التجربة والاحتمال بتاع كل ناتج. وليها تلات خصائص:')}</${P}>
          <${OL} items=${A ? ['احتمال أي ناتج <b>بين 0 و 1</b>، والاتنين داخلين.', 'النواتج <b>mutually exclusive</b>: مايحصلوش مع بعض.', 'القايمة <b>exhaustive</b>: مفيش قيمة ناقصة، فمجموع الاحتمالات 1.'] : ['The probability of a particular outcome is <b>between 0 and 1</b> inclusive.', 'The outcomes are <b>mutually exclusive</b> events.', 'The list is <b>exhaustive</b>, so the sum of the probabilities of the various events is equal to 1.']} />
          <${Box} kind="watch">${S('Not the <b>cumulative distribution function</b>! That one gives ' + tex`P(X\le x)` + ', the probability <b>added up to x</b> ‡. The list "values and their probabilities" is the <b>probability distribution</b>.', 'أوعى تلخبطه مع الـ <b>cumulative distribution function</b>! دي بتدي ' + tex`P(X\le x)` + '، يعني الاحتمال <b>المتجمع لحد x</b> ‡. أما القيم واحتمالاتها فاسمها <b>probability distribution</b>.')}</${Box}>
          <${P} small=${true}>${X('Same table, both ways:', 'نفس الجدول بالطريقتين:')}</${P}>
          <${NT} side=${true} cols="80px repeat(4, 1fr)" rows=${[['x', ...EX2.x], ['P(x)', ...EX2.p.map(v => F(v, 2))], ['P(X ≤ x)', ...EX2.p.map((_, i) => F(sum(EX2.p.slice(0, i + 1)), 2))]]} />`),

        page(html`${exam(rq('r-cdf', 2, /^Thecumulativedistributionfunction/))}
          <${Dumb} qa=${A ? [['ينفع احتمال في الجدول يبقى صفر؟', 'أيوه. الشرط ' + tex`0\le P(x)\le1` + ' والصفر داخل. المهم الباقي يجمع 1.'], ['لو جمعت وطلع 0.99؟', 'لو الأرقام متقربة ممكن يبقى تقريب. لو الأرقام مضبوطة زي جداول الامتحان، يبقى مش valid. ‡']] : [['Can a probability in the table be 0?', 'Yes. The condition is ' + tex`0\le P(x)\le1` + ', and 0 is included. The rest must still add to 1.'], ['My sum is 0.99. Is the table wrong?', 'If the numbers were rounded, that may be rounding. If they are exact, as in the exam tables, it is not valid. ‡']]} />`),

        page(html`
          <${H1}>${t('Make your own table', 'اعمل الجدول بنفسك')}</${H1}>
          <${OL} items=${A ? ['اكتب الـ <b>sample space</b>.', 'اكتب <b>قيمة x</b> قدام كل ناتج.', 'عد كام ناتج بيدي كل قيمة، و <b>اقسم على العدد الكلي</b>.', 'اتأكد إن <b>المجموع 1</b>.'] : ['Write the <b>sample space</b>.', 'Write the <b>value of x</b> beside each outcome.', 'Count how many outcomes give each value and <b>divide by the total</b>.', 'Check that the <b>sum is 1</b>.']} />
          ${ex(t('Board: a coin is tossed twice, x = heads', 'السبورة: عملة مرتين، و x عدد الـ heads'), [t('S = {HH, HT, TH, TT}', 'الـ sample space هي ' + b('{HH, HT, TH, TT}')), texd`P(0)=\tfrac14,\quad P(1)=\tfrac24,\quad P(2)=\tfrac14`], true)}
          <${Box} kind="watch">${S('x has three values, but they are <b>not</b> 1/3 each. One head can happen in <b>two</b> ways: HT and TH.', 'عندنا 3 قيم لـ x بس كل واحدة <b>مش</b> بتلت. الـ head الواحدة ليها <b>طريقتين</b>: HT و TH.')}</${Box}>
          <${Hand} arrow="right">${t('Three tosses? Watch it happen.', 'طب 3 رميات؟ اتفرج عليها.')}</${Hand}>`, t('Building a distribution', 'بناء التوزيع')),

        page(html`<${Fig} name="st-coins3" head=${t('Eight results become a distribution', 'تمن نواتج بيتحولوا لتوزيع')} />`),

        page(html`
          <${H2}>${t('Three tosses, x = number of heads (book)', 'تلات رميات، و x عدد الـ heads (الكتاب)')}</${H2}>
          <${NT} head=${true} last=${true} cols="64px 1.4fr 1.2fr" rows=${[['x', 'results', 'P(x)'], ...[0, 1, 2, 3].map(v => { const L = TOSS.filter(o => heads(o) === v); return [v, L.join(', '), L.length + '/8 = ' + F(L.length / 8, 3)]; }), ['Σ', TOSS.length + ' results', '8/8 = 1.000']]} />
          ${ex(t('Check', 'المراجعة'), [texd`\tfrac18+\tfrac38+\tfrac38+\tfrac18=\tfrac88=1`])}
          <${Box} kind="brain">${S('Your friend from page 1 pays 1 pound per head. Which two amounts are the most likely, and how likely together?', 'صاحبك في أول صفحة بيدفع جنيه على كل head. إيه أكتر مبلغين متوقعين؟ واحتمالهم مع بعض كام؟')}
          <${Gap} h=${6} /><${Reveal} id="v-coin">${S('1 or 2 pounds: ' + tex`\frac38+\frac38=\frac68=0.75` + '.', 'جنيه أو اتنين: ' + tex`\frac38+\frac38=\frac68=0.75` + '.')}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Same coin, another variable', 'نفس العملة ومتغير تاني')}</${H2}>
          <${P} small=${true}>${X('The midterm asked: x = the number of <b>heads minus</b> the number of <b>tails</b> in three tosses.', 'الميدترم سأل: x هي عدد الـ <b>heads ناقص</b> عدد الـ <b>tails</b> في 3 رميات.')}</${P}>
          <${NT} head=${true} cols="1.5fr 1fr 50px 54px" rows=${[['results', 'H − T', 'x', 'P(x)'], ...[3, 2, 1, 0].map(h => { const L = TOSS.filter(o => heads(o) === h); return [L.join(', '), h + ' − ' + (3 - h), N(2 * h - 3), L.length + '/8']; })]} />
          <${Box} kind="watch">${S('A random variable <b>may be negative</b>. A <b>probability may not</b>. And the values of x are the <b>numbers</b> 3, 1, −1, −3, not a list of outcomes such as HHH.', 'قيمة x <b>ممكن تبقى سالبة</b>، لكن <b>الاحتمال لأ</b>. وقيم x هي <b>الأرقام</b> ' + b('3, 1, −1, −3') + ' مش قايمة نواتج زي HHH.')}</${Box}>
          <${Talk} who="lens">${X('If the answer shows letters where x should be, it is false.', 'لو لقيت حروف مكان قيم x، يبقى الكلام غلط.')}</${Talk}>`),

        page(html`${exam(rq('r-hmt', 2, /numberofheadsminusthenumberoftails/))}
          <${Box} kind="pencil" title=${t('Ours', 'من عندنا')}>${own('o-coin', 4, /^Afaircoinistossedtwice/)}</${Box}>`),

        page(html`
          <${H1}>${t('Real or fake?', 'سليم ولا مضروب؟')}</${H1}>
          <${P} small=${true}>${X('Lecture Example 1: explain whether or not each table is a valid probability distribution. If not, which condition is not satisfied?', 'مثال 1 في المحاضرة: قول كل جدول valid ولا لأ. ولو لأ، أنهي شرط مكسور؟')}</${P}>
          ${ex(b('a)'), [html`<${Dist} x=${[1, 2, 3]} p=${[-1, 0, 2]} d=${0} />`])}
          ${ex(b('b)'), [html`<${Dist} x=${[2, 4, 6]} p=${[.25, .35, .30]} />`])}
          ${ex(b('c)'), [html`<${Dist} x=${[0, 1, 2]} p=${[2 / 7, 4 / 7, 1 / 7]} s=${['2/7', '4/7', '1/7']} />`])}
          <${Box} kind="brain">${S('Decide all three before you turn the page. First look for a <b>negative</b> or a value <b>above 1</b>, then <b>add</b>.', 'احكم على التلاتة قبل ما تقلب. الأول دوّر على <b>سالب</b> أو رقم <b>أكبر من 1</b>، وبعدين <b>اجمع</b>.')}</${Box}>`, t('Valid or not?', 'الجدول valid ولا لأ؟')),

        page(html`
          <${H2}>${t('The verdict', 'الحكم')}</${H2}>
          ${ex(t('a) Not valid', 'الجدول a مش valid'), [t('One of the probabilities is <b>negative</b>: ' + tex`P(1)=-1` + '. (Also ' + tex`P(3)=2` + ' is greater than 1 ‡.) The sum is 1, but that does not save it.', 'فيه احتمال <b>سالب</b>: ' + tex`P(1)=-1` + '. (وكمان ' + tex`P(3)=2` + ' أكبر من 1 ‡.) المجموع 1 بس ده مش بينقذه.')])}
          ${ex(t('b) Not valid', 'الجدول b مش valid'), [t('The sum of all probabilities is not equal to 1:', 'مجموع الاحتمالات مش 1:'), texd`0.25+0.35+0.30=0.90`])}
          ${ex(t('c) Valid', 'الجدول c سليم (valid)'), [t('Each probability is in the range 0 to 1, and', 'كل احتمال بين 0 و 1، و'), texd`\tfrac27+\tfrac47+\tfrac17=\tfrac77=1`], true)}
          <${P} small=${true}>${X('‡ The slide proves both conditions for c, then writes "does <b>not</b> represent a valid probability distribution". That "not" is a slip.', '‡ السلايد أثبتت الشرطين في c وبعدين كتبت إنه <b>مش</b> valid. كلمة not دي غلطة كتابة.')}</${P}>`),

        page(html`<${Fig} name="st-valid" head=${t('You are the judge: eight tables', 'إنت القاضي: تمن جداول')} />`),

        page(html`
          <${H2}>${t('The book and the board', 'الكتاب والسبورة')}</${H2}>
          <${TB} head=${true} cols="1.75fr 48px 1.15fr" rows=${[[t('P(x)', 'الاحتمالات'), t('sum', 'المجموع'), t('verdict', 'الحكم')], ...[
            [[.08, .11, .39, .27], t('no: sum', 'لأ: المجموع')], [[.25, .34, .28, .13], t('<b>valid</b>', '<b>valid</b>')], [[.70, .50, -.20], t('no: negative', 'لأ: سالب'), '0.70, 0.50, −0.20'], [[1 / 3, 1 / 3, 1 / 3], t('<b>valid</b>', '<b>valid</b>'), '1/3, 1/3, 1/3'], [[.25, .35, .30], t('no: sum', 'لأ: المجموع'), '0.25, 0.35, 0.30'], [[-1, 0, .3, 1, .4], t('no: negative', 'لأ: سالب')]
          ].map(([p, v, s]) => [b(s || p.map(x => N(x)).join(', ')), b(N(sum(p), 2)), v])]} />
          <${P} small=${true}>${X('The first three are the book\'s: x = 0 to 3, x = 2 to 5 and x = 7, 8, 9. The last three are the board\'s: x = −1, 0, 1, then 2, 4, 5, then −2, −1, 0, 2, 1.', 'أول تلاتة من الكتاب وقيم x فيهم من 0 لـ 3، ومن 2 لـ 5، و 7 و 8 و 9. وآخر تلاتة من السبورة وقيم x ' + b('−1, 0, 1') + ' وبعدها ' + b('2, 4, 5') + ' وبعدها ' + b('−2, −1, 0, 2, 1') + '.')}</${P}>
          <${Box} kind="watch">${S('x does not have to start at 0, and <b>x itself may be negative</b>. Only P(x) may not.', 'مش لازم x تبدأ من صفر، و <b>x نفسها ممكن تبقى سالبة</b>. الاحتمال بس هو اللي لأ.')}</${Box}>`),

        page(html`${exam(mq('q-valid', /=2\/7,4\/7,1\/7\.Isthisavalid/), fromLec)}`),
        page(html`${exam(mq('q-neg', /Whyisthistablenotavalid/), fromBook)}
          <${Box} kind="pencil" title=${t('Ours', 'من عندنا')}>${own('o-zero', 2, /withprobability0canstillbe/)}</${Box}>`),

        page(html`
          <${H1}>${t('English into symbols', 'من كلام لرموز')}</${H1}>
          <${P} small=${true}>${X('For a <b>discrete</b> variable the sign decides whether the end value counts. <b>Add</b> P(x) of every value that fits. Here x is 0, 1, 2 or 3:', 'في الـ <b>discrete</b> العلامة هي اللي بتقول الرقم داخل ولا لأ. و <b>اجمع</b> احتمالات القيم اللي تنفع. هنا x من 0 لـ 3:')}</${P}>
          <${TB} head=${true} cols="1.55fr 1.15fr 64px" rows=${[[t('words', 'الكلام'), t('symbol', 'الرمز'), t('values', 'القيم')], [b('exactly 2'), tex`P(x=2)`, '2'], [b('less than 2, fewer than 2'), tex`P(x<2)`, b('0, 1')], [b('at most 2, no more than 2'), tex`P(x\le 2)`, b('0, 1, 2')], [b('more than 2, greater than 2'), tex`P(x>2)`, '3'], [b('at least 2'), tex`P(x\ge 2)`, b('2, 3')], [t('1 not included, 3 included', 'الواحد بره والتلاتة جوه'), tex`P(1<x\le 3)`, b('2, 3')], [t('from 0 to 3', 'من 0 لـ 3'), tex`P(0\le x\le 3)`, t('all', 'كلهم')]]} />
          <${Hand} red=${true}>${t('at LEAST 2 goes UP: 2 or more. at MOST 2 goes DOWN.', 'كلمة at least بتطلع لفوق، و at most بتنزل لتحت.')}</${Hand}>`, t('Words into symbols', 'من كلام لرموز')),

        page(html`<${Fig} name="st-words" head=${t('Pick the words, see the bars', 'اختار الكلمة وشوف الأعمدة')} />`),

        page(html`
          <${H2}>${t('The lazy way: the complement', 'طريقة الكسلان: الـ complement')}</${H2}>
          <${P} small=${true}>${X('When most values fit, subtract the few that do <b>not</b>:', 'لو معظم القيم تنفع، اطرح القليل اللي <b>ماينفعش</b>:')}</${P}>
          <${Def}>${X(texd`P(x\ge a)=1-P(x<a)` + texd`P(x>a)=1-P(x\le a)`, texd`P(x\ge a)=1-P(x<a)` + texd`P(x>a)=1-P(x\le a)`)}</${Def}>
          <${Box} kind="pencil">${S('Here x is 0, 1, 2, 3 or 4. (Ours.)', 'هنا x من 0 لـ 4. (من عندنا.)')}<${Match} id="m-w" left=${[b('at least 3'), b('at most 3'), b('more than 3'), b('fewer than 3')]} right=${[b('0, 1, 2, 3'), '4', b('3, 4'), b('0, 1, 2')]} answer=${[2, 0, 1, 3]} /></${Box}>`),

        page(html`
          <${H1}>${t('Read the table', 'اقرا الجدول')}</${H1}>
          <${P} small=${true}>${X('Lecture Example 2:', 'مثال 2 في المحاضرة:')}</${P}>
          <${Dist} x=${EX2.x} p=${EX2.p} />
          ${ex(b('a) P(x = 1)'), [t('Straight from the table: <b>0.15</b>.', 'من الجدول على طول: <b>0.15</b>.')])}
          ${ex(b('b) P(x ≤ 1)'), [texd`P(0)+P(1)=0.20+0.15=0.35`])}
          ${ex(b('c) P(1 &lt; x ≤ 3)'), [texd`P(2)+P(3)=0.25+0.40=0.65`], true)}
          <${P} small=${true}>${X('‡ The solution slide types ' + tex`1\le x` + ', but the question and the numbers use ' + tex`1<x` + '. With ' + tex`1\le x\le3` + ' it would be 0.80.', '‡ سلايد الحل كاتبة ' + tex`1\le x` + ' بالغلط، والسؤال والأرقام ' + tex`1<x` + '. لو كانت ' + tex`1\le x\le3` + ' كان الناتج 0.80.')}</${P}>`, t('Reading the table', 'قراية الجدول')),

        page(html`
          <${Dist} x=${EX2.x} p=${EX2.p} on=${x => x < 3} />
          ${ex(t('d) x is less than 3', 'المطلوب d: أقل من 3'), [texd`0.20+0.15+0.25=0.60`, t('The complement gives the same: ' + tex`1-0.40=0.60` + '.', 'والـ complement بيدي نفس الرقم: ' + tex`1-0.40=0.60` + '.')], true)}
          ${ex(t('e) x in the interval from 0 to 3', 'المطلوب e: من 0 لـ 3'), [t(tex`P(0\le x\le 3)=1` + ', because these are all the values.', 'الاحتمال ' + tex`P(0\le x\le 3)=1` + ' لأن دي كل القيم.')])}
          ${ex(t('More from the board, same table', 'زيادة من السبورة، نفس الجدول'), [tex`P(x=2)=0.25`, t(tex`P(x=4)=0` + ': 4 is <b>not in the table</b>.', 'الاحتمال ' + tex`P(x=4)=0` + ' لأن 4 <b>مش في الجدول</b>.'), texd`P(x\ge 1)=0.15+0.25+0.40=0.80`, texd`P(x<2)=0.20+0.15=0.35`])}
          <${Box} kind="watch">${S('The opposite of "at least 2" is "<b>less than</b> 2", not "at most 2".', 'عكس "at least 2" هو "<b>less than</b> 2" مش "at most 2".')}</${Box}>`),

        page(html`<${Box} kind="exam" title=${t('Lecture question, then one of ours', 'سؤال المحاضرة وبعده سؤال من عندنا')}>${rq('r-ex2', 4, /FindP\(1<x≤3\)/)}</${Box}>
          <${Box} kind="pencil" title=${t('Ours', 'من عندنا')}>${own('o-least', 2, /Whichexpressiongivestheprobability/)}</${Box}>`),

        page(html`${exam(sq('r-news', /<\/pre>/, /P\(x=16\)=0\.10/, /P\(15<x<20\)=1/, /P\(x≤19\)=0\.90/, /P\(x>17\)=0\.60/))}`),
        page(html`${exam(sq('r-tr1', /<\/pre>/, /ThevalueofCis0\.1\./, /morethanoneis0\.85/, /atmostoneis0\.20/))}`),
        page(html`${exam(sq('r-tr2', /<\/pre>/, /Xatleast3is0\.25/, /greaterthan6equals1/))}
          <${Hand}>${t('6 is the largest value: above it there is nothing.', 'الستة أكبر قيمة، وفوقها مفيش حاجة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The missing number', 'الرقم الناقص')}</${H1}>
          <${Def}>${X('<b>The probabilities add to 1.</b> Write the sum, put it equal to 1, solve. Then check that every probability is between 0 and 1.', '<b>مجموع الاحتمالات 1.</b> اكتب المجموع، ساويه بواحد، وحل. وبعدها اتأكد إن كل احتمال بين 0 و 1.')}</${Def}>
          ${ex(t('Type 1: one missing (Revision ONLINE 2023)', 'النوع 1: خانة ناقصة (Revision ONLINE 2023)'), [html`<${Dist} x=${[1, 2, 3, 4]} p=${[0, 0, 0, 0]} s=${['0.13', '0.11', 'C', '0.23']} />`, texd`C=1-(0.13+0.11+0.23)=0.53`], true)}
          ${ex(t('Then read the table', 'وبعدها اقرا الجدول'), [texd`P(x<2)=0.13`, texd`P(x\ge 3)=0.53+0.23=0.76`, texd`P(x\le 3)=0.13+0.11+0.53=0.77`])}
          <${Hand}>${t('C may hide behind k or c: same idea.', 'الـ C ممكن تيجي k أو c، نفس الفكرة.')}</${Hand}>`, t('Finding a constant', 'إيجاد الثابت')),

        page(html`<${Box} kind="exam" title=${t('From the revision sheet', 'من شيت المراجعة')}>${sq('r-rev1', /<\/pre>/, /constantCis0\.35/, /lessthan2is0\.24/)}</${Box}>`),
        page(html`<${Box} kind="exam" title=${t('From the revision sheet', 'من شيت المراجعة')}>${sq('r-rev2', /<\/pre>/, /atleast3is0\.76/, /atmost3is0\.77/)}</${Box}>
          <${P} small=${true}>${X('‡ The answer sheet marks the first one <b>False</b>, but its own working 0.53 + 0.23 is exactly 0.76: it is <b>True</b>.', '‡ ورقة الإجابات كاتبة إن الأولى <b>غلط</b>، بس حلها هي نفسها ' + b('0.53 + 0.23') + ' بيطلع 0.76 بالظبط: يبقى <b>صح</b>.')}</${P}>`),

        page(html`
          <${H2}>${t('Three more disguises', 'تلات أشكال كمان')}</${H2}>
          ${ex(t('Type 2: fractions (book)', 'النوع 2: كسور (الكتاب)'), [t('x = 1, 2, 3, 4 with 1/4, C, 1/2, 1/8:', 'قيم x من 1 لـ 4 واحتمالاتها ' + b('1/4, C, 1/2, 1/8') + ':'), texd`\tfrac14+C+\tfrac12+\tfrac18=1\Rightarrow C=\tfrac18`])}
          ${ex(t('Type 3: multiples of k', 'النوع 3: مضاعفات k'), [t('Probabilities k, 2k, 3k: add the coefficients.', 'الاحتمالات ' + b('k, 2k, 3k') + ': اجمع المعاملات.'), texd`6k=1\Rightarrow k=\tfrac16`])}
          ${ex(t('Type 4: a formula, x = 0, 1, 2, 3', 'النوع 4: دالة، و x من 0 لـ 3'), [t(tex`f(x)=c(x^2+4)` + '. Put each x in the bracket: 4, 5, 8, 13.', 'الدالة ' + tex`f(x)=c(x^2+4)` + '. عوّض بكل x في القوس: 4 و 5 و 8 و 13.'), texd`c(4+5+8+13)=30c=1`, texd`c=\tfrac1{30}`], true)}
          <${Hand} red=${true}>${t('x = 0 also counts: it gives 4, not 0!', 'أوعى تنسى الصفر: بيدي 4 مش صفر!')}</${Hand}>`),

        page(html`<${Fig} name="st-findk" head=${t('Slide until the bars add to 1', 'حرك لحد ما المجموع يبقى 1')} />`),
        page(html`${exam(rq('r-k', [4, 2, 4], /^Thevalueofkofthefollowing/, /f\(x\)=c\(x2\+4\)/, /=1\/4,C,1\/2,1\/8/))}`),

        page(html`
          <${H1}>${t('Draw it', 'ارسمها')}</${H1}>
          <${P} small=${true}>${X('The book\'s table with C = 1/8: heights 1/4, 1/8, 1/2, 1/8.', 'جدول الكتاب بعد ما C بقت تمن: الارتفاعات ' + b('1/4, 1/8, 1/2, 1/8') + '.')}</${P}>
          ${ex(t('Probability graph', 'الـ probability graph'), [t('A <b>vertical line</b> above each value of x. Its height is P(x).', '<b>خط رأسي</b> فوق كل قيمة x، وطوله هو P(x).'), html`<${Svg} h=${96} label="Vertical lines at 1, 2, 3, 4 with heights 1/4, 1/8, 1/2, 1/8"><path className="g" d="M40 78H280" />${[2, 1, 4, 1].map((e, i) => html`<g key=${i}><path className="l" d=${`M${70 + 60 * i} 78V${78 - 15 * e}`} /><text x=${70 + 60 * i} y="94">${i + 1}</text></g>`)}</${Svg}>`])}
          ${ex(t('Probability histogram', 'الـ probability histogram'), [t('<b>Touching bars of width 1</b>, each centred on its value. Edges: 0.5, 1.5, 2.5, 3.5, 4.5.', '<b>أعمدة لازقة عرضها 1</b> وقيمة x في نص العمود. الحدود: ' + b('0.5, 1.5, 2.5, 3.5, 4.5') + '.'), html`<${Svg} h=${96} label="Touching bars centred on 1, 2, 3, 4 with the same heights">${[2, 1, 4, 1].map((e, i) => html`<g key=${i}><rect className="r" x=${40 + 60 * i} y=${78 - 15 * e} width="60" height=${15 * e} /><text x=${70 + 60 * i} y="94">${i + 1}</text></g>`)}</${Svg}>`])}
          <${P} small=${true}>${X('‡ The book draws the last bar at 1/4. It must be 1/8.', '‡ الكتاب راسم آخر عمود بربع، والصح تمن.')}</${P}>`, t('Graph and histogram', 'الـ graph والـ histogram')),

        page(html`<${Fig} name="st-graphhist" head=${t('Same table, two drawings', 'جدول واحد ورسمتين')} />`),

        page(html`
          <${H2}>${t('Part (c) of the same example', 'المطلوب c في نفس المثال')}</${H2}>
          ${ex(null, [texd`P(x>1)=1-P(1)=1-\tfrac14=\tfrac34`, texd`P(0<x<2)=P(1)=\tfrac14`, texd`P(x\ge 2)=\tfrac18+\tfrac12+\tfrac18=\tfrac34`], true)}
          <${P} small=${true}>${X('‡ The book\'s question prints P(x) > 2, but its solution works out ' + tex`P(x\ge2)` + '. For "greater than 2" the answer is ' + tex`\frac12+\frac18=\frac58` + '.', '‡ سؤال الكتاب مكتوب فيه أكبر من 2، بس الحل محسوب لـ ' + tex`P(x\ge2)` + '. لو أكبر من 2 فعلًا يبقى ' + tex`\frac12+\frac18=\frac58` + '.')}</${P}>
          <${Dumb} qa=${A ? [['ليه عرض العمود 1 بالذات؟', 'عشان <b>مساحة</b> كل عمود تطلع نفس احتماله: 1 في P(x)، ومجموع المساحات 1. ‡'], ['والـ P(1) ليه لوحدها في ' + tex`0<x<2` + '؟', 'لأن x هنا أرقام صحيحة، ومفيش بين 0 و 2 غير الواحد.']] : [['Why is the width of a bar exactly 1?', 'So that the <b>area</b> of each bar equals its probability, 1 × P(x), and all the areas add to 1. ‡'], ['Why is ' + tex`P(0<x<2)` + ' only P(1)?', 'Because x takes whole numbers here, and only 1 lies between 0 and 2.']]} />`),

        page(html`
          <${H1}>${t('The long-run average', 'المتوسط على المدى الطويل')}</${H1}>
          <${Def}>${X('<b>Mean</b> or <b>expected value</b> of a discrete random variable, ' + tex`\mu` + ' or ' + tex`E(x)` + ':' + texd`\mu=E(x)=\sum xP(x)`, 'الـ <b>mean</b> وهو نفسه الـ <b>expected value</b>، ورمزه ' + tex`\mu` + ' أو ' + tex`E(x)` + ':' + texd`\mu=E(x)=\sum xP(x)`)}</${Def}>
          <${OL} items=${A ? ['اضرب <b>كل قيمة في احتمالها</b>.', 'اجمع العمود الجديد. <b>خلاص</b>.'] : ['Multiply <b>each value by its probability</b>.', 'Add the new column. <b>Done</b>.']} />
          <${P} small=${true}>${X('The book: a typical value used to represent the <b>central location</b> of the distribution; the value expected per repetition, <b>on average</b>, if the experiment is performed a <b>large number of times</b>.', 'الكتاب: قيمة بتمثل <b>مركز</b> التوزيع، وهي المتوقعة في المرة الواحدة <b>في المتوسط</b> لو كررت التجربة <b>مرات كتير</b>.')}</${P}>
          <${Box} kind="watch">${S('<b>Never divide</b> by the number of values. The probabilities already do the weighting.', '<b>ماتقسمش</b> على عدد القيم. الاحتمالات عملت الوزن خلاص.')}</${Box}>`, t('The mean', 'المتوسط')),

        page(html`
          <${H2}>${t('Errors on a page (lecture Example 3)', 'أخطاء في صفحة (مثال 3)')}</${H2}>
          <${P} small=${true}>${X('x = the number of errors that a randomly selected page of a book contains.', 'الـ x هي عدد الأخطاء في صفحة عشوائية من كتاب.')}</${P}>
          <${MeanT} D=${ERR} />
          ${ex(null, [texd`\mu=0+0.16+0.12+0.12+0.04=0.44`], true)}
          <${P} small=${true}>${X('<b>Meaning:</b> 0.44 error per page on average. No page has 0.44 of an error: the mean does <b>not</b> have to be one of the values of x.', '<b>المعنى:</b> في المتوسط 0.44 غلطة في الصفحة. مفيش صفحة فيها 0.44 غلطة: المتوسط <b>مش شرط</b> يبقى من قيم x.')}</${P}>
          <${Hand}>${t('100 pages: about 44 errors.', 'في 100 صفحة: حوالي 44 غلطة.')}</${Hand}>`),

        page(html`<${Fig} name="st-balance" head=${t('The mean is the balance point', 'المتوسط هو نقطة الاتزان')} />`),

        page(html`${exam(rq('r-ev', 4, /^Theexpectedvalueofadiscrete/, /^Themeanofadiscreterandomvariablemeasuresthespread/))}`),
        page(html`<${Box} kind="exam" title=${t('Lecture and book', 'من المحاضرة والكتاب')}>${rq('r-mean', 4, /numberoferrorsonarandomly/, /^Aproductearns/)}</${Box}>
          <${Hand}>${t('A loss of 2.3 enters the table as −2.3.', 'الخسارة بتدخل الجدول بالسالب.')}</${Hand}>`),

        page(html`
          <${H1}>${t('How far from the middle?', 'بعيد عن النص قد إيه؟')}</${H1}>
          <${Def}>${X('The <b>standard deviation</b> of a discrete random variable measures the <b>spread</b> of its probability distribution:' + texd`\sigma=\sqrt{\sum x^2P(x)-\mu^2}` + 'Under the root is the <b>variance</b> ' + tex`\sigma^2` + '.', 'الـ <b>standard deviation</b> بيقيس <b>انتشار</b> (spread) التوزيع:' + texd`\sigma=\sqrt{\sum x^2P(x)-\mu^2}` + 'واللي تحت الجذر هو الـ <b>variance</b> ' + tex`\sigma^2` + '.')}</${Def}>
          <${OL} items=${A ? ['عمود ' + tex`xP(x)` + ' ومجموعه هو ' + tex`\mu` + '.', 'عمود ' + tex`x^2` + ' (الـ x بس).', 'عمود ' + tex`x^2P(x)` + ' واجمعه.', 'اطرح ' + tex`\mu^2` + ': ده الـ variance.', 'خد الجذر: ده الـ standard deviation.'] : ['Column ' + tex`xP(x)` + ': its sum is ' + tex`\mu` + '.', 'Column ' + tex`x^2` + ' (only x is squared).', 'Column ' + tex`x^2P(x)` + ': add it.', 'Subtract ' + tex`\mu^2` + ': this is the variance.', 'Take the root: this is the standard deviation.']} />
          <${Talk} who="table">${X('Three extra columns, two sums, one root. That is all.', 'تلات أعمدة زيادة، ومجموعين، وجذر. بس كده.')}</${Talk}>`, t('Standard deviation and variance', 'الانحراف المعياري والتباين')),

        page(html`
          <${H2}>${t('Lecture Example 4', 'مثال 4 في المحاضرة')}</${H2}>
          <${VarT} D=${EX4} />
          ${ex(t('Mean, variance, standard deviation', 'المتوسط والتباين والانحراف'), [texd`\mu=\sum xP(x)=2.50`, texd`\sigma^2=7.70-(2.5)^2=7.70-6.25=1.45`, texd`\sigma=\sqrt{1.45}=1.204`], true)}
          <${Hand} red=${true}>${t('1.45 is not the last line. Take the root!', 'الـ 1.45 مش آخر سطر. خد الجذر!')}</${Hand}>`),

        page(html`<${Fig} name="st-varcols" head=${t('Column by column, two ways', 'عمود عمود، بالطريقتين')} />`),

        page(html`
          <${H2}>${t('Four ways to lose the marks', 'أربع طرق تضيّع بيهم الدرجة')}</${H2}>
          <${TB} head=${true} cols="1.5fr 1fr" rows=${[[t('mistake, in Example 4', 'الغلطة، في مثال 4'), t('what you get', 'اللي بيطلع')], [t('subtract ' + tex`\mu` + ', not ' + tex`\mu^2`, 'تطرح ' + tex`\mu` + ' بدل ' + tex`\mu^2`), b(`7.70 − 2.5 = <b>${N(ex2(EX4) - mean(EX4))}</b>`)], [t('square P(x) as well', 'تربّع الاحتمال كمان'), b(`Σ(xP)² = <b>${N(sum(EX4.x.map((x, i) => (x * EX4.p[i]) ** 2)), 3)}</b>`)], [t('stop at the variance', 'تقف عند التباين'), b(`<b>${N(vari(EX4))}</b>`)], [t('mix up the two names', 'تلخبط الاسمين'), t('mean = <b>center</b>, σ = <b>spread</b>', 'المتوسط <b>للمركز</b> و σ <b>للانتشار</b>')]]} />
          <${Box} kind="pencil" title=${t('Which number is it? (our drill on the newsstand table)', 'الرقم ده إيه؟ (تدريب على جدول المجلة)')}><${Match} id="m-what" left=${[N(mean(NEWS)), N(ex2(NEWS)), N(vari(NEWS), 2), F(Math.sqrt(vari(NEWS)), 2)]} right=${['σ', tex`\sum x^2P(x)`, 'μ', 'σ²']} answer=${[2, 1, 3, 0]} /></${Box}>`),

        page(html`<${Fig} name="st-spread" head=${t('Same mean, different spread', 'نفس المتوسط وانتشار مختلف')} />`),

        page(html`<${Box} kind="exam" title=${fromLec}>${rq('r-sd', 4, /Thestandarddeviationis$/)}</${Box}>
          <${Box} kind="watch">${S('The favourite trick: give you the <b>standard deviation</b> and call it the <b>variance</b>, or the opposite. Always ask: was the root taken?', 'الحيلة المفضلة: يديك الـ <b>standard deviation</b> ويسميها <b>variance</b> أو العكس. اسأل دايمًا: الجذر اتاخد ولا لأ؟')}</${Box}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: the mean and σ. (Our own dialogue.)', 'الليلة: المتوسط و σ. (حوار من عندنا.)')} />
          <${Chat} names=${[t('Mean', 'المتوسط'), 'σ']} lines=${A ? [
            [0, 'أنا بقول التوزيع واقف <b>فين</b>.'], [1, 'وأنا بقول القيم <b>مفرودة قد إيه</b>.'], [0, 'توزيعين ممكن يبقى ليهم نفس الرقم بتاعي.'], [1, 'وساعتها محدش يفرق بينهم غيري.'], [0, 'بس إنت محتاجني جوه القانون.'], [1, 'صح: بطرح <b>مربعك</b>، مش إنت.']
          ] : [
            [0, 'I say <b>where</b> the distribution sits.'], [1, 'I say how <b>spread out</b> it is.'], [0, 'Two distributions can share my number.'], [1, 'And then only I can tell them apart.'], [0, 'But you need me inside your formula.'], [1, 'True: I subtract your <b>square</b>, not you.']
          ]} />`),

        page(html`
          <${H2}>${t('Back to the newsstand', 'نرجع للمجلة')}</${H2}>
          <${P} small=${true}>${X('You read this table in Summer 2022/23. The same paper also asked for its expected value and variance. The table: x = 15 to 20 with 0.05, 0.10, 0.25, 0.30, 0.20, 0.10. Work them out on paper first:', 'الجدول ده قريته في صيفي ' + b('2022/23') + '. ونفس الورقة سألت كمان عن الـ expected value والـ variance. الجدول: من 15 لـ 20 واحتمالاتهم ' + b('0.05, 0.10, 0.25, 0.30, 0.20, 0.10') + '. احسبهم على ورقة الأول:')}</${P}>
          <${Reveal} id="v-news" label=${t('Show the working table', 'ورّيني جدول الحل')}><div style=${{ display: 'grid', gap: '8px' }}><${VarT} D=${NEWS} />
          ${ex(null, [texd`\mu=17.8`, texd`\sigma^2=318.5-(17.8)^2=1.66`, texd`\sigma=\sqrt{1.66}=1.29`], true)}</div></${Reveal}>`),

        page(html`${exam(sq('r-news2', /<\/pre>/, /Theexpectedvalueis18\.70/, /Thevarianceis1\.29/))}
          <${Hand}>${t('Your own table from the page before has both numbers.', 'الرقمين موجودين في جدولك في الصفحة اللي فاتت.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The book\'s way: from the definition', 'طريقة الكتاب: من التعريف')}</${H1}>
          <${Def}>${X('<b>Variance:</b>' + texd`\sigma^2=\sum (x-\mu)^2P(x)` + 'The standard deviation is the <b>positive</b> square root: ' + tex`\sigma=\sqrt{\sigma^2}` + '.', 'الـ <b>variance</b>:' + texd`\sigma^2=\sum (x-\mu)^2P(x)` + 'والـ standard deviation هو الجذر <b>الموجب</b>: ' + tex`\sigma=\sqrt{\sigma^2}` + '.')}</${Def}>
          <${OL} items=${A ? ['اطرح المتوسط من كل قيمة، و <b>ربّع الفرق</b>.', 'اضرب كل مربع في <b>احتماله</b>.', '<b>اجمع</b> النواتج: ده الـ variance.'] : ['Subtract the mean from each value, and <b>square this difference</b>.', 'Multiply each squared difference by its <b>probability</b>.', '<b>Sum</b> the resulting products to arrive at the variance.']} />
          <${Talk} who="dev">${X('Two formulas for one number? Which one do I use?', 'قانونين لرقم واحد؟ أستخدم أنهي؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('They always agree. The lecture\'s one is <b>quicker</b>: no minus signs in every row.', 'الاتنين نفس الناتج. بتاع المحاضرة <b>أسرع</b>: مفيش طرح في كل صف.')}</${Talk}>`),

        page(html`
          <${H2}>${t('John sells cars (book)', 'جون بيبيع عربيات (الكتاب)')}</${H2}>
          <${P} small=${true}>${X('x = the cars John expects to sell on a Saturday. The mean is ' + tex`0+0.20+0.60+0.90+0.40=2.1` + '.', 'الـ x عدد العربيات المتوقع بيعها يوم السبت. المتوسط ' + tex`0+0.20+0.60+0.90+0.40=2.1` + '.')}</${P}>
          <${DefT} D=${CARS} />
          ${ex(null, [texd`\sigma^2=1.290,\qquad \sigma=\sqrt{1.29}=1.136`], true)}
          ${ex(t('The lecture formula agrees', 'وقانون المحاضرة بيدي نفس الرقم'), [texd`\sum x^2P(x)=0.2+1.2+2.7+1.6=5.7`, texd`5.7-2.1^2=5.7-4.41=1.29`])}`),

        page(html`${exam(mq('q-cars', /Johnexpectstosell/), fromBook)}`),

        page(html`
          <${H2}>${t('Two quick ones', 'اتنين على السريع')}</${H2}>
          ${ex(t('Book', 'الكتاب'), [html`<${Dist} x=${B13.x} p=${B13.p} d=${1} />`, texd`\mu=0+0.3+1.0+0.3=1.6`, texd`\sigma^2=0.256+0.108+0.08+0.196=0.64`, texd`\sigma=0.8`, t('Check: ' + tex`\sum x^2P(x)=3.2` + ' and ' + tex`3.2-1.6^2=0.64` + '.', 'اتأكد: ' + tex`\sum x^2P(x)=3.2` + ' و ' + tex`3.2-1.6^2=0.64` + '.')], true)}
          ${ex(t('Board: x = 0, 1, 2, each with probability 1/3', 'السبورة: القيم 0 و 1 و 2، وكل واحدة بتلت'), [texd`\mu=0+\tfrac13+\tfrac23=1`, texd`\sum x^2P(x)=0+\tfrac13+\tfrac43=\tfrac53`, texd`\sigma^2=\tfrac53-1=\tfrac23=0.667`, texd`\sigma=0.816`])}`),

        page(html`
          <${H2}>${t('Good year, bad year (book exercise 15)', 'سنة حلوة وسنة وحشة (تمرين 15)')}</${H2}>
          <${P} small=${true}>${X('A new product earns $4.5 million a year if sales are high (0.32), $1.2 million if they are mediocre (0.51), and <b>loses</b> $2.3 million if they are low (0.17). Find the distribution, mean and standard deviation of the profit.', 'منتج جديد: بيكسب 4.5 مليون دولار لو المبيعات عالية (0.32)، و 1.2 مليون لو متوسطة (0.51)، و <b>بيخسر</b> 2.3 مليون لو ضعيفة (0.17). هات توزيع الربح والمتوسط والانحراف.')}</${P}>
          <${Box} kind="pencil"><${Reveal} id="v-prof">${ex(null, [html`<${Dist} x=${PROF.x} p=${PROF.p} />`, texd`\mu=1.44+0.612-0.391=1.661`, texd`\sum x^2P(x)=6.48+0.7344+0.8993`, texd`=8.1137`, texd`\sigma^2=8.1137-1.661^2=5.3548`, texd`\sigma=2.314`, t('Mean <b>$1.661 million</b> a year, standard deviation <b>$2.314 million</b>.', 'المتوسط <b>1.661 مليون دولار</b> في السنة، والانحراف <b>2.314 مليون</b>.')])}</${Reveal}></${Box}>
          <${Hand} red=${true}>${t('(−2.3)² = +5.29: a square is never negative.', 'مربع السالب موجب: 5.29 مش سالب.')}</${Hand}>`),

        page(html`<${Box} kind="exam" title=${ours}>${own('o-1', 4, /^Whichoftheseisacontinuous/, /FindE\(x\)\.$/, /forx=1,2,3,4\.Find/)}</${Box}>`),
        page(html`
          <${Bullets} items=${A ? [
            'الـ random variable: <b>رقم</b> لكل ناتج في الـ sample space.', 'الـ discrete <b>بيتعد</b>، والـ continuous <b>بيتقاس</b>.', 'شرطين: ' + tex`0\le P(x)\le1` + ' و ' + tex`\sum P(x)=1` + '. المجموع 1 لوحده <b>مش كفاية</b>.', 'قيمة x ممكن تبقى سالبة، والاحتمال لأ.', 'كلمتين at least و at most الرقم <b>داخل</b>، و more than و less than الرقم <b>بره</b>.', 'الثابت: ساوي المجموع <b>بواحد</b>.', 'المتوسط ' + tex`\mu=\sum xP(x)` + ' ومن غير قسمة.', 'التباين ' + tex`\sigma^2=\sum x^2P(x)-\mu^2` + '، والانحراف جذره.', 'المتوسط <b>للمركز</b>، والـ standard deviation <b>للانتشار</b>.', 'الـ cumulative هي ' + tex`P(X\le x)` + '، مش التوزيع نفسه.'
          ] : [
            'Random variable: a <b>number</b> for each element in the sample space.', 'Discrete is <b>counted</b>, continuous is <b>measured</b>.', 'Two conditions: ' + tex`0\le P(x)\le1` + ' and ' + tex`\sum P(x)=1` + '. A sum of 1 alone is <b>not enough</b>.', 'x may be negative, a probability may not.', 'At least, at most: the number is <b>in</b>. More than, less than: it is <b>out</b>.', 'A constant: put the sum <b>equal to 1</b>.', 'Mean: ' + tex`\mu=\sum xP(x)` + ', and never divide.', 'Variance: ' + tex`\sigma^2=\sum x^2P(x)-\mu^2` + '. The standard deviation is its root.', 'The mean gives the <b>center</b>, the standard deviation the <b>spread</b>.', 'The cumulative function is ' + tex`P(X\le x)` + ', not the distribution itself.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Luck has a table now', 'الحظ بقى ليه جدول')}</${H1}>
            <${P}>${t('Next: two famous tables that come with a ready formula, binomial and Poisson.', 'الجاي: جدولين مشهورين ليهم قانون جاهز، binomial و Poisson.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
