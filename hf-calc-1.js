// Head First chapter for Calculus Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Functions and Their Domains: numbers and intervals, what a function is, the vertical line test, families of functions, domain, inequalities and the sign table,
// domains of sums and quotients, range, arithmetic of functions, composition, zeros and intersections. Facts, examples and numbers come from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc1')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc1';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc1-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc1-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc1-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc1-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc1-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc1-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc1-ex > p, .hf-ar .hf-calc1-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc1-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc1-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hfb .hf-calc1-tb.d > span{ padding:4px 2px; justify-content:center; }
.hf-ar .hf-calc1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc1-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c1n; }
.hfb .hf-calc1-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c1n; }
.hfb .hf-calc1-ol li::before{ content:counter(c1n); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc1-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc1-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc1-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc1-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc1-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc1-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc1-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc1-rp .tf .os{ margin:0; }
.hfb .hf-calc1-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc1-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc1-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc1-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc1-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc1-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc1-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc1-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc1-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc1-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc1-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc1-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head, d }) => html`<div className=${'hf-calc1-tb hf-in' + (d ? ' d' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc1-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ').replace(/ Model B/g, ' B');
  // several short questions of the doctors on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc1-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[1] = {
    title: 'Functions and Their Domains', kicker: 'Chapter 1', run: 'functions and their domains',
    ar: { title: 'الدوال والـ domain بتاعها', kicker: 'الفصل 1', run: 'الدوال والـ domain' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arQ = ((window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[1]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const find = r => { const [re, src] = [].concat(r); return lec.quiz.findIndex(x => x.src && re.test(norm(x.q)) && (!src || src.test(strip(x.src)))); };   // the doctors' questions; the pattern sees the text without spaces and tags
      const get = re => { const i = find(re), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromBook = t('From the book', 'من الكتاب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A drinks machine: you press B4 and you get water. Every time. Would you trust a machine where B4 gives water <b>or</b> juice, as it likes?', 'مكنة مشروبات: بتدوس B4 تطلع مية، كل مرة. هتثق في مكنة B4 فيها تطلع مية <b>أو</b> عصير على مزاجها؟')}</${Box}>
          <${P} small=${true}>${X('A <b>function</b> is a machine you can trust: one input, exactly one output. And like every machine, there are inputs it does <b>not</b> accept. (Our analogy.)', 'الـ <b>function</b> مكنة تثق فيها: input واحد يطلع output واحد بالظبط. وزي أي مكنة، فيه حاجات <b>مش</b> بتقبلها. (تشبيه من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('Not on the slides, or a misprint that we corrected.', 'حاجة مش في السلايدز، أو غلطة مطبوعة واتصلّحت.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Pencil and paper ready? This chapter is in every exam.', 'الورقة والقلم جاهزين؟ الفصل ده في كل امتحان.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>الدوال` : html`Chapter one<br/>Functions`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('What Can I Feed This Machine?', 'المكنة دي بتقبل إيه؟')}</${H1}></div>
          <${Talk} who="dev">${X('Give me any x and I put it in the formula. What can go wrong?', 'هات أي x وأنا أعوّض بيها. إيه اللي ممكن يبوظ؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Put 3 in ' + tex`\frac{1}{x-3}` + '. I will wait.', 'طب حط 3 في ' + tex`\frac{1}{x-3}` + '. مستنيك.')}</${Talk}>
          <${P}>${X('The numbers a function accepts are its <b>domain</b>. We first need a clean way to write sets of numbers, then the machine itself, then the hunt for forbidden inputs.', 'الأرقام اللي الدالة بتقبلها اسمها الـ <b>domain</b>. الأول نتعلم نكتب مجموعات الأرقام، وبعدها المكنة نفسها، وبعدها ندوّر على الأرقام الممنوعة.')}</${P}>
          <${Hand} arrow="right">${t('Every final we have, 2017/18 to 2025/26, asks for a domain.', 'كل الفاينالات اللي عندنا فيها سؤال domain.')}</${Hand}>`, t('Numbers and intervals', 'الأعداد والفترات')),

        page(html`
          <${H1}>${t('Two families of numbers', 'عيلتين من الأعداد')}</${H1}>
          <${Def}>${X('<b>Rational number:</b> may be written as a finite or infinite <b>repeating</b> decimal. In other words: ' + tex`\frac mn` + ' with integers m, n (and ' + tex`n\neq0` + ').', '<b>العدد الـ rational:</b> بيتكتب عشري بيخلص أو <b>بيتكرر</b>. يعني كسر ' + tex`\frac mn` + ' من أعداد صحيحة، و ' + tex`n\neq0` + '.')}</${Def}>
          ${ex(t('From the slide', 'من السلايد'), [texd`-\tfrac27=-0.\overline{285714}`, t('The block 285714 repeats for ever; the bar says so.', 'المجموعة 285714 بتتكرر للأبد، والشرطة اللي فوق معناها كده.')], true)}
          <${Def}>${X('<b>Irrational number:</b> an infinite decimal whose digits form <b>no repeating pattern</b>, like ' + tex`\sqrt3=1.73205\ldots`, '<b>العدد الـ irrational:</b> عشري مابيخلصش و<b>مفيش نمط بيتكرر</b>، زي ' + tex`\sqrt3=1.73205\ldots`)}</${Def}>
          <${P} small=${true}>${X('<b>The number line</b> is a geometric representation of the real numbers: ' + tex`-\frac27` + ' sits just left of 0, ' + tex`\sqrt3` + ' between 1 and 2. All real numbers: ' + tex`\mathbb{R}=(-\infty,\infty)` + '.', '<b>خط الأعداد</b> رسم للأعداد الحقيقية: ' + tex`-\frac27` + ' على شمال الصفر بشوية، و ' + tex`\sqrt3` + ' بين 1 و 2. والأعداد الحقيقية كلها: ' + tex`\mathbb{R}=(-\infty,\infty)` + '.')}</${P}>`),

        page(html`
          <${H1}>${t('Square is in, round is out', 'المربع داخل والدائري بره')}</${H1}>
          <${TB} head=${true} cols="auto 1fr 1.2fr" rows=${[[t('Interval', 'الفترة'), t('Set', 'المجموعة'), t('Ends', 'الأطراف')], [tex`[a,b]`, tex`a\le x\le b`, t('<b>closed</b>: both in', '<b>closed</b>: الاتنين داخلين')], [tex`(a,b)`, tex`a<x<b`, t('<b>open</b>: both out', '<b>open</b>: الاتنين بره')], [tex`[a,b)`, tex`a\le x<b`, t('a in, b out', 'الـ a داخلة والـ b بره')], [tex`[a,\infty)`, tex`x\ge a`, t('a in', 'الـ a داخلة')], [tex`(-\infty,b)`, tex`x<b`, t('b out', 'الـ b بره')]]} />
          <${P} small=${true}>${X('In = <b>solid</b> circle on the line. Out = <b>open</b> circle. Beside ' + tex`\infty` + ' always round: it is not a number we can reach.', 'داخل يعني دايرة <b>مقفولة</b>، وبره يعني <b>مفتوحة</b>. وجنب ' + tex`\infty` + ' دايمًا دائري، لأنها مش رقم بنوصله.')}</${P}>
          <${Box} kind="watch">${S('Slides write ' + tex`(3,\infty)` + '. The section and many exams write ' + tex`]3,\infty[` + ' with the bracket turned <b>outwards</b>. Exactly the same set!', 'السلايدز بتكتب ' + tex`(3,\infty)` + '. والسكشن وامتحانات كتير بتكتب ' + tex`]3,\infty[` + ' بالقوس <b>مقلوب لبره</b>. نفس المجموعة بالظبط!')}</${Box}>`),

        page(html`<${Fig} name="ca-interval" head=${t('Stand on the end: in or out?', 'اقف على الطرف: داخل ولا بره؟')} />`),

        page(html`
          <${H2}>${t('Everything except 2', 'كل الأرقام ما عدا 2')}</${H2}>
          <${P} small=${true}>${X('Four ways to write the same set:', 'أربع طرق لنفس المجموعة:')}</${P}>
          <${Def}>${X(texd`\mathbb{R}\setminus\{2\}\quad=\quad\mathbb{R}-\{2\}` + texd`(-\infty,2)\cup(2,\infty)` + 'Some papers print ' + tex`\mathbb{R}/\{2\}` + '.', texd`\mathbb{R}\setminus\{2\}\quad=\quad\mathbb{R}-\{2\}` + texd`(-\infty,2)\cup(2,\infty)` + 'وفي امتحانات بتتكتب ' + tex`\mathbb{R}/\{2\}` + '.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[[tex`A\cup B`, t('<b>union</b>: in A <b>or</b> in B', '<b>الاتحاد</b>: في A <b>أو</b> في B')], [tex`A\cap B`, t('<b>intersection</b>: only what is in <b>both</b>', '<b>التقاطع</b>: اللي في <b>الاتنين</b> بس')]]} />
          <${Dumb} qa=${A ? [['الكتاب بيقول إن علامة الاتحاد معناها and؟', 'الأدق <b>or</b> ‡. الرقم 7 موجود في ' + tex`(-\infty,2)\cup(2,\infty)` + ' مع إنه في التانية بس.'], ['طب هحتاج مين في الـ domain؟', '<b>التقاطع</b>: الـ x لازم تعدي من كل الشروط مع بعض. وبنكتب الإجابة ساعات <b>كاتحاد</b> لو طلعت حتتين.']] : [['The book says the union sign "means and"?', 'The exact word is <b>or</b> ‡. 7 is in ' + tex`(-\infty,2)\cup(2,\infty)` + ', and it is only in the second piece.'], ['Which one will I need for domains?', 'The <b>intersection</b>: x must pass every condition together. The answer is often <b>written</b> as a union, when it has two pieces.']]} />`),

        page(html`
          <${H1}>${t('A function is a promise', 'الدالة وعد')}</${H1}>
          <${Def}>${X('<b>Function</b> (slides): a rule that assigns to each value of a real variable x <b>exactly one</b> value of another real variable y.', 'الـ <b>function</b> في السلايدز: قاعدة بتدي لكل قيمة x <b>قيمة واحدة بالظبط</b> من y.<span class="ltr">"assigns to each value of x exactly one value of y"</span>')}</${Def}>
          <${P} small=${true}>${X('The book: a rule which maps a number to another <b>unique</b> number. Input, apply the function, output. Not every rule is a valid function.', 'الكتاب: قاعدة بتحوّل رقم لرقم تاني <b>وحيد</b>. input، طبّق الدالة، output. ومش أي قاعدة تنفع دالة.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['x', t('<b>independent variable</b>, also called the <b>argument</b>', 'الـ <b>independent variable</b>، واسمه كمان <b>argument</b>')], ['y', t('<b>dependent variable</b>: it depends on x', 'الـ <b>dependent variable</b>: معتمد على x')], ['f', t('the <b>name</b> of the function', '<b>اسم</b> الدالة')], [tex`y=f(x)`, t('"y is a function of x"', 'يعني y دالة في x')]]} />
          <svg className="hf-calc1-svg hf-in" viewBox="0 0 320 62" role="img" aria-label="x goes into the box f and y = f(x) comes out" dir="ltr"><rect x="112" y="8" width="84" height="46" rx="9" fill="none" stroke="var(--hf-k)" strokeWidth="3" /><text x="154" y="37" textAnchor="middle" style=${{ fontSize: '19px', fontStyle: 'italic' }}>f</text><path className="l" d="M56 31H104m-8 -6l8 6l-8 6M204 31H238m-8 -6l8 6l-8 6" /><text x="40" y="36" textAnchor="middle">x</text><text x="246" y="36">y = f(x)</text></svg>`, t('What a function is', 'يعني إيه دالة')),

        page(html`
          <${H2}>${t('Four machines from the slide', 'أربع مكن من السلايد')}</${H2}>
          <${TB} cols="1fr 1.1fr" rows=${[[tex`f(x)=x^2+4`, t('a polynomial', 'polynomial (كثيرة حدود)')], [tex`g(x)=\frac{1}{x-3}`, t('a fraction', 'كسر')], [tex`h(x)=\sqrt{x^2-1}`, t('a root', 'جذر')], [tex`k(t)=e^{-2t}+\sin(2t)`, t('the variable is <b>t</b>: the letter does not matter', 'المتغير هنا <b>t</b>: اسم الحرف مش مهم')]]} />
          <${H2}>${t('Feed it anything', 'دخّل أي حاجة')}</${H2}>
          ${ex(t('Book: ' + tex`f(x)=x+3` + ', "add 3 to whatever comes in"', 'الكتاب: ' + tex`f(x)=x+3` + '، زوّد 3 على أي حاجة تدخل'), [texd`f(2)=2+3=5`, texd`f(8)=8+3=11`, texd`f(-6)=-6+3=-3`, texd`f(z)=z+3\qquad f(x^2)=x^2+3`], true)}
          <${Hand}>${t('A number, a letter, a whole expression: all are inputs.', 'رقم أو حرف أو مقدار كامل: كله input.')}</${Hand}>`),

        page(html`<${Fig} name="ca-evaluate" head=${t('Empty brackets first', 'الأقواس الفاضية الأول')} />`),

        page(html`
          <${H2}>${t('Evaluate in four moves', 'التعويض في أربع حركات')}</${H2}>
          <${OL} items=${A ? ['اكتب الدالة.', 'حط الـ input الجديد <b>بين قوسين</b> مكان <b>كل</b> x.', 'فك الأقواس.', 'لم الحدود المتشابهة.'] : ['Write the function.', 'Put the new input, <b>inside brackets</b>, in place of <b>every</b> x.', 'Expand.', 'Combine like terms.']} />
          <${Box} kind="watch">${S('The two common mistakes:' + texd`(a-2)^2\neq a^2-4` + 'it is ' + tex`a^2-4a+4` + ', and' + texd`4(a-2)\neq4a-2` + 'it is ' + tex`4a-8` + '.', 'أشهر غلطتين:' + texd`(a-2)^2\neq a^2-4` + 'الصح ' + tex`a^2-4a+4` + '. والتانية:' + texd`4(a-2)\neq4a-2` + 'والصح ' + tex`4a-8` + '.')}</${Box}>
          <${H2}>${t('Is this point on the graph?', 'النقطة دي على الرسمة؟')}</${H2}>
          <${P} small=${true}>${X('Put the x of the point in f. If the result equals the y of the point, it is on the graph. Slide: ' + tex`f(3)=(2.5)(5)=12.5` + ', so (3, 12) is not on it, and (3, 12.5) is.', 'عوّض بالـ x بتاعة النقطة. لو طلعت نفس الـ y يبقى عليها. السلايد: ' + tex`f(3)=(2.5)(5)=12.5` + '، يبقى <bdi dir="ltr">(3, 12)</bdi> مش عليها، و <bdi dir="ltr">(3, 12.5)</bdi> عليها.')}</${P}>`),

        page(html`${exam(rq('r-eval', 2, /findf\(a−2\)/, /Thepoint\(3,12\)/), fromLec)}
          <${Gap} h=${8} /><${Box} kind="brain">${S('In ' + tex`f(a-2)=a^2-1` + ' where did the ' + tex`4a` + ' go? Find the two terms that cancelled.', 'في ' + tex`f(a-2)=a^2-1` + ' الـ ' + tex`4a` + ' راحت فين؟ دوّر على الحدين اللي لغوا بعض.')}</${Box}>`),

        page(html`
          <${H1}>${t('Draw the machine', 'ارسم المكنة')}</${H1}>
          <${Def}>${X('<b>Graph of a function:</b> the set of all points ' + tex`(x,f(x))` + ' where x is in the domain of f. Generally a <b>curve</b> in the xy-plane.', '<b>رسم الدالة:</b> كل النقط ' + tex`(x,f(x))` + ' اللي x فيها من الـ domain. وغالبًا بيطلع <b>منحنى</b>.')}</${Def}>
          <${OL} items=${A ? ['اختار كام قيمة x، وخد منهم <b>سالب</b>.', 'احسب ' + tex`f(x)` + ' لكل واحدة.', 'حطهم في جدول.', 'ارسم النقط ووصّلهم بمنحنى ناعم.'] : ['Choose some x values, <b>negative</b> ones too.', 'Calculate ' + tex`f(x)` + ' for each.', 'Put them in a table.', 'Plot the points, join them with a smooth curve.']} />
          <${TB} d=${true} cols="1.2fr repeat(7, 1fr)" rows=${[['x', '−3', '−2', '−1', '0', '1', '2', '3'].map(v => '<bdi dir="ltr">' + v + '</bdi>'), [tex`x^3`, '−27', '−8', '−1', '0', '1', '8', '27'].map(v => v[0] === '<' ? v : '<bdi dir="ltr">' + v + '</bdi>')]} />
          <${P} small=${true}>${X('The slide plots ' + tex`y=x^3` + ' from exactly these points.', 'السلايد رسمت ' + tex`y=x^3` + ' من النقط دي بالظبط.')}</${P}>`, t('Graphs', 'الرسم')),

        page(html`
          <${H2}>${t('The book draws a U', 'الكتاب بيرسم حرف U')}</${H2}>
          <${TB} d=${true} cols="1.7fr repeat(5, 1fr)" rows=${[['x', '−2', '−1', '0', '1', '2'].map(v => '<bdi dir="ltr">' + v + '</bdi>'), [tex`3x^2-4`, '8', '−1', '−4', '−1', '8'].map(v => v[0] === '<' ? v : '<bdi dir="ltr">' + v + '</bdi>')]} />
          <svg className="hf-calc1-svg hf-in" viewBox="0 0 320 176" role="img" aria-label="The graph of 3x squared minus 4 with the reading at x = 1.5" dir="ltr">${(() => { const Xp = x => 160 + 56 * x, Yp = y => 112 - 11 * y; return html`<path className="g" d=${`M20 ${Yp(0)}H300M160 170V8`} /><path className="c" d=${Array.from({ length: 85 }, (_, i) => { const x = -2.1 + i * .05; return (i ? 'L' : 'M') + Xp(x).toFixed(1) + ' ' + Yp(3 * x * x - 4).toFixed(1); }).join('')} /><path className="l" strokeDasharray="5 4" d=${`M${Xp(1.5)} ${Yp(0)}V${Yp(2.75)}H160`} />${[-2, -1, 0, 1, 2].map(x => html`<circle key=${x} cx=${Xp(x)} cy=${Yp(3 * x * x - 4)} r="4.5" fill="var(--hf-k)" />`)}<text x=${Xp(1.5)} y=${Yp(0) + 17} textAnchor="middle">1.5</text><text x="152" y=${Yp(2.75) + 5} textAnchor="end">2.75</text><text x="168" y=${Yp(-4) + 16}>−4</text>`; })()}</svg>
          <${P} small=${true}>${X('<b>Read a value:</b> start at x, go up (or down) to the curve, then across to the vertical axis. At 2 we read 8; at 1.5, a number between 2 and 3. Exactly: ' + tex`3(2.25)-4=2.75` + '.', '<b>القراية من الرسم:</b> ابدأ من x، اطلع (أو انزل) للمنحنى، وبعدين امشي للمحور الرأسي. عند 2 نقرا 8، وعند 1.5 رقم بين 2 و 3. وبالظبط: ' + tex`3(2.25)-4=2.75` + '.')}</${P}>
          <${P} small=${true}>${X('Lowest point: (0, −4). ‡ The book’s table prints −8 beside 2; its own calculation says 8.', 'أوطى نقطة <bdi dir="ltr">(0, −4)</bdi>. ‡ جدول الكتاب طابع <bdi dir="ltr">−8</bdi> قدام 2، والصح 8 زي حسابه هو.')}</${P}>`),

        page(html`
          <${H1}>${t('The vertical line test', 'اختبار الخط الرأسي')}</${H1}>
          <${Def}>${X('A curve in the xy-plane is the graph of a function <b>if and only if each vertical line cuts or touches the curve at no more than one point</b>.', 'المنحنى رسم دالة <b>لو وبس لو كل خط رأسي بيقطعه أو يلمسه في نقطة واحدة على الأكتر</b>.<span class="ltr">"if and only if each vertical line cuts or touches the curve at no more than one point"</span>')}</${Def}>
          <${Talk} who="dev">${X('One line misses the circle completely. So it passes?', 'فيه خط رأسي مالمسش الدايرة خالص. يبقى نجحت؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No. <b>Each</b> line must behave. Another one cuts it at two points, and <b>one bad line is enough</b>.', 'لأ. لازم <b>كل</b> الخطوط. فيه خط تاني بيقطعها في نقطتين، و<b>خط واحد وحش كفاية</b>.')}</${Talk}>
          <${P} small=${true}>${X('<b>The book’s ruler:</b> hold it vertically and move it along the graph. If "' + tex`\sqrt x` + '" means both roots, ' + tex`f(1)=\pm1` + ', ' + tex`f(2)=\pm1.41` + ', ' + tex`f(3)=\pm1.73` + ': not valid. If it means only the positive root (or zero), it is valid.', '<b>مسطرة الكتاب:</b> امسكها رأسي وحرّكها على الرسمة. لو ' + tex`\sqrt x` + ' معناها الجذرين: ' + tex`f(1)=\pm1` + ' و ' + tex`f(2)=\pm1.41` + ' و ' + tex`f(3)=\pm1.73` + '، يبقى مش دالة. ولو الموجب (أو الصفر) بس، يبقى دالة.')}</${P}>`),

        page(html`<${Fig} name="ca-ruler" head=${t('Slide the ruler', 'حرّك المسطرة')} />`),

        page(html`
          <${H1}>${t('Meet the families', 'اتعرف على العائلات')}</${H1}>
          <${TB} cols="auto 1fr" rows=${[[t('Linear', 'خطية<br/>Linear'), tex`y=mx+b` + t('<br/>a sloping line', '<br/>خط مايل')], [t('Quadratic', 'تربيعية<br/>Quadratic'), tex`f(x)=ax^2+bx+c` + t('<br/>constants, ' + tex`a\neq0` + '. Slide: ' + tex`-x^2+4x+5`, '<br/>ثوابت، و ' + tex`a\neq0` + '. السلايد: ' + tex`-x^2+4x+5`)], [t('Polynomial', 'كثيرة حدود<br/>Polynomial'), tex`a_nx^n+a_{n-1}x^{n-1}+\cdots+a_0` + t('<br/>n a nonnegative integer, the ' + tex`a_i` + ' given numbers. Slide: ' + tex`-17x^3+x^2+5`, '<br/>الـ n صحيح مش سالب، والـ ' + tex`a_i` + ' أرقام. السلايد: ' + tex`-17x^3+x^2+5`)], [t('Rational', 'كسرية<br/>Rational'), t('the <b>quotient of two polynomials</b>. Slide:', '<b>polynomial على polynomial</b>. السلايد:') + texd`\frac{3x-x^4}{5x^2+x-1}`]]} />
          <${P} small=${true}>${X('They sit inside each other: linear and quadratic functions <b>are</b> polynomials, and a rational function is built from two.', 'كلهم قرايب: الخطية والتربيعية <b>هما أصلًا</b> polynomials، والكسرية معمولة من اتنين.')}</${P}>`, t('Families of functions', 'أنواع الدوال')),

        page(html`
          <${H2}>${t('Reading the slide’s parabola', 'رسمة التربيعية في السلايد')}</${H2}>
          <svg className="hf-calc1-svg hf-in" viewBox="0 0 320 162" role="img" aria-label="The parabola y = -x squared + 4x + 5" dir="ltr">${(() => { const Xp = x => 96 + 34 * x, Yp = y => 134 - 12 * y; return html`<path className="g" d=${`M20 ${Yp(0)}H304M96 158V8`} /><path className="c" d=${Array.from({ length: 71 }, (_, i) => { const x = -1.3 + i * .095; return (i ? 'L' : 'M') + Xp(x).toFixed(1) + ' ' + Yp(-x * x + 4 * x + 5).toFixed(1); }).join('')} />${[[-1, 0], [5, 0], [2, 9]].map(([x, y]) => html`<circle key=${x} cx=${Xp(x)} cy=${Yp(y)} r="5" fill="var(--hf-red)" />`)}<text x=${Xp(2)} y=${Yp(9) - 9} textAnchor="middle">(2, 9)</text><text x=${Xp(-1) - 8} y=${Yp(0) - 8} textAnchor="end">−1</text><text x=${Xp(5) + 8} y=${Yp(0) - 8}>5</text>`; })()}</svg>
          <${P} small=${true}>${X(tex`y=-x^2+4x+5` + ' opens <b>downwards</b> because ' + tex`a=-1` + ' is negative. Highest point (2, 9): ' + tex`-4+8+5=9` + '. It cuts the x-axis at −1 and 5.', 'الدالة ' + tex`y=-x^2+4x+5` + ' مفتوحة <b>لتحت</b> لأن ' + tex`a=-1` + ' سالبة. أعلى نقطة <bdi dir="ltr">(2, 9)</bdi>: ' + tex`-4+8+5=9` + '. وبتقطع محور x عند <bdi dir="ltr">−1</bdi> و 5.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[[tex`y=b`, t('horizontal line through (0, b): <b>a function</b> (constant)', 'خط أفقي معدّي بـ <bdi dir="ltr">(0, b)</bdi>: <b>دالة</b> ثابتة')], [tex`x=a`, t('vertical line: one x, infinitely many y. <b>Not a function</b>', 'خط رأسي: x واحدة وعدد لا نهائي من y. <b>مش دالة</b>')]]} />`),

        page(html`
          <${Box} kind="pencil">${S('Polynomial or not (our own drill)? Every <b>power</b> of x must be 0, 1, 2, ... The numbers in front can be anything, even ' + tex`\sqrt2` + '.', 'دي polynomial ولا لأ (تدريب من عندنا)؟ كل <b>أس</b> لازم 0 أو 1 أو 2 وهكذا. والرقم اللي قدام ممكن يبقى أي حاجة، حتى ' + tex`\sqrt2` + '.')}
          <${Sort} id="s-poly" bins=${[['✓', t('polynomial', 'polynomial')], ['✗', t('not a polynomial', 'مش polynomial')]]} items=${[
            [tex`\sqrt2\,x^3-x`, 0], [tex`\sqrt x+1`, 1], [tex`\frac1x`, 1], [tex`7`, 0], [tex`x^9+4x+2`, 0], [tex`\frac{x^2}{5}`, 0], [tex`x^{-2}+x`, 1]]} /></${Box}>
          <${Hand}>${X(tex`\frac1x=x^{-1}` + ': the power is −1. That is why it fails.', 'الـ ' + tex`\frac1x` + ' هي ' + tex`x^{-1}` + '، وأسها سالب.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Domain: what may go in', 'الـ domain: إيه اللي ينفع يدخل')}</${H1}>
          <${Def}>${X('<b>Domain:</b> the set of acceptable values for the variable x. The book: the set of possible inputs.<br/><b>Range:</b> the set of corresponding outputs.', 'الـ <b>domain</b>: كل قيم x المسموح تدخل الدالة.<span class="ltr">"the set of acceptable values for the variable x"</span>والـ <b>range</b>: كل القيم اللي بتطلع منها.')}</${Def}>
          <${Talk} who="dev">${X('And what is <b>not</b> acceptable?', 'وإيه بقى اللي <b>مش</b> مسموح؟')}</${Talk}>
          <${OL} items=${A ? ['<b>القسمة على صفر</b>', '<b>جذر تربيعي</b> لرقم سالب', '<b>لوغاريتم</b> رقم سالب (ولوغاريتم الصفر كمان ‡)'] : ['<b>Dividing by 0</b>', '<b>Square roots</b> of negative numbers', '<b>Logs</b> of negative numbers (and the log of 0 ‡)']} />
          <${Box} kind="relax">${S('No denominator, no root and no log? Then <b>stop</b>: it is a polynomial and the domain is ' + tex`\mathbb{R}` + '. Big powers do not matter: ' + tex`x^9+4x+2` + ' has domain ' + tex`\mathbb{R}` + '.', 'مفيش مقام ولا جذر ولا log؟ <b>اقف</b>: دي polynomial والـ domain هو ' + tex`\mathbb{R}` + '. ماتتخضش من الأس الكبير: ' + tex`x^9+4x+2` + ' الـ domain بتاعها ' + tex`\mathbb{R}` + '.')}</${Box}>
          <${P} small=${true}>${X('The range is trickier; most of the time we look at the graph. It gets its own pages later.', 'الـ range أصعب شوية، وغالبًا بنبص على الرسمة. وليه صفحات لوحده بعدين.')}</${P}>`, t('The domain', 'الـ domain')),

        page(html`
          <${H1}>${t('See it, write its condition', 'شوفها واكتب شرطها')}</${H1}>
          <${TB} head=${true} cols="1fr .8fr 1.15fr" rows=${[[t('You see', 'شايف إيه'), t('Condition', 'الشرط'), t('Example', 'مثال')], [t('Polynomial', 'polynomial'), t('none', 'مفيش'), tex`x^2+3x+4` + '<br/>' + tex`\mathbb{R}`], [tex`\frac{f}{h}`, tex`h(x)\neq0`, tex`\frac{1}{x^2-4}` + '<br/>' + tex`\mathbb{R}\setminus\{-2,2\}`], [tex`\sqrt f`, tex`f(x)\ge0`, tex`\sqrt{x+3}` + '<br/>' + tex`[-3,\infty)`], [tex`\frac{1}{\sqrt f}`, tex`f(x)>0`, tex`\frac{x^2}{\sqrt{x-5}}` + '<br/>' + tex`(5,\infty)`], [tex`\sqrt[3]f`, t('none from the root', 'مفيش بسبب الجذر'), tex`\sqrt[3]{x+3}` + '<br/>' + tex`\mathbb{R}`]]} />
          <${P} small=${true}>${X('<b>Cube root:</b> negatives are welcome, ' + tex`\sqrt[3]{-8}=-2` + '. With a polynomial inside, the domain is ' + tex`\mathbb{R}` + '.', '<b>الجذر التكعيبي</b> بيقبل السالب: ' + tex`\sqrt[3]{-8}=-2` + '. ولو اللي جواه polynomial يبقى ' + tex`\mathbb{R}` + '.')}</${P}>`),

        page(html`
          <${H2}>${t('One method for every domain', 'طريقة واحدة لأي domain')}</${H2}>
          <${OL} items=${A ? ['دوّر على <b>مقام</b> أو <b>جذر تربيعي</b> أو الاتنين.', 'اكتب <b>شرط</b> لكل واحد فيهم.', '<b>حل</b> كل شرط.', 'خد <b>التقاطع</b>: الـ x لازم تحقق كل الشروط مع بعض.', 'اكتب <b>الفترة</b>، وجرّب رقم من جواها وجرّب كل طرف.'] : ['Look for a <b>denominator</b>, a <b>square root</b>, or both.', 'Write one <b>condition</b> for each of them.', '<b>Solve</b> each condition.', 'Take the <b>intersection</b>: x must satisfy all the conditions together.', 'Write the <b>interval</b>, then test one number from inside it and each endpoint.']} />
          <${Fireside} sub=${t('Tonight: ≥ and >. (Our own dialogue.)', 'الليلة: أكبر من أو يساوي، وأكبر من. (حوار من عندنا.)')} />
          <${Chat} names=${['≥', '>']} lines=${A ? [[0, 'أنا بتاع الجذر اللي <b>فوق</b>. جذر الصفر بصفر، عادي.'], [1, 'وأنا بتاع الجذر اللي <b>تحت</b>. الصفر هناك كارثة.'], [0, 'فقوسي <b>مربع</b>.'], [1, 'وقوسي أنا <b>دائري</b>.']] : [[0, 'I work with roots <b>on top</b>. √0 is 0, no problem.'], [1, 'I work with roots <b>below</b>. A 0 there is a disaster.'], [0, 'So my bracket is <b>square</b>.'], [1, 'And mine is <b>round</b>.']]} />`),

        page(html`<${Fig} name="ca-condition" head=${t('Look, condition, solve, draw', 'بُص، اشترط، حل، ارسم')} />`),

        page(html`
          <${H2}>${t('A denominator, and a root', 'مقام، وجذر')}</${H2}>
          ${ex(t('Book: ' + tex`g(x)=\frac{6x-2}{3x-4}`, 'الكتاب: ' + tex`g(x)=\frac{6x-2}{3x-4}`), [t('Set the denominator equal to 0:', 'ساوي المقام بالصفر:'), texd`3x-4=0\Rightarrow x=\tfrac43`, texd`\left(-\infty,\tfrac43\right)\cup\left(\tfrac43,\infty\right)`, t('In set notation: ' + tex`\{x\mid x\neq\frac43\}` + '. The numerator plays <b>no part</b>.', 'أو كمجموعة: ' + tex`\{x\mid x\neq\frac43\}` + '. والبسط <b>مالوش دعوة</b>.')], true)}
          ${ex(t('Book: ' + tex`H(x)=\sqrt{x-4}`, 'الكتاب: ' + tex`H(x)=\sqrt{x-4}`), [texd`x-4\ge0\Rightarrow x\ge4`, t('Domain ' + tex`[4,\infty)` + ', or ' + tex`\{x\mid x\ge4\}` + '.', 'الـ domain هو ' + tex`[4,\infty)` + ' أو ' + tex`\{x\mid x\ge4\}` + '.')])}
          <${P} small=${true}>${X('‡ On the slide of ' + tex`\frac{2x}{x^2-4}` + ' one line prints "x 2": the signs ' + tex`\neq\pm` + ' were lost. Its last line has ' + tex`\pm2` + '.', '‡ في سلايد ' + tex`\frac{2x}{x^2-4}` + ' فيه سطر وقعت منه علامة ' + tex`\neq\pm` + '. وآخر سطر فيها مكتوب صح: ' + tex`\pm2` + '.')}</${P}>`),

        page(html`
          <${H2}>${t('Four from the section', 'أربعة من السكشن')}</${H2}>
          <${TB} head=${true} cols="1fr 1fr 1.1fr" rows=${[[t('Function', 'الدالة'), t('Condition', 'الشرط'), 'Domain'], [tex`\sqrt[3]{x+3}`, t('none', 'مفيش'), tex`\mathbb{R}`], [tex`\sqrt{x+3}`, tex`x\ge-3`, tex`[-3,\infty)`], [tex`\frac{x+1}{\sqrt x}`, tex`x>0`, tex`(0,\infty)`], [tex`\frac{2x}{x^2-9}`, tex`x\neq\pm3`, tex`\mathbb{R}\setminus\{-3,3\}`]]} />
          ${ex(t('A quadratic below: factor it first', 'مقام تربيعي: حلله الأول'), [texd`\frac{x^2+2x+1}{x^2-8x+12}`, texd`x^2-8x+12=(x-2)(x-6)`, t('Domain ' + tex`\mathbb{R}\setminus\{2,6\}` + '.', 'الـ domain هو ' + tex`\mathbb{R}\setminus\{2,6\}` + '.')], true)}
          <${Box} kind="watch">${S('A minus in front of x: from ' + tex`-2x\ge-10` + ' you get ' + tex`x\le5` + '. Dividing by a negative number <b>turns the sign around</b>.', 'لو قدام x سالب: من ' + tex`-2x\ge-10` + ' بيطلع ' + tex`x\le5` + '. القسمة على سالب <b>بتقلب العلامة</b>.')}</${Box}>`),

        page(html`${exam(rq('r-poly', 4, /x7\+2x\+5/, /x8\+3x/, /F\(x\)=x3/, /x5\+3x/, /x2\+3x\+1/))}`),
        page(html`${exam(rq('r-root', [4, 4, 2], /f\(x\)=x−5is/, /x−6is/, /f\(x\)=x\+2is/))}
          <${Gap} h=${8} /><${Hand}>${t('Root on top: is its zero in or out?', 'جذر فوق: الصفر بتاعه داخل ولا بره؟')}</${Hand}>`),
        page(html`${exam(rq('r-frac', [4, 2, 2, 2], /f\(x\)=1x−4is/, /2xx2−4is$/, /xx−2is/, /2xx2−4isℝ/))}`),
        page(html`${exam(rq('r-frac2', [4, 2, 4], /1\+1xis$/, /1\+1xisℝ/, /x23−xis/))}`),

        page(html`
          <${H1}>${t('Inequalities: mind the sign', 'المتباينات: خلي بالك من العلامة')}</${H1}>
          <${P} small=${true}>${X('A condition such as ' + tex`x^2+2x-3>0` + ' is an <b>inequality</b>. This is the key to the harder domain questions. Start easy.', 'شرط زي ' + tex`x^2+2x-3>0` + ' اسمه <b>inequality</b> (متباينة)، وده مفتاح أسئلة الـ domain الصعبة. نبدأ بالسهل.')}</${P}>
          ${ex(t('Book, Example 1: ' + tex`2x+5<13`, 'مثال 1 في الكتاب: ' + tex`2x+5<13`), [t('Subtract 5, then divide by 2:', 'اطرح 5 وبعدها اقسم على 2:'), texd`2x<8\Rightarrow x<4`, t('Solution ' + tex`(-\infty,4)` + '.', 'الحل ' + tex`(-\infty,4)` + '.')])}
          ${ex(t('Book, Example 2: ' + tex`6<1-3x\le10`, 'مثال 2 في الكتاب: ' + tex`6<1-3x\le10`), [t('Subtract 1 from all <b>three</b> parts:', 'اطرح 1 من <b>التلات</b> أجزاء:'), texd`5<-3x\le9`, t('Divide by −3 and reverse <b>both</b> signs:', 'اقسم على <bdi dir="ltr">−3</bdi> واقلب <b>العلامتين</b>:'), texd`-\tfrac53>x\ge-3`, t('The usual way: ' + tex`-3\le x<-\frac53` + ', so', 'بالترتيب العادي: ' + tex`-3\le x<-\frac53` + '، يبقى:'), texd`\left[-3,-\tfrac53\right)`], true)}`, t('Inequalities', 'المتباينات')),

        page(html`
          <${H1}>${t('The sign table', 'جدول الإشارات')}</${H1}>
          <${P} small=${true}>${X('For degree 2 or more, or a fraction:', 'للدرجة التانية وأعلى، أو لو فيه كسر:')}</${P}>
          <${OL} items=${A ? ['خلي طرف <b>صفر</b>.', '<b>حلل</b> البسط والمقام.', 'هات <b>صفر كل قوس</b>، وحطهم على خط <b>بالترتيب</b>.', '<b>جرّب رقم</b> من كل جزء: موجب ولا سالب؟', 'خد الأجزاء <b>الموجبة</b> مع ' + tex`>0` + ' أو ' + tex`\ge0` + '، و<b>السالبة</b> مع ' + tex`<0` + ' أو ' + tex`\le0` + '.', 'الأطراف: صفر البسط بيدخل بس مع ' + tex`\ge` + ' أو ' + tex`\le` + '. وصفر المقام <b>عمره ما يدخل</b>.'] : ['Put <b>0</b> on one side.', '<b>Factor</b> the top and the bottom.', 'Find where <b>each factor is 0</b> and mark these numbers on a line, <b>in order</b>.', '<b>Test one number</b> in each piece: + or −?', 'Take the <b>+</b> pieces for ' + tex`>0` + ' or ' + tex`\ge0` + ', the <b>−</b> pieces for ' + tex`<0` + ' or ' + tex`\le0` + '.', 'Endpoints: a zero of the top is in only with ' + tex`\ge` + ' or ' + tex`\le` + '. A zero of the bottom is <b>never in</b>.']} />
          <${Hand} arrow="right">${t('Watch it fill itself on the next page.', 'الصفحة الجاية بيتملي قدامك.')}</${Hand}>`),

        page(html`<${Fig} name="ca-signs" head=${t('Zeros, signs, product, answer', 'أصفار، إشارات، ضرب، إجابة')} />`),

        page(html`
          <${H2}>${t('On paper it looks like this', 'على الورق شكلها كده')}</${H2}>
          ${ex(t('Book, Example 3: ' + tex`\frac{x-1}{x+2}\ge0`, 'مثال 3 في الكتاب: ' + tex`\frac{x-1}{x+2}\ge0`), [t('Top 0 at 1, bottom 0 at −2. Test −3, 0 and 2:', 'البسط صفر عند 1، والمقام عند <bdi dir="ltr">−2</bdi>. جرّب <bdi dir="ltr">−3</bdi> و 0 و 2:'), texd`\tfrac{-4}{-1}=4,\quad\tfrac{-1}{2},\quad\tfrac14`, t('+, −, + so', 'موجب ثم سالب ثم موجب، يبقى:'), texd`(-\infty,-2)\cup[1,\infty)`], true)}
          ${ex(t('Book, Example 4: ' + tex`x^2+x-6>0`, 'مثال 4 في الكتاب: ' + tex`x^2+x-6>0`), [texd`(x+3)(x-2)>0`, texd`(-\infty,-3)\cup(2,\infty)`])}
          <${Def}>${X('<b>Shortcut</b> for ' + tex`a>0` + ' and roots ' + tex`p<q` + ': positive <b>outside</b> the roots, negative <b>between</b> them. ' + tex`>0` + ' gives ' + tex`x<p` + ' or ' + tex`x>q` + '; ' + tex`<0` + ' gives ' + tex`p<x<q` + '.', '<b>اختصار</b> لو ' + tex`a>0` + ' والجذرين ' + tex`p<q` + ': موجبة <b>بره</b> الجذرين وسالبة <b>بينهم</b>. مع ' + tex`>0` + ' خد ' + tex`x<p` + ' أو ' + tex`x>q` + '، ومع ' + tex`<0` + ' خد ' + tex`p<x<q` + '.')}</${Def}>`),

        page(html`
          <${Box} kind="watch">${S('Never write ' + tex`x^2>9` + ' as ' + tex`x>\pm3` + '. The right step is ' + tex`x<-3` + ' <b>or</b> ' + tex`x>3` + '. And ' + tex`x^2\le9` + ' gives ' + tex`-3\le x\le3` + '.', 'أوعى تكتب ' + tex`x^2>9` + ' على إنها ' + tex`x>\pm3` + '. الصح ' + tex`x<-3` + ' <b>أو</b> ' + tex`x>3` + '. و ' + tex`x^2\le9` + ' يعني ' + tex`-3\le x\le3` + '.')}</${Box}>
          <${Box} kind="pencil">${S('Match (our own drill): outside or between, open or closed?', 'وصّل (تدريب من عندنا): بره ولا بينهم؟ مفتوح ولا مقفول؟')}
          <${Gap} h=${6} /><${Match} id="m-ineq" left=${[tex`x^2>16`, tex`x^2\le16`, tex`x^2<16`, tex`\frac{x-4}{x+4}\ge0`, tex`\frac{x-4}{x+4}\le0`]} right=${[tex`[-4,4]`, tex`(-4,4]`, tex`(-\infty,-4)\cup(4,\infty)`, tex`(-4,4)`, tex`(-\infty,-4)\cup[4,\infty)`]} answer=${[2, 0, 3, 4, 1]} /></${Box}>`),

        page(html`
          <${H2}>${t('Now put it under a root', 'دلوقتي حطها تحت جذر')}</${H2}>
          ${ex(t('Section: ' + tex`y=\sqrt{6+x-x^2}`, 'السكشن: ' + tex`y=\sqrt{6+x-x^2}`), [texd`6+x-x^2\ge0`, t('Multiply by −1 and turn the sign:', 'اضرب في <bdi dir="ltr">−1</bdi> واقلب العلامة:'), texd`x^2-x-6\le0`, texd`(x+2)(x-3)\le0`, t('We need the minus piece, between: ' + tex`[-2,3]` + '.', 'عايزين الجزء السالب، اللي بينهم: ' + tex`[-2,3]` + '.')], true)}
          ${ex(tex`\sqrt{x^2+3x+2}`, [texd`(x+2)(x+1)\ge0`, t('The plus pieces, outside:', 'الأجزاء الموجبة، بره:'), texd`(-\infty,-2]\cup[-1,\infty)`, t('Also written ' + tex`\mathbb{R}\setminus(-2,-1)` + '.', 'وممكن تتكتب ' + tex`\mathbb{R}\setminus(-2,-1)` + '.')])}`, t('Harder domains', 'domains أصعب')),

        page(html`
          <${H2}>${t('Read the word "not"', 'اقرا كلمة not')}</${H2}>
          ${ex(tex`\frac{1}{\sqrt{x^2-25}}`, [t('Root below, so ' + tex`x^2-25>0` + '.', 'جذر في المقام، يبقى ' + tex`x^2-25>0` + '.'), t('<b>Defined:</b>', '<b>معرّفة (defined):</b>'), texd`(-\infty,-5)\cup(5,\infty)`, t('<b>Not defined:</b> everything else, with closed ends.', '<b>مش معرّفة (not defined):</b> كل الباقي، بأقواس مقفولة.'), texd`[-5,5]`], true)}
          ${exam(rq('r-not', 2, /notdefined/))}`),

        page(html`${exam(rq('r-under', 2, /1x2−4is$/, /xx2−9is/))}
          <${Gap} h=${8} /><${Hand}>${t(']−∞, −3[ is only the exam’s way to write (−∞, −3).', 'القوس المقلوب هو نفسه القوس الدائري.')}</${Hand}>`),

        page(html`
          <${H2}>${t('A cubic under the root', 'تكعيبية تحت الجذر')}</${H2}>
          ${ex(t('Class notes: ' + tex`\sqrt{2x^3+x^2-2x-1}`, 'مذكرات الطلبة: ' + tex`\sqrt{2x^3+x^2-2x-1}`), [texd`(x+1)(2x+1)(x-1)\ge0`, t('Three zeros, four pieces: −, +, −, +', 'تلات أصفار وأربع أجزاء: سالب، موجب، سالب، موجب'), texd`\left[-1,-\tfrac12\right]\cup[1,\infty)`], true)}
          ${ex(tex`\sqrt{x^3-6x^2+11x-6}`, [t('Try small numbers: 1, 2 and 3 make it zero.', 'جرّب أرقام صغيرة: 1 و 2 و 3 بيخلوها صفر.'), texd`(x-1)(x-2)(x-3)\ge0`, texd`[1,2]\cup[3,\infty)`])}
          <svg className="hf-calc1-svg hf-in" viewBox="0 0 320 92" role="img" aria-label="Signs of (x-1)(x-2)(x-3): minus, plus, minus, plus" dir="ltr">${(() => { const Xp = x => 30 + 66 * x, f = x => (x - 1) * (x - 2) * (x - 3); return html`<path className="g" d="M10 46H312" /><path className="c" d=${Array.from({ length: 81 }, (_, i) => { const x = .55 + i * .036; return (i ? 'L' : 'M') + Xp(x).toFixed(1) + ' ' + Math.max(4, Math.min(88, 46 - 40 * f(x))).toFixed(1); }).join('')} />${[1, 2, 3].map(x => html`<g key=${x}><circle cx=${Xp(x)} cy="46" r="5" fill="var(--hf-red)" /><text x=${Xp(x) + 8} y="64">${x}</text></g>`)}<text x="38" y="66">−</text><text x=${Xp(1.5)} y="22" textAnchor="middle">+</text><text x=${Xp(2.5)} y="82" textAnchor="middle">−</text><text x="268" y="30">+</text>`; })()}</svg>`),

        page(html`
          <${H2}>${t('One root, or two roots?', 'جذر واحد ولا جذرين؟')}</${H2}>
          ${ex(t('Section, one root: ' + tex`\sqrt{\frac{1-x}{1+x}}`, 'السكشن، جذر واحد: ' + tex`\sqrt{\frac{1-x}{1+x}}`), [t(tex`\frac{1-x}{1+x}\ge0` + '. Test −2, 0, 2: ' + tex`\frac{3}{-1}` + ', ' + tex`1` + ', ' + tex`\frac{-1}{3}` + ', so −, +, −.', 'الشرط ' + tex`\frac{1-x}{1+x}\ge0` + '. جرّب <bdi dir="ltr">−2</bdi> و 0 و 2: سالب، موجب، سالب.'), t('Domain ' + tex`(-1,1]` + ': 1 is a top zero (in), −1 a bottom zero (out).', 'الـ domain هو ' + tex`(-1,1]` + ': الـ 1 صفر بسط (داخل)، والـ <bdi dir="ltr">−1</bdi> صفر مقام (بره).')], true)}
          ${ex(t('Section, two roots: ' + tex`\frac{\sqrt{1-x}}{\sqrt{1+x}}`, 'السكشن، جذرين: ' + tex`\frac{\sqrt{1-x}}{\sqrt{1+x}}`), [t(tex`x\le1` + ' and ' + tex`x>-1` + ' give ' + tex`(-1,1]` + '. The same, here.', 'الشرطين ' + tex`x\le1` + ' و ' + tex`x>-1` + ' بيدوا ' + tex`(-1,1]` + '. نفس الإجابة هنا.')])}
          <${Box} kind="watch">${S('Not always the same! ' + tex`\sqrt{\frac{x+3}{x-2}}` + ' has ' + tex`(-\infty,-3]\cup(2,\infty)` + ', because minus over minus is plus. ' + tex`\frac{\sqrt{x+3}}{\sqrt{x-2}}` + ' has only ' + tex`(2,\infty)` + '.', 'مش دايمًا نفس الإجابة! ' + tex`\sqrt{\frac{x+3}{x-2}}` + ' ليها ' + tex`(-\infty,-3]\cup(2,\infty)` + ' لأن سالب على سالب موجب. لكن ' + tex`\frac{\sqrt{x+3}}{\sqrt{x-2}}` + ' ليها ' + tex`(2,\infty)` + ' بس.')}</${Box}>`),

        page(html`
          <${H1}>${t('Two functions, one x', 'دالتين و x واحدة')}</${H1}>
          <${Def}>${X('<b>Rule</b> (section): for ' + tex`y=f\pm h` + ' or ' + tex`y=f\cdot h` + texd`D_y=D_f\cap D_h` + 'For ' + tex`y=\frac fh` + texd`D_y=(D_f\cap D_h)-\{x:h(x)=0\}`, '<b>القاعدة</b> (السكشن): في ' + tex`y=f\pm h` + ' أو ' + tex`y=f\cdot h` + texd`D_y=D_f\cap D_h` + 'وفي القسمة ' + tex`y=\frac fh` + ' شيل كمان أصفار المقام:' + texd`D_y=(D_f\cap D_h)-\{x:h(x)=0\}`)}</${Def}>
          <${OL} items=${A ? ['هات ' + tex`D_1` + ' و ' + tex`D_2` + ' <b>كل واحد لوحده</b>.', 'ارسمهم على <b>خطين تحت بعض</b>.', 'خد الجزء المتغطي في <b>الاتنين</b>.'] : ['Find ' + tex`D_1` + ' and ' + tex`D_2` + ' <b>separately</b>.', 'Draw them on <b>two number lines</b>, one under the other.', 'Keep the part covered by <b>both</b>.']} />
          <${Talk} who="scales">${X('Two guards at one door. You get in only if <b>both</b> say yes. (Our analogy.)', 'بابين ورا بعض، على كل باب حارس. ماتدخلش غير لو <b>الاتنين</b> وافقوا. (تشبيه من عندنا.)')}</${Talk}>`, t('Combining domains', 'domain لأكتر من جزء')),

        page(html`<${Fig} name="ca-overlap" head=${t('Example 1.23, all four', 'مثال 1.23 بأجزاءه الأربعة')} />`),

        page(html`
          <${H2}>${t('Example 1.23, written out: (1), (2)', 'مثال 1.23 بالخطوات: 1 و 2')}</${H2}>
          ${ex(t('(1) ', 'الجزء 1: ') + tex`\sqrt{4-x}+\frac{2}{x+1}`, [texd`D_1:\;4-x\ge0,\quad x\le4`, texd`D_2:\;x+1\neq0,\quad x\neq-1`, texd`D_1\cap D_2=(-\infty,4]\setminus\{-1\}`], true)}
          ${ex(t('(2) ', 'الجزء 2: ') + tex`\frac{2-x}{3+x}-\frac{x+5}{\sqrt{x^2+2x-3}}`, [texd`D_1:\;x\neq-3`, texd`D_2:\;(x-1)(x+3)>0`, texd`D_2=(-\infty,-3)\cup(1,\infty)`, t('−3 is already outside ' + tex`D_2` + ', so the domain is ' + tex`D_2` + ' itself.', 'الـ <bdi dir="ltr">−3</bdi> أصلًا بره ' + tex`D_2` + '، فالإجابة هي ' + tex`D_2` + ' نفسها.')], true)}`),

        page(html`
          <${H2}>${t('Example 1.23: (3), (4)', 'مثال 1.23: الجزء 3 و 4')}</${H2}>
          ${ex(t('(3) ', 'الجزء 3: ') + tex`\sqrt{3-2x-x^2}+\sqrt{x^2+3x+2}`, [texd`(3+x)(1-x)\ge0\Rightarrow D_1=[-3,1]`, texd`(x+2)(x+1)\ge0`, texd`D_2=(-\infty,-2]\cup[-1,\infty)`, t('Both:', 'المشترك:'), texd`[-3,-2]\cup[-1,1]`], true)}
          ${ex(t('(4) ', 'الجزء 4: ') + tex`\sqrt{9+x^2}-\sqrt{9-x^2}`, [t(tex`9+x^2>0` + ' for every x, so ' + tex`D_1=\mathbb{R}` + '.', 'المقدار ' + tex`9+x^2` + ' موجب دايمًا، يبقى ' + tex`D_1=\mathbb{R}` + '.'), texd`9-x^2\ge0`, texd`x^2\le9,\quad|x|\le3`, t('Domain ' + tex`[-3,3]` + '.', 'الـ domain هو ' + tex`[-3,3]` + '.')], true)}`),

        page(html`
          <${H2}>${t('A root over a polynomial', 'جذر على polynomial')}</${H2}>
          ${ex(t('Section: ' + tex`y=\frac{\sqrt{2x-3}}{x^2-5x+4}`, 'السكشن: ' + tex`y=\frac{\sqrt{2x-3}}{x^2-5x+4}`), [texd`2x-3\ge0\Rightarrow x\ge\tfrac32`, texd`(x-1)(x-4)\neq0\Rightarrow x\neq1,4`, texd`\left[\tfrac32,\infty\right)\setminus\{4\}`, t('1 needs no mention: it is smaller than ' + tex`\frac32` + ', already out.', 'الـ 1 مش محتاجين نشيلها: أصغر من ' + tex`\frac32` + '، يعني أصلًا بره.')], true)}
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('The same type', 'نفس النوع'), 'Domain'], [tex`\frac{\sqrt{x-1}}{x-5}`, tex`[1,\infty)\setminus\{5\}`], [tex`\frac{\sqrt{x+3}}{x+4}`, tex`[-3,\infty)`]]} />
          <${Hand}>${t('In the last one −4 is already outside, so nothing to remove.', 'في الأخيرة الصفر بتاع المقام أصلًا بره الفترة.')}</${Hand}>`),

        page(html`${exam(rq('r-both', 2, [/4−x\+2x\+1is/, /2023/], [/4−x\+2x\+1is/, /2022/], /x4\+2x/))}`),
        page(html`${exam(rq('r-both2', 2, /3−2x−x2/, /domainofy=2x−3/, /domainofs\(x\)/), t('From the lecture and the book', 'من المحاضرة والكتاب'))}`),

        page(html`
          <${H1}>${t('Two questions in one', 'سؤالين في سؤال')}</${H1}>
          <${P} small=${true}>${X('<b>Domain:</b> where f <b>exists</b>. <b>Solution set SS:</b> where ' + tex`f\ge0` + ' or ' + tex`f\le0` + '. Do not mix them.', 'الـ <b>domain</b>: الدالة <b>موجودة</b> فين. والـ <b>solution set</b> أو SS: فين ' + tex`f\ge0` + ' أو ' + tex`f\le0` + '. ماتخلطش بينهم.')}</${P}>
          ${ex(t('Example 1.24 (1): ' + tex`f(x)=\frac{x^2-2x-8}{x-6}\ge0`, 'مثال 1.24 الجزء 1: ' + tex`f(x)=\frac{x^2-2x-8}{x-6}\ge0`), [texd`f(x)=\frac{(x-4)(x+2)}{x-6}`, t('Domain ' + tex`\mathbb{R}\setminus\{6\}` + '.', 'الـ domain هو ' + tex`\mathbb{R}\setminus\{6\}` + '.')], true)}
          <${TB} head=${true} d=${true} cols="1.9fr 1fr 1.1fr 1fr 1fr" rows=${[['', tex`x<-2`, t('−2 to 4', '<bdi dir="ltr">−2 : 4</bdi>'), t('4 to 6', '<bdi dir="ltr">4 : 6</bdi>'), tex`x>6`], [tex`(x-4)(x+2)`, '+', '−', '+', '+'], [tex`x-6`, '−', '−', '−', '+'], [tex`f(x)`, '−', '<b>+</b>', '−', '<b>+</b>']]} />
          <${Def}>${X('We need +:' + texd`SS=[-2,4]\cup(6,\infty)`, 'عايزين الموجب:' + texd`SS=[-2,4]\cup(6,\infty)`)}</${Def}>
          <${P} small=${true}>${X('<b>Quick check</b> with x = 0: ' + tex`\frac{-8}{-6}` + ' is plus, and 0 is inside ' + tex`[-2,4]` + '.', '<b>اتأكد بسرعة</b> بالصفر: ' + tex`\frac{-8}{-6}` + ' موجب، والصفر جوه ' + tex`[-2,4]` + '.')}</${P}>`, t('Example 1.24', 'مثال 1.24')),

        page(html`
          <${H2}>${t('Example 1.24: (2), (3)', 'مثال 1.24: الجزء 2 و 3')}</${H2}>
          ${ex(t('(2) ', 'الجزء 2: ') + tex`f(x)=\frac{x-8}{x^2+3x+2}\le0`, [texd`f(x)=\frac{x-8}{(x+2)(x+1)}`, t('Domain ' + tex`\mathbb{R}\setminus\{-2,-1\}` + '. Signs −, +, −, + around −2, −1, 8. We need minus:', 'الـ domain هو ' + tex`\mathbb{R}\setminus\{-2,-1\}` + '. الإشارات سالب، موجب، سالب، موجب. عايزين السالب:'), texd`SS=(-\infty,-2)\cup(-1,8]`, t('Check x = 0: ' + tex`\frac{-8}{2}` + ' is minus, and 0 is inside.', 'اتأكد بالصفر: ' + tex`\frac{-8}{2}` + ' سالب، والصفر جوه.')], true)}
          ${ex(t('(3) ', 'الجزء 3: ') + tex`f(x)=(x+2)(x^2-4x+3)\ge0`, [texd`f(x)=(x+2)(x-3)(x-1)`, t('A polynomial: domain ' + tex`\mathbb{R}` + '. Signs −, +, −, + around −2, 1, 3:', 'دي polynomial: الـ domain ' + tex`\mathbb{R}` + '. الإشارات سالب، موجب، سالب، موجب:'), texd`SS=[-2,1]\cup[3,\infty)`], true)}
          <${P} small=${true}>${X('‡ The slide prints ' + tex`(\infty,-2)` + ' in (2): the minus is missing.', '‡ السلايد في الجزء 2 كاتبة ' + tex`(\infty,-2)` + ' وناسية السالب.')}</${P}>`),

        page(html`${exam(rq('r-ss', 2, /Thesolutionset/, /domainofy=6\+x/, /Findthedomain/), t('Lecture, section and midterm', 'المحاضرة والسكشن والميدتيرم'))}`),

        page(html`
          <${H1}>${t('Range: what can come out', 'الـ range: إيه اللي ممكن يطلع')}</${H1}>
          ${ex(tex`f(x)=\sqrt x`, [t('Domain ' + tex`x\ge0` + ', range ' + tex`f(x)\ge0` + ': the root sign never gives a negative number.', 'الـ domain ' + tex`x\ge0` + ' والـ range ' + tex`f(x)\ge0` + ': علامة الجذر عمرها ما تطلع سالب.')])}
          ${ex(tex`f(x)=2x^2-3x+5`, [t('f(−1), f(0), f(1), f(2), f(3) = 10, 5, 4, 7, 14', 'القيم من <bdi dir="ltr">−1</bdi> لـ 3 هي <bdi dir="ltr">10, 5, 4, 7, 14</bdi>'), t('A ruler always meets it once: domain ' + tex`\mathbb{R}` + '. Lowest output 3.875 at x = 0.75, so the range is ' + tex`f(x)\ge3.875` + '.', 'المسطرة بتقابلها مرة واحدة: الـ domain ' + tex`\mathbb{R}` + '. وأقل ناتج 3.875 عند 0.75، يبقى الـ range ' + tex`f(x)\ge3.875` + '.')], true)}
          <${Def}>${X('<b>No graph? ‡</b> The lowest or highest point of ' + tex`ax^2+bx+c` + ' is at' + texd`x=-\frac{b}{2a}` + 'Here ' + tex`x=\frac34` + ':' + texd`f\left(\tfrac34\right)=\tfrac98-\tfrac94+5=3.875`, '<b>مفيش رسمة؟ ‡</b> أوطى أو أعلى نقطة في ' + tex`ax^2+bx+c` + ' عند:' + texd`x=-\frac{b}{2a}` + 'هنا ' + tex`x=\frac34` + ':' + texd`f\left(\tfrac34\right)=\tfrac98-\tfrac94+5=3.875`)}</${Def}>`, t('The range', 'الـ range')),

        page(html`<${Fig} name="ca-range" head=${t('Two shadows of one graph', 'خيالين لرسمة واحدة')} />`),

        page(html`
          <${H2}>${t('Lines you never reach', 'خطوط عمرك ما توصلها')}</${H2}>
          ${ex(tex`f(x)=\frac1x`, [t('f(1) = 1, f(2) = ½, f(−1) = −1, f(−2) = −½', 'القيم عند 1 و 2 هي <bdi dir="ltr">1, ½</bdi>، وعند السالب زيهم بالسالب.'), t('Domain ' + tex`x\neq0` + '. No x gives 0, so the range is ' + tex`f(x)\neq0` + '.', 'الـ domain ' + tex`x\neq0` + '. ومفيش x بتطلع صفر، يبقى الـ range ' + tex`f(x)\neq0` + '.'), t('Near 0 from the right it goes to ' + tex`\infty` + ' (' + tex`f(\frac{1}{1000})=1000` + '), from the left to ' + tex`-\infty` + '.', 'قرب الصفر من اليمين بتروح لـ ' + tex`\infty` + '، زي ' + tex`f(\frac{1}{1000})=1000` + '، ومن الشمال لـ ' + tex`-\infty` + '.')], true)}
          ${ex(tex`f(x)=\frac{1}{(x-2)^2}`, [t('At 0, 1, 3, 4 it gives ¼, 1, 1, ¼; at 2 we divide by zero.', 'عند 0 و 1 و 3 و 4 بتدي <bdi dir="ltr">¼, 1, 1, ¼</bdi>، وعند 2 بنقسم على صفر.'), t('Domain ' + tex`x\neq2` + ', range ' + tex`f(x)>0` + '. Both sides of 2 go to ' + tex`\infty` + '.', 'الـ domain ' + tex`x\neq2` + ' والـ range ' + tex`f(x)>0` + '. والناحيتين رايحين لـ ' + tex`\infty` + '.')], true)}
          <${Def}>${X('<b>Asymptote:</b> a line which is approached by the graph but never reached. Here: ' + tex`x=2` + '.', 'الـ <b>asymptote</b>: خط الرسمة بتقرب منه وعمرها ما توصله. هنا الخط ' + tex`x=2` + '.')}</${Def}>`),

        page(html`
          <${H2}>${t('Two ranges from the book', 'اتنين range من الكتاب')}</${H2}>
          ${ex(tex`g(x)=\frac{6x-2}{3x-4}`, [t('There is a <b>horizontal asymptote</b>. Divide the coefficients of the leading terms:', 'فيه <b>خط تقارب أفقي</b>. اقسم معامل x فوق على معاملها تحت:'), texd`\tfrac63=2`, t('Range ' + tex`(-\infty,2)\cup(2,\infty)` + ', that is ' + tex`y\neq2` + '.', 'الـ range هو ' + tex`(-\infty,2)\cup(2,\infty)` + '، يعني ' + tex`y\neq2` + '.')], true)}
          ${ex(tex`H(x)=\sqrt{x-4}`, [t('Range ' + tex`[0,\infty)` + '. ‡ The book prints ' + tex`(-\infty,\infty)` + ', which is wrong: its own graph starts at (4, 0) and stays above the axis.', 'الـ range هو ' + tex`[0,\infty)` + '. ‡ الكتاب كاتب ' + tex`(-\infty,\infty)` + ' وده غلط: رسمته هو بتبدأ من <bdi dir="ltr">(4, 0)</bdi> وفوق المحور.')])}
          <${Interview} title=${t('Domain meets Range', 'لقاء مع الـ range')} sub=${t('Our own interview', 'حوار من عندنا')} lines=${A ? [['المذيع', 'ليه بيقولوا عليك صعب؟'], ['الـ range', 'لأن الـ domain بيبص على <b>المعادلة</b>، أما أنا فلازم تشوف <b>كل اللي بيطلع</b>.'], ['المذيع', 'يعني نرسم؟'], ['الـ range', 'ارسم، وبُص على <b>محور y</b>.']] : [['Host', 'Why do they call you tricky?'], ['Range', 'Domain only reads the <b>formula</b>. For me you must see <b>everything that comes out</b>.'], ['Host', 'So we draw?'], ['Range', 'Draw, then look at the <b>y-axis</b>.']]} />`),

        page(html`${exam(mq('q-g', /whichstatement/), fromBook)}`),

        page(html`
          <${H2}>${t('The book’s five problems, solved ‡', 'تمارين الكتاب الخمسة بالحل ‡')}</${H2}>
          <${TB} head=${true} cols="1.15fr 1.3fr .8fr" rows=${[[t('Problem', 'التمرين'), 'Domain', 'Range'], [tex`\frac{2x}{2x-2}`, tex`\mathbb{R}\setminus\{1\}`, tex`y\neq1`], [tex`\sqrt{x^2-4}`, tex`(-\infty,-2]` + '<br/>' + tex`\cup\,[2,\infty)`, tex`[0,\infty)`], [tex`\sqrt{x^2+4}`, tex`\mathbb{R}` + t(', always positive inside', '، اللي جواه موجب دايمًا'), tex`[2,\infty)`], [tex`\frac{x^2-1}{x-1}`, tex`\mathbb{R}\setminus\{1\}`, tex`y\neq2`], [tex`\frac{\sqrt{x-4}}{x^2-25}`, tex`[4,5)\cup(5,\infty)`, tex`\mathbb{R}`]]} />
          <${P} small=${true}>${X('Problems 24 to 28. The book says the answers are at the bottom, but they are not printed there.', 'التمارين من 24 لـ 28. الكتاب بيقول إن الإجابات تحت، بس هي مش مطبوعة.')}</${P}>
          <${Hand} arrow="right">${t('The last two hide a surprise each.', 'آخر اتنين في كل واحد مفاجأة.')}</${Hand}>`),

        page(html`
          ${ex(t('27) Why ' + tex`y\neq2` + '?', 'تمرين 27: ليه ' + tex`y\neq2` + '؟'), [texd`\frac{x^2-1}{x-1}=x+1\quad(x\neq1)`, t('A line with one point missing at x = 1, where y would be 2.', 'خط ناقص منه نقطة عند 1، والـ y هناك كانت هتبقى 2.')], true)}
          <${Box} kind="watch">${S('Do <b>not</b> cancel before you find the domain: 1 stays out.', '<b>أوعى</b> تختصر قبل ما تجيب الـ domain: الـ 1 بتفضل بره.')}</${Box}>
          ${ex(t('28) In steps', 'تمرين 28: بالخطوات'), [t(tex`\sqrt{x-4}` + ' needs ' + tex`x\ge4` + '.', 'الجذر عايز ' + tex`x\ge4` + '.'), t(tex`x^2-25\neq0` + ' needs ' + tex`x\neq\pm5` + '; −5 is already out.', 'والمقام عايز ' + tex`x\neq\pm5` + '، والـ <bdi dir="ltr">−5</bdi> أصلًا بره.'), t('On ' + tex`[4,5)` + ' the outputs go from 0 down to ' + tex`-\infty` + '. On ' + tex`(5,\infty)` + ' they are all the positive numbers. Together: ' + tex`\mathbb{R}` + '.', 'في ' + tex`[4,5)` + ' الناتج من صفر ونازل لـ ' + tex`-\infty` + '. وفي ' + tex`(5,\infty)` + ' كل الأرقام الموجبة. مع بعض: ' + tex`\mathbb{R}` + '.')], true)}`),

        page(html`
          <${H1}>${t('Add and subtract machines', 'اجمع واطرح دوال')}</${H1}>
          <${P} small=${true}>${X('The slides use the same pair all the way: ' + tex`f(x)=\frac{2}{x-3}` + ' and ' + tex`g(x)=\frac{1}{x+2}` + '. Answer: <b>one</b> rational function.', 'السلايدز شغالة على نفس الدالتين: ' + tex`f(x)=\frac{2}{x-3}` + ' و ' + tex`g(x)=\frac{1}{x+2}` + '. والمطلوب كسر <b>واحد</b>.')}</${P}>
          ${ex(t('f + g: common denominator', 'الجمع: وحّد المقامات'), [texd`\frac{2(x+2)+1(x-3)}{(x+2)(x-3)}`, texd`=\frac{2x+4+x-3}{(x+2)(x-3)}`, texd`=\frac{3x+1}{x^2-x-6}`], true)}
          ${ex(t('f − g: keep the bracket', 'الطرح: سيب القوس'), [texd`\frac{2x+4-(x-3)}{(x+2)(x-3)}`, texd`=\frac{2x+4-x+3}{(x+2)(x-3)}`, texd`=\frac{x+7}{x^2-x-6}`], true)}
          <${Hand} red=${true}>${X('Without the bracket you get x + 1: wrong!', 'لو نسيت القوس هتطلع <bdi dir="ltr">x + 1</bdi> وده غلط!')}</${Hand}>`, t('Arithmetic of functions', 'العمليات على الدوال')),

        page(html`
          <${H2}>${t('Multiply and divide', 'الضرب والقسمة')}</${H2}>
          ${ex(t('f · g: top × top, bottom × bottom', 'الضرب: بسط في بسط ومقام في مقام'), [texd`\frac{2\cdot1}{(x-3)(x+2)}=\frac{2}{x^2-x-6}`])}
          ${ex(t('f ÷ g: multiply by the reciprocal', 'القسمة: اضرب في مقلوب التانية'), [texd`\frac{2}{x-3}\cdot\frac{x+2}{1}=\frac{2x+4}{x-3}`, t('Domain ' + tex`\mathbb{R}\setminus\{3,-2\}` + ': −2 stays out, because g itself does not exist there.', 'الـ domain هو ' + tex`\mathbb{R}\setminus\{3,-2\}` + ': الـ <bdi dir="ltr">−2</bdi> بتفضل بره لأن g نفسها مش موجودة عندها.')], true)}
          <${Box} kind="watch">${S('<b>The order matters</b> for − and ÷:' + texd`g-f=\frac{-x-7}{x^2-x-6}` + texd`\frac gf=\frac{x-3}{2x+4}`, '<b>الترتيب بيفرق</b> في الطرح والقسمة:' + texd`g-f=\frac{-x-7}{x^2-x-6}` + texd`\frac gf=\frac{x-3}{2x+4}`)}</${Box}>`),

        page(html`
          ${ex(t('Polynomials: combine like terms', 'لو polynomials: لم الحدود المتشابهة'), [texd`f=3x^2+3x+4`, texd`g=x^2+2x+3`, texd`f+g=4x^2+5x+7`, texd`f-g=2x^2+x+1`])}
          ${ex(t('A harder sum', 'جمع أصعب'), [texd`\frac{x-2}{x-3}+\frac{x-1}{x+5}`, texd`=\frac{(x-2)(x+5)+(x-1)(x-3)}{(x-3)(x+5)}`, texd`=\frac{x^2+3x-10+x^2-4x+3}{(x-3)(x+5)}`, texd`=\frac{2x^2-x-7}{(x-3)(x+5)}`], true)}
          <${Hand}>${t('Each top is multiplied by the OTHER bottom.', 'كل بسط بيتضرب في مقام التاني.')}</${Hand}>`),

        page(html`${exam(mq('q-add', /thenf\(x\)\+g\(x\)is/), fromLec)}`),

        page(html`
          <${H1}>${t('A machine inside a machine', 'مكنة جوه مكنة')}</${H1}>
          <${Def}>${X('<b>Composition:</b> one function is inside another function.' + texd`(f\circ g)(x)=f(g(x))` + 'g is inside, f is outside.' + texd`(g\circ f)(x)=g(f(x))` + 'f is inside, g is outside.', 'الـ <b>composition</b>: دالة جوه دالة.' + texd`(f\circ g)(x)=f(g(x))` + 'هنا g جوه و f بره.' + texd`(g\circ f)(x)=g(f(x))` + 'وهنا f جوه و g بره.')}</${Def}>
          <${P} small=${true}>${X('They are often <b>different</b>. Example: ' + tex`h(x)=(2x-1)^2` + ' has the inside function ' + tex`2x-1` + ' and the outside function ' + tex`z^2` + '.', 'والاتنين غالبًا <b>مختلفين</b>. مثلًا ' + tex`h(x)=(2x-1)^2` + ' اللي جوه ' + tex`2x-1` + ' واللي بره ' + tex`z^2` + '.')}</${P}>
          <${OL} items=${A ? ['اكتبها ' + tex`f(g(x))` + '.', 'شيل كل x في الدالة <b>اللي بره</b>، وحط مكانها اللي جوه <b>بين قوسين</b>.', 'بسّط.'] : ['Rewrite: ' + tex`(f\circ g)(x)=f(g(x))` + '.', 'Replace each x in the <b>outside</b> function with the inside function.', 'Simplify the answer.']} />
          <${Hand}>${t('The letter next to (x) works first.', 'الحرف اللي لازق في (x) بيشتغل الأول.')}</${Hand}>`, t('Composition', 'تركيب الدوال')),

        page(html`
          <${H2}>${t('Two from the book', 'اتنين من الكتاب')}</${H2}>
          ${ex(t('Example 1: ' + tex`f=-4x+9` + ', ' + tex`g=2x-7`, 'مثال 1: ' + tex`f=-4x+9` + ' و ' + tex`g=2x-7`), [texd`f(g(x))=-4(2x-7)+9`, texd`=-8x+28+9`, texd`=-8x+37`], true)}
          ${ex(t('Example 2: ' + tex`h=3x-5` + ', ' + tex`g=2x^2-7x`, 'مثال 2: ' + tex`h=3x-5` + ' و ' + tex`g=2x^2-7x`), [texd`g(h(x))=2(3x-5)^2-7(3x-5)`, texd`=2(9x^2-30x+25)-21x+35`, texd`=18x^2-81x+85`, t('g has <b>two</b> x’s: replace both. ‡ The book stops before the last line.', 'الدالة g فيها x <b>مرتين</b>: بدّل الاتنين. ‡ الكتاب وقف قبل آخر سطر.')], true)}`),

        page(html`
          <${H2}>${t('The slide’s fraction in a fraction', 'كسر جوه كسر في السلايد')}</${H2}>
          ${ex(t(tex`f=\frac{2}{x-3}` + ', ' + tex`g=\frac{1}{x+2}`, 'الدالتين ' + tex`f=\frac{2}{x-3}` + ' و ' + tex`g=\frac{1}{x+2}`), [texd`f(g(x))=\frac{2}{\frac{1}{x+2}-3}`, t('Multiply top and bottom by ' + tex`x+2` + ':', 'اضرب فوق وتحت في ' + tex`x+2` + ':'), texd`=\frac{2(x+2)}{1-3(x+2)}`, texd`=\frac{2x+4}{-3x-5}`], true)}
          <${Box} kind="watch">${S('‡ The slide prints ' + tex`3x-5` + ' below: the minus is lost. Check at x = 1: ' + tex`g(1)=\frac13` + ', ' + tex`f(\frac13)=-\frac34` + '. Ours: ' + tex`\frac{6}{-8}=-\frac34` + '. With ' + tex`3x-5` + ' you would get −3.', '‡ السلايد طابعة المقام ' + tex`3x-5` + ' والسالب ضايع. اتأكد عند 1: ' + tex`g(1)=\frac13` + ' و ' + tex`f(\frac13)=-\frac34` + '. وبتاعتنا ' + tex`\frac{6}{-8}=-\frac34` + '. أما ' + tex`3x-5` + ' فبتدي <bdi dir="ltr">−3</bdi>.')}</${Box}>`),

        page(html`<${Fig} name="ca-compose" head=${t('Feed the chain, then swap the order', 'شغّل السلسلة، وبعدها بدّل الترتيب')} />`),

        page(html`
          <${H2}>${t('Three compositions, one trap', 'تلات تركيبات وفخ')}</${H2}>
          ${ex(t('Section: ' + tex`f=x^2+1` + ', ' + tex`h=\sqrt{2-x}`, 'السكشن: ' + tex`f=x^2+1` + ' و ' + tex`h=\sqrt{2-x}`), [texd`f(h(x))=(\sqrt{2-x})^2+1=3-x`, texd`h(f(x))=\sqrt{2-(x^2+1)}=\sqrt{1-x^2}`, texd`h(h(x))=\sqrt{2-\sqrt{2-x}}`], true)}
          <${Box} kind="watch">${S('‡ The board writes ' + tex`f(h(4))=3-4=-1` + '. But ' + tex`h(4)=\sqrt{-2}` + ' is not a real number, so ' + tex`f(h(4))` + ' is <b>not defined</b>: the domain of ' + tex`f\circ h` + ' is ' + tex`x\le2` + '.', '‡ السبورة كاتبة ' + tex`f(h(4))=3-4=-1` + '. بس ' + tex`h(4)=\sqrt{-2}` + ' مش عدد حقيقي، يبقى ' + tex`f(h(4))` + ' <b>مش معرّفة</b>: الـ domain هو ' + tex`x\le2` + '.')}</${Box}>
          <${P} small=${true}>${X('If you are asked, write the formula ' + tex`3-x` + ' <b>and</b> say that 4 is outside the domain.', 'لو جت لك، اكتب القانون ' + tex`3-x` + ' <b>وكمان</b> قول إن 4 بره الـ domain.')}</${P}>`),

        page(html`
          <${H2}>${t('The domain of f(g(x)) ‡', 'الـ domain بتاع التركيب ‡')}</${H2}>
          <${OL} items=${A ? ['الـ x لازم تنفع في الدالة <b>اللي جوه</b>.', 'والناتج بتاعها لازم ينفع في الدالة <b>اللي بره</b>.'] : ['x is in the domain of the <b>inside</b> function g.', tex`g(x)` + ' is in the domain of the <b>outside</b> function f.']} />
          <${Hand} red=${true}>${t('Find it BEFORE cancelling anything.', 'هاته قبل أي اختصار.')}</${Hand}>
          ${ex(t('Class notes (1): ' + tex`f=\frac1x` + ', ' + tex`g=\frac{1}{x^2+1}`, 'مذكرات الطلبة 1: ' + tex`f=\frac1x` + ' و ' + tex`g=\frac{1}{x^2+1}`), [texd`f(g(x))=x^2+1`, texd`g(f(x))=\frac{1}{\frac{1}{x^2}+1}=\frac{x^2}{1+x^2}`, t('In the second one ' + tex`x\neq0` + ', because f comes first. ‡', 'في التانية ' + tex`x\neq0` + ' لأن f بتشتغل الأول. ‡')], true)}`),

        page(html`
          <${H2}>${t('When the answer is just x', 'لما الناتج يطلع x وبس')}</${H2}>
          ${ex(t('Class notes (2): ' + tex`f=2x^3+1` + ', ' + tex`g=\sqrt[3]{\frac{x-1}{2}}`, 'مذكرات الطلبة 2: ' + tex`f=2x^3+1` + ' و ' + tex`g=\sqrt[3]{\frac{x-1}{2}}`), [texd`f(g(x))=2\cdot\frac{x-1}{2}+1=x`, t('The cube cancels the cube root.', 'التكعيب بيلغي الجذر التكعيبي.')])}
          ${ex(t('Class notes (3): ' + tex`f=\frac{1}{x+2}` + ', ' + tex`g=\frac{1-2x}{x}`, 'مذكرات الطلبة 3: ' + tex`f=\frac{1}{x+2}` + ' و ' + tex`g=\frac{1-2x}{x}`), [t('Top of g: ' + tex`1-\frac{2}{x+2}=\frac{x}{x+2}` + '. Divide by ' + tex`\frac{1}{x+2}` + ':', 'بسط g بيبقى ' + tex`1-\frac{2}{x+2}=\frac{x}{x+2}` + '. اقسمه على ' + tex`\frac{1}{x+2}` + ':'), texd`g(f(x))=\frac{x}{x+2}\cdot\frac{x+2}{1}=x`, t('‡ Still ' + tex`x\neq-2` + ', although the answer is only x.', '‡ وبرضه ' + tex`x\neq-2` + ' مع إن الناتج x بس.')], true)}
          <${Talk} who="dev">${X('So the simplified answer can hide a forbidden number.', 'يعني الناتج بعد التبسيط ممكن يخبّي رقم ممنوع.')}</${Talk}>`),

        page(html`${exam(rq('r-comp', 2, /thenf\(g\(x\)\)is/, /\(g∘h\)/), t('From the lecture and the book', 'من المحاضرة والكتاب'))}`),
        page(html`${exam(rq('r-comp2', 2, /\(f∘g\)/, /\(g∘f\)\(x\)isx\+5/))}`),

        page(html`
          <${H1}>${t('The long exam question', 'السؤال الطويل بتاع الامتحان')}</${H1}>
          <${P} small=${true}>${X('It came in 9 of our papers, always the same shape. A model answer for ' + tex`f=\sqrt{x+1}` + ', ' + tex`g=\frac{1}{x-3}` + ':', 'جه في 9 امتحانات من اللي عندنا بنفس الشكل. إجابة نموذجية لـ ' + tex`f=\sqrt{x+1}` + ' و ' + tex`g=\frac{1}{x-3}` + ':')}</${P}>
          ${ex(t('1. The two domains', 'الخطوة الأولى: الـ domain للاتنين'), [texd`x+1\ge0\Rightarrow D_f=[-1,\infty)`, texd`x-3\neq0\Rightarrow D_g=\mathbb{R}\setminus\{3\}`])}
          ${ex(t('2. f(g(x)): g goes inside f', 'الخطوة التانية: حط g جوه f'), [texd`f(g(x))=\sqrt{\frac{1}{x-3}+1}=\sqrt{\frac{x-2}{x-3}}`, t('A sign table gives ' + tex`(-\infty,2]\cup(3,\infty)` + '.', 'وبجدول الإشارات: ' + tex`(-\infty,2]\cup(3,\infty)` + '.')], true)}
          ${ex(t('3. g(f(x)): f goes inside g', 'الخطوة التالتة: حط f جوه g'), [texd`g(f(x))=\frac{1}{\sqrt{x+1}-3}`, t(tex`x\ge-1` + ', and ' + tex`\sqrt{x+1}\neq3` + ' so ' + tex`x\neq8` + ': ' + tex`[-1,\infty)\setminus\{8\}`, 'الشروط ' + tex`x\ge-1` + '، و ' + tex`\sqrt{x+1}\neq3` + ' يعني ' + tex`x\neq8` + ': ' + tex`[-1,\infty)\setminus\{8\}`)], true)}`, t('The long exam question', 'السؤال الطويل')),

        page(html`
          <${Box} kind="relax" title=${t('Read the last words', 'اقرا آخر السؤال')}>${S('The papers usually ask for the domains of <b>f(x) and g(x)</b> only. Write those two clearly <b>first</b>. The domain of the composition is extra, unless it is asked.', 'الامتحانات غالبًا بتطلب الـ domain بتاع <b>f و g بس</b>. اكتبهم <b>الأول</b> بوضوح. والـ domain بتاع التركيب زيادة، إلا لو مطلوب.')}</${Box}>
          <${Box} kind="pencil" title=${t('Written, came 4 times', 'مقالي، جه 4 مرات')}>${S('Finals 2025/26 and 2021/22, midterms 2023/24 and 2022/23: let ' + tex`f(x)=\frac{1}{x+5}` + ', ' + tex`g(x)=\sqrt{x-4}` + '. Find fog(x), gof(x) and describe the domains of f(x) and g(x).', 'فاينل <bdi dir="ltr">2025/26</bdi> و <bdi dir="ltr">2021/22</bdi>، وميدتيرم <bdi dir="ltr">2023/24</bdi> و <bdi dir="ltr">2022/23</bdi>: الدالتين ' + tex`f(x)=\frac{1}{x+5}` + ' و ' + tex`g(x)=\sqrt{x-4}` + '. هات fog و gof والـ domain بتاع كل دالة.')}
          <${Hand}>${t('Do it on paper. The solution is on the next page.', 'حلها على ورقة. والحل في الصفحة الجاية.')}</${Hand}></${Box}>
          <${Talk} who="lens">${X('Four lines earn most of the marks: two domains, two compositions.', 'أربع سطور هما أساس الحل: اتنين domain واتنين تركيب.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Your four lines, then compare', 'سطورك الأربعة، وبعدها قارن')}</${H2}>
          <${OL} items=${A ? ['الـ domain بتاع f', 'الـ domain بتاع g', 'التركيب ' + tex`f(g(x))`, 'التركيب ' + tex`g(f(x))`] : ['the domain of f', 'the domain of g', tex`f(g(x))`, tex`g(f(x))`]} />
          <${Reveal} id="w-a" label=${t('Show the solution', 'ورّيني الحل')}>${ex(t(tex`f=\frac{1}{x+5}` + ', ' + tex`g=\sqrt{x-4}`, 'الدالتين ' + tex`f=\frac{1}{x+5}` + ' و ' + tex`g=\sqrt{x-4}`), [texd`x+5\neq0\Rightarrow D_f=\mathbb{R}\setminus\{-5\}`, texd`x-4\ge0\Rightarrow D_g=[4,\infty)`, texd`f(g(x))=\frac{1}{\sqrt{x-4}+5}`, t('Domain ' + tex`[4,\infty)` + ': the bottom is never 0.', 'الـ domain بتاعها ' + tex`[4,\infty)` + ': الجذر مش سالب، فالمقام عمره ما يبقى صفر.'), texd`g(f(x))=\sqrt{\frac{1}{x+5}-4}`, texd`=\sqrt{\frac{-4x-19}{x+5}}`, t('Its domain needs ' + tex`\frac{1}{x+5}\ge4` + ', that is ' + tex`0<x+5\le\frac14` + ':', 'محتاجة ' + tex`\frac{1}{x+5}\ge4` + '، يعني ' + tex`0<x+5\le\frac14` + ':'), texd`\left(-5,-\tfrac{19}{4}\right]`], true)}</${Reveal}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, finals 2024/25 and 2017/18', 'مقالي، فاينل 2024/25 و 2017/18')}>${S('Let ' + tex`f(x)=\sqrt{x+3}` + ', ' + tex`g(x)=\frac{1}{x-2}` + '. Find ' + tex`f(g(x))` + ', ' + tex`g(f(x))` + ' and describe the domains of f(x) and g(x).', 'الدالتين ' + tex`f(x)=\sqrt{x+3}` + ' و ' + tex`g(x)=\frac{1}{x-2}` + '. هات ' + tex`f(g(x))` + ' و ' + tex`g(f(x))` + ' والـ domain بتاع كل دالة.')}
          <${Gap} h=${6} /><${Reveal} id="w-b">${ex(null, [texd`D_f=[-3,\infty),\quad D_g=\mathbb{R}\setminus\{2\}`, texd`f(g(x))=\sqrt{\frac{1}{x-2}+3}=\sqrt{\frac{3x-5}{x-2}}`, t('Domain ' + tex`\left(-\infty,\frac53\right]\cup(2,\infty)` + '.', 'الـ domain: ' + tex`\left(-\infty,\frac53\right]\cup(2,\infty)` + '.'), texd`g(f(x))=\frac{1}{\sqrt{x+3}-2}`, t(tex`x\ge-3` + ' and ' + tex`\sqrt{x+3}\neq2` + ', so ' + tex`x\neq1` + ':', 'الشروط ' + tex`x\ge-3` + ' و ' + tex`\sqrt{x+3}\neq2` + ' يعني ' + tex`x\neq1` + ':'), texd`[-3,\infty)\setminus\{1\}`], true)}</${Reveal}></${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, final 2023/24', 'مقالي، فاينل 2023/24')}>${S(tex`f(x)=x+7` + ', ' + tex`g(x)=\sqrt{x+4}` + '. Find ' + tex`f(g(x))` + ', ' + tex`g(f(x))` + ' and the domains of f(x) and g(x).', 'الدالتين ' + tex`f(x)=x+7` + ' و ' + tex`g(x)=\sqrt{x+4}` + '. هات ' + tex`f(g(x))` + ' و ' + tex`g(f(x))` + ' والـ domain بتاع كل دالة.')}
          <${Gap} h=${6} /><${Reveal} id="w-c">${ex(null, [texd`D_f=\mathbb{R},\quad D_g=[-4,\infty)`, texd`f(g(x))=\sqrt{x+4}+7`, t('Domain ' + tex`[-4,\infty)` + '.', 'الـ domain: ' + tex`[-4,\infty)` + '.'), texd`g(f(x))=\sqrt{(x+7)+4}=\sqrt{x+11}`, t('Domain ' + tex`[-11,\infty)` + '.', 'الـ domain: ' + tex`[-11,\infty)` + '.')], true)}</${Reveal}></${Box}>
          <${Hand}>${t('The easiest version: a polynomial brings no condition.', 'أسهل نسخة: الـ polynomial مالهاش شروط.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Written, final and midterm 2022/23', 'مقالي، فاينل وميدتيرم 2022/23')}>${S('Final: ' + tex`f=2x+1` + ', ' + tex`g=\frac{3}{4x-5}` + ', find both domains and fog.<br/>Midterm B: ' + tex`f=2x+4` + ', ' + tex`g=\frac{2}{4x-5}` + ', both domains, fog <b>and</b> gof.', 'الفاينل: ' + tex`f=2x+1` + ' و ' + tex`g=\frac{3}{4x-5}` + '، هات الـ domain للاتنين و fog.<br/>الميدتيرم B: ' + tex`f=2x+4` + ' و ' + tex`g=\frac{2}{4x-5}` + '، الـ domain للاتنين و fog <b>و</b> gof.')}
          <${Gap} h=${6} /><${Reveal} id="w-d">${ex(null, [t('Both papers: ' + tex`D_f=\mathbb{R}` + ', ' + tex`D_g=\mathbb{R}\setminus\{\frac54\}` + '.', 'في الاتنين: ' + tex`D_f=\mathbb{R}` + ' و ' + tex`D_g=\mathbb{R}\setminus\{\frac54\}` + '.'), t('<b>Final:</b>', '<b>الفاينل:</b>'), texd`2\cdot\frac{3}{4x-5}+1=\frac{4x+1}{4x-5}`, t('<b>Midterm</b>, fog then gof:', '<b>الميدتيرم</b>، fog وبعدها gof:'), texd`2\cdot\frac{2}{4x-5}+4=\frac{16x-16}{4x-5}`, texd`\frac{2}{4(2x+4)-5}=\frac{2}{8x+11}`, t('fog needs ' + tex`x\neq\frac54` + ', gof needs ' + tex`x\neq-\frac{11}{8}` + '.', 'التركيب fog عايز ' + tex`x\neq\frac54` + '، و gof عايز ' + tex`x\neq-\frac{11}{8}` + '.')], true)}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Where does it hit zero?', 'بتبقى صفر فين؟')}</${H1}>
          <${Def}>${X('<b>Zero of a function:</b> for a function f(x), all values of x such that ' + tex`f(x)=0` + '. Slide: ' + tex`x^2-1=0` + ' gives ' + tex`x=\pm1` + '.', 'الـ <b>zero</b> بتاع الدالة: كل قيم x اللي بتخلي ' + tex`f(x)=0` + '. السلايد: ' + tex`x^2-1=0` + ' تدي ' + tex`x=\pm1` + '.')}</${Def}>
          <${Def}>${X('<b>Quadratic formula</b> for ' + tex`ax^2+bx+c=0` + ':' + texd`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` + 'No (real) solution if ' + tex`b^2-4ac<0` + '. If it equals 0, exactly one solution. ‡', '<b>القانون العام</b> لـ ' + tex`ax^2+bx+c=0` + ':' + texd`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}` + 'لو ' + tex`b^2-4ac<0` + ' مفيش حل حقيقي. ولو صفر يبقى حل واحد. ‡')}</${Def}>
          ${ex(t('Slide: ' + tex`x^2+3x-2=0` + ' (a = 1, b = 3, c = −2)', 'السلايد: ' + tex`x^2+3x-2=0`), [texd`x=\frac{-3\pm\sqrt{3^2-4(1)(-2)}}{2}`, texd`x=\frac{-3\pm\sqrt{17}}{2}`, t('About 0.56 and −3.56.', 'حوالي 0.56 و <bdi dir="ltr">−3.56</bdi>.')], true)}`, t('Zeros and intersections', 'الأصفار والتقاطع')),

        page(html`
          <${H2}>${t('Where do two graphs meet?', 'الرسمتين بيتقابلوا فين؟')}</${H2}>
          <${OL} items=${A ? ['<b>ساوي</b> المعادلتين، لأن الاتنين بيساووا y.', 'هات كله في طرف واحد.', 'حل وهات <b>x</b>، بالتحليل أو القانون.', 'عوّض في المعادلة <b>الأسهل</b> وهات <b>y</b>.', 'اكتب الإجابة <b>نقط</b>.'] : ['Set the two formulas <b>equal</b>: both equal y.', 'Move everything to one side.', 'Solve for <b>x</b>, by factoring or by the formula.', 'Put each x in the <b>easier</b> equation to get <b>y</b>.', 'Write the answers as <b>points</b>.']} />
          ${ex(t('Slide: ' + tex`y=x^2-10x+9` + ', ' + tex`y=x-9`, 'السلايد: ' + tex`y=x^2-10x+9` + ' و ' + tex`y=x-9`), [texd`x^2-10x+9=x-9`, texd`x^2-11x+18=0`, texd`x=\frac{11\pm\sqrt{121-72}}{2}=\frac{11\pm7}{2}`, texd`x=9,\quad x=2`, t('y = 9 − 9 = 0 and 2 − 9 = −7, so the points are <b>(9, 0)</b> and <b>(2, −7)</b>.', 'الـ y من الخط: <bdi dir="ltr">9 − 9 = 0</bdi> و <bdi dir="ltr">2 − 9 = −7</bdi>. النقطتين <bdi dir="ltr"><b>(9, 0)</b></bdi> و <bdi dir="ltr"><b>(2, −7)</b></bdi>.')], true)}`),

        page(html`<${Fig} name="ca-meet" head=${t('Two points, one, or none', 'نقطتين، نقطة، أو مفيش')} />`),

        page(html`
          ${ex(t('Two lines: ' + tex`y=2x+1` + ' and ' + tex`x+y=10`, 'خطين: ' + tex`y=2x+1` + ' و ' + tex`x+y=10`), [texd`x+2x+1=10\Rightarrow x=3`, t('Then y = 7: the point (3, 7).', 'يبقى y بـ 7، والنقطة <bdi dir="ltr">(3, 7)</bdi>.')], true)}
          <${P} small=${true}>${X('<b>In a choice question</b> test each point: it must satisfy <b>both</b> equations.', '<b>في الاختياري</b> جرّب كل نقطة: لازم تحقق المعادلتين <b>الاتنين</b>.')}</${P}>
          ${exam(rq('r-meet', [4, 2], /y=x\+3andx/, /intersectionofy=x2−10x\+9/))}`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>function</b>: لكل x قيمة y <b>واحدة بالظبط</b>. والاختبار بالخط الرأسي.', 'الـ polynomial دايمًا ' + tex`\mathbb{R}` + '.', 'المقام ' + tex`\neq0` + '، والجذر فوق ' + tex`\ge0` + '، والجذر تحت ' + tex`>0` + '.', 'أكتر من شرط: خد <b>التقاطع</b>.', 'القسمة على سالب <b>بتقلب العلامة</b>.', 'التربيعية الموجبة: موجبة <b>بره</b> الجذرين وسالبة بينهم.', 'صفر المقام <b>عمره ما يدخل</b>.', 'الـ fog يعني ' + tex`f(g(x))` + ': الـ g جوه وبتشتغل الأول.', 'هات الـ domain <b>قبل</b> ما تختصر.', 'التقاطع: ساوي المعادلتين، هات x، وبعدها y.'
          ] : [
            '<b>Function:</b> for each x <b>exactly one</b> y. Test it with vertical lines.', 'A polynomial: always ' + tex`\mathbb{R}` + '.', 'Denominator ' + tex`\neq0` + ', root on top ' + tex`\ge0` + ', root below ' + tex`>0` + '.', 'More than one condition: take the <b>intersection</b>.', 'Dividing by a negative number <b>turns the sign</b>.', 'Quadratic with ' + tex`a>0` + ': plus <b>outside</b> the roots, minus between.', 'A zero of the bottom is <b>never</b> in.', 'fog is ' + tex`f(g(x))` + ': g is inside and works first.', 'Find the domain <b>before</b> you cancel.', 'Intersection: set equal, find x, then y.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Now you know what it eats', 'دلوقتي عارف المكنة بتقبل إيه')}</${H1}>
            <${P}>${t('Look, write the condition, solve, draw.', 'بُص، اكتب الشرط، حل، وارسم.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
