// Head First chapter for Statistics and Probability Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The binomial distribution (conditions, formula, at least / at most, mean and variance, a whole distribution, Bernoulli) and the Poisson distribution (conditions, formula,
// changing the mean with the interval, Poisson for a large n), and how to choose. Every fact and example comes from the lecture's notes; what is marked "ours" is ours.
// The tables of probabilities, means and deviations are computed here from n, p and μ.
(function () {
  const H = window.HF; H.chapters.stat = H.chapters.stat || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-stat5')) {
    const s = document.createElement('style'); s.id = 'hf-css-stat5';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.28em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math), .hfb .hfp .hf-stat5-rp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.14em; }
.hfb .hf-stat5-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-stat5-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-stat5-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-stat5-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-stat5-ex > p, .hf-ar .hf-stat5-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-stat5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-stat5-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-stat5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-stat5-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-stat5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-stat5-nt{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; background:var(--paper); }
.hfb .hf-stat5-nt > span{ padding:3px 1px; font:600 13.5px/1.3 var(--body); font-variant-numeric:tabular-nums; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; text-align:center; }
.hfb .hf-stat5-nt > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); } .hfb .hf-stat5-nt > span.k{ font-weight:800; background:var(--hf-grey); }
.hfb .hf-stat5-nt > span.s{ font-weight:800; border-top:2px solid var(--hf-line); } .hfb .hf-stat5-nt > span.on{ background:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); } .hfb .hf-stat5-nt > span.no{ color:var(--hf-red); font-weight:800; }
.hfb .hf-stat5-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c5; }
.hfb .hf-stat5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c5; }
.hfb .hf-stat5-ol li::before{ content:counter(c5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-stat5-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-stat5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-stat5-rp{ display:grid; gap:6px; direction:ltr; text-align:left; }
.hfb .hf-stat5-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-stat5-rp .q small, .hfb .hf-stat5-rp .st small{ font:600 12.5px/1.2 var(--body); color:var(--graphite); } .hfb .hf-stat5-rp .hf-stat5-nt{ margin:4px 0; }
.hfb .hf-stat5-rp .st{ margin:0; font:500 13.5px/1.35 var(--body); color:var(--ink); border-bottom:1.5px solid var(--hf-line); padding-bottom:5px; } .hfb .hf-stat5-rp .st small{ display:block; margin-bottom:2px; }
.hfb .hf-stat5-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-stat5-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-stat5-rp .tf .os{ margin:0; }
.hfb .hf-stat5-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; min-width:0; }
.hfb .hf-stat5-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-stat5-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-stat5-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-stat5-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; text-align:right; }
.hfb .hf-stat5-svg{ display:block; width:100%; height:auto; } .hfb .hf-stat5-svg text{ fill:var(--ink); font:600 14.5px var(--body); text-anchor:middle; direction:ltr; unicode-bidi:isolate; } .hfb .hf-stat5-svg text.b{ fill:var(--hf-k); font-weight:800; }
.hfb .hf-stat5-svg .r{ fill:color-mix(in srgb, var(--hf-k) 35%, var(--paper)); stroke:var(--hf-k); stroke-width:1.8; } .hfb .hf-stat5-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.5; } .hfb .hf-stat5-svg .l{ fill:none; stroke:var(--hf-k); stroke-width:4; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const sum = a => a.reduce((x, y) => x + y, 0);
  const F = (v, d) => (+v).toFixed(d).replace('-', '−'), N = (v, d = 4) => String(+(+v).toFixed(d)).replace('-', '−');   // fixed and shortest numbers, with a real minus sign
  const Ex = ({ t, k, children }) => html`<div className=${'hf-stat5-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-stat5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-stat5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
  // a table of numbers, always left to right. rows: arrays; head: first row dark; side: first column grey; last: a sum row; mark(i, j) returns extra classes
  const NT = ({ rows, cols, head, side, last, mark }) => html`<div className="hf-stat5-nt hf-in" style=${{ gridTemplateColumns: cols || `repeat(${rows[0].length}, minmax(0,1fr))` }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${[head && i === 0 ? 'h' : side && j === 0 ? 'k' : '', last && i === rows.length - 1 ? 's' : '', mark ? mark(i, j) || '' : ''].join(' ')}>${T(String(c))}</span>`))}</div>`;
  // a distribution lying down: x on top, P(x) under it
  const Dist = ({ x, p, d = 2, s, on, no }) => html`<${NT} side=${true} cols=${`46px repeat(${x.length}, minmax(0,1fr))`} rows=${[['x', ...x.map(v => N(v))], ['P(x)', ...(s || p.map(v => F(v, d)))]]} mark=${(i, j) => j && on && on(x[j - 1]) ? 'on' : i && j && no && no(p[j - 1]) ? 'no' : ''} />`;
  const Svg = ({ h, label, children }) => html`<svg className="hf-stat5-svg hf-in" viewBox=${'0 0 320 ' + h} role="img" aria-label=${label} dir="ltr">${children}</svg>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model /g, ' ');
  // the text of a question; a <pre> table inside it becomes a real table that fits the page
  const QT = ({ s }) => html`<span>${String(s).split(/<pre>|<\/pre>/).map((x, i) => i % 2 ? html`<${NT} key=${i} side=${true} rows=${(r => r.map(y => y.length < Math.max(...r.map(z => z.length)) ? [''].concat(y) : y))(x.trim().split('\n').map(y => y.trim().split(/\s+/)))} />` : html`<${React.Fragment} key=${i}>${T(x.replace(/^\s*<br\s*\/?>/, ''))}</${React.Fragment}>`)}</span>`;
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below. stem: text all of them share, shown once
  function Rapid({ id, qs, cols = 4, stem }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    const cut = q => { if (!stem) return ['', q]; const m = stem.exec(q), k = m ? m.index + m[0].length : 0; return [q.slice(0, k), q.slice(k).replace(/^\s*<br\s*\/?>/, '')]; };
    return html`<div className="hf-stat5-rp hf-in">${stem && html`<div className="st"><small>${strip(qs[0][0].src || '')}</small><${QT} s=${cut(qs[0][0].q)[0]} /></div>`}${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><div className="q"><${QT} s=${(i + 1) + '. ' + cut(q.q)[1]} /> <small>${!q.src || stem ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></div>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  const fact = n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const bin = (n, p, x) => fact(n) / fact(x) / fact(n - x) * p ** x * (1 - p) ** (n - x);

  H.chapters.stat[5] = {
    title: 'Binomial and Poisson Distributions', kicker: 'Chapter 5', run: 'success, failure and rates',
    ar: { title: 'توزيع الـ binomial وتوزيع Poisson', kicker: 'الفصل 5', run: 'نجاح وفشل ومتوسطات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.stat && window.AR.stat.lectures && window.AR.stat.lectures[5]) || {}).quiz || [];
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
          <${Box} kind="brain">${S('A player scores 8 free throws out of 10. He shoots <b>four</b>. Will he score exactly two? How often would that happen?', 'لاعب بيجيب 8 رميات من كل 10. رمى <b>أربعة</b>. ممكن يجيب اتنين بالظبط؟ وده بيحصل قد إيه؟')}</${Box}>
          <${P} small=${true}>${X('In Lecture 4 somebody gave you the table of probabilities. Today a <b>formula</b> makes the table: one for counting <b>successes</b> (binomial), one for counting <b>events in a period</b> (Poisson).', 'في محاضرة 4 كان الجدول بييجي جاهز. النهارده <b>قانون</b> بيعمل الجدول: واحد لعد <b>النجاحات</b> (binomial)، وواحد لعد <b>الأحداث في فترة</b> (Poisson).')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Take your calculator.</b> You need the keys nCr, x! and ' + tex`e^x` + '.', '<b>هات الآلة الحاسبة.</b> هتحتاج زراير nCr و x! و ' + tex`e^x` + '.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides or the book, corrected, or a small addition of ours.', 'غلطة مطبوعة في السلايدز أو الكتاب واتصلّحت، أو إضافة صغيرة من عندنا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need Lecture 4: at least, at most, mean and σ.', 'محتاج من محاضرة 4: at least و at most والمتوسط و σ.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>binomial و Poisson` : html`Chapter five<br/>Binomial and Poisson`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Two Ready-Made Tables', 'جدولين جاهزين')}</${H1}></div>
          <${Talk} who="dice">${X('I am the <b>binomial</b>. How many tries, and what chance each time?', 'أنا الـ <b>binomial</b>. قولي هتحاول كام مرة، واحتمال النجاح في المرة.')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${X('I am <b>Poisson</b>. No tries here. What is the <b>average</b> per hour, day or page?', 'وأنا <b>Poisson</b>. مابعدش محاولات. قولي <b>المتوسط</b> في الساعة أو اليوم أو الصفحة.')}</${Talk}>
          <${P}>${X('One of the most widely used discrete distributions gives the probability that an outcome will occur <b>x times in n performances</b> of an experiment.', 'الـ binomial من أشهر التوزيعات الـ discrete: احتمال إن ناتج معين يحصل <b>x مرة لما تعيد التجربة n مرة</b>.')}</${P}>
          <${Hand} arrow="right">${t('Every final we have asks at least one of the two!', 'كل الفاينلز اللي معانا فيها سؤال من هنا!')}</${Hand}>`, t('Binomial experiment', 'تجربة الـ binomial')),

        page(html`
          <${H1}>${t('Try, and try again', 'حاول، وحاول تاني')}</${H1}>
          <${Def}>${X('<b>Trial</b> or <b>Bernoulli trial</b>: one repetition of a binomial experiment.', 'الـ <b>trial</b> أو <b>Bernoulli trial</b>: مرة واحدة من تكرار التجربة.')}</${Def}>
          <${Def}>${X('<b>Binomial experiment:</b> an experiment that consists of <b>n independent, identical trials</b>, each of which results in either a <b>success or a failure</b>, and the probability of success on any trial is the <b>same</b>.', 'الـ <b>binomial experiment</b>: تجربة فيها <b>n محاولة مستقلة ومتشابهة</b>، وكل واحدة نتيجتها <b>success أو failure</b>، واحتمال الـ success <b>ثابت</b> في كل محاولة.')}</${Def}>
          <${Svg} h=${74} label="Four trials in a row: success, success, failure, success">${['S', 'S', 'F', 'S'].map((s, i) => html`<g key=${i}><rect className=${s === 'S' ? 'r' : 'g'} x=${22 + i * 72} y="8" width="54" height="38" rx="8" /><text x=${49 + i * 72} y="33" className=${s === 'S' ? 'b' : ''}>${s}</text><text x=${49 + i * 72} y="66">${i + 1}</text></g>`)}</${Svg}>
          <${P} small=${true}>${X('Here n = 4 trials and 3 successes. The four free throws are exactly this.', 'هنا عدد المحاولات 4 والنجاحات 3. ورميات اللاعب الأربعة هي بالظبط كده.')}</${P}>`),

        page(html`
          <${H2}>${t('What do we count?', 'بنعد إيه؟')}</${H2}>
          <${Def}>${X('<b>Binomial random variable:</b> the <b>total number of successes</b> in n trials of a binomial experiment.', 'الـ <b>binomial random variable</b>: <b>عدد مرات النجاح</b> كله في الـ n محاولة.')}</${Def}>
          <${Def}>${X('<b>Binomial distribution:</b> the probability distribution that describes a binomial random variable. On the board: <span class="ltr">x ~ B(n, p)</span>', 'الـ <b>binomial distribution</b>: التوزيع الاحتمالي بتاع المتغير ده. وعلى السبورة مكتوب: <span class="ltr">x ~ B(n, p)</span>')}</${Def}>
          <${Box} kind="watch">${S('"<b>Success</b>" is only a name for the outcome <b>you count</b> ‡. It can be something bad: in "the probability that a flight is late", <b>late</b> is the success.', 'كلمة <b>success</b> مجرد اسم للحاجة <b>اللي بتعدها</b> ‡. ممكن تبقى حاجة وحشة: لو بتعد الرحلات المتأخرة يبقى <b>التأخير</b> هو الـ success.')}</${Box}>
          <${Talk} who="lens">${X('A paper once counted planes that <b>do not return</b>. There, "does not return" was the success.', 'امتحان كان بيعد الطيارات اللي <b>مابترجعش</b>. وهناك عدم الرجوع كان هو الـ success.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Five signs of a binomial', 'خمس علامات للـ binomial')}</${H1}>
          <${P} small=${true}>${X('The lecture\'s list:', 'قايمة المحاضرة:')}</${P}>
          <${OL} items=${A ? ['التجربة فيها <b>n trials</b>.', 'كل trial نتيجتها <b>success أو failure</b>.', 'احتمال النجاح <b>p</b> ثابت من محاولة للتانية.', 'ومعنى كده إن احتمال الفشل <b>q</b> هو ' + tex`1-p` + ' وثابت برضه.', 'المحاولات <b>independent</b>: نتيجة واحدة مالهاش دعوة بالتانية.'] : ['The experiment consists of <b>n trials</b>.', 'Each trial results in a <b>success or a failure</b>.', 'The probability of a success on any trial is <b>p</b> and remains <b>constant</b> from trial to trial.', 'This implies that the probability of failure, <b>q</b>, on any trial is ' + tex`1-p` + ' and remains constant too.', 'The trials are <b>independent</b>: the results have nothing to do with each other.']} />
          <${P} small=${true}>${X('The book\'s list:', 'وقايمة الكتاب:')}</${P}>
          <${OL} items=${A ? ['ناتجين اتنين بس في كل محاولة.', 'الناتجين mutually exclusive.', 'المتغير جاي من <b>عد</b>.', 'كل محاولة مستقلة عن أي محاولة تانية.'] : ['Only two possible outcomes on a particular trial.', 'The outcomes are mutually exclusive.', 'The random variable is the result of <b>counts</b>.', 'Each trial is independent of any other trial.']} />`),

        page(html`
          <${H2}>${t('Book exercise 10', 'تمرين 10 في الكتاب')}</${H2}>
          <${P} small=${true}>${X('Toss a coin 10 times. Is it a binomial experiment? <b>Yes</b>, and the answer goes through every condition:', 'ارمي عملة 10 مرات. دي binomial experiment؟ <b>أيوه</b>، والإجابة بتعدي على الشروط واحد واحد:')}</${P}>
          <${OL} items=${A ? ['فيه 10 محاولات <b>متشابهة</b>.', 'كل رمية <b>head</b> (نجاح) أو <b>tail</b> (فشل).', 'العملة سليمة: ' + tex`p=q=\frac12` + ' في كل رمية.', 'الرميات <b>مستقلة</b>.'] : ['There are n = 10 <b>identical</b> trials.', 'Each gives a <b>head</b> (success) or a <b>tail</b> (failure).', 'For a fair coin ' + tex`p=q=\frac12` + ' on every toss.', 'The tosses are <b>independent</b>.']} />
          ${ex(t('Not binomial ‡', 'دي مش binomial ‡'), [t('Drawing cards one after another <b>without replacement</b>: the probability changes, and the draws are not independent.', 'تسحب كروت ورا بعض <b>من غير إرجاع</b>: الاحتمال بيتغير، والسحبات مش مستقلة.')])}
          <${Box} kind="brain">${S('And if you put each card back and shuffle?', 'ولو رجّعت كل كارت وفنّطت تاني؟')}
          <${Gap} h=${6} /><${Reveal} id="v-back">${S('Then p is the same every time and the draws are independent: <b>binomial</b>. ‡', 'ساعتها p ثابت والسحبات مستقلة: تبقى <b>binomial</b>. ‡')}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Is x binomial? <b>B</b> yes, <b>N</b> no. (Our own list.)', 'هل x توزيعها binomial؟ الحرف <b>B</b> أيوه، و <b>N</b> لأ. (القايمة من عندنا.)')}
          <${Sort} id="s-bn" bins=${[['B', 'binomial'], ['N', t('not binomial', 'مش binomial')]]} items=${[
            [t('sixes in 12 throws of a die', 'عدد الستات في 12 رمية زهر'), 0], [t('kings in 3 cards, no replacement', 'عدد الـ kings في 3 كروت من غير إرجاع'), 1], [t('defective items among 20, each 3%', 'المعيب في 20 قطعة، ونسبته 3%'), 0], [t('throws until the first six', 'عدد الرميات لحد أول ستة'), 1],
            [t('calls in one hour', 'المكالمات في ساعة'), 1], [t('men among 30 random car owners', 'عدد الرجالة في 30 صاحب عربية'), 0]]} /></${Box}>
          <${P} small=${true}>${X('Kings: p changes. "Until the first six" and "calls in an hour": there is <b>no fixed n</b>.', 'الـ kings: الـ p بتتغير. و "لحد أول ستة" و "مكالمات في ساعة": <b>مفيش n ثابتة</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('The binomial formula', 'قانون الـ binomial')}</${H1}>
          <${Def}>${X('The probability of obtaining x successes in n trials:' + texd`P(x)=\frac{n!}{x!\,(n-x)!}\,p^xq^{n-x}` + 'for x = 0, 1, 2, ..., n.', 'احتمال x نجاح في n محاولة:' + texd`P(x)=\frac{n!}{x!\,(n-x)!}\,p^xq^{n-x}` + 'والـ x من صفر لحد n بس.')}</${Def}>
          <${TB} head=${true} cols="86px 1fr" rows=${[[t('symbol', 'الرمز'), t('meaning', 'المعنى')], ['n', t('total number of trials', 'عدد المحاولات كلها')], ['p', t('probability of <b>success</b>', 'احتمال <b>النجاح</b>')], [b('q = 1 − p'), t('probability of <b>failure</b>', 'احتمال <b>الفشل</b>')], ['x', t('number of successes in n trials', 'عدد النجاحات')], [b('n − x'), t('number of failures in n trials', 'عدد مرات الفشل')]]} />
          <${P} small=${true}>${X('The fraction is the number of <b>combinations</b> ' + tex`C^n_x` + ': the <b>nCr</b> key.', 'الكسر هو عدد الـ <b>combinations</b> ' + tex`C^n_x` + '، وده زرار <b>nCr</b>.')}</${P}>
          <${Hand} red=${true}>${t('Do not forget the fraction!', 'ماتنساش الكسر!')}</${Hand}>`, t('The formula', 'القانون')),

        page(html`
          <${H2}>${t('Why the fraction?', 'الكسر ده ليه؟')}</${H2}>
          <${Talk} who="dev">${X('Two hits and two misses. So ' + tex`(0.8)^2(0.2)^2` + ', right?', 'اتنين دخلوا واتنين لأ. يبقى ' + tex`(0.8)^2(0.2)^2` + ' وخلاص؟')}</${Talk}>
          <${Talk} who="dice" flip=${true}>${X('That is <b>one order</b>, SSFF. But SFSF is also two hits. Count all the orders!', 'ده <b>ترتيب واحد</b> وهو SSFF. بس SFSF برضه اتنين. عد كل الترتيبات!')}</${Talk}>
          <${NT} rows=${[['SSFF', 'SFSF', 'SFFS'], ['FSSF', 'FSFS', 'FFSS']]} />
          ${ex(t('Six orders, the same probability each', 'ست ترتيبات وكلهم بنفس الاحتمال'), [texd`\frac{4!}{2!\,2!}=6`, texd`P(2)=6\times(0.8)^2(0.2)^2`], true)}
          ${ex(t('Two quick checks', 'مراجعتين سريعتين'), [t('The two powers <b>add to n</b>: x + (n − x) = n.', 'مجموع الأسين <b>هو n</b>.'), t('And <b>p + q = 1</b>.', 'وكمان <b>' + b('p + q = 1') + '</b>.')])}`),

        page(html`<${Fig} name="st-strings" head=${t('Count the strings yourself', 'عد الترتيبات بنفسك')} />`),

        page(html`
          <${H2}>${t('A fair coin makes it shorter', 'العملة بتختصر القانون')}</${H2}>
          <${P} small=${true}>${X('If p = q, both are 0.5, and ' + tex`p^xq^{n-x}=(0.5)^n` + '. So:', 'لو p و q متساويين يبقى كل واحد 0.5، و ' + tex`p^xq^{n-x}=(0.5)^n` + '. يعني:')}${X(texd`P(x)=\frac{n!}{x!\,(n-x)!}(0.5)^n`, texd`P(x)=\frac{n!}{x!\,(n-x)!}(0.5)^n`)}</${P}>
          <${Box} kind="exam" title=${t('From Sheet 2', 'من شيت 2')}>${rq('r-pq', 1, /ifp=q,then/)}</${Box}>
          <${Hand}>${t('A fair coin: any n works the same way.', 'العملة السليمة: نفس الاختصار مع أي n.')}</${Hand}>`),
        page(html`<${Box} kind="exam" title=${t('From Sheet 2', 'من شيت 2')}>${rq('r-coin', 3, /in40independenttosses/)}</${Box}>
          <${Box} kind="pencil" title=${t('Ours', 'من عندنا')}>${own('o-65', 4, /withn=6andp=0\.5/)}</${Box}>`),

        page(html`
          <${H1}>${t('"Exactly x": plug in', 'كلمة exactly: عوّض')}</${H1}>
          ${ex(t('Lecture Example 6: n = 10, p = 0.1, find P(x = 2)', 'مثال 6: ' + b('n = 10, p = 0.1') + ' وعايزين ' + b('P(x = 2)')), [texd`P(2)=\frac{10!}{2!\,8!}(0.1)^2(0.9)^8`, texd`=45(0.01)(0.430467)=0.1937`], true)}
          <${P} small=${true}>${X('‡ The slide writes (0.1) without the square in its second line. It must be ' + tex`(0.1)^2=0.01` + '. Its answer 0.1937 is right.', '‡ السلايد نسيت التربيع في السطر التاني وكتبت 0.1، والصح ' + tex`(0.1)^2=0.01` + '. والناتج 0.1937 سليم.')}</${P}>
          ${ex(t('Lecture Example 7 (A): 4 free throws, p = 0.8, exactly two', 'مثال 7 الجزء A: أربع رميات، ' + b('p = 0.8') + '، واتنين بالظبط'), [texd`P(2)=\frac{4!}{2!\,2!}(0.80)^2(0.20)^2`, texd`=6(0.64)(0.04)=0.1536`], true)}
          <${Hand}>${t('So a player who scores 80% gets only two of four about 15% of the time.', 'يعني لاعب نسبته 80% بيجيب اتنين بس من أربعة حوالي 15% من المرات.')}</${Hand}>`, t('Exactly x', 'كلمة exactly')),

        page(html`
          ${ex(t('Book: a component survives a shock test with probability 3/4. Exactly 2 of the next 4 survive?', 'الكتاب: قطعة بتعدي الاختبار باحتمال ' + tex`\frac34` + '. اتنين بالظبط من 4؟'), [texd`P(2)=6\left(\tfrac34\right)^2\left(\tfrac14\right)^2=\tfrac{27}{128}=0.21`, t('‡ The book prints 266 in one denominator; it is 256.', '‡ الكتاب كاتب مقام 266 والصح 256.')])}
          ${ex(t('Board: a coin is tossed 3 times', 'السبورة: عملة 3 مرات'), [t('Three heads: ' + tex`P(3)=\frac18`, 'تلات heads: ' + tex`P(3)=\frac18`), t('Two tails and one head, so x = <b>1</b> head:', 'اتنين tails وواحد head، يعني x هي <b>واحد</b>:'), texd`P(1)=3\cdot\tfrac12\cdot\tfrac14=\tfrac38`, t('At least one head:', 'على الأقل head واحدة:'), texd`1-P(0)=1-\tfrac18=\tfrac78`], true)}
          <${Box} kind="watch">${S('Decide what a success is <b>before</b> you write x. "Two tails" with success = head means <b>x = 1</b>.', 'حدد الـ success إيه <b>قبل</b> ما تكتب x. لو الـ success هي head، يبقى "اتنين tails" معناها x <b>بواحد</b>.')}</${Box}>`),

        page(html`<${Fig} name="st-binomial" head=${t('Move n, p and x', 'حرك n و p و x')} />`),

        page(html`
          <${H2}>${t('Sports cars', 'العربيات الرياضية')}</${H2}>
          ${ex(t('Lecture: 8% of buyers are men. 30 owners are selected. Exactly 3 men?', 'المحاضرة: 8% من المشترين رجالة. اختارنا 30. احتمال 3 رجالة بالظبط؟'), [texd`P(3)=\frac{30!}{3!\,27!}(0.08)^3(0.92)^{27}`, texd`=4060(0.08)^3(0.92)^{27}=0.2188`], true)}
          ${ex(t('Revision ONLINE 2023: 60% are men, 10 owners, exactly 7', 'شيت المراجعة: 60% رجالة، 10 أشخاص، 7 بالظبط'), [texd`P(7)=\frac{10!}{7!\,3!}(0.6)^7(0.4)^3=0.2150`])}
          <${Hand}>${t('The same story, two different p. Read the number!', 'نفس القصة بنسبتين مختلفتين. اقرا الرقم!')}</${Hand}>`),
        page(html`<${Box} kind="exam" title=${t('From the revision sheet', 'من شيت المراجعة')}>${rq('r-cars', 2, /^60%ofpeople/, /^8%ofpeople/)}</${Box}>`),

        page(html`
          <${H1}>${t('Pick the shorter side', 'اختار الناحية الأقصر')}</${H1}>
          <${P} small=${true}>${X('Turn the words into a list of x values, then choose. For n = 5 (board):', 'حوّل الكلام لقيم x، وبعدين اختار. مثال على 5 محاولات (السبورة):')}</${P}>
          <${TB} head=${true} cols="1fr 0.95fr 1.6fr" rows=${[[t('words', 'الكلام'), t('x', 'قيم x'), t('shorter way', 'الأقصر')], [b('none'), '0', tex`q^n`], [b('at least 1'), b('1, 2, 3, 4, 5'), tex`1-P(0)`], [b('at least 2'), b('2, 3, 4, 5'), tex`1-[P(0)+P(1)]`], [b('at most 3'), b('0, 1, 2, 3'), tex`1-[P(4)+P(5)]`], [b('more than 2'), b('3, 4, 5'), tex`P(3)+P(4)+P(5)`], [b('fewer than 2'), b('0, 1'), tex`P(0)+P(1)`]]} />
          ${ex(t('Five flights a day, each late with probability 0.20. None is late?', '5 رحلات في اليوم، واحتمال تأخير الواحدة 0.20. ولا واحدة تتأخر؟'), [texd`P(0)=(0.80)^5=0.3277`])}
          <${Hand}>${t('"No more than" is the same as "at most".', 'عبارة no more than هي نفسها at most.')}</${Hand}>`, t('At least, at most', 'كلمتين at least و at most')),

        page(html`
          <${H2}>${t('At least one', 'على الأقل واحدة')}</${H2}>
          ${ex(t('Lecture Example 7 (B): at least one free throw out of four', 'مثال 7 الجزء B: على الأقل رمية من أربعة'), [texd`P(x\ge1)=1-P(x<1)=1-P(0)`, texd`=1-\frac{4!}{0!\,4!}(0.8)^0(0.2)^4`, texd`=1-0.0016=0.9984`], true)}
          <${P} small=${true}>${X('The lecture says it: you could add P(1), P(2), P(3) and P(4), but using the <b>complement</b> of the event makes your job easier.', 'المحاضرة بتقولها: تقدر تجمع P(1) و P(2) و P(3) و P(4)، بس الـ <b>complement</b> بيسهّل عليك.')}</${P}>
          ${ex(t('Remember', 'افتكر'), [t(tex`0!=1` + ', and any number to the power 0 is 1. So:', 'عندنا ' + tex`0!=1` + '، وأي رقم أس صفر بواحد. يبقى:'), texd`P(0)=q^n\qquad P(n)=p^n`], true)}
          <${Hand} red=${true}>${t('0! is 1, not 0!', 'مضروب الصفر واحد، مش صفر!')}</${Hand}>`),

        page(html`<${Fig} name="st-bin-words" head=${t('Which side is shorter?', 'أنهي ناحية أقصر؟')} />`),

        page(html`
          <${H2}>${t('At least one, in one line (book)', 'على الأقل واحدة في سطر (الكتاب)')}</${H2}>
          ${ex(t('3% of items are defective, 20 are picked. At least one defective?', 'المعيب 3% وسحبنا 20 قطعة. على الأقل واحدة معيبة؟'), [texd`1-(0.97)^{20}=0.4562`])}
          <${Box} kind="exam" title=${t('Lecture and book', 'من المحاضرة والكتاب')}>${rq('r-least', 4, /shootsfourfreethrows/, /therearefiveflightsdaily|Therearefiveflightsdaily/)}</${Box}>`),

        page(html`
          <${H2}>${t('"Hot" checks (Revision 1)', 'الشيكات المضروبة (Revision 1)')}</${H2}>
          <${P} small=${true}>${X('10% of all checks written are "hot" checks. Of the next 25 checks, what is the probability that <b>no more than 3</b> are hot?', '10% من الشيكات "hot". من الـ 25 شيك الجايين، احتمال إن <b>no more than 3</b> يبقوا hot؟')}</${P}>
          ${ex(b('n = 25, p = 0.10, q = 0.90'), [texd`P(x\le3)=P(0)+P(1)+P(2)+P(3)`, html`<${NT} side=${true} cols="50px repeat(4, 1fr)" rows=${[['x', 0, 1, 2, 3], ['P(x)', ...[0, 1, 2, 3].map(x => F(bin(25, .1, x), 4))]]} />`, texd`P(x\le3)=0.7636`], true)}
          ${ex(t('How each one was made', 'كل واحد جه منين'), [texd`P(0)=(0.90)^{25}`, texd`P(1)=25(0.10)(0.90)^{24}`, texd`P(2)=300(0.10)^2(0.90)^{23}`, texd`P(3)=2300(0.10)^3(0.90)^{22}`])}`, t('Word problems', 'مسائل كلامية')),

        page(html`
          <${H2}>${t('Late packages (book exercise 11)', 'طرود متأخرة (تمرين 11)')}</${H2}>
          <${P} small=${true}>${X('2% of the packages mailed do not arrive within the specified time. A corporation mails 10. Find the probability that (a) exactly one, (b) at most one, will not arrive in time.', '2% من الطرود مابتوصلش في ميعادها. شركة بعتت 10. احتمال إن (a) واحد بالظبط، (b) واحد على الأكتر، يتأخر؟')}</${P}>
          <${Box} kind="pencil">${S('What is the success here? What are n, p and q?', 'إيه الـ success هنا؟ وكام n و p و q؟')}
          <${Gap} h=${6} /><${Reveal} id="v-pack">${ex(null, [t('Success = the package is <b>late</b>. n = 10, p = 0.02, q = 0.98.', 'الـ success هي إن الطرد <b>يتأخر</b>. والأرقام ' + b('n = 10, p = 0.02, q = 0.98') + '.'), texd`P(1)=10(0.02)(0.98)^9=0.1667`, texd`P(0)=(0.98)^{10}=0.8171`, texd`P(x\le1)=0.8171+0.1667=0.9838`])}</${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Find n and p in the story', 'طلّع n و p من القصة')}</${H2}>
          <${TB} head=${true} cols="1.35fr 1fr" rows=${[[t('the paper says', 'المكتوب في السؤال'), t('it means', 'معناه')], [b('one out of 10'), b('p = 0.1')], [t('guessing a question with five choices', 'تخمين سؤال فيه 5 اختيارات'), tex`p=\frac15`], [b('exactly 20 percent of 5 accounts'), b('x = 1')], [t('a sample of 12, from a survey of 1250', 'عينة 12، من استبيان على 1250'), b('n = 12')]]} />
          <${Box} kind="watch">${S('n is the size of the <b>sample in the question</b>, not the size of an old survey that only gives you p.', 'الـ n هي حجم <b>العينة المطلوبة في السؤال</b>، مش حجم الاستبيان القديم اللي بس أدانا p.')}</${Box}>
          <${Talk} who="lens">${X('A final gave 1250 adults, 55%, and then "a sample of 12". Many would put 1250 in the formula.', 'فاينل كتب 1250 شخص و 55% وبعدين "a sample of 12". وناس كتير ممكن تحط 1250 في القانون.')}</${Talk}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written: Final 2022/23 (BS212), 10 points', 'مقالي: فاينل 2022/23 (BS212)، 10 درجات')}>${S('In a survey conducted for Business Week, 1250 adults were asked if public school teachers are paid enough, too little, or too much. 55% said "too little". Assume that this percentage is true for the population of all adults. Find the probability that in a random sample of 12 adults, exactly 9 will say "too little".', 'استبيان لمجلة Business Week سأل 1250 شخص عن مرتبات المدرسين، و 55% قالوا "too little". افترض إن النسبة دي صح لكل الناس. هات احتمال إن في عينة عشوائية من 12 شخص، 9 بالظبط يقولوا "too little".')}
          <${Gap} h=${6} /><${Reveal} id="w-teach">${ex(null, [t('n = 12, p = 0.55, q = 0.45, x = 9.', 'المعطيات: ' + b('n = 12, p = 0.55, q = 0.45, x = 9') + '.'), texd`P(9)=\frac{12!}{9!\,3!}(0.55)^9(0.45)^3`, texd`=220\times 0.0046054\times 0.091125`, texd`=0.0923`])}</${Reveal}></${Box}>
          <${Hand}>${t('Write the "given" line first, and 1250 will not trick you.', 'اكتب سطر المعطيات الأول، والـ 1250 مش هتضحك عليك.')}</${Hand}>`),

        page(html`${exam(sq('r-acc', /<br>/, /Noneoftheaccounts/, /Exactlytwoaccounts/, /Exactly20percent/))}`),
        page(html`${exam(sq('r-plane', /fails to return is 5%\.\s*/, /oneplanesdoesnotreturn/, /atmostonereturn/))}`),

        page(html`
          <${H1}>${t('Mean and σ without a table', 'المتوسط و σ من غير جدول')}</${H1}>
          <${Def}>${X('If x is a binomial random variable, then' + texd`\mu=np` + texd`\sigma^2=npq` + texd`\sigma=\sqrt{npq}`, 'لو x متغير binomial يبقى' + texd`\mu=np` + texd`\sigma^2=npq` + texd`\sigma=\sqrt{npq}`)}</${Def}>
          <${Talk} who="dev">${X('No columns? No adding?', 'من غير أعمدة ولا جمع؟')}</${Talk}>
          <${Talk} who="dice" flip=${true}>${X('None. 20 vouchers, one in ten wrong: you <b>expect 2</b>. That is np.', 'خالص. 20 ورقة وواحدة من كل عشرة غلط: <b>متوقع 2</b>. وده هو np.')}</${Talk}>
          <${Box} kind="watch">${S('The exam loves to give the <b>variance</b> and call it the <b>standard deviation</b>, or the opposite. Check whether the root was taken.', 'الامتحان بيحب يديك الـ <b>variance</b> ويسميها <b>standard deviation</b> أو العكس. شوف الجذر اتاخد ولا لأ.')}</${Box}>`, t('Mean and variance', 'المتوسط والتباين')),

        page(html`
          <${H2}>${t('Seven examples, one table', 'سبع أمثلة في جدول')}</${H2}>
          <${NT} head=${true} cols="1.55fr 30px 40px 44px 58px 50px" rows=${[['', 'n', 'p', 'np', 'npq', '√npq'], ...[[t('late flights', 'رحلات متأخرة'), 5, .20], [t('bombs, revision', 'قنابل، مراجعة'), 9, .50], [t('bombs, revision', 'قنابل، مراجعة'), 12, .40], [t('bombs, Sheet 2', 'قنابل، شيت 2'), 10, .60], [t('revision item 25', 'مراجعة، بند 25'), 15, .30], [t('vouchers', 'الـ vouchers'), 20, .10], [t('teens (book 12)', 'المراهقين، تمرين 12'), 60, .56]].map(([w, n, p]) => [w, n, F(p, 2), N(n * p), N(n * p * (1 - p)), F(Math.sqrt(n * p * (1 - p)), 3)])]} />
          <${P} small=${true}>${X('Teens: 56% of teens volunteer time for charitable causes, and x is the number in a sample of 60.', 'المراهقين: 56% منهم بيتطوعوا، و x عددهم في عينة 60.')}</${P}>
          ${ex(t('Notes on the revision sheet', 'ملاحظات على شيت المراجعة'), [t('n = 15, p = 0.30: it writes 1.774 (1.7748 with the digits cut) and marks it True.', 'في ' + b('n = 15, p = 0.30') + ' كاتب 1.774 (الرقم 1.7748 ومقطوع) واعتبرها صح.'), t('The two bomb statements are False: the variance is 2.25, not 1.5, and 2.88, not 1.697 (1.697 is the standard deviation).', 'وجملتين القنابل غلط: الـ variance هي 2.25 مش 1.5، و 2.88 مش 1.697 (دي الـ standard deviation).')])}`),

        page(html`<${Box} kind="exam" title=${t('From the revision sheet', 'من شيت المراجعة')}>${rq('r-bomb', 2, /binomialdistributionwithn=15,andp=0\.30/, /is50%andif9bombs/, /is40%andif12bombs/)}</${Box}>`),
        page(html`${exam(rq('r-np', 4, /^Inabinomialdistribution,ifnisthenumberoftrials/))}
          <${Box} kind="exam" title=${t('From Sheet 2', 'من شيت 2')}>${rq('r-b60', 3, /is60%andif10bombs/)}</${Box}>`),
        page(html`${exam(sq('r-guess', /multiple choice answers\.\s*/, /themeanvalueofXiftheperson/, /ThestandarddeviationofXiftheperson/))}
          <${Hand}>${t('Guessing 15 questions: expect only 3 right.', 'تخمين 15 سؤال: متوقع 3 بس صح.')}</${Hand}>`),
        page(html`${exam(sq('r-va', /randomly selected vouchers\.\s*/, /outof20.*atleastonevouchers/, /outof20.*nomorethanone/, /outof20.*ThemeanoftherandomvariableXis2\./, /outof20.*Xis1\.34/))}`),
        page(html`${exam(sq('r-vb', /randomly selected vouchers\.\s*/, /outof15.*atmostonevouchers/, /outof15.*greaterthanone/, /outof15.*Xis1\.5/, /outof15.*Xis1\.16/))}`),

        page(html`
          <${H1}>${t('The whole table from the formula', 'الجدول كله من القانون')}</${H1}>
          <${P} small=${true}>${X('Book: 35% of senior executives say that good employees leave companies because they are unhappy with the management. x = how many of a random sample of <b>three</b> hold this opinion.', 'الكتاب: 35% من كبار المديرين شايفين إن الموظف الشاطر بيسيب الشركة عشان مش مبسوط من الإدارة. و x عدد اللي رأيهم كده في عينة من <b>تلاتة</b>.')}</${P}>
          <${NT} head=${true} last=${true} cols="50px 1.4fr 1fr" rows=${[['x', t('calculation', 'الحساب'), 'P(x)'], [0, '(0.65)³', F(bin(3, .35, 0), 4)], [1, '3 (0.35)(0.65)²', F(bin(3, .35, 1), 4)], [2, '3 (0.35)²(0.65)', F(bin(3, .35, 2), 4)], [3, '(0.35)³', F(bin(3, .35, 3), 4)], ['Σ', '', F([0, 1, 2, 3].reduce((a, x) => a + bin(3, .35, x), 0), 4)]]} />
          <${Svg} h=${112} label="Bars at 0, 1, 2, 3; the tallest at 1"><path className="g" d="M30 92H290" />${[0, 1, 2, 3].map(x => html`<g key=${x}><rect className="r" x=${45 + 62 * x} y=${92 - 160 * bin(3, .35, x)} width="44" height=${160 * bin(3, .35, x)} /><text x=${67 + 62 * x} y="109">${x}</text></g>`)}</${Svg}>
          <${Hand}>${t('The sum is 1, and the tallest bar is at x = 1.', 'المجموع واحد، وأطول عمود عند الواحد.')}</${Hand}>`, t('A whole distribution', 'توزيع كامل')),

        page(html`
          <${H2}>${t('Bernoulli: only one try', 'توزيع Bernoulli: محاولة واحدة بس')}</${H2}>
          <${P} small=${true}>${X('<b>Bernoulli process</b> (book):', 'الـ <b>Bernoulli process</b> (الكتاب):')}</${P}>
          <${OL} items=${A ? ['كل محاولة نتيجتها تتصنف <b>success أو failure</b>.', 'الـ <b>p</b> ثابت من محاولة للتانية.', 'المحاولات المتكررة <b>مستقلة</b>.'] : ['Each trial results in an outcome that may be classified as a <b>success or a failure</b>.', 'The probability of success, <b>p</b>, remains constant from trial to trial.', 'The repeated trials are <b>independent</b>.']} />
          <${Def}>${X('<b>Bernoulli distribution</b> (book): the binomial with <b>n = 1</b>. One outcome is labelled 1 and the other 0:' + texd`P(x)=p^x(1-p)^{1-x},\ x=0,1` + texd`\mu=p,\quad \sigma^2=pq,\quad \sigma=\sqrt{pq}`, 'الـ <b>Bernoulli distribution</b> (الكتاب): هو الـ binomial لما <b>' + b('n = 1') + '</b>. ناتج اسمه 1 والتاني 0:' + texd`P(x)=p^x(1-p)^{1-x},\ x=0,1` + texd`\mu=p,\quad \sigma^2=pq,\quad \sigma=\sqrt{pq}`)}</${Def}>
          ${ex(t('Test it: one free throw, p = 0.8 (our example)', 'جرّبه: رمية واحدة و ' + b('p = 0.8') + ' (من عندنا)'), [texd`P(1)=0.8,\quad P(0)=0.2`, texd`\mu=0.8,\quad \sigma^2=0.8(0.2)=0.16`])}`),

        page(html`
          <${H1}>${t('Now forget n', 'دلوقتي انسى n')}</${H1}>
          <${Talk} who="clock">${X('How many calls will arrive in the next hour? Out of how many <b>tries</b>? The question makes no sense.', 'كام مكالمة هتيجي في الساعة الجاية؟ من كام <b>محاولة</b>؟ السؤال ده مالوش معنى.')}</${Talk}>
          <${Def}>${X('<b>Poisson probability distribution:</b> a model for data that represent the <b>number of occurrences of a specified event in a given unit of time or space</b>.', 'الـ <b>Poisson distribution</b>: بيوصف <b>عدد مرات حدوث حاجة معينة في وحدة زمن أو مكان</b>.')}</${Def}>
          <${P} small=${true}>${X('Named after the French mathematician Simeon D. Poisson. It is <b>discrete</b> and has a large number of applications. The lecture\'s examples:', 'على اسم الرياضي الفرنسي Simeon D. Poisson. توزيع <b>discrete</b> واستخداماته كتير. أمثلة المحاضرة:')}</${P}>
          <${K.UL} items=${A ? ['مكالمات سويتش في فترة زمنية', 'حوادث شركة في شهر', 'تلفزيونات اتباعت في محل في أسبوع', 'زباين وصلوا الكاشير في دقيقة'] : ['calls received by a switchboard during a given period of time', 'accidents that occur at a company during a one-month period', 'television sets sold at a department store during a given week', 'customer arrivals at a checkout counter during a given minute']} />`, t('Poisson distribution', 'توزيع Poisson')),

        page(html`
          <${H2}>${t('When may you use it?', 'إمتى تستخدمه؟')}</${H2}>
          ${ex(t('Three conditions (lecture)', 'تلات شروط (المحاضرة)'), [html`<${OL} items=${A ? ['الـ x متغير <b>discrete</b>.', 'الحدوث <b>random</b>.', 'الحدوث <b>independent</b>.'] : ['x is a <b>discrete</b> random variable.', 'The occurrences are <b>random</b>.', 'The occurrences are <b>independent</b>.']} />`], true)}
          ${ex(t('Two assumptions (book)', 'افتراضين (الكتاب)'), [html`<${OL} items=${A ? ['الاحتمال <b>متناسب مع طول الفترة</b>.', 'الفترات <b>مستقلة</b>.'] : ['The probability is <b>proportional to the length</b> of the interval.', 'The intervals are <b>independent</b>.']} />`])}
          ${ex(t('Its shape (book)', 'شكله (الكتاب)'), [t('Always <b>positively skewed</b>; x has <b>no specific upper limit</b>; as µ becomes larger it becomes <b>more symmetrical</b>.', 'دايمًا <b>positively skewed</b>، و x <b>مالهاش حد أقصى</b>، وكل ما ' + tex`\mu` + ' تكبر الشكل <b>يقرب من التماثل</b>.')])}
          <${Hand}>${t('Proportional to the length: remember this one!', 'متناسب مع طول الفترة: افتكر دي كويس!')}</${Hand}>`),

        page(html`
          <${H2}>${t('Time or space (book)', 'زمن أو مكان (الكتاب)')}</${H2}>
          <${P} small=${true}>${X('A Poisson experiment yields the number of outcomes during a <b>time interval</b> (a minute, a day, a week, a month, or even a year) or in a <b>specified region</b> (a line segment, an area, a volume, a piece of material).', 'تجربة Poisson بتدي عدد النواتج في <b>فترة زمن</b> (دقيقة، يوم، أسبوع، شهر، أو حتى سنة) أو في <b>منطقة</b> (خط، مساحة، حجم، قطعة خامة).')}</${P}>
          <${TB} head=${true} cols="1fr 1fr" rows=${A ? [['في زمن', 'في مكان'], ['مكالمات التليفون في الساعة في مكتب', 'فيران الحقل في الفدان'], ['أيام قفل المدرسة بسبب التلج', 'البكتيريا في مزرعة معينة'], ['ماتشات اتأجلت بسبب المطر', 'أخطاء الكتابة في الصفحة']] : [['in time', 'in space'], ['telephone calls per hour in an office', 'field mice per acre'], ['days school is closed due to snow', 'bacteria in a given culture'], ['games postponed due to rain', 'typing errors per page']]} />`),

        page(html`
          <${H1}>${t('The Poisson formula', 'قانون Poisson')}</${H1}>
          <${Def}>${X(tex`\mu` + ' is the <b>average</b> number of times that an event occurs in a certain period of time or space. The probability of x occurrences:' + texd`P(x)=\frac{\mu^xe^{-\mu}}{x!}` + 'for x = 0, 1, 2, 3, ...', 'الـ ' + tex`\mu` + ' هي <b>متوسط</b> عدد مرات الحدوث في الفترة. احتمال x مرة:' + texd`P(x)=\frac{\mu^xe^{-\mu}}{x!}` + 'والـ x من صفر وطالع من غير نهاية.')}</${Def}>
          ${ex(t('Mean, variance, standard deviation', 'المتوسط والتباين والانحراف'), [texd`\text{mean}=\mu,\qquad \text{variance}=\mu`, texd`\sigma=\sqrt{\mu}`, t('The mean and the variance are <b>equal</b>.', 'المتوسط والـ variance <b>متساويين</b>.')], true)}
          <${P} small=${true}>${X('<b>e</b> is a constant, 2.71828: use the ' + tex`e^x` + ' key. The course book writes ' + tex`\lambda` + ' in place of ' + tex`\mu` + ': ' + tex`\frac{e^{-\lambda}\lambda^x}{x!}` + '. The same formula.', 'الـ <b>e</b> ثابت قيمته 2.71828 وبتجيبه من زرار ' + tex`e^x` + '. وكتاب المادة بيكتب ' + tex`\lambda` + ' بدل ' + tex`\mu` + ': ' + tex`\frac{e^{-\lambda}\lambda^x}{x!}` + '. نفس القانون.')}</${P}>`, t('The Poisson formula', 'قانون Poisson')),

        page(html`
          <${H2}>${t('One number rules it all', 'رقم واحد بيتحكم في كله')}</${H2}>
          <${P} small=${true}>${X('The Poisson has <b>only one parameter</b>, ' + tex`\mu` + '. The binomial has two, n and p. (e is a constant, x is the variable.)', 'الـ Poisson ليه <b>parameter واحد بس</b> وهو ' + tex`\mu` + '. والـ binomial ليه اتنين: n و p. (الـ e ثابت، والـ x هي المتغير.)')}</${P}>
          ${ex(t('Two shortcuts', 'اختصارين'), [texd`P(0)=e^{-\mu}`, texd`P(x\ge1)=1-e^{-\mu}`], true)}
          <${Box} kind="watch">${S('Always write the <b>minus sign</b> in the power of e ‡. On the board photo it is missing after substituting. If your probability is above 1, look for it.', 'اكتب <b>السالب</b> في أس e دايمًا ‡. في صورة السبورة وقع بعد التعويض. لو الاحتمال طلع أكبر من 1، دوّر عليه.')}</${Box}>
          <${Box} kind="exam" title=${t('From the revision sheet', 'من شيت المراجعة')}>${rq('r-par', 3, /^TheparametersofthePoisson/)}</${Box}>`),

        page(html`${exam(rq('r-pv', 4, /isthemeanofaPoissondistribution/))}
          <${Box} kind="brain">${S('A Poisson variable has mean 9. What is σ? And for a binomial with mean 9, is the variance also 9?', 'متغير Poisson متوسطه 9. الـ σ بكام؟ ولو binomial متوسطه 9، الـ variance برضه 9؟')}
          <${Gap} h=${6} /><${Reveal} id="v-nine">${S('Poisson: ' + tex`\sigma=\sqrt9=3` + '. Binomial: no, ' + tex`npq=9q` + ', and q is less than 1, so it is <b>smaller than 9</b>.', 'في Poisson: ' + tex`\sigma=\sqrt9=3` + '. وفي الـ binomial لأ: ' + tex`npq=9q` + ' والـ q أقل من 1، يبقى <b>أصغر من 9</b>.')}</${Reveal}></${Box}>`),

        page(html`<${Fig} name="st-poisson" head=${t('One slider draws the whole Poisson', 'رقم واحد بيرسم الـ Poisson كله')} />`),

        page(html`
          <${H1}>${t('Accidents on the highway', 'حوادث الطريق السريع')}</${H1}>
          <${P} small=${true}>${X('Lecture Example 1: the average number of traffic accidents on a section of highway is <b>two per week</b>.', 'مثال 1 في المحاضرة: متوسط الحوادث على جزء من الطريق <b>2 في الأسبوع</b>.')}</${P}>
          ${ex(t('(1) No accidents in a 1-week period, μ = 2', 'المطلوب 1: ولا حادثة في أسبوع، ' + b('μ = 2')), [texd`P(0)=\frac{2^0e^{-2}}{0!}=e^{-2}=0.135335`])}
          ${ex(t('(2) At most three in a 2-week period', 'المطلوب 2: تلاتة على الأكتر في أسبوعين'), [t('The average is now <b>2(2) = 4</b>.', 'المتوسط بقى <b>' + b('2(2) = 4') + '</b>.'), html`<${NT} side=${true} cols="50px repeat(4, 1fr)" rows=${[['x', 0, 1, 2, 3], ['P(x)', ...[0, 1, 2, 3].map(x => F(4 ** x * Math.exp(-4) / fact(x), 4))]]} />`, texd`P(x\le3)=0.4335`], true)}
          <${P} small=${true}>${X('‡ The slide writes P(0) = 0.18316. The right value is ' + tex`e^{-4}=0.018316` + '. The slide\'s total 0.433471 is right.', '‡ السلايد كاتبة P(0) بـ 0.18316 والصح ' + tex`e^{-4}=0.018316` + '. بس المجموع بتاعها 0.433471 سليم.')}</${P}>`, t('Poisson examples', 'أمثلة Poisson')),

        page(html`
          <${H2}>${t('The washing machine (Example 2, book 14)', 'الغسالة (مثال 2، وتمرين 14)')}</${H2}>
          <${P} small=${true}>${X('A washing machine breaks down an average of <b>three times per month</b>.', 'الغسالة بتعطل <b>3 مرات في الشهر</b> في المتوسط.')}</${P}>
          ${ex(t('(1) Exactly two breakdowns next month', 'المطلوب 1: عطلين بالظبط الشهر الجاي'), [texd`P(2)=\frac{3^2e^{-3}}{2!}=\frac{9(0.049787)}{2}`, texd`=0.2240`], true)}
          ${ex(t('(2) At most one breakdown', 'المطلوب 2: عطل واحد على الأكتر'), [texd`P(0)+P(1)=0.0498+0.1494`, texd`=0.1992`], true)}
          <${P} small=${true}>${X('Without rounding the parts it is 0.1991, the value in the revision sheet. The difference is only rounding ‡.', 'ولو جمعت من غير تقريب يطلع 0.1991 زي شيت المراجعة. الفرق تقريب بس ‡.')}</${P}>
          <${Hand}>${t('Keep 4 decimals in every step.', 'خليك على 4 أرقام عشرية في كل خطوة.')}</${Hand}>`),

        page(html`<${Box} kind="exam" title=${fromLec}>${rq('r-lp', 4, /Accidentsonasectionofhighway/, /^Awashingmachine/)}</${Box}>`),

        page(html`
          <${H1}>${t('New interval? New μ!', 'فترة جديدة؟ متوسط جديد!')}</${H1}>
          <${Def}>${X(tex`\mu` + ' must belong to the <b>interval in the question</b>. Average ' + tex`\mu_1` + ' in time ' + tex`t_1` + ', then in time ' + tex`t_2` + ':' + texd`\mu_2=\frac{\mu_1\times t_2}{t_1}`, 'الـ ' + tex`\mu` + ' لازم تبقى بتاعة <b>الفترة اللي في السؤال</b>. لو المتوسط ' + tex`\mu_1` + ' في زمن ' + tex`t_1` + '، يبقى في زمن ' + tex`t_2` + ':' + texd`\mu_2=\frac{\mu_1\times t_2}{t_1}`)}</${Def}>
          <${Box} kind="watch">${S('Both times in the <b>same unit</b>, and do it <b>before</b> the formula. Never multiply the final probability.', 'الوقتين <b>بنفس الوحدة</b>، واعمل ده <b>قبل</b> القانون. وأوعى تضرب الاحتمال نفسه في الآخر.')}</${Box}>
          ${ex(t('Lecture Example 3: 7 messages in 2 hours', 'مثال 3: سبع رسايل في ساعتين'), [t('9 messages in 2 hours:', 'احتمال 9 رسايل في ساعتين:'), texd`P(9)=\frac{7^9e^{-7}}{9!}=0.1014`, t('24 messages in <b>8 hours</b>: ' + tex`\mu_2=\frac{7\times8}{2}=28`, 'احتمال 24 رسالة في <b>8 ساعات</b>: ' + tex`\mu_2=\frac{7\times8}{2}=28`), texd`P(24)=\frac{28^{24}e^{-28}}{24!}=0.060095`], true)}`, t('Changing the interval', 'تغيير الفترة')),

        page(html`<${Fig} name="st-unit" head=${t('New interval, new mean', 'فترة جديدة يبقى متوسط جديد')} />`),

        page(html`<${Box} kind="exam" title=${fromLec}>${rq('r-28', 4, /themeantouseis/)}</${Box}>
          <${Box} kind="pencil" title=${t('Ours', 'من عندنا')}>${own('o-help', 4, /^Ahelpdeskgets/)}</${Box}>
          <${P} small=${true}>${X('‡ The slide writes "28h" for the mean. 28 is a number of <b>messages</b>, not hours.', '‡ السلايد كاتبة المتوسط ' + b('28h') + '. الـ 28 عدد <b>رسايل</b> مش ساعات.')}</${P}>`),

        page(html`
          <${H2}>${t('Handy Home Center (Revision 1)', 'مسألة Handy Home Center (مراجعة 1)')}</${H2}>
          <${P} small=${true}>${X('On average <b>4 customers</b> arrive at the information booth over a <b>5-minute</b> period.', 'في المتوسط <b>4 زباين</b> بيوصلوا مكتب الاستعلامات في <b>5 دقايق</b>.')}</${P}>
          ${ex(t('(a) Exactly four in 5 minutes', 'المطلوب a: أربعة بالظبط في 5 دقايق'), [texd`P(4)=\frac{4^4e^{-4}}{4!}=0.1954`])}
          ${ex(t('(b) More than one in 5 minutes', 'المطلوب b: أكتر من واحد في 5 دقايق'), [texd`1-[P(0)+P(1)]`, texd`=1-(0.0183+0.0733)=0.9084`])}
          ${ex(t('(c) Exactly six in 10 minutes: μ = 8', 'المطلوب c: ستة بالظبط في 10 دقايق، ' + b('μ = 8')), [texd`P(6)=\frac{8^6e^{-8}}{6!}=0.1221`], true)}
          <${P} small=${true}>${X('‡ The sheet writes ' + tex`P(X\ge1)` + ' in (b), it should be ' + tex`P(X>1)` + '; in (c) it writes ' + tex`e^{-6}` + ' and P(8) for ' + tex`e^{-8}` + ' and P(6). All three results are right.', '‡ الشيت كاتب ' + tex`P(X\ge1)` + ' والصح ' + tex`P(X>1)` + '، وفي الأخيرة كاتب ' + tex`e^{-6}` + ' و P(8) والصح ' + tex`e^{-8}` + ' و P(6). بس النواتج التلاتة سليمة.')}</${P}>`),

        page(html`
          <${H2}>${t('Cars and visitors', 'عربيات وزوار')}</${H2}>
          ${ex(t('Revision ONLINE 2023 (A): 180 cars per hour. Congestion if less than 2 pass in one minute', 'شيت المراجعة A: عدد 180 عربية في الساعة. زحمة لو عدى أقل من 2 في دقيقة'), [texd`\mu=\frac{180}{60}=3`, texd`P(0)+P(1)=e^{-3}+3e^{-3}=0.1991`], true)}
          ${ex(t('(B) 120 per hour. At least 2 in one minute', 'الجزء B: عدد 120 في الساعة. على الأقل 2 في دقيقة'), [texd`\mu=\frac{120}{60}=2`, texd`1-(0.1353+0.2707)=0.5940`])}
          ${ex(t('Board, the park: 5 customers in 10 minutes', 'السبورة: 5 زباين في 10 دقايق'), [t('Exactly 3 in 10 minutes, μ = 5: <b>0.1404</b>', 'تلاتة في 10 دقايق، ' + b('μ = 5') + ': <b>0.1404</b>'), t('Exactly 3 in <b>20</b> minutes, μ = 10: <b>0.0076</b>', 'تلاتة في <b>20</b> دقيقة، ' + b('μ = 10') + ': <b>0.0076</b>'), t('At least 3 in 20 minutes:', 'على الأقل 3 في 20 دقيقة:'), texd`1-[P(0)+P(1)+P(2)]=0.9972`])}`),

        page(html`${exam(sq('r-atm', /<br>/, /exactlysixpeople/, /noonewillusethefacility/, /onepersonwillusethefacility/))}`),
        page(html`${exam(sq('r-call', /<br>/, /exactlythreecalls/, /fewerthantwocalls/))}
          <${Hand}>${t('First ask: is the interval still one hour?', 'اسأل الأول: الفترة لسه ساعة؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Three more from the book', 'تلاتة كمان من الكتاب')}</${H2}>
          ${ex(t('Particles: on average 4 pass a counter in 1 millisecond. Exactly 6? (also in Revision ONLINE 2023)', 'جسيمات: في المتوسط 4 في الملي ثانية. ستة بالظبط؟ (وموجودة في شيت المراجعة)'), [texd`P(6)=\frac{4^6e^{-4}}{6!}=0.1042`])}
          ${ex(t('Tankers: on average 10 arrive each day. At most 15 in a day?', 'ناقلات: في المتوسط 10 في اليوم. على الأكتر 15؟'), [texd`P(X\le15)=\sum_{x=0}^{15}\frac{e^{-10}10^x}{x!}=0.9513`, t('Sixteen terms, so the book uses a sum.', 'دول 16 حد، عشان كده مكتوبة مجموع.')])}
          ${ex(t('Calls (exercise 13): 9.5 per week. Exactly 6?', 'مكالمات (تمرين 13): 9.5 في الأسبوع. ستة بالظبط؟'), [texd`P(6)=\frac{(9.5)^6e^{-9.5}}{6!}=0.0764`])}
          <${Hand}>${t('μ may be 9.5. x may not.', 'المتوسط ممكن يبقى 9.5، بس x لأ.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Poisson helps the binomial', 'الـ Poisson بيساعد الـ binomial')}</${H1}>
          <${Def}>${X('<b>Theorem</b> (book): let X be binomial. When ' + tex`n\to\infty` + ', ' + tex`p\to0` + ' and ' + tex`np` + ' stays constant at ' + tex`\mu` + ', the binomial probabilities approach the <b>Poisson</b> probabilities with' + texd`\mu=np`, '<b>النظرية</b> (الكتاب): لو X متغير binomial، و ' + tex`n\to\infty` + ' و ' + tex`p\to0` + ' و ' + tex`np` + ' ثابتة عند ' + tex`\mu` + '، احتمالات الـ binomial بتقرب من احتمالات <b>Poisson</b>:' + texd`\mu=np`)}</${Def}>
          ${ex(t('Book: 1 in every 1000 glass items has bubbles. In 8000 items, fewer than 7 such items?', 'الكتاب: 1 من كل 1000 قطعة زجاج فيها فقاعات. في 8000 قطعة، احتمال أقل من 7؟'), [texd`\mu=8000(0.001)=8`, texd`P(X<7)=\sum_{x=0}^{6}P(x)=0.3134`], true)}
          <${P} small=${true}>${X('‡ The book prints 800 for n in one line; n is 8000. "Fewer than 7" stops at <b>6</b>.', '‡ الكتاب كاتب 800 في سطر، والصح 8000. وكلمة "fewer than 7" بتقف عند <b>6</b>.')}</${P}>
          <${Hand}>${t('Large n, tiny p: use μ = np.', 'لما n كبيرة و p صغيرة أوي، استخدم np.')}</${Hand}>`, t('Poisson for a large n', 'لما n تبقى كبيرة')),

        page(html`<${Fig} name="st-limit" head=${t('The binomial turns into the Poisson', 'الـ binomial بيتحول لـ Poisson')} />`),

        page(html`
          <${H1}>${t('Binomial or Poisson?', 'أنهي واحد فيهم؟')}</${H1}>
          <${NT} head=${true} side=${true} cols="80px 1fr 1fr" rows=${A ? [['', 'binomial', 'Poisson'], ['السؤال بيدي', 'n و p', 'متوسط في فترة'], ['قيم x', '0, 1, ..., n', '0, 1, 2, ...'], ['المتوسط', 'np', 'μ'], ['التباين', 'npq', 'μ'], ['الانحراف', '√npq', '√μ'], ['P(0)', 'qⁿ', 'e<sup>−μ</sup>']] : [['', 'Binomial', 'Poisson'], ['given', 'n and p', 'average per period'], ['values of x', '0, 1, ..., n', '0, 1, 2, ...'], ['mean', 'np', 'μ'], ['variance', 'npq', 'μ'], ['st. dev.', '√npq', '√μ'], ['P(0)', 'qⁿ', 'e<sup>−μ</sup>']]} />
          ${ex(t('Key words', 'كلمات تدلك'), [t('<b>Binomial:</b> "of 20 selected", "30% of".', 'في الـ <b>binomial</b>: ' + b('"of 20 selected"') + ' و ' + b('"30% of"') + '.'), t('<b>Poisson:</b> "on average ... per hour".', 'في الـ <b>Poisson</b>: ' + b('"on average ... per hour"') + '.')], true)}
          <${P} small=${true}>${X('A <b>fixed number of trials n</b> with a probability p: binomial. An <b>average rate</b> in a period of time or space, with no n: Poisson.', 'فيه <b>عدد محاولات n ثابت</b> واحتمال p يبقى binomial. وفيه <b>متوسط في فترة</b> زمن أو مكان ومفيش n يبقى Poisson.')}</${P}>`, t('Which one?', 'أستخدم أنهي؟')),

        page(html`<${Fig} name="st-choose" head=${t('Eight questions: choose first', 'تمن أسئلة: اختار الأول')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Binomial and Poisson. (Our own dialogue.)', 'الليلة: Binomial و Poisson. (حوار من عندنا.)')} />
          <${Chat} names=${['Binomial', 'Poisson']} lines=${A ? [
            [0, 'أنا عندي <b>حد أقصى</b>: عمري ما أعدي n.'], [1, 'وأنا <b>مالياش آخر</b>. بس الأرقام الكبيرة عندي احتمالها صغير أوي.'],
            [0, 'لازم تديني <b>رقمين</b>: n و p.'], [1, 'وأنا يكفيني <b>واحد</b>: المتوسط.'],
            [0, 'الـ variance بتاعتي أصغر من المتوسط.'], [1, 'وبتاعتي <b>هي</b> المتوسط.'],
            [0, 'ولو n بقت 8000؟'], [1, 'ابعتهالي. هعملها بـ np.']
          ] : [
            [0, 'I have a <b>limit</b>: I never pass n.'], [1, 'I have <b>no upper limit</b>. My big numbers are just very unlikely.'],
            [0, 'You must give me <b>two</b> numbers, n and p.'], [1, '<b>One</b> is enough for me: the mean.'],
            [0, 'My variance is smaller than my mean.'], [1, 'Mine <b>is</b> my mean.'],
            [0, 'And when n is 8000?'], [1, 'Send it to me. I will use np.']
          ]} />`),

        page(html`
          <${Box} kind="exam" title=${t('From the revision sheet', 'من شيت المراجعة')}>${sq('r-vrev', /randomly selected vouchers\.\s*/, /TherandomvariableXisdistributedas/, /Theprobabilitythatnovoucherswill/)}</${Box}>
          ${ex(t('The full solution', 'الحل الكامل'), [t('Fixed n = 20 and p = 0.1, so X is <b>binomial</b>.', 'فيه n ثابتة بـ 20 و p بـ 0.1، يبقى X توزيعها <b>binomial</b>.'), texd`P(0)=(0.9)^{20}=0.1216`, texd`\mu=2,\qquad \sigma=1.342`])}`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ binomial: <b>n محاولة</b> مستقلة، نجاح أو فشل، و p ثابت.', 'القانون ' + tex`\frac{n!}{x!\,(n-x)!}p^xq^{n-x}` + ' وماتنساش الكسر.', 'اختصارات: ' + tex`P(0)=q^n` + ' و ' + tex`P(x\ge1)=1-q^n` + '.', 'المتوسط ' + tex`np` + ' والـ variance ' + tex`npq` + ' والانحراف <b>الجذر</b>.', 'الـ n هي حجم العينة <b>في السؤال</b>.', 'الـ Bernoulli هو binomial بمحاولة واحدة.', 'الـ Poisson: عدد مرات الحدوث في <b>زمن أو مكان</b>، والشروط discrete و random و independent.', 'القانون ' + tex`\frac{\mu^xe^{-\mu}}{x!}` + ' والمتوسط بيساوي الـ variance.', 'الفترة اتغيرت؟ <b>غيّر المتوسط الأول</b>.', 'لو n كبيرة أوي و p قريبة من الصفر: Poisson بـ ' + tex`\mu=np` + '.'
          ] : [
            'Binomial: <b>n independent trials</b>, success or failure, constant p.', 'Formula: ' + tex`\frac{n!}{x!\,(n-x)!}p^xq^{n-x}` + '. Never forget the fraction.', 'Shortcuts: ' + tex`P(0)=q^n` + ' and ' + tex`P(x\ge1)=1-q^n` + '.', 'Mean ' + tex`np` + ', variance ' + tex`npq` + ', standard deviation: its <b>root</b>.', 'n is the size of the sample <b>in the question</b>.', 'Bernoulli is a binomial with one trial.', 'Poisson: occurrences in a period of <b>time or space</b>; discrete, random, independent.', 'Formula: ' + tex`\frac{\mu^xe^{-\mu}}{x!}` + '. Its mean equals its variance.', 'New interval? <b>Change the mean first.</b>', 'Very large n and p close to 0: Poisson with ' + tex`\mu=np` + '.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Two formulas, dozens of stories', 'قانونين وعشرات القصص')}</${H1}>
            <${P}>${t('Read the story, choose the table, change the mean if you must, then calculate.', 'اقرا القصة، اختار التوزيع، غيّر المتوسط لو لازم، وبعدين احسب.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
