// Head First chapter for Business Administration Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The Process of Decision Making: decision and scope, the six elements, programmed / non-programmed, intuition and reasoned judgment, the classical and administrative models,
// the six steps, the three conditions, the tools (probability, decision tree, break-even), materials management, MRP / EOQ / JIT, and the Harley-Davidson case.
// Every fact comes from the lecture's notes; analogies, scenarios and numbers marked "ours" are ours. No past exam has a question from this chapter, so every question here is labelled practice.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ba8')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba8';
    s.textContent = `
.hfb .hf-ba8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ba8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba8-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba8-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ba8-two p{ line-height:1.52; }
.hfb .hf-ba8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b8; }
.hfb .hf-ba8-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b8; }
.hfb .hf-ba8-ol li::before{ content:counter(b8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba8-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ba8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba8-tabs{ display:flex; gap:4px; }
.hfb .hf-ba8-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba8-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba8-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba8-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba8-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba8-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ba8-pick{ display:grid; gap:4px; }
.hfb .hf-ba8-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba8-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba8-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba8-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ba8-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ba8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ba8-cond{ display:grid; gap:7px; }
.hfb .hf-ba8-cond > div{ display:grid; grid-template-columns:96px minmax(0,1fr); gap:10px; align-items:center; border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--paper); }
.hfb .hf-ba8-cond b.t{ display:block; font:800 14.5px/1.2 var(--body); color:var(--hf-k); } .hfb .hf-ba8-cond p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-ba8-cond p{ line-height:1.55; }
.hfb .hf-ba8-cond .g{ display:flex; height:34px; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; }
.hfb .hf-ba8-cond .g i{ display:grid; place-items:center; font:800 13.5px/1 var(--body); font-style:normal; color:var(--ink); } .hfb .hf-ba8-cond .g i.a{ background:color-mix(in srgb, var(--hf-k) 38%, var(--paper)); } .hfb .hf-ba8-cond .g i.b{ background:var(--hf-grey); }
.hfb .hf-ba8-scn.s{ min-height:58px; }
`;
    document.head.appendChild(s);
  }

  // Pick the right name for each scenario (our own scenarios)
  function Game({ id, opts, scn, min }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scn[k], p = pick[k], right = scn.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba8-game hf-in">
      <div className="hf-ba8-tabs" dir="ltr" role="group" aria-label="Scenarios">${scn.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scenario ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba8-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba8-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba8-fb">${p == null ? (ar ? 'اختار الاسم الصح للموقف ده.' : 'Pick the right name for this scenario.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scn.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scn.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scn.length}</bdi></span>`}</div></div>`;
  }
  const IDEAS = ['Intuition', 'Reasoned judgment', 'Bounded rationality', 'Ambiguous information', 'Optimum decision'];
  const IDEA_SCN = [
    { a: 3, en: 'A report says "sales are changing". One manager reads growth, another reads decline.', ar: 'تقرير بيقول إن المبيعات بتتغير. مدير فهم إنها بتزيد، ومدير تاني فهم إنها بتقل.', w: 'the information can be interpreted in multiple and often conflicting ways.', wa: 'نفس المعلومة اتفهمت بطريقتين عكس بعض.' },
    { a: 0, en: 'The owner signs on the spot: "I just feel this place will work."', ar: 'صاحب المحل مضى في ساعتها وقال: حاسس إن المكان ده هينجح.', w: 'feelings and hunches, little effort, an on-the-spot decision.', wa: 'إحساس من غير مجهود ولا جمع معلومات، والقرار طلع في ساعتها.' },
    { a: 2, en: 'All the data is on the desk, but 300 pages are more than one mind can process.', ar: 'كل البيانات على المكتب، بس 300 صفحة أكتر من اللي عقل واحد يعالجه.', w: 'cognitive limitations constrain the ability to process information.', wa: 'دي حدود في التفكير بتقيد القدرة على معالجة المعلومات.' },
    { a: 1, en: 'She spends two weeks gathering data, generates four options, and evaluates each one.', ar: 'المديرة قعدت أسبوعين تجمع بيانات، وطلّعت أربع بدائل، وقيّمت كل واحد.', w: 'time, effort, careful information gathering, and evaluation.', wa: 'فيه وقت ومجهود وجمع معلومات وتقييم للبدائل.' },
    { a: 4, en: 'The most appropriate decision possible for the most desirable future consequences.', ar: 'أنسب قرار ممكن، في ضوء أفضل نتايج مستقبلية للمنظمة.', w: 'this is the aim of the classical model.', wa: 'ده اللي الـ classical model عايز يوصل له.' }
  ];
  const COND = ['Complete certainty', 'Complete uncertainty', 'Risk condition'];
  const COND_SCN = [
    { a: 0, en: 'A bank deposit with a fixed return.', ar: 'وديعة في البنك بعائد ثابت.', w: 'the decision maker knows the result.', wa: 'متخذ القرار عارف النتيجة.' },
    { a: 2, en: 'Past sales let you estimate a 70% chance of success.', ar: 'من المبيعات القديمة تقدر تقول إن احتمال النجاح 70 في المية.', w: 'there is only enough information to estimate the result.', wa: 'المعلومات تكفي بس إنه يقدّر النتيجة.' },
    { a: 1, en: 'A completely new product, with no data at all.', ar: 'منتج جديد خالص، ومن غير أي بيانات.', w: 'the decision maker has no idea about the result.', wa: 'مفيش أي فكرة عن النتيجة.' },
    { a: 2, en: 'The manager uses probability theory, because he is not sure of the outcomes.', ar: 'المدير استخدم نظرية الاحتمالات لأنه مش متأكد من النتايج.', w: 'the book uses probability theory in risk situations.', wa: 'الكتاب قال إن نظرية الاحتمالات بتستخدم في مواقف المخاطرة.' }
  ];

  // Tap the six steps of figure (25) in order
  const STEP = ['Recognize the need for a decision', 'Generate alternatives', 'Assess alternatives', 'Choose among alternatives', 'Implement the chosen alternative', 'Learn from feedback'], SHOWN = [3, 0, 5, 2, 4, 1];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 6, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-ba8-game hf-in">
      <div className="hf-ba8-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (at >= 0) setSeq(seq.filter(x => x !== j)); else if (!full) setSeq(seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${STEP[j]}</button>`; })}</div>
      <p className="hf-ba8-fb">${!full ? (ar ? 'اضغط على الخطوات بالترتيب. لو غلطت اضغط على الخطوة تاني.' : 'Tap the steps in order. Tap a step again to take it back.') : good ? (ar ? 'تمام! والاختيار هو الرابعة، مش الأخيرة.' : 'Exactly. And choosing is number 4, not the last one.') : (ar ? 'مش مظبوط. افتكر: نطلّع البدائل قبل ما نقيّمها، ونقيّمها قبل ما نختار.' : 'Not quite. Generate before you assess, and assess before you choose.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ba[8] = {
    title: 'The Process of Decision Making', kicker: 'Chapter 8', run: 'decision making',
    ar: { title: 'عملية اتخاذ القرار', kicker: 'الفصل 8', run: 'اتخاذ القرار' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[8]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // practice questions of the lecture (none of them was asked in an exam)
      const pq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const PQ = ({ children }) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${children}</${Box}>`;
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ba8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-ba8-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba8-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('What have you decided since you woke up? Which of those decisions did you really <b>think</b> about, and which ones happened almost by themselves?', 'خدت قرارات إيه من ساعة ما صحيت؟ أنهي واحد <b>فكّرت</b> فيه فعلًا، وأنهي واحد حصل لوحده تقريبًا؟')}</${Box}>
          <${P} small=${true}>${X('Managers have the same two kinds. This chapter gives them names, then shows how to make the hard kind well.', 'المديرين عندهم نفس النوعين. الفصل ده هيدّيهم أسماء، وبعدها يورّيك إزاي تاخد النوع الصعب صح.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are easy mistakes.', '<b>خلّي بالك!</b> دي غلطات سهل تقع فيها.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This sign marks a point that is ours, or a correction of the book.', 'العلامة دي معناها إن النقطة من عندنا، أو تصحيح لحاجة في الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>Decision Making` : html`Chapter eight<br/>Decision Making`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('So, What Will You Choose?', 'ها، هتختار إيه؟')}</${H1}></div>
          <${Talk} who="mgr">${X('Customers are leaving, two suppliers want an answer, and someone asks who orders the printer paper.', 'العملاء بيمشوا، واتنين موردين مستنيين رد، وفيه حد بيسأل مين يطلب ورق الطباعة.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Three decisions. They do <b>not</b> deserve the same effort.', 'دول تلات قرارات، و <b>مش</b> كلهم يستاهلوا نفس المجهود.')}</${Talk}>
          <${P}>${X('In this chapter: what a decision is, <b>two types</b>, <b>two models</b>, <b>six steps</b>, <b>three conditions</b>, <b>three tools</b>, and materials management.', 'في الفصل ده: يعني إيه قرار، و <b>نوعين</b>، و <b>موديلين</b>، و <b>ست خطوات</b>، و <b>تلات ظروف</b>، و <b>تلات أدوات</b>، وإدارة المواد.')}</${P}>`, t('Is it in the exam?', 'هو داخل الامتحان؟')),

        page(html`
          <${H2}>${t('An honest word about the exam', 'كلمة صريحة عن الامتحان')}</${H2}>
          <${Box} kind="relax">${S('This is chapter 8 of the course book only (pages 312 to 344). It has no slides, it is not a topic of the course specification, and <b>no question in the past papers we have</b> (finals 2022/23, 2023/24, 2024/25) comes from it.', 'ده الفصل التامن في كتاب المادة بس (صفحات <bdi dir="ltr">312-344</bdi>). مالوش سلايدز، ومش في توصيف المادة، و <b>مفيش ولا سؤال منه في الامتحانات اللي معانا</b> (فاينل <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2023/24</bdi> و <bdi dir="ltr">2024/25</bdi>).')}</${Box}>
          <${P} small=${true}>${X('One page of the 2022/23 final is missing, so we cannot speak for that page. And the book lists "apply the process of decision making" in its course objectives, so it <b>can</b> be asked.', 'فيه صفحة ناقصة من فاينل <bdi dir="ltr">2022/23</bdi>، فمش هنقدر نحكم عليها. والكتاب حاطط تطبيق خطوات القرار ضمن أهداف المادة، يعني <b>وارد</b> تتسأل.')}</${P}>
          <${P} small=${true}>${X('So study it <b>last</b>, after Lectures 1 to 7, unless the doctors say it is included.', 'يبقى ذاكره <b>آخر حاجة</b> بعد المحاضرات من 1 لـ 7، إلا لو الدكاترة قالوا إنه داخل.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Modern Management Challenges</b> is printed inside this chapter (pages 335 to 342), but it is taught <b>and examined</b> in <b>Lecture 1</b>. Do not skip it there.', 'موضوع <b>Modern Management Challenges</b> مطبوع جوه الفصل ده (صفحات <bdi dir="ltr">335-342</bdi>)، بس بيتشرح <b>وبيتسأل</b> في <b>المحاضرة الأولى</b>. متفوّتوش هناك.')}</${Box}>`),

        page(html`
          <${H1}>${t('Why decisions matter', 'ليه القرارات مهمة؟')}</${H1}>
          <${P} small=${true}>${X('Decision making can have a <b>profound influence on organizational effectiveness</b>. Decisions made at <b>all levels</b>, in large and small companies, can have a dramatic impact on:', 'القرار بيأثر جامد على <b>فعالية المنظمة</b>. القرارات في <b>كل المستويات</b>، في الشركات الكبيرة والصغيرة، بتأثر على:')}</${P}>
          <${UL} items=${A ? ['<b>نمو الشركة</b> وازدهارها', '<b>مصلحة</b> الموظفين والعملاء وباقي أصحاب المصلحة (stakeholders)'] : ['the <b>growth and prosperity</b> of the company', 'the <b>well-being</b> of employees, customers, and other stakeholders']} />
          <${Hand} red=${true}>${t('and yet they are fraught with uncertainty', 'ومع كده مليانة uncertainty')}</${Hand}>
          <${P} small=${true}>${X('Fraught with uncertainty means full of things we cannot know in advance. That is why they can be so difficult to make.', 'يعني مليانة حاجات مش هتعرفها مقدمًا. وعشان كده ممكن تبقى صعبة جدًا.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('<b>By the end</b> you can: identify the process, compare programmed and non-programmed decisions, explain the two models, determine the steps, conditions, and tools, outline the importance of materials management, and discuss some modern management challenges (Lecture 1).', '<b>في الآخر</b> هتقدر: تعرف عملية القرار، وتقارن بين النوعين، وتشرح الموديلين، وتحدد الخطوات والظروف والأدوات، وتوضح أهمية إدارة المواد، وتناقش التحديات الحديثة (من المحاضرة الأولى).')}</${P}>`, t('What is a decision?', 'يعني إيه قرار؟')),

        page(html`
          <${H1}>${t('What is a decision?', 'يعني إيه قرار؟')}</${H1}>
          <${Def}>${X('<b>Decision:</b> a choice that has been made between <b>two or more available alternatives</b>.', 'القرار: اختيار بين <b>بديلين متاحين أو أكتر</b>.<span class="ltr">"a choice that has been made between two or more available alternatives"</span>')}</${Def}>
          <${Talk} who="dev">${X('There is only one bus to college. Did I decide to take it?', 'مفيش غير أتوبيس واحد للكلية. كده أنا خدت قرار إني أركبه؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('No. With <b>one possible action</b> there is no decision to make.', 'لأ. لو قدامك <b>حاجة واحدة بس</b> يبقى مفيش قرار أصلًا.')}</${Talk}>
          <${P} small=${true}>${X('Decision making is involved in <b>all</b> the management functions: planning, organizing, staffing, directing, and controlling.', 'اتخاذ القرار داخل في <b>كل</b> وظائف الإدارة: التخطيط والتنظيم والـ staffing والتوجيه والرقابة.')}</${P}>
          <${Grow} />
          <${Def}>${X('<b>Scope of decisions:</b> the <b>proportion of the total management system</b> that a particular decision will affect.', 'الـ <b>scope</b> بتاع القرار: <b>نسبة النظام الإداري كله</b> اللي القرار ده هيأثر عليها.<span class="ltr">"the proportion of the total management system that a particular decision will affect"</span>')}</${Def}>`),

        page(html`<${Fig} name="ba-dec-scope" head=${t('The broader the scope, the higher the manager', 'كل ما القرار يوسع، مستوى المدير يعلى')} />`),

        page(html`<${PQ}>${pq('p-def', /a decision is:/)}<${Gap} h=${10} />${pq('p-scope', /broader the scope/)}</${PQ}>`),

        page(html`
          <${H1}>${t('The six elements', 'العناصر الستة')}</${H1}>
          <${P} small=${true}>${X('Every <b>decision making situation</b> has six main elements. Keep the order of the book.', 'أي <b>موقف قرار</b> فيه ست عناصر أساسية. احفظهم بترتيب الكتاب.')}</${P}>
          <${TB} cols="1fr 1.35fr" head=${true} rows=${A ? [['العنصر', 'معناه'], ['1. State of the nature', 'البيئة الداخلية والخارجية بتأثر على القرارات'], ['2. The decision makers', 'المثالي بيستخدم كل مواهبه، وبيعمل بحث وحكم سليم'], ['3. Goals to be served', 'غالبًا أهداف المنظمة'], ['4. Relevant alternatives', 'بدائل ينفع تتنفذ وتحل المشكلة'], ['5. Ordering of alternatives', 'ترتيبها من الأقل للأكتر تفضيلًا'], ['6. Choice of alternatives', 'اختيار اللي يحقق أكبر عائد للمنظمة على المدى الطويل']] : [['Element', 'What the book says'], ['1. State of the nature', 'Internal and external environment of the decision maker affects his decisions'], ['2. The decision makers', 'Ideal ones try to use all of their talents and make research and sound judgment'], ['3. Goals to be served', 'Often organizational objectives'], ['4. Relevant alternatives', 'Feasible for implementation and for solving problems'], ['5. Ordering of alternatives', 'Rank from the least to most desirable'], ['6. Choice of alternatives', 'Choose those that maximize long-term return for the organization']]} />
          <${Grow} />
          <${Hand}>${t('Our story: the world, me, my goal, my options, ranked, picked.', 'حكاية من عندنا: الدنيا، وأنا، وهدفي، واختياراتي، رتّبتها، واخترت.')}</${Hand}>`, t('The six elements', 'العناصر الستة')),

        page(html`
          <${H2}>${t('Who is who?', 'مين فيهم؟')}</${H2}>
          <${P} small=${true}>${X('One restaurant owner, six moments (ours). Tap an element, then its moment.', 'صاحب مطعم واحد وست مواقف (من عندنا). اضغط على العنصر وبعدها الموقف بتاعه.')}</${P}>
          <${Match} id="elem" left=${['State of the nature', 'The decision makers', 'Goals to be served', 'Relevant alternatives', 'Ordering of alternatives', 'Choice of alternatives']} right=${A ? ['عايز المطعم يكبر', 'شال أي مكان مش هيقدر يدفع إيجاره', 'منافس جديد فتح في نفس الشارع', 'رتّب الأماكن من الأقل للأحسن', 'خد المكان اللي عائده أكبر على المدى الطويل', 'صاحب المطعم بيسأل ويبحث ويفكر كويس'] : ['He wants the restaurant to grow', 'He removes places whose rent he cannot pay', 'A new competitor opened in the same street', 'He lists the places from worst to best', 'He takes the place with the best long-term return', 'The owner does his research and uses sound judgment']} answer=${[2, 5, 0, 1, 3, 4]} />`),

        page(html`
          <${H2}>${t('A stream of decisions', 'سلسلة قرارات مبتخلصش')}</${H2}>
          <${P} small=${true}>${X('Every time managers act to plan, organize, direct, or control, they make a <b>stream of decisions</b>. The book\'s example: <b>opening a new restaurant</b>. Where to locate it? What kinds of food? Which people to employ?', 'كل ما المدير يخطط أو ينظم أو يوجه أو يراقب بياخد <b>سلسلة قرارات</b>. مثال الكتاب: <b>فتح مطعم جديد</b>. مكانه فين؟ وأكله نوعه إيه؟ ونشغّل مين؟')}</${P}>
          <${P} small=${true}>${X('One of a manager\'s main tasks is to manage the <b>organizational environment</b>. Opportunities and threats come from the <b>external</b> environment, and also arise <b>inside</b>, while using organizational resources.', 'من أهم شغل المدير إنه يدير <b>بيئة المنظمة</b>. الفرص والتهديدات بتيجي من <b>بره</b>، وبتظهر كمان من <b>جوه</b> وإحنا بنستخدم الموارد.')}</${P}>
          <${Def}>${X('<b>Decision making:</b> the process by which managers <b>respond to the opportunities and threats</b> that confront them by <b>analyzing the options</b> and <b>making determinations, or decisions,</b> about specific organizational <b>goals and courses of action</b>.', 'اتخاذ القرار: العملية اللي المديرين <b>بيردوا بيها على الفرص والتهديدات</b>، بإنهم <b>يحللوا الاختيارات</b> و <b>ياخدوا قرارات</b> بخصوص <b>أهداف المنظمة وطرق العمل</b>.<span class="ltr">"respond to the opportunities and threats that confront them by analyzing the options and making determinations, or decisions, about specific organizational goals and courses of action"</span>')}</${Def}>
          <${Grow} />
          <${P} small=${true}>${X('<b>Good decisions</b> select appropriate goals and courses of action, and <b>increase</b> performance. <b>Bad decisions</b> result in <b>lower</b> performance.', 'القرار <b>الكويس</b> بيختار أهداف وطرق عمل مناسبة و <b>بيزوّد</b> الأداء. والقرار <b>الوحش</b> <b>بيقلله</b>.')}</${P}>`, t('The nature of decision making', 'طبيعة القرارات')),

        page(html`
          <${H1}>${t('Type 1: programmed', 'النوع الأول: programmed')}</${H1}>
          <${Def}>${X('<b>Programmed decision making:</b> a <b>routine, virtually automatic</b> process. These decisions have been made <b>so many times in the past</b> that managers have developed <b>rules or guidelines</b> to be applied when certain situations inevitably occur.', 'الـ <b>programmed</b>: عملية <b>روتينية وتقريبًا أوتوماتيك</b>. القرار اتاخد <b>مرات كتير قبل كده</b> لحد ما بقى له <b>قواعد جاهزة</b>.<span class="ltr">"a routine, virtually automatic process"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Why the name?</b> No new judgment each time: managers rely on <b>long-established decision rules</b>.', '<b>ليه الاسم ده؟</b> المدير مش محتاج يفكر من الأول كل مرة، بيمشي على <b>قواعد ثابتة من زمان</b>.')}</${P}>
          <${P} small=${true}>${X('<b>When?</b> When managers <b>have the information they need</b> to create rules that will guide decision making.', '<b>إمتى؟</b> لما يكون عند المديرين <b>المعلومات اللي محتاجينها</b> عشان يعملوا القواعد.')}</${P}>
          <${P} small=${true}>${X('<b>Book examples:</b> how much inventory to hold, when to pay bills or bill customers, when to order materials and supplies. Most <b>day-to-day</b> running is programmed.', '<b>أمثلة الكتاب:</b> نخزّن قد إيه، وندفع الفواتير إمتى، ونبعت فواتير للعملاء إمتى، ونطلب المواد إمتى. معظم الشغل <b>اليومي</b> من النوع ده.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Rules can specify how a worker performs a task, and the quality that raw materials must meet to be <b>acceptable</b> ‡. The book prints "accusable": a typing mistake.', 'القواعد ممكن تحدد العامل يعمل المهمة إزاي، وجودة المواد الخام عشان تبقى <b>acceptable</b> ‡. الكتاب كاتبها accusable، ودي غلطة طباعة.')}</${Box}>`, t('Programmed decisions', 'القرارات الـ programmed')),

        page(html`
          <${H1}>${t('Type 2: non-programmed', 'النوع التاني: non-programmed')}</${H1}>
          <${Def}>${X('<b>Non-programmed decision making</b> is required for <b>non-routine</b> decisions, made in response to <b>unusual or novel</b> opportunities and threats, when there are <b>no ready-made decision rules</b> to apply.', 'الـ <b>non-programmed</b>: للقرارات <b>غير الروتينية</b>، رد على فرص أو تهديدات <b>غريبة أو جديدة</b>، ومفيش <b>قواعد جاهزة</b> نطبقها.<span class="ltr">"non-routine", "unusual or novel", "no ready-made decision rules"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Why no rules?</b> The situation is unexpected or uncertain, and managers <b>lack the information</b> to develop rules. They may not be certain an action leads to the desired outcome, or even be clear about what they are trying to achieve.', '<b>ليه مفيش قواعد؟</b> الموقف مفاجئ أو مش مؤكد، و <b>المعلومات ناقصة</b>. ممكن المدير ميكونش متأكد إن التصرف هيجيب النتيجة، أو حتى مش واضح له هو عايز إيه.')}</${P}>
          <${P} small=${true}>${X('<b>Book examples:</b> invest in a new kind of technology, develop a new kind of product, enter a new market, expand internationally, or start a new business.', '<b>أمثلة الكتاب:</b> تستثمر في تكنولوجيا جديدة، أو تطوّر منتج جديد، أو تدخل سوق جديد، أو تتوسع دوليًا، أو تبدأ بيزنس جديد.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('the likelihood of error is much greater here', 'احتمال الغلط هنا أكبر بكتير')}</${Hand}>`, t('Non-programmed decisions', 'القرارات الـ non-programmed')),

        page(html`<${Fig} name="ba-rule-or-not" head=${t('One question: is there a rule?', 'سؤال واحد: فيه قاعدة جاهزة؟')} />`),

        page(html`
          <${H2}>${t('No rule? Two ways out', 'مفيش قاعدة؟ قدامك طريقين')}</${H2}>
          <${Two} a=${['Intuition', t('<b>Feelings, beliefs, and hunches</b> that come readily to mind, require little effort and information gathering, and result in <b>on-the-spot</b> decisions.', 'ده <b>مشاعر ومعتقدات وإحساس</b> بييجي على طول، من غير مجهود ولا جمع معلومات كتير، والقرار بيطلع <b>في ساعتها</b>.')]} b=${['Reasoned judgment', t('A decision that takes <b>time and effort</b>: careful information gathering, generation of alternatives, and evaluation of these alternatives.', 'ده قرار بياخد <b>وقت ومجهود</b>: جمع معلومات كويس، وتوليد بدائل، وتقييمها.')]} />
          <${P} small=${true}>${X('Reasoned judgment is a <b>more rational</b> process than intuition.', 'الـ reasoned judgment <b>أكتر عقلانية</b> من الـ intuition.')}</${P}>
          <${Talk} who="dice">${X('I have a good feeling about this one!', 'أنا حاسس إن ده هيمشي معانا!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Give me a week, the numbers, and three alternatives.', 'سيبلي أسبوع، والأرقام، وتلات بدائل.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('on the spot = intuition. time and effort = reasoned judgment.', 'في ساعتها يعني intuition، ووقت ومجهود يعني reasoned judgment.')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: which of us runs the company? (the talk is ours, the facts are the book's)", 'كلام الليلة: مين فينا اللي مشغّل الشركة؟ (الحوار من عندنا والمعلومات من الكتاب)')} />
          <${Chat} names=${['Programmed', 'Non-programmed']} lines=${A ? [
            [0, 'أنا اللي مشغّل الشركة كل يوم. فواتير، ومخزون، وطلبات.'], [1, 'وأنا اللي بييجي لما يحصل حاجة <b>محدش شافها قبل كده</b>.'],
            [0, 'عندي <b>قاعدة</b> لكل موقف. مبضيعش وقت.'], [1, 'مفيش قاعدة لدخول سوق جديد. المعلومات ناقصة.'],
            [0, 'طب بتقرر إزاي؟'], [1, 'يا إما <b>intuition</b>، يا إما <b>reasoned judgment</b>.'],
            [0, 'وبتغلط؟'], [1, 'أكتر منك بكتير. بس من غيري مفيش منتج جديد ولا سوق جديد.']
          ] : [
            [0, 'I run the company every day. Bills, inventory, orders.'], [1, 'And I am called when something <b>nobody has seen before</b> happens.'],
            [0, 'I have a <b>rule</b> for each situation. No time lost.'], [1, 'There is no rule for entering a new market. The information is missing.'],
            [0, 'Then how do you decide?'], [1, 'By <b>intuition</b>, or by <b>reasoned judgment</b>.'],
            [0, 'And do you make errors?'], [1, 'Much more often than you. But without me there is no new product and no new market.']
          ]} />`),

        page(html`
          <${H2}>${t('Side by side', 'جنب بعض')}</${H2}>
          <${TB} cols="0.82fr 1fr 1.1fr" head=${true} rows=${A ? [['النقطة', 'Programmed', 'Non-programmed'], ['الطبيعة', 'روتيني وتقريبًا أوتوماتيك', 'مش روتيني'], ['الموقف', 'حصل مرات كتير', 'غريب أو جديد أو مفاجئ أو مش مؤكد'], ['القواعد', 'قواعد ثابتة من زمان', 'مفيش قواعد جاهزة'], ['المعلومات', 'تكفي لعمل قواعد', 'ناقصة ومتكفيش'], ['بنقرر إزاي', 'نطبق القاعدة', 'بالـ intuition أو الـ reasoned judgment'], ['احتمال الغلط', 'أقل', 'أكبر بكتير'], ['أمثلة', 'ندفع الفواتير إمتى، نخزّن قد إيه', 'دخول سوق جديد، بدء بيزنس جديد']] : [['Point', 'Programmed', 'Non-programmed'], ['Nature', 'Routine, virtually automatic', 'Non-routine'], ['Situation', 'Has occurred many times', 'Unusual, novel, unexpected, or uncertain'], ['Rules', 'Long-established rules and guidelines', 'No ready-made decision rules'], ['Information', 'Enough to create rules', 'Managers lack the information to develop rules'], ['How it is decided', 'Apply the rule', 'Intuition or reasoned judgment'], ['Error', 'Lower likelihood', 'Much greater likelihood'], ['Examples', 'When to pay bills, how much inventory to hold', 'Enter a new market, start a new business']]} />
          <${Grow} />
          <${Hand}>${t("This is the book's discussion question 2.", 'ده سؤال المناقشة رقم 2 في الكتاب.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('P = programmed, N = non-programmed.', 'الحروف: P يعني programmed، و N يعني non-programmed.')}</${Box}>
          <${Sort} id="pn" bins=${[['P', 'Programmed'], ['N', 'Non-programmed']]} items=${A ? [
            ['نبعت فواتير للعملاء إمتى', 0], ['نطوّر منتج من نوع جديد', 1], ['المخزون قل عن الحد، فنطلب الكمية المعتادة', 0], ['نتوسع دوليًا', 1], ['نستثمر في تكنولوجيا جديدة', 1], ['ندفع الفواتير إمتى', 0], ['نرد على تهديد محدش شافه قبل كده', 1]
          ] : [
            ['When to bill customers', 0], ['Develop a new kind of product', 1], ['Stock falls below the limit: order the usual quantity', 0], ['Expand internationally', 1], ['Invest in a new kind of technology', 1], ['When to pay bills', 0], ['Respond to a threat nobody has seen before', 1]
          ]} />`),

        page(html`<${PQ}>${pq('p-nat', /Which element of the decision making/)}<${Gap} h=${10} />${pq('p-non', /NON-programmed/)}</${PQ}>`),
        page(html`<${PQ}>${pq('p-paper', /printer paper/)}</${PQ}>`),
        page(html`<${PQ}>${pq('p-int', /Feelings, beliefs, and hunches/)}<${Gap} h=${10} />${pq('p-err', /likelihood of error/)}</${PQ}>`),

        page(html`
          <${H1}>${t('Two models', 'موديلين')}</${H1}>
          <${P} small=${true}>${X('The <b>classical</b> and <b>administrative</b> models reveal many of the assumptions, complexities, and pitfalls that affect decision making. They are <b>just guides</b>: in real life the process is typically <b>not cut-and-dried</b>.', 'الـ <b>classical</b> والـ <b>administrative</b> بيوضحوا الافتراضات والتعقيدات والمشاكل اللي بتأثر على القرار. دول <b>مجرد دليل</b>، لأن العملية في الواقع <b>مش محسومة وواضحة كده</b>.')}</${P}>
          <${Def}>${X('<b>Classical model:</b> one of the earliest models. It is <b>prescriptive</b>: it specifies <b>how decisions should be made</b>.', 'الـ <b>classical model</b>: من أقدم الموديلات. هو <b>prescriptive</b>، يعني بيقول القرار <b>المفروض يتاخد إزاي</b>.<span class="ltr">"specifies how decisions should be made"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Its premise:</b> once managers recognize the need to make a decision, they should be able to generate a <b>complete list of all alternatives and consequences</b>, and make the <b>best choice</b>.', '<b>فكرته الأساسية:</b> أول ما المدير يعرف إن فيه قرار مطلوب، يقدر يعمل <b>قايمة كاملة بكل البدائل ونتايجها</b>، ويختار <b>الأحسن</b>.')}</${P}>
          <${Grow} />
          <${Def}>${X('<b>Optimum decision:</b> the <b>most appropriate decision possible</b> in light of what managers believe to be the <b>most desirable future consequences</b> for the organization.', 'الـ <b>optimum decision</b>: <b>أنسب قرار ممكن</b> في ضوء اللي المديرين شايفينه <b>أفضل نتايج مستقبلية</b> للمنظمة.<span class="ltr">"the most appropriate decision possible"</span>')}</${Def}>`, t('The classical model', 'الـ classical model')),

        page(html`<${Fig} name="ba-classical" head=${t('Figure (24): the classical model', 'شكل (24): الـ classical model')} />`),

        page(html`
          <${H1}>${t('"Real life is not like that"', 'الواقع مش كده خالص')}</${H1}>
          <${P} small=${true}>${X('<b>James March and Herbert Simon</b> disagreed with the assumptions of the classical model:', 'العالمين <b>James March و Herbert Simon</b> اعترضوا على افتراضات الـ classical model:')}</${P}>
          <${UL} items=${A ? ['المديرين في الواقع <b>مش بيوصلوا لكل المعلومات</b> اللي محتاجينها.', 'حتى لو وصلوا لها، كتير منهم <b>معندهمش القدرة الذهنية أو النفسية</b> يستوعبوها ويقيّموها صح.'] : ['Managers <b>do not have access to all the information</b> they need.', 'Even if they had it, many would <b>lack the mental or psychological ability</b> to absorb and evaluate it correctly.']} />
          <${P} small=${true}>${X('Their <b>administrative model</b> explains why decision making is always an <b>inherently uncertain and risky</b> process, and why managers can <b>rarely</b> decide in the way the classical model prescribes. It is based on <b>three concepts</b>:', 'الـ <b>administrative model</b> بتاعهم بيشرح ليه القرار دايمًا <b>فيه عدم تأكد ومخاطرة بطبيعته</b>، وليه المديرين <b>نادرًا</b> ما بيقرروا بطريقة الـ classical. ومبني على <b>تلات مفاهيم</b>:')}</${P}>
          <${OL} items=${A ? ['العقلانية المحدودة: <b>bounded rationality</b>', 'المعلومات الناقصة: <b>incomplete information</b>', 'الاكتفاء بالمقبول: <b>satisfying</b>'] : ['<b>bounded rationality</b>', '<b>incomplete information</b>', '<b>satisfying</b>']} />
          <${Grow} />
          <${Hand}>${t('Limited mind, limited information, so accept what is good enough.', 'عقل محدود، ومعلومات ناقصة، فنرضى بالمقبول.')}</${Hand}>`, t('The administrative model', 'الـ administrative model')),

        page(html`
          <${H2}>${t('Concepts 1 and 2', 'المفهوم الأول والتاني')}</${H2}>
          <${Def}>${X('<b>Bounded rationality:</b> <b>cognitive limitations</b> that constrain one\'s ability to <b>interpret, process, and act on</b> information.', 'الـ <b>bounded rationality</b>: <b>حدود في التفكير</b> بتقيد قدرة الشخص إنه <b>يفهم المعلومات ويعالجها ويتصرف</b> على أساسها.<span class="ltr">"cognitive limitations that constrain one\'s ability to interpret, process, and act on information"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Incomplete information</b>, because of three things:', 'المعلومات <b>ناقصة</b> لتلات أسباب:')}</${P}>
          <${TB} cols="0.8fr 1.4fr" rows=${A ? [['Risk', 'درجة <b>احتمال</b> حدوث النتايج الممكنة لتصرف معين'], ['Uncertainty', 'يعني <b>ماينفعش تتوقع</b> (unpredictability)'], ['Ambiguous information', 'معلومات تتفهم <b>بكذا طريقة</b>، وغالبًا عكس بعض']] : [['Risk', 'the degree of <b>probability</b> that the possible outcomes of a particular course of action will occur'], ['Uncertainty', '<b>unpredictability</b>'], ['Ambiguous information', 'information that can be interpreted in <b>multiple and often conflicting ways</b>']]} />
          <${Grow} />
          <${Box} kind="watch">${S('Bounded rationality is about the <b>person</b>. Incomplete information is about the <b>data</b>.', 'الـ bounded rationality مشكلة في <b>الشخص</b>. أما الـ incomplete information مشكلة في <b>البيانات</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Concept 3: satisfying', 'المفهوم التالت: satisfying')}</${H2}>
          <${Def}>${X('<b>Satisfying:</b> searching for and choosing an <b>acceptable, or satisfactory,</b> response to problems and opportunities, <b>rather than trying to make the best decision</b>.', 'الـ <b>satisfying</b>: تدور على حل <b>مقبول أو مُرضي</b> وتختاره، <b>بدل ما تحاول توصل لأحسن قرار</b>.<span class="ltr">"searching for and choosing an acceptable, or satisfactory, response to problems and opportunities, rather than trying to make the best decision"</span>')}</${Def}>
          <${Talk} who="cust">${X('Fifty suppliers! Which one is the best?', 'خمسين مورد! مين فيهم الأحسن؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('I checked four. The fourth meets my requirements. <b>Done.</b>', 'أنا شفت أربعة، والرابع مناسب لطلباتي. <b>خلاص.</b>')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${S('Write the book\'s word, <b>satisfying</b>, in the exam. Other books spell this term "satisficing" ‡.', 'اكتب كلمة الكتاب <b>satisfying</b> في الامتحان. الكتب التانية بتكتبها satisficing ‡.')}</${Box}>`),

        page(html`<${Fig} name="ba-satisfying" head=${t('Good enough, or the best?', 'مقبول ولا الأحسن؟')} />`),

        page(html`
          <${Interview} title=${t('The Administrative Model, exposed', 'الـ administrative model على المكشوف')} sub=${t("This week's interview (the talk is ours, the facts are the book's)", 'حوار الأسبوع (الكلام من عندنا والمعلومات من الكتاب)')} lines=${A ? [
            ['المذيع', 'بيقولوا إنك متشائم.'], ['الموديل', 'أنا واقعي. القرار دايمًا فيه <b>عدم تأكد ومخاطرة</b>.'],
            ['المذيع', 'والـ classical بيقول اكتب كل البدائل.'], ['الموديل', '<b>كلها</b>؟ مين عنده كل المعلومات؟ ومين يقدر يعالجها؟'],
            ['المذيع', 'يعني بتوصل للقرار الأحسن؟'], ['الموديل', 'لأ، بوصل لقرار <b>مقبول</b>. ده الـ satisfying.'],
            ['المذيع', 'ومين أهلك؟'], ['الموديل', 'العالمين <b>James March و Herbert Simon</b>. و Simon قابلته في المحاضرة التانية: هو و Chester Barnard قالوا إن الإدارة عمومًا <b>عملية اتخاذ قرارات</b> (الكتاب صفحة 117).']
          ] : [
            ['HF', 'People say you are a pessimist.'], ['Model', 'I am a realist. Decisions are always <b>uncertain and risky</b>.'],
            ['HF', 'The classical model says: list all the alternatives.'], ['Model', '<b>All</b> of them? Who has all the information? And who can process it?'],
            ['HF', 'So do you reach the best decision?'], ['Model', 'No, an <b>acceptable</b> one. That is satisfying.'],
            ['HF', 'And who are your parents?'], ['Model', '<b>James March and Herbert Simon</b>. You met Simon in Lecture 2: he and Chester Barnard argued that management in general is a <b>process of decision making</b> (book, page 117).']
          ]} />`),

        page(html`
          <${H2}>${t('Classical against administrative', 'الـ classical قصاد الـ administrative')}</${H2}>
          <${TB} cols="0.78fr 1fr 1.05fr" head=${true} rows=${A ? [['النقطة', 'Classical', 'Administrative'], ['بيعمل إيه', 'بيقول القرار <b>المفروض</b> يتاخد إزاي', 'بيشرح ليه القرار دايمًا فيه عدم تأكد ومخاطرة'], ['المعلومات', 'كلها متاحة', 'ناقصة'], ['قدرة المدير', 'يقدر يعالج كل المعلومات', 'محدودة (bounded rationality)'], ['النتيجة', 'قرار <b>optimum</b> (الأحسن)', 'قرار <b>مقبول ومُرضي</b>'], ['صاحبه', 'من أقدم الموديلات (الكتاب مكتبش اسم)', 'هم James March و Herbert Simon']] : [['Point', 'Classical', 'Administrative'], ['What it does', 'Prescribes how decisions <b>should</b> be made', 'Explains why decisions are always uncertain and risky'], ['Information', 'All of it is available', 'Incomplete'], ['Manager\'s ability', 'Can process all the information', 'Limited by bounded rationality'], ['Result', '<b>Optimum</b> (best) decision', '<b>Satisfactory</b>, acceptable decision'], ['By', 'One of the earliest (no name in the book)', 'James March and Herbert Simon']]} />
          <${Grow} />
          <${Box} kind="brain">${S('You buy the first phone that suits you. Which model is that?', 'اشتريت أول موبايل ناسبك. ده أنهي موديل؟')}
            <${Reveal} id="ph"><${Hand}>${t('Administrative: satisfying.', 'الـ administrative، لأنك رضيت بموبايل مناسب.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Name that idea (five scenarios of ours)', 'اسمها إيه؟ (خمس مواقف من عندنا)')}</${H2}>
          <${Game} id="idea" opts=${IDEAS} scn=${IDEA_SCN} />`),

        page(html`<${PQ}>${pq('p-pres', /described as "prescriptive"/)}<${Gap} h=${10} />${pq('p-who', /Who developed the administrative/)}</${PQ}>`),
        page(html`<${PQ}>${pq('p-bound', /Cognitive limitations/)}<${Gap} h=${10} />${pq('p-sat', /A manager needs a supplier/)}</${PQ}>`),

        page(html`
          <${H1}>${t('Six steps', 'ست خطوات')}</${H1}>
          <${P} small=${true}>${X('Researchers built on <b>March and Simon</b>. Figure (25): the <b>six steps that managers should consciously follow to make a good decision</b>.', 'الباحثين بنوا على شغل <b>March و Simon</b>. شكل (25): <b>ست خطوات المدير يمشي عليهم بوعي عشان ياخد قرار كويس</b>.')}</${P}>
          <${TB} cols="26px 1.1fr 1fr" head=${true} rows=${[['', t('Name in the book', 'الاسم في الكتاب'), t('A cafe with long queues ‡', 'كافيه طابوره طويل ‡')], ['1', 'Recognize the need for a decision', t('Customers leave because of the queue', 'العملاء بيمشوا بسبب الطابور')], ['2', 'Generate alternatives', t('Hire a cashier, add an ordering app, or change nothing', 'كاشير جديد، أو app للطلب، أو منغيّرش حاجة')], ['3', 'Assess alternatives', t('Compare the cost, time, and effect of each', 'نقارن التكلفة والوقت والتأثير')], ['4', 'Choose among alternatives', t('Pick the ordering app', 'نختار الـ app')], ['5', 'Implement the chosen alternative', t('Launch the app and train the staff', 'نشغّله وندرّب الموظفين')], ['6', 'Learn from feedback', t('Measure the queue after a month and correct', 'نقيس الطابور بعد شهر ونصلّح')]]} />
          <${Grow} />
          <${Hand}>${t('Learn the first words in order!', 'احفظ أول كلمة من كل خطوة بالترتيب!')}</${Hand}>`, t('The six steps', 'الخطوات الستة')),

        page(html`<${Fig} name="ba-six-steps" head=${t('Figure (25) at work in the cafe', 'شكل (25) وهو شغال في الكافيه')} />`),

        page(html`
          <${H2}>${t('Put the steps in order', 'رتّب الخطوات')}</${H2}>
          <${OrderGame} />
          <${Grow} />
          <${Box} kind="watch">${S('Choosing is step <b>4</b>, not the end. The decision must still be <b>implemented</b> and <b>reviewed</b>.', 'الاختيار هو الخطوة <b>الرابعة</b> مش الأخيرة. لسه فيه <b>تنفيذ ومراجعة</b>.')}</${Box}>`),

        page(html`<${PQ}>${pq('p-after', /comes directly after/)}<${Gap} h=${10} />${pq('p-cut', /cut-and-dried/)}</${PQ}>`),

        page(html`
          <${H1}>${t('Three conditions', 'تلات ظروف')}</${H1}>
          <${P} small=${true}>${X('How much does the decision maker know about the <b>results</b> of an implemented alternative?', 'متخذ القرار يعرف قد إيه عن <b>نتايج</b> البديل لو اتنفذ؟')}</${P}>
          <div className="hf-ba8-cond hf-in">
            <div><span className="g"><i className="a" style=${{ width: '100%' }}>100%</i></span><span><b className="t">Complete certainty</b><p>${X('He <b>knows the results</b>.', 'هو <b>عارف النتايج</b>.')}</p></span></div>
            <div><span className="g"><i className="b" style=${{ width: '100%' }}>?</i></span><span><b className="t">Complete uncertainty</b><p>${X('He has <b>no idea about the results</b>.', 'معندوش <b>أي فكرة عن النتايج</b>.')}</p></span></div>
            <div><span className="g"><i className="a" style=${{ width: '66%' }}>70%</i><i className="b" style=${{ width: '34%' }}>30%</i></span><span><b className="t">Risk condition</b><p>${X('He has <b>only enough information to estimate</b> how the results will be.', 'عنده <b>معلومات تكفي بس إنه يقدّر</b> النتايج.')}</p></span></div></div>
          <${P} small=${true}>${X('<b>Our examples:</b> a deposit with a fixed return is certainty. A completely new product with no data is complete uncertainty. Past sales that let you estimate a 70% chance of success: risk.', '<b>أمثلة من عندنا:</b> وديعة بعائد ثابت دي certainty. ومنتج جديد خالص من غير بيانات ده uncertainty. ومبيعات قديمة تخليك تقدّر النجاح <bdi dir="ltr">70%</bdi> دي risk.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('know / no idea / estimate', 'عارف، أو معندوش فكرة، أو بيقدّر')}</${Hand}>`, t('The three conditions', 'الظروف التلاتة')),

        page(html`
          <${Box} kind="pencil" title=${t('Which condition?', 'أنهي حالة؟')}>${S('Ask: does he know, estimate, or have no idea?', 'اسأل نفسك: هو عارف، ولا بيقدّر، ولا معندوش فكرة؟')}</${Box}>
          <${Game} id="cond" opts=${COND} scn=${COND_SCN} />`),

        page(html`
          <${H1}>${t('Three tools', 'تلات أدوات')}</${H1}>
          <${P} small=${true}>${X('Three of the most popular: <b>probability theory, decision tree, and break-even analysis</b>.', 'تلاتة من الأشهر: <b>نظرية الاحتمالات (probability theory)، وشجرة القرار (decision tree)، وتحليل التعادل (break-even analysis)</b>.')}</${P}>
          <${Def}>${X('<b>Probability theory:</b> used in <b>risk situations</b> where the decision maker is not sure of the outcomes of implemented alternatives. <b>Probability</b> is the likelihood of an event or outcome to occur.', 'أداة <b>probability theory</b>: بتستخدم في <b>مواقف المخاطرة</b>، لما متخذ القرار مش متأكد من النتايج. و <b>الاحتمال</b> هو فرصة حدوث حدث أو نتيجة.')}</${Def}>
          <${Def}>${X('<b>Decision tree:</b> a <b>graphic</b> tool for evaluating decisions containing a <b>series of steps</b>. It compares the <b>financial consequences</b> of each alternative and gives a <b>quantitative estimate</b> of the best alternative.', 'أداة <b>decision tree</b>: أداة <b>مرسومة</b> لتقييم قرارات فيها <b>سلسلة خطوات</b>. بتقارن <b>النتايج المالية</b> لكل بديل، وبتدّي <b>تقدير بالأرقام</b> لأحسن بديل.')}</${Def}>
          <${P} small=${true}>${X('Draw the sequences of the major decisions: they resemble a tree with branches.', 'لما ترسم تسلسل القرارات الكبيرة بيطلع شكل شجرة بفروع.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Next page: slide the chance to 50%. Which plan wins?', 'الصفحة الجاية: خلّي الاحتمال 50 في المية، مين يكسب؟')}</${Hand}>`, t('Tools: probability and trees', 'الأدوات: الاحتمالات والشجرة')),

        page(html`<${Fig} name="ba-dec-tree" head=${t('A small tree (our numbers ‡)', 'شجرة صغيرة (أرقام من عندنا ‡)')} />`),

        page(html`
          <${H1}>${t('Break-even analysis', 'تحليل التعادل: break-even')}</${H1}>
          <${Def}>${X('Estimates the point at which it is <b>profitable to go ahead with a new venture</b>: the relationship between <b>total costs and total revenues</b> at various levels of sales, activity, or operation.', 'بنقدّر بيه النقطة اللي عندها المشروع الجديد <b>يبقى مربح نكمل فيه</b>. بيوضح العلاقة بين <b>التكاليف الكلية والإيرادات الكلية</b> عند مستويات مختلفة من المبيعات أو النشاط أو التشغيل.')}</${Def}>
          <${P} small=${true}>${X('It is the ratio of <b>total fixed costs</b> to the <b>difference between the selling price and the average variable cost</b> for each unit:', 'الحساب: <b>التكاليف الثابتة الكلية</b> على <b>الفرق بين سعر البيع ومتوسط التكلفة المتغيرة</b> للوحدة:')}</${P}>
          <${K.Code} lines=${['Break-even quantity (units)', '  = total fixed costs', '    / (selling price', '       - average variable cost)']} />
          <${P} small=${true}>${X('<b>Our numbers:</b> fixed costs 60,000, price 50, average variable cost 30.', '<b>أرقام من عندنا:</b> الثابتة 60,000، والسعر 50، والمتغيرة 30.')}</${P}>
          <${K.Code} lines=${['60,000 / (50 - 30) = 3,000 units', 'revenue: 3,000 x 50 = 150,000', 'cost: 60,000 + 3,000 x 30 = 150,000']} />
          <${Grow} />
          <${P} small=${true}>${X('Often shown on a <b>graph</b>. It assumes <b>static costs</b> (they do not change).', 'النتيجة غالبًا بتترسم على <b>graph</b>، والتحليل بيفترض <b>static costs</b>، يعني تكاليف مبتتغيرش.')}</${P}>`, t('Break-even', 'الـ break-even')),

        page(html`<${Fig} name="ba-breakeven" head=${t('Where do the two lines cross?', 'الخطين بيتقابلوا فين؟')} />`),

        page(html`<${PQ}>${pq('p-cond', /has no idea about the results/)}<${Gap} h=${10} />${pq('p-be', /Total fixed costs are 80,000/)}</${PQ}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Two more, by hand', 'اتنين كمان بإيدك')}>
            ${S('<b>1.</b> Fixed costs 90,000, average variable cost 75. The price is cut from 120 to 105. What happens to the break-even quantity?', '<b>الأولى:</b> الثابتة 90,000 والمتغيرة 75. السعر نزل من 120 لـ 105. كمية التعادل يحصل فيها إيه؟')}
            <${Reveal} id="be1"><${K.Code} lines=${['90,000 / (120 - 75) = 2,000', '90,000 / (105 - 75) = 3,000']} /><${Hand}>${t('A lower price: more units to break even.', 'السعر قل، فمحتاجين نبيع وحدات أكتر.')}</${Hand}></${Reveal}>
            <${Gap} h=${10} />
            ${S('<b>2.</b> Fixed costs 24,000, price 20, average variable cost 12, and 3,500 units sold. What is the profit?', '<b>التانية:</b> الثابتة 24,000 والسعر 20 والمتغيرة 12، وبعنا 3,500 وحدة. الربح كام؟')}
            <${Reveal} id="be2"><${K.Code} lines=${['revenue  3,500 x 20 = 70,000', 'variable 3,500 x 12 = 42,000', '70,000 - 42,000 - 24,000 = 4,000', '(break-even: 3,000 units)']} /></${Reveal}></${Box}>
          <${Grow} />
          <${P} small=${true}>${X('Above the break-even quantity there is <b>profit</b>; below it, <b>loss</b>.', 'أكتر من كمية التعادل <b>مكسب</b>، وأقل منها <b>خسارة</b>.')}</${P}>`),

        page(html`
          <${H1}>${t('Materials management', 'إدارة المواد')}</${H1}>
          <${P} small=${true}>${X('It covers campus planning and building design for the <b>movement of materials</b>, or the logistics of the <b>tangible components of a supply chain</b>:', 'الـ <b>materials management</b> بتغطي تخطيط الموقع وتصميم المباني عشان <b>حركة المواد</b>، أو الـ logistics بتاعة <b>الأجزاء الملموسة في الـ supply chain</b>:')}</${P}>
          <${UL} items=${A ? ['<b>توفير</b> قطع الغيار والبدائل', '<b>مراقبة جودة</b> شراء القطع دي وطلبها', '<b>معايير</b> الطلب والشحن والتخزين'] : ['<b>acquisition</b> of spare parts and replacements', '<b>quality control</b> of purchasing and ordering such parts', 'the <b>standards</b> involved in ordering, shipping, and warehousing them']} />
          <${Def}>${X('<b>Its goal:</b> to provide an <b>unbroken chain of components</b> for production to manufacture goods <b>on time</b> for the customer base.', 'الهدف: توفير <b>سلسلة مكونات مابتتقطعش</b> للإنتاج، عشان السلع تتصنع <b>في وقتها</b> للعملاء.<span class="ltr">"an unbroken chain of components"</span>')}</${Def}>
          <${Grow} />
          <${P} small=${true}>${X('The <b>materials department</b> releases materials to a supply base and ensures they are delivered on time, using the correct carrier. It also manages <b>new launches</b>.', 'قسم الـ <b>materials</b> بيبعت الطلبات للموردين (supply base)، وبيتأكد إن المواد توصل في وقتها مع شركة النقل الصح. ومسؤول كمان عن الـ <b>new launches</b>.')}</${P}>`, t('Materials management', 'إدارة المواد')),

        page(html`
          <${H2}>${t('Five measures, three departments', 'خمس مقاييس وتلات أقسام')}</${H2}>
          <${OL} items=${A ? ['التسليم <b>للعميل</b> في الوقت', 'التسليم من <b>الموردين</b> في الوقت', 'الالتزام <b>بميزانية الشحن</b> (freight budget)', 'إدارة <b>نقص المخزون</b> (inventory shrink)', '<b>دقة المخزون</b> (inventory accuracy)'] : ['on time delivery <b>to the customer</b>', 'on time delivery <b>from the supply base</b>', 'attaining a <b>freight budget</b>', 'inventory <b>shrink</b> management', 'inventory <b>accuracy</b>']} />
          <${TB} cols="0.7fr 1.6fr" rows=${A ? [['Materials', 'في شركات هو كمان اللي بيشتري وبيدير الموردين.'], ['Purchasing', 'في شركات تانية قسم منفصل بيشتري، وساعتها مسؤول عن <b>فروق أسعار الشراء</b>.'], ['Logistics', 'في الشركات الكبيرة اللي عملاءها بيغيّروا كتير: مسؤول عن الإطلاقات الجديدة وتغييرات العملاء. بيوفّر مواد الإطلاق، وبعدها يسلّم المسؤولية لإدارة المواد في المصنع.']] : [['Materials', 'In some companies it also procures materials, by establishing and managing the supply base.'], ['Purchasing', 'In others a separate department does this. It is then responsible for the <b>purchased price variances</b>.'], ['Logistics', 'In large companies with many customer changes: all new acquisition launches and customer changes. It ensures launch materials are procured, then transfers the responsibility to the <b>plant materials management</b>.']]} />
          <${Grow} />
          <${Hand}>${t('time, time, freight, shrink, accuracy', 'وقت، ووقت، وشحن، ونقص، ودقة')}</${Hand}>`),

        page(html`
          <${H2}>${t('Not a science', 'مش علم')}</${H2}>
          <${P} small=${true}>${X('Materials management is <b>not a science</b>. Who leads it differs: a logistics director, an inventory or materials manager at the plant level, or the plant supervisors accompanied by a planner.', 'إدارة المواد <b>مش علم</b>. واللي بيقودها بيختلف: مدير logistics، أو مدير مخزون أو مواد على مستوى المصنع، أو المشرفين في المصنع ومعاهم planner.')}</${P}>
          <${P} small=${true}>${X('<b>Systems:</b> most companies use <b>ERP</b> systems (SAP, Oracle, BPCS, MAPICS). Small concerns that cannot afford ERP use a <b>spreadsheet</b>. Some construction projects use <b>barcode and GPS</b>.', '<b>الأنظمة:</b> معظم الشركات بتستخدم <b>ERP</b> زي SAP و Oracle و BPCS و MAPICS. الشركات الصغيرة اللي مش قادرة على تمنه بتستخدم <b>spreadsheet</b>. وبعض مشاريع البناء بتستخدم <b>barcode و GPS</b>.')}</${P}>
          <${P} small=${true}>${X('There are <b>no standards</b> practiced from company to company, only <b>best practices</b> for each business sector.', 'مفيش <b>معايير موحدة</b> بين الشركات، فيه بس <b>أفضل ممارسات</b> لكل قطاع.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('<b>Less redundancy, more effectiveness:</b> cluster the service points. An effective program can also resolve <b>"island" approaches</b> to shipping, receiving, and vehicle movement.', '<b>تكرار أقل وفعالية أكتر:</b> جمّع نقط الخدمة في مكان واحد. والبرنامج الكويس بيحل كمان مشكلة الـ <b>island approaches</b>، يعني كل مبنى شغال لوحده في الشحن والاستلام وحركة العربيات.')}</${P}>
          <${P} small=${true}>${X('<b>Solutions can include:</b>', '<b>من الحلول:</b>')}</${P}>
          <${UL} items=${A ? ['مكان <b>تحميل مركزي</b> جديد', '<b>ضم</b> مناطق الخدمة والأرصفة من مباني منفصلة في مكان واحد', 'طرق حركة أحسن جوه الموقع، وده معناه نراجع <b>خطوط سير</b> عربيات النقل والخدمة'] : ['creating a new <b>central loading location</b>', '<b>consolidating</b> service areas and docks from separate buildings into one', 'better campus circulation infrastructure, which also means <b>re-evaluating routes</b> of truck delivery and service vehicles']} />`),

        page(html`
          <${H2}>${t('What goes wrong', 'إيه اللي بيغلط؟')}</${H2}>
          <${P} small=${true}>${X('<b>The major challenge:</b> maintaining a <b>consistent flow of materials</b> for production. <b>Six issues</b> face all materials managers:', '<b>التحدي الأكبر:</b> إن المواد <b>تفضل ماشية بانتظام</b> للإنتاج. وفيه <b>ست مشاكل</b> بتقابل كل مديري المواد:')}</${P}>
          <${OL} items=${A ? ['قوايم مواد غلط (bills of materials)', 'جرد دوري مش دقيق (cycle counts)', 'هالك مش متبلغ عنه (scrap)', 'أخطاء في الشحن', 'أخطاء في الاستلام', 'أخطاء في تقارير الإنتاج'] : ['incorrect bills of materials', 'inaccurate cycle counts', 'un-reported scrap', 'shipping errors', 'receiving errors', 'production reporting errors']} />
          <${P} small=${true}>${X('<b>Inaccurate inventory</b> results in production shortages, premium freight, and often inventory adjustments.', '<b>المخزون الغلط</b> نتيجته نقص في الإنتاج، وشحن مستعجل غالي، وغالبًا تعديلات في المخزون.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('No known method eliminates these causes, but best methods can eliminate their <b>impact</b> on keeping an <b>uninterrupted</b> ‡ flow. The book prints "interrupted", which reverses the meaning.', 'مفيش طريقة بتلغي الأسباب دي، بس فيه طرق بتلغي <b>تأثيرها</b> على تدفق المواد من غير انقطاع ‡. الكتاب كاتبها interrupted، وده بيعكس المعنى.')}</${Box}>`),

        page(html`
          <${H2}>${t('How do you send a release?', 'تبعت الـ release إزاي؟')}</${H2}>
          <${P} small=${true}>${X('A <b>release</b> is an order to send materials. It must reach the supply base in time. From worst to best:', 'الـ <b>release</b> هو طلب إرسال المواد، ولازم يوصل للموردين في وقته. من الأسوأ للأحسن:')}</${P}>
          <${TB} cols="1fr 0.6fr 1.4fr" head=${true} rows=${A ? [['الطريقة', 'التقييم', 'ليه'], ['فاكس أو e-mail أو PDF', '<b>الأسوأ</b>', 'ممكن يضيع أو يتفهم غلط في نظام المورد، فيحصل stock out'], ['EDI', 'في النص', 'مش كل الموردين عندهم نظام يستقبله'], ['موقع مشترك للموردين', '<b>الأحسن</b>', 'الموردين يشوفوا الـ releases ببلاش']] : [['Method', 'Rating', 'Why'], ['Facsimile, e-mail, or PDF file', '<b>Worst</b>', "Can get lost or be interpreted incorrectly in the supplier's system: a stock out"], ['EDI information exchange', 'In between', 'Not all suppliers have EDI systems capable of receiving it'], ['Common supplier website', '<b>Best</b>', 'Suppliers can view the releases for free']]} />
          <${P} small=${true}>${X('<b>On the website</b> the supplier must also:', '<b>على الموقع</b> المورد كمان لازم:')}</${P}>
          <${UL} items=${A ? ['يستخدم <b>شركة النقل</b> المكتوبة عليه', 'يبعت <b>Advanced Shipping Notification (ASN)</b>', 'يراجع <b>الأرصدة المتراكمة</b> للطلب'] : ['use the <b>carrier</b> listed on it', 'transmit an <b>Advanced Shipping Notification (ASN)</b>', 'review the <b>accumulative balances</b> of the order']} />`),

        page(html`<${PQ}>${pq('p-goal', /goal of materials management/)}<${Gap} h=${10} />${pq('p-rel', /best practice for sending releases/)}</${PQ}>`),

        page(html`
          <${H1}>${t('MRP and EOQ', 'الـ MRP والـ EOQ')}</${H1}>
          <${Def}>${X('<b>Materials Requirement Planning (MRP):</b> a <b>computerized manufacturing and inventory-control system</b> designed to make materials handling and inventory control efficient.', 'نظام <b>MRP</b> (Materials Requirement Planning): <b>نظام كمبيوتر للتصنيع ومراقبة المخزون</b>، معمول عشان التعامل مع المواد ومراقبة المخزون يبقوا بكفاءة.')}</${Def}>
          <${Def}>${X('<b>Economic Order Quantity (EOQ):</b> a <b>decision-support technique</b> widely used to manage inventory. It is the inventory level that <b>minimizes both ordering and carrying costs</b>.', 'أسلوب <b>EOQ</b> (Economic Order Quantity): <b>أسلوب بيساعد في القرار</b> ومنتشر في إدارة المخزون. هو مستوى المخزون اللي <b>بيقلل تكلفة الطلب وتكلفة التخزين</b>.<span class="ltr">"minimizes both ordering and carrying costs"</span>')}</${Def}>
          <${P} small=${true}>${X('The EOQ helps managers decide <b>how much inventory to keep on hand</b>.', 'الـ EOQ بيساعد المدير يقرر <b>يخلي عنده مخزون قد إيه</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Exactly: it makes the <b>total</b> of the two costs lowest, because bigger orders cut ordering cost but raise carrying cost ‡.', 'بدقة أكتر: بيخلي <b>مجموع</b> التكلفتين أقل حاجة، لأن الطلبات الكبيرة بتقلل تكلفة الطلب بس بتزوّد تكلفة التخزين ‡.')}</${Box}>`, t('MRP, EOQ, JIT', 'الـ MRP والـ EOQ والـ JIT')),

        page(html`<${Fig} name="ba-eoq" head=${t('Find the lowest total', 'دوّر على أقل مجموع')} />`),

        page(html`
          <${H1}>${t('Just-in-Time (JIT)', 'الـ Just-in-Time')}</${H1}>
          <${Def}>${X('Inventory management that <b>minimizes stock on hand</b>. Stock is moved into the plant <b>exactly when needed</b>.', 'الـ <b>JIT</b>: إدارة مخزون <b>بتقلل الموجود في المخزن لأقل حد</b>، والمواد بتدخل المصنع <b>وقت الحاجة بالظبط</b>.')}</${Def}>
          <${P} small=${true}>${X('<b>Key principle:</b> the <b>elimination of excess inventory</b>, by producing or purchasing items <b>only when and in the exact amounts</b> they are needed.', '<b>المبدأ الأساسي:</b> <b>إلغاء المخزون الزيادة</b>، تنتج أو تشتري <b>وقت الحاجة بس وبالكمية المظبوطة</b>.')}</${P}>
          <${P} small=${true}>${X('JIT processes involve <b>seven</b> things:', 'عمليات الـ JIT فيها <b>سبع</b> حاجات:')}</${P}>
          <${OL} items=${A ? ['<b>كروت</b> تبلّغ احتياجات الإنتاج للمرحلة اللي قبلها', 'نظام ماشي على <b>طلب العميل</b>', 'وقت إنتاج <b>قصير</b>', 'دوران مخزون <b>عالي</b>', '<b>أماكن</b> محددة لاستلام المواد', '<b>حاويات</b> محددة', '<b>نضافة وترتيب</b> في المصنع كله'] : ['<b>cards</b> for communicating production requirements to the previous operation', 'a <b>customer demand-driven</b> system', '<b>short</b> production lead times', '<b>high</b> inventory turnover', 'designated <b>areas</b> for receiving materials', 'designated <b>containers</b>', '<b>neatness</b> throughout the factory']} />
          <${Grow} />
          <${P} small=${true}>${X('It is not specifically a decision making technique, but it helps shape decisions about inventory.', 'هو مش أداة قرار بالتحديد، بس بيشكّل قرارات المخزون.')}</${P}>`),

        page(html`<${Fig} name="ba-jit" head=${t('Big stock, or just in time?', 'مخزون كبير ولا كل حاجة في وقتها؟')} />`),

        page(html`
          <${Two} a=${[t('Best suited for', 'أنسب حاجة ليه'), t('<b>Repetitive manufacturing</b> processes.', 'التصنيع <b>المتكرر</b> (repetitive manufacturing).')]} b=${[t('Drawback', 'العيب'), t('Heavy pressures on <b>suppliers</b> to build up their inventories, to satisfy sudden demands.', 'ضغط جامد على <b>الموردين</b> يخزّنوا هم، عشان يلحقوا الطلبات المفاجئة.')]} />
          <${Gap} h=${4} />
          <${P} small=${true}><b>${X('Your turn: M = MRP, E = EOQ, J = JIT.', 'دورك: M يعني MRP، و E يعني EOQ، و J يعني JIT.')}</b></${P}>
          <${Sort} id="mej" bins=${[['M', 'MRP'], ['E', 'EOQ'], ['J', 'JIT']]} items=${A ? [
            ['نظام كمبيوتر للتصنيع والمخزون', 0], ['أقل تكلفة طلب وتخزين', 1], ['كروت للمرحلة اللي قبلها', 2], ['يقرر نخلي عندنا مخزون قد إيه', 1], ['المواد تدخل وقت الحاجة بالظبط', 2], ['دوران مخزون عالي', 2]
          ] : [
            ['A computerized manufacturing and inventory-control system', 0], ['Minimizes ordering and carrying costs', 1], ['Cards to the previous operation', 2], ['Helps decide how much inventory to keep on hand', 1], ['Stock moves in exactly when needed', 2], ['High inventory turnover', 2]
          ]} />`),

        page(html`<${PQ}>${pq('p-eoq', /Economic Order Quantity \(EOQ\) is/)}<${Gap} h=${10} />${pq('p-jit', /key principle underlying/)}</${PQ}>`),

        page(html`
          <${H1}>${t('The case: Harley-Davidson', 'الحالة: Harley-Davidson')}</${H1}>
          <${P} small=${true}>${X('Case 1 in the book, optional reading.', 'دي الحالة الأولى في الكتاب، وقرايتها اختيارية.')}</${P}>
          <${P} small=${true}>${X('<b>The problem.</b> Japanese competitors made inroads, and by the late 1970s the parent company <b>AMF</b> ordered output to be boosted <b>threefold</b>. Without good management, <b>quality eroded drastically</b> and sales plummeted. In the early 1980s the firm nearly went bankrupt.', '<b>المشكلة.</b> المنافسين اليابانيين دخلوا السوق، وفي أواخر السبعينات الشركة الأم <b>AMF</b> أمرت بزيادة الإنتاج <b>3 أضعاف</b>. من غير إدارة كويسة <b>الجودة وقعت جامد</b> والمبيعات انهارت، وفي أول التمانينات كانت هتفلس.')}</${P}>
          <${P} small=${true}>${X('<b>The decisions.</b> Under <b>Richard F. Teerlink</b>, parts arrived <b>just when they were needed</b>, which cut warehousing costs. New computer-run manufacturing technology was installed, and people learned new skills and attitudes. In 1987 Harley asked for its protective tariffs to be removed, before their 1988 end.', '<b>القرارات.</b> مع <b>Richard F. Teerlink</b> بقت القطع توصل <b>وقت الحاجة بالظبط</b>، فتكلفة التخزين قلت. وركّبوا تكنولوجيا تصنيع بالكمبيوتر، والناس اتعلمت مهارات واتجاهات جديدة. وفي 1987 الشركة طلبت إلغاء الجمارك اللي بتحميها، قبل ميعادها في 1988.')}</${P}>
          <${Grow} />
          <${Hand} arrow="up">${t('parts just when needed... sounds familiar? JIT!', 'القطع وقت الحاجة بالظبط؟ ده الـ JIT!')}</${Hand}>`, t('Harley-Davidson', 'حالة Harley')),

        page(html`
          <${H2}>${t('A nice problem to have', 'مشكلة حلوة')}</${H2}>
          <${Box} kind="brain">${S('By 1993 demand was higher than Harley could make at high quality. What would you decide?', 'في 1993 الطلب بقى أعلى من اللي Harley تقدر تنتجه بجودة عالية. إنت كنت هتقرر إيه؟')}
            <${Reveal} id="har" label=${t('Show what Harley did', 'ورّيني عملوا إيه')}>${S('Rather than lower quality, it <b>increased production gradually</b>, and kept customers waiting with branded merchandise, dealer showrooms, and <b>Harley Owners\' Groups (HOGs)</b>.', 'بدل ما تقلل الجودة <b>زوّدت الإنتاج بالتدريج</b>، وخلّت العملاء يستنوا بمنتجات عليها اسمها، ومعارض عند الـ dealers، ومجموعات الملاك <b>(HOGs)</b>.')}</${Reveal}></${Box}>
          <${P} small=${true}>${X('International sales nearly <b>tripled</b> from 1989 to 1993, by <b>thinking globally but acting locally</b>.', 'المبيعات الدولية قربت تبقى <b>3 أضعاف</b> من 1989 لـ 1993، بفكرة <b>فكّر عالميًا واتصرف محليًا</b>.')}</${P}>
          <${Hand} red=${true}>${t("Lesson: change the organization to meet customers' needs.", 'الدرس: غيّر المنظمة عشان تلبي احتياجات العملاء.')}</${Hand}>
          <${Grow} />
          <${P} small=${true}>${X('Was "boost output threefold" a programmed decision? No: there was no ready-made rule for it (our comment).', 'هل قرار زيادة الإنتاج 3 أضعاف كان programmed؟ لأ، مكانش فيه قاعدة جاهزة ليه (تعليق من عندنا).')}</${P}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['هو الـ optimum والـ satisfying واحد؟', 'لأ. الـ optimum هو <b>الأحسن</b> (classical)، والـ satisfying هو <b>المقبول</b> (administrative).'],
            ['طب الـ risk والـ uncertainty؟', 'في الـ risk تقدر <b>تقدّر</b> احتمال النتايج. في الـ complete uncertainty معندكش <b>أي فكرة</b>.'],
            ['الـ decision tree بتاخد القرار بدالي؟', 'لأ. بتدّي <b>تقدير بالأرقام</b>، والموديلات والأدوات مجرد دليل.'],
            ['عند نقطة التعادل بنكسب كام؟', 'ولا حاجة. الإيرادات قد التكاليف، والربح <b>صفر</b>.'],
            ['الـ JIT معناه مفيش مخزون خالص؟', 'لأ. معناه <b>أقل</b> مخزون موجود، ومن غير <b>زيادة</b>.']
          ] : [
            ['Are optimum and satisfying the same?', 'No. Optimum is the <b>best</b> (classical). Satisfying is <b>acceptable</b> (administrative).'],
            ['And risk and complete uncertainty?', 'With risk you can <b>estimate</b> the results. With complete uncertainty you have <b>no idea</b>.'],
            ['Does a decision tree decide for me?', 'No. It gives a <b>quantitative estimate</b>. Models and tools are guides.'],
            ['How much do we gain at the break-even point?', 'Nothing. Revenues equal costs, so the profit is <b>zero</b>.'],
            ['Does JIT mean no stock at all?', 'No. It means <b>minimal</b> stock on hand, and no <b>excess</b>.']
          ]} />`, t('Review', 'المراجعة')),

        page(html`
          <${H2}>${t('One more definition', 'تعريف كمان')}</${H2}>
          <${Def}>${X('<b>Decision making</b> (the conclusion\'s definition): the <b>conscious process of moving toward objectives after considering various alternatives</b>.', 'اتخاذ القرار في الخلاصة: <b>عملية واعية للتحرك ناحية الأهداف بعد ما ندرس بدائل مختلفة</b>.<span class="ltr">"the conscious process of moving toward objectives after considering various alternatives"</span>')}</${Def}>
          <${P} small=${true}>${X('It is concerned with making an <b>appropriate choice</b> among a multitude of possible scenarios, and has been called <b>one of the most important management tasks</b>.', 'هدفها <b>اختيار مناسب</b> وسط احتمالات كتير، واتسمت <b>واحدة من أهم مهام الإدارة</b>.')}</${P}>
          <${P} small=${true}>${X('It is crucial in today\'s highly competitive and global environment: managers face daily decisions with <b>cross-border implications</b>.', 'وهي ضرورية في بيئة عالمية فيها منافسة قوية: المدير بياخد كل يوم قرارات <b>أثرها بيعدي حدود البلد</b>.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('Correct choices can affect the <b>success of organizations</b>, and the <b>careers of individual managers</b> are often linked to correct decisions.', 'الاختيار الصح بيأثر على <b>نجاح المنظمة</b>، و <b>مستقبل المدير نفسه</b> غالبًا مربوط بالقرارات الصح.')}</${P}>`),

        page(html`
          <${H2}>${t("The book's six questions", 'أسئلة الكتاب الستة')}</${H2}>
          <${P} small=${true}>${X('Answer aloud, then open the key words. Full answers to 1 to 5 are in the site\'s Q&A.', 'جاوب بصوت عالي وبعدين افتح الكلمات المفتاح. إجابات الأسئلة من 1 لـ 5 كاملة في الـ Q&A.')}</${P}>
          ${[
            ['1. The process and its basic steps', 'عملية القرار وخطواتها', 'Recognize, Generate, Assess, Choose, Implement, Learn'],
            ['2. Programmed versus non-programmed', 'الفرق بين programmed و non-programmed', 'rules and routine / no rules, novel'],
            ['3. Classical and administrative models', 'الموديلين classical و administrative', 'optimum / bounded rationality, incomplete information, satisfying'],
            ['4. The most common tools', 'أشهر الأدوات', 'probability theory, decision tree, break-even analysis'],
            ['5. Importance of materials management', 'أهمية إدارة المواد', 'an unbroken chain of components, on time']
          ].map(([e, a, k], i) => html`<${React.Fragment} key=${i}><${P} small=${true}><b>${A ? 'سؤال ' + e[0] + ': ' + a : e}</b></${P}><${Reveal} id=${'bq' + i} label=${t('Show the key words', 'ورّيني الكلمات المفتاح')}><p className="hf-p small" dir="ltr" style=${{ color: 'var(--hf-k)', fontWeight: 700 }}>${k}</p></${Reveal}></${React.Fragment}>`)}
          <${P} small=${true}>${X('<b>6. Modern management challenges:</b> answer it from <b>Lecture 1</b>.', '<b>سؤال 6: التحديات الحديثة للإدارة.</b> جاوبه من <b>المحاضرة الأولى</b>.')}</${P}>`),

        page(html`
          <${Bullets} items=${A ? [
            'القرار اختيار بين <b>بديلين متاحين أو أكتر</b>. وكل ما الـ scope يوسع المدير يعلى.', 'الـ <b>programmed</b> روتيني وليه قواعد. والـ <b>non-programmed</b> جديد ومن غير قواعد، والغلط فيه أكتر.', 'من غير قواعد: <b>intuition</b> في ساعتها، أو <b>reasoned judgment</b> بوقت ومجهود.', 'الـ <b>classical</b> بيقول المفروض إيه، ونتيجته optimum. والـ <b>administrative</b> بتاع March و Simon، ونتيجته satisfying.', 'الخطوات ستة، والاختيار <b>الرابعة</b>.', 'الظروف: certainty، و uncertainty، و risk.', 'الأدوات: probability theory، و decision tree، و break-even.', 'التعادل: الثابتة على (السعر ناقص المتغيرة).', 'إدارة المواد هدفها <b>سلسلة مكونات مابتتقطعش</b>.', 'الـ EOQ أقل تكلفة طلب وتخزين، والـ JIT بيلغي المخزون الزيادة.'
          ] : [
            'A decision is a choice between <b>two or more available alternatives</b>. Broader scope, higher manager.', '<b>Programmed:</b> routine, with rules. <b>Non-programmed:</b> novel, no rules, more error.', 'No rules? <b>Intuition</b> (on the spot) or <b>reasoned judgment</b> (time and effort).', '<b>Classical:</b> how decisions should be made, optimum. <b>Administrative</b> (March and Simon): satisfying.', 'Six steps, and choosing is number <b>4</b>.', 'Conditions: certainty, uncertainty, risk.', 'Tools: probability theory, decision tree, break-even analysis.', 'Break-even = fixed costs / (price - average variable cost).', 'Materials management: an <b>unbroken chain of components</b>.', 'EOQ: lowest ordering and carrying costs. JIT: no excess inventory.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Decision made', 'القرار اتاخد')}</${H1}>
            <${P}>${t('You chose to finish the chapter. Now step 6: learn from feedback.', 'اخترت تخلّص الفصل. فاضل الخطوة السادسة: اتعلم من الـ feedback.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
