// Head First chapter for Software Engineering Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se6')) {
    const s = document.createElement('style'); s.id = 'hf-css-se6';
    s.textContent = `
.hfb .hf-se6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se6-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se6-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se6-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se6-two p{ line-height:1.55; }
.hfb .hf-se6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:secn; }
.hfb .hf-se6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:secn; }
.hfb .hf-se6-ol li::before{ content:counter(secn); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se6-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se6-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se6-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se6-tabs{ display:flex; gap:4px; }
.hfb .hf-se6-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se6-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se6-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se6-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se6-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se6-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se6-pick{ display:grid; gap:3px; }
.hfb .hf-se6-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se6-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se6-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se6-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se6-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se6-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-se6-chips{ display:grid; grid-template-columns:repeat(4,1fr); gap:5px; }
.hfb .hf-se6-chips button{ font:800 15px/1 var(--mono); min-height:36px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-se6-chips button[aria-pressed="true"]{ border-color:var(--hf-k); box-shadow:0 0 0 1.5px var(--hf-k); background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se6-game hf-in">
      <div className="hf-se6-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se6-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se6-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se6-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-se6-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se6-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se6-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se6-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      mq2: (a, ra, b, rb) => html`<${Box} kind="exam">${ask(a, ra, true)}<${K.Gap} h=${10} />${ask(b, rb, true)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // the RMS software with real numbers: every value on every flow is computed (our numbers)
  function RmsRun() {
    const ar = useAr(), [k, setK] = H.K.useSlot('rmsrun', 0), sets = [[3, 4, 5], [2, 4, 6], [1500, 4, 5]], v = sets[k], ok = v.every(x => x >= -1000 && x <= 1000), sq = v.map(x => x * x), sum = sq.reduce((a, b) => a + b, 0), f = x => Number.isInteger(x) ? x : x.toFixed(2);
    const rows = [['0.1', 'numbers', v.join(', ')]].concat(ok ? [['0.2', 'valid-numbers', v.join(', ')], ['0.3.1.1 to 0.3.1.3', 'asq, bsq, csq', sq.join(', ')], ['0.3.1.4', 'squared-sum', sum], ['0.3.2', 'mean-square', f(sum / 3)], ['0.3.3', 'RMS', f(Math.sqrt(sum / 3))]] : [['0.2', 'error', '"out of range"']], [['0.4', 'result', ok ? f(Math.sqrt(sum / 3)) : '"out of range"']]);
    return html`<div className="hf-se6-game hf-in"><div className="hf-se6-tabs" dir="ltr">${sets.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${x.join(', ')}</button>`)}</div>
      <div className="hf-se6-tb" dir="ltr" style=${{ gridTemplateColumns: '78px 1fr 1fr' }}>${[['Bubble', 'Flow out', 'Value']].concat(rows).map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${c}</span>`))}</div>
      <p className="hf-se6-fb" style=${{ minHeight: '38px' }}>${H.K.T(ok ? (ar ? 'الأرقام كلها في المدى، فالـ 0.2 بعتها للـ 0.3 وماطلعش error.' : 'All three are in the range, so 0.2 sends them on to 0.3 and there is no error.') : (ar ? 'فيه رقم بره المدى، فالـ 0.2 بعت error للـ 0.4 على طول. والـ 0.3 ماجالهوش حاجة.' : 'One number is outside the range: 0.2 sends error to 0.4, and 0.3 receives nothing.'))}</p></div>`;
  }

  H.chapters.se[6] = {
    title: 'Software Design and Data Flow Diagrams', kicker: 'Chapter 6', run: 'design and DFD',
    ar: { title: 'تصميم السوفتوير والـ DFD', kicker: 'الفصل 6', run: 'التصميم والـ DFD' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 6);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('A question worth many marks', 'سؤال عليه درجات كتير'),
          small('The newest final gave a game and asked: draw the <b>context diagram</b> and <b>level 1</b>, then write the <b>data dictionary</b>. This chapter gets you there step by step.', 'آخر فاينال جاب لعبة وطلب: ارسم الـ <b>context diagram</b> والـ <b>level 1</b>، وبعدها اكتب الـ <b>data dictionary</b>. الفصل ده بيوصلك لكده خطوة خطوة.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['What design is, and its four levels', 'Modules, cohesion and coupling', 'Top-down and bottom-up', 'DFD symbols and the data dictionary', 'Levels, numbers and balancing', 'Three examples: RMS, Tic-Tac-Toe, supermarket', 'Find the errors, and the shortcomings of the DFD'],
            ['يعني إيه design ومستوياته الأربعة', 'الـ modules والـ cohesion والـ coupling', 'الـ top-down والـ bottom-up', 'رموز الـ DFD والـ data dictionary', 'المستويات والترقيم والـ balancing', 'تلات أمثلة: الـ RMS والـ Tic-Tac-Toe والسوبر ماركت', 'طلّع الغلط، وعيوب الـ DFD']),
          grow(), hand('"Ours" = our example. ‡ = not on the slides, or the slide has an error.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني مش في السلايدز أو السلايد فيها غلطة.')),

        pg(t('Software design', 'الـ software design'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل 6<br/>التصميم والـ DFD` : html`Chapter six<br/>Design and DFD`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Follow the Data', 'امشي ورا الداتا')}</${H1}></div>`,
          say('cust', 'I told you <b>what</b> I want. Is it ready?', 'أنا قلتلك عايز <b>إيه</b>. خلص؟'),
          say('dev', 'Not yet. First I must decide <b>how</b>.', 'لسه. لازم أقرر الأول هعمله <b>إزاي</b>.', true),
          p('Between the two there is a step: <b>design</b>. It converts the "what" of the requirements to the "how".', 'بين الاتنين فيه خطوة اسمها <b>design</b>: بتحوّل الـ "إيه" بتاع الـ requirements لـ "إزاي".'),
          grow(), hand('What = requirements. How = design.', 'إيه = requirements. إزاي = design.')),

        pg(null,
          h1('What software design is', 'يعني إيه software design'),
          def('<b>Software design</b> is a process to transform <b>user requirements</b> into some suitable form, which helps the programmer in software <b>coding and implementation</b>.', 'الـ <b>software design</b>: عملية بتحوّل <b>طلبات المستخدم</b> لشكل مناسب يساعد المبرمج في <b>الـ coding والـ implementation</b>.'),
          small('It also converts the terminology from the <b>problem space</b> to the <b>solution space</b>:', 'وكمان بينقل الكلام من عالم المشكلة (<b>problem space</b>) لعالم الحل (<b>solution space</b>):'),
          two(['Problem space', 'Requirements. A real world object like a <b>person</b>.', 'الـ requirements. حاجة حقيقية زي <b>شخص</b>.'], ['Solution space', 'Implementation. A <b>class called person</b>.', 'الـ implementation. الـ <b>class</b> اللي اسمه person.']),
          watch('The slide writes "a <b>C class</b> called person". Classes exist in <b>C++</b>, not in C ‡.', 'السلايد كاتبة <b>C class</b>. الـ classes موجودة في <bdi dir="ltr"><b>C++</b></bdi> ومش موجودة في C ‡.')),

        pg(t('Four design levels', 'مستويات التصميم'),
          h1('Four levels of design', 'أربع مستويات للتصميم'),
          tb('100px 1fr', [['1. Data design', ['Produces the <b>data structures</b>', 'بيطلّع الـ <b>data structures</b>']], ['2. Architectural design', ['The software as a system with <b>many components interacting</b> with each other; produces the <b>structural units (classes)</b>', 'السوفتوير سيستم فيه <b>components كتير بتتعامل مع بعض</b>، وبيطلّع الوحدات (<b>classes</b>)']], ['3. High-level design', ['Breaks the architectural design into a less-abstracted view of <b>sub-systems and modules</b>, and describes their interaction', 'بيقسم الـ architectural لـ <b>sub-systems و modules</b> بتجريد أقل، ويوصف تعاملهم مع بعض']], ['4. Detailed design', ['The <b>logical structure of each module</b> and their <b>interfaces</b> to other modules', '<b>المنطق جوه كل module</b> والـ <b>interfaces</b> بتاعته مع الباقيين']]], { nohead: true }),
          grow(), hand('Each level has more detail than the one before it.', 'كل مستوى تفاصيله أكتر من اللي قبله.')),

        pg(null, pencil(t('Which level?', 'أنهي مستوى؟'), '1 = data, 2 = architectural, 3 = high-level, 4 = detailed.', 'اختار 1 للـ data و 2 للـ architectural و 3 للـ high-level و 4 للـ detailed.'),
          html`<${Sort} id="s-lv" bins=${[['1', 'Data design'], ['2', 'Architectural'], ['3', 'High-level'], ['4', 'Detailed']]} items=${[['Data structures', 0], ['Sub-systems and modules', 2], ['Structural units (classes)', 1], ['Logic inside one module', 3], ['Many interacting components', 1], ['Interfaces of each module', 3]].map(([s, b]) => [D(s), b])} />`),

        pg(t('Modularization', 'الـ modularization'),
          h1('Divide and conquer', 'فرّق تسُد'),
          def('<b>Modularization</b> is a technique to divide a software system into multiple <b>discrete and independent modules</b>.', 'الـ <b>modularization</b>: طريقة نقسم بيها السيستم لـ <b>modules منفصلة ومستقلة</b>.'),
          small('It follows the <b>"divide and conquer"</b> problem-solving strategy. <b>Five advantages:</b>', 'ماشية على مبدأ <b>divide and conquer</b>. و<b>مميزاتها خمسة</b>:'),
          ol(['Smaller components are <b>easier to maintain</b>', 'The program can be divided based on <b>functional aspects</b>', 'Components with <b>high cohesion can be re-used</b> again', '<b>Concurrent execution</b> can be made possible (MS Word spell check)', 'Desired from the <b>security</b> aspect'],
            ['الأجزاء الصغيرة <b>صيانتها أسهل</b>', 'نقسم البرنامج <b>حسب الوظايف</b>', 'الجزء اللي الـ <b>cohesion بتاعه عالي نستخدمه تاني</b>', 'ممكن أجزاء تشتغل <b>في نفس الوقت</b> (الـ spell check في الوورد)', 'أحسن من ناحية <b>الأمان</b>'])),
        pg(null, h2('Two words from the older slides', 'كلمتين من السلايدات الأقدم'),
          small('Two approaches to design are known as <b>refinement</b> and <b>modularity</b>.', 'فيه أسلوبين للتصميم: الـ <b>refinement</b> والـ <b>modularity</b>.'),
          two(['Refinement', 'Develops the design by <b>successively refining levels of detail</b>. Sometimes called <b>"top-down"</b> design.', 'نزوّد <b>التفاصيل مستوى ورا مستوى</b>. وساعات اسمه <b>top-down</b>.'], ['Modularity', '<b>Divides the software into smaller pieces</b>. All the pieces can be integrated to achieve the problem requirements.', '<b>نقسم السوفتوير لحتت صغيرة</b>، ولما نجمعها تحقق المطلوب.']),
          pq('p-conc', /spell check in MS Word/)),

        pg(t('Cohesion and coupling', 'الـ cohesion والـ coupling'),
          h1('Inside one, between many', 'جوه الواحد، وبين الكل'),
          def('<b>Cohesion</b> is a measure that defines the degree of <b>intra-dependability within elements of a module</b>. The <b>greater</b> the cohesion, the better the program design.', 'الـ <b>cohesion</b>: مقياس لدرجة <b>الترابط بين العناصر جوه الـ module الواحد</b> (intra-dependability). كل ما <b>زاد</b> كان التصميم أحسن.'),
          def('<b>Coupling</b> is a measure that defines the level of <b>inter-dependability among modules</b> of a program. The <b>lower</b> the coupling, the better the program.', 'الـ <b>coupling</b>: مقياس لمستوى <b>اعتماد الـ modules على بعضها</b> (inter-dependability). كل ما <b>قل</b> كان البرنامج أحسن.'),
          small('Coupling tells at what level the modules <b>interfere and interact</b> with each other.', 'الـ coupling بيقول الـ modules <b>بتتدخل وتتعامل</b> مع بعض لأي درجة.'),
          grow(), hand('intra = inside. inter = between, like the internet between networks.', 'كلمة intra يعني جوه، وكلمة inter يعني بين، زي الإنترنت بين الشبكات.')),
        pg(null, h2('Side by side', 'جنب بعض'),
          tb('78px 1fr 1fr', [['', 'Cohesion', 'Coupling'], [['Measures', 'بيقيس'], 'intra-dependability', 'inter-dependability'], [['Where', 'فين'], ['within the elements of one module', 'بين عناصر الـ module الواحد'], ['among the modules of a program', 'بين الـ modules وبعضها']], [['Idea', 'الفكرة'], ['grouping of all functionally related elements', 'نجمع الحاجات اللي وظيفتها واحدة'], ['communication between different modules', 'الكلام بين الـ modules المختلفة']], [['Good', 'الكويس'], '<b>HIGH</b>', '<b>LOW</b>']]),
          p('<b>A good structured design has high cohesion and low coupling.</b>', '<b>التصميم الكويس: الـ cohesion عالي والـ coupling واطي.</b>'),
          grow(), brain('One class opens bank accounts and also grants loans. Which of the two suffers?', 'لو class واحد بيفتح حسابات وكمان بيدي قروض، أنهي واحد فيهم هيتأثر؟')),
        pg(null, fig('se-6-cohesion', 'Repair the two classes', 'صلّح الـ classes')),
        pg(null, mq('q-inter', /degree of inter-dependability/)),
        pg(null, mq('q-intra', /degree of intra-dependability/)),
        pg(null, h2('The slide\'s two classes', 'الـ classes اللي في السلايد'),
          two(['BankAccount', 'Open()<br>Close()<br>GetBalance()<br>Activate()<br>Reactivate()', 'فيه العمليات دي:<br><bdi dir="ltr">Open()</bdi><br><bdi dir="ltr">Close()</bdi><br><bdi dir="ltr">GetBalance()</bdi><br><bdi dir="ltr">Activate()</bdi><br><bdi dir="ltr">Reactivate()</bdi>'], ['BankLoan', 'Grant()<br>Decrease()<br>GetInstallment()<br>Activate()<br>GetLoanBalance()', 'فيه العمليات دي:<br><bdi dir="ltr">Grant()</bdi><br><bdi dir="ltr">Decrease()</bdi><br><bdi dir="ltr">GetInstallment()</bdi><br><bdi dir="ltr">Activate()</bdi><br><bdi dir="ltr">GetLoanBalance()</bdi>']),
          small('Both are marked <b>high cohesion</b>. Why? Every operation of a class belongs to its <b>one job</b>: the account in one class, the loan in the other ‡.', 'الاتنين عليهم علامة <b>high cohesion</b>. ليه؟ كل العمليات اللي في الـ class تبع <b>شغلانة واحدة</b>: الحساب في واحد، والقرض في التاني ‡.'),
          grow(), hand('That answers the Brain Power: a class with two jobs has low cohesion.', 'ودي إجابة سؤال "شغّل مخك": لو شغلانتين في class واحد يبقى الـ cohesion واطي.')),

        pg(t('Attributes of design', 'صفات التصميم'),
          h1('Three attributes (older slides)', 'تلات صفات (سلايدات أقدم)'),
          ul(['<b>Abstraction:</b> an object is abstract if <b>unnecessary details are removed</b>.', '<b>Cohesion:</b> a material is cohesive if it <b>sticks together</b>. A <b>procedure</b> is cohesive if all its statements are related to <b>every output</b>. A <b>class</b> is cohesive if all its attributes are used by <b>every method</b>.', '<b>Coupling:</b> how <b>interconnected</b> modules are. Two modules are coupled if a change to a variable in one <b>may require changes in the other</b>.'],
            ['الـ <b>abstraction</b>: نشيل <b>التفاصيل اللي مالهاش لازمة</b>.', 'الـ <b>cohesion</b>: المادة cohesive لو <b>ماسكة في بعضها</b>. الـ <b>procedure</b> يبقى cohesive لو كل سطوره ليها علاقة <b>بكل output</b>. والـ <b>class</b> لو كل الـ attributes بتستخدمها <b>كل الـ methods</b>.', 'الـ <b>coupling</b>: الـ modules <b>متشابكة</b> لأي درجة. لو غيّرت متغير في واحد <b>ممكن تضطر تغيّر في التاني</b>.']),
          small('The slides then show a design (next page). For each attribute say: is <b>high or low</b> desirable, and how does the design show it?', 'السلايدات بعدها بتوريك تصميم (الصفحة الجاية). لكل صفة قول: عايزينها <b>عالية ولا واطية</b>؟ والتصميم موضح ده إزاي؟')),
        pg(null, h2('The college design', 'تصميم الـ college'),
          pre(['class college', '  student* stulist[MAX]', '  course*  courselist[MAX]', ' public:', '  addStudent(char* studentname)', '  addStudentToCourse(', '      char* studentname,', '      char* coursename)', '  void displayStudent(', '      char* studentname)', '  void displayStudentsInCourse(', '      char* coursename)', 'class course', '  student* classroll[MAX]', ' public:', '  void displayStudents()', 'class student', '  char* name', ' public:', '  void displayname()'])),
        pg(null, h2('The answer, attribute by attribute', 'الإجابة، صفة صفة'),
          tb('86px 46px 1fr', [[['Attribute', 'الصفة'], ['Want', 'عايزين'], ['The design shows it', 'التصميم موضحها إزاي']], ['Coupling', ['LOW', 'واطي'], ['<b>Low:</b> college has <b>no knowledge of the internals</b> of the other classes, and they do not need to know about college.', '<b>واطي</b>: الـ college <b>ميعرفش الباقيين من جوه</b>، وهما مش محتاجين يعرفوا عنه حاجة.']], ['Cohesion', ['HIGH', 'عالي'], ['<b>High:</b> each class just deals with <b>its own attributes</b>.', '<b>عالي</b>: كل class بيتعامل مع <b>الـ attributes بتاعته بس</b>.']], ['Abstraction', ['HIGH', 'عالي'], ['<b>Good:</b> the display method in college <b>does not include any details</b> about the lower-level display method.', '<b>كويس</b>: الـ display بتاعة الـ college <b>مفيهاش تفاصيل</b> عن الـ display اللي تحتها.']]])),
        pg(null, mq('q-col', /A class design has a class college/)),
        pg(t('Two design approaches', 'أسلوبين للتصميم'),
          html`<${Fireside} sub=${t('Tonight: Top-Down and Bottom-Up', 'الليلة: الـ Top-Down والـ Bottom-Up')} />`,
          html`<${Chat} names=${['Top-Down', 'Bottom-Up']} lines=${A ? [[0, 'أنا باخد <b>السيستم كله كحاجة واحدة</b> وأقسمه لـ sub-systems.'], [1, 'وأنا ببدأ من <b>أصغر الأجزاء الأساسية</b>.'], [0, 'كل جزء بعامله كأنه سيستم وأقسمه تاني، لحد <b>أقل مستوى</b>.'], [1, 'وأنا <b>بركّب</b> الأجزاء الأكبر من اللي تحتها.'], [0, 'نادوني لما تصمموا <b>من الصفر</b>.'], [1, 'ونادوني لما السيستم يتعمل من <b>سيستم موجود</b>.']] : [[0, 'I take the <b>whole system as one entity</b> and decompose it into sub-systems.'], [1, 'I start with the <b>most specific and basic components</b>.'], [0, 'Each part is treated as a system and decomposed further, until the <b>lowest level</b>.'], [1, 'I <b>compose</b> higher level components from lower level ones.'], [0, 'Call me when the solution is designed <b>from scratch</b>.'], [1, 'Call me when a system is created from an <b>existing system</b>.']]} />`,
          grow(), hand('Down = decompose. Up = compose.', 'النازل بيقسّم، والطالع بيركّب.')),

        pg(t('Data flow diagram', 'الـ data flow diagram'),
          h1('A map of the data', 'خريطة للداتا'),
          def('<b>Data flow diagram (DFD)</b> is a <b>graphical representation of data flow</b> in an information system. It can depict <b>incoming</b>, <b>outgoing</b> and <b>stored</b> data.', 'الـ <b>DFD</b>: <b>رسمة لحركة الداتا</b> في الـ information system. بتوضح الداتا <b>الداخلة والخارجة والمتخزنة</b>.'),
          two(['Flowchart', 'Depicts the <b>flow of control</b> in program modules.', 'بيرسم الـ <b>flow of control</b> في الـ modules.'], ['DFD', 'Depicts the <b>flow of data</b> in the system at various levels.', 'بيرسم الـ <b>flow of data</b> في السيستم على كذا مستوى.']),
          watch('A DFD <b>does not contain any control or branch elements</b>: no if, no loop, no order of steps.', 'الـ DFD <b>مفيهوش أي control ولا branch</b>: لا if ولا loop ولا ترتيب خطوات.')),
        pg(null, h1('Four components', 'أربع مكونات'),
          tb('78px 1fr 1fr', [[['Component', 'المكون'], ['What it is', 'هو إيه'], ['Symbol', 'الشكل']], ['Entity', ['source and destination of data', 'مصدر الداتا أو وجهتها'], ['rectangle with its name', 'مستطيل جواه الاسم']], ['Process', ['activities and action taken on the data', 'شغل بيتعمل على الداتا'], ['circle (bubble) or round-edged rectangle', 'دايرة (bubble) أو مستطيل مدوّر']], ['Data storage', ['data kept in the system', 'داتا متخزنة في السيستم'], ['two parallel lines, or open-sided rectangle', 'خطين متوازيين، أو مستطيل ناقص ضلع']], ['Data flow', ['movement of data', 'حركة الداتا'], ['pointed arrow, source to destination', 'سهم من المصدر للوجهة']]]),
          small('The arrow goes from its <b>base</b> (source) to its <b>head</b> (destination). <b>Write the name of the data on it.</b>', 'السهم بيبدأ من <b>المصدر</b> وراسه عند <b>الوجهة</b>. و<b>لازم تكتب عليه اسم الداتا</b>.')),
        pg(null, fig('se-6-symbols', 'Draw them like this', 'ارسمهم كده')),

        pg(t('Data dictionary', 'الـ data dictionary'),
          h1('Every name, explained', 'كل اسم ومعناه'),
          def('A <b>data dictionary</b> lists <b>all data items appearing in the DFD model</b> of a system: <b>all data flows</b> and the <b>contents of all data stores</b>.', 'الـ <b>data dictionary</b>: قايمة <b>بكل الداتا اللي ظهرت في الـ DFD</b>، يعني <b>كل الـ data flows</b> و<b>محتوى كل الـ data stores</b>.'),
          pre(['grossPay = regularPay + overtimePay']),
          small('grossPay <b>consists of</b> the two components. The + does <b>not</b> add numbers: it means "made of".', 'الـ grossPay <b>متكون من</b> الجزأين دول. وعلامة الزائد <b>مش جمع أرقام</b>، معناها "متكون من".'),
          small('<b>Method:</b>', '<b>الطريقة:</b>'),
          ol(['List every arrow name and every data store of all levels', 'Break each composite item with the symbols', 'Go on until every item is a simple type: integer, string', 'Add a comment for a range or a condition'], ['اكتب كل الأسهم وكل الـ stores في كل المستويات', 'فك كل حاجة مركبة بالرموز', 'كمّل لحد نوع بسيط زي integer أو string', 'زوّد comment لو فيه مدى أو شرط'])),
        pg(null, h2('The notation', 'الرموز'),
          tb('58px 1fr 1.1fr', [[['Symbol', 'الرمز'], ['Meaning', 'المعنى'], ['Example', 'مثال']], ['+', ['composition of two data items', 'تركيب من حاجتين'], D('a+b')], [D('[ , ]'), ['selection: any one of the items', 'اختيار واحد من القايمة'], [D('[a,b]') + ': either a or b', D('[a,b]') + ' يعني a أو b']], [D('( )'), ['optional, may or may not appear', 'اختياري، ييجي أو ميجيش'], [D('a+(b)') + ': a, or a+b', D('a+(b)') + ' يعني a لوحدها أو معاها b']], [D('{ }'), ['iterative data definition', 'تكرار'], [D('{name}5') + ': five names. ' + D('{name}*') + ': zero or more', D('{name}5') + ' خمس أسامي. ' + D('{name}*') + ' صفر أو أكتر']], ['=', ['equivalence', 'مساواة'], [D('a=b+c') + ': a represents b and c', D('a=b+c') + ' يعني a هي b و c']], [D('/* */'), ['comment', 'تعليق'], D('/* 1 to 9 */')]]),
          small('The examples also write <b>name : type</b> for a simple item: ' + D('<code>a : integer</code>') + '.', 'وفي الأمثلة بنكتب نوع الحاجة البسيطة بعد النقطتين: ' + D('<code>a : integer</code>') + '.')),
        pg(null, fig('se-6-dictionary', 'Test a definition', 'اختبر التعريف')),
        pg(null, mq('q-sel', /what does \[a,b\] represent/)),

        pg(t('Levels and numbers', 'المستويات والترقيم'),
          h1('Start with one bubble', 'ابدأ بدايرة واحدة'),
          def('The <b>context diagram</b>, also called the <b>level 0 DFD</b>, is the <b>most abstract</b> data flow representation of a system. It represents the <b>entire system as a single bubble</b>, labeled according to the main function of the system.', 'الـ <b>context diagram</b>، واسمه كمان <b>level 0 DFD</b>: <b>أبسط وأعم</b> رسمة للسيستم. <b>السيستم كله دايرة واحدة</b>، ومكتوب عليها الوظيفة الأساسية.'),
          small('It also shows the <b>external entities</b> and the <b>data flow</b> between them and the system.', 'وبيظهر فيه الـ <b>external entities</b> والـ <b>data flow</b> اللي بينها وبين السيستم.'),
          small('<b>Numbers identify every bubble:</b>', '<b>كل دايرة ليها رقم يميزها:</b>'),
          tb('1fr 1.3fr', [[['Context', 'الـ context'], '0'], [['Level 1', 'الـ level 1'], D('0.1, 0.2, 0.3')], [['Children of x', 'ولاد الدايرة x'], D('x.1, x.2, x.3')], [['Children of 0.3', 'ولاد 0.3'], D('0.3.1, 0.3.2, 0.3.3')], [['Children of 0.3.1', 'ولاد 0.3.1'], D('0.3.1.1, 0.3.1.2')]], { nohead: true })),
        pg(null, h1('Balancing', 'الـ balancing'),
          def('The data that flow into or out of a bubble <b>must match the data flow at the next level</b> of the DFD.', 'الداتا اللي داخلة أو خارجة من الدايرة <b>لازم تطابق الداتا اللي في المستوى اللي بعده</b>.'),
          tb('92px 1fr 1fr', [[['Figure', 'الرسمة'], ['The bubble', 'الدايرة'], ['Inside, not counted', 'جوه ومش بيتحسب']], [['Newest slides', 'السلايدات الجديدة'], ['P3: c in; d, e out', 'الدايرة P3: داخل c، وخارج d و e'], D('c1, d1, e1')], [['Older slides', 'السلايدات الأقدم'], ['0.1: d2 in; d1, d3 out', 'الدايرة 0.1: داخل d2، وخارج d1 و d3'], D('d21, d22, d23')]]),
          small('<b>A composite flow may be split.</b> Tic-Tac-Toe: display at level 0 becomes game and result at level 1. Balanced, because the dictionary says ' + D('display = game + result') + '.', '<b>السهم المركب ممكن يتقسم.</b> في الـ Tic-Tac-Toe الـ display بقى game و result في الـ level 1. وده balanced لأن الـ dictionary بيقول ' + D('display = game + result') + '.')),
        pg(null, fig('se-6-balance', 'Open P3, then check', 'افتح P3 وبعدها راجع')),
        pg(t('Example 1: RMS', 'مثال 1: الـ RMS'),
          h1('RMS calculating software', 'برنامج حساب الـ RMS'),
          small('<b>Problem:</b> the software reads <b>three integral numbers</b> from the user in the range <b>-1000 to +1000</b>, determines the <b>root mean square (rms)</b> of the three numbers and displays it. Draw the context diagram and the levels of DFD.', '<b>المطلوب</b>: البرنامج ياخد من المستخدم <b>تلات أرقام صحيحة</b> من <bdi dir="ltr"><b>-1000</b></bdi> لحد <bdi dir="ltr"><b>+1000</b></bdi>، يحسب الـ <b>root mean square</b> بتاعهم ويعرضه. ارسم الـ context والمستويات.'),
          brain('Before you turn the page, draw level 0 on paper. Who is outside? What goes in, what comes out?', 'قبل ما تقلب الصفحة، ارسم الـ level 0 على ورقة. مين اللي بره؟ إيه اللي داخل وإيه اللي خارج؟'),
          small('<b>Four jobs inside:</b> read, validate, compute, display.', '<b>الشغل اللي جوه أربع حاجات</b>: نقرا، نتأكد، نحسب، نعرض.'),
          grow(), hand('Tap the coloured bubble on the next page to fall one level down.', 'دوس على الدايرة الملونة في الصفحة الجاية تنزل مستوى.')),
        pg(null, fig('se-6-rms', 'Zoom in, level by level', 'ادخل مستوى ورا مستوى')),
        pg(null, mq('q-rms', /In the RMS example, which bubble is decomposed/)),
        pg(null, h2('Send real numbers through it', 'مشّي فيه أرقام حقيقية'),
          small('Our numbers. Choose a set and read what each arrow carries:', 'أرقام من عندنا. اختار مجموعة وشوف كل سهم شايل إيه:'),
          html`<${RmsRun} />`),
        pg(null, h2('The RMS dictionary', 'الـ dictionary بتاع الـ RMS'),
          pre(['numbers = valid-numbers = a+b+c', 'a : integer    /* input number */', 'b : integer    /* input number */', 'c : integer    /* input number */', 'asq, bsq, csq : integer', 'squared-sum : integer', 'result = [RMS, error]', 'RMS : integer', '      /* root mean square value */', 'error : string', '      /* error message */']),
          watch('<b>Slips in the printed one ‡:</b> comments are written * ... *; there is no entry for <b>data-items</b> (= a+b+c) and <b>mean-square</b>; RMS is called integer, although a root is usually a real number.', '<b>هفوات في المطبوع ‡</b>: الـ comment مكتوب بنجمة بس، ومفيش <b>data-items</b> (وهي a و b و c) ولا <b>mean-square</b>، والـ RMS مكتوب integer مع إن الجذر غالبا كسر.'),
          small('On the slide asq, bsq and csq have one line each.', 'في السلايد كل واحد من asq و bsq و csq في سطر لوحده.')),

        pg(t('Example 2: Tic-Tac-Toe', 'مثال 2: الـ Tic-Tac-Toe'),
          h1('Tic-Tac-Toe', 'لعبة Tic-Tac-Toe'),
          small('A <b>human player</b> and the <b>computer</b> make alternative moves on a ' + D('3×3') + ' square. The first who places <b>three consecutive marks</b> along a straight line (row, column or diagonal) wins, and a <b>message congratulating the winner</b> should be displayed. If nobody does and all squares are filled, the game is <b>drawn</b>. The computer always tries to win.', '<b>لاعب</b> و<b>الكمبيوتر</b> بيلعبوا بالدور على مربع ' + D('3×3') + '. اللي يحط <b>تلات علامات ورا بعض</b> على خط واحد (صف أو عمود أو قطر) يكسب، وتظهر <b>رسالة تهنئة للكسبان</b>. لو المربعات خلصت ومحدش كسب تبقى <b>تعادل</b>. والكمبيوتر دايما بيحاول يكسب.'),
          watch('The <b>computer player is not an entity</b>: it is part of the software. Only the Human Player is outside.', '<b>الكمبيوتر مش entity</b>، ده جزء من البرنامج. اللي بره هو الـ Human Player بس.'),
          brain('What must the program remember between two moves? That is your data store.', 'البرنامج لازم يفتكر إيه بين كل لعبة والتانية؟ ده الـ data store بتاعك.')),
        pg(null, wq('w-ttt', 'Exam 2025/26', 'Tic-tac-toe: draw the context diagram and level 1 of the DFD for this game.', ['<b>Context:</b> rectangle Human Player, bubble "Tic-Tac-Toe Software 0"; arrow <b>move</b> in, arrow <b>display</b> out.', '<b>Level 1:</b> the data store <b>board</b> (two parallel lines) in the middle.', '<b>validate-move 0.2:</b> takes move, writes to board. <b>play-move 0.3</b> (the computer): writes to board.', '<b>display-board 0.1:</b> reads board, sends out <b>game</b>. <b>check-winner 0.4:</b> reads board, sends out <b>result</b>.', 'The entity is not drawn again. Balanced: display = game + result.'], 'قارن رسمتك بالصفحة الجاية.')),
        pg(null, fig('se-6-tictactoe', 'The drawing the exam wants', 'الرسمة اللي الامتحان عايزها')),
        pg(null, h2('Who touches the board?', 'مين بيلمس الـ board؟'),
          small('Two write, two read. The arrows to the store have <b>no name</b> in the slide\'s figure: the store\'s name says which data it is.', 'اتنين بيكتبوا واتنين بيقروا. وأسهم الـ store <b>من غير اسم</b> في رسمة السلايد، لأن اسم الـ store نفسه كفاية.'),
          mq('q-board', /which bubbles write to the data store board/)),
        pg(null, wq('w-dic', 'Exam 2025/26', 'Write the data dictionary of the above DFD (Tic-Tac-Toe).', [D('move : integer /* 1 to 9 */'), D('display : game + result'), D('game : board'), D('board : {integer}9'), D('result : ["computer won", "human won", "draw"]')], 'الـ move رقم المربع، والـ board رقم لكل مربع، والـ result رسالة واحدة من تلاتة.'),
          watch('The slide forgets the <b>comma</b> between "human won" and "draw" ‡. Write it.', 'السلايد ناسية <b>الفاصلة</b> بين آخر رسالتين ‡. اكتبها إنت.')),
        pg(null, mq('q-nine', /what does board: \{integer\}9 mean/)),
        pg(t('Example 3: supermarket', 'مثال 3: السوبر ماركت'),
          h1('The prize scheme', 'مسابقة الجوايز'),
          ul(['To register, a customer supplies <b>residence address, telephone number, driving license number</b>, and gets a unique <b>customer number (CN)</b>.', 'At the check out he presents his CN; the <b>value of the purchase</b> is credited against it.', 'End of each year: <b>surprise gifts</b> to the <b>10 customers</b> with the highest total purchase.', 'A <b>22 caret gold coin</b> to <b>every</b> customer whose purchase <b>exceeded Rs.10,000</b>.', 'The entries against the CN are <b>reset</b> after the winners\' lists are generated.'],
            ['العميل بيسجل <b>بعنوانه وتليفونه ورقم رخصته</b>، وياخد رقم مميز اسمه <b>CN</b>.', 'عند الكاشير بيقول الـ CN، و<b>قيمة المشتريات</b> تتسجل عليه.', 'آخر كل سنة: <b>هدايا مفاجأة</b> لأعلى <b>10 عملاء</b> في إجمالي المشتريات.', 'وعملة دهب (22 caret) <b>لكل</b> عميل مشترياته <b>عدت 10,000</b>.', 'وبعد ما القايمتين يطلعوا، الأرصدة <b>تتصفر</b> (reset).']),
          grow(), hand('Find context diagram, DFD, and dictionary for this problem.', 'المطلوب: الـ context والـ DFD والـ dictionary.')),
        pg(null, fig('se-6-market', 'Three levels, two versions', 'تلات مستويات ونسختين')),
        pg(null, h2('Who is outside?', 'مين اللي بره؟'),
          small('Sales-clerk and Manager only <b>send</b>. winner-list goes out to a <b>printed document</b>. Level 1 has three bubbles and the stores Customer-data and Sales-info; level 2 opens 0.2 around the store total-sales: totals first, both lists from them, then reset.', 'الـ Sales-clerk والـ Manager <b>بيبعتوا</b> بس. والـ winner-list بتطلع <b>مطبوعة</b>. الـ level 1 تلات دواير واتنين stores، والـ level 2 بيفتح 0.2 حوالين total-sales: الإجمالي الأول، وبعده القايمتين، وبعدهم reset.'),
          mq('q-cn', /which external entity receives CN/)),
        pg(null, h2('What the slide got wrong ‡', 'غلطات السلايد ‡'),
          ol(['find-total-sales and reset are <b>both numbered 0.2.3</b>. One must be <b>0.2.4</b>.', 'The arrow of gen-gold-coin-gift-winner points <b>into</b> total-sales. It only reads the totals, so the arrow comes <b>out</b> of the store.'],
            ['الدايرتين find-total-sales و reset <b>واخدين نفس الرقم 0.2.3</b>. واحدة لازم تبقى <b>0.2.4</b>.', 'سهم دايرة الدهب <b>داخل</b> على total-sales. هي بتقرا بس، فالسهم المفروض <b>خارج</b> من الـ store.']),
          small('<b>And it is not balanced:</b>', '<b>وكمان مش balanced:</b>'),
          ul(['Level 1 sends <b>Customer-data</b> into 0.2, but level 2 does not draw it. Give it to the two winner bubbles: the lists need the winner\'s address.', 'Reset writes to <b>Sales-info</b>, so level 1 needs an arrow from 0.2 <b>back to Sales-info</b>.'],
            ['الـ level 1 مدخّل <b>Customer-data</b> للدايرة 0.2، والـ level 2 مش راسمه. اديه للدايرتين بتوع الفايزين، لأن القايمة محتاجة العنوان.', 'الـ reset بيكتب في <b>Sales-info</b>، يبقى الـ level 1 محتاج سهم من 0.2 <b>راجع للـ Sales-info</b>.']),
          grow(), hand('In an exam draw both, so that the levels match.', 'في الامتحان ارسم الاتنين عشان المستويات تتطابق.')),
        pg(null, h2('The dictionary, part 1 (ours ‡)', 'الـ dictionary، الجزء 1 (حلنا ‡)'),
          small('The slides ask for it and print none.', 'السلايدات طالباه ومش كاتبة حل.'),
          pre(['customer-details : residence-address', '        + telephone-number', '        + driving-license-number', 'residence-address : string', 'telephone-number : string', 'driving-license-number : string', 'CN : integer', '        /* unique for a customer */', 'customer-data :', '        {CN + customer-details}*', '', 'sales-details : CN + purchase-value', 'purchase-value : real /* in Rs. */', 'sales-info : {sales-details}*'])),
        pg(null, h2('The dictionary, part 2 (ours ‡)', 'الـ dictionary، الجزء 2 (حلنا ‡)'),
          pre(['generate-winner-command : string', '    /* by the manager, end of year */', 'total-sales : {CN + total-purchase}*', 'total-purchase : real', '    /* sum of purchase-value of a CN */', '', 'winner-list :', '    surprise-gift-winner-list', '    + gold-coin-winner-list', 'surprise-gift-winner-list :', '    {CN + customer-details}10', '    /* 10 highest total-purchase */', 'gold-coin-winner-list :', '    {CN + customer-details}*', '    /* total-purchase > 10000 */']),
          small('Other names or types are also right, if the dictionary is complete and fits your diagrams.', 'أسماء أو أنواع تانية تنفع، المهم يبقى كامل ومطابق لرسمتك.')),
        pg(null, html`<${Dumb} qa=${A ? [['ليه 10 في واحدة ونجمة في التانية؟', 'الهدايا لـ <b>10 عملاء بالظبط</b>. لكن عدد الفايزين بالدهب مش معروف، وممكن يبقى صفر.'], ['ليه الـ winner-list بعلامة زائد مش أقواس اختيار؟', 'لأن <b>القايمتين</b> بيطلعوا كل سنة، مش واحدة من الاتنين.'], ['ممكن عميل يبقى في القايمتين؟', 'أيوه، لو من أعلى 10 ومشترياته عدت 10,000.'], ['واللي مشترياته 10,000 بالظبط؟', 'مفيش عملة دهب، لأن النص بيقول <b>عدت</b> (exceeded).']] : [['Why 10 in one list and * in the other?', 'Gifts go to <b>exactly 10 customers</b>. The number of gold coin winners is not known; it may be zero.'], ['Why + in winner-list and not [ , ]?', 'Because <b>both lists</b> are printed every year, not one of them.'], ['Can one customer be in both lists?', 'Yes: one of the top 10 whose total also exceeded 10,000.'], ['And a total of exactly 10,000?', 'No gold coin: the text says <b>exceeded</b>.']]} />`),
        pg(t('Guidelines and errors', 'القواعد والأخطاء'),
          h1('Three guidelines', 'تلات قواعد'),
          ol(['The context diagram should represent the system as a <b>single bubble with the noun name</b>', 'All <b>external entities appear only in the context diagram</b>', 'Each bubble should be decomposed to <b>between 3 and 7 bubbles</b>'], ['الـ context <b>دايرة واحدة واسمها noun</b>', 'الـ <b>external entities تظهر في الـ context بس</b>', 'كل دايرة تتفك لعدد <b>من 3 لـ 7 دواير</b>']),
          two(['Noun', 'The one bubble of the context: Tic-Tac-Toe Software, supermarket software.', 'دايرة الـ context بس، زي supermarket software.'], ['Verb', 'The bubbles of the next levels: validate-move, register-sales.', 'دواير المستويات اللي بعدها، زي validate-move و register-sales.']),
          watch('The RMS slide breaks the first rule: its context bubble is called <b>Compute-RMS</b>. The older slides call it <b>rms calculator</b>.', 'سلايد الـ RMS مخالفة أول قاعدة ومسمية دايرة الـ context <b>Compute-RMS</b>. السلايدات الأقدم مسمياها <b>rms calculator</b>.')),
        pg(null, h1('Nine commonly made errors', 'تسع أخطاء شائعة'),
          ol(['<b>Unbalanced</b> DFDs', 'Forgetting to mention the <b>names of the data flows</b>', '<b>Unrepresented</b> functions or data', '<b>External entities</b> appearing at higher level DFDs', 'Trying to represent <b>control aspects</b>', 'Context diagram having <b>more than one bubble</b>', 'A bubble decomposed into <b>too many</b> bubbles in the next level', 'Terminating decomposition <b>too early</b>', '<b>Nouns</b> used in naming bubbles'],
            ['رسمة <b>مش balanced</b>', 'نسيان <b>أسماء الـ data flows</b>', 'وظيفة أو داتا <b>مش مرسومة</b>', 'الـ <b>external entity</b> ظاهرة في المستويات اللي بعد الـ context', 'محاولة رسم <b>control</b>', 'الـ context فيه <b>أكتر من دايرة</b>', 'دايرة اتفكت لعدد <b>كبير قوي</b>', 'وقفنا التقسيم <b>بدري</b>', 'تسمية الدواير بـ <b>nouns</b>']),
          grow(), small('"Higher level" means a bigger level <b>number</b>: 1, 2, 3, after the context diagram.', 'كلمة higher level هنا يعني <b>رقم</b> أكبر: 1 و 2 و 3، بعد الـ context.')),
        pg(t('Find the errors', 'طلّع الغلط'), fig('se-6-find1', 'Figure 1: two things', 'الرسمة الأولى: حاجتين')),
        pg(null, h2('Figure 1, explained ‡', 'شرح الرسمة الأولى ‡'),
          ol(['The arrow from Check number to Generate Error <b>has no name</b>. Every data flow needs one.', 'The figure tries to show <b>control</b>: this bubble or that one, by a condition. A DFD does not represent that.'], ['السهم من Check number لـ Generate Error <b>مالوش اسم</b>. كل data flow لازم له اسم.', 'الرسمة بتحاول توضح <b>control</b>: الدايرة دي أو التانية حسب شرط. والـ DFD مش بيرسم كده.']),
          h2('Your turn: a bigger figure', 'دورك: رسمة أكبر'),
          small('Three bubbles (Process-order 0.2, Handle-query 0.3, Handle-indent-request 0.4) and four stores (inventory, Item-file, Sales-statistics, pending-order). The slide says: <b>find 4 errors</b>. It prints no answer.', 'تلات دواير: ' + D('Process-order 0.2') + ' و ' + D('Handle-query 0.3') + ' و ' + D('Handle-indent-request 0.4') + '. وأربع stores: ' + D('inventory, Item-file') + ' و ' + D('Sales-statistics, pending-order') + '. السلايد بتقول <b>طلّع 4 غلطات</b> ومش كاتبة الحل.'),
          brain('Two rules are enough: data moves only through a process, and a process has something in and something out.', 'قاعدتين يكفوك: الداتا بتتحرك عن طريق process بس، وكل process ليها داخل وخارج.')),
        pg(null, fig('se-6-find4', 'Figure 2: four errors', 'الرسمة التانية: أربع غلطات')),
        pg(null, h2('Our four errors ‡', 'الأربع غلطات عندنا ‡'),
          ol(['<b>item</b> goes from outside <b>directly into the store</b> inventory: data must pass through a process.', 'An arrow goes from the store inventory <b>to the store</b> Item-file, with no process between them.', '<b>Handle-query 0.3</b> has only inputs: <b>statistics</b> is the answer to the query and must go out.', '<b>Handle-indent-request 0.4</b> has only inputs and gives no output.'], ['الـ <b>item</b> داخل من بره <b>على الـ store على طول</b>، ولازم يعدّي على process.', 'فيه سهم من store الـ inventory <b>لـ store تاني</b> هو Item-file، ومفيش process بينهم.', 'الدايرة <b>Handle-query 0.3</b> كله داخل لها. الـ <b>statistics</b> هي الرد على الـ query ولازم تخرج.', 'الدايرة <b>Handle-indent-request 0.4</b> كله داخل لها ومفيش منها خارج.']),
          small('<b>Also visible:</b> no arrow brings the order into Process-order, and there is no bubble 0.1.', '<b>وكمان</b>: مفيش سهم بيدخّل الطلب لـ Process-order، ومفيش دايرة 0.1.'),
          grow(), hand('If your four are different, name the rule that each one breaks.', 'لو الأربعة بتوعك مختلفين، قول كل واحدة كسرت أنهي قاعدة.')),

        pg(t('Shortcomings of the DFD', 'عيوب الـ DFD'),
          html`<${Interview} title=${t('An honest talk with a DFD', 'كلام بصراحة مع الـ DFD')} sub=${t('Four shortcomings, in its own words', 'أربع عيوب على لسانه')} lines=${A ? [['إحنا', 'الناس بتقول إنك مش دقيق.'], ['الـ DFD', 'فعلا. وظيفة الدايرة بتتعرف <b>من اسمها</b>، والاسم القصير ممكن <b>ميقولش كل حاجة</b> (imprecise).'], ['إحنا', 'مين بييجي الأول؟'], ['الـ DFD', '<b>الـ control مش متعرف عندي</b>: مش بقول ترتيب الـ inputs ولا الـ outputs.'], ['إحنا', 'نقف عند أنهي مستوى؟'], ['الـ DFD', 'ده <b>رأي شخصي</b> (subjective)، راجع لاختيار الـ analyst.'], ['إحنا', 'طب نقسم الوظيفة إزاي؟'], ['الـ DFD', '<b>معنديش إرشاد محدد</b>. استخدم حكمك إنت.']] : [['Us', 'People say you are imprecise.'], ['DFD', 'True. A bubble\'s function is judged <b>from its label</b>, and a short label <b>may not capture the entire functionality</b>.'], ['Us', 'Which input comes first?'], ['DFD', '<b>Control aspects are not defined</b>: I do not specify the order in which inputs are consumed and outputs are produced.'], ['Us', 'At which level do we stop?'], ['DFD', 'Highly <b>subjective</b>: it depends on the choice and judgment of the analyst.'], ['Us', 'And how do we split a function?'], ['DFD', 'I give <b>no specific guidance</b> how to decompose it into its sub-functions. Use your judgment.']]} />`,
          small('<b>DFD tools.</b> Commercial: Visio, Smartdraw (30 day free trial), Edraw, Creately, Visual analyst. Free: Dia (GNU open source).', '<b>أدوات الرسم.</b> المدفوع: ' + D('Visio, Smartdraw, Edraw') + ' و ' + D('Creately, Visual analyst') + ' (والـ Smartdraw ليه تجربة 30 يوم). المجاني: ' + D('Dia (GNU open source)') + '.')),
        pg(t('The older lab', 'السكشن الأقدم'),
          h1('Older lab 5: ATM', 'سكشن 5 الأقدم: الـ ATM'),
          small('<b>0-level:</b> the system as a single process with its external entities. <b>1-level:</b> decomposed into multiple processes. <b>2-level:</b> one step deeper into parts of the 1-level.', 'الـ <b>level 0</b>: السيستم process واحد ومعاه الـ entities. والـ <b>level 1</b>: نفكه لكذا process. والـ <b>level 2</b>: نتعمق خطوة في أجزاء من الـ level 1.'),
          small('<b>ATM level 0:</b> Customer sends cust-info and gets service; System clock sends date/time; receipt details go to the printer.', '<b>الـ ATM في level 0</b>: العميل بيبعت cust-info وياخد service، والـ System clock بيبعت الوقت، والـ receipt details بتروح للـ printer.'),
          tb('1fr 1.15fr 1.15fr', [['Level 1', 'In', 'Out'], ['1.0 Verify Customer ID', 'ATM card no; PIN; lost-stolen_list', 'prompts; log-in_info'], ['3.0 Process Transaction', 'requested transaction; balance_limit', 'service; transaction data (also to the Printer)'], ['4.0 Perform Accounting', 'time/date', 'account_details (also to the Printer)']], { ltr: true }),
          small('One store: <b>Database</b>.', 'فيه store واحد: <b>Database</b>.')),
        pg(null, watch('The lab draws the entities <b>again at level 1</b> and numbers 1.0, 3.0, 4.0 (no 2.0). It has no level 2 drawing. In the exam follow the <b>lecture</b>: entities only in the context diagram, numbers 0.1, 0.2.', 'السكشن راسم الـ entities <b>تاني في الـ level 1</b>، ومرقّم 1.0 و 3.0 و 4.0 ومفيش 2.0، ومفيهوش رسمة level 2. في الامتحان امشي على <b>المحاضرة</b>: الـ entities في الـ context بس، والترقيم 0.1 و 0.2.'),
          h2('Try it: Library System', 'جرب: سيستم مكتبة'),
          small('Draw the context diagram. Three entities:', 'ارسم الـ context. عندك تلات entities:'),
          tb('74px 1.2fr 1fr', [['Entity', 'Sends', 'Gets'], ['Member', 'request for a book, return book, member id and password, log out', 'issue book, correct'], ['Visitor', 'request book, return book', 'visitor detail, issue book to read'], ['User (Librarian)', 'user_id/password, member detail', 'correct, access right']], { ltr: true })),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ design بيحوّل "إيه" لـ "إزاي". مستوياته: data ثم architectural ثم high-level ثم detailed.', 'جوه الـ module يبقى <b>cohesion</b> وعايزينه عالي. بين الـ modules يبقى <b>coupling</b> وعايزينه واطي.', 'من الصفر: top-down. من سيستم موجود: bottom-up.', 'الـ DFD داتا بس: entity و process و store و flow. مفيش control.', 'الـ context دايرة واحدة رقمها 0، وبعدها 0.1 و 0.2.', 'الـ <b>balancing</b>: الداخل والخارج هو هو في المستوى اللي بعده.', 'الـ dictionary: زائد يعني تركيب، والمربعة اختيار، والعادية اختياري، والمعقوفة تكرار.', 'الداتا بتوصل للـ store عن طريق process بس ‡.'] : ['Design turns "what" into "how". Levels: data, architectural, high-level, detailed.', 'Inside a module: <b>cohesion</b>, high. Between modules: <b>coupling</b>, low.', 'From scratch: top-down. From an existing system: bottom-up.', 'A DFD shows data only: entity, process, store, flow. No control.', 'Context = one bubble, number 0. Then 0.1, 0.2, and x.1, x.2.', '<b>Balancing:</b> the same data in and out at the next level.', 'Dictionary: + made of, [ , ] one of, ( ) optional, { } repeated.', 'Data reaches a store only through a process ‡.']} />`),
        pg(null, html`<div className="hf-end">
            <${H1}>${t('Everything balances.', 'كله balanced.')}</${H1}>
            <${P}>${t('Lecture in, knowledge out. Check that nothing got lost on the way.', 'دخلت محاضرة وخرجت معلومة. اتأكد إن مفيش حاجة ضاعت في السكة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
