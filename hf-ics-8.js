// Head First chapter for Introduction to Computer Science Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Algorithms, pseudocode and flowcharts: definitions and properties, the programming steps, the three constructs, the symbols, then every program of the lecture, LAB 1, Sheet 3,
// Exercise 3 and the past exams, drawn and run by the visuals of figs-ic.js. Every fact and number comes from the lecture's notes; analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics8')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics8';
    s.textContent = `
.hfb .hf-ics8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ics8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ics8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.48; }
.hfb .hf-ics8-num{ text-align:center; direction:ltr; }
.hfb .hf-ics8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ics8-two b.t{ display:block; font:800 14.5px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-ics8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-ics8-two p, .hf-ar .hf-ics8-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c8; }
.hfb .hf-ics8-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:c8; }
.hfb .hf-ics8-ol li::before{ content:counter(c8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ics8-ol li{ padding-left:0; padding-right:26px; line-height:1.52; } .hf-ar .hf-ics8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ics8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-ics8-pick{ display:grid; gap:4px; } .hfb .hf-ics8-pick.r{ grid-template-columns:repeat(3, minmax(0,1fr)); }
.hfb .hf-ics8-pick button{ font:600 13.5px/1.2 var(--body); min-height:33px; padding:4px 9px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ics8-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-ics8-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics8-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ics8-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-ics8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Tap the seven programming steps in order (LAB 1 figure)
  const STEP = ['Understand the problem', 'Plan the logic', 'Write the program', 'Translate the program into machine language', 'Test the program', 'Put the program into production', 'Maintaining the program'], SHOWN = [4, 1, 6, 3, 0, 5, 2];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 7, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-ics8-game hf-in">
      <div className="hf-ics8-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${STEP[j]}</button>`; })}</div>
      <p className="hf-ics8-fb">${!full ? (ar ? 'اضغط على الخطوات بالترتيب. اضغط تاني عشان تلغي.' : 'Tap the steps in order. Tap again to take one back.') : good ? (ar ? 'تمام! وبعد الصيانة السهم بيرجع لفهم المشكلة.' : 'Exactly. After maintaining, the arrow goes back to understanding the problem.') : (ar ? 'مش مظبوط. افتكر: نفهم ونخطط قبل ما نكتب.' : 'Not quite. Understand and plan before you write.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5, 6])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  // You are the computer: trace N = 6 (Exam 2022/23, 2 marks for the test)
  const FACT = [1, 2, 6, 24, 120, 720];
  function TraceGame() {
    const ar = useAr(), [got, setGot] = H.K.useSlot('trc', 0), [bad, setBad] = H.K.useSlot('trc:b', null), i = got + 1, prev = got ? FACT[got - 1] : 1, done = got >= 6;
    const opts = done ? [] : [prev + i, FACT[got], FACT[got] * (i + 1)].filter((x, j, a) => a.indexOf(x) === j).sort((a, b) => (a * 7 + i) % 5 - (b * 7 + i) % 5);
    return html`<div className="hf-ics8-game hf-in"><div className="hf-ics8-tb hf-ics8-num" style=${{ gridTemplateColumns: '1fr 2fr 1.4fr' }}><span className="h">I</span><span className="h">Fact * I</span><span className="h">Fact</span>
        ${FACT.map((f, j) => [html`<span key=${'a' + j} className="k">${j + 1}</span>`, html`<span key=${'b' + j}>${j <= got ? (j ? FACT[j - 1] : 1) + ' * ' + (j + 1) : ' '}</span>`, html`<span key=${'c' + j}><b>${j < got ? f : j === got ? '?' : ' '}</b></span>`])}</div>
      ${!done && html`<div className="hf-ics8-pick r" dir="ltr">${opts.map(o => html`<button key=${o} className=${bad === o ? 'no' : ''} onClick=${() => { if (o === FACT[got]) { setGot(got + 1); setBad(null); } else setBad(o); }}>${o}</button>`)}</div>`}
      <p className="hf-ics8-fb">${done ? (ar ? html`<span>بعدها I = 7، والشرط 7 أصغر من أو يساوي 6 غلط، فنخرج ونطبع <b>720</b>.</span>` : html`<span>Now I = 7, and 7 ${'<='} 6 is false: leave the loop and print <b>720</b>.</span>`) : bad != null ? (ar ? 'لأ. اضرب Fact القديمة في I.' : 'No. Multiply the old Fact by I.') : (ar ? 'اختار قيمة Fact الجديدة.' : 'Pick the new value of Fact.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setGot(6); setBad(null); }}>${ar ? 'ورّيني الجدول' : 'Show the table'}</button><button className="hf-btn" disabled=${!got} onClick=${() => { setGot(0); setBad(null); }}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ics[8] = {
    title: 'Algorithms, Pseudocode and Flowcharts', kicker: 'Chapter 8', run: 'algorithms and flowcharts',
    ar: { title: 'الـ Algorithms والـ Pseudocode والـ Flowcharts', kicker: 'الفصل 8', run: 'الـ algorithms والـ flowcharts' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[8]) || {}, arQ = (arL.quiz || []).concat(arL.extra || []), Q = lec.quiz.concat(lec.extra || []);
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = Q.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${Q[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq = (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ics8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, num }) => html`<div className=${'hf-ics8-tb hf-in' + (num ? ' hf-ics8-num' : '')} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics8-two hf-in"><div><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const c = s => '<code>' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code>';
      const figp = (name, en, ar, sec) => page(html`<${Fig} name=${'ic-' + name} head=${t(en, ar)} />`, sec);
      return [
        page(html`
          <${H2}>${t('How this chapter works', 'إزاي تستخدم الفصل ده')}</${H2}>
          <${P}>${X('Press buttons, run the flowcharts, change the numbers. Every drawing here is <b>real</b>: it runs step by step beside its pseudocode, and you see the variables change.', 'اضغط على الزراير، شغّل الرسومات، وغيّر الأرقام. كل رسمة هنا <b>شغالة بجد</b>: بتمشي خطوة خطوة ومعاها الـ pseudocode، وبتشوف المتغيرات وهي بتتغير.')}</${P}>
          <${Box} kind="brain">${S('Write the steps of making tea for a robot that knows <b>nothing</b>. Did you say when to stop pouring?', 'اكتب خطوات عمل الشاي لروبوت <b>مش فاهم أي حاجة</b>. قلتله يقف صب إمتى؟')}</${Box}>
          <${Talk} who="cpu">${X('I do exactly what you write. Not what you mean.', 'أنا بنفّذ اللي انت كاتبه بالظبط، مش اللي انت قصدك عليه.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('(the tea robot is our example)', '(روبوت الشاي مثال من عندنا)')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">8</span><span className="t">${t('algorithms, pseudocode, flowcharts', 'الـ algorithms والـ flowcharts')}</span></div></div>
          <${H1}>${t('Think First, Code Later', 'فكّر الأول، والكود بعدين')}</${H1}>
          <${P}>${X('A design question is in <b>every final</b>: usually the flowchart <b>and</b> the pseudocode, for 9 to 20 marks. This chapter is where those marks come from.', 'سؤال التصميم موجود في <b>كل فاينال</b>: غالبًا الرسم <b>والـ</b> pseudocode مع بعض، وعليه من 9 لـ 20 درجة. الفصل ده هو مكان الدرجات دي.')}</${P}>
          <${Talk} who="dev">${X('I open the editor, start typing, and hope.', 'أنا بفتح الـ editor وأبدأ أكتب، وربنا يستر.')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${X('That is why we meet so often.', 'عشان كده بنتقابل كتير.')}</${Talk}>`),

        page(html`
          <${H2}>${t('What is an algorithm?', 'يعني إيه algorithm؟')}</${H2}>
          <${Def}>${X('A <b>sequential solution of any problem</b>. It is <b>written in human understandable form</b> and <b>requires a clear understanding of the problem</b>.', 'هو <b>حل متسلسل لأي مشكلة</b>، مكتوب بشكل الإنسان يفهمه، ولازم تفهم المشكلة كويس الأول.<span class="ltr">"A sequential solution of any problem"</span>')}</${Def}>
          ${S('Sheet 3 says: <b>step by step instructions used to solve a problem</b>. Named after the Persian mathematician <b>Mohammad Al-Khwarizmi</b>.', 'تعريف Sheet 3: تعليمات <b>خطوة بخطوة</b> بنحل بيها مشكلة. والاسم جاي من عالم الرياضيات <b>محمد الخوارزمي</b>.')}
          <${H2}>${t('Lecture example 1: a sum', 'مثال المحاضرة الأول: جمع')}</${H2}>
          <${Code} lines=${['Step 1: Start', 'Step 2: Enter two numbers in a and b', 'Step 3: Add a and b and store in c', 'Step 4: Display c', 'Step 5: End']} />
          <${Hand} arrow="up">${t('plain words, in order, and it ends', 'كلام عادي، بالترتيب، وليه نهاية')}</${Hand}>`, t('Algorithm', 'الـ algorithm')),

        page(html`
          <${H2}>${t('Lecture example 2: even or odd', 'مثال المحاضرة التاني: زوجي ولا فردي')}</${H2}>
          <${Code} lines=${['Step 1: Start', 'Step 2: Enter a number in a', 'Step 3: Check if it is even or odd', 'Step 4: If even print "even"', '        (a mod 2 = 0)', 'Step 5: Else print "odd"', 'Step 6: End']} />
          ${S('<b>a mod 2</b> is the <b>remainder</b> of dividing a by 2.', 'العملية <bdi dir="ltr"><b>a mod 2</b></bdi> هي <b>باقي</b> القسمة على 2.')}
          <${TB} num=${true} head=${true} cols="1fr 2fr 1fr" rows=${[['N', 'N mod 2', ''], ['14', '14 = 7 × 2 + <b>0</b>', 'even'], ['9', '9 = 4 × 2 + <b>1</b>', 'odd'], ['0', '0 = 0 × 2 + <b>0</b>', 'even']]} />
          ${S('In code you may see <b>%</b>. It means the same.', 'في الكود ممكن تلاقي علامة <bdi dir="ltr"><b>%</b></bdi>، ونفس المعنى.')}`),

        page(html`
          <${H2}>${t('Six properties of an algorithm', 'ست خصائص للـ algorithm')}</${H2}>
          <${TB} head=${true} cols="1fr 1.25fr" rows=${A ? [['الخاصية', 'معناها ‡'], ['<bdi dir="ltr">1. Finiteness</bdi>', 'بينتهي بعد عدد خطوات محدود'], ['<bdi dir="ltr">2. Properly defined</bdi>', 'كل خطوة واضحة وليها معنى واحد'], ['<bdi dir="ltr">3. Input</bdi>', 'بياخد بيانات'], ['<bdi dir="ltr">4. Output</bdi>', 'بيطلّع نتيجة'], ['<bdi dir="ltr">5. Effectiveness</bdi>', 'كل خطوة ممكن تتنفّذ فعلًا'], ['<bdi dir="ltr">6. Independent to any other programming language</bdi>', 'نفس الحل ينفع يتكتب بـ C أو Python أو أي لغة']]
            : [['Property', 'What it means ‡'], ['1. Finiteness', 'it stops after a limited number of steps'], ['2. Properly defined', 'every step is clear and has one meaning'], ['3. Input', 'it takes data'], ['4. Output', 'it gives a result'], ['5. Effectiveness', 'every step can really be done'], ['6. Independent to any other programming language', 'the same algorithm can be coded in C, Python or any other language']]} />
          <${Hand}>${t('memorise the left column in the slide\'s words', 'احفظ الأسماء بكلام السلايد')}</${Hand}>
          <${Grow} />
          <${Talk} who="lens">${X('Will your tea recipe ever stop? Then it has finiteness.', 'وصفة الشاي بتاعتك هتخلص في الآخر؟ يبقى فيها finiteness.')}</${Talk}>`),

        page(html`
          <${Box} kind="pencil">${S('Which property is broken? Tap a problem, then its property.', 'أنهي خاصية ناقصة؟ اضغط على المشكلة وبعدها الخاصية.')}</${Box}>
          <${Match} id="prop" left=${A ? ['بيلف ومش بيقف أبدًا', '"اعمل حاجة مناسبة"', 'بيحسب ومش بيعرض حاجة', 'مكتوب بطريقة تنفع لـ C بس']  : ['It repeats forever', '"Do something suitable"', 'It calculates but shows nothing', 'It works only in C']} right=${['Output', 'Finiteness', 'Independent to any language', 'Properly defined']} answer=${[1, 3, 0, 2]} />
          <${Hand}>${t('one broken property and it is not an algorithm', 'خاصية واحدة ناقصة؟ يبقى مش algorithm')}</${Hand}>`),

        page(html`${mq('q-seq', /A sequential solution of any problem/)}<${Gap} h=${2} />${mq('q-alg', /What is an algorithm\?/)}`),

        page(html`
          <${H2}>${t('Two programming phases', 'مرحلتين في أي شغل برمجة')}</${H2}>
          <${Two} a=${A ? ['الأولى: Problem solving', 'نطلّع <b>خطوات مرتبة</b> بتوصف الحل. الخطوات دي هي الـ algorithm.'] : ['1. Problem solving phase', 'Produce an <b>ordered sequence of steps</b> that describe the solution. This sequence is the <b>algorithm</b>.']} b=${A ? ['التانية: Implementation', 'نكتب البرنامج بلغة <b>برمجة</b>.'] : ['2. Implementation phase', 'Implement the program in some <b>programming language</b>.']} />
          <${H2}>${t('Inside problem solving', 'جوه مرحلة حل المشكلة')}</${H2}>
          <${OL} items=${A ? ['الأول <b>algorithm عام</b>، وممكن نكتبه بالـ pseudocode.', 'بعدين <b>نفصّله</b> واحدة واحدة، لحد ما يبقى خطوات تفصيلية قريبة جدًا من لغة الكمبيوتر.'] : ['Produce a <b>general algorithm</b> (one can use pseudo code).', '<b>Refine</b> it successively to get a <b>step by step detailed algorithm</b> that is very close to a computer language.']} />
`, t('Phases and steps', 'المراحل والخطوات')),
        page(html`${pq('p-phase', /In which phase of a programming task/)}`),

        page(html`
          <${H2}>${t('The 7 programming steps (LAB 1)', 'خطوات البرمجة السبعة (LAB 1)')}</${H2}>
          <${OrderGame} />`),

        page(html`
          <${H2}>${t('Step 2 is this whole chapter', 'الخطوة التانية هي الفصل ده كله')}</${H2}>
          <${Def}>${X('<b>Plan the logic:</b> plans the solution by using <b>logic tools: flowcharts and pseudocode</b> (language syntax is not a concern).', 'خطوة <b>Plan the logic</b>: بنخطط الحل بأداتين، الـ <b>flowcharts</b> والـ <b>pseudocode</b>. وشكل كتابة اللغة مش مهم هنا.')}</${Def}>
          ${mq('q-prog', /When an algorithm is written in a programming language/)}`),

        figp('three-forms', 'One problem, three forms', 'نفس المسألة بتلات أشكال'),

        page(html`
          ${S('Algorithm, flowchart, C program: the same steps. With 5 and 6 the program shows <b>Displayed c: 11</b>. On the slide a comment symbol beside the input says "User can enter any two numbers".', 'الخطوات واحدة في التلات أشكال. مع 5 و 6 البرنامج بيعرض <span class="ltr"><b>Displayed c: 11</b></span>. وفي رسمة السلايد فيه comment جنب الإدخال: <bdi dir="ltr">"User can enter any two numbers"</bdi>')}
          <${Dumb} qa=${A ? [['ليه <code>main()</code> في السلايد من غير int؟', 'السلايد كاتبة <code>main()</code> وبس، وبتستخدم <code>conio.h</code> و <code>getch();</code>. دول بتوع compilers قديمة وبيخلوا الشاشة مفتوحة بس ‡.'], ['لازم أكتب C في سؤال الـ pseudocode؟', 'لأ. الـ pseudocode جمل بسيطة شبه الإنجليزي من غير قواعد لغة معينة.']]
            : [['Why does the slide write main() without int?', 'It writes only <code>main()</code> and also uses <code>conio.h</code> and <code>getch();</code>. They belong to old compilers and only keep the window open ‡.'], ['Do I write C when they ask for pseudocode?', 'No. Pseudocode is simple English-like statements, without specific syntax.']]} />`),
        page(html`
          <${H2}>${t('Pseudocode', 'الـ pseudocode')}</${H2}>
          <${Def}>${X('An <b>artificial and informal language that helps programmers develop algorithms</b>. It is very similar to everyday English.', 'لغة <b>صناعية وغير رسمية بتساعد المبرمجين يطوّروا الـ algorithms</b>، وشبه الإنجليزي العادي جدًا.')}</${Def}>
          ${S('<b>LAB 1:</b> (sue-doe-code) an English-like representation used by programmers to plan the logical steps for solving a programming problem.', 'تعريف <b>LAB 1</b> (بتتنطق سو دو كود): تمثيل شبه الإنجليزي بيستخدمه المبرمجين عشان يخططوا الخطوات المنطقية لحل المشكلة.')}
          ${S('<b>Benefits:</b> it helps organize thoughts and plan programs effectively before actual coding begins.', 'الفايدة: بيرتب أفكارك ويخطط البرنامج كويس قبل ما تبدأ الكود.')}
          <${TB} head=${true} cols="1.35fr 1.4fr" rows=${A ? [['الكلمة', 'بتعمل إيه'], ['Input / Read', 'بتاخد قيم من المستخدم'], ['Print / Output / Display', 'بتعرض نتيجة'], ['If .. then .. Else .. Endif', 'بتختار'], ['While .. do .. End while', 'بتكرر']] : [['Word', 'What it does'], ['Input / Read', 'gets values from the user'], ['Print / Output / Display', 'shows a result'], ['If .. then .. Else .. Endif', 'chooses'], ['While .. do .. End while', 'repeats']]} />
          <${Hand}>${t('five minutes to learn', 'تتعلمه في خمس دقايق')}</${Hand}>`, t('Pseudocode', 'الـ pseudocode')),

        page(html`
          <${H2}>${t('An arrow or an equals sign?', 'سهم ولا علامة يساوي؟')}</${H2}>
          <${Code} lines=${['GRADE ← (M1+M2+M3+M4)/4', 'GRADE = (M1+M2+M3+M4)/4']} />
          ${S('The slides write the arrow, the lab writes =. Both mean: <b>calculate the right side, then store it in the variable on the left</b>. We use =.', 'السلايدات بتكتب السهم، والـ Lab بيكتب علامة يساوي. الاتنين معناهم: <b>احسب اليمين، وخزّنه في المتغير اللي على الشمال</b>. إحنا بنستخدم علامة يساوي.')}
          ${pq('p-xy', /X = 4/)}`),

        page(html`
          <${H2}>${t('First find three things', 'الأول طلّع تلات حاجات')}</${H2}>
          <${TB} head=${true} cols="1fr 1.6fr" rows=${A ? [['الجزء', 'مساحة المستطيل'], ['Input', 'العرض W والطول L'], ['Process', '<bdi dir="ltr">A = L * W</bdi>'], ['Output', 'المساحة A']] : [['Part', 'Area of a rectangle'], ['Input', 'width W and length L'], ['Process', 'A = L * W'], ['Output', 'A']]} />
          <${Box} kind="watch">${S('"<b>Prompt for</b>" means: print a message that asks the user, <b>then</b> input the value. That is two symbols.', 'كلمة "<b>Prompt for</b>" معناها: اطبع رسالة تطلب القيمة، <b>وبعدها</b> اقرا القيمة. يعني شكلين مش شكل.')}</${Box}>
          ${mq('q-hello', /What does this pseudocode do/)}`),

        page(html`
          <${H2}>${t('Everything is built from three constructs', 'أي algorithm مبني من تلات تركيبات')}</${H2}>
          <${TB} head=${true} cols="1fr 1.1fr 1.5fr" rows=${A ? [['التركيبة', 'معناها', 'في الرسم'], ['Sequence', 'خطوات ورا بعض', 'أشكال متوصلة بأسهم من فوق لتحت'], ['Selection', 'طريق واحد من اتنين (IF)', 'شكل diamond عليه Yes و No'], ['Repetition', 'تكرار خطوات (loop)', 'شكل diamond وسهم راجع لفوق']] : [['Construct', 'Meaning', 'In a flowchart'], ['Sequence', 'steps one after the other', 'symbols joined by flow lines, top to bottom'], ['Selection', 'choose one of two paths (IF)', 'a diamond with Yes and No'], ['Repetition', 'repeat steps (loop)', 'a diamond and an arrow that goes back up']]} />
          ${mq('q-con', /three algorithm constructs/)}`),
        page(html`
          <${Fig} name="ic-constructs" head=${t('The three constructs', 'التلات تركيبات')} />
          <${Box} kind="watch">${S('The printed solution of Sheet 3 marks "Input, output, process". The course book (Ch. 8) names <b>sequence, selection, repetition</b>.', 'حل Sheet 3 المطبوع معلّم على "المدخلات والمخرجات والعملية". وكتاب الكورس (شابتر 8) بيقول <b>التتابع والاختيار والتكرار</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Flowchart', 'الـ flowchart')}</${H2}>
          <${Def}>${X('The <b>diagrammatic representation of an algorithm</b>: solving a problem using figures, with <b>different figures having different functions</b>.', 'هو <b>تمثيل الـ algorithm بالرسم</b>: بنحل المشكلة بأشكال، و <b>كل شكل له وظيفة</b>.<span class="ltr">"Diagrammatic representation of an algorithm"</span>')}</${Def}>
          <${UL} items=${A ? ['تعريف <b>LAB 1</b>: تمثيل بالرسم للـ algorithm برموز وأشكال وأسهم.', 'تعريف <b>القاموس</b>: تمثيل تخطيطي لتسلسل عمليات، زي خط تصنيع أو برنامج كمبيوتر.', 'التعريف <b>التقني</b>: تمثيل بالرسم لتسلسل العمليات في information system أو برنامج.'] : ['<b>LAB 1:</b> the graphical representation of an algorithm with the help of different symbols, shapes and arrows.', '<b>Dictionary:</b> a schematic representation of a sequence of operations, as in a manufacturing process or computer program.', '<b>Technical:</b> a graphical representation of the sequence of operations in an information system or program.']} />
          ${S('It <b>shows the logic of an algorithm</b> and <b>emphasizes individual steps and their interconnections</b>, e.g. control flow from one action to the next.', 'الرسمة <b>بتوضح منطق</b> الـ algorithm، وبتركز على كل خطوة ووصلتها باللي بعدها.')}`, t('Flowchart', 'الـ flowchart')),

        page(html`
          <${H2}>${t('Two types of flowcharts', 'نوعين من الـ flowcharts')}</${H2}>
          <${Two} a=${A ? ['Information system', 'بيوري <b>البيانات</b> ماشية إزاي من المستندات الأصلية، للكمبيوتر، للتوزيع النهائي على المستخدمين.'] : ['Information system flowcharts', 'Show how <b>data</b> flows from source documents through the computer to final distribution to users.']} b=${A ? ['Program', 'بيوري <b>ترتيب التعليمات</b> في برنامج واحد أو subroutine.'] : ['Program flowcharts', 'Show the <b>sequence of instructions</b> in a single program or subroutine.']} />
          ${mq('q-flow', /What is a Flowchart/)}`),

        page(html`
          <${Fireside} sub=${t('Flowchart and Pseudocode argue about who explains better', 'الـ flowchart والـ pseudocode بيتخانقوا مين بيشرح أحسن')} />
          <${Chat} names=${['Flowchart', 'Pseudocode']} lines=${A ? [[0, 'أنا وصف <b>بالرسم</b>. بصة واحدة وتفهم المنطق.'], [1, 'وأنا وصف <b>بالكلام</b>. مش محتاج مسطرة.'], [0, 'الأخطاء عندي سهل تتكشف وتتشال.'], [1, 'ولما البرنامج يتغير؟ انت <b>صعب التعديل</b>.'], [0, 'عندك حق، وباخد وقت ومساحة كمان.'], [1, 'والكود بيتكتب مني على طول.'], [0, 'بس الامتحان غالبًا بيطلبنا <b>إحنا الاتنين</b>.'], [1, 'ونفس الخطوات ونفس الأسماء. اتفقنا.']]
            : [[0, 'I am a <b>schematic</b> description of the algorithm. One look and you see the logic.'], [1, 'I am a <b>textual</b> description. No ruler needed.'], [0, 'With me bugs are easy to detect, locate and remove.'], [1, 'And when the program changes? You are <b>difficult to maintain</b>.'], [0, 'True. I also take time and space.'], [1, 'I am one small step from the code.'], [0, 'But the exam usually asks for <b>both</b> of us.'], [1, 'Same steps, same order, same names. Deal.']]} />`),

        page(html`${mq('q-diff', /difference between a flowchart and a pseudocode/)}`),
        page(html`
          <${H2}>${t('Merits: 6', 'المميزات: 6')}</${H2}>
          <${OL} items=${['Easy to explain program logic', 'Makes coding effective and faster', 'Effective communication', 'Different symbols used', 'Serve as documentation', 'Easy to detect, locate and remove bugs in a program'].map((x, i) => A ? ['سهل نشرح بيه منطق البرنامج', 'الكود يبقى أسرع وأكفأ', 'تواصل فعّال', 'رموز مختلفة', 'بيُستخدم كتوثيق', 'سهل نكتشف الأخطاء ونحدد مكانها ونشيلها'][i] + (i > 1 && i < 5 ? ' <bdi dir="ltr">(' + x + ')</bdi>' : '<span class="ltr">' + x + '</span>') : x)} />
          `, t('Merits and demerits', 'المميزات والعيوب')),
        page(html`${mq('q-pic', /pictorial representation/)}`),

        page(html`
          <${H2}>${t('Demerits: 4', 'العيوب: 4')}</${H2}>
          <${OL} items=${['Time consuming and monotonous job', 'Difficult to maintain', 'Occupies space while documentation', 'Translation to computer program is difficult'].map((x, i) => A ? ['شغل بياخد وقت وممل', 'صعب التعديل عليه', 'بياخد مساحة في التوثيق', 'تحويله لبرنامج صعب'][i] + '<span class="ltr">' + x + '</span>' : x)} />
          <${Hand}>${t('asked in Exam 2023/24: write all ten', 'جت في امتحان 2023/24: اكتب العشرة')}</${Hand}>
          ${pq('p-dem', /Which one is a demerit/)}`),

        page(html`
          <${Box} kind="pencil">${S('Exam 2023/24 asked for them. Merit (<b>+</b>) or demerit (<b>−</b>)?', 'جم في امتحان <bdi dir="ltr">2023/24</bdi>. ميزة <bdi dir="ltr">(+)</bdi> ولا عيب <bdi dir="ltr">(−)</bdi>؟')}</${Box}>
          <${Sort} id="mer" bins=${[['+', t('merit', 'ميزة')], ['−', t('demerit', 'عيب')]]} items=${[['Serve as documentation', 0], ['Occupies space while documentation', 1], ['Makes coding effective and faster', 0], ['Difficult to maintain', 1], ['Translation to computer program is difficult', 1], ['Effective communication', 0], ['Different symbols used', 0]].map(([x, b]) => ['<bdi dir="ltr">' + x + '</bdi>', b])} />
          <${Hand} red=${true}>${t('documentation is a merit; the space it takes is a demerit', 'التوثيق ميزة، والمساحة اللي بياخدها عيب')}</${Hand}>`),
        figp('symbols', 'The symbols: draw them, do not type them', 'الرموز: ارسمها بشكلها الحقيقي', t('Symbols', 'الرموز')),

        page(html`
          <${H2}>${t('Drawing rules', 'قواعد الرسم')}</${H2}>
          <${UL} items=${A ? ['نرسم من <b>فوق لتحت</b>، ونوصل الأشكال بأسهم.', 'الـ diamond بيدخله خط واحد ويخرج منه <b>خطين</b>. لازم تكتب عليهم Yes و No (أو Y و N).', 'البرنامج بيكمل في طريق <b>واحد</b> من الاتنين.', 'محاضرة 9 بتستخدم الـ parallelogram للإدخال بس، وشكل <b>hybrid</b> للإخراج.', 'لكن محاضرة 8 و LAB 1 و Sheet 3 بيستخدموا الـ <b>parallelogram للاتنين</b>، وإحنا ماشيين عليه.'] : ['Draw from <b>top to bottom</b>; connect with arrows.', 'A diamond has one line in and <b>two lines out</b>. Always write Yes and No (or Y and N) on them.', 'The program takes only <b>one</b> of the two.', 'Lecture 9 uses the parallelogram for input only and a <b>hybrid</b> shape for output.', 'Lecture 8, LAB 1 and Sheet 3 use the <b>parallelogram for both</b>. So do we.']} />
          ${S('<b>LAB 1\'s general flowchart:</b> Start, Input, Process Input, then "Processed?". Yes: End. No: a <b>Manual Input</b> shape, then back to the decision (a loop).', 'الرسمة العامة في <b>LAB 1</b>: بداية، إدخال، معالجة، وبعدها سؤال <bdi dir="ltr">"Processed?"</bdi>. لو Yes ننهي. لو No نروح لشكل <b>Manual Input</b> والسهم يرجع للسؤال، يعني loop.')}
          `),
        page(html`${pq('p-hyb', /what does the "hybrid" symbol/)}`),

        page(html`${mq('q-io', /input or output instruction is represented/)}${mq('q-proc', /a calculation \(process\) is represented/)}`),
        page(html`${mq('q-oval', /represents the start and end/)}${mq('q-dia', /used to represent decision/)}`),
        page(html`${mq('q-arr', /connects two symbols of flowchart/)}<${Hand} red=${true}>${t('the circle joins two pages, not two symbols', 'الدايرة بتوصل صفحتين، مش شكلين')}</${Hand}>`),
        page(html`${mq('q-top', /should be drawn from the/)}`),

        page(html`
          <${H1}>${t('Sequence: input, calculate, print', 'الـ Sequence: اقرا، احسب، اطبع')}</${H1}>
          ${S('The easiest family. The steps run one after the other. Six examples from the lecture and the lab:', 'أسهل عيلة. الخطوات ورا بعض. ست أمثلة من المحاضرة والـ Lab:')}
          <${TB} head=${true} cols="1fr 1.5fr .8fr" rows=${[[t('Problem', 'المسألة'), t('Rectangle', 'الحساب'), t('Test', 'تجربة')], [t('Sum', 'جمع رقمين'), c('c = a + b'), '<bdi dir="ltr">5, 6: 11</bdi>'], [t('Feet to cm', 'قدم لسم'), c('Lcm = Lft * 30'), '<bdi dir="ltr">6: 180</bdi>'], [t('Rectangle', 'مستطيل'), c('A = L * W'), '<bdi dir="ltr">4, 7: 28</bdi>'], [t('Average', 'متوسط'), c('(N1 + N2 + N3) / 3'), '<bdi dir="ltr">10, 20, 60: 30</bdi>'], [t('Negative', 'السالب'), c('num2 = -num1'), '<bdi dir="ltr">7: -7</bdi>']]} />
          ${S('The slide multiplies feet by 30. The exact value is 30.48 cm ‡; use the number in the question.', 'السلايد بتضرب القدم في 30. الرقم الدقيق 30.48 سم ‡، بس استخدم رقم السؤال.')}
          <${Box} kind="watch">${S('Average without parentheses divides only N3 by 3.', 'المتوسط من غير قوسين بيقسم N3 بس على 3.')}</${Box}>`, t('Sequence', 'التتابع')),

        page(html`
          <${H2}>${t('Roots of a quadratic equation', 'جذور المعادلة التربيعية')}</${H2}>
          <${Code} lines=${['d = sqrt(b*b - 4*a*c)', 'x1 = (-b + d) / (2*a)', 'x2 = (-b - d) / (2*a)']} />
          ${S('With a = 1, b = 5, c = 6: d = sqrt(25 - 24) = 1, so x1 = -4/2 = <b>-2</b> and x2 = -6/2 = <b>-3</b>.', 'لو <bdi dir="ltr">a = 1, b = 5, c = 6</bdi>:<span class="ltr">d = sqrt(25 - 24) = 1<br>x1 = -4/2 = <b>-2</b><br>x2 = -6/2 = <b>-3</b></span>')}
          ${S('It needs a <span style="font-family:Georgia,\'DejaVu Serif\',serif">≠</span> 0 and b² - 4ac not negative; the slide does not check this ‡.', 'لازم <bdi dir="ltr">a <span style="font-family:Georgia,\'DejaVu Serif\',serif">≠</span> 0</bdi>، واللي تحت الجذر مش سالب. السلايد مش بتتأكد من ده ‡.')}
          `),
        page(html`
          ${pq('p-root', /Using d = sqrt/)}`),

        figp('run-lecture', 'Run the six examples', 'شغّل الست أمثلة'),

        page(html`
          <${H2}>${t('Sheet 3: six more sequences', 'Sheet 3: ست مسائل تتابع')}</${H2}>
          <${TB} cols="1.05fr 1.7fr" rows=${A ? [['كيلو لميل', c('Mile = Km / 1.5') + ' (15 تطلع 10)'], ['مساحة مثلث', c('0.5 * Base * Height') + ' (6 و 5 تطلع 15)'], ['مستطيل', c('Length * Width') + '<br>' + c('2 * (Length + Width)') + ' (6 و 4 تطلع 24 و 20)'], ['العمق والحرارة', c('C = 10 * Depth + 20') + '<br>' + c('F = 1.8 * C + 32') + ' (3 تطلع 50 و 122)'], ['رقمين', 'مجموع وضرب ومتوسط (6 و 9 تطلع 15 و 54 و 7.5)'], ['ضرب رقمين', c('Product = N1 * N2') + ' (8 و 7 تطلع 56)']]
            : [['km to miles', c('Mile = Km / 1.5') + ' (15 gives 10)'], ['Triangle', c('0.5 * Base * Height') + ' (6, 5 gives 15)'], ['Rectangle', c('Length * Width') + '<br>' + c('2 * (Length + Width)') + ' (6, 4 gives 24 20)'], ['Depth', c('C = 10 * Depth + 20') + '<br>' + c('F = 1.8 * C + 32') + ' (3 gives 50 122)'], ['Two integers', 'sum, product, average (6, 9 gives 15 54 7.5)'], ['Product', c('Product = N1 * N2') + ' (8, 7 gives 56)']]} />
          <${Box} kind="watch">${S('1 mile = 1.5 km in the question, so <b>divide</b>. The circulated solution multiplies: 15 km would become 22.5 miles, wrong ‡. (A real mile is about 1.609 km ‡.)', 'الميل في السؤال 1.5 كيلو، يبقى <b>نقسم</b>. الحل المتداول بيضرب، فالـ 15 كيلو هيبقوا 22.5 ميل، وده غلط ‡. (الميل الحقيقي حوالي 1.609 كيلو ‡.)')}</${Box}>`),

        page(html`
          <${Fig} name="ic-run-sheet" head=${t('Run Sheet 3', 'شغّل Sheet 3')} />`),

        page(html`
          <${Dumb} qa=${A ? [['ليه نحسب C قبل F؟', 'عشان معادلة F محتاجة C. استخدام قيمة قبل ما تتحسب غلطة مشهورة.'], ['ليه الحل المتداول بيقرا product من المستخدم؟', 'مالوش لازمة ‡. الـ product إحنا اللي بنحسبه.'], ['المتوسط ممكن يطلع بكسر؟', 'أيوه. 7 و 10 مجموعهم 17 ومتوسطهم 8.5.']]
            : [['Why calculate C before F?', 'Because F uses C. Using a value before it is set is a common mistake.'], ['Why does the circulated solution read "product" from the user?', 'It is not needed: product is calculated ‡.'], ['Can the average of two integers have a fraction?', 'Yes. 7 and 10 give 17 and 8.5.']]} />
          <${H2}>${t('Exercise 3: tax and circle', 'Exercise 3: الضريبة والدايرة')}</${H2}>
          <${Code} lines=${['Tax = Price * Rate / 100', 'NewPrice = Price + Tax']} />
          ${S('20000 and 14 give 2800 and 22800. If the user types 0.14, write Price * Rate.', 'لو 20000 و 14 يطلع 2800 و 22800. ولو المستخدم بيكتب 0.14 يبقى نضرب من غير ما نقسم على 100.')}`),

        page(html`
          <${H2}>${t('Exercise 3 Q4 = Exam 2024/25', 'سؤال 4 في Exercise 3 هو سؤال امتحان 2024/25')}</${H2}>
          <${Code} lines=${['RArea = Length * Width', 'CArea = 3.14 * R^2', 'Circum = 2 * 3.14 * R']} />
          ${S('8, 5 and radius 5 give <b>40, 78.5, 31.4</b>. With radius 2, area and circumference are both 12.56: a coincidence.', 'مع 8 و 5 ونصف قطر 5 يطلع <bdi dir="ltr"><b>40, 78.5, 31.4</b></bdi>. ومع نصف قطر 2 المساحة والمحيط الاتنين 12.56، ودي صدفة.')}
          <${Box} kind="watch">${S('Area uses R <b>squared</b>. Circumference uses 2 and plain R.', 'المساحة فيها R <b>تربيع</b>. والمحيط فيه 2 و R عادية.')}</${Box}>
          <${H2}>${t('Units: Exam 2023/24', 'الوحدات: امتحان 2023/24')}</${H2}>
          ${S('Small to big: <b>divide</b>. Big to small: <b>multiply</b>. 1 GB = 1024 MB.', 'من الصغير للكبير <b>نقسم</b>، ومن الكبير للصغير <b>نضرب</b>. والجيجا فيها 1024 ميجا.')}
          <${Code} lines=${['GB = MB / 1024', 'MB = GB * 1024']} />
          <${Hand}>${t('5120 MB = 5 GB', 'الـ 5120 ميجا بـ 5 جيجا')}</${Hand}>`),

        page(html`
          <${Fig} name="ic-run-exercise" head=${t('Exercise 3, Q1 to Q4', 'أسئلة 1 لـ 4 من Exercise 3')} />`),
        page(html`
          <${H1}>${t('Selection: the diamond decides', 'الـ Selection: الـ diamond بيقرر')}</${H1}>
          ${S('A &gt; B is a <b>logical expression</b>: it describes a <b>condition</b> we want to test. True: take one action. False: take the other.', 'المقارنة <bdi dir="ltr">A &gt; B</bdi> اسمها <b>logical expression</b>: بتوصف <b>شرط</b> عايزين نختبره. لو صح ننفذ حاجة، ولو غلط ننفذ التانية.')}
          <${Code} lines=${['If condition then', '    true alternative', 'else', '    false alternative', 'endif']} />
          <${Hand} arrow="up">${t('only ONE of the two alternatives runs', 'واحد بس من الاتنين بيتنفذ')}</${Hand}>
          <${Box} kind="watch">${S('A &gt; B false means A is <b>less than or equal to</b> B. The case A = B always goes to the else side.', 'لما <bdi dir="ltr">A &gt; B</bdi> تبقى غلط، يبقى A أصغر من B <b>أو بتساويها</b>. حالة التساوي دايمًا بتروح للـ else.')}</${Box}>`, t('Selection', 'الاختيار')),

        page(html`
          <${H2}>${t('Six relational operators', 'ست علامات مقارنة')}</${H2}>
          <${TB} head=${true} cols=".7fr 2fr 1fr" rows=${[[t('Sign', 'العلامة'), t('Description', 'معناها'), t('True', 'مثال صح')], ['&gt;', 'Greater than', '7 &gt; 3'], ['&lt;', 'Less than', '3 &lt; 7'], ['=', 'Equal to', '5 = 5'], ['≥', 'Greater than or equal to', '5 ≥ 5'], ['≤', 'Less than or equal to', '4 ≤ 9'], ['<span style="font-family:Georgia,\'DejaVu Serif\',serif">≠</span>', 'Not equal to', '4 <span style="font-family:Georgia,\'DejaVu Serif\',serif">≠</span> 9']].map((r, i) => i ? r.map(x => '<bdi dir="ltr">' + x + '</bdi>') : r)} />
          ${S('In code "equal to" is often == and "not equal to" is !=. In pseudocode = is enough.', 'في الكود التساوي غالبًا <bdi dir="ltr">==</bdi> وعدم التساوي <bdi dir="ltr">!=</bdi>. في الـ pseudocode علامة يساوي واحدة كفاية.')}
          <${H2}>${t('Is 50 a pass?', 'الـ 50 ناجح؟')}</${H2}>
          <${TB} cols="1.3fr 1.4fr .7fr" rows=${A ? [['درجة المحاضرة', c('GRADE < 50') + ' يعني FAIL', '50 PASS'], ['Sheet 3 Q2.7', c('Score > 50') + ' يعني PASS', '50 FAIL']] : [['Lecture: final grade', c('GRADE < 50') + ' is FAIL', '50 PASS'], ['Sheet 3 Q2.7', c('Score > 50') + ' is PASS', '50 FAIL']]} />
          <${Hand} red=${true}>${t('read the words, not your habit', 'امشي على كلام السؤال بالحرف')}</${Hand}>`),

        page(html`
          <${Fig} name="ic-run-if" head=${t('Even or odd, and the final grade', 'زوجي ولا فردي، والتقدير النهائي')} />`),

        page(html`
          ${S('<b>Even or odd</b> was asked in Exam 2022/23. The Lecture 8 slide draws it in two shapes: a rectangle "Divide it by 2", then the diamond "Is remainder = 0 ?" (Yes: Display even, No: Display odd).', 'سؤال <b>زوجي ولا فردي</b> جه في امتحان <bdi dir="ltr">2022/23</bdi>. رسمة محاضرة 8 عاملاه بشكلين: rectangle فيه <bdi dir="ltr">"Divide it by 2"</bdi>، وبعده diamond فيه <bdi dir="ltr">"Is remainder = 0 ?"</bdi>.')}
          ${S('<b>Final grade:</b> average four marks, then one diamond. 40, 60, 55, 45 average 50: PASS. 30, 60, 50, 40 average 45: FAIL.', 'التقدير <b>النهائي</b>: متوسط أربع درجات وبعده diamond واحد. لو <bdi dir="ltr">40, 60, 55, 45</bdi> المتوسط 50 يبقى PASS. ولو <bdi dir="ltr">30, 60, 50, 40</bdi> المتوسط 45 يبقى FAIL.')}
          <${H2}>${t('One diamond, six problems', 'قرار واحد وست مسائل')}</${H2}>
          <${TB} cols="1.1fr 1.7fr" rows=${A ? [['أكبر رقمين', 'خزّن الأكبر في MAX واطبع <b>مرة واحدة</b> بعد ما الطريقين يتقابلوا'], ['مين الأكبر؟ (LAB 1)', 'لو متساويين بيقول التاني أكبر، وده مش صح ‡'], ['القسمة (LAB 1 و Exercise 3 Q2)', 'اسأل <bdi dir="ltr">N2 = 0 ?</bdi> <b>قبل</b> ما تقسم. رسالة الـ Lab هي <bdi dir="ltr">"Invalid result!"</bdi>'], ['ترتيب رقمين', 'لو N1 أكبر اطبع N2 الأول. رسالة "Both are same" زيادة اختيارية']] : [['Largest of two', 'store it in MAX, then print <b>once</b> after the paths meet'], ['Which is larger? (LAB 1)', 'if equal, it says "The second is larger": not right ‡'], ['Division (LAB 1, Exercise 3 Q2)', 'ask N2 = 0 ? <b>before</b> dividing. The lab\'s message: "Invalid result!"'], ['Two in order', 'if N1 &gt; N2 print N2 first. "Both are same" is an optional extra']]} />`),

        page(html`
          <${H2}>${t('Sheet 3 Q2.6: the wage', 'Sheet 3 Q2.6: الأجر')}</${H2}>
          ${S('Normal rate for the first 30 hours, <b>two times</b> the rate for each hour over 30.', 'أول 30 ساعة بالسعر العادي، وكل ساعة بعد الـ 30 <b>بالضعف</b>.')}
          <${Code} lines=${['If H <= 30 then', '  Pay = H * Rate', 'Else', '  Extra = H - 30', '  Pay = 30*Rate + 2*Rate*Extra', 'Endif']} />
          ${S('36 hours at 20: 30 × 20 + 6 × 40 = 600 + 240 = <b>840</b>.', 'مثال 36 ساعة بسعر 20:<span class="ltr">30 × 20 + 6 × 40 = 600 + 240 = <b>840</b></span>')}
          ${S('The circulated solution never reads the rate and has no decision: wrong below 30 hours ‡.', 'الحل المتداول مش بيقرا السعر ومفيهوش قرار، فبيطلع غلط لو أقل من 30 ساعة ‡.')}
          `),
        page(html`
          ${pq('p-wage', /An employee is paid 15 per hour/)}`),

        page(html`
          <${Fig} name="ic-run-one" head=${t('Six programs, one diamond each', 'ست برامج، قرار واحد في كل برنامج')} />`),

        page(html`
          <${H2}>${t('More than two cases? Nested IF', 'أكتر من حالتين؟ يبقى Nested IF')}</${H2}>
          <${Def}>${X('<b>Nested IFs:</b> one of the alternatives within an IF-THEN-ELSE statement may involve a further IF-THEN-ELSE statement.', 'الـ <b>Nested IF</b>: واحد من البديلين جوه الـ IF بيبقى فيه IF تانية كاملة.')}</${Def}>
          <${Code} lines=${['If Num > 0 then', '  Print "positive"', 'Else', '  If Num < 0 then', '    Print "negative"', '  Else', '    Print "zero"', '  Endif', 'Endif']} />
          ${S('The lab has only the first diamond, so it calls 0 negative. Zero is neither: we add a second IF ‡.', 'الـ Lab عنده أول diamond بس، فبيقول على الصفر سالب. الصفر لا موجب ولا سالب، فضفنا IF تانية ‡.')}
          <${Hand}>${t('every If needs its own Endif', 'كل If ليها Endif بتاعتها')}</${Hand}>`, t('Nested IF', 'الـ nested IF')),

        page(html`
          <${H2}>${t('Largest of three: two ways', 'أكبر تلات أرقام: طريقتين')}</${H2}>
          <${Two} a=${A ? ['الـ nested (السلايد)', 'قارن N1 بـ N2، واللي يكسب قارنه بـ N3.'] : ['Nested (the slide)', 'Compare N1 with N2; the winner is then compared with N3.']} b=${A ? ['الطريقة القصيرة', 'ابدأ بـ MAX = N1، وكل رقم أكبر ياخد مكانه.'] : ['The short way', 'MAX = N1. Every larger number takes its place.']} />
          ${S('Four numbers (Exam 2023/24)? One more simple IF: <b>If N4 &gt; MAX then MAX = N4</b>. The nested way doubles in size.', 'أربع أرقام (امتحان <bdi dir="ltr">2023/24</bdi>)؟ زوّد IF واحدة على N4. لكن الـ nested حجمه بيتضاعف.')}
          ${pq('p-l3', /The algorithm of the largest of three/)}`),

        page(html`
          <${Fig} name="ic-run-nested" head=${t('Run the nested IFs', 'شغّل الـ nested IFs')} />`),

        page(html`
          <${H2}>${t('Sheet 3 Q3.2: colors', 'Sheet 3 Q3.2: الألوان')}</${H2}>
          <${TB} num=${true} cols="1fr 1fr 1fr 1fr 1fr" rows=${[['N', '0-10', '10-20', '20-30', t('other', 'غيره')], ['', 'blue', 'red', 'green', 'Invalid']]} />
          ${S('The question puts 10 and 20 in two groups; we give them to the first one: 10 is blue, 20 is red. "Invalid" stands for "not a correct color option".', 'السؤال حاطط الـ 10 والـ 20 في مجموعتين، وإحنا خليناهم مع الأولى: 10 أزرق و 20 أحمر. وكلمة Invalid مكان رسالة إن الاختيار مش لون صحيح.')}
          <${H2}>${t('Sheet 3 Q3.5: sort three numbers', 'Sheet 3 Q3.5: رتّب تلات أرقام')}</${H2}>
          <${TB} num=${true} head=${true} cols="1.8fr 1fr 1fr 1fr" rows=${[[t('After', 'بعد'), 'A', 'B', 'C'], ['Input', '9', '5', '2'], ['A &gt; B ?', '5', '9', '2'], ['B &gt; C ?', '5', '2', '9'], ['A &gt; B ?', '<b>2</b>', '<b>5</b>', '<b>9</b>']]} />
          <${Code} lines=${['T = A', 'A = B', 'B = T']} />
          ${S('T keeps a value safe during the exchange. The circulated solution only says "sort numbers", which does not say how ‡.', 'المتغير T بيشيل القيمة عشان متضيعش وقت التبديل. الحل المتداول كاتب "رتب الأرقام" وبس، ومش بيقول إزاي ‡.')}`),

        page(html`
          <${H2}>${t('The grade ladder', 'سلم التقديرات')}</${H2}>
          ${S('Test <b>from the highest limit down with ≥</b>. When a test is reached, all higher ranges have already failed, so one limit is enough.', 'ابدأ <b>من أعلى حد وانزل</b> بعلامة أكبر من أو يساوي. لما توصل لسؤال يبقى كل اللي فوقه غلط، فحد واحد كفاية.')}
          <${TB} num=${true} head=${true} cols="1.4fr 1fr 1.3fr" rows=${[[t('Score', 'الدرجة'), 'Exercise 3', 'LAB 1'], ['≥ 85', 'Ex', 'Excellent'], ['≥ 75', 'VG', 'Very Good'], ['≥ 65', 'G', 'Good'], ['≥ 50', 'Pass', 'Pass'], ['&lt; 50', 'Fail', 'Fail']]} />
          ${S('Testing ranges such as 75 to 84 loses 84.5. The ladder gives VG ‡. LAB 1 uses the <b>average of three marks</b>: 80, 70, 90 gives 80, Very Good.', 'لو كتبت مدى زي 75 لـ 84، درجة 84.5 هتضيع. السلم بيديها VG ‡. و LAB 1 بيستخدم <b>متوسط تلات درجات</b>: <bdi dir="ltr">80, 70, 90</bdi> متوسطهم 80 يبقى Very Good.')}
          <${Hand} red=${true}>${t('never start from the lowest limit', 'أوعى تبدأ من أقل حد')}</${Hand}>`, t('Grades', 'التقديرات')),

        page(html`${pq('p-s90', /S = 90 is entered/)}`),
        page(html`
          <${Fig} name="ic-run-grades" head=${t('Where does the score stop?', 'الدرجة هتقف فين؟')} />`),

        page(html`
          <${H2}>${t('Lecture 9 assignment: the bonus', 'واجب محاضرة 9: المكافأة')}</${H2}>
          ${S('Read NAME, OVERTIME and ABSENT; determine PAYMENT. <b>The slide gives no bonus rule.</b> We assumed one ‡ to show the shape:', 'اقرا NAME و OVERTIME و ABSENT واحسب PAYMENT. <b>السلايد مش كاتبة قاعدة المكافأة</b>. إحنا فرضنا واحدة ‡ عشان نوضح الشكل:')}
          <${Code} lines=${['X = OVERTIME - (2/3)*ABSENT']} />
          <${TB} num=${true} cols="repeat(6, 1fr)" rows=${[['X', '&gt; 40', '&gt; 30', '&gt; 20', '&gt; 10', t('else', 'غيره')], ['PAY', '50', '40', '30', '20', '10']]} />
          ${S('Ali, 36, 9: X = 36 - 6 = 30. Is 30 &gt; 30? No. So he gets <b>30</b>, not 40.', 'علي عنده 36 و 9:<span class="ltr">X = 36 - 6 = 30</span>هل 30 أكبر من 30؟ لأ. يبقى ياخد <b>30</b> مش 40.')}
          <${Box} kind="relax">${S('If the question gives another rule, keep the shape and change the numbers.', 'لو السؤال جاب قاعدة تانية، سيب الشكل زي ما هو وغيّر الأرقام.')}</${Box}>`),
        page(html`
          <${H1}>${t('Repetition: the arrow that goes back up', 'الـ Repetition: السهم اللي بيرجع لفوق')}</${H1}>
          ${S('A <b>loop</b> repeats steps. It needs three things:', 'الـ <b>loop</b> بتكرر خطوات، ومحتاجة تلات حاجات:')}
          <${OL} items=${A ? ['<b>قيمة بداية</b> قبل الـ loop: <code>Count = 0</code>', '<b>شرط</b> في diamond: <code>Count &lt; 10</code>', '<b>تغيير</b> جوه الـ loop: <code>Count = Count + 1</code>'] : ['a <b>start value</b> before the loop: <code>Count = 0</code>', 'a <b>condition</b> (diamond): <code>Count &lt; 10</code>', 'a <b>change</b> inside the loop: <code>Count = Count + 1</code>']} />
          <${Box} kind="watch">${S('If nothing changes the condition, the loop <b>never ends</b>.', 'لو مفيش حاجة بتغيّر الشرط، الـ loop <b>مش هتقف أبدًا</b>.')}</${Box}>
          <${H2}>${t('Test first or test last?', 'نسأل في الأول ولا في الآخر؟')}</${H2}>
          <${Two} a=${A ? ['الشرط في الأول', 'شكل While. ممكن الخطوات متتنفذش ولا مرة.'] : ['Test at the top', 'While ... do. The steps may run zero times.']} b=${A ? ['الشرط في الآخر', 'شكل "go to Step 3". الخطوات بتتنفذ مرة على الأقل.'] : ['Test at the end', '"If ... go to Step 3". The steps run at least once.']} />`, t('Loops', 'الـ loops')),

        page(html`
          <${H2}>${t('LAB 1: "Hello World" ten times', 'LAB 1: اطبع Hello World عشر مرات')}</${H2}>
          <${Code} lines=${['Step 2: Count = 0', 'Step 3: Print "Hello World"', 'Step 4: Count = Count + 1', 'Step 5: If Count < 10 go to Step 3']} />
          ${S('Count goes 1, 2, ... 10. Then 10 &lt; 10 is false: exactly <b>10</b> prints.', 'العداد بيمشي 1 و 2 لحد 10. وبعدها 10 أصغر من 10 غلط، يبقى <b>10</b> مرات بالظبط.')}
          ${S('The test is at the <b>end</b>, so Yes goes back up to Step 3.', 'الشرط هنا في <b>الآخر</b>، و Yes بترجع لفوق للخطوة 3.')}
          <${Box} kind="brain">${S('What is printed if we write Count &lt;= 10? And if Count starts at 12?', 'هيتطبع كام مرة لو كتبنا <bdi dir="ltr">Count &lt;= 10</bdi>؟ ولو Count بدأ بـ 12؟')}</${Box}>
          <${Reveal} id="w-hw"><${Def}>${X('With &lt;= 10 it prints <b>11</b> times. Starting at 12 it still prints <b>once</b>, because the test comes after the print.', 'مع <bdi dir="ltr">&lt;= 10</bdi> هيطبع <b>11</b> مرة. ولو بدأ بـ 12 هيطبع <b>مرة واحدة</b>، لأن السؤال بييجي بعد الطباعة.')}</${Def}></${Reveal}>
          ${S('Run it on the next pages.', 'شغّلها في الصفحات الجاية.')}`),

        page(html`
          <${H2}>${t('Four famous loops', 'أربع loops مشهورين')}</${H2}>
          <${TB} cols="1fr 2fr" rows=${A ? [['مجموع 10 أرقام (LAB 1)', 'لازم <code>Sum = 0</code> و <code>Count = 0</code> في الأول. رسمة الـ Lab ناسياهم ‡. الناتج 55 في المثال.'], ['مضاعفات 5 (Q3.3)', 'ابدأ بـ 5 وزوّد 5 لحد 100: يعني 20 رقم. الـ 1 مش مضاعف. الحل المتداول بيطبع لحد 500، غلط ‡.'], ['عدّ الأرقام الزوجية (Q3.4)', 'زوّد Count <b>بواحد</b>. مع 7 الناتج 3. الحل المتداول بيجمع الأرقام نفسها ‡.'], ['مجموع لحد رقم سالب (Q3.6)', 'اقرا N <b>قبل</b> الـ loop، وتاني في <b>آخر</b> كل لفة. السالب عمره ما بيتجمع.']]
            : [['Sum of ten numbers (LAB 1)', '<code>Sum = 0</code> and <code>Count = 0</code> first. The lab\'s flowchart never sets them ‡. The example gives 55.'], ['Multiples of 5 (Q3.3)', 'Start at 5, add 5, up to 100: 20 numbers. 1 is not a multiple. The circulated solution goes to 500: wrong ‡.'], ['Count the even numbers (Q3.4)', 'Add <b>1</b> to Count. For 7 the answer is 3. The circulated solution adds the numbers themselves ‡.'], ['Running sum until a negative (Q3.6)', 'Input N <b>before</b> the loop and again at the <b>end</b> of each pass. The negative is never added.']]} />
          <${H2}>${t('Running sum: 5, 12, 3, -1', 'مجموع 5 و 12 و 3 وبعدهم سالب 1')}</${H2}>
          <${TB} num=${true} head=${true} cols="1fr 1fr" rows=${[['Sum', 'N'], ['5', '12'], ['17', '3'], ['20', '-1']]} />`),

        page(html`
          <${Fig} name="ic-run-loops" head=${t('Fill the trace table', 'املا جدول التتبع')} />`),

        page(html`${pq('p-inf', /The inputs are 4, 6, -1/)}
          <${Hand} red=${true}>${t('the same mistake as the circulated solution ‡', 'نفس غلطة الحل المتداول ‡')}</${Hand}>`),
        page(html`${pq('p-100', /Which change makes this algorithm print 5/)}`),

        page(html`
          <${Interview} title=${t('An interview with a Counter', 'لقاء مع العداد Count')} sub=${t('(our chat, the lecture\'s facts)', '(الحوار من عندنا والمعلومات من المحاضرة)')} lines=${A ? [['إحنا', 'بتعمل إيه بالظبط؟'], ['العداد', 'بعدّ اللفات عشان الـ loop تعرف تقف.'], ['إحنا', 'أكتر حاجة بتضايقك؟'], ['العداد', 'لما ينسوا يزوّدوني. الـ loop بتلف للأبد ويلوموني أنا.'], ['إحنا', 'تبدأ بصفر ولا بواحد؟'], ['العداد', 'الاتنين ينفعوا. لو بدأت بصفر الشرط <bdi dir="ltr">Count &lt; N</bdi>، ولو بدأت بواحد الشرط <bdi dir="ltr">Count &lt;= N</bdi>.'], ['إحنا', 'وصاحبك Fact؟'], ['العداد', 'ده لازم يبدأ بـ <b>1</b>. لو بدأ بصفر الضرب كله هيطلع صفر.']]
            : [['HF', 'What do you do exactly?'], ['Count', 'I count the passes, so the loop knows when to stop.'], ['HF', 'What annoys you most?'], ['Count', 'When they forget to change me. The loop never ends, and they blame me.'], ['HF', 'Do you start at 0 or at 1?'], ['Count', 'Both work. From 0 the test is Count &lt; N. From 1 it is Count &lt;= N.'], ['HF', 'And your friend Fact?'], ['Count', 'He must start at <b>1</b>. If he starts at 0, the whole product is 0.']]} />
`),

        page(html`
          <${H2}>${t('Exercise 3: work inside the loop', 'Exercise 3: الشغل كله جوه الـ loop')}</${H2}>
          <${TB} cols=".55fr 2fr" rows=${A ? [['Q8', '5 أزواج: مجموع وفرق وضرب وقسمة. اسأل عن الصفر قبل القسمة. الحل المتداول بيحسب ومش بيطبع ‡.'], ['Q9', '10 درجات حرارة:<span class="ltr"><code>C = (F - 32) * 5 / 9</code></span>متغير واحد F بدل عشرة. الـ 212 تطلع 100.'], ['Q10', '10 أزواج: اطبع المجموع وبعده موجب أو سالب. الـ pseudocode المتداول مش بيحسب Sum أصلًا ‡.'], ['Q11', 'الـ factorial: الصفحات الجاية.']]
            : [['Q8', '5 pairs: sum, difference, product, quotient. Test for 0 before dividing. The circulated solution never prints the results ‡.'], ['Q9', '10 temperatures: <code>C = (F - 32) * 5 / 9</code>. One variable F, not ten. 212 gives 100.'], ['Q10', '10 pairs: print the sum, then positive or negative. The circulated pseudocode never calculates the sum ‡.'], ['Q11', 'Factorial: next pages.']]} />
          ${S('In the exam write the full messages for Q10: "The sum is positive", "The sum is negative".', 'في الامتحان اكتب رسايل Q10 كاملة:<span class="ltr">"The sum is positive"<br>"The sum is negative"</span>')}`),

        page(html`
          <${H2}>${t('Factorial (Q11, Exam 2022/23)', 'الـ factorial (Q11 وامتحان 2022/23)')}</${H2}>
          <${P} small=${true}><span className="ltr">N! = 1 × 2 × 3 × ... × N</span></${P}>
          <${Code} lines=${['Fact = 1', 'I = 1', 'While I <= N do', '  Fact = Fact * I', '  I = I + 1', 'End while', 'Print Fact']} />
          <${TB} num=${true} head=${true} cols=".7fr .9fr 1.7fr .9fr" rows=${[[t('Pass', 'اللفة'), 'I', 'Fact * I', t('I after', 'I بعدها')], ['1', '1', '1 * 1 = 1', '2'], ['2', '2', '1 * 2 = 2', '3'], ['3', '3', '2 * 3 = 6', '4'], ['4', '4', '6 * 4 = 24', '5'], ['5', '5', '24 * 5 = <b>120</b>', '6']]} />
          ${S('N = 5: at the end I = 6 and 6 ≤ 5 is false. 0! = 1. A negative number has no factorial: print "Not defined".', 'مع N بخمسة: في الآخر I بقت 6 والشرط غلط. والـ factorial بتاع الصفر 1. والسالب مالوش factorial، فاطبع <bdi dir="ltr">"Not defined"</bdi>.')}`),

        page(html`
          <${H2}>${t('Exam 2022/23: "Test for N = 6"', 'امتحان 2022/23: جرّب مع N بستة')}</${H2}>
          ${S('This test alone had 2 marks. Be the computer.', 'التجربة دي لوحدها كان عليها درجتين. اعمل نفسك الكمبيوتر.')}
          <${TraceGame} />`),

        page(html`
          <${Fig} name="ic-run-loops2" head=${t('Factorial and the counter loops', 'الـ factorial والـ loops بالعداد')} />`),

        page(html`
          <${H2}>${t('The "for N students" pattern', 'قالب "لعدد N طالب"')}</${H2}>
          <${Code} lines=${['Input N', 'Count = 1', 'While Count <= N do', '  Input Q1, Q2', '  Avg = (Q1 + Q2) / 2', '  Print Avg', '  If Avg >= 10 then', '    Print "Passed"', '  Else', '    Print "Failed"', '  Endif', '  Count = Count + 1', 'End while']} />
          ${S('Only <b>Input N</b> and <b>Count = 1</b> are before the loop. (12, 16), (8, 9), (10, 10) give 14 Passed, 8.5 Failed, 10 Passed.', 'قبل الـ loop <b>خطوتين بس</b>: قراية N، والعداد بواحد. ولو الدرجات <bdi dir="ltr">(12, 16), (8, 9), (10, 10)</bdi> يطلع<span class="ltr">14 Passed, 8.5 Failed, 10 Passed</span>')}
          <${Hand}>${t('Exam 2025/26: three quizzes, limit 20', 'امتحان 2025/26: تلات كويزات والحد 20')}</${Hand}>`),

        page(html`
          <${H1}>${t('How to answer a design question', 'إزاي تجاوب سؤال التصميم')}</${H1}>
          <${OL} items=${A ? ['حط خط تحت <b>المدخلات والمخرجات</b>.', 'اكتب <b>المعادلة</b>.', 'فيه "if"؟ يبقى <b>diamond</b>.', 'فيه "for each" أو "N" أو "10 times" أو "until"؟ يبقى <b>loop</b>.', 'اكتب الـ <b>pseudocode</b>.', '<b>ارسم</b> نفس الخطوات، شكل لكل خطوة.', '<b>جرّب</b> بأرقام سهلة.'] : ['Underline the <b>inputs and outputs</b>.', 'Write the <b>formula</b>.', 'Is there an "if"? Then a <b>diamond</b>.', 'Is there "for each", "N", "10 times" or "until"? Then a <b>loop</b>.', 'Write the <b>pseudocode</b>.', '<b>Draw</b> the same steps, one symbol for each step.', '<b>Test</b> with easy numbers.']} />
          <${Box} kind="watch">${S('The question usually asks for <b>both</b>. They must match: same steps, same order, same variable names.', 'السؤال غالبًا بيطلب <b>الاتنين</b>. ولازم يتطابقوا: نفس الخطوات، ونفس الترتيب، ونفس أسماء المتغيرات.')}</${Box}>
          ${S('<b>Tracing</b> = following the algorithm by hand with real numbers: a column for every variable, a new row for every pass, stop when the condition is false.', 'الـ <b>Tracing</b> يعني تمشي بإيدك بأرقام حقيقية: عمود لكل متغير، وسطر لكل لفة، وتقف لما الشرط يبقى غلط.')}`, t('Exam method', 'طريقة الحل')),

        page(html`
          <${Fig} name="ic-mistakes" head=${t('Correct this drawing', 'صلّح الرسمة دي')} />`),

        page(html`
          <${H2}>${t('Common logic mistakes', 'أخطاء المنطق المشهورة')}</${H2}>
          <${UL} items=${A ? ['تستخدم قيمة قبل ما تتقري أو تتحسب.', 'تنسى <code>Sum = 0</code> أو <code>Count = 0</code> أو <code>Fact = 1</code>.', 'تنسى تغيّر العداد.', 'تقرا الرقم اللي بعده بره الـ loop.', 'تقسم على صفر.', 'تبدأ التقديرات من أقل حد.'] : ['using a value before it is read or set', 'forgetting <code>Sum = 0</code>, <code>Count = 0</code> or <code>Fact = 1</code>', 'forgetting to change the counter', 'reading the next number outside the loop', 'dividing by zero', 'testing grades from the lowest limit up']} />
          <${Box} kind="watch">${S('First number in MAX, not 0. If all numbers are negative, MAX = 0 prints 0, which was never entered. Start with <b>MAX = N1</b>.', 'حط أول رقم في MAX، مش صفر. لو كل الأرقام سالبة هيطبع 0، وهو أصلًا مادخلش. ابدأ بـ <b>MAX = N1</b>.')}</${Box}>
          <${Talk} who="bug">${X('I love loops without a start value.', 'أنا بحب الـ loops اللي من غير قيمة بداية.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Exam corner: what they really asked', 'ركن الامتحان: اللي جه فعلًا')}</${H2}>
          <${TB} cols=".72fr 2fr" rows=${A ? [['2025/26', 'مساحة قطعة أرض، ومتوسط 3 كويزات لـ N طالب مع Passed أو Failed'], ['2024/25', 'مساحة المستطيل والدايرة ومحيطها (Exercise 3 Q4)'], ['2023/24', 'مميزات وعيوب الـ flowchart، وميجا لجيجا، وأكبر أربع أرقام، وتعريف الـ algorithm'], ['2022/23', 'الـ factorial مع المدخلات والمخرجات والعملية وتجربة N بستة، وزوجي وفردي'], ['2021/22', 'طويل ولا قصير مع رسالة خطأ: flowchart وكود C++']]
            : [['2025/26', 'area of a piece of land; average of 3 quizzes for N students, Passed or Failed'], ['2024/25', 'rectangle area, circle area and circumference (Exercise 3 Q4)'], ['2023/24', 'advantages and disadvantages of a flowchart; megabyte to gigabyte; largest of four; definition of an algorithm'], ['2022/23', 'N factorial: input, output, process, both forms, test N = 6; odd or even'], ['2021/22', 'Tall or Short with an error message: flowchart and C++ code']]} />
          <${H2}>${t('Exam 2022/23, part a (3 marks)', 'امتحان 2022/23 الجزء a (3 درجات)')}</${H2}>
          ${S('Input(s), output(s) and process(es) of N factorial?', 'إيه الـ input والـ output والـ process بتوع الـ factorial؟')}
          <${Reveal} id="w-ipo"><${Def}>${X('<b>Input:</b> N. <b>Output:</b> N! (Fact). <b>Process:</b> start with Fact = 1, then Fact = Fact × I for I = 1 to N.', 'الـ <b>input</b>: الرقم N. الـ <b>output</b>: قيمة N! (Fact). الـ <b>process</b>:<span class="ltr">Fact = 1<br>Fact = Fact × I, I = 1 to N</span>')}</${Def}></${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Fig} name="ic-run-exams" head=${t('The exam questions, drawn and tested', 'أسئلة الامتحانات مرسومة ومتجربة')} />`),

        page(html`
          <${H2}>${t('Exam 2021/22: Tall or Short', 'امتحان 2021/22: Tall ولا Short')}</${H2}>
          ${S('Height in cm: "Tall" if ≥ 175, "Short" if less, an error message if zero or less. Which test comes first?', 'الطول بالسنتيمتر: Tall لو 175 أو أكتر، و Short لو أقل، ورسالة خطأ لو صفر أو أقل. أنهي سؤال ييجي الأول؟')}
          <${Reveal} id="w-tall"><${Code} lines=${['If height <= 0 then', '  Print "Error"', 'Else', '  If height >= 175 then', '    Print "Tall"', '  Else', '    Print "Short"', '  Endif', 'Endif']} />${S('The error check comes <b>first</b>. Without it 0 or less would print "Short".', 'سؤال الخطأ <b>الأول</b>. من غيره الصفر أو أقل هيطبع Short.')}</${Reveal}>
          <${H2}>${t('Exam 2023/24: MB to GB', 'امتحان 2023/24: ميجا لجيجا')}</${H2}>
          ${S('3072 MB is how many GB?', 'الـ 3072 ميجا بكام جيجا؟')}
          <${Reveal} id="w-gb"><${Hand}>3072 / 1024 = 3</${Hand}></${Reveal}>`),


        page(html`
          <${Bullets} items=${A ? ['الـ <b>algorithm</b>: حل متسلسل لأي مشكلة، وله 6 خصائص.', 'مرحلتين: حل المشكلة وبعدها التنفيذ. و 7 خطوات برمجة.', 'الـ <b>pseudocode</b> بالكلام، والـ <b>flowchart</b> بالرسم. 6 مميزات و 4 عيوب.', 'الـ oval بداية ونهاية، والـ parallelogram إدخال وإخراج، والـ rectangle حساب، والـ diamond قرار.', 'تلات تركيبات: sequence و selection و repetition.', 'الـ diamond ليه خطين: Yes و No.', 'التقديرات من <b>أعلى حد وانزل</b>.', 'الـ loop: بداية، وشرط، وتغيير. Sum و Count بصفر، و Fact بواحد.', 'جاوب <b>بالاتنين</b>، وجرّب بأرقام سهلة.']
            : ['<b>Algorithm:</b> a sequential solution of any problem, with 6 properties.', 'Two phases: problem solving, then implementation. 7 programming steps.', '<b>Pseudocode</b> is textual, a <b>flowchart</b> is schematic. 6 merits, 4 demerits.', 'Oval start/end, parallelogram input/output, rectangle process, diamond decision.', 'Three constructs: sequence, selection, repetition.', 'A diamond has two exits, marked Yes and No.', 'Grades: from the <b>highest limit down</b>.', 'A loop: start, condition, change. Sum and Count start at 0, Fact at 1.', 'Give <b>both</b> forms, and test with easy numbers.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('End', 'النهاية')}</${H1}>
            <${P}>${t('An oval, of course. Now test yourself.', 'في oval طبعًا. جرّب نفسك دلوقتي.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
