// Head First chapter for Software Engineering Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se7')) {
    const s = document.createElement('style'); s.id = 'hf-css-se7';
    s.textContent = `
.hfb .hf-se7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se7-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se7-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se7-two p{ line-height:1.55; }
.hfb .hf-se7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:sde7; }
.hfb .hf-se7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:sde7; }
.hfb .hf-se7-ol li::before{ content:counter(sde7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se7-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se7-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se7-tabs{ display:flex; gap:4px; }
.hfb .hf-se7-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se7-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se7-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se7-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se7-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se7-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se7-pick{ display:grid; gap:3px; }
.hfb .hf-se7-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se7-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se7-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se7-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se7-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se7-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se7-game hf-in">
      <div className="hf-se7-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se7-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se7-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se7-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-se7-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se7-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se7-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se7-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.se[7] = {
    title: 'Design Methods, Notations and Validation', kicker: 'Chapter 7', run: 'design methods and notations',
    ar: { title: 'طرق التصميم والـ notations والـ validation', kicker: 'الفصل 7', run: 'طرق التصميم والـ notations' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 7);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('An old chapter that keeps coming back', 'شابتر قديم بس بييجي كل سنة'),
          small('This chapter is built on the <b>older slides</b> (Chapter 5 and the longer design lecture). <b>Five of the six finals</b> were written from Chapter 5, and its sentences come back <b>word for word</b>.', 'الفصل ده من <b>السلايدات الأقدم</b> (شابتر 5 ومحاضرة التصميم الطويلة). <b>خمس امتحانات من الستة</b> اتكتبوا منه، والجمل بتيجي <b>بالنص</b>.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['From requirements to design', 'Notations: DFD, structure chart, DDL', 'Top-down and object-oriented design', 'Design validation', 'Environment and implementation', 'Object models, client-server, OSI'], ['من الـ requirements للتصميم', 'الـ notations: الـ DFD والـ structure chart والـ DDL', 'الـ top-down والـ object-oriented', 'الـ design validation', 'العالم الحقيقي وجوه الجهاز', 'الـ object models والـ client-server والـ OSI']),
          grow(), hand('‡ = not written like this on the slides. "Ours" = our own example.', 'علامة ‡ يعني مش مكتوبة كده في السلايدز، و"من عندنا" يعني مثال بتاعنا.')),

        pg(t('From requirements to design', 'من الـ requirements للتصميم'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>طرق التصميم` : html`Chapter seven<br/>Design methods`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Draw It Before You Code It', 'ارسمها قبل ما تكتبها')}</${H1}></div>`,
          say('mgr', 'We have the requirements. Start coding the payroll today!', 'الـ requirements معانا. ابدأ كود المرتبات النهارده!'),
          say('dev', 'First a drawing. I want to see where the data goes.', 'الأول رسمة. عايز أشوف الداتا بتروح فين.', true),
          p('Payroll will stay with us: we <b>draw its data</b>, turn it into a <b>tree of units</b>, and then <b>check</b> the design.', 'نظام المرتبات هيفضل معانا: هنرسم <b>الداتا بتاعته</b>، ونحوله <b>لشجرة units</b>، وبعدين <b>نراجع</b> التصميم.'),
          grow(), hand('"Draw a payroll system DFD" was worth 5 marks in 2024/2025.', 'سؤال رسم الـ payroll DFD جه في 2024/2025 بـ 5 درجات.')),

        pg(null,
          h1('Five steps down', 'خمس خطوات لتحت'),
          small('From the <b>requirement definition</b>, the design of the programming system could be derived, in a number of stages:', 'من الـ <b>requirement definition</b> بنطلّع تصميم السيستم على كذا مرحلة:'),
          ol(['The <b>subsystems</b> making up the programming system must be established.', 'Each subsystem must be <b>decomposed into separate components</b>; its specification is established by defining the operation of these components.', 'Each program may then be designed in terms of <b>interacting sub components</b>.', 'Each component must then be <b>refined</b>.', 'At some stage of this refinement, the <b>algorithms</b> used in each component must be specified in detail.'], ['نحدد الـ <b>subsystems</b> اللي السيستم متكون منها.', 'كل subsystem <b>يتقسم لـ components</b>، ونحدد كل component بيعمل إيه، وكده يبقى معانا مواصفاته.', 'كل برنامج يتصمم على شكل <b>interacting sub components</b>.', 'كل component يتعمله <b>refine</b>.', 'في مرحلة من الـ refinement نكتب الـ <b>algorithms</b> بالتفصيل.']),
          grow(), hand('Subsystems, components, sub components, refine, algorithms.', 'احفظ: subsystems وبعدها components وبعدها sub components وبعدها refine وفي الآخر algorithms.')),

        pg(null, mq('q-sub', /^Each program may then/),
          small('The slide and the exams print "in <b>forms</b> of"; "in terms of" is meant.', 'السلايد والامتحانات كاتبين <bdi dir="ltr">"in <b>forms</b> of"</bdi>، والمقصود <bdi dir="ltr">"in terms of"</bdi>.')),

        pg(t('Two methodologies', 'طريقتين للتصميم'),
          h1('Only two families', 'عيلتين بس'),
          def('<b>Classification of Software Design Methodologies:</b> (1) <b>Top-Down functional design</b>; (2) <b>Object oriented design</b>.', 'التصنيف بتاع الـ <b>design methodologies</b> اتنين بس: الأولى <b>Top-Down functional design</b>، والتانية <b>Object oriented design</b>.'),
          small('<b>The structure of a compiler, using both:</b>', '<b>شكل الـ compiler بالطريقتين:</b>'),
          two(['Functional', 'A <b>set of functional transformations</b>, with information passed from one function to another.', 'مجموعة <b>functional transformations</b>، وكل function بتسلّم المعلومات للي بعدها.'], ['Object-oriented', 'The parts are <b>objects</b> ‡: token stream, symbol table, syntax tree, error messages, each with its own operations.', 'الأجزاء <b>objects</b> ‡ زي الـ token stream والـ symbol table والـ syntax tree والـ error messages، وكل واحد ليه عملياته.']),
          grow(), hand('The slide has no text for the second view.', 'السلايد مش كاتبة شرح للرؤية التانية.')),

        pg(null, mq('q-cls', /^Classification of Software Design/)),

        pg(null, fig('se-7-views', 'One shared memory, or messages', 'الـ memory المشتركة ولا الرسايل')),

        pg(null,
          h2('Two figures to recognise', 'رسمتين لازم تعرفهم'),
          small('<b>(a) Input-process-output model:</b> a tree. System on top, three parts under it.', 'الرسمة الأولى الـ <b>input-process-output model</b>: شجرة، السيستم فوق وتحته تلات أجزاء.'),
          pre(['          System', '      /      |      \\', '  Input   Process   Output']),
          small('<b>(b) A function-oriented view of design:</b> F1, F2 and F3 exchange data in both directions with a <b>shared memory</b>. F1 calls F4 and F5, F2 calls F4, F3 calls F5.', 'الرسمة التانية الـ <b>function-oriented view</b>: كل من F1 و F2 و F3 بيقرا ويكتب في <b>shared memory</b>. والأولى بتنادي F4 و F5، والتانية F4، والتالتة F5.'),
          brain('One function writes a wrong value in the shared memory. Who suffers?', 'لو function كتبت قيمة غلط في الـ shared memory، مين هيتأذي؟'),
          html`<${Reveal} id="r-shm">${small('Every function that reads it. They share one common state, so a change of the shared data can affect many functions ‡.', 'كل function بتقراها. كلهم شايلين state واحدة، فأي تغيير في الداتا المشتركة ممكن يأثر على functions كتير ‡.')}</${Reveal}>`),

        pg(t('Design notations', 'الـ design notations'),
          h1('Why not just a flowchart?', 'ما نعمل flowchart وخلاص؟'),
          small('Completely <b>informal notations such as flowcharts</b> are closer to the programming language, and are <b>inadequate</b> vehicles for formulating and expressing system design.', 'الـ notations الـ <b>informal زي الـ flowcharts</b> قريبة من لغة البرمجة، و<b>مش كفاية</b> عشان تعبر عن تصميم سيستم.'),
          small('Notations <b>superior to flowcharts</b>:', 'والـ notations <b>الأحسن من الـ flowcharts</b>:'),
          ol(['Data flow diagram', 'HIPO charts', 'Structure diagrams', 'Design description language']),
          small('<b>HIPO</b> = Hierarchy plus Input-Process-Output ‡. The slides only name it.', 'اختصار <b>HIPO</b> معناه <bdi dir="ltr">Hierarchy plus Input-Process-Output</bdi> ‡، والسلايدات ذاكرة اسمه بس.'),
          def('There is <b>no single notation</b> which is ideally suited to the expression of a software design.', '<b>مفيش notation واحدة</b> مناسبة تماما للتعبير عن أي تصميم.')),

        pg(null,
          h2('Which one for which level', 'أنهي واحدة لأنهي مستوى'),
          tb('88px 1fr 92px', [['Notation', ['Describes', 'بتوصف إيه'], ['Form', 'شكلها']], [D('Data flow diagram'), ['<b>High-level:</b> how data input is transformed to be output', 'المستوى الـ <b>high-level</b>: الداتا الداخلة بتتحول لخارجة إزاي'], ['annotated arrows and bubbles', 'أسهم ودواير عليها كلام']], [D('Structure chart'), ['<b>High-level:</b> the programming system as a hierarchy of parts', 'المستوى الـ <b>high-level</b>: السيستم كـ hierarchy من أجزاء'], ['tree of rectangles', 'شجرة مستطيلات']], ['DDL', ['<b>Control</b> and <b>detailed</b> design operations', 'الـ <b>control</b> والـ <b>عمليات التفصيلية</b>'], ['formal text', 'كلام formal']]]),
          grow(), hand('DFD and structure chart: high level. DDL: the details.', 'الـ DFD والـ structure chart للمستوى العالي، والـ DDL للتفاصيل.')),

        pg(t('Data-flow diagram', 'الـ DFD'),
          h1('Follow the data', 'امشي ورا الداتا'),
          def('A DFD document describes <b>how data input is transformed to be output</b>, with <b>each stage</b> in the diagram representing <b>distinct transformation</b>.', 'الـ DFD بيوصف <b>الداتا الداخلة بتتحول لخارجة إزاي</b>، و<b>كل stage</b> في الرسمة <b>تحويل مختلف</b>.'),
          small('Made up of <b>three components</b>:', 'متكون من <b>تلات حاجات</b>:'),
          ol(['<b>Annotated arrows:</b> carry the name of the data', '<b>Annotated bubbles:</b> carry the name of the transformation', 'The <b>operators * and +</b>'], ['الـ <b>annotated arrows</b>: عليها اسم الداتا', 'الـ <b>annotated bubbles</b>: عليها اسم التحويل', 'العلامتين <b><bdi dir="ltr">* , +</bdi></b>']),
          small('<b>+</b> joins data items on one arrow: "Pension deduction + SS number". <b>*</b> is not explained on the slides; usually it means both flows are needed (AND) ‡.', 'علامة الزائد بتجمع كذا داتا على سهم واحد. والنجمة مش مشروحة في السلايدات، والمعتاد إن الاتنين لازم مع بعض (AND) ‡.')),

        pg(null, watch('A DFD should <b>not include control information or sequencing information</b>.', 'ممنوع في الـ DFD أي <b>control information</b> أو <b>sequencing information</b>.'), mq('q-dfd', /^Data-flow diagram document describes/)),
        pg(null, mq('q-each', /DFD\) document describes how/), hand('One small word: each, not one.', 'كلمة صغيرة بتفرق: each مش one.', true)),

        pg(t('Payroll system DFD', 'الـ DFD بتاع المرتبات'), fig('se-7-payroll', 'Draw it in this order', 'ارسمها بالترتيب ده')),

        pg(null,
          h2('Payroll: into Compute salary', 'المرتبات: لحد Compute salary'),
          tb('96px 1fr 88px', [['Process', 'In', 'Out'], ['Read employee record', 'Employee records (file)', 'decoded employee record'], ['Read monthly pay data', 'Monthly pay data (file)', 'pay information'], ['Validate employee data', 'decoded employee record; pay information', 'valid employee record'], ['Compute salary', 'valid employee record; Monthly pay rates (file); Tax tables (file)', 'five flows']], { ltr: true }),
          grow(), hand('2 reads, 1 validate, 1 compute, 5 outputs = 9 processes.', 'للحفظ: اتنين قراية، وواحد validate، وواحد حساب، وخمسة خروج، يبقى 9.')),

        pg(null,
          h2('Payroll: the five outputs', 'المرتبات: الخمس مخارج'),
          tb('1fr 98px 88px', [['Flow from Compute salary', 'Process', 'Goes to'], ['tax deduction + SS number + tax office', '<b>Write tax transaction</b>', 'Tax transactions'], ['pension deduction + SS number', '<b>Write pension data</b>', 'Pension data'], ['employee data + deductions', '<b>Print payslip</b>', 'PRINTER'], ['net payment + bank account info.', '<b>Write bank transaction</b>', 'Bank transactions'], ['social security deduction + SS number', '<b>Write social security data</b>', 'Social security data']], { ltr: true }),
          small('<b>Drawing style of this figure:</b> round-edged rectangles are the processes, plain rectangles are the files and tables, arrows carry the data.', '<b>طريقة الرسم هنا</b>: الـ process مستطيل حوافه مدوّرة، والملفات والجداول مستطيلات عادية، والأسهم عليها الداتا.'),
          grow(), hand('Four write a file. Only the payslip goes to the PRINTER.', 'أربعة بيكتبوا في ملفات، وورقة المرتب بس بتروح للـ PRINTER.')),

        pg(null, wq('w-pay', 'Final 2024/2025', 'Draw a payroll system DFD. <i>(5 marks)</i>', ['[Employee records] → (Read employee record); [Monthly pay data] → (Read monthly pay data).', '<b>Both</b> → (Validate employee data): decoded employee record, pay information.', 'valid employee record → (<b>Compute salary</b>); also in: [Monthly pay rates], [Tax tables].', 'Five outputs: (Write tax transaction), (Write pension data), (Print payslip) → PRINTER, (Write bank transaction), (Write social security data). Each of the other four → its file.', 'Name the data on <b>every arrow</b>.'], 'القوس المدوّر process، والمربع ملف. ومتحطش شروط ولا ترتيب.')),

        pg(null, mq('q-two', /two files are read by Compute salary/)),

        pg(t('Order processing DFD', 'الـ DFD بتاع الطلبات'), fig('se-7-order', 'From a blank form to a signed order', 'من نموذج فاضي لطلب ممضي')),

        pg(null,
          h2('Order processing, process by process', 'تنفيذ الطلبات واحدة واحدة'),
          tb('92px 1fr 1.1fr', [['Process', 'In', 'Out'], ['Complete order form', 'order details + blank order form', 'completed order form'], ['Validate order', 'completed order form', 'signed order form'], ['Record order', 'signed order form', 'signed order form (two arrows); order details to Orders file'], ['Send to supplier', 'signed order form', 'checked and signed order + order notification'], ['Adjust available budget', 'signed order form', 'order amount + account details to Budget file']], { ltr: true }),
          small('The diagram does <b>not</b> say whether the supplier or the budget comes first: that is <b>sequencing information</b>.', 'الرسمة <b>مش بتقول</b> المورّد الأول ولا الميزانية: ده <b>sequencing information</b>.')),

        pg(null, mq('q-bud', /written to the Budget file/)),

        pg(t('Structure charts', 'الـ structure charts'),
          h1('From bubbles to a tree', 'من الدواير للشجرة'),
          def('<b>Structure charts</b> describe the <b>programming system as a hierarchy of parts</b> and display them graphically, <b>as a tree</b>.', 'الـ <b>structure charts</b> بتوصف الـ <b>programming system كـ hierarchy من أجزاء</b> وبترسمه <b>على شكل شجرة</b>.'),
          small('They document how <b>elements of a DFD</b> can be implemented as a <b>hierarchy of program units</b>. Three symbols:', 'وبتوضح إزاي <b>عناصر الـ DFD</b> تتنفذ كـ <b>hierarchy من program units</b>. وفيها تلات رموز:'),
          ol(['<b>Rectangle:</b> annotated with the name of the unit', '<b>Arrow:</b> connects these rectangles', '<b>Circled arrow:</b> annotated with the name of data passed to and from elements'], ['الـ <b>rectangle</b>: عليه اسم الـ unit', 'الـ <b>arrow</b>: بيوصل المستطيلات', 'الـ <b>circled arrow</b>: عليه اسم الداتا اللي رايحة أو راجعة']),
          watch('It shows relationships between units <b>without</b> any information about the <b>order of activation</b>.', 'بتبين العلاقة بين الـ units <b>من غير</b> أي معلومة عن <b>ترتيب التشغيل</b>.')),

        pg(null, fig('se-7-chart', 'Payroll, now as program units (ours)', 'المرتبات كـ program units (من عندنا)')),

        pg(null,
          h2('The payroll tree on paper', 'شجرة المرتبات على الورق'),
          small('Our example ‡. Each line is one rectangle, drawn under the unit that uses it.', 'مثال من عندنا ‡. كل سطر مستطيل، ومكانه تحت الـ unit اللي بتستخدمه.'),
          pre(['Payroll system', '|-- Get valid employee', '|   |-- Read employee record', '|   |-- Read monthly pay data', '|   \\-- Validate employee data', '|-- Compute salary', '\\-- Write results', '    |-- Write tax transaction', '    |-- Write pension data', '    |-- Print payslip', '    |-- Write bank transaction', '    \\-- Write social security data']),
          small('The <b>circled arrows</b>: valid employee record (up, then down to Compute salary); deductions and net payment (up, then down to Write results).', 'والـ <b>circled arrows</b>: السجل السليم يطلع وينزل على Compute salary، والخصومات وصافي المرتب يطلعوا وينزلوا على Write results.'),
          small('A <b>major problem</b>: how to derive the <b>most appropriate</b> structure chart from a DFD.', '<b>المشكلة الكبيرة</b>: إزاي نطلّع <b>أنسب</b> structure chart من الـ DFD.')),

        pg(null, mq('q-sc1', /hierarchy of parts and display the graphically as a tree/), small('The slide prints "display the graphically"; "display them" is meant.', 'السلايد كاتبة <bdi dir="ltr">"display the"</bdi> والمقصود <bdi dir="ltr">"display them"</bdi>.')),
        pg(null, mq('q-sc2', /^Structure charts don.t describe/)),
        pg(null, mq('q-sc3', /^Structure charts describe$/)),

        pg(t('Design description language', 'الـ DDL'),
          h1('Words for the lowest level', 'كلام لأقل مستوى'),
          small('The <b>lowest level</b> of a software design is best described using some <b>formal language</b>. A high level language (<b>Ada or Pascal</b>) may also be used: the <b>advantage</b> is that the design will be <b>executable</b>. But:', '<b>أقل مستوى</b> في التصميم أحسن حاجة نوصفه بـ <b>لغة formal</b>. وممكن لغة زي <b>Ada أو Pascal</b>، و<b>الميزة</b> إن التصميم يبقى <b>executable</b>. بس العيوب:'),
          ol(['High level languages are <b>not readily extended to include new concepts</b>.', 'Some intuitively simple constructs become <b>detailed and confused</b>.', 'The designer will be <b>influenced by the language constructs</b>.'], ['صعب <b>نزوّد فيها مفاهيم جديدة</b>.', 'حاجات بسيطة بتتكتب بشكل <b>مليان تفاصيل وملخبط</b>.', 'المصمم <b>بيتأثر بشكل اللغة</b>.']),
          small('Also, <b>repeating the implementation</b> in another higher-level language is difficult.', 'وكمان <b>صعب تعيد التنفيذ</b> بلغة تانية.'),
          def('<b>Conclusion:</b> a better alternative is a <b>design description language (DDL)</b>.', '<b>الخلاصة</b>: الأحسن نستخدم <b>design description language (DDL)</b>.')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Pascal and the DDL', 'الليلة: الـ Pascal والـ DDL')} />`,
          html`<${Chat} names=${['Pascal', 'DDL']} lines=${A ? [[0, 'التصميم المكتوب بيا <b>بيشتغل</b>.'], [1, 'والمصمم بيفكر <b>بطريقتك</b> إنت.'], [0, 'وماله؟ أنا منظم.'], [1, 'لو احتاج مفهوم جديد، <b>صعب يزوده</b> فيك.'], [0, 'والفكرة البسيطة؟'], [1, 'بتبقى عندك <b>ملخبطة</b>.'], [0, 'طيب ولو نفذنا بلغة تانية؟'], [1, 'عيد من الأول. أنا أصلا <b>للوصف</b>.']] : [[0, 'A design written in me <b>executes</b>.'], [1, 'And its designer thinks <b>your</b> way.'], [0, 'So? I am tidy.'], [1, 'New concepts? You are <b>not readily extended</b>.'], [0, 'And simple ideas?'], [1, 'In you they get <b>detailed and confused</b>.'], [0, 'What if we implement in another language?'], [1, 'Then it is hard to repeat. I only <b>describe</b>.']]} />`,
          watch('This DDL is not the <b>data definition language</b> of the database course. ‡ Slide misprint: "Hill\'s are not ready extended to include now concepts" = HLLs are not readily extended to include new concepts.', 'الـ DDL دي غير الـ <b>data definition language</b> بتاعة الداتابيز. ‡ والسلايد فيها غلطة كتابة: كلمة <bdi dir="ltr">Hill\'s</bdi> مقصود بيها <bdi dir="ltr">HLLs</bdi>، وكلمة <bdi dir="ltr">now</bdi> مقصود بيها <bdi dir="ltr">new</bdi>.')),

        pg(null, pencil(t('High level or detailed?', 'مستوى عالي ولا تفاصيل؟'), 'H = high-level system design (DFD, structure chart). D = control and detailed design operations (DDL).', 'اختار H للـ high-level (الـ DFD والـ structure chart)، و D للـ control والتفاصيل (الـ DDL).'),
          html`<${Sort} id="s-lev" bins=${[['H', 'High-level'], ['D', t('Detailed', 'تفاصيل')]]} items=${[[t('How data input becomes output', 'الداتا الداخلة بتبقى خارجة إزاي'), 0], [t('The steps inside one unit', 'الخطوات جوه unit واحدة'), 1], [t('The tree of program units', 'شجرة الـ program units'), 0], [t('A loop and its condition', 'الـ loop والشرط بتاعها'), 1], [t('Data passed between units', 'الداتا اللي رايحة وجاية بين الـ units'), 0]]} />`),

        pg(t('Top-down design', 'الـ top-down design'),
          h1('Think without the details', 'فكّر من غير تفاصيل'),
          small('Software design <b>cannot be formulated as a set of rules</b>. Still, a <b>systematic design methodology</b> simplifies the process and results in software which is <b>understandable, verifiable and reliable</b>.', 'التصميم <b>مالوش قواعد ثابتة</b>. بس <b>الطريقة المنظمة</b> بتسهله، وبتطلع software <b>مفهوم ونقدر نتأكد منه ونعتمد عليه</b>.'),
          small('Top-down design uses the most fundamental human problem solving facility: <b>abstraction</b>.', 'الـ top-down بيعتمد على أهم مهارة عند الإنسان في حل المشاكل، وهي الـ <b>abstraction</b>.'),
          def('<b>Abstraction:</b> the process of <b>stripping an idea of its concrete accompaniments</b>. The idea is an abstract entity, without details of how it is actually realized.', 'الـ <b>abstraction</b>: <b>نجرّد الفكرة من تفاصيلها الملموسة</b>، ونفكر فيها من غير ما نقول هتتنفذ إزاي.'),
          say('dev', '"Compute salary" is enough for today. How it computes comes later.', 'النهارده يكفيني "احسب المرتب". بيحسبه إزاي؟ دي بعدين.'),
          grow(), hand('‡ The slide prints "stripping and idea of its concert accompaniments".', '‡ السلايد فيها غلطة كتابة في التعريف ده، والصح هو المكتوب هنا.')),

        pg(null, fig('se-7-stages', 'The five stages, on payroll', 'الخمس مراحل على المرتبات')),

        pg(null, wq('w-form', 'Final 2023/2024 (spring) · Final 2022/2023', 'Explain the formulation and description of a software design. <i>(5 marks)</i>', ['<b>Study and understand the problem.</b>', '<b>Identify gross features</b> of at least one possible solution.', '<b>Construct a data flow diagram</b> showing gross data transformations in the system.', '<b>Construct a structure chart</b> showing the program units involved in the solution.', '<b>Describe each abstraction</b> used in the solution in a description language.'], 'اكتب الخمسة دول الأول، وبعدها زوّد القايمة التانية.'),
          small('The doctors\' revision sheets give under this title the <b>other list</b>: subsystems, components, sub components, refine, algorithms. Write it <b>second</b>. In stage 4 the slide prints "problem units" ‡.', 'شيتات المراجعة حاطة تحت نفس العنوان <b>القايمة التانية</b>: من أول الـ subsystems لحد الـ algorithms. اكتبها <b>بعد</b> الخمسة. وفي المرحلة الرابعة السلايد كاتبة <bdi dir="ltr">problem units</bdi> ‡.')),

        pg(null,
          h2('The important step: DFD to structure chart', 'أهم خطوة: من الـ DFD للشجرة'),
          small('The aim: program units with a <b>high degree of cohesion</b> and a <b>low degree of coupling</b>. It is easier if each unit deals with one of <b>four types of data flow</b>:', 'الهدف units فيها <b>high cohesion</b> و <b>low coupling</b>. والموضوع بيسهل لو كل unit مسؤولة عن نوع واحد من <b>أربع أنواع data flow</b>:'),
          html`<${Game} id="g-flow" choices=${['Input', 'Output', 'Transform flow', 'Coordinate flow']} ask=${['Which type of data flow? (payroll ‡)', 'أنهي نوع data flow؟ (المرتبات ‡)']} scenes=${[
            { en: 'Read employee record', ar: 'الـ unit اللي اسمها Read employee record', a: 0, w: 'it brings data into the system.', wa: 'بتدخّل داتا للسيستم.' },
            { en: 'Compute salary', ar: 'الـ unit اللي اسمها Compute salary', a: 2, w: 'it changes a valid record into pay and deductions.', wa: 'بتحوّل السجل لمرتب وخصومات.' },
            { en: 'The main payroll unit that calls the others', ar: 'الـ unit الرئيسية اللي بتنادي الباقي', a: 3, w: 'it only manages the other units.', wa: 'شغلتها تدير الباقيين بس.' },
            { en: 'Write bank transaction', ar: 'الـ unit اللي اسمها Write bank transaction', a: 1, w: 'it takes data out of the system.', wa: 'بتطلّع داتا من السيستم.' }]} />`),

        pg(t('Object-oriented design', 'الـ object-oriented design'),
          h1('Objects, not functions', 'هنا objects مش functions'),
          def('The components are seen as <b>objects rather than functions</b>. Each object has an associated <b>set of permitted operations</b>.', 'الأجزاء هنا <b>objects مش functions</b>، وكل object ليه <b>مجموعة عمليات مسموحة</b>.'),
          ul(['Objects communicate by <b>message passing</b>. The message usually includes an <b>instruction to activate a particular function</b>.', 'Founded on <b>information hiding</b> as the principal criterion for decomposing, and on <b>abstract data types</b>.', 'Functional and object-oriented design <b>complement each other</b>: each is applicable at different stages, so a <b>combination</b> is probably necessary.'], ['الـ objects بتتكلم بالـ <b>message passing</b>، والرسالة غالبا فيها <b>أمر بتشغيل function معينة</b>.', 'مبني على الـ <b>information hiding</b> كأساس للتقسيم، وعلى الـ <b>abstract data types</b>.', 'الطريقتين <b>بيكملوا بعض</b>، وكل واحدة مناسبة لمرحلة، فغالبا <b>هنحتاج الاتنين</b>.']),
          grow(), check('c-msg', 'True or false: objects communicate by message passing.', '<b>True.</b> No shared memory is needed.', '<b>صح</b>. ومش محتاجين shared memory.')),

        pg(null,
          h2('A modern civilian airliner', 'طيارة مدنية حديثة'),
          small('Its software systems, seen at the top level as <b>interacting objects</b> ‡:', 'الأنظمة بتاعتها، وفي أعلى مستوى بنشوفها <b>objects بتتعامل مع بعض</b> ‡:'),
          ol(['Navigation system', 'Radar system', 'External communication system', 'Instrument display system', 'Engine control system']),
          def('<b>In summary:</b> OO seems the most natural at the <b>highest and lowest levels</b> of system design. It may lead to <b>higher component coherence</b> and <b>lower component coupling</b>, so to a <b>maintainable</b> design.', '<b>الخلاصة</b>: الـ OO طبيعي أكتر في <b>أعلى وأقل مستوى</b>. وممكن يدي <b>coherence أعلى</b> و <b>coupling أقل</b>، فالتصميم يبقى <b>maintainable</b>.'),
          small('Large systems are so complex that it is <b>unwise to adopt any single, dogmatic approach</b>. (The slide prints "maintenance design" ‡.)', 'السيستم الكبير معقد جدا، فـ <b>مش صح نتمسك بأسلوب واحد</b>. (السلايد كاتبة <bdi dir="ltr">maintenance design</bdi> ‡.)')),

        pg(t('Design validation', 'الـ design validation'),
          h1('Check it while it is paper', 'راجعه وهو لسه ورق'),
          small('Undetected errors and omissions are <b>carried forward to the implementation phase</b>. If they are not detected until <b>system testing</b>, they can be <b>extremely expensive to correct</b>.', 'الغلطة اللي محدش شافها <b>بتعدي للـ implementation</b>. ولو متكشفتش غير في الـ <b>system testing</b>، تصليحها <b>غالي جدا</b>.'),
          small('Two objects (aims):', 'الهدف حاجتين:'),
          two(['1. "Correct"', 'Show that the design is correct. Sometimes called <b>verification</b>.', 'نثبت إن التصميم صحيح. وده أحيانا اسمه <b>verification</b>.'], ['2. Valid', 'Show that the design <b>meets the requirements in full</b>.', 'نثبت إن التصميم <b>محقق كل المتطلبات</b>.']),
          brain('A perfect program that solves the wrong problem: which aim did it miss?', 'برنامج مفيهوش غلطة بس بيحل مشكلة تانية: وقع في أنهي هدف؟'),
          html`<${Reveal} id="r-val">${small('Aim 2. It is correct, but not <b>valid</b>.', 'الهدف التاني. هو صحيح بس مش <b>valid</b>.')}</${Reveal}>`),

        pg(null,
          h2('Aim 1: is it correct?', 'الهدف الأول: صحيح ولا لأ؟'),
          small('Best achieved by a <b>mathematical proof</b> that each software fragment is correct. This formal verification is <b>expensive</b>.', 'أحسن طريقة <b>إثبات رياضي</b> لكل جزء. والـ formal verification دي <b>غالية</b>.'),
          def('<b>Mathematical verification</b> of software design correctness is a <b>difficult and expensive</b> process.', 'الـ <b>mathematical verification</b> عملية <b>صعبة وغالية</b> (difficult and expensive).'),
          small('<b>Prove the design or the implementation?</b> Arguable; it depends on the language:', '<b>نثبت التصميم ولا الـ implementation؟</b> فيها كلام، وعلى حسب اللغة:'),
          tb('70px 1fr', [['Ada', ['proving the <b>implementation</b> is usually the best approach', 'الأحسن غالبا نثبت الـ <b>implementation</b>']], ['C', ['the proof is best applied to the <b>detailed software design</b>', 'الأحسن الإثبات يبقى على الـ <b>detailed design</b>']]], { nohead: true }),
          small('<b>Informal way:</b> present an <b>argument explaining why a program is correct</b>. Much <b>easier, quicker and cheaper</b>.', '<b>الطريقة الـ informal</b>: <b>نشرح ليه البرنامج صح</b>. ودي <b>أسهل وأسرع وأرخص</b> بكتير.')),

        pg(null, fig('se-7-validate', 'Two aims, two ways to check', 'هدفين وطريقتين')),

        pg(null,
          h2('Aim 2: the design review', 'الهدف التاني: الـ design review'),
          def('At a <b>design review</b>, a set of requirements and the design to meet these requirements are <b>studied and compared</b>.', 'في الـ <b>design review</b> بنحط المتطلبات جنب التصميم اللي المفروض يحققها، و<b>ندرسهم ونقارنهم</b>.'),
          small('The designer\'s work is <b>scrutinized by a team of reviewers</b>, to find out the <b>current state</b> of the software design. It could be:', '<b>فريق reviewers</b> بيفحص شغل المصمم عشان يعرف <b>الحالة الحالية</b> للتصميم. وأنواعه:'),
          ul(['<b>informal</b> review', '<b>formal</b> review', '<b>management product review</b>'], ['مراجعة <b>informal</b>', 'مراجعة <b>formal</b>', 'مراجعة <b>management product review</b>']),
          grow(), hand('‡ Misprints: "providing the implementation" = proving it; "demented ... by processing an argument" = demonstrated by presenting one.', '‡ أخطاء كتابة في السلايد: كلمة providing مقصود بيها proving، وكلمة demented مقصود بيها demonstrated، وكلمة processing مقصود بيها presenting.')),

        pg(null, mq('q-mv1', /^Mathematical verification of software design correctness is easy/)),
        pg(null, mq('q-mv2', /^Mathematical verification of software design correctness$/)),

        pg(null, wq('w-val', 'Revision sheet', 'What is the purpose of validating a software design?', ['Undetected errors and omissions are <b>carried forward to the implementation phase</b>.', 'If they are not detected until <b>system testing</b>, they can be <b>extremely expensive to correct</b>.', 'First object: show that the design is <b>"correct"</b> (verification).', 'Second object: show that it is <b>valid</b>: the design meets the requirements in full.'], 'السؤال ده في شيت المراجعة ولسه ماجاش في امتحان من اللي معانا.')),

        pg(t('Environment and implementation', 'العالم والجهاز'),
          h1('What can the system see?', 'السيستم شايف إيه؟'),
          small('<b>Gunter et al.:</b> a phenomenon lives in the <b>environment</b> (world) or in the <b>implementation</b> (machine), and it is <b>visible or hidden</b>.', 'فكرة <b>Gunter وزمايله</b>: أي ظاهرة يا في الـ <b>environment</b> (العالم) يا في الـ <b>implementation</b> (الجهاز)، ويا <b>visible</b> يا <b>hidden</b>.'),
          ul(['<b>User-oriented requirements:</b> phenomena of the environment, hidden or visible.', '<b>Development specification:</b> sits <b>between</b> the environment and the implementation, and uses a <b>visible phenomenon from each</b>. It is the starting point for design.'], ['الـ <b>user-oriented requirements</b>: بتتكتب بحاجات من العالم، visible أو hidden.', 'الـ <b>development specification</b>: واقفة <b>في النص</b>، وبتستعمل <b>الـ visible من كل ناحية</b>. ومنها بيبدأ التصميم.']),
          tb('98px 1fr', [['Physical book', ['environment-hidden: the system never knows about it', 'النوع environment-hidden: السيستم ميعرفوش']], ['Bar code', ['environment-visible: the librarian scans it', 'النوع environment-visible: بيتعمله scan']], ['Internal identifier', ['implementation-hidden: an identifier or pointer', 'النوع implementation-hidden: رقم أو pointer جوه']]], { nohead: true }),
          small('So the specification is written with the <b>bar code</b>. Neither the physical book nor the internal identifier should be mentioned in it.', 'عشان كده المواصفات بتتكتب بالـ <b>bar code</b>، ومنجيبش فيها سيرة الكتاب نفسه ولا الـ identifier.')),

        pg(null, fig('se-7-phenomena', 'Four places for a phenomenon', 'أربع أماكن لأي ظاهرة')),

        pg(null, html`<${Dumb} qa=${A ? [['ليه الـ bar code مش الـ ISBN؟', 'لأن ممكن يبقى فيه <b>كذا نسخة من نفس الكتاب</b>، والـ ISBN واحد للكل.']] : [['Why a bar code and not the ISBN?', 'It has to reflect possible <b>multiple copies of a single book</b>, and they all have one ISBN.']]} />`, mq('q-bar', /bar code on a book classified/)),

        pg(null,
          h2('The door that knows faces', 'الباب اللي بيعرف الوشوش'),
          small('A camera and a door lock keep non-employees out. A person tries the handle; the system takes an image and compares it with the images of current employees. (Solution is ours ‡; the slide has no number 3.)', 'كاميرا وقفل باب بيمنعوا غير الموظفين. حد يجرب المقبض، فالسيستم يصوره ويقارن الصورة بصور الموظفين الحاليين. (الحل من عندنا ‡، والسلايد مفيهاش رقم 3.)'),
          html`<${Game} id="g-door" choices=${['Environment, visible', 'Environment, hidden', 'System, visible', 'System, hidden']} ask=${['Where is it, and who can see it?', 'مكانها فين، ومين شايفها؟']} scenes=${[
            { en: '1. A person tries to turn the door handles', ar: 'الحدث 1: حد بيحاول يلف مقبض الباب', a: 0, w: 'the system reacts to the handle.', wa: 'السيستم بيحس بالمقبض.' },
            { en: '2. The door is unlocked by the system', ar: 'الحدث 2: السيستم فتح الباب', a: 2, w: 'the machine does it, and people see it.', wa: 'السيستم اللي عملها والناس شايفاها.' },
            { en: '4. An employee has an identical twin', ar: 'الحدث 4: موظف ليه توأم متطابق', a: 1, w: 'nobody tells the system about it.', wa: 'محدش بيقول للسيستم.' },
            { en: '5. An image has the minimal number of similarities for the matching algorithm', ar: 'الحدث 5: الصورة فيها أقل عدد تشابهات مطلوب للـ algorithm', a: 3, w: 'it exists only inside the algorithm.', wa: 'موجودة جوه الـ algorithm بس.' }]} />`),

        pg(null, mq('q-twin', /identical twin/)),

        pg(t('Object models', 'الـ object models'),
          h1('Loosely coupled objects', 'كائنات مش متعلقة ببعض'),
          def('<b>Object models</b> structure the system into a set of <b>loosely coupled objects with well-defined interfaces</b>.', 'الـ <b>object models</b> بتقسم السيستم لـ <b>objects الـ coupling بينهم قليل والـ interfaces بتاعتهم واضحة</b>.'),
          small('Decomposition identifies <b>object classes, their attributes and operations</b>. When implemented, objects are created from the classes, and a <b>control model</b> coordinates their operations.', 'بنحدد الـ <b>classes والـ attributes والـ operations</b>. ووقت التنفيذ الـ objects بتتعمل من الـ classes، وفيه <b>control model</b> بينسق بينهم.'),
          small('<b>Invoice processing system:</b>', '<b>مثال الفواتير</b>:'),
          tb('74px 1fr', [['Customer', 'customer#, name, address, credit period'], ['Payment, Receipt', 'each: invoice#, date, amount, customer#'], ['Invoice', 'invoice#, date, amount, customer<br/>issue(), sendReminder(), acceptPayment(), sendReceipt()']], { nohead: true, ltr: true }),
          small('<b>Dashed arrows:</b> Payment to Invoice, Invoice to Customer, Invoice to Receipt.', '<b>الأسهم المتقطعة</b>: من Payment لـ Invoice، ومن Invoice لـ Customer، ومن Invoice لـ Receipt.')),

        pg(null,
          h2('The library classes', 'الـ classes بتاعة المكتبة'),
          small('First figure: library, patron, book, loan, copy. Data design and architectural phases are combined, and we concentrate on <b>loan and checkout</b>:', 'الرسمة الأولى فيها library و patron و book و loan و copy. وبندمج تصميم الداتا مع الـ architecture، والتركيز على <b>الاستعارة</b>:'),
          tb('72px 1.4fr 1fr', [['Class', 'Attributes', 'Operations'], ['library', '(none shown)', 'borrow, return'], ['patron', 'patronid, name, address, loannumber list', 'borrow, return'], ['loan', 'loannumber, isbn, patronid, status, due date', 'update status'], ['bookcopy', 'isbn, copynumber, title, author, status, loannumber', 'borrow, check in']], { ltr: true }),
          small('<b>Lines:</b> library to patron and bookcopy; loan to patron and bookcopy.', '<b>الخطوط</b>: الـ library متوصلة بالـ patron والـ bookcopy، والـ loan متوصلة بالاتنين برضه.')),

        pg(null,
          h2('Good and bad of object models', 'المميزات والعيوب'),
          ol(['Objects are <b>loosely coupled</b>: their implementation can be modified without affecting other objects.', 'The objects may <b>reflect real-world entities</b>.', 'OO implementation languages are <b>widely used</b>.'], ['الـ coupling قليل: تقدر تعدّل implementation object <b>من غير ما تأثر على غيره</b>.', 'ممكن <b>تشبه حاجات حقيقية</b>.', 'لغات الـ OO <b>منتشرة</b>.']),
          watch('However: object <b>interface changes may cause problems</b>, and <b>complex entities</b> may be hard to represent as objects.', 'بس <b>تغيير الـ interface ممكن يعمل مشاكل</b>، والـ <b>complex entities</b> صعب تتمثل كـ objects.'),
          def('<b>Interface specification:</b> a specification of the <b>external behavior of a module</b>. In OO: often the <b>signatures of the public methods</b> and the <b>semantics</b> associated with them.', 'الـ <b>interface specification</b>: وصف <b>سلوك الـ module من بره</b>. وفي الـ OO غالبا <b>الـ signatures بتاعة الـ public methods</b> ومعناها (semantics).')),

        pg(null,
          h2('Two methods called borrow', 'اتنين اسمهم borrow'),
          small('The class diagram does not say <b>who creates the loan</b>. The interfaces do:', 'الـ class diagram مش بتقول <b>مين بيعمل الـ loan</b>. الـ interfaces هي اللي بتقول:'),
          pre(['method patron::borrow', '  input parameters - isbn', '  return type - int', '     0 if book is not available', '     1 if book is available and loan', '       instance created successfully', '    -1 if error condition']),
          pre(['method bookcopy::borrow', '  input parameter - loannumber', '  return type - int', '     0 if bookcopy is not available', '     1 if bookcopy updated', '       successfully']),
          grow(), hand('bookcopy gets a loannumber: the loan already exists.', 'الـ bookcopy بياخد loannumber، يبقى الـ loan موجود أصلا.')),

        pg(null, fig('se-7-borrow', 'Borrow a book, watch the return values', 'استعير كتاب وتابع الـ return')),
        pg(null, mq('q-loan', /creates the instance of loan/)),

        pg(t('Client-server and OSI', 'الـ client-server والـ OSI'),
          h1('Clients, servers, a network', 'مين بيطلب ومين بيخدم'),
          def('<b>Client-server model:</b> a <b>distributed system model</b> which shows how data and processing is distributed across a range of components.', 'الـ <b>client-server model</b> نوعه <b>distributed system model</b>، وبيوضح الداتا والـ processing متوزعين إزاي على كذا component.'),
          ol(['<b>Stand-alone servers</b> with specific services (printing, data management)', '<b>Clients</b> which call on these services', 'A <b>network</b> which allows clients to access servers'], ['مجموعة <b>stand-alone servers</b>، كل واحد بخدمة زي الطباعة أو إدارة الداتا', 'مجموعة <b>clients</b> بتطلب الخدمات', 'شبكة <b>network</b> بتوصلهم']),
          small('<b>Film and picture library:</b> Clients 1 to 4, over the <b>Internet</b>, to four servers:', '<b>مكتبة أفلام وصور</b>: أربع clients بيوصلوا عن طريق <b>الإنترنت</b> لأربع servers:'),
          tb('88px 1fr', [['Catalogue', 'library catalogue'], ['Video', 'film clip files'], ['Picture', 'digitised photographs'], ['Web', 'film and photo info']], { nohead: true, ltr: true })),

        pg(null,
          h2('Client-server: for and against', 'الـ client-server: ليه وليه لأ'),
          small('<b>Advantages</b>', '<b>المميزات</b>'),
          ol(['<b>Distribution of data</b> is straightforward', 'Effective use of <b>networked systems</b>; may require <b>cheaper hardware</b>', 'Easy to <b>add new servers</b> or upgrade existing ones'], ['<b>توزيع الداتا</b> سهل', 'استغلال كويس <b>للشبكة</b>، وممكن <b>أجهزة أرخص</b>', 'سهل <b>نزوّد servers</b> أو نطوّر الموجود']),
          small('<b>Disadvantages</b>', '<b>العيوب</b>'),
          ol(['<b>No shared data model</b>: different data organisation, and data interchange may be inefficient', '<b>Redundant management</b> in each server', '<b>No central register</b> of names and services: hard to find out what is available'], ['<b>مفيش data model مشترك</b>: كل واحد منظم الداتا بطريقته، فتبادلها ممكن يبقى بطيء', '<b>الإدارة متكررة</b> في كل server', '<b>مفيش سجل مركزي</b> بالأسامي والخدمات، فصعب تعرف إيه المتاح'])),

        pg(null,
          h2('Reference architectures', 'الـ reference architectures'),
          small('Architectural models may be <b>specific to some application domain</b>. Two types:', 'فيه architectural models <b>خاصة بمجال معين</b>، ونوعين:'),
          tb('66px 1fr 1fr', [['', 'Generic model', 'Reference model'], [['Comes from', 'جاي منين'], ['abstraction from a number of <b>real systems</b>', 'تجريد من كذا <b>سيستم حقيقي</b>'], ['study of the <b>application domain</b>, not existing systems', 'دراسة <b>المجال نفسه</b>، مش سيستمز موجودة']], [['Level', 'المستوى'], ['encapsulates their principal characteristics', 'فيه صفاتهم الأساسية'], ['more abstract, idealised', 'أكتر abstract ومثالي']], [['Direction', 'الاتجاه'], ['usually <b>bottom-up</b>', 'غالبا <b>bottom-up</b>'], ['<b>top-down</b>', 'اتجاهه <b>top-down</b>']]]),
          small('A reference model is a <b>basis for system implementation</b>, or a way to <b>compare different systems</b>: a <b>standard</b> against which systems can be evaluated. Example: <b>OSI</b>, a layered model for communication systems.', 'الـ reference model <b>أساس للتنفيذ</b>، أو وسيلة <b>نقارن بيها السيستمز</b>، يعني <b>standard</b> نقيس عليه. ومثاله <b>OSI</b>، وده layered model لأنظمة الاتصالات.')),

        pg(null, fig('se-7-osi', 'OSI: seven, three, seven', 'الـ OSI: سبعة وتلاتة وسبعة')),

        pg(t('Exam corner', 'ركن الامتحان'),
          pencil(t('Pair them', 'وصّل'), 'Tap a word, then its meaning.', 'دوس على الكلمة وبعدها على معناها.'),
          html`<${Match} id="m-all" left=${['DFD', 'Structure chart', 'DDL', 'Verification', 'Design review'].map(D)} right=${[t('Compares requirements with the design', 'بيقارن المتطلبات بالتصميم'), t('How data input is transformed to output', 'الداتا الداخلة بتتحول لخارجة إزاي'), t('Shows that the design is correct', 'بيثبت إن التصميم صحيح'), t('Tree of program units', 'شجرة program units'), t('Control and detailed operations', 'الـ control والعمليات التفصيلية')]} answer=${[1, 3, 4, 2, 0]} />`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الطريقتين: <b>top-down functional</b> و <b>object oriented</b>.', 'الـ <b>DFD</b>: كل stage تحويل مختلف، ومفيش control ولا sequencing.', 'الـ <b>structure chart</b>: السيستم كشجرة أجزاء، ومفيش ترتيب تشغيل.', 'الـ <b>payroll</b> فيه 9 processes: قرايتين و validate وحساب وخمس مخارج.', 'الخمس مراحل: افهم المشكلة، وحدد ملامح الحل، وارسم الـ DFD، وبعده الـ structure chart، واوصف كل abstraction.', 'الـ mathematical verification <b>صعبة وغالية</b>. والـ design review بيثبت إن التصميم <b>valid</b>.', 'الـ development specification بتستعمل الـ <b>visible</b> بس.', 'الـ generic model <b>bottom-up</b>، والـ reference model <b>top-down</b> زي الـ OSI.'] : ['Two methodologies: <b>top-down functional</b> and <b>object oriented</b>.', '<b>DFD:</b> each stage is a distinct transformation; no control, no sequencing.', '<b>Structure chart:</b> the programming system as a tree; no order of activation.', '<b>Payroll:</b> 9 processes: two reads, validate, compute, five outputs.', 'Five stages: understand, gross features, DFD, structure chart, describe each abstraction.', 'Mathematical verification is <b>difficult and expensive</b>. A design review shows the design is <b>valid</b>.', 'The development specification uses <b>visible</b> phenomena only.', 'Generic model: <b>bottom-up</b>. Reference model: <b>top-down</b>, such as OSI.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Drawn, checked, done.', 'اترسمت واتراجعت وخلصت.')}</${H1}>
            <${P}>${t('Now close the book and draw the payroll DFD from memory: 9 processes.', 'اقفل الكتاب وارسم الـ payroll DFD من دماغك: 9 processes.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
