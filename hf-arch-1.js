// Head First chapter for Computer Architecture Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch1')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch1';
    s.textContent = `
.hfb .hf-arch1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-arch1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch1-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-arch1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-arch1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-arch1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-arch1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-arch1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-arch1-two p{ line-height:1.55; }
.hfb .hf-arch1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:acx; }
.hfb .hf-arch1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:acx; }
.hfb .hf-arch1-ol li::before{ content:counter(acx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-arch1-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-arch1-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-arch1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-arch1-tabs{ display:flex; gap:4px; }
.hfb .hf-arch1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-arch1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-arch1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-arch1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch1-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-arch1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-arch1-pick{ display:grid; gap:3px; }
.hfb .hf-arch1-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-arch1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-arch1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-arch1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-arch1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-arch1-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-arch1-game hf-in">
      <div className="hf-arch1-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-arch1-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-arch1-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-arch1-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-arch1-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-arch1-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-arch1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-arch1-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.arch[1] = {
    title: 'Introduction to Computer Architecture', kicker: 'Chapter 1', run: 'introduction',
    ar: { title: 'مقدمة في معمارية الحاسب', kicker: 'الفصل 1', run: 'المقدمة' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 1);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('What you already know', 'إنت عارف إيه أصلًا؟'),
          small('In assembly you wrote instructions, registers and addressing modes. You used the machine from the outside. This course opens the lid.', 'في الـ assembly كتبت instructions و registers و addressing modes. يعني استخدمت الجهاز من بره. المادة دي بتفتح الغطا.'),
          small('<b>This chapter answers three questions:</b>', '<b>الفصل ده بيجاوب على تلات أسئلة:</b>'),
          ol(['What is the difference between <b>architecture and organization</b>?', 'What is the difference between <b>structure and function</b>?', 'What are the parts of the computer, the CPU and the control unit?'], ['إيه الفرق بين الـ <b>architecture والـ organization</b>؟', 'إيه الفرق بين الـ <b>structure والـ function</b>؟', 'إيه أجزاء الكمبيوتر والـ CPU والـ control unit؟']),
          brain('Two phones run the same app. One is twice as fast. What is the same in them, and what differs?', 'موبايلين بيشغلوا نفس التطبيق، وواحد أسرع مرتين. إيه المشترك بينهم وإيه المختلف؟'),
          grow(), hand('"Ours" = our example. ‡ = not written like this on the slides.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني مش مكتوبة كده في السلايدات.')),

        pg(t('Course map', 'خريطة المادة'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>المقدمة` : html`Chapter one<br/>Introduction`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('What It Offers, How It Does It', 'بيقدم إيه، وبيعمله إزاي')}</${H1}></div>`,
          say('dev', 'I wrote "multiply" and got 24. How did you do it?', 'كتبت "اضرب" وطلع 24. عملتها إزاي؟'),
          say('cpu', 'That is my business. You asked for multiply, and I offer multiply.', 'دي شغلتي أنا. إنت طلبت ضرب، وأنا عندي ضرب.', true),
          p('That small fight is the whole first half of this chapter: <b>what</b> against <b>how</b>.', 'الخناقة الصغيرة دي هي نص الفصل: <b>إيه</b> ضد <b>إزاي</b>.'),
          grow(), hand('Every question in this chapter is a definition or a list. Learn the wording.', 'أسئلة الفصل ده تعريفات وقوايم. احفظ الصيغة نفسها.')),

        pg(null,
          h2('The course on one page', 'المادة في صفحة'),
          small('The book: <b>Computer Organization and Architecture</b>, William Stallings, 9th edition. Topics on the first slide:', 'الكتاب: <b>Computer Organization and Architecture</b> بتاع Stallings، الطبعة التاسعة. ومواضيع أول سلايد:'),
          ol(['Introduction', 'Computer evolution and performance', 'Computer function and interconnection', 'Instruction sets: characteristics, functions and addressing modes', 'Internal memory', 'Cache memory', 'External storage', 'Input/output', 'Computer arithmetic', 'Operating system', 'Micro-programmed control']),
          small('Topics 10 and 11 are only names: our files have no slides for them. <b>Older slides</b> list 14 topics: cache before internal memory, plus processor structure and function and an introduction to assembly.', 'الموضوعين 10 و11 أسامي بس، من غير سلايدات. و<b>القايمة القديمة</b> 14 موضوع: الـ cache قبل الـ internal memory، وزيادة تركيب ووظيفة الـ processor ومقدمة assembly.')),

        pg(t('Computer architecture', 'الـ computer architecture'),
          h1('Architecture: what you can see', 'الـ architecture: اللي إنت شايفه'),
          def('<b>Computer architecture</b> is those attributes of a system <b>visible to the programmer</b>: those that have a <b>direct impact on the logical execution of a program</b>.', 'الـ <b>architecture</b> هي صفات الجهاز اللي <b>المبرمج شايفها</b>، واللي ليها <b>تأثير مباشر على التنفيذ المنطقي للبرنامج</b>.'),
          small('<b>Architectural attributes include</b> (learn the four):', '<b>الصفات المعمارية</b> أربعة، احفظهم:'),
          ol(['<b>Instruction set</b>', '<b>Number of bits used for data representation</b>', '<b>I/O mechanisms</b>', '<b>Addressing techniques</b>'], ['الـ <b>instruction set</b>', 'عدد الـ <b>bits</b> اللي بنمثل بيها الداتا', 'الـ <b>I/O mechanisms</b>', 'الـ <b>addressing techniques</b>']),
          grow(), hand('The question is WHAT: does the machine offer it?', 'السؤال هنا عن "إيه": الجهاز بيقدم الميزة ولا لأ؟')),

        pg(null,
          h2('You have already met it', 'إنت قابلتها قبل كده'),
          small('The example question of the slide:', 'سؤال المثال اللي في السلايد:'),
          def('Is there a <b>multiply instruction</b>?', 'هل فيه <b>multiply instruction</b>؟'),
          say('dev', 'So the names of the instructions, the register sizes, the addressing modes...', 'يعني أسماء التعليمات وحجم الـ registers والـ addressing modes...'),
          say('cpu', 'All architecture. Change any of them and your program must change ‡.', 'كلهم architecture. غيّر أي واحدة فيهم وبرنامجك لازم يتغير ‡.', true),
          grow(),
          brain('A new CPU uses 64 bits for an integer, the old one 32. Can the programmer see that?', 'جهاز جديد بيمثل الـ integer في 64 bit والقديم في 32. المبرمج هيشوف ده؟'),
          html`<${K.Reveal} id="r-bits">${small('Yes. The number of bits used for data representation is on the list: <b>architecture</b>.', 'أيوه. عدد الـ bits اللي بنمثل بيها الداتا موجود في القايمة، يعني <b>architecture</b>.')}</${K.Reveal}>`),

        pg(null, wq('w-arch', 'Midterm 2023/2024, Model A', 'Computer architecture.', ['Those attributes of a system <b>visible to a programmer</b>, which have a <b>direct impact on the logical execution of a program</b>.', '<b>Attributes:</b> instruction set, number of bits used for data representation, I/O mechanisms, addressing techniques.', '<b>Example:</b> is there a multiply instruction?'], 'التعريف، وبعده الأربع صفات، وبعدهم المثال. دي نفس نقط الإجابة الرسمية.')),

        pg(t('Computer organization', 'الـ computer organization'),
          h1('Organization: behind the wall', 'الـ organization: ورا الحيطة'),
          def('<b>Computer organization</b> is the <b>operational units and their interconnections</b> that <b>realize the architectural specifications</b>.', 'الـ <b>organization</b> هي <b>الوحدات اللي بتشتغل وتوصيلها ببعض</b> عشان <b>تحقق مواصفات الـ architecture</b>.'),
          small('In short: how the features are implemented. <b>Attributes include:</b>', 'باختصار: الميزة اتنفذت إزاي. و<b>الصفات</b>:'),
          ol(['<b>Control signals</b>', '<b>Interfaces between the computer and peripherals</b>', '<b>Memory technology</b>'], ['الـ <b>control signals</b>', 'الـ <b>interfaces</b> بين الكمبيوتر والـ peripherals', 'الـ <b>memory technology</b>']),
          small('<b>Older slides:</b> hardware details <b>transparent to the programmer</b>.', '<b>السلايدات القديمة</b>: تفاصيل hardware تكون <b>transparent للمبرمج</b>.'),
          grow(), hand('Transparent = hidden. He does not see them.', 'كلمة transparent يعني مخفية، المبرمج مش شايفها.')),

        pg(null, fig('ac-1-layers', 'Change one thing. Does he notice?', 'غيّر حاجة واحدة. هيحس؟')),

        pg(null, wq('w-org', 'Midterm 2023/2024, Model B', 'Computer organization:', ['The <b>operational units and their interconnections</b> that <b>realize the architectural specifications</b> (how the features are implemented).', '<b>Attributes:</b> hardware details such as control signals, interfaces between the computer and peripherals, and the memory technology used.', '<b>Example:</b> is there a hardware multiply unit, or is it done by repeated addition?'], 'التعريف، وبعده التلات صفات، وبعدهم المثال.')),

        pg(t('Architecture against organization', 'الـ architecture ضد الـ organization'),
          h1('Side by side', 'جنب بعض'),
          tb('74px 1fr 1fr', [[['Point', 'النقطة'], 'Architecture', 'Organization'], [['Is', 'التعريف'], ['attributes visible to the programmer', 'الصفات اللي المبرمج شايفها'], ['operational units and their interconnections', 'الوحدات وتوصيلها ببعض']], [['Relation', 'العلاقة'], ['the specification', 'المواصفات نفسها'], ['<b>realizes</b> the specification', '<b>بتحقق</b> المواصفات']], [['Question', 'السؤال'], ['<b>What</b> does it offer?', 'بيقدم <b>إيه</b>؟'], ['<b>How</b> is it implemented?', 'اتنفذ <b>إزاي</b>؟']], [['Has', 'الصفات'], ['instruction set, bits for data, I/O mechanisms, addressing techniques', 'الـ instruction set، وعدد الـ bits، والـ I/O mechanisms، والـ addressing'], ['control signals, interfaces to peripherals, memory technology', 'الـ control signals، والـ interfaces، والـ memory technology']], [['Multiply', 'الضرب'], ['Is there a multiply instruction?', 'هل فيه تعليمة ضرب؟'], ['Hardware multiply unit or repeated addition?', 'وحدة ضرب ولا جمع متكرر؟']]])),

        pg(null,
          h2('The multiply example', 'مثال الضرب'),
          small('The longer version from the <b>older slides</b>:', 'النسخة الطويلة من <b>السلايدات القديمة</b>:'),
          two([t('Architecture issue', 'موضوع architecture'), 'That a multiply instruction <b>is available</b>.', 'إن تعليمة الضرب <b>موجودة</b>.'], [t('Organization issue', 'موضوع organization'), '<b>How</b> that multiply is <b>implemented</b>: a special hardware multiply unit, or repeated use of addition.', 'الضرب <b>اتنفذ إزاي</b>: وحدة ضرب مخصوص، أو جمع بيتكرر.']),
          pre(['A:  6 × 4 = 24', `B:  6 + 6 + 6 + 6 = ${6 + 6 + 6 + 6}`]),
          small('The program and the result are the same. The inside and the speed differ ‡.', 'البرنامج والنتيجة واحد. اللي مختلف هو اللي جوه والسرعة ‡.'),
          grow(),
          watch('Papers <b>swap the two definitions</b>. "Visible to the programmer" always goes with <b>architecture</b>.', 'الامتحان <b>بيبدل التعريفين</b>. جملة visible to the programmer دايمًا مع الـ <b>architecture</b>.')),

        pg(null, fig('ac-1-multiply', 'Race: machine A against machine B', 'سباق: جهاز A ضد جهاز B')),
        pg(null, mq('q-org', /Computer Organization is those attributes/)),

        pg(null, pencil(t('What or how?', 'إيه ولا إزاي؟'), 'A = architecture, O = organization.', 'اختار A للـ architecture و O للـ organization.'),
          html`<${Sort} id="s-ao" bins=${[['A', 'Architecture'], ['O', 'Organization']]} items=${[['Instruction set', 0], ['Control signals', 1], ['Addressing techniques', 0], ['Memory technology', 1], ['Number of bits for data', 0], ['Interfaces to peripherals', 1], ['I/O mechanisms', 0]].map(([s, b]) => [D(s), b])} />`),

        pg(null, pq('p-att', /Which of the following is an architectural attribute/),
          grow(), hand('The other word to know: organization REALIZES the architectural specifications.', 'والكلمة التانية المهمة: الـ organization بتحقق (realize) مواصفات الـ architecture.')),

        pg(t('Families of computers', 'عائلات الأجهزة'),
          h1('One family, one architecture', 'عيلة واحدة و architecture واحدة'),
          ul(['All the <b>Intel x86</b> family share the same basic architecture.', 'The <b>IBM System/370</b> family share the same basic architecture.', 'This gives <b>code compatibility</b>: a program written for one member can run on another ‡.', '<b>Organization differs between different versions.</b>'], ['كل عيلة <b>Intel x86</b> ليها نفس الـ architecture الأساسية.', 'عيلة <b>IBM System/370</b> برضه ليها نفس الـ architecture الأساسية.', 'النتيجة <b>code compatibility</b>: برنامج مكتوب لجهاز يشتغل على جهاز تاني من العيلة ‡.', 'الـ <b>organization بتختلف من إصدار للتاني</b>.']),
          say('mgr', 'So I buy the new model and keep my old programs?', 'يعني أشتري الموديل الجديد وبرامجي القديمة تفضل؟'),
          say('cpu', 'Yes. I am faster inside, and I still understand every old instruction ‡.', 'أيوه. أنا أسرع من جوه، ولسه فاهم كل التعليمات القديمة ‡.', true),
          grow(), hand('Same face, new engine.', 'نفس الوش، وموتور جديد.')),

        pg(null, pq('p-new', /A new model of a processor family/), pq('p-370', /versions of the IBM System\/370/)),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Architecture and Organization (ours)', 'الليلة: الـ Architecture والـ Organization (من عندنا)')} />`,
          html`<${Chat} names=${['Architecture', 'Organization']} lines=${A ? [[0, 'المبرمجين بيكلموني أنا بس.'], [1, 'عشان أنا مخفية. بس مين اللي بيشتغل؟'], [0, 'أنا بقول فيه ضرب.'], [1, 'وأنا <b>بحققه</b>: وحدة ضرب أو جمع متكرر.'], [0, 'أنا ثابتة في العيلة كلها.'], [1, 'وأنا بتغير مع كل إصدار، عشان كده الجديد أسرع.']] : [[0, 'Programmers talk only to me.'], [1, 'Because I am hidden. But who does the work?'], [0, 'I say: there is a multiply.'], [1, 'I <b>realize</b> it: a multiply unit, or repeated addition.'], [0, 'I stay the same in the whole family.'], [1, 'I differ between versions. That is why the new one is faster.']]} />`),

        pg(t('Structure and function', 'الـ structure والـ function'),
          h1('Millions of parts. Now what?', 'ملايين القطع. نعمل إيه؟'),
          small('Modern computers contain <b>millions of electronic components</b>. To describe them we see them as <b>a set of layers or levels of interrelated subsystems</b>: a hierarchy.', 'الكمبيوتر الحديث فيه <b>ملايين القطع الإلكترونية</b>. عشان نوصفه بنشوفه <b>طبقات أو مستويات من أنظمة فرعية مرتبطة ببعض</b>، يعني hierarchy.'),
          small('Each level consists of <b>a set of components and their inter-relationships</b>. At each level the designer is concerned with two things:', 'كل مستوى <b>مجموعة components والعلاقات اللي بينهم</b>. والمصمم في كل مستوى بيهتم بحاجتين:'),
          def('<b>Structure:</b> the <b>way in which components relate to each other</b>.', 'الـ <b>structure</b>: <b>الأجزاء مرتبطة ببعض إزاي</b>.'),
          def('<b>Function:</b> the <b>operation of each individual component as part of the structure</b>.', 'الـ <b>function</b>: <b>كل جزء لوحده بيعمل إيه كجزء من الـ structure</b>.'),
          grow(), hand('Structure = connected how. Function = does what.', 'الـ structure يعني التوصيل، والـ function يعني الشغل.')),

        pg(null, wq('w-sf', 'Final 2023/2024 (first term), 5 marks', 'What, in general terms, is the distinction between computer structure and computer function?', ['<b>Structure:</b> the way in which the components relate to each other.', '<b>Function:</b> the operation of each individual component as part of the structure.', 'A computer is a set of levels of interrelated subsystems; at each level the designer is concerned with both.', '<b>Structural components:</b> CPU, main memory, I/O, system interconnection.', '<b>Basic functions:</b> data processing, data storage, data movement, control.'], 'التعريفين الأول، وبعدهم الأربع أجزاء والأربع وظايف (هنشرحهم حالًا).')),

        pg(t('The four functions', 'الأربع وظايف'),
          h1('Only four jobs', 'أربع شغلانات بس'),
          tb('92px 1fr', [['Data processing', ['the computer must be able to <b>process data</b>; the data may take a wide variety of forms', 'لازم الكمبيوتر يقدر <b>يعالج الداتا</b>، وأشكالها كتير ومختلفة']], ['Data storage', ['<b>short-term:</b> data being worked on now. <b>Long-term:</b> files kept for later', '<b>مؤقت</b> للداتا اللي شغالين عليها، و<b>طويل</b> للملفات']], ['Data movement', ['between itself and the <b>outside world</b>: input/output and data communications', 'بينه وبين <b>العالم الخارجي</b>: يا إما I/O يا إما data communications']], ['Control', ['a <b>control unit</b> manages the computer\'s resources and controls the three functions above', 'الـ <b>control unit</b> بتدير موارد الكمبيوتر وبتتحكم في التلاتة اللي فوق']]], { nohead: true }),
          small('The first three are the work; control manages them.', 'أول تلاتة هم الشغل، والـ control بيدير التلاتة.'),
          grow(), hand('Processing, storage, movement, control.', 'احفظ الأربعة بالترتيب: معالجة، تخزين، نقل، تحكم.')),

        pg(null, fig('ac-1-functional', 'The functional view', 'رسمة الـ functional view')),

        pg(null,
          h2('Read the drawing', 'اقرا الرسمة'),
          ul(['<b>Top:</b> data movement apparatus, joined to the <b>operating environment (source and destination of data)</b>.', '<b>Centre:</b> control mechanism.', '<b>Below:</b> data storage facility and data processing facility.', 'Arrows go <b>both ways</b> on every link.'], ['<b>فوق</b>: الـ data movement apparatus، متوصل بالـ <b>operating environment</b> (مصدر ووجهة الداتا).', '<b>في النص</b>: الـ control mechanism.', '<b>تحت</b>: الـ data storage facility والـ data processing facility.', 'الأسهم <b>رايحة جاية</b> في كل وصلة.']),
          html`<${Dumb} qa=${A ? [['ينفع الداتا تروح من الـ storage للـ processing من غير الـ control؟', 'في الرسمة دي لأ. كل الطرق بتعدي على الـ <b>control mechanism</b>، والتلاتة التانيين مش متوصلين ببعض مباشرة.']] : [['Can data go from storage to processing without control?', 'Not in this figure. Every path passes the <b>control mechanism</b>; movement, storage and processing are not joined directly to each other.']]} />`,
          grow(), hand('Draw it once from memory. Four ovals, eight arrows.', 'ارسمها مرة من دماغك: أربع دواير وتمن أسهم.')),

        pg(null, mq('q-4f', /What are the four main functions of a computer/)),

        pg(t('Short-term and long-term storage', 'الـ short-term والـ long-term'),
          h1('Now, or later?', 'دلوقتي ولا بعدين؟'),
          def('<b>Short-term:</b> even if the computer is processing data <b>on the fly</b>, it must <b>temporarily store at least those pieces of data that are being worked on at any given moment</b>.', 'الـ <b>short-term</b>: حتى لو الداتا بتتعالج <b>على طول وهي داخلة</b>، لازم <b>تتخزن مؤقتًا على الأقل الداتا اللي شغالين عليها في اللحظة دي</b>.'),
          def('<b>Long-term:</b> <b>files of data are stored on the computer for subsequent retrieval and update</b>. Equally important.', 'الـ <b>long-term</b>: <b>ملفات بتتخزن عشان نرجع لها ونعدلها بعدين</b>. ومهمة بنفس الدرجة.'),
          tb('80px 1fr 1fr', [['', 'Short-term', 'Long-term'], [['Lasts', 'المدة'], ['temporarily', 'مؤقت'], ['until needed later', 'لحد ما نحتاجه']], [['Example ‡', 'مثال ‡'], ['registers, main memory', 'الـ registers والـ main memory'], ['disk', 'الـ disk']]])),

        pg(null, fig('ac-1-storage', 'Add numbers on the fly', 'بنجمع أرقام وهي معدية')),
        pg(null, mq('q-short', /^Short-term data storage function/), mq('q-long', /^Long-term data storage function/)),
        pg(null,
          watch('"Files" and "subsequent retrieval and update" belong to <b>long-term</b> only.', 'كلمة files وجملة <bdi dir="ltr">"subsequent retrieval and update"</bdi> بتوع الـ <b>long-term</b> بس.'),
          wq('w-sl', 'Final Summer 2024/2025, 5 marks', 'Differentiate between short-term and long-term data storage function.', ['<b>Short-term:</b> even when processing data on the fly, the computer must temporarily store at least those pieces of data being worked on at any given moment.', '<b>Long-term:</b> files of data are stored on the computer for subsequent retrieval and update.', '<b>Difference:</b> temporary data in use now, against files for later.'])),

        pg(t('I/O and data communications', 'الـ I/O والـ data communications'),
          h1('Next to you, or far away?', 'جنبك ولا بعيد؟'),
          small('The <b>operating environment</b> consists of devices that serve as <b>sources or destinations of data</b>. <b>Data movement</b> has two forms:', 'الـ <b>operating environment</b> أجهزة بتبقى <b>مصدر للداتا أو وجهة ليها</b>. والـ <b>data movement</b> شكلين:'),
          def('<b>I/O:</b> data are received from or delivered to a device that is <b>directly connected</b> to the computer. The device is called a <b>peripheral</b>.', 'الـ <b>I/O</b>: الداتا جاية من أو رايحة لجهاز <b>متوصل بالكمبيوتر مباشرة</b>، واسمه <b>peripheral</b>.'),
          def('<b>Data communications:</b> data are moved over <b>longer distances</b>, to or from a <b>remote device</b>.', 'الـ <b>data communications</b>: الداتا بتتنقل <b>لمسافات أبعد</b>، من أو إلى <b>جهاز remote</b>.'),
          tb('74px 1fr 1fr', [['', 'I/O', 'Data comm.'], [['Distance', 'المسافة'], ['short, direct', 'قريبة ومباشرة'], ['longer', 'أبعد']], [['Example ‡', 'مثال ‡'], ['keyboard, printer', 'كيبورد أو طابعة'], ['another computer over a network', 'كمبيوتر تاني على network']]])),

        pg(null, fig('ac-1-io-comm', 'Who is on the other side?', 'مين على الناحية التانية؟')),
        pg(null, wq('w-io', 'Final 2024/2025 (first term)', 'Differentiate between input-output (I/O) and data communications.', ['<b>I/O:</b> data are received from or delivered to a device that is <b>directly connected</b> to the computer. The device is a <b>peripheral</b>.', '<b>Data communications:</b> data are moved over <b>longer distances</b>, to or from a <b>remote device</b>.', '<b>Common point:</b> both belong to the data movement function.'], 'كلمة directly connected وكلمة longer distances هم مفتاح الإجابة.')),
        pg(null, pq('p-far', /sent from a computer to a device far away/),
          grow(), hand('Directly connected? Then it is I/O, and the device is a peripheral.', 'متوصل مباشرة؟ يبقى I/O، والجهاز اسمه peripheral.')),

        pg(t('Four types of operations', 'أربع أنواع من العمليات'),
          h1('Same circles, new arrow', 'نفس الدواير وسهم جديد'),
          small('Movement on top, Control in the centre, Storage and Processing below. Only the arrow changes.', 'الـ Movement فوق، والـ Control في النص، والـ Storage والـ Processing تحت. السهم بس اللي بيتغير.'),
          ol(['<b>(a) Data movement:</b> simply <b>transferring data from one peripheral to another</b>. No storage, no processing.', '<b>(b) Storage:</b> data <b>transferred from the external environment to computer storage (read) and vice versa (write)</b>.', '<b>(c) Processing from/to storage:</b> on data <b>in storage</b>; the result goes back to storage.', '<b>(d) Processing from storage to I/O:</b> on data <b>en route between storage and the external environment</b>.'], ['رسمة (a) اسمها <b>data movement</b>: <b>بننقل الداتا من peripheral لـ peripheral تاني</b>، من غير تخزين ولا معالجة.', 'رسمة (b) اسمها <b>storage</b>: <b>من بره للـ storage اسمها read، والعكس write</b>.', 'رسمة (c) اسمها <b>processing from/to storage</b>: معالجة لداتا <b>في الـ storage</b>، والنتيجة ترجع له.', 'رسمة (d) اسمها <b>processing from storage to I/O</b>: معالجة لداتا <b>في السكة بين الـ storage والعالم الخارجي</b>.']),
          grow(), hand('Only (c) and (d) involve data processing.', 'الـ data processing موجودة في (c) و (d) بس.')),

        pg(null, fig('ac-1-four-ops', 'Follow the arrow', 'امشي ورا السهم')),

        pg(null,
          h2('The four paths', 'الأربع طرق'),
          tb('38px 1fr 1.35fr', [['', 'Operation', 'Path'], ['(a)', 'Data movement', 'Movement → Control → Movement'], ['(b)', 'Storage', 'Movement ↔ Control ↔ Storage'], ['(c)', 'Processing from/to storage', 'Storage → Control → Processing → Storage'], ['(d)', 'Processing from storage to I/O', 'Storage ↔ Processing ↔ Movement, through Control']], { ltr: true }),
          watch('The slide of figure (b) calls <b>into</b> the storage "read" and <b>out</b> of it "write". Answer with the slide\'s words.', 'سلايد الرسمة (b) مسمي <b>الدخول</b> للـ storage باسم read، و<b>الخروج</b> منه write. جاوب بكلام السلايد.'),
          grow(), hand('Which one never touches storage? Only (a).', 'مين فيهم مبيلمسش الـ storage خالص؟ (a) بس.')),

        pg(null,
          h2('Which figure is it?', 'دي أنهي رسمة؟'),
          html`<${Game} id="g-op" choices=${['(a) Data movement', '(b) Storage', '(c) Processing from/to storage', '(d) Processing from storage to I/O']} ask=${['The scenes are ours. Pick the figure.', 'المواقف من عندنا. اختار الرسمة.']} scenes=${[
            { a: 2, en: 'Sort a file on the disk and save it back on the disk.', ar: 'رتّب ملف على الـ disk واحفظه تاني على الـ disk.', w: 'the result goes back to storage.', wa: 'النتيجة رجعت للـ storage.' },
            { a: 0, en: 'Copy pages from a scanner straight to a printer.', ar: 'صوّر ورق من scanner للطابعة على طول.', w: 'from one peripheral to another, nothing else.', wa: 'من peripheral لـ peripheral، ومفيش غير كده.' },
            { a: 3, en: 'Read numbers from the disk, add them, show the total on a screen.', ar: 'اقرا أرقام من الـ disk واجمعها واعرض المجموع على الشاشة.', w: 'processing happens on the way from storage to the outside.', wa: 'المعالجة حصلت في السكة من الـ storage لبره.' },
            { a: 1, en: 'Bring a file from outside and just keep it on the disk.', ar: 'هات ملف من بره وسيبه على الـ disk بس.', w: 'from the external environment to storage, with no processing.', wa: 'من العالم الخارجي للـ storage ومن غير معالجة.' }]} />`),

        pg(null, pq('p-copy', /only copies data from one peripheral/)),

        pg(t('Inside the computer', 'جوه الكمبيوتر'),
          h1('Start from far away', 'نبص من بعيد الأول'),
          small('<b>Top level, the simplest possible view of a computer</b> has four things:', '<b>أبسط شكل ممكن للكمبيوتر</b> فيه أربع حاجات:'),
          two([t('Inside the circle', 'جوه الدايرة'), '<b>Storage</b> and <b>processing</b>.', 'الـ <b>storage</b> والـ <b>processing</b>.'], [t('Lines around it', 'خطوط حواليها'), '<b>Peripherals</b> and <b>communication lines</b>.', 'الـ <b>peripherals</b> والـ <b>communication lines</b>.']),
          pre(['Peripherals     Communication', '   \\ | | /        \\ | | /', '  ┌─────────────────────────┐', '  │        COMPUTER         │', '  │   Storage, Processing   │', '  └─────────────────────────┘']),
          grow(),
          brain('I/O or data communications: which one uses the communication lines?', 'الـ I/O ولا الـ data communications: مين فيهم بيستخدم الـ communication lines؟'),
          html`<${K.Reveal} id="r-cl">${small('Data communications, with remote devices. Peripherals are the I/O side ‡.', 'الـ data communications مع الأجهزة البعيدة. أما الـ peripherals فناحية الـ I/O ‡.')}</${K.Reveal}>`),

        pg(null,
          h2('Open the computer: four parts', 'افتح الكمبيوتر: أربع أجزاء'),
          tb('128px 1fr', [['Central Processing Unit (CPU)', ['<b>controls the operation of the computer and performs its data processing functions</b>; often simply called the processor', '<b>بيتحكم في شغل الكمبيوتر وبينفذ وظايف معالجة الداتا</b>، واسمه كمان processor']], ['Main memory', ['<b>stores data</b>', '<b>بتخزن الداتا</b>']], ['I/O', ['<b>moves data between the computer and its external environment</b>', '<b>بينقل الداتا بين الكمبيوتر والبيئة الخارجية</b>']], ['System interconnection', ['some mechanism that provides for <b>communication among CPU, main memory and I/O</b>', 'وسيلة <b>للتواصل بين الـ CPU والـ main memory والـ I/O</b>']]], { nohead: true }),
          small('In the figure the interconnection circle touches the other three. A common example is the <b>system bus</b>, the name used in the next figures.', 'في الرسمة دايرة الـ interconnection لامسة التلاتة التانيين. ومثالها المشهور الـ <b>system bus</b>، وده الاسم في الرسومات اللي بعدها.')),

        pg(null, wq('w-c4', 'Lecture review question 4', 'List and briefly define the main structural components of a computer.', ['<b>CPU:</b> controls the operation of the computer and performs its data processing functions.', '<b>Main memory:</b> stores data.', '<b>I/O:</b> moves data between the computer and its external environment.', '<b>System interconnection:</b> some mechanism that provides for communication among CPU, main memory and I/O (a system bus).'], 'كلمة List and briefly define يعني الاسم وجنبه سطر واحد.')),

        pg(t('Inside the CPU', 'جوه الـ CPU'),
          h1('Open the CPU: four again', 'افتح الـ CPU: أربعة تاني'),
          tb('128px 1fr', [['Control unit', ['<b>controls the operation of the CPU and hence the computer</b>', '<b>بتتحكم في شغل الـ CPU وبالتالي الكمبيوتر كله</b>']], ['Arithmetic and logic unit (ALU)', ['<b>performs the computer\'s data processing functions</b>', '<b>بتنفذ وظايف معالجة الداتا</b>']], ['Registers', ['<b>provide storage internal to the CPU</b>', '<b>تخزين داخلي جوه الـ CPU</b>']], ['CPU interconnection', ['some mechanism that provides for <b>communication among the control unit, ALU and registers</b>', 'وسيلة <b>للتواصل بين الـ control unit والـ ALU والـ registers</b>']]], { nohead: true }),
          small('In the figure the CPU interconnection is called the <b>internal bus</b>.', 'في الرسمة الـ CPU interconnection اسمه <b>internal bus</b>.'),
          grow(), watch('Slide 13 prints "Arithmetic and <b>Login</b> Unit". The right name is <b>Logic</b> ‡.', 'سلايد 13 كاتب <bdi dir="ltr">Login Unit</bdi>، والصح <bdi dir="ltr">Logic Unit</bdi> ‡.')),

        pg(null, wq('w-p4', 'Lecture review question 5', 'List and briefly define the main structural components of a processor.', ['<b>Control unit:</b> controls the operation of the CPU and hence the computer.', '<b>ALU:</b> performs the computer\'s data processing functions.', '<b>Registers:</b> provide storage internal to the CPU.', '<b>CPU interconnection:</b> some mechanism that provides for communication among the control unit, ALU and registers.'], 'خد بالك: السؤال عن الـ processor، يعني متكتبش main memory.')),
        pg(null, pq('p-io', /Which component moves data between the computer/), pq('p-alu', /Which part of the CPU performs/)),

        pg(t('Inside the control unit', 'جوه الـ control unit'),
          html`<${Interview} title=${t('The Control Unit', 'الـ Control Unit')} sub=${t('The boss inside the CPU (our interview)', 'المدير اللي جوه الـ CPU (المقابلة من عندنا)')} lines=${A ? [['إحنا', 'إنت شغلتك إيه؟'], ['هي', '<b>بتحكم في الـ CPU، وبالتالي في الكمبيوتر كله</b>.'], ['إحنا', 'يعني إنت اللي بتجمع وتطرح؟'], ['هي', 'لأ، دي شغلة الـ <b>ALU</b>.'], ['إحنا', 'ولو فتحناك هنلاقي إيه؟'], ['هي', 'تلات حاجات: الـ <b>sequencing logic</b>، والـ <b>registers والـ decoders</b> بتوعي، والـ <b>control memory</b>.']] : [['We', 'What is your job?'], ['It', 'I <b>control the operation of the CPU and hence the computer</b>.'], ['We', 'So you add and subtract?'], ['It', 'No, that is the <b>ALU</b>.'], ['We', 'And if we open you?'], ['It', 'Three things: <b>sequencing logic</b>, <b>control unit registers and decoders</b>, and <b>control memory</b>.']]} />`,
          grow(),
          watch('<b>Main memory</b> is a component of the <b>computer</b>. <b>Registers</b> are a component of the <b>CPU</b>. <b>Control memory</b> is inside the <b>control unit</b>.', 'الـ <b>main memory</b> جزء من <b>الكمبيوتر</b>. والـ <b>registers</b> جزء من <b>الـ CPU</b>. والـ <b>control memory</b> جوه <b>الـ control unit</b>.')),

        pg(null, fig('ac-1-zoom', 'Three zooms', 'تلات مرات zoom')),
        pg(null, mq('q-reg', /Components that provide internal storage/), pq('p-cu', /Which one is found inside the control unit/)),

        pg(null, pencil(t('Where does it live?', 'ساكن فين؟'), 'C = computer level, P = inside the CPU, U = inside the control unit.', 'اختار C لمستوى الكمبيوتر، و P لجوه الـ CPU، و U لجوه الـ control unit.'),
          html`<${Sort} id="s-lv" bins=${[['C', 'Computer'], ['P', 'CPU'], ['U', 'Control unit']]} items=${[['Main memory', 0], ['ALU', 1], ['Sequencing logic', 2], ['System bus', 0], ['Registers', 1], ['Control memory', 2], ['Internal bus', 1], ['I/O', 0]].map(([s, b]) => [D(s), b])} />`),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Quick answers', 'إجابات سريعة'),
          K.html`${[['y1', 'Four architectural attributes?', 'Instruction set, number of bits used for data representation, I/O mechanisms, addressing techniques.', 'الأربعة: instruction set، وعدد الـ bits للداتا، و I/O mechanisms، و addressing techniques.'], ['y2', 'Three organizational attributes?', 'Control signals, interfaces between the computer and peripherals, memory technology.', 'التلاتة: control signals، والـ interfaces مع الـ peripherals، و memory technology.'], ['y3', 'Structure or function: "moves data"?', '<b>Function</b>: it is what a part does.', 'دي <b>function</b>، لأنها شغل الجزء نفسه.'], ['y4', 'The system bus is an example of what?', 'System interconnection.', 'مثال على الـ system interconnection.'], ['y5', 'Another name for the CPU?', 'The processor.', 'اسمه كمان الـ processor.']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ <b>architecture</b> هي اللي المبرمج شايفه: بيقدم <b>إيه</b>.', 'الـ <b>organization</b> هي الوحدات وتوصيلها: اتنفذ <b>إزاي</b>.', 'العيلة الواحدة ليها نفس الـ architecture، والـ organization بتختلف.', 'الـ <b>structure</b> توصيل، والـ <b>function</b> شغل.', 'الوظايف: processing و storage و movement و control.', 'الـ short-term لداتا اللحظة دي، والـ long-term للملفات.', 'الـ I/O مع peripheral متوصل مباشرة، والـ data communications مع جهاز بعيد.', 'الكمبيوتر: CPU و main memory و I/O و system interconnection.', 'الـ CPU: control unit و ALU و registers و CPU interconnection.'] : ['<b>Architecture</b>: visible to the programmer. <b>What</b> it offers.', '<b>Organization</b>: units and interconnections. <b>How</b> it is done.', 'A family shares one architecture; organization differs between versions.', '<b>Structure</b> = how parts relate. <b>Function</b> = what each part does.', 'Functions: processing, storage, movement, control.', 'Short-term: data in work now. Long-term: files.', 'I/O: a directly connected peripheral. Data communications: a remote device.', 'Computer: CPU, main memory, I/O, system interconnection.', 'CPU: control unit, ALU, registers, CPU interconnection.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('The lid is open.', 'الغطا اتفتح.')}</${H1}>
            <${P}>${t('Next chapter: how computers got here, and how we measure their speed.', 'الفصل الجاي: الكمبيوتر وصل لهنا إزاي، وبنقيس سرعته إزاي.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
