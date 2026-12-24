// Head First chapter for Software Engineering Lecture 13 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se13')) {
    const s = document.createElement('style'); s.id = 'hf-css-se13';
    s.textContent = `
.hfb .hf-se13-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se13-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se13-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se13-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se13-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se13-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se13-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se13-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se13-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se13-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se13-two p{ line-height:1.55; }
.hfb .hf-se13-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:sqa13; }
.hfb .hf-se13-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:sqa13; }
.hfb .hf-se13-ol li::before{ content:counter(sqa13); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se13-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se13-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se13-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se13-tabs{ display:flex; gap:4px; }
.hfb .hf-se13-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se13-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se13-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se13-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se13-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se13-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se13-pick{ display:grid; gap:3px; }
.hfb .hf-se13-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se13-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se13-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se13-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se13-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se13-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se13-game hf-in">
      <div className="hf-se13-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se13-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se13-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se13-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-se13-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se13-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se13-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se13-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  const n4 = v => String(Math.round(v * 1e4) / 1e4);

  H.chapters.se[13] = {
    title: 'Software Quality Assurance and Reviews', kicker: 'Chapter 13', run: 'quality assurance and reviews',
    ar: { title: 'الـ SQA والمراجعات', kicker: 'الفصل 13', run: 'الجودة والمراجعات' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 13);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Where we stopped', 'وقفنا فين؟'),
          small('Chapter 12 hunted errors with <b>tests</b>. This chapter asks a bigger question: who takes care of quality <b>before</b> there is anything to test?', 'الفصل 12 كان بيصطاد الأخطاء بالـ <b>tests</b>. الفصل ده سؤاله أكبر: مين بياخد باله من الجودة <b>قبل</b> ما يبقى فيه حاجة تتختبر؟'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['SQA and its seven jobs', 'What quality means', 'Eleven quality factors, and the metrics', 'The SQA activities', 'Reviews, inspections and checklists', 'Reliability in numbers'], ['الـ SQA والسبع شغلانات', 'يعني إيه جودة', 'عوامل الجودة الـ 11، والـ metrics', 'أنشطة الـ SQA', 'المراجعات والـ inspections والـ checklists', 'الـ reliability بالأرقام']),
          grow(), hand('‡ = not written like this on the slides. "Ours" = our own example.', 'علامة ‡ يعني مش مكتوبة كده في السلايدز، و"من عندنا" يعني مثال بتاعنا.')),

        pg(t('SQA', 'الـ SQA'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">13</span><span className="t">${A ? html`الفصل 13<br/>الـ SQA` : html`Chapter thirteen<br/>Quality assurance`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Open the Umbrella Before It Rains', 'افتح الشمسية قبل المطر')}</${H1}></div>`,
          say('mgr', 'The program is finished. Now please add some quality to it.', 'البرنامج خلص. حطلنا بقى عليه شوية جودة.'),
          say('lens', 'Too late. Quality is <b>designed into</b> a system. It is not imposed after the fact.', 'فات الأوان. الجودة <b>بتتصمم جوه</b> السيستم، مش بتتركب بعد ما يخلص.', true),
          grow(), hand('"Explain SQA" was a 5-mark question in three papers.', 'سؤال "اشرح الـ SQA" جه في تلات امتحانات بـ 5 درجات.')),

        pg(null,
          h1('An umbrella activity', 'نشاط مظلة'),
          def('<b>Software Quality Assurance (SQA)</b> is an <b>umbrella activity</b> that is applied <b>throughout the software engineering process</b>.', 'الـ <b>SQA</b> نشاط <b>مظلة</b> (umbrella activity) شغال <b>طول الـ software engineering process</b>.'),
          small('It is not one phase at the end. It encompasses <b>seven jobs</b>:', 'يعني مش مرحلة في الآخر. وفيه <b>سبع شغلانات</b>:'),
          ol(['Analysis, design, coding and testing <b>methods and tools</b>', '<b>Formal technical reviews</b> that are applied during each software engineering step', '<b>Multi-tier testing</b> strategy', 'Control of software <b>documentation</b> and the <b>changes</b> made to it', 'Procedure to assure <b>compliance with</b> software development <b>standards</b>', '<b>Measurement</b>', '<b>Record keeping</b>'])),

        pg(null, fig('se-13-umbrella', 'Seven jobs, one after the other', 'السبع شغلانات واحدة واحدة')),

        pg(null, pencil(t('One of the seven, or not?', 'من السبعة ولا لأ؟'), 'Y = a job of SQA, N = not in the list.', 'اختار Y لو من شغلانات الـ SQA و N لو مش في القايمة.'),
          html`<${Sort} id="s-7" bins=${[['Y', t('In the list', 'في القايمة')], ['N', t('Not in the list', 'مش في القايمة')]]} items=${[['Measurement', 0], ['Cost estimation', 1], ['Record keeping', 0], ['Formal technical reviews', 0], ['Multi-tier testing strategy', 0], ['Drawing the Gantt chart', 1]].map(([s, b]) => [D(s), b])} />`,
          grow(), hand('Memory: methods, reviews, testing, change, standards, measurement, records. ‡', 'للحفظ ‡: الطرق، المراجعات، الاختبار، التغيير، الـ standards، القياس، السجلات.')),

        pg(null, wq('w-sqa', 'Final 2024/2025 · Final 2023/2024 (two papers)', 'Describe / Explain Software Quality Assurance (SQA). <i>(5 marks)</i>', ['<b>Definition:</b> SQA is an umbrella activity that is applied throughout the software engineering process.', '<b>Seven jobs:</b> (1) analysis, design, coding and testing methods and tools; (2) formal technical reviews during each step; (3) multi-tier testing strategy; (4) control of documentation and its changes; (5) procedure to assure compliance with standards; (6) measurement; (7) record keeping.', '<b>Quality</b> = conformance to stated functional and performance requirements, documented development standards, and implicit characteristics.', 'The SQA group is the customer\'s in-house representative.'], 'التعريف الأول، وبعده السبعة بالترتيب، وسطر عن معنى الجودة.')),

        pg(null,
          h2('One sentence from a paper', 'جملة من امتحان'),
          small('<b>Document standardization ‡</b> is in no slide we have. Our answer is <b>true ‡</b>: once the documents are defined as objects in the project database, they are all produced in one standard way.', 'الـ <b>document standardization</b> ‡ مش في أي سلايد معانا. إجابتنا <b>صح</b> ‡: لما المستندات تتعرف كـ objects في الـ database، كلها بتطلع بشكل موحد.'),
          mq('q-doc', /^Document standardization is the definition/)),

        pg(t('What is quality?', 'يعني إيه جودة؟'),
          h1('So what is quality?', 'طب يعني إيه جودة؟'),
          small('Even the most jaded developers agree that high quality is an important goal. Many definitions exist. The slides use this one:', 'حتى أكتر المبرمجين زهقًا متفقين إن الجودة هدف مهم. التعريفات كتير، والسلايدز بتستخدم ده:'),
          def('<b>Conformance</b> to explicitly stated <b>functional and performance requirements</b>, explicitly documented <b>development standards</b>, and <b>implicit characteristics</b> that are expected of all professionally developed software.', 'الجودة هي <b>المطابقة</b> لتلات حاجات: <b>المتطلبات الوظيفية والأداء</b> المكتوبة، والـ <b>development standards</b> المكتوبة، و<b>الصفات الضمنية</b> المتوقعة من أي سوفتوير محترف.'),
          grow(), hand('Stated, documented, expected: three things to conform to.', 'مكتوب، وموثق، ومتوقع: تلات حاجات نطابقها.')),

        pg(null,
          h2('Three points inside the definition', 'تلات نقط جوه التعريف'),
          tb('104px 1fr', [['Requirements', ['the <b>foundation from which quality is measured</b>', '<b>الأساس اللي بنقيس منه الجودة</b>']], ['Standards', ['define a set of <b>development criteria</b> that guide the manner in which software is engineered', 'بتحدد <b>القواعد</b> اللي بنشتغل بيها']], ['Implicit requirements', ['a set of requirements that often goes <b>unmentioned</b>: "easy to maintain" ‡', 'متطلبات غالبًا <b>محدش بيذكرها</b>، زي سهولة الصيانة ‡']]], { nohead: true }),
          h2('Two more definitions', 'تعريفين كمان'),
          def('<b>British Standards Institution:</b> the <b>totality of features and characteristics</b> of a product or service which bear on its ability to <b>satisfy a given need</b>.', 'الـ <b>British Standards Institution</b>: <b>كل الصفات والخصائص</b> اللي بتخلي المنتج أو الخدمة <b>يحقق احتياج معين</b>.'),
          def('Quality software <b>does what it is supposed to do</b>. <i>(Both from the longer Lect 3 file.)</i>', 'السوفتوير الجيد <b>بيعمل المطلوب منه</b>. (التعريفين من ملف Lect 3 الطويل.)'),
          small('The <b>lack</b> of quality is easier to define: <b>customer dissatisfaction</b>. The usual measure is <b>defect reports</b>.', 'أما <b>غياب</b> الجودة فأسهل: <b>عميل مش راضي</b>. والمقياس المعتاد هو الـ <b>defect reports</b>.')),

        pg(t('Quality factors', 'عوامل الجودة'),
          h1('Eleven quality factors', 'عوامل الجودة الـ 11'),
          small('Factors that affect quality are in <b>two broad groups</b>: those that can be measured <b>directly</b>, and those that can be measured only <b>indirectly</b>.', 'العوامل <b>نوعين كبار</b>: عوامل بتتقاس <b>مباشرة</b>، وعوامل بتتقاس <b>بشكل غير مباشر</b> بس.'),
          small('Then the slides list eleven factors under three headings:', 'وبعدين السلايدز بترص 11 عامل تحت تلات عناوين:'),
          tb('1.2fr 1fr 34px', [['Heading', ['You are...', 'إنت...'], '#'], ['Operational characteristics', ['using it', 'بتستخدمه'], '5'], ['Product revision', ['changing it', 'بتعدله'], '3'], ['Product transition', ['moving it to a new environment', 'بتنقله لبيئة جديدة'], '3']]),
          grow(), hand('Use it, change it, move it: 5 + 3 + 3.', 'تستخدمه، تعدله، تنقله.')),

        pg(null,
          h2('Using it: operational characteristics', 'وإنت بتستخدمه: الـ operational'),
          tb('92px 1fr', [['Correctness', ['the extent to which a program <b>satisfies its specification</b> and fulfills the customer\'s <b>mission activity</b>', 'قد إيه <b>مطابق للـ specification</b> وبيحقق <b>مهمة العميل</b>']], ['Reliability', ['the extent to which it can be expected to perform its <b>intended function with required precision</b>', 'قد إيه نتوقع يعمل شغله <b>بالدقة المطلوبة</b>']], ['Efficiency', ['the amount of <b>computing resources and code</b> required to perform its function', 'محتاج <b>موارد وكود</b> قد إيه']], ['Integrity', ['the extent to which access to software or data by <b>unauthorized</b> persons can be controlled', 'قد إيه بنتحكم في وصول <b>غير المصرح لهم</b>']], ['Usability', ['the <b>effort</b> required to learn, operate, prepare input, and interpret output', '<b>مجهود</b> التعلم والتشغيل وتجهيز الـ input وفهم الـ output']]], { nohead: true })),

        pg(null,
          small('<b>Correctness</b> compares the program with its <b>specification</b>. <b>Reliability</b> asks whether it <b>keeps</b> performing with the required precision.', 'الـ <b>correctness</b> بتقارن البرنامج بالـ <b>specification</b>. والـ <b>reliability</b> بتسأل هل <b>بيفضل</b> يعمل شغله بالدقة المطلوبة.'),
          watch('One prefix decides the mark: <b>un</b>authorized.', 'حرفين بيضيعوا الدرجة: <b>un</b> في كلمة unauthorized.'),
          mq('q-int', /^Integrity is the extent to which access/)),

        pg(null,
          h2('Changing it: product revision', 'وإنت بتعدله: الـ revision'),
          tb('112px 1fr', [['Maintainability', ['the effort required to <b>locate and fix an error</b>', 'مجهود إنك <b>تلاقي غلطة وتصلحها</b>']], ['Flexibility', ['the effort required to <b>modify an operational program</b>', 'مجهود إنك <b>تعدل برنامج شغال</b>']], ['Testability', ['the effort required to <b>test</b> a program to ensure that it performs its intended function', 'مجهود إنك <b>تختبره</b> وتتأكد إنه بيعمل المطلوب']]], { nohead: true }),
          grow(),
          brain('The program works. The manager wants a new kind of discount. Maintainability or flexibility?', 'البرنامج شغال، والمدير عايز نوع خصم جديد. دي maintainability ولا flexibility؟'),
          html`<${Reveal} id="r-fl">${small('<b>Flexibility:</b> nothing is wrong, we <b>modify</b> a working program. Maintainability is about an <b>error</b>.', 'دي <b>flexibility</b>: مفيش غلطة، إحنا <b>بنعدل</b> برنامج شغال. أما الـ maintainability فعن <b>غلطة</b>.')}</${Reveal}>`),

        pg(null,
          h2('Moving it: product transition', 'وإنت بتنقله: الـ transition'),
          tb('112px 1fr', [['Portability', ['the effort required to <b>transfer</b> the program from one hardware and/or software system <b>environment</b> to another', 'مجهود إنك <b>تنقله</b> من <b>بيئة</b> hardware أو software لبيئة تانية']], ['Reusability', ['the extent to which it can be <b>reused in other applications</b>, related to the packaging and scope of the functions that it performs', 'قد إيه <b>نستخدمه في برامج تانية</b>، وده مرتبط بالـ packaging ومجال الـ functions']], ['Interoperability', ['the effort required to <b>couple one system to another</b>', 'مجهود إنك <b>توصل سيستم بسيستم</b>']]], { nohead: true }),
          small('<b>Examples ‡:</b> written on Windows, compiled on Linux: portability. A date-picker class in three projects: reusability. The exam system sends marks to student affairs: interoperability.', 'أمثلة ‡: برنامج Windows شغلناه على Linux يبقى portability. و class للتاريخ في تلات مشاريع يبقى reusability. وسيستم الامتحانات بيبعت الدرجات لشؤون الطلبة يبقى interoperability.'),
          grow(), small('‡ The slide prints "reassured" and "packing": <b>reused</b> and <b>packaging</b> are meant.', '‡ السلايد كاتبة reassured و packing، والمقصود <b>reused</b> و<b>packaging</b>.')),

        pg(null, fig('se-13-factors', 'One story for each factor', 'حكاية لكل عامل')),

        pg(null, pencil(t('Name the factor', 'سمّي العامل'), 'Five short scenes (ours).', 'خمس مواقف قصيرة من عندنا.'),
          html`<${Game} id="g-fac" ask=${['Pick one.', 'اختار واحد.']} choices=${['Reliability', 'Integrity', 'Usability', 'Portability', 'Interoperability']} scenes=${[
            { a: 3, en: 'The program must move from Windows servers to Linux servers.', ar: 'البرنامج لازم يتنقل من سيرفرات Windows لسيرفرات Linux.', w: 'transfer to another environment.', wa: 'نقل لبيئة تانية.' },
            { a: 1, en: 'A visitor tries to open the salaries file and is stopped.', ar: 'زائر حاول يفتح ملف المرتبات واتمنع.', w: 'an unauthorized person was controlled.', wa: 'شخص غير مصرح له واتمنع.' },
            { a: 4, en: 'The hospital system must talk to the insurance system.', ar: 'سيستم المستشفى لازم يكلم سيستم التأمين.', w: 'one system is coupled to another.', wa: 'سيستم بيتوصل بسيستم.' },
            { a: 2, en: 'New clerks need two weeks to learn the screens.', ar: 'الموظف الجديد محتاج أسبوعين يتعلم الشاشات.', w: 'the effort to learn and operate.', wa: 'مجهود التعلم والتشغيل.' },
            { a: 0, en: 'It must keep giving results with the required precision.', ar: 'لازم يفضل يطلع نتايج بالدقة المطلوبة.', w: 'intended function with required precision.', wa: 'بيعمل شغله بالدقة المطلوبة.' }]} />`),

        pg(t('Measuring a factor', 'قياس العامل'),
          h1('How do you measure "nice"?', 'إزاي تقيس "حلو"؟'),
          small('It is difficult, and in some cases <b>impossible</b> ‡, to develop <b>direct measures</b> of these factors. So we define a set of <b>metrics</b> and build an expression:', 'صعب، وساعات <b>مستحيل</b> ‡، نقيس العوامل دي <b>مباشرة</b>. فبنحدد مجموعة <b>metrics</b> ونعمل منها معادلة:'),
          pre(['F = c1 × m1 + c2 × m2', '      + ... + cn × mn']),
          tb('74px 1fr', [['F', ['a software quality <b>factor</b>', '<b>عامل</b> الجودة']], ['c1 .. cn', ['<b>regression coefficients</b> (the weights)', 'الـ <b>regression coefficients</b>، يعني الأوزان']], ['m1 .. mn', ['the <b>metrics</b> that affect ‡ the factor', 'الـ <b>metrics</b> اللي بتأثر ‡ على العامل']]], { nohead: true }),
          small('Many metrics of <b>McCall</b> can only be measured <b>subjectively</b>. They may be a <b>checklist</b> used to <b>"grade"</b> attributes of the software. Each weight depends on <b>local products and concerns</b>.', 'كتير من مقاييس <b>McCall</b> بتتقاس <b>بالتقدير الشخصي</b> (subjectively)، وممكن تبقى <b>checklist</b> بندي بيها <b>درجة</b> لكل صفة. والوزن <b>حسب المنتج واهتمامات الشركة</b>.'),
          grow(), small('‡ Printed "in the same time impossible" and "effect" on the slide.', '‡ مكتوبة في السلايد <bdi dir="ltr">"in the same time impossible"</bdi> و <bdi dir="ltr">"effect"</bdi>.')),

        pg(null, fig('se-13-metric', 'Grade it yourself', 'ادي الدرجات بنفسك')),

        pg(t('The 21 metrics', 'الـ 21 metric'),
          h2('21 metrics: one to seven', 'الـ 21 metric: أول سبعة'),
          tb('122px 1fr', [['Auditability ‡', ['the ease with which <b>conformance to standards</b> can be checked', 'سهولة إننا نراجع <b>الالتزام بالـ standards</b>']], ['Accuracy', ['the <b>precision</b> of computation and control', '<b>دقة</b> الحسابات والتحكم']], ['Communication commonality', ['the degree to which <b>standard protocols and bandwidths</b> are used', 'استخدام <b>protocols و bandwidths قياسية</b>']], ['Completeness', ['the degree to which <b>full implementation</b> of the required functions has been achieved', 'كل الـ functions المطلوبة <b>اتنفذت بالكامل</b>']], ['Conciseness', ['the <b>compactness</b> of the program in lines of code', 'البرنامج <b>مختصر</b> في عدد السطور']], ['Consistency', ['<b>uniform design and documentation</b> techniques throughout the project', '<b>تصميم وتوثيق موحد</b> في كل المشروع']], ['Data commonality', ['<b>standard data structures and types</b> throughout the program', '<b>أنواع و data structures قياسية</b> في كل البرنامج']]], { nohead: true }),
          grow(), small('‡ Printed "Audibility" and "standers" on the slide.', '‡ مكتوبة Audibility و standers في السلايد.')),

        pg(null,
          h2('Eight to fourteen', 'من 8 لـ 14'),
          tb('122px 1fr', [['Error tolerance', ['the <b>damage</b> that occurs when the program encounters an error', '<b>الضرر</b> اللي بيحصل لما البرنامج يقابل غلطة']], ['Execution efficiency', ['the <b>run-time performance</b> of a program', 'أداء البرنامج <b>وقت التشغيل</b>']], ['Expandability', ['the degree to which architectural, data, or procedural design can be <b>extended</b>', 'قد إيه التصميم ينفع <b>يتوسع</b>']], ['Generality', ['the <b>breadth of potential application</b> of program components', '<b>الأجزاء تنفع في استخدامات كتير</b>']], ['Hardware independence', ['the degree to which the software is <b>decoupled from the hardware</b> on which it operates', '<b>مش مربوط بالجهاز</b> اللي شغال عليه']], ['Instrumentation', ['the degree to which the program <b>monitors its own operation</b> and identifies errors that do occur', 'البرنامج <b>بيراقب نفسه</b> ويكتشف الأخطاء اللي بتحصل']], ['Modularity', ['the <b>functional independence</b> of program components', '<b>استقلال وظيفي</b> بين الأجزاء']]], { nohead: true }),
          grow(), hand('Two independences: the machine here, the operating system next.', 'نوعين استقلال: هنا عن الجهاز، واللي جاي عن نظام التشغيل.')),

        pg(null,
          h2('Fifteen to twenty-one', 'من 15 لـ 21'),
          tb('122px 1fr', [['Operability', ['the <b>ease of operation</b> of a program', '<b>سهولة تشغيل</b> البرنامج']], ['Security', ['the availability of <b>mechanisms</b> that control or protect programs and data', 'وجود <b>وسايل</b> بتحمي البرامج والبيانات']], ['Self-documentation', ['the degree to which the <b>source code</b> provides meaningful documentation', '<b>الكود نفسه</b> بيشرح نفسه']], ['Simplicity', ['the degree to which a program can be <b>understood without difficulty</b>', 'البرنامج <b>بيتفهم من غير صعوبة</b>']], ['Software system independence', ['independent of <b>nonstandard language features, operating system characteristics</b>, and other environmental constraints', 'مستقل عن <b>مميزات اللغة غير القياسية ونظام التشغيل</b> وقيود البيئة']], ['Traceability', ['the ability to <b>trace</b> a design representation or actual program component <b>back to requirements</b>', 'نقدر <b>نرجّع</b> أي جزء تصميم أو كود <b>للـ requirement</b> بتاعه']], ['Training', ['the degree to which the software <b>assists in enabling new users</b> to apply the system', 'السوفتوير <b>بيساعد المستخدم الجديد</b>']]], { nohead: true })),

        pg(null, pencil(t('Join the look-alikes', 'وصّل الشبه بعض'), 'Tap a metric, then its meaning.', 'دوس على metric وبعدين معناها.'),
          html`<${Match} id="m-met" left=${['Communication commonality', 'Data commonality', 'Consistency', 'Hardware independence', 'Software system independence'].map(D)} right=${[t('uniform design and documentation', 'تصميم وتوثيق موحد'), t('decoupled from the machine', 'مش مربوط بالجهاز'), t('standard protocols', 'الـ protocols القياسية'), t('independent of the operating system', 'مستقل عن نظام التشغيل'), t('standard data types', 'أنواع بيانات قياسية')]} answer=${[2, 4, 0, 1, 3]} />`),

        pg(null, pencil(t('Factor or metric?', 'عامل ولا مقياس؟'), 'F = quality factor (one of the 11), M = metric (one of the 21).', 'اختار F لو عامل من الـ 11 و M لو مقياس من الـ 21.'),
          html`<${Sort} id="s-fm" bins=${[['F', t('Factor', 'عامل')], ['M', t('Metric', 'مقياس')]]} items=${[['Integrity', 0], ['Security', 1], ['Usability', 0], ['Operability', 1], ['Training', 1], ['Flexibility', 0], ['Traceability', 1]].map(([s, b]) => [D(s), b])} />`,
          grow(), hand('The metric helps to measure the factor.', 'المقياس بيساعدنا نقيس العامل.')),

        pg(null,
          small('The slides say the relationship is "shown in fig. 17", but the figure is <b>not in the file</b>. Links of McCall\'s model ‡:', 'السلايد بتقول العلاقة في fig. 17 بس الصورة <b>مش في الملف</b>. دي روابط من موديل McCall ‡:'),
          fig('se-13-links', null, null)),

        pg(t('SQA activities', 'أنشطة الـ SQA'),
          h1('The customer inside the company', 'العميل جوه الشركة'),
          def('The <b>SQA group</b> serves as the <b>customer\'s in-house representative</b>: it looks at the software from the <b>customer\'s point of view</b>.', 'فريق الـ <b>SQA</b> هو <b>ممثل العميل جوه الشركة</b>: بيبص على السوفتوير بعين <b>العميل</b>.'),
          small('It asks three questions:', 'وبيسأل تلات أسئلة:'),
          ol(['Does the software adequately meet the <b>quality factors</b>?', 'Has development been conducted according to <b>pre-established standards</b>?', 'Have <b>technical disciplines</b> properly performed their roles as part of the SQA activity?'], ['السوفتوير محقق <b>عوامل الجودة</b> كفاية؟', 'الشغل ماشي على <b>الـ standards المتفق عليها</b>؟', 'كل <b>تخصص فني</b> عمل دوره صح في الـ SQA؟']),
          say('cust', 'So somebody in there is on my side.', 'يعني فيه حد جوه واقف في صفي.')),

        pg(null,
          h2('Methods first, then a review', 'الطرق الأول، وبعدها المراجعة'),
          small('<b>Quality is designed into a system.</b> So SQA begins with <b>technical methods and tools</b> that help the analyst to achieve a high-quality specification and the designer a high-quality design.', '<b>الجودة بتتصمم جوه السيستم.</b> عشان كده الـ SQA بيبدأ بـ <b>طرق وأدوات</b> بتساعد المحلل يطلع specification كويسة والمصمم يطلع design كويس.'),
          small('Then each one must be <b>assessed for quality</b>. The <b>central activity</b> of this assessment is the formal technical review.', 'وبعدين كل واحد منهم لازم <b>تتقيم جودته</b>. و<b>النشاط الأساسي</b> في التقييم هو الـ formal technical review.'),
          def('<b>Formal technical review (FTR):</b> a <b>stylized meeting</b> conducted by <b>technical staff</b> with the <b>sole purpose of uncovering quality problems</b>.', 'الـ <b>FTR</b>: <b>اجتماع ليه شكل محدد</b> بيعمله <b>الفنيين</b>، و<b>هدفه الوحيد كشف مشاكل الجودة</b>.'),
          grow(), hand('In many situations as effective as testing in uncovering defects.', 'وفي حالات كتير طلع فعال زي الاختبار في كشف العيوب.')),

        pg(null,
          h2('Testing is not a safety net', 'الاختبار مش شبكة أمان'),
          def('<b>Software testing</b> combines a <b>multi-step strategy</b> with a series of <b>test case design methods</b> that help ensure effective error detection.', 'الـ <b>testing</b>: <b>استراتيجية من كذا خطوة</b> ومعاها <b>طرق تصميم الـ test cases</b> عشان نكشف الأخطاء بكفاءة.'),
          small('Many developers use it as a <b>safety net</b>: they assume that thorough testing will uncover most errors, so the other SQA activities are less needed.', 'مبرمجين كتير بيعتبروه <b>safety net</b>: طالما هنختبر كويس هنلاقي معظم الأخطاء، يبقى باقي الـ SQA مش مهم أوي.'),
          watch('Testing, <b>even when performed well</b>, is <b>not as effective as we might like for all classes of errors</b>.', 'الاختبار <b>حتى لو اتعمل كويس</b> <b>مش بيكشف كل أنواع الأخطاء</b> زي ما نتمنى.')),

        pg(t('Standards and change', 'الـ standards والتغيير'),
          h1('Rules, and who checks them', 'القواعد، ومين بيراجعها'),
          small('How far formal standards and procedures are applied <b>varies from company to company</b>. They may be:', 'تطبيق الـ standards <b>بيختلف من شركة لشركة</b>. وممكن تبقى:'),
          two([t('Dictated', 'مفروضة'), 'by <b>customers</b> or <b>regulatory mandate</b>', 'من <b>العميل</b> أو من <b>القانون</b>'], [t('Self-imposed', 'ذاتية'), 'the company sets them for itself', 'الشركة بتفرضها على نفسها']),
          small('If <b>formal (written) standards</b> exist, an SQA activity must be established to ensure that they are being <b>followed</b>. Two ways to assess <b>compliance</b>:', 'لو فيه standards <b>مكتوبة</b>، لازم يبقى فيه نشاط SQA يتأكد إنها <b>بتتنفذ</b>. والتأكد من <b>الالتزام</b> بطريقتين:'),
          ul(['by the <b>developers</b>, as part of a <b>formal</b> ‡ technical review', 'where <b>independent verification</b> is required, the SQA group conducts its own <b>audit</b>'], ['<b>المطورين</b> نفسهم، كجزء من الـ <b>formal</b> ‡ technical review', 'لو محتاجين <b>جهة مستقلة</b>، فريق الـ SQA بيعمل <b>audit</b> بنفسه']),
          grow(), small('‡ The slide prints "formula technical review".', '‡ السلايد كاتبة formula بدل formal.')),

        pg(null,
          h2('The harmless-looking threat', 'الخطر اللي شكله بريء'),
          small('A <b>major threat to quality</b> comes from a seemingly benign source: <b>changes</b>. Every change may introduce an error or create <b>side effects</b> that propagate errors.', '<b>خطر كبير على الجودة</b> شكله بريء: <b>التغييرات</b>. كل تغيير ممكن يدخل غلطة أو يعمل <b>side effects</b> تنشر الأخطاء.'),
          def('The <b>change control process</b> is part of <b>software configuration management</b>.', 'الـ <b>change control process</b> جزء من الـ <b>software configuration management</b>.'),
          small('It contributes directly to quality by:', 'وبيخدم الجودة مباشرة بتلات حاجات:'),
          ol(['<b>formalizing requests</b> for change', '<b>evaluating the nature</b> of change', '<b>controlling the impact</b> of change'], ['<b>طلب التغيير يبقى رسمي</b>', '<b>نقيم نوع التغيير</b>', '<b>نتحكم في تأثير التغيير</b>']),
          grow(), hand('During development, and later during maintenance too.', 'أثناء التطوير، وبعد كده في الصيانة كمان.')),

        pg(null, fig('se-13-change', '"Just change one number"', '"غيّر رقم واحد بس"')),

        pg(t('Measurement and records', 'القياس والسجلات'),
          h2('Measure it, then write it down', 'قيس، وبعدين سجّل'),
          small('<b>Measurement</b> is integral to any engineering discipline. An important objective of SQA is to <b>track software quality</b> and assess the impact of <b>methodological and procedural changes</b> on improved quality. So <b>software metrics</b> must be collected: technical and management-oriented measures.', 'الـ <b>measurement</b> أساسي في أي هندسة. ومن أهداف الـ SQA المهمة إننا <b>نتابع الجودة</b> ونشوف <b>تغيير طريقة الشغل</b> حسنها ولا لأ. فلازم نجمع <b>software metrics</b> فنية وإدارية.'),
          small('<b>Record keeping</b> provides procedures for the <b>collection and dissemination of SQA information</b>.', 'الـ <b>record keeping</b> بيحدد إزاي <b>نجمع معلومات الـ SQA ونوزعها</b>.'),
          small('Results of <b>reviews, audits, change control, testing</b> and other SQA activities become part of the <b>historical record</b> of the project. Development staff get them on a <b>need-to-know basis</b>.', 'نتايج <b>المراجعات والـ audits والـ change control والاختبار</b> وغيرها بتبقى جزء من <b>تاريخ المشروع</b>. وكل واحد ياخد اللي <b>محتاجه بس</b>.'),
          grow(), hand('Slide example: the results of each FTR for a procedural design go in a "folder" with all technical and SQA information about the module.', 'مثال السلايد: نتيجة كل FTR للتصميم بتتحط في folder فيه كل المعلومات الفنية ومعلومات الـ SQA عن الـ module.')),

        pg(t('Software reviews', 'المراجعات'),
          h1('Reviews are a filter', 'المراجعة فلتر'),
          def('<b>Software reviews</b> are a <b>"filter"</b> for the software engineering process. They are applied at <b>various points</b> during development and serve to <b>uncover defects that can then be removed</b>.', 'الـ <b>software reviews</b> <b>فلتر</b> للـ software engineering process. بتتعمل في <b>أكتر من نقطة</b> أثناء التطوير، و<b>بتكشف العيوب عشان تتشال</b>.'),
          small('They <b>"purify"</b> the activities that we have called <b>analysis, design, and coding</b>.', 'وبتنقي (<b>purify</b>) تلات أنشطة: <b>التحليل والتصميم والكود</b>.'),
          say('bug', 'If I get past the design review, I live in the code for years!', 'لو عديت من مراجعة التصميم هعيش في الكود سنين!'),
          grow(), small('<b>Why a filter saves money ‡:</b> a defect found in the design is corrected on paper. The same defect found after coding needs new code and new tests.', '<b>ليه الفلتر بيوفر ‡:</b> غلطة في التصميم بتتصلح على الورق. ونفس الغلطة بعد الكود محتاجة كود جديد واختبارات جديدة.')),

        pg(null, fig('se-13-filter', 'Three filters on the way', 'تلات فلاتر في السكة')),

        pg(null,
          h2('Three purposes of any review', 'تلات أهداف لأي review'),
          small('A review, <b>any review</b>, is a way of using the <b>diversity of a group of people</b> to:', 'أي review فكرتها استغلال <b>تنوع مجموعة ناس</b> عشان:'),
          ol(['point out <b>needed improvements</b> in the product of a single person or team;', '<b>confirm those parts</b> of a product in which improvement is either <b>not desired or not needed</b>;', 'achieve technical work of <b>more uniform, or at least more predictable, quality</b> than can be achieved without reviews, in order to make technical work <b>more manageable</b>.'], ['نوضح <b>التحسينات المطلوبة</b> في شغل شخص أو فريق.', '<b>نأكد الأجزاء</b> اللي تحسينها <b>مش مطلوب أو مش محتاجينه</b>.', 'نوصل لشغل فني بجودة <b>موحدة أو على الأقل متوقعة</b> أكتر من غير reviews، فيبقى <b>أسهل في إدارته</b>.']),
          grow(), brain('The reviewers say: "do not touch the login part, it is good." Was the meeting wasted?', 'المراجعين قالوا: متلمسوش جزء الـ login، ده كويس. الاجتماع ضاع على الفاضي؟'),
          html`<${Reveal} id="r-rev">${small('No. That is <b>purpose 2</b>: confirming a part that needs no improvement.', 'لأ. ده <b>الهدف التاني</b>: تأكيد جزء مش محتاج تحسين.')}</${Reveal}>`),

        pg(t('Formal inspections', 'الـ formal inspections'),
          h1('The formal inspection', 'الـ formal inspection'),
          def('A <b>formal, scheduled activity</b> where a <b>designer presents</b> material about a design and a selected <b>group of peers evaluates</b> the technical aspects of the design.', '<b>نشاط رسمي وليه ميعاد</b>: <b>المصمم بيعرض</b> التصميم، و<b>مجموعة زملا</b> مختارين <b>بيقيموا</b> الجوانب الفنية.'),
          small('Details can <b>vary widely</b>. These eight aspects usually distinguish it from other reviews:', 'التفاصيل <b>بتختلف كتير</b>. بس التمن صفات دول هما اللي بيميزوها عن أي review تاني:'),
          ol(['Knowledgeable <b>peers</b> are used', 'The <b>producer</b> is an active participant', 'An explicit, <b>completed</b> product is inspected', 'The primary purpose is to <b>find defects</b>', 'It is used <b>routinely</b> in software development', '<b>Specific roles</b> are assigned', 'It uses the <b>specific steps</b> of formal inspections', 'At least <b>three</b> people are involved'])),

        pg(null,
          html`<${Interview} title=${t('The Formal Inspection', 'الـ Formal Inspection')} sub=${t('Our interview', 'المقابلة من عندنا')} lines=${A ? [['إحنا', 'أجيبلك تصميم نصه خلصان؟'], ['هي', 'لأ. لازم منتج محدد و<b>خلصان</b>.'], ['إحنا', 'وصاحب الشغل يستنى برا؟'], ['هي', 'بالعكس، ده <b>مشارك أساسي</b>، والباقي زملا فاهمين.'], ['إحنا', 'كام واحد؟'], ['هي', 'على الأقل <b>تلاتة</b>، وكل واحد ليه دور.'], ['إحنا', 'وفي الآخر بتدوا المبرمج درجة؟'], ['هي', 'لأ ‡. هدفنا <b>نلاقي عيوب</b>، مش نحكم على الشخص.']] : [['We', 'Can I bring you a half-finished design?'], ['She', 'No. I inspect an explicit, <b>completed</b> product.'], ['We', 'Does the author wait outside?'], ['She', 'The opposite: the producer is an <b>active participant</b>, with knowledgeable peers.'], ['We', 'How many people?'], ['She', 'At least <b>three</b>, with specific roles.'], ['We', 'And then you grade the programmer?'], ['She', 'No ‡. We <b>find defects</b>. We do not judge the person.']]} />`),

        pg(t('Checklists', 'الـ checklists'),
          h1('A list born from a bad night', 'قايمة اتولدت من ليلة سودا'),
          def('A <b>checklist</b> is a list of items that should be checked during the review. Sometimes they are <b>questions to be answered</b>.', 'الـ <b>checklist</b>: قايمة حاجات لازم تتراجع أثناء الـ review. وساعات بتتكتب <b>كأسئلة نجاوب عليها</b>.'),
          small('<b>Value:</b> it <b>focuses the attention of the reviewer on potential problems</b>. Every fault that is found should be analyzed to see if it <b>warrants a checklist item</b>.', '<b>فايدتها:</b> <b>بتركز انتباه المراجع على المشاكل المحتملة</b>. وكل غلطة نلاقيها نسأل: <b>تستاهل بند في القايمة</b>؟'),
          pre(['if (x > 5);   // the ; ends the if', 'y = 1;        // always runs']),
          small('<b>The story:</b> a long debugging process was caused by a <b>semicolon directly after the condition of an if</b> in C. Now every C checklist has this item. (The code is ours ‡.)', '<b>الحكاية:</b> debugging طويل كان سببه <b>semicolon بعد شرط الـ if على طول</b> في C. ومن ساعتها البند ده في كل checklist للـ C. (الكود من عندنا ‡.)')),

        pg(null,
          h2('Checklist for C++ code', 'الـ checklist بتاعة الكود'),
          ol(['Are all <b>pointers initialized</b> in the constructor?', 'Are all <b>variables declared</b>?', 'Does every <b>"{"</b> have a matching <b>"}"</b>?', 'Does every equality comparison have a <b>double "="</b>?', 'Are any while or if conditions <b>closed with a ";"</b>?', 'Does every <b>class declaration end with a ";"</b>?']),
          h2('Checklist for software designs', 'الـ checklist بتاعة التصميم'),
          ol(['Are all significant <b>functions shown</b> in the design?', 'Are all significant <b>attributes specified</b> in the design?', 'Are all <b>names</b> related to purpose and type, and are they <b>unambiguous</b>?', 'Are all <b>relationships between classes</b> specified?', 'Do all functions have the <b>data necessary</b> for the function to execute?'])),

        pg(null, fig('se-13-checklist', 'Six questions, one program', 'ست أسئلة وبرنامج واحد')),

        pg(t('Reliability', 'الـ reliability'),
          h1('Reliability becomes a number', 'الـ reliability بقت رقم'),
          def('<b>Reliability R(n)</b> is the probability of <b>not failing in a specified length of time</b>; n is the number of time units.', 'الـ <b>reliability</b> واسمها <bdi dir="ltr"><b>R(n)</b></bdi>: احتمال إن السيستم <b>ما يقعش في مدة معينة</b>. والـ n عدد الوحدات الزمنية.'),
          small('If the unit is days, R(1) is the probability of not failing in 1 day. The probability of <b>failing</b> is F(n):', 'لو الوحدة يوم، يبقى <bdi dir="ltr">R(1)</bdi> احتمال إنه ما يقعش في يوم. واحتمال إنه <b>يقع</b> هو <bdi dir="ltr">F(n)</bdi>:'),
          pre(['F(n) = 1 - R(n)', 'F(1) = errors / test cases', 'R(1) = 1 - F(1)']),
          grow(), hand('R for running, F for failing. (Our memory trick.)', 'حرف R لسه شغال، وحرف F وقع. (للحفظ، من عندنا.)')),

        pg(null, fig('se-13-tests', 'Count the red dots', 'عد النقط الحمرا')),

        pg(null,
          h2('The slide\'s example, step by step', 'مثال السلايد خطوة خطوة'),
          small('<b>10 errors in 200 test cases</b>; assume that the tests are representative of the operational situation.', '<b>10 أخطاء في 200 test case</b>، وبنفترض إن الاختبارات شبه الاستخدام الحقيقي.'),
          pre(['F(1) = 10 / 200 = ' + n4(10 / 200), 'R(1) = 1 - ' + n4(10 / 200) + ' = ' + n4(1 - 10 / 200)]),
          watch('The slide prints 10/200 = <b>0.5</b> ‡. The correct value is <b>0.05</b>, and only 0.05 gives the printed answer 0.95.', 'السلايد كاتبة الناتج <b>0.5</b> ‡. والصح <b>0.05</b>، وهي الوحيدة اللي بتوصل للإجابة المكتوبة 0.95.'),
          grow(), check('r-150', 'Your turn (ours ‡): 6 errors in 150 test cases.', 'F(1) = 6 / 150 = ' + n4(6 / 150) + ', so R(1) = <b>' + n4(1 - 6 / 150) + '</b>.', 'الحل: <span class="ltr">F(1) = 6 / 150 = ' + n4(6 / 150) + '</span><span class="ltr">R(1) = 1 - ' + n4(6 / 150) + ' = ' + n4(1 - 6 / 150) + '</span>')),

        pg(null, mq('q-rel', /^A software system has had 10 errors/)),

        pg(t('Error rate', 'الـ error rate'),
          h1('An error every two days', 'غلطة كل يومين'),
          def('The <b>error rate</b> is the <b>inverse of the time between errors</b> (inter-error time).', 'الـ <b>error rate</b> هو <b>مقلوب الوقت بين الأخطاء</b> (inter-error time).'),
          pre(['every 2 days', 'rate = 1 / 2 = ' + n4(1 / 2) + ' errors per day']),
          small('This is the <b>instantaneous error rate</b>. It can be used as an <b>estimate of the probability of failure F(1)</b>.', 'ده اسمه <b>instantaneous error rate</b>. وبنستخدمه <b>كتقدير لاحتمال الفشل</b> في يوم.'),
          small('<b>And tomorrow?</b> Unless we know some <b>trend</b>, the best estimate of the short-term future is the <b>current behavior</b>. 20 errors today: expect 20 tomorrow.', '<b>طب وبكرة؟</b> لو مش عارفين فيه <b>trend</b>، أحسن توقع للقريب هو <b>اللي بيحصل دلوقتي</b>. لقينا 20 خطأ النهارده، نتوقع 20 بكرة.')),

        pg(null, fig('se-13-days', 'Every day must survive', 'كل يوم لازم يعدي')),

        pg(null,
          h2('1, 2, 3 and 4 days', 'يوم ويومين وتلاتة وأربعة'),
          small('The slide stops at "R(2) = ...". We finish it ‡: the system must survive <b>each</b> day, so (days independent and alike) we <b>multiply</b>: R(n) = R(1)^n.', 'السلايد وقفت عند <bdi dir="ltr">R(2)</bdi>، فكملناها ‡: لازم يعدي <b>كل</b> يوم، فبنضرب (على أساس إن الأيام مستقلة وزي بعض):<span class="ltr">R(n) = R(1)^n</span>'),
          tb('52px 1fr 1fr', [['n', 'R(n) = 0.5^n', 'F(n) = 1 - R(n)']].concat([1, 2, 3, 4].map(n => [String(n), n4(Math.pow(0.5, n)), n4(1 - Math.pow(0.5, n))])), { ltr: true }),
          watch('Do not add: 0.5 + 0.5 = 1 would mean "surely survives two days". A probability of success gets <b>smaller</b> with more days.', 'أوعى تجمع: نص زائد نص يطلع واحد، يعني أكيد هيعدي يومين! احتمال إنه ما يقعش <b>بيقل</b> كل ما الأيام تزيد.'),
          grow(), check('r-4d', 'Your turn (ours ‡): an error every 4 days. R(2)?', 'F(1) = 1 / 4 = 0.25, R(1) = 0.75, R(2) = 0.75 × 0.75 = <b>' + n4(0.75 * 0.75) + '</b>.', 'الحل: <span class="ltr">F(1) = 1 / 4 = 0.25</span><span class="ltr">R(2) = 0.75 × 0.75 = ' + n4(0.75 * 0.75) + '</span>')),

        pg(null, mq('q-3d', /^An error happens every 2 days/)),

        pg(t('Exam corner', 'ركن الامتحان'),
          html`<${Dumb} qa=${A ? [['هو الـ SQA هو الـ testing؟', 'لأ. الاختبار <b>واحدة من السبع شغلانات</b> بس.'], ['مين بيعمل الـ audit؟', 'فريق الـ <b>SQA</b>، لما نحتاج <b>تأكيد مستقل</b>. والمطورين بيراجعوا الالتزام جوه الـ FTR.'], ['الـ reliability عامل ولا رقم؟', 'الاتنين: عامل من الـ operational characteristics، وفي ملف Lect 3 الطويل بتتحسب <b>كاحتمال</b>.'], ['ليه بيقولوا إن العوامل بتتقاس بشكل غير مباشر؟', 'عشان بنقيس الـ <b>metrics</b> الأول وبنحسب منها العامل بالأوزان.']] : [['Is SQA the same as testing?', 'No. Testing is only <b>one of the seven jobs</b>.'], ['Who does the audit?', 'The <b>SQA group</b>, when <b>independent verification</b> is required. Developers check compliance inside an FTR.'], ['Is reliability a factor or a number?', 'Both: a factor of the operational characteristics, and in the longer Lect 3 file a <b>probability</b> that we compute.'], ['Why "measured indirectly"?', 'We grade <b>metrics</b> first, then compute the factor from them with weights.']]} />`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ SQA <b>نشاط مظلة</b> طول العملية، وفيه <b>سبع شغلانات</b>.', 'الجودة مطابقة للمتطلبات، والـ standards، والصفات <b>الضمنية</b>.', 'العوامل 11: خمسة operational وتلاتة revision وتلاتة transition.', 'العامل بيتحسب من الـ metrics:<span class="ltr">F = c1 m1 + ... + cn mn</span>', 'الـ <b>FTR</b> اجتماع هدفه الوحيد كشف مشاكل الجودة.', 'الـ change control: طلب رسمي، تقييم، تحكم في التأثير.', 'الـ reviews <b>فلتر</b> للتحليل والتصميم والكود.', 'الـ formal inspection: منتج خلصان وتلات أشخاص على الأقل.', 'احتمال عدم الفشل:<span class="ltr">R(1) = 1 - errors / tests</span> وللأيام بنضرب.'] : ['SQA is an <b>umbrella activity</b> over the whole process, with <b>seven jobs</b>.', 'Quality = conformance to requirements, standards and <b>implicit</b> characteristics.', '11 factors: 5 operational, 3 revision, 3 transition.', 'A factor is computed from metrics: F = c1 m1 + ... + cn mn.', '<b>FTR</b>: a meeting whose sole purpose is to uncover quality problems.', 'Change control: formalize, evaluate, control the impact.', 'Reviews are a <b>filter</b> for analysis, design and coding.', 'Formal inspection: completed product, at least three people.', 'R(1) = 1 - errors / test cases; for several days, multiply.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('The umbrella is yours. Well done.', 'الشمسية بقت معاك. برافو عليك.')}</${H1}>
            <${P}>${t('Now run a formal review of yourself: find the defects before the exam does.', 'دلوقتي اعمل review لنفسك: لاقي العيوب قبل ما الامتحان يلاقيها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [13], t: Date.now() } }}>${t('Take the Lecture 13 quiz', 'حل كويز المحاضرة 13')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 13, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 13, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
