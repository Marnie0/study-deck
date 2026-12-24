// Head First chapter for Linear Algebra Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Basic concepts of differential equations: what a DE is and describes, explicit and implicit solutions, how to test a solution, ODE or PDE, order, degree, linear or nonlinear,
// homogeneous or not, and the whole of Sheet 1. Every fact, example and number comes from the lecture's notes (‡ = a corrected misprint or an addition); what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.la = H.chapters.la || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-la1')) {
    const s = document.createElement('style'); s.id = 'hf-css-la1';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.26em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-la1-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; }
.hfb .hf-la1-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-la1-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-la1-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-la1-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-la1-ex > p, .hf-ar .hf-la1-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-la1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-la1-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-la1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-la1-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-la1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-la1-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:cla1; }
.hfb .hf-la1-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:cla1; }
.hfb .hf-la1-ol li::before{ content:counter(cla1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-la1-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-la1-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-la1-rp{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-la1-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-la1-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-la1-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-la1-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-la1-rp .tf .os{ margin:0; }
.hfb .hf-la1-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-la1-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-la1-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-la1-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-la1-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la1-wk{ border:1.6px solid var(--hf-line); border-radius:8px; background:var(--paper); overflow:hidden; }
.hfb .hf-la1-wk > div{ padding:5px 10px; border-top:1px dotted var(--faint); min-height:30px; } .hfb .hf-la1-wk > div:first-child{ border-top:0; }
.hfb .hf-la1-wk p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--graphite); } .hf-ar .hf-la1-wk p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-la1-wk > div.z{ display:grid; place-items:center; color:var(--faint); font:800 15px/1 var(--body); }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-la1-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const ltr = c => typeof c === 'string' && /<math/.test(c) && !/[\u0600-\u06ff]/.test(c) ? '<bdi dir="ltr">' + c + '</bdi>' : c;   // several formulas in one cell keep their order on an Arabic page
  const TB = ({ cols, rows, head }) => html`<div className="hf-la1-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(ltr(c))}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-la1-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  const shortSrc = s => strip(s).replace(/^Exam /, '').replace(/, Exam /g, ', ');
  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-la1-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${!q.src ? '' : qs.length === 1 ? strip(q.src) : shortSrc(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }
  // a written question solved one line at a time: guess the next line on paper, then tap. lines: [formula, English note, Arabic note]
  function Walk({ id, lines }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0);
    return html`<div className="hf-in"><div className="hf-la1-wk">${lines.map((l, i) => i < n ? html`<div key=${i}>${l[1] && html`<p>${T(ar ? l[2] : l[1])}</p>`}${l[0] && T(l[0])}</div>` : html`<div key=${i} className="z">${i === n ? '?' : '·'}</div>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn solid" disabled=${n >= lines.length} onClick=${() => setN(n + 1)}>${ar ? 'السطر اللي بعده' : 'Next line'}</button><button className="hf-btn" disabled=${n >= lines.length} onClick=${() => setN(lines.length)}>${ar ? 'الحل كله' : 'Show all'}</button>${n > 0 && html`<button className="hf-btn" onClick=${() => setN(0)}>${ar ? 'من الأول' : 'Hide'}</button>`}</div></div>`;
  }

  H.chapters.la[1] = {
    title: 'Basic Concepts and Classifying Differential Equations', kicker: 'Chapter 1', run: 'name that equation',
    ar: { title: 'أساسيات المعادلات التفاضلية وتصنيفها', kicker: 'الفصل 1', run: 'صنّف المعادلة' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arQ = ((window.AR && window.AR.la && window.AR.la.lectures && window.AR.la.lectures[1]) || {}).quiz || [];
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');
      const get = (re, own) => { const i = lec.quiz.findIndex(x => !!x.src === !own && re.test(norm(x.q))), q = lec.quiz[i]; return q ? [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), arQ[i] && arQ[i].map(noref)] : null; };   // the doctors' questions have a source; the pattern sees the text without spaces and tags
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r)).filter(Boolean)} />`;
      const own = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(r => get(r, true)).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fig = (name, en, ar, sec) => page(html`<${Fig} name=${name} head=${t(en, ar)} />`, sec);
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), fromSheet = t('From the sheet', 'من الشيت'), ours = t('Practice questions (ours)', 'أسئلة تدريب (من عندنا)');
      const b = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('In a normal equation, such as ' + tex`2x=6` + ', the unknown is a <b>number</b>. What if the unknown is a whole <b>function</b>, and the only thing you know about it is how fast it changes?', 'في المعادلة العادية زي ' + tex`2x=6` + ' المجهول <b>رقم</b>. طب لو المجهول <b>دالة</b> كاملة، وكل اللي تعرفه عنها إنها بتتغير بسرعة قد إيه؟')}</${Box}>
          <${P} small=${true}>${X('That is a differential equation. Our analogy: you see the speedometer of a car all day, and you must find out where the car is.', 'هي دي الـ differential equation. تشبيه من عندنا: شايف عداد السرعة بتاع عربية طول اليوم، وعايز تعرف العربية فين.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint of the slides, corrected, or a small addition.', 'غلطة مطبوعة في السلايدز واتصلّحت، أو إضافة صغيرة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You only need the derivatives from Calculus.', 'محتاج بس المشتقات من الـ Calculus.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>المعادلات التفاضلية` : html`Chapter one<br/>Differential equations`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Unknown Is a Function', 'المجهول هنا دالة')}</${H1}></div>
          <${Talk} who="dev">${X('This course is called Linear Algebra. Where are the matrices?', 'المادة اسمها Linear Algebra. فين المصفوفات؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('They come later. First you must find <b>me</b>, and all you get is my derivative.', 'جاية بعدين. الأول لازم تلاقيني <b>أنا</b>، وكل اللي معاك المشتقة بتاعتي.')}</${Talk}>
          <${P}>${X('In this chapter you do not solve yet. You learn to <b>name</b> an equation: its type, order, degree and linearity. That is all of <b>Sheet 1</b>, and it came in <b>every final we have</b>.', 'في الفصل ده مش هنحل لسه. هنتعلم <b>نسمّي</b> المعادلة: نوعها ورتبتها ودرجتها و linear ولا لأ. ده شيت 1 كله، وجه في <b>كل فاينال معانا</b>.')}</${P}>
          <${Grow} />
          <${Hand} arrow="right">${t('Easy marks, if you know where to look.', 'درجات سهلة، لو عارف تبص فين.')}</${Hand}>`, t('What is a DE?', 'يعني إيه DE؟')),

        page(html`
          <${H1}>${t('What is a differential equation?', 'يعني إيه differential equation؟')}</${H1}>
          <${Def}>${X('A <b>differential equation (DE)</b> is an equation that involves <b>ordinary</b> or <b>partial derivatives</b>.', 'الـ <b>differential equation</b> (اختصارها DE) معادلة فيها مشتقات <b>عادية</b> (ordinary) أو <b>جزئية</b> (partial).')}</${Def}>
          ${ex(t('ODE: ordinary derivatives', 'الـ ODE: مشتقات عادية'), [t('An <b>ordinary differential equation</b>. Lecture examples:', 'اسمها <b>ordinary differential equation</b>. مثالين من المحاضرة:'), texd`x\frac{dy}{dx}+2y\sin x=y\cos x`, texd`7\frac{d^3y}{dx^3}+2y\frac{dy}{dx}=4y\ln x`], true)}
          ${ex(t('PDE: partial derivatives', 'الـ PDE: مشتقات جزئية'), [t('A <b>partial differential equation</b>. Lecture example:', 'اسمها <b>partial differential equation</b>. مثال المحاضرة:'), texd`\frac{\partial u}{\partial x}+\frac{\partial u}{\partial y}=x^2+y^2`], true)}`),

        page(html`
          <${H2}>${t('Who depends on whom?', 'مين تابع لمين؟')}</${H2}>
          <${P} small=${true}>${X('The book: a DE contains the derivatives of one variable, the <b>dependent variable</b>, with respect to the other one, the <b>independent variable</b>.', 'الكتاب بيقول: الـ DE فيها مشتقات متغير، اسمه <b>dependent variable</b> (التابع)، بالنسبة لمتغير تاني اسمه <b>independent variable</b> (المستقل).')}</${P}>
          ${ex(t('In ' + tex`\frac{dy}{dx}=f(x)`, 'في ' + tex`\frac{dy}{dx}=f(x)`), [t('<b>y</b> is on top: the dependent variable.', 'الـ <b>y</b> فوق: دي الـ dependent.'), t('<b>x</b> is below: the independent variable.', 'والـ <b>x</b> تحت: دي الـ independent.')], true)}
          <${H2}>${t('One derivative, many costumes', 'مشتقة واحدة بكذا لبس')}</${H2}>
          <${TB} cols="1fr 1fr 1fr" rows=${[[tex`\frac{dy}{dx}`, tex`\frac{d^2y}{dx^2}`, tex`\frac{d^3y}{dx^3}`], [tex`y'`, tex`y''`, tex`y'''`]]} />
          ${ex(t('dx and dy apart', 'لو dx و dy بعيد عن بعض'), [texd`dy+xy\,dx=0`, t('Divide by dx, and the derivative appears:', 'اقسم على dx تلاقي المشتقة ظهرت:'), texd`\frac{dy}{dx}+xy=0`])}`),

        page(html`
          <${Talk} who="dev">${X('So ' + tex`y=2x` + ' is a DE? It has x and y.', 'يعني ' + tex`y=2x` + ' تبقى DE؟ فيها x و y.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No derivative, no DE. I put that one among the choices to catch you.', 'مفيش مشتقة يبقى مش DE. ودي بحطها في الاختيارات عشان أوقعك.')}</${Talk}>
          <${Box} kind="pencil" title=${ours}>${own('r-dep', 1, /^IntheDEdydx=5x,whichstatement/)}</${Box}>`),

        page(html`
          <${H1}>${t('What does a DE describe?', 'الـ DE بتوصف إيه؟')}</${H1}>
          <${P} small=${true}>${X('The derivative represents a <b>rate of change</b>. The DE describes a relationship between a quantity that is continuously varying and the change in another quantity.', 'المشتقة معناها <b>rate of change</b> (معدل تغير). والـ DE بتوصف علاقة بين كمية بتتغير باستمرار والتغير في كمية تانية.')}</${P}>
          <${P} small=${true}>${X('<b>Purpose:</b> to study the solutions that satisfy the equation, and the properties of the solutions. Used mainly in <b>physics, engineering and biology</b>.', '<b>الهدف:</b> ندرس الحلول اللي بتحقق المعادلة وخواص الحلول دي. وأكتر استخدامها في <b>الفيزياء والهندسة والأحياء</b>.')}</${P}>
          ${ex(t('Book example', 'مثال الكتاب'), [texd`\frac{dy}{dx}=5x`, t('Integrate both sides:', 'كامل الطرفين:'), texd`y=\frac52x^2+c`, t('Check: the derivative of ' + tex`\frac52x^2+c` + ' is ' + tex`5x` + '.', 'اتأكد: مشتقة ' + tex`\frac52x^2+c` + ' هي ' + tex`5x` + '.')], true)}
          ${ex(t('A form to recognise', 'شكل هتشوفه تاني'), [texd`\frac{dy}{dt}+p(t)\,y=g(t)`, t('p(t) and g(t) are continuous. This is the first order <b>linear</b> DE. Its formula is the job of Lecture 3.', 'هنا p(t) و g(t) متصلين. دي الـ <b>linear</b> DE من الرتبة الأولى، وقانون حلها في محاضرة 3.')])}`, t('Rate of change', 'معدل التغير')),

        fig('la-family', 'That c makes a whole family', 'الـ c دي بتعمل عيلة كاملة'),

        page(html`
          <${H1}>${t('What is a solution?', 'يعني إيه حل؟')}</${H1}>
          <${Def}>${X('<b>The solution of a DE</b>: a function ' + tex`y=f(x)` + ' that <b>satisfies</b> the DE. Put it and its derivatives in the equation, and both sides become equal.', '<b>حل الـ DE</b> هو دالة ' + tex`y=f(x)` + ' <b>بتحقق</b> المعادلة: عوّض بيها وبمشتقاتها، والطرفين يطلعوا متساويين.')}</${Def}>
          ${ex(t('Explicit solution: y is alone on one side', 'الـ explicit solution: الـ y لوحدها في طرف'), [t('Lecture example. The DE', 'مثال المحاضرة. المعادلة'), texd`\frac{d^2y}{dx^2}+y=0`, t('has the solution ' + tex`y=2\sin x` + '. Check it:', 'حلها ' + tex`y=2\sin x` + '. نتأكد:'), texd`y'=2\cos x`, texd`y''=-2\sin x`, texd`y''+y=-2\sin x+2\sin x=0`], true)}
          <${Talk} who="lens">${X('I never ask how you got it. I put it in the equation and look.', 'أنا مابسألش جبتها إزاي. بحطها في المعادلة وأبص.')}</${Talk}>`, t('Solutions', 'الحلول')),

        page(html`
          <${H2}>${t('Implicit solution: y is not alone', 'الـ implicit solution: الـ y مش لوحدها')}</${H2}>
          <${P} small=${true}>${X('An <b>implicit solution</b> is a relation between x and y. Lecture example: the DE', 'الـ <b>implicit solution</b> علاقة بين x و y والـ y متداخلة فيها. مثال المحاضرة: المعادلة')}${X(texd`x\frac{dy}{dx}=y+xe^{y/x}`, texd`x\frac{dy}{dx}=y+xe^{y/x}`)}${X('has the implicit solution', 'حلها الـ implicit هو')}${X(texd`\ln x+e^{-y/x}+5=0`, texd`\ln x+e^{-y/x}+5=0`)}</${P}>
          <${Box} kind="watch">${S('The slide writes ' + tex`e^{y/x}` + ' <b>without the minus</b>. That does not satisfy the DE ‡. Lecture 2 solves the same equation and gets the minus.', 'السلايد كاتبة ' + tex`e^{y/x}` + ' <b>من غير السالب</b>، وده مش بيحقق المعادلة ‡. ومحاضرة 2 بتحل نفس المعادلة وبيطلع السالب.')}</${Box}>
          <${Hand}>${t('Next page: prove it.', 'الصفحة الجاية: نثبتها.')}</${Hand}>`),

        page(html`
          ${ex(t('The check, with ' + tex`u=\frac yx`, 'التأكد، وخد ' + tex`u=\frac yx`), [t('y = ux, so ' + tex`y'=u+xu'` + '. Differentiate ' + tex`\ln x+e^{-u}+5=0` + ':', 'يعني ' + tex`y=ux` + ' و ' + tex`y'=u+xu'` + '. اشتق ' + tex`\ln x+e^{-u}+5=0` + ':'), texd`\frac1x-e^{-u}u'=0\ \Rightarrow\ xu'=e^{u}`, texd`xy'=xu+x\cdot xu'=y+xe^{y/x}`, t('That is the DE.', 'ودي هي المعادلة نفسها.')], true)}
          <${Box} kind="pencil" title=${ours}>${own('r-impl', 2, /^Whichoftheseisanimplicitsolution/)}</${Box}>`),

        page(html`
          <${H1}>${t('Is it a solution? Test it', 'هل دي حل؟ اختبرها')}</${H1}>
          <${OL} items=${A ? ['هات <b>المشتقات</b> اللي المعادلة محتاجاها.', '<b>عوّض</b> بالـ y ومشتقاتها في المعادلة.', '<b>بسّط</b>: لو الطرفين متساويين لـ <b>كل</b> x يبقى الدالة حل.'] : ['Find the <b>derivatives</b> that the DE needs.', '<b>Put</b> y and its derivatives in the DE.', '<b>Simplify</b>: if both sides are equal for <b>every</b> x, the function is a solution.']} />
          ${ex(t('It works: ' + tex`y=e^{3x}` + ' in ' + tex`y''-9y=0`, 'دي نفعت: ' + tex`y=e^{3x}` + ' في ' + tex`y''-9y=0`), [texd`y'=3e^{3x},\quad y''=9e^{3x}`, texd`9e^{3x}-9e^{3x}=0`, t('Yes, for every x.', 'أيوه، لكل x.')], true)}
          ${ex(t('It fails: ' + tex`y=x^2+1` + ' in ' + tex`\frac{dy}{dx}=2xy^2`, 'دي مانفعتش: ' + tex`y=x^2+1` + ' في ' + tex`\frac{dy}{dx}=2xy^2`), [t('Left side: ' + tex`2x`, 'الشمال: ' + tex`2x`), t('Right side: ' + tex`2x(x^2+1)^2`, 'اليمين: ' + tex`2x(x^2+1)^2`), t('Not equal, so <b>no</b>.', 'مش متساويين، يبقى <b>لأ</b>.')])}
          <${Hand}>${t('This is how to check any answer in the exam.', 'كده تتأكد من أي إجابة في الامتحان.')}</${Hand}>`, t('Test a solution', 'اختبار الحل')),

        fig('la-trysol', 'Put the function in the equation', 'حط الدالة في المعادلة'),

        page(html`
          <${H2}>${t('One DE, many solutions', 'معادلة واحدة وحلول كتير')}</${H2}>
          <${P} small=${true}>${X(tex`y=2\sin x` + ' is one solution of ' + tex`y''+y=0` + '. In fact ' + tex`y=C\sin x` + ' works for <b>every constant C</b>. A single value of C comes from an extra condition, the <b>initial condition</b> (Lecture 2).', 'الدالة ' + tex`y=2\sin x` + ' حل واحد لـ ' + tex`y''+y=0` + '. والحقيقة إن ' + tex`y=C\sin x` + ' تنفع مع <b>أي ثابت C</b>. ولو عايز قيمة واحدة لـ C لازم شرط زيادة اسمه <b>initial condition</b> (محاضرة 2).')}</${P}>
          ${ex(t('Why every C works', 'ليه أي C تنفع'), [texd`y''=-C\sin x`, texd`y''+y=-C\sin x+C\sin x=0`])}
          <${Box} kind="exam" title=${fromLec}>${rq('r-sin', 2, /^Whichfunctionisasolutionof/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Show that ' + tex`y=2\sin x` + ' is a solution of ' + tex`\frac{d^2y}{dx^2}+y=0` + '. Is it explicit or implicit?', 'أثبت إن ' + tex`y=2\sin x` + ' حل للمعادلة ' + tex`\frac{d^2y}{dx^2}+y=0` + '. وهل هي explicit ولا implicit؟')}
          <${Gap} h=${6} /><${Walk} id="w-sin" lines=${[[tex`y'=2\cos x`, 'First derivative', 'المشتقة الأولى'], [tex`y''=-2\sin x`, 'Second derivative', 'المشتقة التانية'], [tex`y''+y=-2\sin x+2\sin x=0`, 'Substitute', 'عوّض'], ['', '<b>Explicit</b>, because y is alone on one side.', 'النوع <b>explicit</b> لأن y لوحدها في طرف.']]} /></${Box}>
          <${Hand}>${t('Cover the lines and write them yourself first.', 'اكتبها بنفسك الأول وبعدين افتح السطور.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${ours}>${own('r-k', 4, /^Forwhichvalueofkisy=ekx/)}</${Box}>
          <${Dumb} qa=${A ? [['لو جرّبت x واحدة والطرفين طلعوا متساويين، يبقى حل؟', 'لأ. الدالة ' + tex`y=x^2+1` + ' في ' + tex`\frac{dy}{dx}=2xy^2` + ' بتتساوى عند الصفر، ومش حل. لازم <b>كل</b> x.'], ['الـ implicit أقل من الـ explicit؟', 'لأ، ده حل كامل. ساعات مش بنعرف نعزل y أصلًا.']] : [['I tried one x and both sides were equal. Is it a solution?', 'No. ' + tex`y=x^2+1` + ' in ' + tex`\frac{dy}{dx}=2xy^2` + ' is equal at x = 0, and it is not a solution. It must hold for <b>every</b> x.'], ['Is an implicit solution worth less?', 'No, it is a full solution. Sometimes we cannot get y alone at all.']]} />`),

        page(html`
          <${H1}>${t('First label: the type', 'أول اسم: النوع')}</${H1}>
          <${Def}>${X('There are <b>two types</b> of DEs, <b>according to the number of independent variables</b>.<br/>One independent variable: <b>ODE</b>.<br/>Two or more: <b>PDE</b>.', 'الـ DEs <b>نوعين</b>، <b>حسب عدد المتغيرات المستقلة</b>.<br/>متغير مستقل واحد: <b>ODE</b>.<br/>اتنين أو أكتر: <b>PDE</b>.')}</${Def}>
          <${TB} head=${true} cols="1fr auto auto" rows=${[[t('equation (lecture)', 'المعادلة (المحاضرة)'), t('independent', 'المستقل'), t('type', 'النوع')], [tex`\frac{d^2y}{dx^2}+y=0`, 'x', 'ODE'], [tex`(x\sin y)dx` + ' ' + tex`+(x+y\cos x)dy=0`, 'x', 'ODE'], [tex`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`, 'x, y', 'PDE']]} />
          <${P} small=${true}>${X('<b>Quick sign:</b> read the letter of the derivative. <b>d</b>, a prime, or dx and dy mean ODE. <b>∂</b> means PDE.', '<b>علامة سريعة:</b> اقرا حرف المشتقة. لو <b>d</b> أو شرطة أو dx و dy تبقى ODE. ولو <b>∂</b> تبقى PDE.')}</${P}>
          <${Hand}>${t('d is straight, ∂ is curly. (Our trick.)', 'الـ d عادية، والـ ∂ ملفوفة. (حيلة من عندنا.)')}</${Hand}>`, t('Type: ODE or PDE', 'النوع: ODE ولا PDE')),

        fig('la-type', 'Read the letter', 'اقرا الحرف'),

        page(html`${exam(rq('r-type', 4, /^Whenthedifferentialequationinvolvesordinary/, /^Theequation\(xsiny\)dx/, /^Theequation\(2xsiny\)dx/))}
          <${Box} kind="watch">${S('<b>ODP</b> and <b>OFD</b> are not types at all. Any equation of the form ' + tex`M\,dx+N\,dy=0` + ' is an <b>ODE</b>.', 'الـ <b>ODP</b> والـ <b>OFD</b> مش أنواع أصلًا. وأي معادلة شكلها ' + tex`M\,dx+N\,dy=0` + ' تبقى <b>ODE</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Second label: the order', 'تاني اسم: الرتبة')}</${H1}>
          <${Def}>${X('<b>Order of a DE</b>: equal to the <b>highest derivative</b> in the given DE.', 'الـ <b>order</b> (الرتبة) هو <b>أعلى مشتقة</b> في المعادلة.')}</${Def}>
          <${P} small=${true}>${X('Count how many times y is differentiated: ' + tex`\frac{d^2y}{dx^2}` + ' is 2, ' + tex`y'''` + ' is 3, ' + tex`\frac{d^8y}{dx^8}` + ' is 8.', 'عد الـ y متفاضلة كام مرة: ' + tex`\frac{d^2y}{dx^2}` + ' مرتين، و ' + tex`y'''` + ' تلاتة، و ' + tex`\frac{d^8y}{dx^8}` + ' تمانية.')}</${P}>
          <${TB} head=${true} cols="1fr auto auto" rows=${[[t('equation (lecture)', 'المعادلة (المحاضرة)'), t('highest', 'الأعلى'), t('order', 'الرتبة')], [tex`\frac{d^2y}{dx^2}+y=0`, tex`\frac{d^2y}{dx^2}`, '2'], [tex`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`, tex`\frac{\partial^3u}{\partial x^3}`, '3'], [tex`\left(\frac{d^2y}{dx^2}\right)^5+y=0`, tex`\frac{d^2y}{dx^2}`, '2']]} />
          <${Box} kind="watch">${S('The power <b>outside</b> the bracket does not change the order: the last one is order <b>2</b>, not 5 and not 10.', 'الأس اللي <b>بره</b> القوس مش بيغير الرتبة: آخر واحدة رتبتها <b>2</b>، مش 5 ولا 10.')}</${Box}>`, t('Order', 'الرتبة')),

        page(html`${exam(rq('r-ord', 4, /^Theequationofd8y/, /^Theequationofd5y/, /^Theequationofd4y/, /^Theequationofd2y/))}
          <${Hand}>${t('The same question every year, with a new n.', 'نفس السؤال كل سنة، والرقم بس بيتغير.')}</${Hand}>`),

        page(html`${exam(rq('r-first', 2, /^Whichofthefollowingisafirst-order/, /^TheDE\(d2ydx2\)5\+y=0isorder2/))}
          <${P} small=${true}>${X('An equation without any derivative, such as ' + tex`y=2x` + ' or ' + tex`3x=0` + ', is not a DE, so it has <b>no order</b>. And powers of x and y do not count: in ' + tex`\frac{d^5y}{dx^5}+y=0` + ' the order is 5.', 'لو المعادلة مفيهاش مشتقة زي ' + tex`y=2x` + ' أو ' + tex`3x=0` + ' تبقى مش DE، يعني <b>مالهاش رتبة</b>. وأسس x و y مش محسوبة: في ' + tex`\frac{d^5y}{dx^5}+y=0` + ' الرتبة 5.')}</${P}>`),

        page(html`
          <${H1}>${t('Third label: the degree', 'تالت اسم: الدرجة')}</${H1}>
          <${Def}>${X('<b>Degree of a DE</b>: the highest exponent of the <b>highest derivative</b> appearing in the DE.', 'الـ <b>degree</b> (الدرجة) هو أكبر أس على <b>أعلى مشتقة</b> في المعادلة.')}</${Def}>
          <${OL} items=${A ? ['هات <b>الرتبة</b> الأول، يعني حدد أعلى مشتقة.', 'اقرا الأس اللي على <b>المشتقة دي بس</b>.', 'مفيش أس مكتوب؟ يبقى الدرجة 1.'] : ['Find the <b>order</b> first: which derivative is the highest?', 'Read the exponent on <b>that derivative only</b>.', 'No exponent written? The degree is 1.']} />
          <${Box} kind="watch">${S('The exam trap, asked again and again:', 'فخ الامتحان اللي بيتكرر:')}${X(texd`\left(\frac{d^3y}{dx^3}\right)^2+\left(\frac{d^2y}{dx^2}\right)^5+y^7=y`, texd`\left(\frac{d^3y}{dx^3}\right)^2+\left(\frac{d^2y}{dx^2}\right)^5+y^7=y`)}${S('The big exponents 7 and 5 are on y and on the second derivative. The highest derivative is the third, and its exponent is 2: <b>order 3, degree 2</b>.', 'الأسس الكبيرة 7 و 5 على y وعلى المشتقة التانية. أعلى مشتقة هي التالتة وأسها 2، يبقى <b>الرتبة 3 والدرجة 2</b>.')}</${Box}>`, t('Degree', 'الدرجة')),

        page(html`
          <${H2}>${t('The lecture\'s table', 'جدول المحاضرة')}</${H2}>
          <${TB} head=${true} cols="1fr auto auto" rows=${[[t('equation', 'المعادلة'), t('highest', 'الأعلى'), t('degree', 'الدرجة')], [tex`\left(\frac{d^2y}{dx^2}\right)^5+y=0`, t('second', 'التانية'), '5'], [tex`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`, t('third', 'التالتة'), '1']]} />
          <${P} small=${true}>${X('In the second one the squares are on x and y, not on a derivative.', 'في التانية التربيع على x و y، مش على مشتقة.')}</${P}>
          <${Box} kind="watch">${S('<b>Do not mix the notations.</b>', '<b>أوعى تلخبط في الكتابة.</b>')}
            <${TB} cols="auto 1fr" rows=${[[tex`\frac{d^2y}{dx^2}`, t('the <b>second derivative</b>: order 2, degree 1', '<b>المشتقة التانية</b>: رتبة 2 ودرجة 1')], [tex`\left(\frac{dy}{dx}\right)^2`, t('the <b>first derivative squared</b>: order 1, degree 2', '<b>المشتقة الأولى تربيع</b>: رتبة 1 ودرجة 2')]]} /></${Box}>
          <${Talk} who="dev">${X('A 2 <b>inside</b> counts primes. A 2 <b>outside</b> is a power. Got it.', 'الـ 2 اللي <b>جوه</b> بتعد التفاضل، واللي <b>بره</b> أس. تمام.')}</${Talk}>`),

        fig('la-degree', 'Tap the highest derivative', 'دوس على أعلى مشتقة'),

        page(html`${exam(rq('r-deg', 4, /^Theequation\(d3ydx3\)2/, /^Theequation\(d4ydx4\)2/))}
          <${Hand} red=${true}>${t('Not 5, not 7, not 9. Look at the highest derivative.', 'مش 5 ولا 7 ولا 9. بص على أعلى مشتقة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Section examples', 'أمثلة السكشن')}</${H2}>
          <${P} small=${true}>${X('The section says: a DE contains the derivative of an unknown ' + tex`y=f(x)` + '. It is classified by <b>order</b> (the highest derivative) and <b>degree</b> (the highest power of the highest derivative).', 'السكشن بيقول: الـ DE فيها مشتقة دالة مجهولة ' + tex`y=f(x)` + '، وبتتصنف حسب الـ <b>order</b> (أعلى مشتقة) والـ <b>degree</b> (أكبر أس لأعلى مشتقة).')}</${P}>
          ${ex(b('(a)'), [texd`3y\left(\frac{dy}{dx}\right)^9+\left(\frac{d^3y}{dx^3}\right)^5+2y=3x`, t('<b>Third order, fifth degree.</b> The 9 is on the first derivative, so it does not count.', '<b>رتبة تالتة ودرجة خامسة.</b> الـ 9 على المشتقة الأولى فمش محسوبة.')], true)}
          ${ex(b('(b)'), [texd`\frac{d^4y}{dx^4}-\left(\frac{dy}{dx}\right)^2=\tan x`, t('<b>Fourth order, first degree.</b> The square is on the first derivative.', '<b>رتبة رابعة ودرجة أولى.</b> التربيع على المشتقة الأولى.')], true)}
          ${ex(b('(c)'), [texd`y'-xy=4`, t('<b>First order, first degree.</b>', '<b>رتبة أولى ودرجة أولى.</b>')], true)}`),

        page(html`
          <${Box} kind="pencil" title=${ours}>${own('r-sec', 4, /^Theorderanddegreeof3y/)}</${Box}>
          ${exam(rq('r-pde', 2, /^TheDE∂3u/), fromLec)}`),

        page(html`
          <${Fireside} sub=${t('Tonight: Order and Degree. (Our own dialogue.)', 'الليلة: الـ Order والـ Degree. (حوار من عندنا.)')} />
          <${Chat} names=${['Order', 'Degree']} lines=${A ? [
            [0, 'أنا بعد الشرطات، يعني اتفاضلنا كام مرة.'], [1, 'وأنا الأس. بس مش أي أس.'],
            [0, 'أنا بتحدد الأول. من غيري مش هتعرف تبص فين.'], [1, 'صح. بستنى لما تختار أعلى مشتقة، وبقرا الأس اللي عليها هي بس.'],
            [0, 'ولو فيه ' + tex`y^7` + ' في الآخر؟'], [1, 'منظر بس! دي مش مشتقة أصلًا.'],
            [0, 'ولو مفيش أس مكتوب؟'], [1, 'أبقى 1. عمري ما بكون صفر.']
          ] : [
            [0, 'I count the primes: how many times did we differentiate?'], [1, 'I am an exponent. But not just any exponent.'],
            [0, 'I go first. Without me you do not know where to look.'], [1, 'True. I wait until you pick the highest derivative, then I read the power on that one only.'],
            [0, 'And if there is a ' + tex`y^7` + ' at the end?'], [1, 'Decoration! It is not even a derivative.'],
            [0, 'And if no power is written?'], [1, 'Then I am 1. I am never 0.']
          ]} />`),

        page(html`
          <${H1}>${t('Fourth label: linear?', 'رابع اسم: linear ولا لأ؟')}</${H1}>
          <${P} small=${true}>${X('<b>The nth order linear ODE</b> takes the form', 'الـ <b>linear ODE</b> من الرتبة n شكلها')}${X(texd`a_n\frac{d^ny}{dx^n}+a_{n-1}\frac{d^{n-1}y}{dx^{n-1}}+\dots` + texd`\dots+a_1\frac{dy}{dx}+a_0y=f(x)`, texd`a_n\frac{d^ny}{dx^n}+a_{n-1}\frac{d^{n-1}y}{dx^{n-1}}+\dots` + texd`\dots+a_1\frac{dy}{dx}+a_0y=f(x)`)}</${P}>
          ${ex(t('Property 1', 'الخاصية الأولى'), [t('y and all its derivatives are of the <b>first degree</b>.', 'الـ y وكل مشتقاتها من <b>الدرجة الأولى</b>.')], true)}
          ${ex(t('Property 2', 'الخاصية التانية'), [t('All the coefficients ' + tex`a_n,a_{n-1},\dots,a_1,a_0` + ' are functions of the independent variable <b>x only</b>, or constants.', 'كل المعاملات ' + tex`a_n,a_{n-1},\dots,a_1,a_0` + ' دوال في <b>x بس</b> أو أرقام ثابتة.')], true)}
          <${P} small=${true}>${X('If the DE is not linear, it is said to be <b>nonlinear</b>. Breaking one property once is enough.', 'لو مش linear يبقى اسمها <b>nonlinear</b>. وكفاية تكسر خاصية واحدة مرة واحدة.')}</${P}>
          <${P} small=${true}>${X('‡ In the first term the slide prints ' + tex`dy^n` + ' in the denominator. It must be ' + tex`dx^n` + '.', '‡ في أول حد السلايد كاتبة ' + tex`dy^n` + ' في المقام، والصح ' + tex`dx^n` + '.')}</${P}>`, t('Linear or nonlinear', 'هل هي linear')),

        page(html`
          <${H2}>${t('What breaks it, what does not', 'إيه بيكسرها وإيه لأ')}</${H2}>
          <${TB} head=${true} cols="1fr 1.15fr" rows=${[[t('makes it nonlinear', 'بيخليها nonlinear'), t('example', 'مثال')], [t('a power on y or on a derivative', 'أس على y أو على مشتقة'), tex`y^7` + ', ' + tex`(y'')^5`], [t('y multiplied by a derivative', 'الـ y مضروبة في مشتقة'), tex`yy'''` + ', ' + tex`2yy'`], [t('y inside a function', 'الـ y جوه دالة'), tex`e^y` + ', ' + tex`\sin y` + ', ' + tex`\ln y`]]} />
          ${ex(t('What does not matter', 'اللي مش بيفرق'), [t('Powers and functions of <b>x</b>. These are all allowed in a linear DE:', 'أسس ودوال الـ <b>x</b>. دول كلهم مسموحين في الـ linear:'), texd`x^2y',\qquad y\sin x,\qquad e^xy''`], true)}
          <${Talk} who="lens">${X('I am only strict with <b>y</b>. x can do whatever it wants.', 'أنا شديد على الـ <b>y</b> بس. الـ x تعمل اللي هي عايزاه.')}</${Talk}>
          <${Hand}>${t('sin x is fine. sin y is not.', 'الـ sin x عادي، والـ sin y لأ.')}</${Hand}>`),

        fig('la-linear', 'Test every term twice', 'اختبر كل حد مرتين'),

        page(html`
          <${H2}>${t('The lecture\'s five equations', 'المعادلات الخمسة في المحاضرة')}</${H2}>
          <${TB} head=${true} cols="1.25fr 1fr" rows=${[[t('equation', 'المعادلة'), t('verdict and reason', 'الحكم والسبب')],
            [tex`\frac{d^2y}{dx^2}+y=0`, t('<span><b>Linear:</b> first degree, constant coefficients</span>', '<span>الحكم <b>linear</b>: درجة أولى ومعاملات ثابتة</span>')],
            [tex`(y''')^2+(y'')^5` + ' ' + tex`+\,y^7=y`, t('<span><b>Nonlinear:</b> powers 2, 5 and 7</span>', '<span>الحكم <b>nonlinear</b>: أسس 2 و 5 و 7</span>')],
            [tex`yy'''+xy''` + ' ' + tex`+\,x^2y'=y`, t('<span><b>Nonlinear:</b> the coefficient of ' + tex`y'''` + ' is y</span>', '<span>الحكم <b>nonlinear</b>: معامل ' + tex`y'''` + ' هو y</span>')],
            [tex`y'''+xy''` + ' ' + tex`+\,x^2y'=y`, t('<span><b>Linear:</b> first degree, coefficients in x only</span>', '<span>الحكم <b>linear</b>: درجة أولى ومعاملات في x بس</span>')],
            [tex`y'''+xy''` + ' ' + tex`+\,x^2y'=e^y`, t('<span><b>Nonlinear:</b> ' + tex`e^y` + ' is not of first degree in y</span>', '<span>الحكم <b>nonlinear</b>: ' + tex`e^y` + ' مش درجة أولى في y</span>')]]} />
          <${P} small=${true}>${X('The last three differ in <b>one place only</b>: a y as a coefficient, a normal y, a y inside a function.', 'آخر تلاتة الفرق بينهم في <b>حتة واحدة</b>: y معامل، و y عادية، و y جوه دالة.')}</${P}>`),

        page(html`
          <${H2}>${t('Two equations of the first slide', 'معادلتين من أول سلايد')}</${H2}>
          ${ex(t('Linear', 'دي linear'), [texd`x\frac{dy}{dx}+2y\sin x=y\cos x`, t('The coefficients are x and ' + tex`2\sin x-\cos x` + ': x only.', 'المعاملات x و ' + tex`2\sin x-\cos x` + '، يعني x بس.')], true)}
          ${exam(rq('r-7y', 2, /^TheDE7d3y/), t('And this one? (lecture)', 'طب ودي؟ (المحاضرة)'))}
          <${Hand}>${t('y times a derivative. Always suspicious.', 'الـ y مضروبة في مشتقة، دايمًا شك فيها.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('<b>L</b> linear, <b>N</b> nonlinear. (Our mix of the course\'s terms.)', 'الحرف <b>L</b> يعني linear، و <b>N</b> يعني nonlinear. (تجميعة من عندنا.)')}
          <${Sort} id="s-lin" bins=${[['L', 'linear'], ['N', 'nonlinear']]} items=${[[tex`y'-xy=4`, 0], [tex`y'+y^2=5x`, 1], [tex`y''+xy=\sin x`, 0], [tex`y''+\sin y=0`, 1], [tex`x^2y''+y'\sin x=e^xy`, 0], [tex`yy''+y'=x`, 1], [tex`y''+(y')^2=x`, 1], [tex`y'=xy`, 0]]} /></${Box}>`),

        page(html`
          <${Box} kind="watch">${S('<b>Degree 1 does not mean linear.</b> ' + tex`y'''+xy''+x^2y'=e^y` + ' has degree 1 and is nonlinear. The opposite is true: a linear DE always has degree 1.', '<b>الدرجة 1 مش معناها linear.</b> المعادلة ' + tex`y'''+xy''+x^2y'=e^y` + ' درجتها 1 وهي nonlinear. لكن العكس صح: أي linear درجتها 1.')}</${Box}>
          <${Box} kind="pencil" title=${ours}>${own('r-d1', 2, /^Anequationthathasdegree1/)}</${Box}>
          ${ex(t('Linear means you can write it like this', 'معنى linear إنك تعرف تكتبها كده'), [t('Take ' + tex`x\,dy=(3y+x^2)dx` + '. Divide by dx and move <b>only</b> the y term:', 'خد ' + tex`x\,dy=(3y+x^2)dx` + '. اقسم على dx وانقل حد الـ y <b>بس</b>:'), texd`x\frac{dy}{dx}-3y=x^2`, t('So ' + tex`a_1=x` + ', ' + tex`a_0=-3` + ', ' + tex`f(x)=x^2` + '. (Our example.)', 'يعني ' + tex`a_1=x` + ' و ' + tex`a_0=-3` + ' و ' + tex`f(x)=x^2` + '. (مثال من عندنا.)')], true)}`),

        page(html`
          <${H1}>${t('Fifth label: homogeneous?', 'خامس اسم: homogeneous؟')}</${H1}>
          <${Def}>${X('In the linear form' + texd`a_n\frac{d^ny}{dx^n}+\dots+a_1\frac{dy}{dx}+a_0y=f(x)` + 'if ' + tex`f(x)=0` + ' the DE is <b>homogeneous</b>;<br/>if ' + tex`f(x)\ne0` + ' it is <b>non-homogeneous</b>.', 'في شكل الـ linear' + texd`a_n\frac{d^ny}{dx^n}+\dots+a_1\frac{dy}{dx}+a_0y=f(x)` + 'لو ' + tex`f(x)=0` + ' تبقى <b>homogeneous</b><br/>ولو ' + tex`f(x)\ne0` + ' تبقى <b>non-homogeneous</b>.')}</${Def}>
          ${ex(t('First collect every y on the left', 'الأول هات كل الـ y على الشمال'), [t(tex`y'''+xy''+x^2y'=y` + ' looks as if its right side is not zero. But', 'المعادلة ' + tex`y'''+xy''+x^2y'=y` + ' شكل يمينها مش صفر. بس'), texd`y'''+xy''+x^2y'-y=0`, t('so ' + tex`f(x)=0` + ': <b>homogeneous</b>.', 'يبقى ' + tex`f(x)=0` + ' وهي <b>homogeneous</b>.')], true)}
          <${P} small=${true}>${X('<b>Non-homogeneous:</b> ' + tex`y'-xy=4` + ' has ' + tex`f(x)=4` + ', and ' + tex`\frac{d^2y}{dx^2}+xy=\sin x` + ' has ' + tex`f(x)=\sin x` + '.', 'أمثلة <b>non-homogeneous</b>: ' + tex`y'-xy=4` + ' فيها ' + tex`f(x)=4` + '، و ' + tex`\frac{d^2y}{dx^2}+xy=\sin x` + ' فيها ' + tex`f(x)=\sin x` + '.')}</${P}>`, t('Homogeneous or not', 'هل هي homogeneous')),

        fig('la-moveleft', 'Move every y left, then look', 'انقل كل الـ y شمال وبعدين بص'),

        page(html`
          <${Box} kind="watch">${S('This label is for <b>linear</b> DEs only. For a nonlinear DE write only "nonlinear".', 'الاسم ده للـ <b>linear</b> بس. لو المعادلة nonlinear اكتب nonlinear وخلاص.')}</${Box}>
          <${Dumb} qa=${A ? [['سمعت إن homogeneous ليها معنى تاني؟', 'أيوه. محاضرة 2 بتستخدمها لمعادلات الرتبة الأولى بمعنى <b>مختلف</b>: دالة في ' + tex`\frac yx` + '. شوف السؤال عن أنهي واحدة.'], ['لو اليمين فيه y و x مع بعض؟', 'انقل حد الـ y بس. في ' + tex`y'=xy+x` + ' بعد النقل ' + tex`y'-xy=x` + '، يبقى ' + tex`f(x)=x` + ' وهي non-homogeneous.']] : [['I heard that homogeneous has another meaning?', 'Yes. Lecture 2 uses it for first order DEs with a <b>different</b> meaning: a function of ' + tex`\frac yx` + '. Look at which one the question is about.'], ['What if the right side has a y term and an x term?', 'Move only the y term. ' + tex`y'=xy+x` + ' becomes ' + tex`y'-xy=x` + ', so ' + tex`f(x)=x` + ' and it is non-homogeneous.']]} />
          <${Hand} arrow="right">${t('All five labels are ready. Now the sheet!', 'الخمس أسامي جاهزين. يلا على الشيت!')}</${Hand}>`),

        page(html`
          <${H1}>${t('Sheet 1: five questions in order', 'شيت 1: خمس أسئلة بالترتيب')}</${H1}>
          <${OL} items=${A ? ['<b>النوع:</b> d ولا ' + tex`\partial` + '؟', '<b>الرتبة:</b> أعلى مشتقة.', '<b>الدرجة:</b> الأس اللي عليها.', '<b>الـ linear:</b> الخاصيتين متحققين؟', '<b>لو linear بس:</b> هل ' + tex`f(x)=0` + ' بعد ما تنقل كل الـ y شمال؟'] : ['<b>Type:</b> d or ' + tex`\partial` + '?', '<b>Order:</b> the highest derivative.', '<b>Degree:</b> its exponent.', '<b>Linear?</b> Do both properties hold?', '<b>Only if linear:</b> is ' + tex`f(x)=0` + ' after moving all y terms to the left?']} />
          ${ex(b('(i)') + ' ' + tex`dy+xy\,dx=0`, [t('Divide by dx:', 'اقسم على dx:'), texd`\frac{dy}{dx}+xy=0`, t('Coefficients 1 and x, right side 0: order 1, degree 1, <b>linear, homogeneous</b>.', 'المعاملات 1 و x واليمين صفر: رتبة 1 ودرجة 1 و <b>linear</b> و <b>homogeneous</b>.')], true)}
          <${P} small=${true}>${X('All of Sheet 1 are <b>ODEs</b>: every derivative is with respect to x only.', 'كل معادلات شيت 1 <b>ODE</b>، لأن كل المشتقات بالنسبة لـ x بس.')}</${P}>`, t('Sheet 1 solved', 'حل شيت 1')),

        page(html`
          ${ex(b('(ii)') + ' ' + tex`(1+x^2)dx+2x\sin x\,dy=x^2`, [t('The right side is printed without dx. Read it as ' + tex`x^2dx` + ' ‡.', 'اليمين مطبوع من غير dx. نقراه ' + tex`x^2dx` + ' ‡.'), texd`2x\sin x\,\frac{dy}{dx}=x^2-1-x^2=-1`, t('Linear (' + tex`2x\sin x` + ' has x only), <b>non-homogeneous</b>.', 'هي linear لأن ' + tex`2x\sin x` + ' فيها x بس، و <b>non-homogeneous</b>.')], true)}
          ${ex(b('(vi)') + ' ' + tex`y'''+xy''+x^2y'=y`, [t('<b>Homogeneous</b> after moving y. The common wrong answer is "non-homogeneous", because the y was left on the right.', 'بعد نقل y تبقى <b>homogeneous</b>. والغلطة المشهورة إنك تسيب الـ y على اليمين وتقول non-homogeneous.')], true)}
          ${ex(b('(x)') + ' ' + tex`y^2(y'''+y''+xy')=\sin^2x`, [t('Expand: the coefficients are ' + tex`y^2,\ y^2,\ xy^2` + '. They contain y: <b>nonlinear</b>. The power 2 is on y, so the degree is still <b>1</b>.', 'فك القوس: المعاملات ' + tex`y^2,\ y^2,\ xy^2` + ' وفيها y، يبقى <b>nonlinear</b>. والتربيع على y مش على المشتقة، يبقى الدرجة لسه <b>1</b>.')], true)}`),

        fig('la-classify', 'Do the whole sheet here', 'حل الشيت كله هنا'),

        page(html`
          <${H2}>${t('Sheet 1, all the answers', 'شيت 1، كل الإجابات')}</${H2}>
          <${TB} head=${true} cols="1fr auto auto 104px" rows=${[[t('equation', 'المعادلة'), t('ord', 'رتبة'), t('deg', 'درجة'), 'linear?'],
            ['i. ' + tex`dy+xy\,dx=0`, '1', '1', 'linear, hom.'], ['ii. ' + tex`(1+x^2)dx` + ' ' + tex`+\,2x\sin x\,dy=x^2`, '1', '1', 'linear, non-hom.'], ['iii, ix. ' + tex`(y''')^2` + ' ' + tex`+\,(y'')^5+y^7=y`, '3', '2', 'nonlinear'], ['iv. ' + tex`yy'''+xy''` + ' ' + tex`+\,x^2y'=y`, '3', '1', 'nonlinear'], ['v. ' + tex`y'''+xy''` + ' ' + tex`+\,x^2y'=e^y`, '3', '1', 'nonlinear'], ['vi. ' + tex`y'''+xy''` + ' ' + tex`+\,x^2y'=y`, '3', '1', 'linear, hom.'], ['vii. ' + tex`y''+y=0`, '2', '1', 'linear, hom.'], ['viii. ' + tex`(y'')^5+y=0`, '2', '5', 'nonlinear'], ['x. ' + tex`y^2(y'''+y''+xy')` + ' ' + tex`=\sin^2x`, '3', '1', 'nonlinear']].map((r, i) => i ? ['<span>' + r[0] + '</span>', r[1], r[2], '<bdi dir="ltr">' + r[3] + '</bdi>'] : r)} />`),

        page(html`${exam(rq('r-s1', 2, /^ClassifytheDE:dy\+xydx/, /^ClassifytheDE:\(1\+x2\)dx/), fromSheet)}`),
        page(html`${exam(rq('r-s2', 2, /^ClassifytheDE:yy‴/, /^ClassifytheDE:y‴\+xy″\+x2y′=ey$/), fromSheet)}`),
        page(html`${exam(rq('r-s3', 2, /^ClassifytheDE:y‴\+xy″\+x2y′=y$/, /^ClassifytheDE:d2ydx2/), fromSheet)}`),
        page(html`${exam(rq('r-s4', 2, /^ClassifytheDE:\(d2ydx2\)5/, /^ClassifytheDE:y2\(/), fromSheet)}`),

        page(html`
          <${H2}>${t('Sheet 2, the exams, the section', 'من شيت 2 والامتحانات والسكشن')}</${H2}>
          <${TB} head=${true} cols="1.7fr auto auto 1fr" rows=${[[t('equation', 'المعادلة'), t('ord', 'رتبة'), t('deg', 'درجة'), 'linear?'],
            [tex`\frac{dy}{dx}+y^2=5x`, '1', '1', 'nonlinear'], [tex`\frac{d^2y}{dx^2}+xy=\sin x`, '2', '1', 'linear, non-hom.'], [tex`\frac{d^8y}{dx^8}+y=0`, '8', '1', 'linear, hom.'], [tex`\left(\frac{d^4y}{dx^4}\right)^2` + ' ' + tex`+\,(y'')^7+y^9=y`, '4', '2', 'nonlinear'], [tex`\frac{dy}{dx}=xy`, '1', '1', 'linear, hom.'], [tex`y'-xy=4`, '1', '1', 'linear, non-hom.'], [tex`(x\sin y)dx` + ' ' + tex`+\,(x+y\cos x)dy=0`, '1', '1', 'nonlinear']].map((r, i) => i ? ['<span>' + r[0] + '</span>', r[1], r[2], '<bdi dir="ltr">' + r[3] + '</bdi>'] : r)} />
          <${P} small=${true}>${X('‡ Sheet 2 prints the first two under "Solve the DE", but the methods of this course do not solve them. In the last one ' + tex`\sin y` + ' and y·dy break it.', '‡ شيت 2 كاتب أول اتنين تحت "Solve the DE"، بس طرق المادة مش بتحلهم. وفي آخر واحدة اللي كسرها ' + tex`\sin y` + ' و y في dy.')}</${P}>`, t('More practice', 'تدريب زيادة')),

        page(html`${exam(rq('r-sh2', 2, /^TheDEdydx\+y2=5xis/, /^TheDEd2ydx2\+xy=sinxis/), fromSheet)}`),

        page(html`
          <${Box} kind="pencil">${S('Match every equation with its full name.', 'وصّل كل معادلة باسمها الكامل.')}
          <${Gap} h=${6} /><${Match} id="m-name" left=${[tex`(y'')^5+y=0`, tex`y'-xy=4`, tex`y'=xy`, tex`\frac{d^4y}{dx^4}+y=0`]} right=${['order 4, linear, homogeneous', 'order 1, linear, homogeneous', 'order 2, degree 5, nonlinear', 'order 1, linear, non-homogeneous']} answer=${[2, 3, 1, 0]} /></${Box}>
          <${Hand}>${t('Always: type, order, degree, linear, homogeneous.', 'دايمًا: النوع، الرتبة، الدرجة، linear، homogeneous.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Write it like this', 'اكتبها كده')}</${H2}>
          <${P} small=${true}>${X('Two definition questions, with answers in the lecture\'s words. (The questions are ours.)', 'سؤالين تعريفات، والإجابة بكلام المحاضرة. (الأسئلة من عندنا.)')}</${P}>
          <${Box} kind="pencil" title=${t('1. What are an ODE and a PDE?', '1. يعني إيه ODE و PDE؟')}><${Reveal} id="v-1"><p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>${T('A <b>DE</b> is an equation that involves ordinary or partial derivatives. An <b>ODE</b> involves ordinary derivatives and has one independent variable. A <b>PDE</b> involves partial derivatives and has two or more independent variables.')}</p></${Reveal}></${Box}>
          <${Box} kind="pencil" title=${t('2. The two properties of a linear ODE?', '2. إيه خاصيتين الـ linear ODE؟')}><${Reveal} id="v-2"><p className="hf-p small" dir="ltr" style=${{ textAlign: 'left' }}>${T('(1) y and all its derivatives are of the <b>first degree</b>. (2) All the coefficients are functions of the independent variable <b>x only</b>, or constants. It is <b>homogeneous</b> if f(x) = 0 and <b>non-homogeneous</b> if f(x) is not 0.')}</p></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}</${H1}>
          <${TB} head=${true} cols="1fr auto" rows=${[[t('question', 'السؤال'), t('answer', 'الإجابة')], ['<span>' + t('order of ', 'رتبة ') + tex`\frac{d^ny}{dx^n}+y=0` + t(', a new n every year (8, 5, 4, 2)', '، و n بتتغير كل سنة (8 و 5 و 4 و 2)') + '</span>', 'n'], ['<span>' + t('degree of ', 'درجة ') + tex`(y''')^2+(y'')^5+y^7=y` + '</span>', '2'], ['<span>' + t('degree with the powers 2, 7 and 9', 'الدرجة لما الأسس 2 و 7 و 9') + '</span>', '2'], ['<span>' + t('type of ', 'نوع ') + tex`M\,dx+N\,dy=0` + '</span>', 'ODE'], ['<span>' + t('ordinary derivatives: called?', 'المشتقات العادية اسمها إيه؟') + '</span>', 'ODE'], ['<span>' + t('which one is first order?', 'أنهي واحدة رتبة أولى؟') + '</span>', tex`\frac{dy}{dx}=xy`], ['<span>' + tex`(y'')^5+y=0` + t(' is order 2', ' رتبتها 2') + '</span>', t('true', 'صح')]]} />
          <${P} small=${true}>${X('No paper we have asks linear or nonlinear directly. But it is the whole of Sheet 1, so know it.', 'مفيش امتحان معانا سأل عن linear مباشرة. بس شيت 1 كله عليها، فاعرفها كويس.')}</${P}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${Bullets} items=${A ? [
          'الـ <b>DE</b> معادلة فيها مشتقات. <b>ODE</b> متغير مستقل واحد (حرف d)، و <b>PDE</b> اتنين أو أكتر (حرف ∂).',
          '<b>الحل</b> دالة بتحقق المعادلة لكل x. الـ <b>explicit</b> فيه y لوحدها، والـ <b>implicit</b> فيه y متداخلة.',
          '<b>اتأكد</b> من أي حل: اشتق وعوّض وقارن.',
          'الـ <b>order</b> أعلى مشتقة. والـ <b>degree</b> الأس اللي على أعلى مشتقة بس.',
          'الـ <b>linear</b>: الـ y ومشتقاتها درجة أولى، والمعاملات في x بس أو ثوابت.',
          'بيكسرها: ' + tex`y^7` + ' و ' + tex`yy'''` + ' و ' + tex`e^y` + ' و ' + tex`\sin y` + '.',
          'أي linear درجتها 1، بس مش كل درجة 1 تبقى linear.',
          'الـ <b>homogeneous</b>: بعد نقل كل الـ y شمال، ' + tex`f(x)=0` + '.'
        ] : [
          'A <b>DE</b> is an equation with derivatives. <b>ODE</b>: one independent variable (d). <b>PDE</b>: two or more (∂).',
          'A <b>solution</b> is a function that satisfies the DE for every x. <b>Explicit</b>: y alone. <b>Implicit</b>: y mixed with x.',
          '<b>Check</b> any solution: differentiate, substitute, compare.',
          '<b>Order</b>: the highest derivative. <b>Degree</b>: the exponent on the highest derivative only.',
          '<b>Linear</b>: y and its derivatives of first degree, coefficients in x only or constants.',
          'Breakers: ' + tex`y^7` + ', ' + tex`yy'''` + ', ' + tex`e^y` + ', ' + tex`\sin y` + '.',
          'Every linear DE has degree 1, but degree 1 does not mean linear.',
          '<b>Homogeneous</b>: after moving every y left, ' + tex`f(x)=0` + '.'
        ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <${Grow} />
          <div className="hf-end">
            <${H1}>${t('You can name any equation now', 'بقيت تعرف تسمّي أي معادلة')}</${H1}>
            <${P}>${X('Next chapter: we finally <b>solve</b> one. y goes to one side, x to the other, and we integrate.', 'الفصل الجاي هنحل بجد: الـ y في ناحية والـ x في ناحية، ونكامل.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Quiz me on Lecture 1', 'امتحنّي في محاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Flashcards', 'الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>
          <${Grow} />`)
      ];
    }
  };
})();
