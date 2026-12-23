// Head First chapter for Computer Programming Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Assignment, arithmetic, integer division and %, the sum program, precedence, compound assignment, prefix / postfix, comparison, = against ==,
// logical operators, the solved logical expressions, the conditional operator. Every fact comes from the lecture's notes; what is ours says "ours". Every output was printed by g++.
(function () {
  const H = window.HF; H.chapters.cp = H.chapters.cp || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-cp3')) {
    const s = document.createElement('style'); s.id = 'hf-css-cp3';
    s.textContent = `
.hfb .hf-cp3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; font-variant-ligatures:none; }
.hfb .hf-cp3-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-cp3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-cp3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-cp3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-cp3-tb.mono > span{ text-align:center; padding:4px 3px; } .hfb .hf-cp3-tb.mono > span:not(.h){ font-family:var(--mono); font-size:13px; line-height:1.4; }
.hfb .hf-cp3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-cp3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-cp3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-cp3-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-cp3-two p{ line-height:1.52; }
.hfb .hf-cp3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-cp3-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-cp3-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; }
.hf-ar .hf-cp3-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-cp3-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-cp3-out{ direction:ltr; text-align:left; border:2px solid var(--hf-line); border-radius:7px; background:var(--paper); padding:5px 9px 6px; font:600 13.5px/1.45 var(--mono); font-variant-ligatures:none; color:var(--ink); white-space:pre-wrap; overflow-wrap:anywhere; }
.hfb .hf-cp3-out small{ display:block; font:700 13px/1.25 var(--body); color:var(--hf-k); }
.hfb .hf-cp3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:9px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-cp3-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:56px; } .hf-ar .hf-cp3-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-cp3-cnt{ display:flex; gap:5px; align-items:center; } .hfb .hf-cp3-cnt button{ width:32px; height:30px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); font:800 16px/1 var(--body); cursor:pointer; } .hfb .hf-cp3-cnt b{ min-width:28px; text-align:center; font:800 16px/1 var(--mono); }
.hfb .hf-cp3-tr{ display:grid; gap:5px; direction:ltr; } .hfb .hf-cp3-tr > div{ display:grid; grid-template-columns:1fr auto 26px; gap:8px; align-items:center; font:700 14.5px/1.2 var(--mono); font-variant-ligatures:none; color:var(--ink); border-bottom:1px dotted var(--faint); padding-bottom:4px; } .hfb .hf-cp3-tr em{ font-style:normal; font-weight:800; } .hfb .hf-cp3-tr em.ok{ color:var(--ok); } .hfb .hf-cp3-tr em.no{ color:var(--hf-red); }
.hfb .hf-cp3-ln{ display:grid; gap:4px; direction:ltr; } .hfb .hf-cp3-ln button{ text-align:left; font:600 13.5px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; min-height:32px; padding:4px 9px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; overflow:hidden; }
.hfb .hf-cp3-ln button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-cp3-ln button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // be the compiler: the value of x after each compound assignment (the traced example of the notes)
  const TRC = [['x += 4;', 24], ['x /= 5;', 4], ['x *= 3;', 12], ['x %= 7;', 5], ['x -= 8;', -3]];
  function TraceGame() {
    const ar = useAr(), [v, setV] = H.K.useSlot('trc', [20, 20, 20, 20, 20]), [ck, setCk] = H.K.useSlot('trc:c', false), ok = TRC.filter((r, j) => v[j] === r[1]).length;
    const set = (j, d) => { setCk(false); setV(v.map((x, i) => i === j ? Math.max(-9, Math.min(99, x + d)) : x)); };
    return html`<div className="hf-cp3-game hf-in"><div className="hf-cp3-tr"><div><span>int x = 20;</span><span>20</span><em></em></div>${TRC.map((r, j) => html`<div key=${j}><span>${r[0]}</span><span className="hf-cp3-cnt"><button aria-label="ten less" onClick=${() => set(j, -10)}>«</button><button aria-label="less" onClick=${() => set(j, -1)}>−</button><b>${v[j]}</b><button aria-label="more" onClick=${() => set(j, 1)}>+</button></span><em className=${ck ? (v[j] === r[1] ? 'ok' : 'no') : ''}>${ck ? (v[j] === r[1] ? '✓' : '✗') : ''}</em></div>`)}</div>
      <p className="hf-cp3-fb">${TT(!ck ? (ar ? 'اظبط قيمة x بعد كل سطر. الزرار الأول بينقص 10.' : 'Set the value of x after each line. The first button takes away 10.') : ok === 5 ? (ar ? 'تمام! الـ cout هيطبع <bdi dir="ltr">-3</bdi>.' : 'Exactly. cout &lt;&lt; x; prints -3.') : (ar ? 'لسه. افتكر: 24 على 5 قسمة صحيحة، والباقي من 12 على 7 هو 5.' : 'Not yet. 24/5 is an integer division, and 12%7 is the remainder.'))}</p>
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV(TRC.map(r => r[1])); setCk(true); }}>${ar ? 'ورّيني الإجابات' : 'Show the answers'}</button></div></div>`;
  }

  // tap the wrong line (ours, from the mistakes named in the notes; each one was given to g++)
  const BUG = [
    { bad: 2, l: ['int a = 4, b = 5;', 'a = b;', 'a + b = 9;', 'cout << a;'], en: '<b>Does not compile.</b> The left side of = must be a variable; a + b is not one.', ar: 'السطر <b>مش بيعمل compile</b>. الشمال لازم يكون variable، والجمع مش variable.' },
    { bad: 2, l: ['float sum = 98;', 'sum = sum / 6;', 'sum = sum % 3;', 'cout << sum;'], en: '<b>Does not compile.</b> % works with integers only, and sum is a float ‡.', ar: 'السطر <b>مش بيعمل compile</b>. علامة % للـ integers بس، والمتغير float ‡.' },
    { bad: 2, l: ['int x = 3;', 'x += 2;', 'x + = 2;', 'cout << x;'], en: '<b>Does not compile.</b> A space cuts += into two signs ‡.', ar: 'السطر <b>مش بيعمل compile</b>. المسافة قسمت العلامة نصين ‡.' },
    { bad: 1, l: ['int payCode = 1;', 'if ( payCode = 4 )', '  cout << "You get a bonus!"', '       << endl;'], en: '<b>It compiles</b>, but it is a logic error ‡: = stores 4, so the bonus is always printed. Write ==.', ar: 'السطر <b>بيعمل compile</b> بس ده logic error ‡: بيخزن 4 والـ bonus بيتطبع دايمًا. اكتب العلامتين.' },
    { bad: 2, l: ['int m = 3;', 'm = m * 2;', 'cout << m<4 ? m+1 : m-1;', 'cout << m;'], en: '<b>Does not compile.</b> &lt;&lt; is done before &lt;. Put the whole choice in parentheses ‡.', ar: 'السطر <b>مش بيعمل compile</b>. الطباعة بتتنفذ قبل المقارنة، فحط التعبير كله بين قوسين ‡.' }];
  function BugGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('bug:k', 0), [pick, setPick] = H.K.useSlot('bug', {}), Q = BUG[k], p = pick[k], done = p === Q.bad;
    return html`<div className="hf-cp3-game hf-in"><div className="hf-cp3-ln">${Q.l.map((x, j) => html`<button key=${k + '-' + j} className=${p === j ? (done ? 'ok' : 'no') : ''} aria-pressed=${String(p === j)} onClick=${() => setPick(Object.assign({}, pick, { [k]: j }))}>${x}</button>`)}</div>
      <p className="hf-cp3-fb" style=${{ minHeight: '78px' }}>${p == null ? (ar ? 'فيه سطر واحد غلط. اضغط عليه.' : 'One line is wrong. Tap it.') : done ? TT((ar ? 'لقيتها! ' : 'Found it. ') + (ar ? Q.ar : Q.en)) : (ar ? 'السطر ده سليم. جرّب سطر تاني.' : 'That line is fine. Try another one.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % BUG.length)}>${ar ? 'اللي بعده' : 'Next one'}</button><button className="hf-btn" onClick=${() => setPick(Object.assign({}, pick, { [k]: Q.bad }))}>${ar ? 'ورّيني الغلطة' : 'Show the mistake'}</button><span className="hf-score"><bdi dir="ltr">${k + 1} / ${BUG.length}</bdi></span></div></div>`;
  }

  H.chapters.cp[3] = {
    title: 'Operators', kicker: 'Chapter 3', run: 'operators',
    ar: { title: 'العمليات والعلامات (operators)', kicker: 'الفصل 3', run: 'العمليات والعلامات' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.cp && window.AR.cp.lectures && window.AR.cp.lectures[3]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // part menu: names of the notes sections
      const SEC = A ? ["علامة الـ assignment (=): الـ lvalue والـ rvalue وتتبع برنامج كامل", "العمليات الحسابية وقسمة الأعداد الصحيحة وباقي القسمة", "برنامج المحاضرة: نمشي مع قيمة sum سطر سطر", "أولوية العمليات: مين يتنفذ الأول", "الأولوية جوه البرامج: أربع نواتج ومتوسط تلات أرقام", "علامات التجميع (compound assignment)", "الزيادة والنقصان: الـ prefix والـ postfix", "تتبع ++ و -- زي أسئلة الامتحان", "علامات المقارنة والمساواة", "برنامج المحاضرة: مقارنة بين رقمين", "اللخبطة بين == و =", "الـ logical operators: علامات AND و OR و NOT", "تمارين محلولة على الـ logical expressions", "الـ conditional operator (علامة ? :)"]
        : ["Assignment operator (=): lvalue, rvalue and a full trace", "Arithmetic operators, integer division and modulus", "Lecture program: following the value of sum", "Operator precedence: which operation is done first", "Precedence in programs: four outputs and the average of three numbers", "Accumulation operators (compound assignment)", "Increment and decrement: prefix and postfix", "Tracing ++ and -- in exam lines", "Equality and relational operators", "Lecture program: comparing two integers", "Confusing equality (==) with assignment (=)", "Logical operators: && (AND), || (OR), ! (NOT)", "Solved: evaluating logical expressions", "Conditional operator ( ? : )"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const OL = ({ items }) => html`<ol className="hf-cp3-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, mono }) => html`<div className=${'hf-cp3-tb hf-in' + (mono ? ' mono' : '')} dir=${mono ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-cp3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Out = ({ lines }) => html`<div className="hf-cp3-out hf-in"><small>${t('Screen', 'الشاشة')}</small>${lines.join('\n')}</div>`;
      const Ex = ({ children }) => html`<${Box} kind="exam">${children}</${Box}>`;
      const Pair = ({ a, b }) => html`<${Box} kind="exam">${a}<${Gap} h=${10} />${b}</${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have 31 pounds and a juice costs 3. How many can you buy, and how much is left? You just used two C++ operators.', 'معاك 31 جنيه والعصير بـ 3. تشتري كام واحد، ويفضل معاك كام؟ إنت كده استخدمت علامتين من علامات الـ <bdi dir="ltr">C++</bdi>.')}
            <${Reveal} id="r-juice">${S('10 juices: that is 31 / 3. One pound left: that is 31 % 3.', 'تشتري 10 (دي القسمة)، ويفضل جنيه (ده الباقي):<span class="ltr">31 / 3 = 10</span><span class="ltr">31 % 3 = 1</span>')}</${Reveal}></${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('This mark means: true, but not written on the slides, or the slide has a mistake.', 'العلامة دي معناها: معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Examples marked "ours" are not from the slides.', 'الأمثلة المكتوب عليها "من عندنا" مش من السلايدز.')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">3</span><span className="t">${t('= + % ++ == && ?:', 'العلامات كلها')}</span></div></div>
          <${H1}>${t('Small signs, big marks', 'علامات صغيرة ودرجات كبيرة')}</${H1}>
          <${Talk} who="dev">${t('They are only signs. How hard can it be?', 'دي مجرد علامات. هتبقى صعبة في إيه؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${t('One = or two? ++ before or after? That is where I take marks.', 'علامة يساوي واحدة ولا اتنين؟ الزيادة قبل ولا بعد؟ هنا بقى باخد الدرجات.')}</${Talk}>
          <${Box} kind="exam" title=${t('What the doctors ask', 'الدكاترة بيسألوا في إيه')}>
            <${UL} items=${A ? ['قيمة c مع <code>--a</code> أو <code>++a</code> أو <code>a++</code>: في كل الـ finals السبعة.', 'السطر <code>cout &lt;&lt; x++ &lt;&lt; --x;</code> والـ conditional operator جوه الـ cout: في كل الـ midterms.', 'الأولوية، والـ compound assignment، وأسماء العلامات.'] : ['The value of c with <code>--a</code>, <code>++a</code> or <code>a++</code>: in all 7 finals.', '<code>cout &lt;&lt; x++ &lt;&lt; --x;</code> and the conditional operator inside cout: in every midterm.', 'Precedence, compound assignment, names of the operators.']} /></${Box}>`, 0),

        page(html`
          <${H2}>${t('= means "store it"', 'علامة يساوي معناها: خزّن')}</${H2}>
          <${Def}>${X('An <b>assignment operator (=)</b> is the operator used to <b>assign a new value to a variable</b>.', 'الـ <b>assignment operator</b> (علامة <code>=</code>) شغلته إنه <b>يحط قيمة جديدة في variable</b>.')}</${Def}>
          <${Two} a=${['lvalue', t('Left value. It <b>has to be a variable</b>.', 'اللي على الشمال. <b>لازم يكون variable</b>.')]} b=${['rvalue', t('Right value: a constant, a variable, the result of an operation, or any combination.', 'اللي على اليمين: رقم ثابت، أو variable، أو ناتج عملية، أو خليط منهم.')]} />
          <${Box} kind="watch">${S('Both lines are <b>compilation errors</b>: the left side is not a variable.', 'السطرين دول <b>compilation error</b> لأن الشمال مش variable:')}<${Code} lines=${['5 = a;', 'a + b = 9;']} /></${Box}>
          <${Talk} who="mem">${t('I am the box on the left. Give me a value and I throw the old one away.', 'أنا الصندوق اللي على الشمال. ادّيني قيمة وأنا هرمي القديمة.')}</${Talk}>`, 0),

        page(html`
          <${H2}>${t('Four ways to store', 'أربع طرق للتخزين')}</${H2}>
          <${Code} lines=${[['a = 5;', t('a constant', 'رقم ثابت')], ['a = b;', t('a copy of b', 'نسخة من b')], ['a = 2+(b=5);', t('b is 5, a is 7', 'الناتج 7')], ['a = b = c = 5;', t('all three 5', 'التلاتة 5')]]} />
          <${UL} items=${A ? ['التالت: b بتاخد 5 الأول، وبعدها a بتاخد 2 زائد 5 يعني <b>7</b>.', 'الرابع: التنفيذ <b>من اليمين للشمال</b> ‡: الأول c وبعدها b وبعدها a.'] : ['Third line: b = 5 first; then a = 2 + b, so a is <b>7</b>.', 'Fourth line: done <b>from right to left</b> ‡: c, then b, then a.']} />
          <${Box} kind="watch" title=${t('A copy, not a link', 'نسخة مش ربط')}>${S('<code>a = b;</code> copies the value of b <b>at that moment</b>. If b changes later, a does not. And the old value of a is lost.', 'السطر <code>a = b;</code> بينسخ قيمة b <b>في اللحظة دي بس</b>. لو b اتغيرت بعد كده a مش هتتغير، والقيمة القديمة بتاعة a بتضيع.')}</${Box}>
          <${Dumb} qa=${A ? [['قيمة المتغير كام قبل أول تخزين؟', 'قيمة مش معروفة (garbage). في التتبع بنكتبها علامة استفهام.']] : [['What is in a variable before the first assignment?', 'An unknown garbage value. In a trace we write ? for it.']]} />`, 0),

        page(html`<${Fig} name="cp-assign" head=${t("The lecture's program, line by line", 'برنامج المحاضرة سطر سطر')} />`, 0),

        page(html`<${Ex}>${mq('x-ab', /^What is the output\?int a, b;/)}</${Ex}>
          <${Hand} arrow="up">${t('write the values beside every line', 'اكتب القيم جنب كل سطر')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('The five arithmetic operators', 'العمليات الحسابية الخمسة')}</${H2}>
          <${TB} cols="1.2fr 34px 1.5fr 62px" rows=${A ? [['العملية', '', 'بتعمل إيه', 'x=17, y=5'], ['Addition', '+', 'بتجمع', '22'], ['Subtraction', '-', 'بتطرح التاني من الأول', '12'], ['Multipli&shy;cation', '*', 'بتضرب', '85'], ['Division', '/', 'بتقسم الأول على التاني', '3'], ['Modulus', '%', 'باقي القسمة', '2']] : [['Operator', '', 'Action', 'x=17, y=5'], ['Addition', '+', 'Adds operands', '22'], ['Subtraction', '-', 'Subtracts second from first', '12'], ['Multipli&shy;cation', '*', 'Multiplies operands', '85'], ['Division', '/', 'Divides first by second', '3'], ['Modulus', '%', 'Remainder of divide operation', '2']]} />
          <${Talk} who="dev">${t('17 / 5 is 3.4 on my calculator!', 'الآلة الحاسبة بتقول 3.4!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${t('You gave me two integers, so you get an integer back.', 'إنت ادّيتني رقمين صحاح، فهرجّعلك رقم صحيح.')}</${Talk}>`, 1),

        page(html`
          <${H2}>${t('Cut, not rounded', 'بيتشال، مش بيتقرّب')}</${H2}>
          <${P} small=${true}>${X('<b>Integer division:</b> when both sides of / are integers, the result is an integer and the fraction is <b>cut off</b>.', '<b>قسمة الأعداد الصحيحة:</b> لو الطرفين integers الناتج integer، والكسر <b>بيتشال</b>.')}</${P}>
          <${Code} lines=${['31/3  = 10', ['19/10 = 1', t('not 2!', 'مش 2!')], '3/6   = 0', '2/4   = 0']} />
          <${P} small=${true}>${X('<b>Modulus %</b> gives the <b>remainder</b>: 31 = 3 * 10 + 1. If the first number is smaller, it is the remainder itself.', 'علامة <b>%</b> بتجيب <b>الباقي</b>. ولو الرقم الأول أصغر، هو نفسه الباقي:<span class="ltr">31 = 3 * 10 + 1</span>')}</${P}>
          <${Code} lines=${['31%3 = 1', '3%6  = 3']} />
          <${Box} kind="watch">${S('% works with <b>integers only</b>. With a float or a double the program does not compile ‡.', 'علامة % مع <b>الـ integers بس</b>. لو طرف float أو double البرنامج مش هيعمل compile ‡.')}</${Box}>`, 1),

        page(html`<${Fig} name="cp-divmod" head=${t('Full groups and leftovers', 'مجموعات كاملة وباقي')} />
          <${Hand}>${t('try x smaller than y', 'جرّب x أصغر من y')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('The float that lost its fraction', 'الـ float اللي ضاع منه الكسر')}</${H2}>
          <${Code} lines=${[['float a = 31/3;', t('a is 10', 'الناتج 10')], ['float b = 31%3;', t('b is 1', 'الناتج 1')], ['int   c = 31/3;', t('c is 10', 'الناتج 10')], ['int   d = 31%3;', t('d is 1', 'الناتج 1')]]} />
          <${Box} kind="watch" title=${t('Slide error ‡', 'غلطة في السلايد ‡')}>${S('The slide writes a = 10.3 and b = 1.00. But 31 and 3 are integers, so the division gives 10 <b>before</b> it is stored in the float. And cout prints b as 1.', 'السلايد كاتب إن a بـ 10.3 و b بـ 1.00. بس 31 و 3 integers، فالقسمة طلعت 10 <b>قبل</b> ما تتخزن في الـ float. والـ cout بيطبع b على إنها 1.')}</${Box}>
          <${P} small=${true}>${X('To keep the fraction, make one side a decimal number ‡:', 'عشان الكسر يفضل، خلي طرف منهم رقم عشري ‡:')}</${P}>
          <${Code} lines=${['float a = 31.0/3;', 'cout << a;']} /><${Out} lines=${['10.3333']} />`, 1),

        page(html`<${Pair} a=${mq('x-b5', /^After a = 2\+\(b=5\)/)} b=${mq('x-mod', /^What is stored in d/)} />`, 1),

        page(html`
          <${H2}>${t('Three jobs for / and %', 'تلات شغلانات للقسمة والباقي')}</${H2}>
          <${TB} cols="78px 1fr" rows=${A ? [['التعبير', 'بيعمل إيه'], ['<bdi dir="ltr">n % 2</bdi>', 'بيطلع 0 لو العدد زوجي، ومش 0 لو فردي'], ['<bdi dir="ltr">n % 10</bdi>', 'آخر رقم: من 472 بيطلع 2'], ['<bdi dir="ltr">n / 10</bdi>', 'بيشيل آخر رقم: من 472 بيطلع 47']] : [['Expression', 'What it does'], ['n % 2', '0 for an even number, not 0 for an odd one'], ['n % 10', 'the last digit: 472 gives 2'], ['n / 10', 'removes the last digit: 472 gives 47']]} />
          <${P} small=${true}>${X('You will meet all three in later programs.', 'التلاتة هيقابلوك في البرامج الجاية.')}</${P}>
          <${H3}>${t('Quotes switch the calculator off', 'الـ quotes بتقفل الآلة الحاسبة')}</${H3}>
          <${Code} lines=${['int x = 7;', 'cout << x+x << endl;', 'cout << "x+x";']} /><${Out} lines=${['14', 'x+x']} />
          <${Hand}>${t('inside quotes = text, outside = a number', 'جوه الـ quotes كلام، وبره رقم')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Midterm lines: what prints?', 'سطور الـ midterm: هيطبع إيه؟')}</${H2}>
          <${Box} kind="exam" title=${t('Midterms 2023/24 and 2022/23', 'من midterms سنتين')}>
            <${P} small=${true}>${X('<b>2023/24 A</b> (x=7) and <b>B</b> (x=3)', 'نموذج A و x بـ 7، ونموذج B و x بـ 3 (<bdi dir="ltr">2023/24</bdi>)')}</${P}>
            <${Code} lines=${['cout << x+x;   // A', 'cout << x*x;   // B']} />
            <${Reveal} id="m-1"><${Hand}>${t('A prints 14, B prints 9', 'الأول 14 والتاني 9')}</${Hand}></${Reveal}>
            <${P} small=${true}>${X('<b>2022/23 B</b> (x=4, y=10)', 'نموذج B و x بـ 4 و y بـ 10 (<bdi dir="ltr">2022/23</bdi>)')}</${P}>
            <${Code} lines=${['cout << x * y << " = "', '     << y * x;']} />
            <${Reveal} id="m-2">${S('4 * 10 = 40, then the text with its two spaces, then 40: <b>40 = 40</b>', 'الضرب 40، وبعده الكلام بمسافتينه، وبعده 40:<span class="ltr"><b>40 = 40</b></span>')}</${Reveal}>
            <${Code} lines=${['cout << "x+y=\\t" << x+y;']} />
            <${Reveal} id="m-3">${S('The text x+y=, then a tab (\\t), then 4 + 10 = <b>14</b>.', 'الكلام زي ما هو، وبعده مسافة tab، وبعدها الجمع <b>14</b>.')}</${Reveal}></${Box}>`, 1),

        page(html`
          <${H2}>${t('Follow the value of sum', 'امشي ورا قيمة sum')}</${H2}>
          <${P} small=${true}>${X('The right side is calculated with the <b>old</b> value; the result then replaces it.', 'اليمين بيتحسب بالقيمة <b>القديمة</b>، وبعدها الناتج بياخد مكانها.')}</${P}>
          <${Code} lines=${['int sum = 0;', 'cout << " the value of sum is"', '     << " initially set to "', '     << sum << endl;', 'sum = sum + 98;', 'cout << "sum is now: "', '     << sum << endl;']} />
          <${P} small=${true}>${X('The lecture repeats the last cout after <code>sum - 70</code>, <code>sum * 20</code>, <code>sum / 6</code> and <code>sum % 3</code>. What is the output?', 'المحاضرة بتكرر آخر cout بعد كل عملية من دول، وبتسأل عن الـ output:<span class="ltr">sum - 70, sum * 20, sum / 6, sum % 3</span>')}</${P}>
          <${Reveal} id="r-sum"><${Out} lines=${[' the value of sum is initially set to 0', 'sum is now: 98', ' sum is now: 28', 'sum is now : 560', 'sum is now:93', 'sum is now:0']} /></${Reveal}>`, 2),

        page(html`<${Fig} name="cp-sumrun" head=${t('int or float: the last two lines differ', 'الـ int والـ float: الفرق في آخر سطرين')} />`, 2),

        page(html`
          <${Box} kind="watch" title=${t('Slide errors ‡', 'غلطات في السلايد ‡')}>${S('The slide declares <code>float sum</code> and then writes <code>sum % 3</code>: it does not compile. Use int, or fmod of the cmath library. It also misses a ) and uses curly quotes.', 'السلايد معرّف sum على إنها float وعامل % عليها: مش بيعمل compile. استخدم int أو fmod. وكمان ناقص قوس، والـ quotes مايلة.')}</${Box}>
          <${Ex}>${mq('x-sum', /^What is the last value printed/)}</${Ex}>`, 2),
        page(html`
          <${H2}>${t('Who goes first?', 'مين يتنفذ الأول؟')}</${H2}>
          <${TB} cols="74px 1fr" rows=${A ? [['العلامات', 'ترتيب التنفيذ'], ['<bdi dir="ltr">( )</bdi>', '<b>الأول.</b> لو جوه بعض، ابدأ باللي جوه خالص. ولو كذا قوس جنب بعض، من الشمال لليمين.'], ['<bdi dir="ltr">* / %</bdi>', '<b>التاني.</b> لو كذا واحدة، من الشمال لليمين.'], ['<bdi dir="ltr">+ -</bdi>', '<b>الآخر.</b> لو كذا واحدة، من الشمال لليمين.']] : [['Operators', 'Order of evaluation'], ['( )', '<b>First.</b> If nested, the innermost pair is evaluated first. Several pairs on the same level: left to right.'], ['* / %', '<b>Second.</b> If there are several, left to right.'], ['+ -', '<b>Last.</b> If there are several, left to right.']]} />
          <${H3}>${t('Same level: left to right', 'نفس المستوى: من الشمال لليمين')}</${H3}>
          <${Code} lines=${[['10 - 4 - 3 = 6 - 3 = 3', t('not 9', 'مش 9')], ['24 / 4 * 2 = 6 * 2 = 12', t('not 3', 'مش 3')]]} />
          <${Box} kind="watch">${S('Multiplication is <b>not</b> done before division, and addition is <b>not</b> done before subtraction. The one on the left goes first.', 'الضرب <b>مش</b> قبل القسمة، والجمع <b>مش</b> قبل الطرح. اللي على الشمال هو الأول.')}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Six numbers over one line', 'ست أرقام على سطر واحد')}</${H2}>
          <${P} small=${true}>${X('Algebra writes z = pr % q + w/x - y. In C++ you must write the multiplication:', 'في الجبر بنكتب pr لازقين. في الـ <bdi dir="ltr">C++</bdi> لازم تكتب علامة الضرب:')}</${P}>
          <${Code} lines=${['z = p * r % q + w / x - y;', '  6   1   2   4   3   5']} />
          <${P} small=${true}>${X('The assignment = is <b>last</b>. With p=7, r=3, q=4, w=20, x=5, y=2:', 'التخزين بعلامة <code>=</code> <b>آخر حاجة</b>. نفس السطر بأرقام:<span class="ltr">p=7, r=3, q=4, w=20, x=5, y=2</span>')}</${P}>
          <${Code} lines=${['1) 7 * 3  = 21', '2) 21 % 4 = 1', '3) 20 / 5 = 4', '4) 1 + 4  = 5', '5) 5 - 2  = 3', '6) z      = 3']} />
          <${H3}>${t('Nested parentheses', 'أقواس جوه أقواس')}</${H3}>
          <${Code} lines=${['2 * (3 + (8 - 2) / 2)', '2 * (3 + 6 / 2)', '2 * (3 + 3)', '2 * 6 = 12']} />`, 3),

        page(html`<${Fig} name="cp-precedence" head=${t('One operation at a time', 'عملية واحدة كل مرة')} />`, 3),

        page(html`<${Pair} a=${mq('x-second', /which operator is applied second/)} b=${mq('x-high', /^Which operator has highest precedence/)} />`, 3),

        page(html`<${Pair} a=${mq('x-rtl', /^If an expression contains more than one operator/)} b=${mq('x-addsub', /^In C\+\+ addition is always evaluated/)} />`, 3),

        page(html`
          <${H2}>${t('The whole ladder ‡', 'السلم كله ‡')}</${H2}>
          <${P} small=${true}>${X("The slide's table has only the arithmetic. This is the order of every operator in this chapter, highest first:", 'جدول السلايد فيه الحساب بس. ده ترتيب كل علامات الفصل من الأعلى للأقل:')}</${P}>
          <${TB} mono=${true} cols="40px 1fr 1fr" rows=${[['', t('operators', 'العلامات'), t('job', 'الشغلانة')], ['1', '( )', 'parentheses'], ['2', '++ -- !', 'change by 1, NOT'], ['3', '* / %', 'arithmetic'], ['4', '+ -', 'arithmetic'], ['5', '&lt;&lt; &gt;&gt;', 'cout, cin'], ['6', '&lt; &lt;= &gt; &gt;=', 'compare'], ['7', '== !=', 'equality'], ['8', '&amp;&amp;', 'AND'], ['9', '||', 'OR'], ['10', '?: = += -= ...', 'choose, assign']]} />
          <${Hand}>${t('ours: calculate, compare, combine, then store', 'من عندنا: احسب، قارن، اجمع الشروط، وبعدها خزّن')}</${Hand}>
          <${P} small=${true}>${X('Row 5 explains why a comparison inside cout needs parentheses.', 'الصف 5 بيقولك ليه المقارنة جوه الـ cout محتاجة قوسين.')}</${P}>`, 3),

        page(html`
          <${H2}>${t('Four lines, four surprises', 'أربع سطور وأربع مفاجآت')}</${H2}>
          <${Code} lines=${['float a, b, c, d;', 'a = 8 + 2 * 3;', 'b = ( 5 * 2 - 3 ) / 6;', 'c = 5 * 2 - 3 / 6;', 'd = 4 + 2 / 4 * 8;']} />
          <${P} small=${true}>${X('The lecture prints them. Work them out first!', 'المحاضرة بتطبعهم. احسبهم الأول بإيدك!')}</${P}>
          <${Reveal} id="r-four"><${TB} mono=${true} cols="30px 1fr 44px" rows=${[['', t('steps', 'الخطوات'), t('value', 'الناتج')], ['a', '2*3 = 6, 8+6 = 14', '14'], ['b', '10-3 = 7, 7/6 = 1', '1'], ['c', '3/6 = 0, 10-0 = 10', '10'], ['d', '2/4 = 0, 0*8 = 0, 4+0', '4']]} /><${Gap} /><${Out} lines=${['a=14', 'b=1', 'c=10', 'd=4']} /></${Reveal}>
          <${P} small=${true}>${X('The variables are float, but the numbers are int, so every / here is an integer division. With 6.0, b would be 1.16667 ‡.', 'المتغيرات float بس الأرقام int، فكل قسمة هنا صحيحة. لو كتبت 6.0 كانت b هتطلع 1.16667 ‡.')}</${P}>`, 4),

        page(html`<${Ex}>${mq('x-b6', /^What does this print\?float b;/)}</${Ex}>
          <${Hand} arrow="up">${t('b and c: same numbers, the parentheses decide', 'نفس الأرقام في b و c، والأقواس بتفرق')}</${Hand}>`, 4),

        page(html`<${Ex}>${mq('x-248', /^What is the value of 4 \+ 2 \/ 4 \* 8/)}</${Ex}>
          <${Box} kind="brain">${S('What if you write <code>4 + 2 / 4.0 * 8</code>? (ours)', 'طب لو كتبت 4.0 بدل 4 في القسمة؟ (من عندنا)<span class="ltr"><code>4 + 2 / 4.0 * 8</code></span>')}
            <${Reveal} id="r-40">${S('2 / 4.0 = 0.5, then 0.5 * 8 = 4, then 4 + 4 = <b>8</b>.', 'القسمة بقت 0.5، وبعدها في 8 تطلع 4، وبعدها الجمع <b>8</b>.')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${H2}>${t('The average that is not an average', 'متوسط مش متوسط')}</${H2}>
          <${Ex}>${mq('x-avg', /^With grade1 = 8\.5/)}</${Ex}>
          <${P} small=${true}>${X('The <b>true</b> line does the sum first: 29.5 / 3.0.', 'السطر <b>الصح</b> بيجمع الأول، وبعدها 29.5 على 3.0:')}</${P}>
          <${Code} lines=${['avg = (grade1 + grade2', '       + grade3) / 3.0;']} />
          <${P} small=${true}>${X('The program prints <b>the average is 9.83333</b>.', 'البرنامج بيطبع:<span class="ltr"><b>the average is 9.83333</b></span>')}</${P}>`, 4),

        page(html`
          <${H2}>${t('Shorthand: compound assignment', 'الاختصار: compound assignment')}</${H2}>
          <${P} small=${true}>${X('To modify a variable by <b>performing an operation on the value currently stored in it</b>, use <b>compound assignment operators</b>. The slides also say <b>accumulation operators</b>.', 'عشان تغيّر variable <b>بعملية على القيمة اللي متخزنة فيه</b>، استخدم الـ <b>compound assignment operators</b>. السلايدات بتسميهم كمان <b>accumulation operators</b>.')}</${P}>
          <${TB} mono=${true} cols="40px 1.35fr 1fr" rows=${[['', t('long', 'الطويلة'), t('short', 'المختصرة')], ['+=', 'sum = sum + 10;', 'sum += 10;'], ['-=', 'score = score - 22;', 'score -= 22;'], ['*=', 'x = x * z;', 'x *= z;'], ['/=', 'x = x / y;', 'x /= y;'], ['%=', 'x = x % y;', 'x %= y;']]} />
          <${H3}>${t("The lecture's program", 'برنامج المحاضرة')}</${H3}>
          <${Code} lines=${['int a, b = 3;', ['a = b;', t('a is 3', 'بقت 3')], ['a += 2;', t('same as a = a+2', 'زوّد 2')], 'cout << a;']} />
          <${Out} lines=${['5']} />`, 5),

        page(html`<${H2}>${t('Be the computer', 'اعمل نفسك الكمبيوتر')}</${H2}><${TraceGame} />`, 5),

        page(html`
          <${H2}>${t('Three ways to get it wrong', 'تلات طرق تغلط فيها')}</${H2}>
          <${Box} kind="watch">
            ${S('<b>1. The right side is finished first</b> ‡. With x = 5 this gives 25, not 13:', '<b>الأولى:</b> اليمين كله بيتحسب الأول ‡. لو x بـ 5 الناتج 25 مش 13:')}
            <${Code} lines=${['x *= 2 + 3;', 'x = x * (2 + 3);  // the same']} />
            ${S('<b>2. No space</b> between the two characters. This does not compile ‡:', '<b>التانية:</b> من غير مسافة بين العلامتين. السطر ده مش بيعمل compile ‡:')}
            <${Code} lines=${['x + = 2;']} />
            ${S('<b>3. Keep the order.</b> This is only a = 15; the old value is lost ‡:', '<b>التالتة:</b> الترتيب مهم. السطر ده بيخزن 15 بس، والقديمة بتضيع ‡:')}
            <${Code} lines=${['a =+ 15;']} /></${Box}>
          <${P} small=${true}>${X("The slide's table mixes <code>Sum</code> and <code>sum</code>. C++ is case sensitive: use one spelling.", 'جدول السلايد كاتب <code>Sum</code> مرة و <code>sum</code> مرة. الـ <bdi dir="ltr">C++</bdi> بتفرّق بين الكبير والصغير، فاثبت على شكل واحد.')}</${P}>`, 5),

        page(html`<${Pair} a=${mq('x-comp', /^Which of the following is an example of compound/)} b=${mq('x-add1', /^To add a value 1 to variable x/)} />`, 5),

        page(html`<${Ex}>${mq('x-dbl', /^What is the value of x after the following/)}</${Ex}>
          <${Reveal} id="r-dbl" label=${t('Show the steps', 'ورّيني الخطوات')}><${Code} lines=${['2.0 * 3.0 = 6', 'x = 5 + 6 = 11', 'x = 11 - 2 = 9']} />${S('cout prints it as 9.', 'الـ cout بيطبعها 9.')}</${Reveal}>`, 5),
        page(html`
          <${H2}>${t('Plus one, minus one', 'زوّد واحد، نقّص واحد')}</${H2}>
          <${P} small=${true}>${X('The <b>increase operator (++)</b> and the <b>decrease operator (--)</b> increase or reduce <b>by one</b> the value stored in a variable. They are equivalent to <b>+=1</b> and <b>-=1</b>.', 'علامة <b>الزيادة</b> <code>++</code> وعلامة <b>النقصان</b> <code>--</code> بيزوّدوا أو ينقّصوا قيمة الـ variable <b>واحد بس</b>، زي <code>+=1</code> و <code>-=1</code>.')}</${P}>
          <${Code} lines=${['C++;', 'C += 1;', ['C = C + 1;', t('all three the same', 'التلاتة زي بعض')]]} />
          <${P} small=${true}>${X('It can stand in two places:', 'ممكن تيجي في مكانين:')}</${P}>
          <${Two} a=${['Prefix', t('<code>++a</code><br />before the variable identifier', 'الشكل <code>++a</code>:<br />قبل اسم الـ variable')]} b=${['Suffix', t('<code>a++</code><br />after it. Also called <b>postfix</b> ‡', 'الشكل <code>a++</code>:<br />بعد الاسم، واسمه كمان <b>postfix</b> ‡')]} />
          <${Dumb} qa=${A ? [['لو العلامة لوحدها في السطر، تفرق؟', 'لأ، <code>a++;</code> زي <code>++a;</code>. الفرق بيبان لما القيمة تُستخدم في نفس السطر ‡.']] : [['Alone on a line, does the place matter?', 'No: <code>a++;</code> and <code>++a;</code> do the same. The difference appears only when the value is used in the same statement ‡.']]} />`, 6),

        page(html`<${Pair} a=${mq('x-dec2', /^The decrement operator/)} b=${mq('x-inc', /is the increment Operator/)} />`, 6),

        page(html`
          <${H2}>${t('Change first, or use first', 'غيّر الأول ولا استخدم الأول')}</${H2}>
          <${Two} a=${['++B', t('The value is increased <b>before</b> the result of the expression is evaluated. <b>Change, then use.</b>', 'القيمة بتزيد <b>قبل</b> ما التعبير يتحسب. <b>غيّر وبعدين استخدم.</b>')]} b=${['B++', t('The old value is used in the expression, <b>then</b> the variable is increased. <b>Use, then change.</b>', 'القيمة القديمة بتتستخدم، <b>وبعدين</b> الـ variable يزيد. <b>استخدم وبعدين غيّر.</b>')]} />
          <${H3}>${t('Example 1', 'المثال الأول')}</${H3}>
          <${Code} lines=${['B = 3;', ['A = ++B;', t('A is 4, B is 4', 'الاتنين 4')]]} />
          <${H3}>${t('Example 2', 'المثال التاني')}</${H3}>
          <${Code} lines=${['B = 3;', ['A = B++;', t('A is 3, B is 4', 'الأولى 3 والتانية 4')]]} />
          <${Hand}>${t('B ends as 4 in both. Only A is different.', 'في الحالتين B بقت 4، والفرق في A بس')}</${Hand}>`, 6),

        page(html`<${Fig} name="cp-prepost" head=${t('Build the exam line', 'ركّب سطر الامتحان')} />`, 6),

        page(html`<${Pair} a=${mq('x-bpp', /^After B = 3; A = B\+\+/)} b=${mq('x-20', /^When a=20, c= --a/)} />`, 6),

        page(html`
          <${H2}>${t('How to trace it', 'تتتبعها إزاي')}</${H2}>
          <${OL} items=${A ? ['لو العلامة <b>قبل</b> الاسم، غيّر الـ variable دلوقتي.', 'احسب السطر بالقيمة الحالية.', 'لو العلامة <b>بعد</b> الاسم، غيّر الـ variable في الآخر.'] : ['If the operator is <b>before</b> the name, change the variable now.', 'Calculate the line with the current value.', 'If the operator is <b>after</b> the name, change the variable at the end.']} />
          <${P} small=${true}>${X('Every line starts again with <b>a = 8</b>. Cover the last two columns and try:', 'كل سطر بيبدأ من جديد و <bdi dir="ltr">a = 8</bdi>. غطّي آخر عمودين وجرّب:')}</${P}>
          <${TB} mono=${true} cols="1.15fr 1.25fr 34px 34px" rows=${[['', t('steps', 'الخطوات'), 'c', 'a'], ['c = a++ + 2;', '8+2, then a+1', '10', '9'], ['c = ++a + 2;', 'a=9, then 9+2', '11', '9'], ['c = a-- * 2;', '8*2, then a-1', '16', '7'], ['c = --a * 2;', 'a=7, then 7*2', '14', '7'], ['c = a++ / 3;', '8/3=2, then a+1', '2', '9'], ['c = ++a / 3;', 'a=9, then 9/3', '3', '9']]} />
          <${Hand}>${t('the next three pages: the same question from six finals', 'التلات صفحات الجايين: نفس السؤال من الـ finals')}</${Hand}>`, 7),

        page(html`<${Pair} a=${mq('x-15', /^When a=15, c= --a/)} b=${mq('x-12', /^When a=12, c= --a/)} />`, 7),
        page(html`<${Pair} a=${mq('x-10', /^When a=10, c= --a/)} b=${mq('x-7', /^When a=7, c= a\+\+/)} />`, 7),
        page(html`<${Pair} a=${mq('x-6', /^When a=6, c= \+\+a/)} b=${mq('x-19', /^When a=19, c= \+\+a\/2/)} />`, 7),

        page(html`
          <${H2}>${t('The midterm line', 'سطر الـ midterm المشهور')}</${H2}>
          <${Code} lines=${['int n = 4;', ['cout << n++ << endl;', t('prints 4', 'بيطبع 4')], ['cout << n << endl;', t('prints 5', 'بيطبع 5')], ['cout << --n << endl;', t('prints 4', 'بيطبع 4')]]} />
          <${P} small=${true}>${X('Now both in one line, with x = 6:', 'دلوقتي الاتنين في سطر واحد و x بـ 6:')}</${P}>
          <${Code} lines=${['cout << x++ << --x;']} /><${Out} lines=${['66']} />
          <${P} small=${true}>${X('x++ prints the old 6 and x becomes 7; --x makes it 6 again and prints 6. Nothing between them prints a <b>space</b>.', 'الأولى طبعت 6 القديمة و x بقت 7، والتانية رجّعتها 6 وطبعتها. ومفيش حاجة بينهم بتطبع <b>مسافة</b>.')}</${P}>
          <${Box} kind="watch">${S('It changes x twice in one statement. Left to right is guaranteed only since C++17; before that the result is not defined. The exams expect left to right, and g++ gives the same ‡.', 'السطر بيغيّر x مرتين. الترتيب من الشمال لليمين مضمون من <bdi dir="ltr">C++17</bdi> بس، وقبلها النتيجة مش محددة. الامتحان عايز من الشمال لليمين، والـ g++ بيطلع نفس الحل ‡.')}</${Box}>`, 7),

        page(html`
          <${H2}>${t('It came in every midterm', 'جه في كل الـ midterms')}</${H2}>
          <${Box} kind="exam">
            <${P} small=${true}>${X('<code>cout &lt;&lt; x++ &lt;&lt; --x;</code> Write each output before you look.', 'اكتب الناتج قبل ما تبص:<span class="ltr"><code>cout &lt;&lt; x++ &lt;&lt; --x;</code></span>')}</${P}>
            <${TB} mono=${true} cols="1.6fr 1fr" rows=${[['midterm', t('value', 'القيمة')], ['undated, set 1', 'x = 9'], ['undated, set 2', 'x = 5'], ['2023/24 A', 'x = 7'], ['2023/24 B', 'x = 10'], ['2022/23 B', 'y = 10']]} /><${Gap} />
            <${Reveal} id="r-mid"><${Out} lines=${['99', '55', '77', '1010', '1010']} />${S('The same number twice, with no space.', 'نفس الرقم مرتين لازقين من غير مسافة.')}</${Reveal}></${Box}>
          <${P} small=${true}>${X('In your own programs, change a variable only once in a statement: write two cout lines.', 'في برامجك إنت غيّر الـ variable مرة واحدة في الجملة، واكتبها على سطرين cout.')}</${P}>`, 7),

        page(html`
          <${H2}>${t('Asking questions', 'نسأل بقى')}</${H2}>
          <${P} small=${true}>${X('To evaluate a comparison between two expressions we use the <b>relational and equality operators</b>. The result is a <b>Boolean value</b>: only <b>true</b> or <b>false</b>.', 'عشان نقارن بين تعبيرين بنستخدم الـ <b>relational and equality operators</b>. النتيجة <b>Boolean</b>: يا <b>true</b> يا <b>false</b>.')}</${P}>
          <${TB} cols="44px 82px 1fr" rows=${[['', t('Kind', 'النوع'), t('Meaning', 'المعنى')], ['&gt;', 'Relational', t('greater than', 'أكبر من')], ['&lt;', 'Relational', t('less than', 'أصغر من')], ['<bdi dir="ltr">&gt;=</bdi>', 'Relational', t('greater than or equal to', 'أكبر من أو يساوي')], ['<bdi dir="ltr">&lt;=</bdi>', 'Relational', t('less than or equal to', 'أصغر من أو يساوي')], ['==', 'Equality', t('equal to', 'يساوي')], ['!=', 'Equality', t('not equal to', 'مش يساوي')]]} />
          <${P} small=${true}>${X('Two characters are written with <b>no space</b> between them.', 'العلامة اللي من حرفين بتتكتب <b>من غير مسافة</b>.')}</${P}>
          <${Code} lines=${['(7 == 5)   // false', '(5 > 4)    // true', '(3 != 2)   // true', ['(6 >= 6)   // true', t('equal is ok', 'التساوي مقبول')], '(5 < 5)    // false']} />`, 8),

        page(html`
          <${H2}>${t('Compare anything', 'قارن أي حاجة')}</${H2}>
          <${P} small=${true}>${X('Any valid expression can be used. With <b>a = 2, b = 3, c = 6</b>:', 'ينفع أي تعبير صحيح. القيم:<span class="ltr">a = 2, b = 3, c = 6</span>')}</${P}>
          <${Code} lines=${['(a == 5)     // false', '(a*b >= c)   // true:  6 >= 6', '(b+4 > a*c)  // false: 7 > 12', '((b=2) == a) // true:  2 == 2']} />
          <${Box} kind="watch">${S('<code>(b=2)</code> is an <b>assignment</b>, not a question: b becomes 2, then 2 is compared with a. After this line b is 2, not 3.', 'التعبير <code>(b=2)</code> <b>assignment</b> مش سؤال: b بقت 2، وبعدها اتقارنت بـ a. بعد السطر ده b بـ 2 مش 3.')}</${Box}>
          <${P} small=${true}>${X('Arithmetic comes <b>before</b> the comparison. cout shows true as <b>1</b> and false as <b>0</b>, and needs parentheses ‡:', 'الحساب بيتنفذ <b>قبل</b> المقارنة. والـ cout بيطبع true على إنها <b>1</b> و false على إنها <b>0</b>، ومحتاج قوسين ‡:')}</${P}>
          <${Code} lines=${['cout << (a > b);']} />`, 8),

        page(html`<${Ex}>${mq('x-236', /^Suppose a = 2, b = 3 and c = 6/)}</${Ex}>
          <${Hand} arrow="up">${t('calculate both sides, then compare', 'احسب الطرفين الأول وبعدها قارن')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('Two numbers, six questions', 'رقمين وست أسئلة')}</${H2}>
          <${P} small=${true}>${X('The lecture reads two integers and tests them with the six operators, one <code>if</code> for each:', 'برنامج المحاضرة بيقرا رقمين ويجرّب عليهم الست علامات، كل واحدة في <code>if</code>:')}</${P}>
          <${Code} lines=${['cin >> num1 >> num2;', 'if ( num1 == num2 )', '  cout << num1', '       << " is equal to "', '       << num2 << endl;']} />
          <${UL} items=${A ? ['الـ <b>if statement</b> بتختبر الشرط: لو <b>true</b> الـ body بيتنفذ، ولو لأ <b>بيتساب</b>.', 'لو الـ body أكتر من جملة، حطهم بين <b>braces</b> <code>{ }</code>.', 'كل مرة بيطلع <b>تلات سطور بالظبط</b>.'] : ['The <b>if statement</b> tests the truth of the condition. True: the body is <b>executed</b>. If not, it is <b>skipped</b>.', 'Several statements in a body go between <b>braces { }</b>.', 'Every run prints <b>exactly three lines</b>.']} />
          <${P} small=${true}>${X('Input <b>22 12</b> prints:', 'لو دخّلت 22 و 12:')}</${P}>
          <${Out} lines=${['22 is not equal to 12', '22 is greater than 12', '22 is greater than or equal to 12']} />
          <${P} small=${true}>${X('The slide forgets the space after "less than" and "greater than" ‡.', 'السلايد ناسي المسافة بعد جملتين الأصغر والأكبر ‡.')}</${P}>`, 9),

        page(html`<${Fig} name="cp-sixtests" head=${t('Try 3 7, then 22 12, then 7 7', 'جرّب 3 و 7، وبعدها 22 و 12، وبعدها 7 و 7')} />`, 9),
        page(html`
          <${Fireside} sub=${t('Tonight: = and ==', 'الليلة: علامة واحدة قصاد علامتين')} />
          <${Chat} names=${['=', '==']} lines=${A ? [[0, 'أنا الـ <b>assignment</b>: بحط اللي على اليمين في اللي على الشمال.'], [1, 'وأنا الـ <b>equality</b>: بسأل هل الطرفين متساويين.'], [0, 'لو كتبتوني جوه if، هخزّن برضه.'], [1, 'ودي المصيبة! الـ 4 مش صفر، فالشرط true دايمًا.']] : [[0, 'I am <b>assignment</b>: I put the right value in the variable at my left.'], [1, 'I am <b>equality</b>: I compare whether my two sides are equal.'], [0, 'Put me in an if, and I still store.'], [1, 'That is the trap! 4 is nonzero, so your condition is always true.']]} />
          <${Code} lines=${[['if ( payCode == 4 )', t('checks', 'بيسأل')], '  cout << "You get a bonus!"', '       << endl;']} />
          <${Code} lines=${[['if ( payCode = 4 )', t('sets it to 4!', 'بيخزّن 4!')], '  cout << "You get a bonus!"', '       << endl;']} />
          <${P} small=${true}>${X('The second is <b>not a syntax error</b>: it compiles (-Wall gives only a warning). It is a <b>logic</b> error ‡.', 'التاني <b>مش syntax error</b>: بيعمل compile وممكن يطلع warning بس. ده <b>logic error</b> ‡.')}</${P}>`, 10),

        page(html`<${Fig} name="cp-bonus" head=${t('Who gets the bonus?', 'مين ياخد الـ bonus؟')} />`, 10),

        page(html`<${Ex}>${mq('x-pay', /^payCode holds 1/)}</${Ex}>
          <${Box} kind="brain">${S('A number used as a condition is true if it is nonzero and false if it is zero. So what does <code>if ( n = 0 )</code> do?', 'أي رقم كشرط بيبقى true لو مش صفر، و false لو صفر. يبقى الشرط ده هيعمل إيه؟<span class="ltr"><code>if ( n = 0 )</code></span>')}
            <${Reveal} id="r-n0">${S('It stores 0 in n, and the condition is always false ‡.', 'بيخزّن 0 في n، والشرط دايمًا false ‡.')}</${Reveal}></${Box}>`, 10),

        page(html`
          <${H2}>${t('AND, OR, NOT', 'الـ AND والـ OR والـ NOT')}</${H2}>
          <${P} small=${true}>${X('<b>Logical operators</b> are used to <b>combine two or more conditions</b>, or to <b>complement</b> the evaluation of the original condition. The result is true or false.', 'الـ <b>logical operators</b> بتستخدمهم عشان <b>تجمع شرطين أو أكتر</b>، أو <b>تعكس</b> نتيجة شرط. والنتيجة true أو false.')}</${P}>
          <${TB} cols="70px 1fr" rows=${A ? [['العلامة', 'القاعدة'], ['<bdi dir="ltr">&amp;&amp;</bdi> AND', 'بتبقى true لو <b>الاتنين</b> true'], ['|| OR', 'بتبقى true لو <b>واحد على الأقل</b> true، و false لو الاتنين false <b>بس</b>'], ['! NOT', '<b>بتعكس</b>: true لما الشرط false']] : [['Operator', 'Rule'], ['&amp;&amp; AND', 'true if <b>both</b> operands are true'], ['|| OR', 'true if <b>either one</b> is true; false <b>only when both</b> are false'], ['! NOT', '<b>reverses</b> it: true when its condition is false']]} />
          <${Code} lines=${['if (x>y && x<=20)', 'if (x>y || x<30)', 'if (!x)']} />
          <${P} small=${true}>${X('A range needs <b>two</b> conditions:', 'المدى محتاج <b>شرطين</b>:')}</${P}>
          <${Code} lines=${['(0 < i) && (i < 5)', ['0 < i < 5', t('compiles, wrong test ‡', 'بيشتغل بس غلط ‡')]]} />
          <${P} small=${true}>${X('The slides also draw the logic gates: NOT gives Ā, AND gives AB, OR gives A+B.', 'السلايدات راسمة كمان الـ logic gates: الـ NOT بتطلع A وفوقها شرطة، والـ AND بتطلع AB، والـ OR بتطلع <bdi dir="ltr">A+B</bdi>.')}</${P}>`, 11),

        page(html`<${Fig} name="cp-logicgate" head=${t('Gate and truth table', 'البوابة وجدول الحقيقة')} />`, 11),

        page(html`<${Pair} a=${mq('x-names', /^The operators AND/)} b=${mq('x-and', /^Which operation is used as Logical/)} />`, 11),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-or', /^The expression a \|\| b is false only/)}</${Box}>
          <${Box} kind="brain">${S('x is 50. Is <code>x &gt;= 10 || x &lt;= 20</code> a good test for "from 10 to 20"?', 'لو x بـ 50، هل ده اختبار صح للمدى من 10 لـ 20؟<span class="ltr"><code>x &gt;= 10 || x &lt;= 20</code></span>')}
            <${Reveal} id="r-range">${S('No: 50 &gt;= 10 is true, and OR needs only one. Every number passes! Use &amp;&amp;.', 'لأ: الـ 50 أكبر من 10، والـ OR يكفيها واحد. كده أي رقم هيعدّي! استخدم الـ AND.')}</${Reveal}></${Box}>`, 11),

        page(html`
          <${H2}>${t('True or false? Eight exercises', 'صح ولا غلط؟ تمن تمارين')}</${H2}>
          <${P} small=${true}>${X('<b>i = 3, k = 5, j = 0, m = -2.</b> Parentheses, arithmetic, comparisons, &amp;&amp;, then || ‡.', 'الترتيب: أقواس، حساب، مقارنة، AND، وبعدها OR ‡.<span class="ltr">i = 3, k = 5, j = 0, m = -2</span>')}</${P}>
          <${Sort} id="log" bins=${[['T', 'true'], ['F', 'false']]} items=${[['(0 &lt; i) &amp;&amp; (i &lt; 5)', 0], ['(i &gt; k) || (j &lt; i)', 0], ['!(k &gt; 0)', 1], ['i+j &lt; k', 0], ['(i &lt; 0) &amp;&amp; (j &lt; 7)', 1], ['(i &lt; k) || (j &lt; 7)', 0], ['(m &gt; k) || (j &gt; 0)', 1], ['3*i - 4/k &lt; 2', 1]].map(([x, b]) => ['<code>' + x + '</code>', b])} />
          <${Hand}>${t('last one: 4/5 is 0, so 9 < 2', 'الأخيرة: القسمة بصفر، فالمقارنة 9 مع 2')}</${Hand}>`, 12),

        page(html`<${Fig} name="cp-logexp" head=${t('Check them step by step', 'راجعهم خطوة خطوة')} />`, 12),

        page(html`<${Ex}>${mq('x-3502', /^Given int i = 3, k = 5/)}</${Ex}>`, 12),

        page(html`<${Ex}>${mq('x-14', /^Given int i = 4, what is the output/)}</${Ex}>
          <${Reveal} id="r-14" label=${t('Show the steps', 'ورّيني الخطوات')}><${Code} lines=${['14+16 < 5*7 - ++i', '30    < 35 - 5', '30    < 30   // false']} /></${Reveal}>`, 12),

        page(html`
          <${H2}>${t('Now with i++', 'ودلوقتي بـ postfix')}</${H2}>
          <${P} small=${true}>${X('i is 4 again. What is the output?', 'المتغير i رجع 4. الناتج إيه؟')}</${P}>
          <${Code} lines=${['cout << (14+4*4 >', '         5*(4+3) - i++ - 1);']} />
          <${Reveal} id="r-ipp"><${Code} lines=${['14+16 > 5*7 - i++ - 1', '30    > 35 - 4 - 1', '30    > 30   // false']} /><${Gap} /><${Out} lines=${['0']} />${S('The postfix uses the old 4; i becomes 5 afterwards.', 'الـ postfix استخدم 4 القديمة، وبعدها i بقت 5.')}</${Reveal}>
          <${Box} kind="brain">${S('30 is not less than 30 and not greater than 30, so both lines print 0. What would &lt;= and &gt;= print?', 'الـ 30 مش أصغر من 30 ومش أكبر منها، فالسطرين طبعوا 0. ولو العلامة فيها يساوي؟')}
            <${Reveal} id="r-eq">${S('1 in both.', 'الاتنين هيطبعوا 1.')}</${Reveal}></${Box}>
          <${P} small=${true}>${X('The slide stops at 30 &gt; 30 and misses the semicolon.', 'السلايد واقف عند آخر مقارنة وناسي الـ semicolon.')}</${P}>`, 12),

        page(html`
          <${H2}>${t('A choice in one line', 'اختيار في سطر واحد')}</${H2}>
          <${Def}>${X('The <b>conditional operator</b> evaluates an expression, returning <b>one value if the expression is true</b> and <b>a different one if it is false</b>.', 'الـ <b>conditional operator</b> بيختبر تعبير، ويرجّع <b>قيمة لو true</b> و<b>قيمة تانية لو false</b>.')}</${Def}>
          <${Code} lines=${['condition ? result1 : result2']} />
          <${P} small=${true}>${X('True: <b>result1</b>. If not: <b>result2</b>.', 'لو true بياخد <b>result1</b>، ولو لأ بياخد <b>result2</b>.')}</${P}>
          <${H3}>${t("The lecture's examples", 'أمثلة المحاضرة')}</${H3}>
          <${Code} lines=${['7==5 ? 4 : 3    // 3', '7==5+2 ? 4 : 3  // 4', '5>3 ? a : b     // value of a', 'a>b ? a : b     // the greater']} />
          <${Talk} who="dev">${t('How do I read it?', 'أقراها إزاي؟')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${t('? asks, : means "otherwise".', 'علامة الاستفهام بتسأل، والنقطتين معناهم "غير كده".')}</${Talk}>`, 13),

        page(html`
          <${H2}>${t('The greater of two numbers', 'الأكبر من رقمين')}</${H2}>
          <${Code} lines=${['int a, b, c;', 'a = 2;', 'b = 7;', 'c = (a > b) ? a : b;', 'cout << c;']} /><${Out} lines=${['7']} />
          <${P} small=${true}>${X('2 &gt; 7 is false, so c takes b. It does the work of a short if and else in one line; Lecture 4 writes the same choice with if...else.', 'الشرط false، فـ c خدت b. بيعمل شغل if و else صغيرين في سطر واحد، وهتشوف نفس الاختيار بيهم في المحاضرة 4.')}</${P}>
          <${Box} kind="watch">${S('Inside cout, keep the parentheses around the whole expression. Without them it does not compile, because &lt;&lt; is done before &lt; ‡:', 'جوه الـ cout حط التعبير كله بين قوسين. من غيرهم مش بيعمل compile، لأن الطباعة بتتنفذ قبل المقارنة ‡:')}<${Code} lines=${['cout << m<4 ? m+1 : m-1;', 'cout << (m<4 ? m+1 : m-1);']} />
            ${S('The first line is the wrong one.', 'الأول هو الغلط والتاني هو الصح.')}</${Box}>`, 13),

        page(html`<${Fig} name="cp-ternary" head=${t('Change m and watch the path', 'غيّر m وشوف الطريق')} />`, 13),

        page(html`<${Pair} a=${mq('x-752', /^What value does 7==5\+2/)} b=${mq('x-74', /^What is the output\?int a = 7, b = 4;/)} />`, 13),

        page(html`
          <${H2}>${t('Five midterms, one idea', 'خمس midterms وفكرة واحدة')}</${H2}>
          <${Box} kind="exam">
            <${TB} mono=${true} cols="28px 1fr" rows=${[['', 'cout &lt;&lt; (...);'], ['1', 'm=5: m&lt;4 ? m+10 : m-10'], ['2', 'm=9: m&gt;10 ? m+12 : m-12'], ['3', 'm=10: m&gt;10 ? m+12 : m-12'], ['4', 'm=11: m&gt;11 ? m+12 : m-12'], ['5', 'm=16: m&lt;10 ? m+12 : m-12']]} />
            <${Reveal} id="r-cond"><${TB} mono=${true} cols="28px 1.2fr 1fr" rows=${[['', t('condition', 'الشرط'), t('prints', 'بيطبع')], ['1', 'false', '5-10 = -5'], ['2', 'false', '9-12 = -3'], ['3', 'false', '10-12 = -2'], ['4', 'false', '11-12 = -1'], ['5', 'false', '16-12 = 4']]} /></${Reveal}></${Box}>
          <${P} small=${true}>${X('<b>3 and 4:</b> the two numbers are <b>equal</b>. Then &gt; and &lt; are false, &gt;= and &lt;= are true.', 'في 3 و 4 الرقمين <b>متساويين</b>: الأكبر والأصغر لوحدهم false، ومعاهم يساوي true.')}</${P}>`, 13),

        page(html`<${H2}>${t('Find the wrong line (ours)', 'لاقي السطر الغلط (من عندنا)')}</${H2}><${BugGame} />
          <${Hand}>${t('four of them stop the compiler, one does not', 'أربعة بيوقفوا الـ compiler وواحد لأ')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('Save the fraction: casting', 'الحق الكسر: الـ casting')}</${H2}>
          <${P} small=${true}>${X('int / int drops the fraction, even if the result goes into a float. A <b>cast</b> turns one value into a float first:', 'قسمة int على int بترمي الكسر، حتى لو هتخزن في float. الـ <b>cast</b> بيحول قيمة منهم لـ float الأول:')}</${P}>
          <${Code} lines=${['int i = 13, j = 4;', 'float wrong, right;', 'wrong = i / j;', 'right = static_cast<float>(i)', '        / j;', 'cout << wrong << endl;', 'cout << right << endl;']} />
          <${Out} lines=${['3', '3.25']} />
          <${P} small=${true}>${X('When an int meets a float, the int is <b>promoted</b> to float for the calculation only.', 'لما int يقابل float، الـ int <b>بيتحول</b> لـ float وقت الحساب بس.')}</${P}>
          <${Hand}>${t('cast before the division, not after', 'حوّل قبل القسمة مش بعدها')}</${Hand}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${H2}>${t('Turn a condition around', 'اقلب الشرط')}</${H2}>
          <${P} small=${true}>${X("<b>De Morgan's law:</b> negate each part, and exchange AND with OR.", 'قانون <b>De Morgan</b>: اعكس كل جزء، وبدّل الـ AND بـ OR.')}</${P}>
          <${TB} mono=${true} cols="1fr 1fr" rows=${[['right mark', 'wrong mark'], ['m &gt;= 0 &amp;&amp; m &lt;= 100', 'm &lt; 0 || m &gt; 100']]} />
          <${P} small=${true}>${X('The right side is the <b>validation</b> condition of the final programs.', 'اللي على اليمين هو شرط الـ <b>validation</b> في برامج الفاينال.')}</${P}>
          <${Box} kind="brain">${S('Two rules at once: the computer stops as soon as it knows the answer. With n = 0, is the division done?', 'قاعدة تانية: الكمبيوتر بيقف أول ما يعرف الإجابة. لو n بصفر، القسمة هتحصل؟')}<${Code} lines=${['if (n != 0 && sum / n > 50)']} /></${Box}>
          <${Reveal} id="lazy">${S('No. The left side of &amp;&amp; is false, so the answer is already false and the right side is skipped.', 'لأ. شمال الـ AND غلط، فالإجابة بقت غلط خلاص واليمين مش بيتحسب.')}</${Reveal}>`, t('From the lecture notes book', 'من مذكرة المادة')),

        page(html`
          <${Bullets} items=${A ? ['علامة <code>=</code> بتخزّن، والشمال لازم variable. بتنسخ مرة واحدة ومش بتربط.', 'القسمة بين integers بتشيل الكسر، وعلامة <code>%</code> بتجيب الباقي وللـ integers بس.', 'الأقواس، وبعدها <bdi dir="ltr">* / %</bdi>، وبعدها <bdi dir="ltr">+ -</bdi>. نفس المستوى من الشمال لليمين، والتخزين آخر حاجة.', 'المتوسط محتاج قوسين حوالين الجمع.', 'التعبير <code>x += 10</code> معناه <code>x = x + 10</code>.', 'الـ prefix غيّر الأول، والـ postfix استخدم الأول. والاتنين بواحد بس.', 'السطر <code>cout &lt;&lt; x++ &lt;&lt; --x;</code> بيطبع نفس الرقم مرتين لازقين.', 'العلامة الواحدة بتخزّن، والعلامتين بيسألوا.', 'الـ AND محتاجة الاتنين، والـ OR يكفيها واحد، والـ NOT بتعكس.', 'الـ conditional operator: قبل النقطتين لو true، وبعدهم لو false.'] : ['= stores; the left side must be a variable. It copies once, it does not link.', 'int / int cuts the fraction. % is the remainder, integers only.', '( ), then * / %, then + -. Same level: left to right. The assignment is last.', 'An average needs parentheses around the sum.', '<code>x += 10</code> means <code>x = x + 10</code>.', 'Prefix: change first. Postfix: use first. Both by one only.', '<code>cout &lt;&lt; x++ &lt;&lt; --x;</code> prints the same number twice, no space.', '= assigns, == compares. <code>if (payCode = 4)</code> is always true.', '&amp;&amp; needs both, || needs one, ! reverses.', 'condition ? result1 : result2. True takes the first, false the second.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You speak operator now', 'بقيت بتتكلم لغة العلامات')}</${H1}>
            <${P}>${t('Next chapter: use these conditions to make decisions.', 'الفصل الجاي: هنستخدم الشروط دي عشان ناخد قرارات.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
