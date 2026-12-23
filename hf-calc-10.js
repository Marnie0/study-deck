// Head First chapter for Calculus Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Differential Equations: what a DE is, explicit and implicit solutions, type, order, degree, linearity, homogeneous, separable equations, the separation method,
// initial-value problems, factoring first, the constant of ln|y|. Every fact, example and number comes from the lecture's notes; analogies and drills marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.calc = H.chapters.calc || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-calc10')) {
    const s = document.createElement('style'); s.id = 'hf-css-calc10';
    s.textContent = `
.hfb .hfp math.tml-display{ margin:.28em 0; overflow:hidden; } .hfb .hfp .mw-d{ margin:.2em 0; line-height:1.9; }
.hfb .hfp math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.32em; } .hfb .hfp .hf-mcq math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; } .hfb .hfp .hf-calc10-rp .w math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.1em; } .hfb .hfp .hf-calc10-sh math:has(mfrac):not(.tml-display):not(.mw-d math):not(.fig math){ font-size:1.16em; }
.hfb .hf-calc10-ex{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 10px 6px; background:var(--paper); }
.hfb .hf-calc10-ex.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 26%, transparent); }
.hfb .hf-calc10-ex > b.t{ display:block; font:800 13.5px/1.25 var(--body); color:var(--hf-k); margin-bottom:2px; }
.hfb .hf-calc10-ex > p{ margin:0; font-size:14px; line-height:1.4; color:var(--ink); } .hf-ar .hf-calc10-ex > p, .hf-ar .hf-calc10-ex > b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-calc10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-calc10-tb > span{ padding:4px 8px; font-size:13.8px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; display:flex; align-items:center; }
.hfb .hf-calc10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-calc10-tb > span.k{ background:var(--hf-grey); font-weight:600; }
.hf-ar .hf-calc10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-calc10-ol{ display:grid; gap:4px; margin:0; padding:0; list-style:none; counter-reset:c10; }
.hfb .hf-calc10-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.38; color:var(--ink); counter-increment:c10; }
.hfb .hf-calc10-ol li::before{ content:counter(c10); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-calc10-ol li{ padding-left:0; padding-right:26px; line-height:1.58; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-calc10-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-calc10-rp{ display:grid; gap:4px; direction:ltr; }
.hfb .hf-calc10-rp .q{ margin:0; font:600 13.8px/1.35 var(--body); color:var(--ink); } .hfb .hf-calc10-rp .q small{ font:600 12.5px/1 var(--body); color:var(--graphite); }
.hfb .hf-calc10-rp .os{ display:grid; gap:4px; margin-top:3px; }
.hfb .hf-calc10-rp .tf{ display:grid; grid-template-columns:minmax(0,1fr) 112px; gap:8px; align-items:center; } .hfb .hf-calc10-rp .tf .os{ margin:0; }
.hfb .hf-calc10-rp .os button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 4px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:center; }
.hfb .hf-calc10-rp .os button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 13%, var(--paper)); } .hfb .hf-calc10-rp .os button.no{ border-color:var(--hf-red); background:color-mix(in srgb, var(--hf-red) 11%, var(--paper)); }
.hfb .hf-calc10-rp .w{ margin:0; min-height:50px; border-left:3px solid var(--hf-k); padding-left:9px; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hf-ar .hf-calc10-rp .w[dir=rtl]{ border-left:0; padding-left:0; border-right:3px solid var(--hf-k); padding-right:9px; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-calc10-svg text{ direction:ltr; unicode-bidi:isolate; }
.hfb .hf-calc10-svg{ display:block; width:100%; height:auto; } .hfb .hf-calc10-svg text{ fill:var(--ink); font:600 14.5px var(--body); }
.hfb .hf-calc10-svg .c{ fill:none; stroke:var(--hf-k); stroke-width:3; } .hfb .hf-calc10-svg .l{ fill:none; stroke:var(--hf-red); stroke-width:2.4; } .hfb .hf-calc10-svg .g{ fill:none; stroke:var(--graphite); stroke-width:1.3; }
`;
    document.head.appendChild(s);
  }

  const strip = s => String(s == null ? '' : s).replace(/<[^>]+>/g, '');
  const noref = s => String(s).replace(/\s*\(L\d[^()]*\)\s*$/, '');
  const Ex = ({ t, k, children }) => html`<div className=${'hf-calc10-ex hf-in' + (k ? ' k' : '')}>${t && html`<b className="t">${T(t)}</b>`}${[].concat(children).filter(Boolean).map((x, i) => html`<p key=${i}>${typeof x === 'string' ? T(x) : x}</p>`)}</div>`;
  const TB = ({ cols, rows, head }) => html`<div className="hf-calc10-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
  const OL = ({ items }) => html`<ol className="hf-calc10-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;

  // several short questions on one page: every one is answered on its own, and the reason of the last tap is shown below
  function Rapid({ id, qs, cols = 4 }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null);
    const why = last == null ? null : ar && qs[last][1] ? qs[last][1][p[last]] : qs[last][0].o[p[last]][1];
    return html`<div className="hf-calc10-rp hf-in">${qs.map(([q], i) => html`<div key=${i} className=${q.o.length === 2 ? 'tf' : ''}><p className="q">${T((i + 1) + '. ' + q.q)} <small>${strip(q.src)}</small></p>
        <div className="os" style=${{ gridTemplateColumns: `repeat(${q.o.length === 2 ? 2 : [].concat(cols)[i] || [].concat(cols)[0]}, minmax(0,1fr))` }}>${q.o.map((o, j) => html`<button key=${j} className=${p[i] == null ? '' : j === q.a ? 'ok' : j === p[i] ? 'no' : ''} aria-pressed=${String(p[i] === j)} onClick=${() => { if (p[i] == null) setP(Object.assign({}, p, { [i]: j })); setLast(i); }}>${T(o[0])}</button>`)}</div></div>`)}
      <p className="w" dir=${ar ? 'rtl' : 'ltr'}>${why ? T((ar ? 'سؤال ' : 'Question ') + (last + 1) + ': ' + noref(why)) : ar ? 'اختار إجابة، والسبب هيظهر هنا.' : 'Pick an answer and the reason appears here.'}</p></div>`;
  }

  H.chapters.calc[10] = {
    title: 'Differential Equations', kicker: 'Chapter 10', run: 'order, degree, separation',
    ar: { title: 'المعادلات التفاضلية', kicker: 'الفصل 10', run: 'الـ order والـ degree والـ separation' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.calc && window.AR.calc.lectures && window.AR.calc.lectures[10]) || {};
      // the quiz and the extra questions of the lecture in one list, each with its Arabic reasons
      const pool = lec.quiz.map((q, i) => [q, (arL.quiz || [])[i]]).concat((lec.extra || []).map((q, i) => [q, (arL.extra || [])[i]]));
      const norm = s => strip(s).replace(/[\s\u2061]+/g, '');   // the pattern sees the text without spaces and tags
      const get = re => { const g = pool.find(([q]) => re.test(norm(q.q))); if (!g) return null; const [q, why] = g; return [Object.assign({}, q, { o: q.o.map(o => [o[0], noref(o[1])]) }), why && why.map(noref)]; };
      const mq = (id, re) => { const g = get(re); return g && html`<${MCQ} id=${id} q=${g[0]} why=${g[1]} />`; };
      const rq = (id, cols, ...res) => html`<${Rapid} id=${id} cols=${cols} qs=${res.map(get).filter(Boolean)} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ex = (tt, lines, k) => html`<${Ex} t=${tt} k=${k}>${lines}</${Ex}>`;
      const exam = (el, title) => html`<${Box} kind="exam" title=${title}>${el}</${Box}>`;
      const fromLec = t('From the lecture', 'من أمثلة المحاضرة'), ours = t('Practice questions', 'أسئلة تدريب'), fromFinal = t('Mathematics II final 2022/2023', 'فاينال Mathematics II سنة 2022/2023');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Someone tells you only this about a number of bacteria: "the more there are, the faster they grow". Can you find <b>how many</b> there are at any time?', 'حد قالك عن عدد بكتيريا معلومة واحدة بس: "كل ما تزيد، بتزيد أسرع". تقدر تعرف <b>عددها كام</b> في أي وقت؟')}</${Box}>
          <${P} small=${true}>${X('Yes. That sentence is an equation with a <b>derivative</b> in it, and this chapter finds the function behind it. (Our own example.)', 'أيوه. الجملة دي معادلة فيها <b>مشتقة</b>، والفصل ده بيجيب الدالة اللي وراها. (مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are traps.', '<b>خلّي بالك!</b> دي الفخاخ.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A misprint in the slides, corrected, or a true step the slides do not write.', 'غلطة مطبوعة في السلايدز واتصلّحت، أو خطوة صح السلايدز ماكتبتهاش.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('You need the integrals of Lectures 7 and 9. Keep them near.', 'هتحتاج تكاملات محاضرة 7 و 9. خليها جنبك.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>المعادلات التفاضلية` : html`Chapter ten<br/>Differential equations`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Unknown Is a Function', 'المجهول هنا دالة')}</${H1}></div>
          <${Talk} who="dev">${X('Solve for x, right? Like always.', 'نجيب x، صح؟ زي كل مرة.')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('No. This time you are looking for <b>me</b>, the whole curve. You only know something about my slope.', 'لأ. المرة دي بتدوّر عليا <b>أنا</b>، المنحنى كله. وكل اللي تعرفه حاجة عن ميلي.')}</${Talk}>
          <${P}>${X('First we learn to <b>name</b> an equation: its type, order, degree and linearity. Then we <b>solve</b> one kind, the separable one.', 'الأول هنتعلم <b>نسمّي</b> المعادلة: نوعها والـ order والـ degree والـ linearity. وبعدها <b>نحل</b> نوع واحد: الـ separable.')}</${P}>
          <${Hand} arrow="right">${t('One method only. That is all the lecture teaches.', 'طريقة حل واحدة بس. ده كل اللي في المحاضرة.')}</${Hand}>`, t('What a DE is', 'يعني إيه DE')),

        page(html`
          <${H1}>${t('An equation with derivatives', 'معادلة فيها مشتقات')}</${H1}>
          <${Def}>${X('A <b>differential equation (DE)</b> is an equation that involves <b>ordinary or partial derivatives</b>.', 'الـ <b>differential equation (DE)</b> معادلة فيها <b>مشتقات</b>، سواء ordinary أو partial.')}</${Def}>
          ${ex(t('ODE: ordinary derivatives', 'الـ ODE: مشتقات عادية (ordinary)'), [texd`x\frac{dy}{dx}+2y\sin x=y\cos x`, texd`7\frac{d^3y}{dx^3}+2y\frac{dy}{dx}=4y\ln x`], true)}
          ${ex(t('PDE: partial derivatives', 'الـ PDE: مشتقات جزئية (partial)'), [texd`\frac{\partial u}{\partial x}+\frac{\partial u}{\partial y}=x^2+y^2`], true)}
          <${Hand}>${t('Straight d: ordinary. Curly ∂: partial.', 'حرف d عادي: ordinary. ورمز ∂ الملفوف: partial.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Three marks, three derivatives', 'الشرط بتعدّ المشتقات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${[[tex`y'`, tex`\frac{dy}{dx}`], [tex`y''`, tex`\frac{d^2y}{dx^2}`], [tex`y'''`, tex`\frac{d^3y}{dx^3}`], [tex`x`, t('the <b>independent</b> variable', 'المتغير <b>المستقل</b> (independent)')], [tex`y`, t('the <b>dependent</b> variable: the function we look for', 'المتغير <b>التابع</b> (dependent): الدالة اللي بندوّر عليها')]]} />
          <${Box} kind="relax">${S('An old copy of this file is titled "Math 2"; the copy in the class Drive now (Lec 8) says only "Math". <b>No Calculus paper we have asked it</b>. It came in the Mathematics II final 2022/2023, and no sheet covers it. All the doctors\' examples here are the lecture\'s own.', 'فيه نسخة قديمة من الملف مكتوب عليها "Math 2"، والنسخة اللي على درايف الدفعة دلوقتي (Lec 8) مكتوب عليها "Math" بس. <b>ولا امتحان Calculus من اللي عندنا سأل فيها</b>. جت في فاينال Mathematics II سنة <bdi dir="ltr">2022/2023</bdi>، ومفيش شيت عليها. فأمثلة الدكاترة هنا كلها من المحاضرة نفسها.')}</${Box}>`),

        page(html`
          <${H1}>${t('What does "solve" mean?', 'يعني إيه "نحل"؟')}</${H1}>
          <${Def}>${X('<b>To solve a DE</b> is to find a function ' + tex`y=f(x)` + ' that <b>satisfies</b> the given DE: put it in, and both sides become equal.', '<b>حل الـ DE</b> معناه تلاقي دالة ' + tex`y=f(x)` + ' <b>تحقق</b> المعادلة: تعوّض بيها، فالطرفين يطلعوا متساويين.')}</${Def}>
          ${ex(t('Lecture: is ' + tex`y=2\sin x` + ' a solution of ' + tex`y''+y=0` + '?', 'المحاضرة: هل ' + tex`y=2\sin x` + ' حل لـ ' + tex`y''+y=0` + '؟'), [texd`y'=2\cos x`, texd`y''=-2\sin x`, texd`y''+y=-2\sin x+2\sin x=0`, t('Yes, for every x.', 'أيوه، ولكل قيم x.')], true)}`, t('Solutions', 'الحلول')),

        page(html`<${Fig} name="ca-de-check" head=${t('Put it in and look', 'عوّض وبص')} />`),

        page(html`${exam(rq('r-sat', [2, 1], /^Whichfunctionsatisfies/, /^Forwhichvaluesofk/), t('Check yourself', 'اختبر نفسك'))}`),

        page(html`
          <${H2}>${t('When y is not alone', 'لما y ماتبقاش لوحدها')}</${H2}>
          <${Def}>${X('<b>Explicit solution:</b> y stands <b>alone</b> on one side, as in ' + tex`y=2\sin x` + '.', 'الـ <b>explicit solution</b>: الـ y <b>لوحدها</b> في طرف، زي ' + tex`y=2\sin x` + '.')}</${Def}>
          <${Def}>${X('<b>Implicit solution:</b> a <b>relation</b> between x and y, where y is not alone.', 'الـ <b>implicit solution</b>: <b>علاقة</b> بين x و y، والـ y مش لوحدها.')}</${Def}>
          ${ex(t('Lecture example', 'مثال المحاضرة'), [t('The equation', 'المعادلة:'), texd`x\frac{dy}{dx}=y+xe^{y/x}`, t('has the solution', 'حلها:'), texd`\ln x+e^{-y/x}+5=0`], true)}
          <${Box} kind="watch">${S('‡ Slide 26 prints ' + tex`e^{y/x}` + ' in this solution. The power must be <b>negative</b>. The printed form does not satisfy the equation.', '‡ سلايد 26 كاتبة ' + tex`e^{y/x}` + ' في الحل ده. الأس لازم يبقى <b>بالسالب</b>، لأن الشكل المطبوع مابيحققش المعادلة.')}</${Box}>`),

        page(html`
          <${H2}>${t('Checking an implicit solution ‡', 'مراجعة حل implicit ‡')}</${H2}>
          ${ex(t('1. Differentiate with respect to x', 'الخطوة 1: اشتق بالنسبة لـ x'), [texd`\frac1x-e^{-y/x}\cdot\frac{xy'-y}{x^2}=0`, t('The quotient rule gives the derivative of ' + tex`\frac yx` + '.', 'مشتقة ' + tex`\frac yx` + ' جت بالـ quotient rule.')], true)}
          ${ex(t('2. Multiply by ' + tex`x^2e^{y/x}`, 'الخطوة 2: اضرب في ' + tex`x^2e^{y/x}`), [texd`xe^{y/x}-(xy'-y)=0`])}
          ${ex(t('3. Tidy up', 'الخطوة 3: رتّب'), [texd`xy'=y+xe^{y/x}`, t('This is the given equation.', 'ودي هي المعادلة الأصلية.')], true)}
          <${Hand}>${t('You can always check your own answer like this. Do it in the exam!', 'تقدر دايمًا تراجع إجابتك كده. اعملها في الامتحان!')}</${Hand}>`),

        page(html`${exam(mq('q-imp', /^Whichrelationisanimplicit/), ours)}`),

        page(html`
          <${Fireside} sub=${t('Tonight: explicit and implicit. (Our own dialogue.)', 'الليلة: الـ explicit والـ implicit. (حوار من عندنا.)')} />
          <${Chat} names=${['Explicit', 'Implicit']} lines=${A ? [
            [0, 'أنا واضح: الـ y لوحدها. حط x وخد الإجابة.'], [1, 'وأنا علاقة. الـ x والـ y عايشين مع بعض.'],
            [0, 'يعني إنت حل ناقص؟'], [1, 'لأ، أنا حل كامل. اشتقني هتلاقي المعادلة رجعت.'],
            [0, 'طب ليه ماتعزلش y وتخلص؟'], [1, 'ساعات مستحيل، زي لما y تبقى بره الـ ln وجواه.'],
            [0, 'وساعتها نعمل إيه؟'], [1, '<b>بنقف</b>. الإجابة الـ implicit هي النهائية.']
          ] : [
            [0, 'I am clear: y is alone. Put x in, take the answer.'], [1, 'I am a relation. x and y live together.'],
            [0, 'So you are half a solution?'], [1, 'No, a full one. Differentiate me and the DE comes back.'],
            [0, 'Then why not get y alone?'], [1, 'Sometimes nobody can: y is outside the ln and inside it.'],
            [0, 'What do we do then?'], [1, 'We <b>stop</b>. The implicit answer is the final answer.']
          ]} />`),

        page(html`
          <${H1}>${t('Four labels for every DE', 'أربع بطاقات لأي DE')}</${H1}>
          <${OL} items=${A ? ['النوع (<b>type</b>): دي ODE ولا PDE؟', 'الـ <b>order</b>: أعلى مشتقة.', 'الـ <b>degree</b>: الأس اللي على أعلى مشتقة.', 'الـ <b>linearity</b>: هل هي linear ولا nonlinear؟'] : ['<b>Type:</b> ODE or PDE?', '<b>Order:</b> the highest derivative.', '<b>Degree:</b> the exponent of the highest derivative.', '<b>Linearity:</b> linear or nonlinear?']} />
          <${P} small=${true}>${X('The lecture numbers them (i), (ii), (iii), (iv).', 'المحاضرة مرقماهم <bdi dir="ltr">(i), (ii), (iii), (iv)</bdi>.')}</${P}>
          <${Def}>${X('<b>(i) Type.</b> According to the <b>number of independent variables</b>: one gives an <b>ordinary</b> DE (ODE), two or more give a <b>partial</b> DE (PDE).', '<b>النوع (i):</b> على حسب <b>عدد المتغيرات المستقلة</b>. واحد يبقى <b>ordinary</b> (ODE)، واتنين أو أكتر يبقى <b>partial</b> (PDE).')}</${Def}>
          <${Hand} arrow="right">${t('We take them one by one.', 'هناخدهم واحدة واحدة.')}</${Hand}>`, t('Type', 'النوع')),

        page(html`
          <${H2}>${t('Type: look at the symbol', 'النوع: بص على الرمز')}</${H2}>
          ${ex(t('Lecture examples: ODE', 'أمثلة المحاضرة: ODE'), [texd`\frac{d^2y}{dx^2}+y=0`, texd`(x\sin y)\,dx+(x+y\cos x)\,dy=0`], true)}
          ${ex(t('Lecture example: PDE', 'مثال المحاضرة: PDE'), [texd`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`], true)}
          <${Dumb} qa=${A ? [['التانية مافيهاش كسر dy/dx. ليه DE أصلًا؟', 'اقسم على dx هيظهر ' + tex`\frac{dy}{dx}` + '. والحرف d، يبقى ODE.']] : [['The second one has no dy/dx. Why is it a DE at all?', 'Divide by dx and ' + tex`\frac{dy}{dx}` + ' appears. The letter is d, so it is an ODE.']]} />`),
        page(html`
          <${H1}>${t('Order: how high?', 'الـ order: أعلى مشتقة كام؟')}</${H1}>
          <${Def}>${X('<b>(ii) Order</b> of the DE = the <b>highest derivative</b> in the given DE.', 'الـ <b>order</b> <bdi dir="ltr">(ii)</bdi> هو رقم <b>أعلى مشتقة</b> في المعادلة.')}</${Def}>
          <${TB} head=${true} cols="1fr auto" rows=${[[t('Lecture examples', 'أمثلة المحاضرة'), 'order'], [tex`\frac{d^2y}{dx^2}+y=0`, '2'], [tex`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`, '3'], [tex`\left(\frac{d^2y}{dx^2}\right)^5+y=0`, '2']]} />
          <${Talk} who="dev">${X('The last one has a 5. Is the order 5?', 'الأخيرة فيها 5. يبقى الـ order بـ 5؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No. The order counts <b>derivatives</b>, not powers. The 5 has another name.', 'لأ. الـ order بيعدّ <b>المشتقات</b> مش الأسس. والـ 5 ليها اسم تاني.')}</${Talk}>`, t('Order and degree', 'الـ order والـ degree')),

        page(html`
          <${H1}>${t('Degree: what power is on it?', 'الـ degree: عليها أس كام؟')}</${H1}>
          <${Def}>${X('<b>(iii) Degree</b> of the DE = the <b>highest exponent of the highest derivative</b> appearing in the DE.', 'الـ <b>degree</b> <bdi dir="ltr">(iii)</bdi> هو <b>أكبر أس لأعلى مشتقة</b> في المعادلة.')}</${Def}>
          <${TB} head=${true} cols="1fr auto" rows=${[[t('Lecture examples', 'أمثلة المحاضرة'), 'degree'], [tex`\left(\frac{d^2y}{dx^2}\right)^5+y=0`, '5'], [tex`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`, '1']]} />
          ${ex(t('And this one has degree 2', 'ودي الـ degree بتاعها 2'), [texd`\left(\frac{d^3y}{dx^3}\right)^2+\left(\frac{d^2y}{dx^2}\right)^5+y^7=y`], true)}
          <${Hand}>${t('First find the highest derivative. Then read its power.', 'هات أعلى مشتقة الأول. وبعدها اقرا الأس بتاعها.')}</${Hand}>`),

        page(html`<${Fig} name="ca-de-order" head=${t('The last bar, and its height', 'آخر عمود، وارتفاعه')} />`),

        page(html`
          <${H2}>${t('Why not 7? Why not 5?', 'ليه مش 7؟ وليه مش 5؟')}</${H2}>
          <${Box} kind="watch">${S('In ' + tex`(y''')^2+(y'')^5+y^7=y` + ' the 5 is on the <b>second</b> derivative and the 7 is on <b>y</b>. Only the power of the <b>third</b> derivative counts: 2.', 'في ' + tex`(y''')^2+(y'')^5+y^7=y` + ' الـ 5 على المشتقة <b>التانية</b>، والـ 7 على <b>y</b> نفسها. اللي يهمنا أس المشتقة <b>التالتة</b> بس، وهو 2.')}</${Box}>
          <${TB} head=${true} cols="1fr auto auto" rows=${[[t('Do not mix them', 'ماتلخبطش بينهم'), 'order', 'degree'], [tex`\frac{d^2y}{dx^2}` + t(': second derivative', ' مشتقة تانية'), '2', '1'], [tex`\left(\frac{dy}{dx}\right)^2` + t(': first, squared', ' أولى متربعة'), '1', '2']].map((r, i) => i && A ? ['<span dir="rtl">الـ ' + r[0] + '</span>', r[1], r[2]] : r)} />
          ${ex(t('A derivative under a root ‡: remove the root first', 'مشتقة تحت جذر ‡: شيل الجذر الأول'), [texd`y''=\sqrt{1+(y')^2}`, texd`(y'')^2=1+(y')^2`, t('Order 2, degree 2.', 'الـ order بـ 2 والـ degree بـ 2.')], true)}`),

        page(html`${exam(rq('r-od', [4, 4], /^TheorderoftheDE/, /^ThedegreeoftheDE/), fromLec)}`),
        page(html`${exam(rq('r-od3', [1], /^Theequation∂/), fromLec)}
          <${Hand}>${t('two variables under the ∂: partial', 'متغيرين تحت الـ ∂ يبقى partial')}</${Hand}>`),

        page(html`${exam(rq('r-od2', [2, 2, 2], /^Theorderanddegreeof\(y/, /^Theorderanddegreeofy/, /^WhetheraDE/), ours)}`),

        page(html`
          <${H1}>${t('The shape of a linear ODE', 'شكل الـ linear ODE')}</${H1}>
          <${P} small=${true}>${X('<b>(iv)</b> The nth order linear ODE takes the form:', 'التصنيف <bdi dir="ltr"><b>(iv)</b></bdi>: الـ linear ODE من الـ order رقم n شكلها كده:')}</${P}>
          <${Def}>${X(texd`a_n\frac{d^ny}{dx^n}+a_{n-1}\frac{d^{n-1}y}{dx^{n-1}}+\dots` + texd`\dots+a_1\frac{dy}{dx}+a_0y=f(x)`, texd`a_n\frac{d^ny}{dx^n}+a_{n-1}\frac{d^{n-1}y}{dx^{n-1}}+\dots` + texd`\dots+a_1\frac{dy}{dx}+a_0y=f(x)`)}</${Def}>
          <${P} small=${true}>${X('Read it as: (coefficient) times (y or a derivative), added up, equals something in x.', 'اقراها كده: (معامل) مضروب في (y أو مشتقة)، وكله مجموع، ويساوي حاجة في x.')}</${P}>
          <${Box} kind="watch">${S('‡ Slides 30 and 32 print the first term as ' + tex`\frac{d^ny}{dy^n}` + '. It must be ' + tex`\frac{d^ny}{dx^n}` + '.', '‡ سلايد 30 وسلايد 32 كاتبين أول حد ' + tex`\frac{d^ny}{dy^n}` + '، والصح ' + tex`\frac{d^ny}{dx^n}` + '.')}</${Box}>
          <${Hand}>${t('Our picture: a shopping list. Each item once, with a price.', 'تشبيه من عندنا: قايمة مشتريات، كل صنف مرة وجنبه سعره.')}</${Hand}>`, t('Linear or nonlinear', 'linear ولا nonlinear')),

        page(html`
          <${H2}>${t('The two properties: memorise', 'الخاصيتين: احفظهم')}</${H2}>
          <${OL} items=${A ? ['الـ y <b>وكل مشتقاتها</b> من <b>الدرجة الأولى</b>.', 'كل المعاملات ' + tex`a_n,a_{n-1},\dots,a_1` + ' و ' + tex`a_0` + ' دوال في المتغير المستقل <b>x بس، أو ثوابت</b>.'] : ['y and <b>all its derivatives</b> are of the <b>first degree</b>.', 'All the coefficients ' + tex`a_n,a_{n-1},\dots,a_1` + ' and ' + tex`a_0` + ' are functions of the independent variable <b>x only, or constants</b>.']} />
          <${Def}>${X('If the DE is not linear, it is said to be <b>nonlinear</b>. One broken property is enough.', 'لو الـ DE مش linear يبقى اسمها <b>nonlinear</b>. كفاية خاصية واحدة تتكسر.')}</${Def}>
          <${TB} head=${true} cols="1fr 1fr" rows=${[[t('Breaks it', 'بيكسرها'), t('Allowed', 'مسموح')], [t('a power on y or on a derivative: ', 'أس على y أو على مشتقة: ') + tex`y^7,\ (y'')^5`, t('a power of x: ', 'أس على x: ') + tex`x^2y'`], [t('y times a derivative: ', 'الـ y مضروبة في مشتقة: ') + tex`yy'''`, t('x times a derivative: ', 'الـ x مضروبة في مشتقة: ') + tex`xy''`], [t('y inside a function: ', 'الـ y جوه دالة: ') + tex`e^y,\ \sin y`, t('x inside a function: ', 'الـ x جوه دالة: ') + tex`\sin x`]]} />
          <${Hand} red=${true}>${t('Be strict with y. Be relaxed with x.', 'اتشدد مع y، وريّح مع x.')}</${Hand}>`),

        page(html`<${Fig} name="ca-de-linear" head=${t('Check every term', 'افحص كل حد')} />`),

        page(html`
          <${H2}>${t('The five lecture examples', 'أمثلة المحاضرة الخمسة')}</${H2}>
          <${TB} head=${true} cols="1.35fr 1fr" rows=${[[t('Slide 31', 'سلايد 31'), t('Answer and reason', 'الإجابة والسبب')],
            [tex`\frac{d^2y}{dx^2}+y=0`, t('<b>Linear</b>: first degree, constant coefficients', 'دي <b>linear</b>: درجة أولى ومعاملات ثوابت')],
            [tex`(y''')^2+(y'')^5+y^7=y`, t('<b>Nonlinear</b>: powers 2, 5 and 7', 'دي <b>nonlinear</b>: أسس 2 و 5 و 7')],
            [tex`yy'''+xy''+x^2y'=y`, t('<b>Nonlinear</b>: the coefficient of ' + tex`y'''` + ' is y', 'دي <b>nonlinear</b>: معامل ' + tex`y'''` + ' هو y')],
            [tex`y'''+xy''+x^2y'=y`, t('<b>Linear</b>: coefficients 1, x, ' + tex`x^2` + ' and −1', 'دي <b>linear</b>: المعاملات 1 و x و ' + tex`x^2` + ' وسالب 1')],
            [tex`y'''+xy''+x^2y'=e^y`, t('<b>Nonlinear</b>: y is inside ' + tex`e^y`, 'دي <b>nonlinear</b>: الـ y جوه ' + tex`e^y`)]]} />
          <${Hand}>${t('Rows 3, 4 and 5 differ by one small thing!', 'الصفوف 3 و 4 و 5 بينهم فرق صغير واحد!')}</${Hand}>`),

        page(html`${exam(rq('r-lin', [2, 2], /^Whichoneoftheseequationsislinear/, /^Onlyoneofthesefour/), t('Check yourself', 'اختبر نفسك'))}`),

        page(html`
          <${Box} kind="pencil">${S('Our own drill: L for linear, N for nonlinear.', 'تدريب من عندنا: حرف L للـ linear وحرف N للـ nonlinear.')}
          <${Sort} id="s-lin" bins=${[['L', 'linear'], ['N', 'nonlinear']]} items=${[
            [tex`y''+3y=\sin x`, 0], [tex`y'+y^2=x`, 1], [tex`x^2y''+3xy'+y=0`, 0], [tex`yy'+x=0`, 1], [tex`y'=x^2y`, 0], [tex`y''+\sin y=0`, 1]]} /></${Box}>
          <${Hand}>${t('sin x is fine. sin y is not.', 'الـ sin x عادي، والـ sin y لأ.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Is the right side zero?', 'الطرف اليمين صفر؟')}</${H1}>
          <${P} small=${true}>${X('Take the <b>linear</b> form: every term with y or its derivatives on the left, ' + tex`f(x)` + ' alone on the right.', 'خد الشكل الـ <b>linear</b>: كل حد فيه y أو مشتقاتها على الشمال، والـ ' + tex`f(x)` + ' لوحدها على اليمين.')}</${P}>
          <${Def}>${X(texd`a_n\frac{d^ny}{dx^n}+\dots+a_1\frac{dy}{dx}+a_0y=f(x)` + '<b>Homogeneous:</b> ' + tex`f(x)=0` + '.<br/><b>Non-homogeneous:</b> ' + tex`f(x)\ne0` + '.', 'الشكل:' + texd`a_n\frac{d^ny}{dx^n}+\dots+a_1\frac{dy}{dx}+a_0y=f(x)` + 'تبقى <b>homogeneous</b> لو ' + tex`f(x)=0` + '.<br/>وتبقى <b>non-homogeneous</b> لو ' + tex`f(x)\ne0` + '.')}</${Def}>
          <${TB} cols="1fr 1fr" rows=${[[tex`y''+y=0`, t('homogeneous', 'دي homogeneous')], [tex`y''+3y=0`, t('homogeneous', 'دي homogeneous')], [tex`y''+y=x^2`, t('non-homogeneous', 'دي non-homogeneous')], [tex`y''+3y=\sin x`, t('non-homogeneous', 'دي non-homogeneous')]]} />
          <${Box} kind="watch">${S('Move the y terms first. ' + tex`y'''+xy''+x^2y'=y` + ' is really ' + tex`y'''+xy''+x^2y'-y=0` + ': <b>homogeneous</b>.', 'انقل حدود الـ y الأول. المعادلة ' + tex`y'''+xy''+x^2y'=y` + ' هي في الحقيقة ' + tex`y'''+xy''+x^2y'-y=0` + '، يعني <b>homogeneous</b>.')}</${Box}>`, t('Homogeneous or not', 'homogeneous ولا لأ')),

        page(html`${exam(rq('r-lin2', [1, 2], /^Theequationx2y/, /^ThelinearDE/), ours)}`),

        page(html`
          <${H1}>${t('Six questions, in order', 'ست أسئلة بالترتيب')}</${H1}>
          <${OL} items=${A ? ['الرمز d ولا ∂؟ كده عرفت <b>ODE ولا PDE</b>.', 'إيه أعلى مشتقة؟ ده الـ <b>order</b>.', 'الأس اللي عليها كام؟ ده الـ <b>degree</b>.', 'فيه أس على y، أو y مضروبة في مشتقة، أو y جوه دالة؟ لو آه تبقى <b>nonlinear</b>، ولو لأ تبقى <b>linear</b>.', 'لو linear: هل ' + tex`f(x)=0` + '؟ لو آه تبقى <b>homogeneous</b>.', 'لو first order: ينفع أفصل جزء x عن جزء y؟ لو آه، <b>حلها بالـ separation</b>.'] : ['d or ∂? This gives <b>ODE or PDE</b>.', 'What is the highest derivative? The <b>order</b>.', 'What power is on that derivative? The <b>degree</b>.', 'Is there a power on y, a product of y with a derivative, or y inside a function? If yes, <b>nonlinear</b>; if no, <b>linear</b>.', 'If linear: is ' + tex`f(x)=0` + '? If yes, <b>homogeneous</b>.', 'If first order: can the x part and the y part be separated? If yes, <b>solve by separation</b>.']} />
          <${Hand} arrow="right">${t('Never jump to question 6. Try them on the next page.', 'ماتنطش على السؤال السادس. جرّبهم في الصفحة الجاية.')}</${Hand}>`, t('Recognise any DE', 'اعرف أي DE')),

        page(html`<${Fig} name="ca-de-six" head=${t('Name the equation', 'سمّي المعادلة')} />`),

        page(html`
          <${H2}>${t('All the lecture\'s equations (1)', 'كل معادلات المحاضرة (1)')}</${H2}>
          <${TB} head=${true} cols="1.75fr auto auto 1fr" rows=${[[t('ODE', 'كلهم ODE'), 'ord', 'deg', t('Linear?', 'دي linear؟')],
            [tex`xy'+2y\sin x` + '<br/>' + tex`=y\cos x`, '1', '1', t('Yes', 'أيوه')], [tex`7y'''+2yy'` + '<br/>' + tex`=4y\ln x`, '3', '1', t('No: ', 'لأ، بسبب ') + tex`2yy'`], [tex`y''+y=0`, '2', '1', t('Yes', 'أيوه')],
            [tex`xy'=y+xe^{y/x}`, '1', '1', t('No: ', 'لأ، بسبب ') + tex`e^{y/x}`], [tex`(x\sin y)dx` + '<br/>' + tex`+(x+y\cos x)dy=0`, '1', '1', t('No: ', 'لأ، بسبب ') + tex`\sin y`]]} />
          <${P} small=${true}>${X('ord = order, deg = degree.', 'الـ ord هو الـ order، والـ deg هو الـ degree.')}</${P}>`),

        page(html`
          <${H2}>${t('All the lecture\'s equations (2)', 'كل معادلات المحاضرة (2)')}</${H2}>
          <${TB} head=${true} cols="1.75fr auto auto 1fr" rows=${[[t('Equation', 'المعادلة'), 'ord', 'deg', t('Linear?', 'دي linear؟')],
            [tex`(y'')^5+y=0`, '2', '5', t('No: power 5', 'لأ، بسبب الأس 5')], [tex`(y''')^2+(y'')^5` + '<br/>' + tex`+y^7=y`, '3', '2', t('No: powers', 'لأ، بسبب الأسس')], [tex`y'=2xy^2`, '1', '1', t('No: ', 'لأ، بسبب ') + tex`y^2`],
            [tex`\frac{\partial u}{\partial x}+\frac{\partial u}{\partial y}=x^2+y^2`, '1', '1', t('a PDE', 'دي PDE')], [tex`\frac{\partial^3u}{\partial x^3}+\frac{\partial u}{\partial y}=x^2+y^2`, '3', '1', t('a PDE', 'دي PDE')]]} />
          <${P} small=${true}>${X('The lecture defines linearity for ODEs only, so the two PDEs get no answer there. The rows the slides do not classify are worked out with the same rules.', 'المحاضرة عرّفت الـ linearity للـ ODE بس، عشان كده الاتنين الـ PDE مالهمش إجابة هناك. واللي السلايدز ماصنفتهوش طلعناه بنفس القواعد.')}</${P}>
          <${Hand}>${t('Classifying is done. Now we solve!', 'خلصنا التصنيف. يلا نحل!')}</${Hand}>`),
        page(html`
          <${H1}>${t('First order: three costumes', 'الـ first order: تلات أشكال')}</${H1}>
          <${Def}>${X('The first order DE may appear in one of these forms:' + texd`\frac{dy}{dx}=f(x,y)` + texd`F\left(x,y,\frac{dy}{dx}\right)=0` + texd`M(x,y)\,dx+N(x,y)\,dy=0`, 'الـ first order DE ممكن تيجي في شكل من دول:' + texd`\frac{dy}{dx}=f(x,y)` + texd`F\left(x,y,\frac{dy}{dx}\right)=0` + texd`M(x,y)\,dx+N(x,y)\,dy=0`)}</${Def}>
          <${P} small=${true}>${X('In every form the highest derivative is the <b>first</b>. The lecture solves only one family of them, numbered "(1) Separable".', 'في كل شكل أعلى مشتقة هي <b>الأولى</b>. والمحاضرة بتحل عيلة واحدة منهم، مكتوب عليها <bdi dir="ltr">"(1) Separable"</bdi>.')}</${P}>
          <${Talk} who="dev">${X('So before solving I ask: is it separable?', 'يعني قبل ما أحل أسأل: دي separable؟')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('Exactly. If x and y can live in two rooms, you can find me.', 'بالظبط. لو x و y ينفع يعيشوا في أوضتين، هتعرف تلاقيني.')}</${Talk}>`, t('Separable equations', 'المعادلات الـ separable')),

        page(html`
          <${H1}>${t('Separable: a product of two', 'الـ separable: ضرب اتنين')}</${H1}>
          <${Def}>${X('A <b>separable differential equation</b> can be expressed as the <b>product of a function of x and a function of y</b>:' + texd`\frac{dy}{dx}=g(x)\cdot h(y),\quad h(y)\ne0`, 'الـ <b>separable DE</b> ينفع تتكتب <b>حاصل ضرب دالة في x في دالة في y</b>:' + texd`\frac{dy}{dx}=g(x)\cdot h(y),\quad h(y)\ne0`)}</${Def}>
          ${ex(t('Slide 34 writes it as a quotient', 'سلايد 34 كاتبها على شكل كسر'), [texd`\frac{dy}{dx}=\frac{g(x)}{h(y)}`, texd`\int h(y)\,dy=\int g(x)\,dx+c`], true)}
          <${Box} kind="watch">${S('The letter h changed its job. In the quotient, ' + tex`h(y)` + ' is <b>under</b> the line, so it goes up beside dy.', 'حرف h غيّر شغلته. في شكل الكسر ' + tex`h(y)` + ' موجودة <b>في المقام</b>، فبتطلع جنب dy.')}</${Box}>`),

        page(html`
          <${H2}>${t('The M, N form', 'شكل الـ M والـ N')}</${H2}>
          <${P} small=${true}>${X('It is separable when each part is a <b>product</b>:', 'بيبقى separable لما كل جزء يبقى <b>حاصل ضرب</b>:')}</${P}>
          ${ex(null, [texd`a(x)b(y)\,dx+c(x)d(y)\,dy=0`, t('Divide by ' + tex`b(y)\,c(x)` + ':', 'اقسم على ' + tex`b(y)\,c(x)` + ':'), texd`\frac{a(x)}{c(x)}\,dx+\frac{d(y)}{b(y)}\,dy=0`], true)}
          <${H2}>${t('How to test any equation', 'إزاي تختبر أي معادلة')}</${H2}>
          <${OL} items=${A ? ['خلي ' + tex`\frac{dy}{dx}` + ' لوحدها.', '<b>حلّل</b> الطرف التاني لعوامل.', 'الجمع في <b>الأس</b> بيتفك: ' + tex`e^{x+y}=e^xe^y`, 'العامل <b>المشترك</b> بيطلع بره: ' + tex`xy+x=x(y+1)`] : ['Write ' + tex`\frac{dy}{dx}` + ' alone.', 'Try to <b>factor</b> the other side.', 'A sum in the <b>power</b> splits: ' + tex`e^{x+y}=e^xe^y`, 'A <b>common</b> factor comes out: ' + tex`xy+x=x(y+1)`]} />`),

        page(html`
          <${H2}>${t('Does it split?', 'بتتفك ولا لأ؟')}</${H2}>
          <${TB} head=${true} cols="1fr auto 1.35fr" rows=${[[tex`\frac{dy}{dx}` + ' =', t('Splits?', 'بتتفك؟'), t('How', 'إزاي')], [tex`2xy^2`, '✓', tex`2x\cdot y^2`], [tex`e^{x+y-1}`, '✓', tex`e^x\cdot e^{y-1}`], [tex`xy+x`, '✓', tex`x\cdot(y+1)`], [tex`\frac{x}{y}`, '✓', tex`x\cdot\frac1y`], [tex`3y`, '✓', tex`3\cdot y`], [tex`x+y`, '✗', t('a sum, no common factor', 'جمع من غير عامل مشترك')], [tex`x^2+y^2`, '✗', t('a sum, no common factor', 'جمع من غير عامل مشترك')]]} />
          <${P} small=${true}>${X('The first two are the lecture\'s, the other five are ours.', 'أول اتنين من المحاضرة، والخمسة الباقيين من عندنا.')}</${P}>
          <${Hand}>${t('A number like 3 counts as an x part. No x is needed!', 'رقم زي 3 يتحسب جزء x عادي. مش لازم x تظهر!')}</${Hand}>`),

        page(html`
          <${H1}>${t('The method: five steps', 'الطريقة: خمس خطوات')}</${H1}>
          <${OL} items=${A ? ['<b>حلّل</b> المعادلة: (جزء x) مضروب في (جزء y).', '<b>افصل</b>: كل اللي فيه y يروح مع dy، وكل اللي فيه x يروح مع dx.', '<b>كامل</b> الطرفين.', 'اكتب <b>ثابت واحد</b> C ناحية x.', 'عوّض بالـ <b>initial condition</b> لو موجودة، وبعدها هات y لو سهلة.'] : ['<b>Factor</b> the equation into (x part) times (y part).', '<b>Separate:</b> everything with y goes with dy, everything with x goes with dx.', '<b>Integrate</b> both sides.', 'Write <b>one constant</b> C, on the x side.', 'Use the <b>initial condition</b> if there is one, then find y if it is easy.']} />
          <${Box} kind="brain">${S('Why is one constant enough, when there are two integrals?', 'ليه ثابت واحد كفاية، مع إن عندنا تكاملين؟')}</${Box}>
          <${Reveal} id="rv-c">${S('Because ' + tex`C_1` + ' on the left can move to the right: ' + tex`C=C_2-C_1` + ' is again just an unknown number.', 'لأن ' + tex`C_1` + ' بتتنقل للناحية التانية، و ' + tex`C=C_2-C_1` + ' برضه مجرد رقم مجهول.')}</${Reveal}>
          <${Hand}>${t('Factor, separate, integrate, C, condition.', 'حلّل، افصل، كامل، C، الشرط.')}</${Hand}>`, t('The separation method', 'طريقة الـ separation')),

        page(html`<${Fig} name="ca-de-rooms" head=${t('Two rooms', 'أوضتين')} />`),

        page(html`
          <${H2}>${t('Example 1: y ′ = 2xy²', 'المثال الأول')}</${H2}>
          ${ex(t('Separate (slides 35, 36): ' + tex`\frac{dy}{dx}=2xy^2`, 'افصل (سلايد 35 و 36): ' + tex`\frac{dy}{dx}=2xy^2`), [t('Multiply by dx, divide by ' + tex`y^2` + ' (assume it is never zero):', 'اضرب في dx واقسم على ' + tex`y^2` + ' (على فرض إنها عمرها ما تبقى صفر):'), texd`y^{-2}\,dy=2x\,dx`])}
          ${ex(t('Integrate, combine the constants', 'كامل، واجمع الثوابت'), [texd`\int y^{-2}\,dy=\int2x\,dx`, texd`-y^{-1}+C_1=x^2+C_2`, texd`-\frac1y=x^2+C`])}
          ${ex(t('Find y: turn over, move the minus', 'هات y: اقلب وانقل السالب'), [texd`y=-\frac{1}{x^2+C}`], true)}`),

        page(html`
          <${H2}>${t('Check it. And what did we lose?', 'اتأكد. وضيّعنا إيه؟')}</${H2}>
          ${ex(t('Left side: differentiate', 'الطرف الشمال: اشتق'), [texd`y=-(x^2+C)^{-1}`, texd`y'=(x^2+C)^{-2}\cdot2x=\frac{2x}{(x^2+C)^2}`])}
          ${ex(t('Right side: substitute', 'الطرف اليمين: عوّض'), [texd`2xy^2=2x\cdot\frac{1}{(x^2+C)^2}`, t('Equal. The answer is right.', 'متساويين. الإجابة صح.')], true)}
          <${Box} kind="watch">${S('We divided by ' + tex`y^2` + ', so the constant solution ' + tex`y=0` + ' was lost. It also satisfies the DE: both sides are 0 ‡.', 'إحنا قسمنا على ' + tex`y^2` + '، فالحل الثابت ' + tex`y=0` + ' ضاع. وهو كمان بيحقق المعادلة: الطرفين صفر ‡.')}</${Box}>`),

        page(html`<${Fig} name="ca-de-family" head=${t('One equation, many curves', 'معادلة واحدة ومنحنيات كتير')} />`),

        page(html`
          <${H2}>${t('The integrals you need here', 'التكاملات اللي هتحتاجها')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${[[tex`\int y^{-2}\,dy`, tex`-\frac1y`], [tex`\int\frac{dy}{y}`, tex`\ln|y|`], [tex`\int\frac{dy}{y+a}`, tex`\ln|y+a|`], [tex`\int e^{-y}\,dy`, tex`-e^{-y}`], [tex`\int\frac{dy}{1+y^2}`, tex`\tan^{-1}y`], [tex`\int2xe^{x^2}dx`, tex`e^{x^2}`], [tex`\int\frac{x}{1+x^2}dx`, tex`\frac12\ln(1+x^2)`]].map(r => r.map(c => '<span style="line-height:2.1">' + c + '</span>'))} />
          <${Hand}>${t('They come from Lectures 7 and 9. Add the constant yourself.', 'دي من محاضرة 7 و 9. والثابت عليك إنت.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('Match each integral with its result (without the constant).', 'وصّل كل تكامل بنتيجته (من غير الثابت).')}
          <${Gap} h=${6} /><${Match} id="m-int" left=${[tex`\int y^{-2}dy`, tex`\int\frac{dy}{y}`, tex`\int e^{-y}dy`, tex`\int\frac{dy}{1+y^2}`, tex`\int2xe^{x^2}dx`]} right=${[tex`\tan^{-1}y`, tex`e^{x^2}`, tex`-\frac1y`, tex`\ln|y|`, tex`-e^{-y}`]} answer=${[2, 3, 4, 0, 1]} /></${Box}>`),

        page(html`
          <${H1}>${t('Example 2: a substitution', 'المثال التاني: substitution')}</${H1}>
          <${P} small=${true}>${X('Slide 38: solve', 'سلايد 38: حل')}</${P}>
          <${Def}>${X(texd`\frac{dy}{dx}=2x(1+y^2)e^{x^2}`, texd`\frac{dy}{dx}=2x(1+y^2)e^{x^2}`)}</${Def}>
          ${ex(t('Separable?', 'هي separable؟'), [t('Yes. The x part is ' + tex`2xe^{x^2}` + ', the y part is ' + tex`1+y^2` + '.', 'أيوه. جزء x هو ' + tex`2xe^{x^2}` + '، وجزء y هو ' + tex`1+y^2` + '.')])}
          ${ex(t('Separate and integrate', 'افصل وكامل'), [texd`\frac{1}{1+y^2}\,dy=2xe^{x^2}\,dx`, texd`\int\frac{1}{1+y^2}\,dy=\int2xe^{x^2}\,dx`], true)}`, t('With a substitution', 'مثال بالـ substitution')),

        page(html`<${Fig} name="ca-de-sub" head=${t('Let u = x²', 'خد u مكان x²')} />`),

        page(html`
          <${H2}>${t('As you write it in the exam', 'زي ما هتكتبها في الامتحان')}</${H2}>
          ${ex(t(tex`u=x^2` + ', ' + tex`du=2x\,dx`, 'خد ' + tex`u=x^2` + ' يبقى ' + tex`du=2x\,dx`), [texd`\int\frac{1}{1+y^2}\,dy=\int e^u\,du`, texd`\tan^{-1}y+C_1=e^u+C_2`, texd`\tan^{-1}y=e^{x^2}+C`], true)}
          <${P} small=${true}>${X('This is implicit, and it is the lecture\'s answer. If the question wants y: ' + tex`y=\tan(e^{x^2}+C)` + ' ‡.', 'ده حل implicit، وهو إجابة المحاضرة. ولو السؤال عايز y: ' + tex`y=\tan(e^{x^2}+C)` + ' ‡.')}</${P}>
          ${ex(t('Check: differentiate both sides', 'اتأكد: اشتق الطرفين'), [texd`\frac{y'}{1+y^2}=2xe^{x^2}`, texd`y'=2x(1+y^2)e^{x^2}`])}`),

        page(html`
          <${H1}>${t('Which curve is mine?', 'أنهي منحنى بتاعي؟')}</${H1}>
          <${P} small=${true}>${X('In many physical problems we need the <b>particular solution</b> that satisfies a condition.', 'في مسائل فيزيائية كتير بنبقى عايزين الحل الخاص (<b>particular solution</b>) اللي بيحقق شرط معين.')}</${P}>
          <${Def}>${X('<b>Initial condition:</b> a condition of the form ' + tex`y(x_0)=y_0` + '.<br/><b>Initial-value problem (IVP):</b> the problem of finding a solution of the differential equation that satisfies the initial condition.', 'الـ <b>initial condition</b>: شرط شكله ' + tex`y(x_0)=y_0` + '.<br/>الـ <b>initial-value problem (IVP)</b>: إنك تلاقي حل للـ DE بيحقق الشرط ده.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[[tex`y(0)=1`, t('says: when x = 0, y = 1', 'معناها: لما x بصفر، y بـ 1')], [t('no condition', 'من غير شرط'), t('the answer keeps C: a <b>family</b> of solutions', 'الإجابة بيفضل فيها C: <b>عيلة</b> حلول')], [t('a condition', 'بشرط'), t('fixes the value of C: <b>one</b> solution', 'بيحدد قيمة C: حل <b>واحد</b>')]]} />
          <${Hand}>${t('The condition is an address: only one curve lives there.', 'الشرط زي العنوان: منحنى واحد بس ساكن هناك.')}</${Hand}>`, t('Initial-value problems', 'الـ initial-value problem')),

        page(html`
          <${H2}>${t('Example 3: the IVP of slide 39', 'المثال التالت: الـ IVP في سلايد 39')}</${H2}>
          <${Def}>${X(texd`\frac{dy}{dx}=e^{x+y-1},\quad y(0)=1`, texd`\frac{dy}{dx}=e^{x+y-1},\quad y(0)=1`)}</${Def}>
          ${ex(t('1. Split the power', 'الخطوة 1: فك الأس'), [texd`\frac{dy}{dx}=e^xe^{y-1}`])}
          ${ex(t('2. Separate', 'الخطوة 2: افصل'), [t('Dividing by ' + tex`e^{y-1}` + ' gives ' + tex`e^{-(y-1)}=e^{1-y}` + ':', 'القسمة على ' + tex`e^{y-1}` + ' بتدّي ' + tex`e^{-(y-1)}=e^{1-y}` + ':'), texd`\int e^x\,dx=\int e^{1-y}\,dy+c`], true)}
          ${ex(t('3. Integrate', 'الخطوة 3: كامل'), [texd`e^x=-e^{1-y}+c`, t('The power has −y, so a minus comes out.', 'الأس فيه سالب y، فبيطلع سالب بره.')], true)}`),

        page(html`
          <${H2}>${t('Now use the condition', 'دلوقتي استخدم الشرط')}</${H2}>
          ${ex(t('4. Put x = 0 and y = 1', 'الخطوة 4: عوّض بـ x صفر و y واحد'), [texd`e^0=-e^0+c`, texd`1=-1+c`, texd`c=2`, t('<b>The solution:</b>', '<b>الحل النهائي:</b>'), texd`e^x+e^{1-y}-2=0`], true)}
          ${ex(t('If you want y alone ‡', 'لو عايز y لوحدها ‡'), [texd`e^{1-y}=2-e^x`, texd`y=1-\ln(2-e^x),\quad e^x\lt2`, t('At x = 0: ' + tex`1-\ln1=1` + ', as required.', 'لما x بصفر: ' + tex`1-\ln1=1` + '، زي الشرط بالظبط.')])}
          <${Hand}>${t('Use the condition right after integrating. It is easiest there.', 'عوّض بالشرط بعد التكامل على طول. هناك أسهل مكان.')}</${Hand}>`),

        page(html`<${Fig} name="ca-de-ivp" head=${t('Hit the red point', 'عدّي بالنقطة الحمرا')} />`),

        page(html`${exam(rq('r-lecs', [2, 2], /^Thesolutionofdydx=2x\(1\+y2\)/, /^ThesolutionoftheIVP/), fromLec)}`),

        page(html`${exam(rq('r-ivp', [1, 2], /^Aconditionoftheform/, /^Thesolutionofdydx=2xe−y/), ours)}`),

        page(html`
          <${H1}>${t('Example 4: factor first', 'المثال الرابع: حلّل الأول')}</${H1}>
          <${P} small=${true}>${X('Slide 40, and a question of the Mathematics II final 2022/2023:', 'سلايد 40، وكمان سؤال في فاينال Mathematics II سنة <bdi dir="ltr">2022/2023</bdi>:')}</${P}>
          <${Def}>${X(texd`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`, texd`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`)}</${Def}>
          <${Talk} who="dev">${X('Four terms on the right, all added. Not separable!', 'أربع حدود على اليمين وكلهم جمع. دي مش separable!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Not <b>yet</b>. Try to factor before you say no.', '<b>لسه</b> بس. حلّل الأول قبل ما تقول لأ.')}</${Talk}>
          ${ex(t('Left: common factor. Right: pairs', 'الشمال: عامل مشترك. واليمين: كل حدين مع بعض'), [texd`x^2(y+2)\frac{dy}{dx}=y(x+2)+(x+2)`, texd`x^2(y+2)\,dy=(x+2)(y+1)\,dx`], true)}`, t('Factor first', 'حلّل الأول')),

        page(html`
          <${H2}>${t('Separate, split, integrate', 'افصل، قسّم، كامل')}</${H2}>
          ${ex(t('Divide by ' + tex`x^2` + ' and by ' + tex`(y+1)`, 'اقسم على ' + tex`x^2` + ' وعلى ' + tex`(y+1)`), [texd`\frac{y+2}{y+1}\,dy=\frac{x+2}{x^2}\,dx`])}
          ${ex(t('Split each fraction: ' + tex`y+2=(y+1)+1`, 'قسّم كل كسر، لأن ' + tex`y+2=(y+1)+1`), [texd`\left(1+\frac1{y+1}\right)dy=\left(\frac1x+\frac2{x^2}\right)dx`], true)}
          ${ex(t('Integrate, with ' + tex`\int2x^{-2}dx=-\frac2x`, 'كامل، وافتكر ' + tex`\int2x^{-2}dx=-\frac2x`), [texd`y+\ln|y+1|=\ln|x|-\frac2x+c`], true)}
          <${P} small=${true}>${X('The slide writes it without the bars: ' + tex`y+\ln(y+1)=\ln x-\frac2x+c` + '.', 'السلايد كاتباها من غير علامة المقياس: ' + tex`y+\ln(y+1)=\ln x-\frac2x+c` + '.')}</${P}>`),

        page(html`<${Fig} name="ca-de-factor" head=${t('From ugly to easy', 'من شكل صعب لسهل')} />`),

        page(html`
          <${H2}>${t('Know when to stop', 'اعرف تقف إمتى')}</${H2}>
          <${P} small=${true}>${X('In ' + tex`y+\ln|y+1|=\dots` + ' y is outside the ln and inside it. It <b>cannot be isolated</b>, so the implicit answer is the final answer.', 'في ' + tex`y+\ln|y+1|=\dots` + ' الـ y بره الـ ln وجواه. <b>مش هتعرف تعزلها</b>، فالإجابة الـ implicit هي النهائية.')}</${P}>
          <${Box} kind="watch">${S('‡ The middle line of slide 40 is written ' + tex`y(x+2)+(x+2)dx` + ' with no bracket around the whole sum. It means ' + tex`[y(x+2)+(x+2)]\,dx` + '. The next line of the slide is right.', '‡ السطر اللي في نص سلايد 40 مكتوب ' + tex`y(x+2)+(x+2)dx` + ' من غير قوس حوالين المجموع كله، والمقصود ' + tex`[y(x+2)+(x+2)]\,dx` + '. والسطر اللي بعده صح.')}</${Box}>
          <${Box} kind="watch" title=${t('The lost solution ‡', 'الحل اللي ضاع ‡')}>${S('We divided by ' + tex`y+1` + '. The constant solution ' + tex`y=-1` + ' also satisfies the DE: the left side is 0 because ' + tex`y'=0` + ', and the right side is ' + tex`(x+2)(0)=0` + '.', 'إحنا قسمنا على ' + tex`y+1` + '. والحل الثابت ' + tex`y=-1` + ' كمان بيحقق المعادلة: الشمال صفر لأن ' + tex`y'=0` + '، واليمين ' + tex`(x+2)(0)=0` + '.')}</${Box}>`),

        page(html`
          <${H1}>${t('When ln|y| appears', 'لما يطلع لك ln|y|')}</${H1}>
          <${P} small=${true}>${X('Lecture 6 says ' + tex`y'=ky` + ' has the solution ' + tex`y=Ce^{kx}` + '. Now you can <b>prove</b> it.', 'محاضرة 6 قالت إن ' + tex`y'=ky` + ' حلها ' + tex`y=Ce^{kx}` + '. دلوقتي تقدر <b>تثبتها</b>.')}</${P}>
          ${ex(t('By separation', 'بالـ separation'), [texd`\frac{dy}{y}=k\,dx`, texd`\ln|y|=kx+c`, t('Take e of both sides:', 'خد e للطرفين:'), texd`|y|=e^{kx+c}=e^c\,e^{kx}`, texd`y=Ce^{kx}`, t('We call ' + tex`\pm e^c` + ' by one letter, C.', 'سمّينا ' + tex`\pm e^c` + ' حرف واحد: C.')], true)}
          <${Box} kind="watch">${S('The added constant became a <b>multiplied</b> one. The answer is <b>not</b> ' + tex`e^{kx}+C` + '.', 'الثابت كان مجموع وبقى <b>مضروب</b>. يعني الإجابة <b>مش</b> ' + tex`e^{kx}+C` + '.')}</${Box}>`, t('The constant of ln|y|', 'الثابت مع ln|y|')),

        page(html`<${Fig} name="ca-de-const" head=${t('Times C, or plus C?', 'مضروب ولا مجموع؟')} />`),

        page(html`
          <${H2}>${t('Examples with ln|y|', 'أمثلة على ln|y|')}</${H2}>
          ${ex(t('Two from Lecture 6', 'اتنين من محاضرة 6'), [t(tex`y'=\frac13y` + ' gives ' + tex`y=Ce^{x/3}`, 'المعادلة ' + tex`y'=\frac13y` + ' حلها ' + tex`y=Ce^{x/3}`), t(tex`y'=3y` + ', ' + tex`f(0)=\frac12` + ': ' + tex`C=\frac12` + ', so ' + tex`y=\frac12e^{3x}`, 'المعادلة ' + tex`y'=3y` + ' مع ' + tex`f(0)=\frac12` + ' بتدّي ' + tex`C=\frac12` + '، يبقى ' + tex`y=\frac12e^{3x}`)])}
          ${ex(t('Practice (ours): ' + tex`y'=3x^2y`, 'تدريب من عندنا: ' + tex`y'=3x^2y`), [texd`\frac{dy}{y}=3x^2\,dx`, texd`\ln|y|=x^3+c`, texd`y=Ce^{x^3}`, t('Check: ' + tex`y'=C\cdot3x^2e^{x^3}=3x^2y` + '.', 'اتأكد: ' + tex`y'=C\cdot3x^2e^{x^3}=3x^2y` + '.')], true)}`),

        page(html`
          <${H2}>${t('Your turn: an IVP with ln|y|', 'دورك: IVP فيها ln|y|')}</${H2}>
          <${Box} kind="pencil">${S('Practice (ours): solve ' + tex`y'=x^2y` + ' with ' + tex`y(0)=2` + '. Use paper first.', 'تدريب من عندنا: حل ' + tex`y'=x^2y` + ' والشرط ' + tex`y(0)=2` + '. على ورقة الأول.')}</${Box}>
          <${Reveal} id="rv-ivp" label=${t('Show the solution', 'ورّيني الحل')}>${ex(t('Solution', 'الحل'), [texd`\frac{dy}{y}=x^2\,dx`, texd`\ln|y|=\frac{x^3}{3}+c`, texd`y=Ce^{x^3/3}`, t('At x = 0: ' + tex`2=Ce^0=C` + '.', 'لما x بصفر: ' + tex`2=Ce^0=C` + '.'), texd`y=2e^{x^3/3}`], true)}</${Reveal}>
          <${Grow} /><${Hand}>${t('Here the condition at x = 0 gives C at once.', 'هنا الشرط عند الصفر بيدّي الـ C على طول.')}</${Hand}>`),

        page(html`${exam(rq('r-ln', [2, 2], /^Thesolutionofdydx=3x2y/, /^Ifdydx=−2y/), ours)}`),
        page(html`
          <${H2}>${X('The form ' + tex`M\,dx+N\,dy=0`, 'الشكل ' + tex`M\,dx+N\,dy=0`)}</${H2}>
          <${P} small=${true}>${X('Practice (ours): solve ' + tex`xy^2\,dx+(1+x^2)\,dy=0` + '.', 'تدريب من عندنا: حل ' + tex`xy^2\,dx+(1+x^2)\,dy=0` + '.')}</${P}>
          ${ex(t('Move one part, then separate', 'انقل جزء، وبعدها افصل'), [texd`(1+x^2)\,dy=-xy^2\,dx`, texd`\frac{dy}{y^2}=-\frac{x}{1+x^2}\,dx`])}
          ${ex(t('Integrate, then times −1 (−c is called C)', 'كامل، واضرب في سالب 1، وسمّي الثابت C'), [texd`-\frac1y=-\frac12\ln(1+x^2)+c`, texd`\frac1y=\frac12\ln(1+x^2)+C`], true)}`, t('M, N form and mistakes', 'شكل M و N والغلطات')),

        page(html`
          <${H2}>${t('Check, and rename C safely', 'اتأكد، وسمّي الثابت براحتك')}</${H2}>
          ${ex(t('Differentiate ' + tex`\frac1y=\frac12\ln(1+x^2)+C`, 'اشتق ' + tex`\frac1y=\frac12\ln(1+x^2)+C`), [texd`-\frac{y'}{y^2}=\frac{x}{1+x^2}`, texd`(1+x^2)y'=-xy^2`, t('This is the given equation.', 'ودي هي المعادلة الأصلية.')], true)}
          <${Dumb} qa=${A ? [
            ['مرة c ومرة C. فيه فرق؟', 'لأ. ده اسم لرقم مجهول. لو ضربته في 2 أو غيّرت إشارته، سمّيه حرف جديد وكمّل.'],
            ['ليه الحل الثابت بيضيع؟', 'لأنك قسمت على حاجة ممكن تبقى صفر، زي ' + tex`y^2` + ' أو ' + tex`y+1` + '. جرّب القيمة اللي بتصفّرها في المعادلة ‡.']
          ] : [
            ['Sometimes c, sometimes C. Is it different?', 'No. It is a name for an unknown number. If you multiply it by 2 or change its sign, give it a new letter and go on.'],
            ['Why does a constant solution get lost?', 'You divided by something that can be zero, such as ' + tex`y^2` + ' or ' + tex`y+1` + '. Try the value that makes it zero in the DE ‡.']
          ]} />`),

        page(html`
          <${H1}>${t('Four classic mistakes', 'أربع غلطات مشهورة')}</${H1}>
          <${OL} items=${A ? ['<b>تنسى الثابت</b>، أو تحطه بعد ما تجيب y. الـ C بيتكتب <b>لحظة التكامل</b>.', '<b>تكامل قبل ما تفصل.</b> الـ ' + tex`\int2xy^2\,dx` + ' مش بتساوي ' + tex`x^2y^2` + '، لأن y بتتغير مع x.', '<b>تضيّع السالب</b> في' + texd`\int e^{-y}dy=-e^{-y}` + texd`\int y^{-2}dy=-\frac1y`, '<b>تفصل حاجة مجموعة.</b> المعادلة ' + tex`y'=x+y` + ' ماينفعش تبقى ' + tex`dy-y=x\,dx` + '. العوامل بس هي اللي بتتنقل بالضرب أو القسمة.'] : ['<b>Forgetting the constant</b>, or adding it after solving for y. C is written <b>at the moment of integration</b>.', '<b>Integrating before separating.</b> ' + tex`\int2xy^2\,dx` + ' is not ' + tex`x^2y^2` + ', because y changes with x.', '<b>Losing the minus sign</b> in' + texd`\int e^{-y}dy=-e^{-y}` + texd`\int y^{-2}dy=-\frac1y`, '<b>Separating a sum.</b> ' + tex`y'=x+y` + ' is not ' + tex`dy-y=x\,dx` + '. Only factors can be moved by multiplying or dividing.']} />
          <${Hand}>${t('Other methods exist, but they are not in this file.', 'فيه طرق حل تانية، بس مش في الملف ده.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('Be the marker (our own drill). Is the line right ✓ or wrong ✗?', 'خليك المصحّح (تدريب من عندنا). السطر صح ✓ ولا غلط ✗؟')}
          <${Sort} id="s-mis" bins=${[['✓', t('right', 'صح')], ['✗', t('wrong', 'غلط')]]} items=${[
            [tex`y'=3y\to y=Ce^{3x}`, 0], [tex`y'=3y\to y=e^{3x}+C`, 1], [tex`y'=x+y\to dy-y=x\,dx`, 1], [tex`y'=e^{x+y}\to e^{-y}dy=e^xdx`, 0], [tex`\int y^{-2}dy=\frac1y+C`, 1], [tex`y'=\frac xy\to y\,dy=x\,dx`, 0]]} /></${Box}>`),

        page(html`${exam(rq('r-p1', [2, 2], /^Thesolutionofdydx=xy,/, /^Thesolutionof\(1\+x2\)/), ours)}`, t('Exam corner', 'ركن الامتحان')),
        page(html`${exam(rq('r-p2', [2, 2], /^Thesolutionofdydx=xy\+2x/, /^Thesolutionofdydx=e2x−y/), ours)}`),
        page(html`${exam(rq('r-p3', [2, 4], /^Thesolutionofdydx=y2cos/, /^Separatingdydx/), ours)}`),
        page(html`${exam(mq('q-p4', /^Thesolutionofdydx=1\+y21/), ours)}`),
        page(html`${exam(rq('r-p5', [2, 2], /^Whichoneoftheseequationsisnotseparable/, /^Thesolutionofx\(1\+y2\)/), ours)}`),

        page(html`
          ${exam(html`<p className="hf-p small">${X('<b>Solve the D.E.</b> 1)' + texd`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`, 'حل الـ D.E، الجزء الأول:' + texd`(x^2y+2x^2)\frac{dy}{dx}=xy+2y+x+2`)}</p>`, fromFinal)}
          <${Reveal} id="rv-w1" label=${t('Show the full solution', 'ورّيني الحل الكامل')}>${ex(t('Step 1: factor both sides', 'الخطوة 1: حلّل الطرفين'), [texd`x^2(y+2)\frac{dy}{dx}=(x+2)(y+1)`, t('<b>Step 2: separate</b>', '<b>الخطوة 2: افصل</b>'), texd`\frac{y+2}{y+1}\,dy=\frac{x+2}{x^2}\,dx`, texd`\left(1+\frac{1}{y+1}\right)dy=\left(\frac1x+\frac{2}{x^2}\right)dx`, t('<b>Step 3: integrate</b>', '<b>الخطوة 3: كامل</b>'), texd`y+\ln|y+1|=\ln|x|-\frac2x+c`, t('We divided by y + 1, so ' + tex`y=-1` + ' is also a solution ‡.', 'قسمنا على ' + tex`y+1` + '، فـ ' + tex`y=-1` + ' كمان حل ‡.')], true)}</${Reveal}>
          <${Grow} /><${Hand}>${t('The two parts together: 20 marks of 60.', 'الجزئين مع بعض: 20 درجة من 60.')}</${Hand}>`),

        page(html`
          ${exam(html`<p className="hf-p small">${X('<b>Solve the D.E.</b> 2)' + texd`\frac{dy}{dx}=2xy^2`, 'حل الـ D.E، الجزء التاني:' + texd`\frac{dy}{dx}=2xy^2`)}</p>`, fromFinal)}
          <${Reveal} id="rv-w2" label=${t('Show the full solution', 'ورّيني الحل الكامل')}>${ex(t('Step 1: separate', 'الخطوة 1: افصل'), [texd`y^{-2}\,dy=2x\,dx`, t('<b>Step 2: integrate</b>', '<b>الخطوة 2: كامل</b>'), texd`-\frac1y=x^2+c`, t('<b>Step 3: solve for y</b>', '<b>الخطوة 3: هات y</b>'), texd`y=-\frac{1}{x^2+c}`, t('This assumes y is never zero; ' + tex`y=0` + ' is also a solution.', 'ده على فرض إن y مش صفر، و ' + tex`y=0` + ' كمان حل.')], true)}</${Reveal}>
          <${Grow} /><${Talk} who="lens">${X('Both parts were lecture examples, word for word. Learn the four worked examples well.', 'الجزئين كانوا أمثلة المحاضرة بالنص. ذاكر الأربع أمثلة المحلولة كويس.')}</${Talk}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ DE معادلة فيها مشتقات: عادية يبقى <b>ODE</b>، وجزئية يبقى <b>PDE</b>.', 'الـ <b>order</b> أعلى مشتقة، والـ <b>degree</b> الأس اللي عليها هي بس.', 'الـ <b>linear</b>: الـ y ومشتقاتها درجة أولى، والمعاملات في x بس أو ثوابت.', 'لو ' + tex`f(x)=0` + ' تبقى <b>homogeneous</b>. انقل حدود y الأول.', 'الـ <b>explicit</b> الـ y فيه لوحدها، والـ <b>implicit</b> علاقة.', 'الـ <b>separable</b>: ' + tex`\frac{dy}{dx}=g(x)\cdot h(y)` + '. حلّل الأول.', 'الخطوات: حلّل، افصل، كامل، ثابت واحد، الشرط، هات y.', 'الـ <b>IVP</b>: الشرط ' + tex`y(x_0)=y_0` + ' بيحدد C.', 'مع ' + tex`\ln|y|` + ' الثابت بيبقى <b>مضروب</b>: ' + tex`y=Ce^{kx}` + '.', 'اتأكد دايمًا: اشتق وعوّض.'
          ] : [
            'A DE involves derivatives: ordinary = <b>ODE</b>, partial = <b>PDE</b>.', '<b>Order</b> = the highest derivative. <b>Degree</b> = the exponent on that one only.', '<b>Linear:</b> y and its derivatives of first degree, coefficients in x only or constants.', '<b>Homogeneous:</b> ' + tex`f(x)=0` + '. Move the y terms first.', '<b>Explicit:</b> y alone. <b>Implicit:</b> a relation.', '<b>Separable:</b> ' + tex`\frac{dy}{dx}=g(x)\cdot h(y)` + '. Factor first.', 'Factor, separate, integrate, one constant, condition, find y.', '<b>IVP:</b> the condition ' + tex`y(x_0)=y_0` + ' fixes C.', 'With ' + tex`\ln|y|` + ' the constant is <b>multiplied</b>: ' + tex`y=Ce^{kx}` + '.', 'Always check: differentiate and put it back.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You found the function', 'لقيت الدالة')}</${H1}>
            <${P}>${t('Two rooms, two integrals, one constant.', 'أوضتين، وتكاملين، وثابت واحد.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
