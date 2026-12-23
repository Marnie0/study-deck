// Head First chapter for Business Administration Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The Nature and Goal of Planning: the definition and the three time spans, prediction and SWOT, the two purposes, the four principles, the six steps, the hierarchy of plans,
// limitations and failure, effective goals, planners, planning tools (Gantt, Milestone, PERT, critical path), organizational goals, MBO, change, and Case 9.
// Every fact comes from the lecture's notes; analogies, scenarios and numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ba3')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba3';
    s.textContent = `
.hfb .hf-ba3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba3-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ba3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba3-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba3-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ba3-two p{ line-height:1.52; }
.hfb .hf-ba3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b3; }
.hfb .hf-ba3-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b3; }
.hfb .hf-ba3-ol li::before{ content:counter(b3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba3-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ba3-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba3-tabs{ display:flex; gap:4px; }
.hfb .hf-ba3-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba3-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba3-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba3-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba3-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba3-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ba3-pick{ display:grid; gap:4px; }
.hfb .hf-ba3-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba3-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba3-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba3-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ba3-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ba3-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ba3-pyr{ display:grid; gap:3px; justify-items:center; direction:ltr; }
.hfb .hf-ba3-pyr > span{ background:var(--hf-grey); border:1.4px solid var(--hf-k); border-radius:4px; font:700 13.5px/25px var(--body); height:27px; text-align:center; color:var(--ink); white-space:nowrap; }
`;
    document.head.appendChild(s);
  }

  // Which principle? our own scenarios
  const PR = ['Contribution to purpose and objectives', 'Primacy of planning', 'Spread of planning', 'Effectiveness / efficiency'];
  const SCN = [
    { a: 1, en: 'A new manager wants to hire people on his first day. His boss says: "First the plan. Then we organize and staff."', ar: 'مدير جديد عايز يعيّن ناس من أول يوم. فمديره قاله: الخطة الأول، وبعدها ننظّم ونعيّن.', w: 'planning precedes all managerial functions.', wa: 'التخطيط بييجي قبل كل الوظايف الإدارية.' },
    { a: 3, en: 'Two plans reach the same sales. The company prefers the one that costs less.', ar: 'خطتين هيوصّلوا لنفس المبيعات، والشركة فضّلت الأقل تكلفة.', w: 'it is measured by the contribution to objectives in lower costs.', wa: 'بنقيسه بالمساهمة في الأهداف بتكلفة أقل.' },
    { a: 2, en: 'The general manager plans the next ten years. The shift supervisor plans the next week.', ar: 'المدير العام بيخطط للعشر سنين الجايين، ومشرف الوردية بيخطط للأسبوع الجاي.', w: 'all managers plan, but on different levels.', wa: 'كل المديرين بيخططوا، بس على مستويات مختلفة.' },
    { a: 0, en: 'Since the hospital has a written plan, reaching its objectives has become easier.', ar: 'من ساعة ما المستشفى بقى عندها خطة مكتوبة، الوصول لأهدافها بقى أسهل.', w: 'planning facilitates the accomplishment of the purpose and objectives.', wa: 'التخطيط بيسهّل تحقيق الغرض والأهداف.' }
  ];
  function PrincipleGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('pr:k', 0), [pick, setPick] = H.K.useSlot('pr', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba3-game hf-in">
      <div className="hf-ba3-tabs" dir="ltr" role="group" aria-label="Scenarios">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scenario ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba3-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba3-pick" dir="ltr">${PR.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba3-fb">${p == null ? (ar ? 'اختار المبدأ اللي الموقف ده بيبيّنه.' : 'Pick the principle this scenario shows.') : ar ? (p === s.a ? 'صح! ' : 'مش ده. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${SCN.length}</bdi></span>`}</div></div>`;
  }

  // Tap a list in its right order: used for the six steps and for the seven levels of the hierarchy
  function OrderGame({ id, list, shown, bad, good }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), full = seq.length === list.length, ok = full && seq.every((x, i) => x === i);
    return html`<div className="hf-ba3-game hf-in">
      <div className="hf-ba3-pick" dir="ltr">${shown.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${list[j]}</button>`; })}</div>
      <p className="hf-ba3-fb">${!full ? (ar ? 'اضغط بالترتيب الصح. لو غلطت اضغط على نفس السطر تاني.' : 'Tap them in the right order. Tap one again to take it back.') : ok ? good : bad}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq(list.map((x, i) => i))}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ba[3] = {
    title: 'The Nature and Goal of Planning', kicker: 'Chapter 3', run: 'planning',
    ar: { title: 'التخطيط: معناه وهدفه', kicker: 'الفصل 3', run: 'التخطيط' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[3]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src), our practice questions (without), and the extra bank
      const ask = (id, re, src, bank) => { const i = lec[bank].findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec[bank][i]} why=${(arL[bank] || [])[i]} />`; };
      const mq = (id, re) => ask(id, re, true, 'quiz'), pq = (id, re) => ask(id, re, false, 'quiz'), xq = (id, re) => ask(id, re, false, 'extra');
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ba3-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-ba3-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba3-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const PYR = ['1. Purpose (Mission)', '2. Goals (Objectives)', '3. Strategies', '4. Policies', '5. Procedures & Rules', '6. Programs', '7. Budgets'];
      const Pyr = () => html`<div className="hf-ba3-pyr">${PYR.map((x, i) => html`<span key=${i} style=${{ width: (47 + i * 8.5) + '%' }}>${x}</span>`)}</div>`;
      const practice = t('Practice question', 'سؤال تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your exam is in ten days and you have eight lectures to study. What do you decide <b>first</b>, before you open any page?', 'الامتحان بعد عشر أيام وعليك تمن محاضرات. هتقرر إيه <b>الأول</b>، قبل ما تفتح أي صفحة؟')}</${Box}>
          <${P} small=${true}>${X('What to study, on which day, and what to do if a day goes wrong. You are planning. Now do it for an organization.', 'هتذاكر إيه، وفي أنهي يوم، وهتعمل إيه لو يوم ضاع. إنت كده بتخطط. دلوقتي نعمله لمنظمة كاملة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('book', 'كتاب')}</span><span>${t('Marked "book": from the book, not from the slides.', 'المكتوب عليه "من الكتاب" مش موجود في السلايدز.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are from neither.', 'الأمثلة المكتوب عليها "من عندنا" مش من الاتنين.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>Planning` : html`Chapter three<br/>Planning`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Decide Today What Happens Tomorrow', 'قرّر النهارده اللي هيحصل بكرة')}</${H1}></div>
          <${Talk} who="mgr">${X("Let's hire people and buy machines. We will see later what they are for.", 'يلا نعيّن ناس ونشتري مكن. وبعدين نبقى نشوف هنعمل بيهم إيه.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Later? <b>Which tasks</b> must be done? To reach <b>which goals</b>?', 'بعدين؟ طب <b>أنهي مهام</b> لازم تتعمل؟ وعشان نوصل <b>لأنهي أهداف</b>؟')}</${Talk}>
          <${P}>${X('In this chapter: what planning is, its <b>2 purposes</b>, <b>4 principles</b>, <b>6 steps</b>, <b>7 levels of plans</b>, <b>5 limitations</b>, and the <b>6 characteristics</b> of good goals. Then the book: tools, MBO and change.', 'في الفصل ده: يعني إيه تخطيط، و <b>هدفين</b>، و <b>4 مبادئ</b>، و <b>6 خطوات</b>، و <b>7 مستويات للخطط</b>، و <b>5 حدود</b>، و <b>6 صفات</b> للهدف الكويس. وبعدها من الكتاب: الأدوات والـ MBO والتغيير.')}</${P}>`, t('What is planning?', 'يعني إيه planning؟')),

        page(html`
          <${H1}>${t('What is planning?', 'يعني إيه planning؟')}</${H1}>
          <${Def}>${X('Planning is the process of <b>determining tasks (jobs) that should be performed</b>, in order to <b>achieve the organizational goals and objectives</b> (long-term, medium-term, and short-term).', 'التخطيط هو إنك <b>تحدد المهام اللي لازم تتعمل</b>، عشان المنظمة <b>توصل لأهدافها</b>.<span class="ltr">"the process of determining tasks (jobs) that should be performed, in order to achieve the organizational goals and objectives (long-term, medium-term, and short-term)"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('key words: determining tasks', 'الكلمة المفتاح: determining tasks')}</${Hand}>
          <${P} small=${true}>${X("The book's introduction says it shortly: deciding <b>what to do and how to do it</b>. It happens at many levels, from the day-to-day decisions of individuals and families to the complex decisions of businesses and governments.", 'مقدمة الكتاب بتقولها باختصار: إنك تقرر <b>هتعمل إيه وهتعمله إزاي</b>. وده بيحصل على كل المستويات، من قرارات الفرد والعيلة كل يوم لحد قرارات الشركات والحكومات.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('If a sentence gives this definition to <b>organizing, influencing or controlling</b>, it is <b>False</b>.', 'لو الجملة ادّت التعريف ده للـ <b>organizing أو الـ influencing أو الـ controlling</b>، تبقى غلط.')}</${Box}>`),

        page(html`
          <${H2}>${t('Three plans, by time', 'تلات أنواع حسب المدة')}</${H2}>
          <${TB} cols="auto 1fr" head=${true} rows=${A ? [['النوع', 'المدة، ومين بيعمله (من الكتاب)'], ['Strategic', '<b>طويل المدى</b>. الإدارة العليا بتحدد اتجاه المنظمة، وتحط سياساتها، وتساعدها تتعامل مع البيئة الخارجية.'], ['Intermediate', '<b>متوسط المدى</b>. بين الاتنين.'], ['Operational', '<b>قصير المدى</b>. الإدارة الوسطى والإشرافية بيحطوا ميزانيات التشغيل وجداول الشغل.']] : [['Planning', 'Time span, and who (book)'], ['Strategic', '<b>Long-term.</b> Top management sets a direction, develops corporate policies, and helps the organization deal with the external environment.'], ['Intermediate', '<b>Medium-term.</b> Between the other two.'], ['Operational', '<b>Short-term.</b> Middle and first-line management formulate operating budgets and develop work schedules.']]} />
          <${P} small=${true}>${X('<b>Operational (operating) planning</b> provides the <b>details of how strategic planning will be accomplished</b>, over a shorter time span (book).', 'التخطيط الـ <b>operational</b> بيقول <b>بالتفصيل إزاي الـ strategic planning هيتنفذ</b>، ومدته أقصر (من الكتاب).')}</${P}>
          <${Grow} />
          <${Hand}>${t('Our memory trick, S-I-O: Strategic is Slow, Operational is Now.', 'حيلة من عندنا: الـ operational للأيام الجاية، والـ strategic للسنين الجاية.')}</${Hand}>`, t('Three time spans', 'المدد التلاتة')),

        page(html`
          <${H2}>${t('An art and a science', 'فن وعلم')}</${H2}>
          <${P} small=${true}>${X('Planning is <b>an art as well as a science</b> (book). It requires:', 'التخطيط <b>فن وعلم مع بعض</b> (من الكتاب). ومحتاج:')}</${P}>
          <${UL} items=${A ? ['<b>حكم سليم</b> (judgment)', '<b>حساسية</b> (sensitivity)', '<b>إبداع</b> (creativity)'] : ['<b>judgment</b>', '<b>sensitivity</b>', '<b>creativity</b>']} />
          <${Def}>${X('Daniel Gilbert (Harvard University): the greatest and most unique human ability is to <b>imagine what does not exist yet</b>, "that is, to plan for the future".', 'قال Daniel Gilbert من جامعة Harvard إن أعظم قدرة عند الإنسان إنه <b>يتخيل حاجة لسه مش موجودة</b>، يعني يخطط للمستقبل.')}</${Def}>
          <${Box} kind="exam">
            <p className="hf-p small">${X('<b>2022/23 and 2023/24:</b> give the scientific term: "The long-term planning."', 'امتحان <bdi dir="ltr">2022/23</bdi> وكمان <bdi dir="ltr">2023/24</bdi>: اكتب المصطلح العلمي.<span class="ltr">"The long-term planning."</span>')}</p>
            <${Reveal} id="term"><${Hand}>Strategic planning</${Hand}></${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="dev" think=${true}>${X('Same question, two years. I am learning the three names now.', 'نفس السؤال في سنتين. أنا هحفظ التلات أسامي دلوقتي.')}</${Talk}>`),

        page(html`<${Box} kind="exam">${mq('e-med', /Medium-term Planning/)}</${Box}>
          <${Box} kind="exam">${mq('e-shtf', /^Short-term planning is called “strategic/)}</${Box}>`, t('Three time spans', 'المدد التلاتة')),

        page(html`<${Box} kind="exam">${mq('e-sh', /^Short-term planning is called “_/)}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('The doctors swap <b>strategic</b> and <b>operational</b>. Read the time word first: long, medium or short.', 'الدكاترة بيبدّلوا <b>strategic</b> مع <b>operational</b>. اقرا كلمة المدة الأول: طويل ولا متوسط ولا قصير.')}</${Box}>`),

        page(html`
          <${H1}>${t('Planning needs prediction', 'التخطيط محتاج توقّع')}</${H1}>
          <${P} small=${true}>${X('Planning means <b>taking decisions about the future</b>. So it <b>requires prediction</b>, as it tries to:', 'التخطيط معناه <b>قرارات عن المستقبل</b>. فلازم فيه <b>توقّع (prediction)</b>، عشان:')}</${P}>
          <${UL} items=${A ? ['<b>نقلل المخاطر</b>', '<b>نستفيد من الفرص</b>'] : ['<b>minimize the risks</b>', '<b>take advantage of opportunities</b>']} />
          <${P} small=${true}>${X('The tool the slide names here is <b>SWOT analysis</b>:', 'والأداة اللي السلايد ذكرتها هنا هي الـ <b>SWOT analysis</b>:')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'بيفيد', 'بيضر'], ['جوه ‡', '<bdi dir="ltr"><b>S</b>trengths</bdi><br>نقط القوة', '<bdi dir="ltr"><b>W</b>eaknesses</bdi><br>نقط الضعف'], ['بره ‡', '<bdi dir="ltr"><b>O</b>pportunities</bdi><br>الفرص', '<bdi dir="ltr"><b>T</b>hreats</bdi><br>التهديدات']] : [['', 'Helps', 'Harms'], ['Inside ‡', '<b>S</b>trengths', '<b>W</b>eaknesses'], ['Outside ‡', '<b>O</b>pportunities', '<b>T</b>hreats']]} />
          <${Grow} />
          <${Box} kind="watch">${S('SWOT scans <b>both the internal and the external environments</b>. "Only internal" or "only external" is <b>False</b>.', 'الـ SWOT بيبص على <b>البيئة الداخلية والخارجية مع بعض</b>. لو قال واحدة <b>بس</b>، تبقى غلط.')}</${Box}>`, t('Prediction and SWOT', 'التوقع والـ SWOT')),

        page(html`<${Fig} name="ba-swot" head=${t('Sort eight facts yourself', 'صنّف التمن جمل بنفسك')} />`),

        page(html`
          <${H2}>${t('From SWOT to strategy (book)', 'من الـ SWOT للاستراتيجية (من الكتاب)')}</${H2}>
          <${P} small=${true}>${X('Business <b>strategy</b> usually develops from planning, and is also influenced by <b>values</b>. Strategy development often <b>begins with a SWOT analysis</b>.', 'الاستراتيجية غالبًا <b>بتطلع من التخطيط</b>، وبتتأثر كمان <b>بالقيم</b>. وغالبًا البداية بتكون <b>SWOT analysis</b>.')}</${P}>
          <${P} small=${true}>${X('Gathering <b>multiple inputs</b> is important. Strategists must analyze the <b>realities of the situation</b>, to guard against false assumptions about:', 'لازم نجمع معلومات من <b>أكتر من مصدر</b> ونحلل <b>الواقع</b>، عشان منبنيش على افتراضات غلط عن:')}</${P}>
          <${UL} items=${A ? ['<b>العملاء</b>', '<b>القدرة الإنتاجية</b>', '<b>التكنولوجيا</b> المتعلقة بالشغل'] : ['<b>customers</b>', '<b>production capability</b>', '<b>the relevant technology</b>']} />
          <${Grow} />
          <${Talk} who="mgr">${X('Everybody will love our new app!', 'الناس كلها هتحب التطبيق الجديد!')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('Did you ask any of us?', 'هو إنت سألت حد فينا؟')}</${Talk}>
          <${Hand}>${t('(the scene is ours)', '(الموقف من عندنا)')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('e-sw4', /SWOT\) Analysis” refers to:/)}</${Box}>
          <${Grow} />
          <${Talk} who="mgr">${X('We know our strengths and weaknesses. Is that enough?', 'إحنا عارفين نقط القوة والضعف بتاعتنا. مش كفاية؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('That is only half. Now look <b>out of the window</b>: opportunities and threats.', 'ده النص بس. دلوقتي بص <b>من الشباك</b>: فيه فرص وتهديدات بره.')}</${Talk}>`),
        page(html`<${Box} kind="exam">${mq('e-swo', /refers only to the internal/)}<${Gap} h=${12} />${mq('e-swb', /refers to the internal and external/)}</${Box}>`),
        page(html`
          <${H1}>${t('Two purposes', 'هدفين للتخطيط')}</${H1}>
          <${Def}>${X('<b>1- Protective:</b> it <b>decreases risk</b> by helping managers to identify and eliminate organizational problems <b>before they arise</b>.', 'الأول <b>protective</b>: <b>بيقلل المخاطر</b>، لأنه بيساعد المديرين يكتشفوا المشاكل ويشيلوها <b>قبل ما تحصل</b>.')}</${Def}>
          <${Def}>${X('<b>2- Affirmative:</b> it <b>increases the degree of organizational success</b> by helping the organization to reach its goals.', 'التاني <b>affirmative</b>: <b>بيزوّد درجة نجاح المنظمة</b>، لأنه بيساعدها توصل لأهدافها.')}</${Def}>
          <${P} small=${true}>${X('The book adds to the first: minimizing <b>uncertainties</b>.', 'والكتاب بيزوّد على الأول إنه بيقلل <b>عدم التأكد</b> (uncertainties).')}</${P}>
          <${Hand} red=${true}>${t('protect = risk down, affirm = success up', 'الحماية: مخاطر أقل. التاني: نجاح أكتر.')}</${Hand}>
          <${Grow} />
          <${Box} kind="relax">${S('Planning <b>does not eliminate risk</b> itself. It helps managers identify and eliminate <b>problems</b> before they arise (book).', 'التخطيط <b>مش بيلغي المخاطر</b> نفسها. هو بيساعد نشيل <b>المشاكل</b> قبل ما تحصل (من الكتاب).')}</${Box}>`, t('Two purposes', 'الهدفين')),

        page(html`<${Fig} name="ba-purposes" head=${t('One road, two purposes', 'طريق واحد وهدفين')} />`),
        page(html`<${Box} kind="exam">${mq('e-two', /two major purposes/)}<${Gap} h=${12} />${mq('e-both', /both protective and affirmative/)}</${Box}>`),
        page(html`
          <${H2}>${t('Now the swapped versions', 'ودلوقتي النسخ المتبدّلة')}</${H2}>
          <${Box} kind="exam">${mq('e-affp', /affirmative goal of planning/)}<${Gap} h=${12} />${mq('e-affi', /affirmative goal of influencing/)}</${Box}>`),

        page(html`
          <${H1}>${t('Four principles', 'أربع مبادئ')}</${H1}>
          <${OL} items=${A ? ['مبدأ <b>Contribution to purpose and objectives</b>: التخطيط <b>بيسهّل تحقيق</b> غرض المنظمة وأهدافها.', 'مبدأ <b>Primacy of planning</b>: التخطيط <b>بييجي قبل كل الوظايف الإدارية</b>.', 'مبدأ <b>Spread of planning</b>: <b>كل المديرين بيخططوا، بس على مستويات مختلفة</b>.', 'مبدأ <b>Effectiveness / efficiency of planning</b>: بنقيسه بمقدار اللي بيضيفه للأهداف <b>بتكلفة أقل</b>.'] : ['<b>Contribution to purpose and objectives:</b> it <b>facilitates the accomplishment</b> of the enterprise purpose and objectives.', '<b>Primacy of planning:</b> it <b>precedes all managerial functions</b>.', '<b>Spread of planning:</b> <b>all managers plan, but on different levels</b>.', '<b>Effectiveness / efficiency of planning:</b> it is measured by the amount it contributes to objectives in <b>lower costs</b>.']} />
          <${Grow} />
          <${Hand}>${t('Primacy comes from "prime": first. Spread: everybody.', 'كلمة primacy يعني الأولوية، و spread يعني منتشر عند الكل.')}</${Hand}>
          <${Box} kind="watch">${S('The exam keeps the sentence and <b>changes the name</b>. Find the key words: facilitates, precedes, all managers, lower costs.', 'الامتحان بيسيب الجملة و <b>يغيّر الاسم</b>. دوّر على الكلمات المفتاح:<span class="ltr">facilitates, precedes, all managers, lower costs</span>')}</${Box}>`, t('Four principles', 'المبادئ الأربعة')),

        page(html`<${Fig} name="ba-principles" head=${t('A picture for each one', 'صورة لكل واحد')} />`),
        page(html`
          <${H2}>${t('Name that principle (4 scenes, ours)', 'سمّي المبدأ (4 مواقف من عندنا)')}</${H2}>
          <${PrincipleGame} />`),
        page(html`<${Box} kind="exam">${mq('e-prim', /Primacy of Planning” means that:/)}</${Box}>
          <${Grow} />
          <${Talk} who="mgr">${X('Can we organize first and plan later?', 'ينفع ننظّم الأول ونخطط بعدين؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Organize <b>what</b>? The tasks come from the plan. That is primacy.', 'تنظّم <b>إيه</b>؟ المهام نفسها بتطلع من الخطة. هي دي الـ primacy.')}</${Talk}>`),
        page(html`<${Box} kind="exam">${mq('e-primtf', /Primacy of Planning” means that planning/)}<${Gap} h=${12} />${mq('e-cont', /Contribution to Purpose/)}</${Box}>`),

        page(html`
          <${H1}>${t('Six steps', 'ست خطوات')}</${H1}>
          <${OL} items=${A ? ['<b>نحدد الأهداف</b>، وإحنا واخدين بالنا من <b>الفرص والتهديدات</b> (تحليل الموقف).', '<b>نكتب البدايل</b>: الطرق المختلفة اللي توصّل للأهداف.', '<b>نحط الافتراضات (premises)</b> اللي البدايل مبنية عليها.', '<b>نختار أحسن بديل</b>، بأقل تكلفة وأعلى ربح.', '<b>نعمل خطط مساعدة وميزانيات</b> تدعم البديل اللي اخترناه.', '<b>ننفذ الخطط</b> (وده الـ organizing).'] : ['<b>Setting organizational goals and objectives</b>, putting into consideration the opportunities and threats (analyzing the situation).', '<b>Listing alternative ways</b> of reaching objectives.', '<b>Developing premises (assumptions)</b> on which alternative ways of accomplishing objectives are based.', '<b>Choosing the best alternative</b> for reaching objectives at the <b>lowest cost and highest profit</b>.', '<b>Developing supporting plans and budgets</b> to pursue the chosen alternative.', '<b>Putting the plans into action</b> (organizing).']} />
          <${Grow} />
          <${Hand}>${t('goals, alternatives, premises, choose, support, action', 'أهداف، بدايل، افتراضات، اختيار، خطط مساعدة، تنفيذ')}</${Hand}>`, t('Six steps', 'الخطوات الستة')),

        page(html`<${Fig} name="ba-plan-cafe" head=${t('The cafe goes through all six', 'الكافيه بيمشي في الستة')} />`),
        page(html`
          <${Box} kind="pencil" title=${t('Put the steps in order', 'رتّب الخطوات')}>${S('Do not look back.', 'من غير ما ترجع للصفحة اللي فاتت.')}</${Box}>
          <${OrderGame} id="ord6" list=${['Set goals and objectives', 'List alternative ways', 'Develop premises (assumptions)', 'Choose the best alternative', 'Develop supporting plans and budgets', 'Put the plans into action']} shown=${[3, 0, 5, 2, 4, 1]}
            good=${t('Exactly. The choice is in the middle: after the premises, before the budgets.', 'تمام. الاختيار في النص: بعد الافتراضات وقبل الميزانيات.')} bad=${t('Not quite. You cannot choose before you have the alternatives and their premises.', 'مش مظبوط. مينفعش تختار قبل ما يبقى عندك البدايل وافتراضاتها.')} />`),
        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-next', /What is the next step/)}<${Gap} h=${10} />${pq('p-low', /^According to the steps/)}</${Box}>`),
        page(html`
          <${Dumb} qa=${A ? [
            ['هي الـ premise إيه بالظبط؟', 'هي <b>افتراض</b>. البديل بيبقى كويس بس لو الافتراض طلع صح. زي: الطلبة هيشتروا أكتر لما السعر يقل (مثال من عندنا).'],
            ['وليه الـ SWOT مش خطوة من الستة؟', 'الخطوة الأولى بتقول ناخد بالنا من <b>الفرص والتهديدات</b>، ودول نص الـ SWOT.'],
            ['والميزانية جت مرتين؟', 'أيوه. في <b>الخطوة 5</b> بنعملها لدعم البديل، وهي كمان <b>نوع من الخطط</b> في قاعدة الهرم اللي جاي.'],
            ['والتخطيط بيخلص عند الخطوة 6؟', 'الخطوة 6 هي بداية التنفيذ. والخطة نفسها محتاجة <b>مراجعة دورية</b>، وهنشوف ده في الحدود وفي الحالة 9.']
          ] : [
            ['What exactly is a premise?', 'An <b>assumption</b>. The alternative is good only if the assumption is right. Like: students buy more when prices fall (our example).'],
            ['Why is SWOT not one of the six steps?', 'Step 1 already says to consider the <b>opportunities and threats</b>. That is half of SWOT.'],
            ['Do budgets appear twice?', 'Yes. In <b>step 5</b> they support the chosen alternative, and they are also a <b>type of plan</b>: the base of the pyramid on the next pages.'],
            ['Is planning finished after step 6?', 'Step 6 starts the action. The plan itself still needs <b>periodic revision</b>: see the limitations, and Case 9.']
          ]} />`),
        page(html`
          <${H1}>${t('Types of plans: a pyramid', 'أنواع الخطط: هرم')}</${H1}>
          <${P} small=${true}>${X('The <b>hierarchy of plans</b>. In 2023/24 the exam asked for this <b>diagram</b>.', 'اسمه <b>hierarchy of plans</b>. وامتحان <bdi dir="ltr">2023/24</bdi> طلب <b>الرسمة</b> دي.')}</${P}>
          <${Pyr} />
          <${P} small=${true}>${X('From the general reason for existing, at the top, down to <b>numbers</b>, at the base.', 'فوق السبب العام لوجود المنظمة، وتحت في القاعدة <b>أرقام</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('<b>Seven or eight?</b> The slide puts procedures and rules in one level: 7. The book defines them separately: 8. Both are the same list.', '<b>سبعة ولا تمانية؟</b> السلايد حاطة الإجراءات والقواعد في مستوى واحد فبقوا 7، والكتاب بيعرّفهم لوحدهم فبقوا 8. القايمة هي هي.')}</${Box}>`, t('Types of plans', 'أنواع الخطط')),

        page(html`
          <${H2}>${t('What each level means (book)', 'معنى كل مستوى (من الكتاب)')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1. Mission', 'المنظمة <b>موجودة عشان تعمل إيه</b>.'], ['2. Goals', '<b>النتايج النهائية</b> اللي عايزينها.'], ['3. Strategies', 'خطط عمل فيها <b>توزيع للموارد</b> اللازمة للأهداف.'], ['4. Policies', '<b>إرشادات للتفكير</b> في اتجاهات معينة وقت القرار.'], ['5. Procedures', '<b>خطوات</b> بنمشي عليها في موقف معين.'], ['5. Rules', 'تصرف محدد <b>مسموح أو ممنوع</b>.'], ['6. Programs', 'أهداف وسياسات وإجراءات وقواعد عشان <b>مشروع خاص</b>.'], ['7. Budgets', 'نتايج متوقعة <b>بالأرقام</b>: الفلوس هتيجي وهتتصرف إزاي في فترة معينة.']].map(r => ['<bdi dir="ltr">' + r[0] + '</bdi>', r[1]]) : [['1. Mission', 'What the organization is <b>existing to do</b>.'], ['2. Goals', '<b>Targets or end results</b> desired.'], ['3. Strategies', '<b>Action plans</b> implying <b>allocation of resources</b> needed to carry out goals.'], ['4. Policies', '<b>Guidelines for thinking</b> in certain directions of decision making.'], ['5. Procedures', '<b>Steps</b> to be followed in a certain situation.'], ['5. Rules', 'Specific action to be <b>allowed or prohibited</b>.'], ['6. Programs', 'Goals, policies, procedures, and rules to carry out a <b>special project</b>.'], ['7. Budgets', 'Expected results expressed in <b>numbers</b>: how funds will be obtained and spent in a given period.']]} />
          <${Grow} />
          <${Hand}>${t('rules are number 6 in the book, where the list has 8', 'الـ rules رقم 6 في الكتاب، لأن قايمته 8')}</${Hand}>`),

        page(html`<${Fig} name="ba-plan-pyramid" head=${t('Build it, with a school as the example (ours)', 'ابنيه، والمثال مدرسة (من عندنا)')} />`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Policy and Rule, two plans people confuse. (The dialogue is ours.)", 'كلام الليلة: الـ Policy والـ Rule، اتنين الناس بتخلط بينهم. (الحوار من عندنا.)')} />
          <${Chat} names=${['Policy', 'Rule']} lines=${A ? [
            [0, 'أنا <b>بوجّه تفكيرك</b> وإنت بتاخد القرار.'], [1, 'أنا مفيش فيا تفكير. <b>مسموح أو ممنوع</b>.'],
            [0, 'أنا بقول: نفضّل نرقّي من جوه الشركة.'], [1, 'وأنا بقول: ممنوع التدخين.'],
            [0, 'يعني ممكن حد يناقشني لو الحالة مختلفة.'], [1, 'معايا لأ. ده <b>تصرف محدد</b>.'],
            [0, 'بس إحنا الاتنين خطط!'], [1, 'أيوه، أنا في المستوى اللي تحتك على طول.']
          ] : [
            [0, 'I <b>guide your thinking</b> while you decide.'], [1, 'No thinking with me. <b>Allowed or prohibited</b>.'],
            [0, 'I say: prefer promoting from inside.'], [1, 'I say: no smoking.'],
            [0, 'So people can still judge each case.'], [1, 'Not mine. I am about <b>one specific action</b>.'],
            [0, 'But we are both plans!'], [1, 'Yes. I live one level below you.']
          ]} />
          <${Grow} />
          <${Hand}>${t('and a procedure is steps, while a program is a whole project', 'والـ procedure خطوات، أما الـ program فمشروع كامل')}</${Hand}>`),

        page(html`
          <${H2}>${t('Pencil: which type of plan?', 'امسك القلم: أنهي نوع خطة؟')}</${H2}>
          ${S('Match the type with its example. The examples are ours.', 'وصّل النوع بمثاله. الأمثلة من عندنا.')}
          <${Match} id="types" left=${['Mission', 'Strategy', 'Policy', 'Procedure', 'Rule', 'Budget']} right=${A ? ['إحنا عايزين دخل خمسة مليون ومصاريف أربعة', 'خمس خطوات لتسجيل طالب جديد', 'نفضّل نشتري من موردين محليين', 'الموبايل ممنوع في أوضة السيرفر', 'المستشفى موجودة عشان تعالج الناس', 'نوجّه فلوس أكتر للتدريب عشان نحقق الهدف'] : ['Income of 5 million, spending of 4 million', 'Five steps for registering a new student', 'Prefer buying from local suppliers', 'No mobile phones in the server room', 'The hospital exists to treat people', 'Put more money into training to reach the goal']} answer=${[4, 5, 2, 1, 3, 0]} />`),

        page(html`<${Box} kind="exam">${mq('e-pol', /“Policies” are considered/)}<${Gap} h=${12} />${mq('e-pr', /not considered from the various types/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Rebuild the pyramid from the top', 'ابني الهرم من فوق')}>${S('This is the exam drawing. Tap level 1 first.', 'دي رسمة الامتحان. ابدأ بالمستوى الأول.')}</${Box}>
          <${OrderGame} id="ord7" list=${['Purpose (Mission)', 'Goals (Objectives)', 'Strategies', 'Policies', 'Procedures & Rules', 'Programs', 'Budgets']} shown=${[4, 1, 6, 2, 0, 5, 3]}
            good=${t('Right. Now draw it on paper, with the numbers.', 'صح. دلوقتي ارسمه على ورقة ومعاه الأرقام.')} bad=${t('Not quite. Start with why the organization exists, end with numbers.', 'مش مظبوط. ابدأ بسبب وجود المنظمة، واختم بالأرقام.')} />`),

        page(html`
          <${H1}>${t('Five limitations', 'خمس حدود')}</${H1}>
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['النقطة (زي السلايد)', 'ببساطة'], ['Procedural inflexibilities', 'الإجراءات الجامدة بتصعّب التخطيط'], ['Refuse of change', 'الناس بتقاوم التغيير'], ['Shortage of information', 'التوقع بيبقى ضعيف'], ['Lack of attention to periodic revision', 'خطة محدش بيراجعها بتقدم'], ['Time and expenses', 'التخطيط نفسه بياخد وقت وفلوس']] : [['Limitation (slide)', 'In simple words'], ['1. Procedural inflexibilities', 'fixed procedures make it hard to plan efficiently'], ['2. Refuse of change', 'people resist change'], ['3. Shortage of information', 'the prediction is weak'], ['4. Lack of attention to periodic revision', 'a plan never reviewed becomes old'], ['5. Time and expenses', 'good planning costs time and money']]} />
          <${P} small=${true}>${X('<b>The book adds:</b> investment in <b>fixed capital</b> also limits the manager, and many limits come from <b>external factors</b>, such as government regulations and labor rules.', '<b>والكتاب بيزوّد:</b> الاستثمار في الـ <b>fixed capital</b> بيقيّد المدير، وفيه قيود من <b>عوامل خارجية</b> زي قوانين الحكومة وقواعد العمل.')}</${P}>
          <${Grow} />
          <${Hand}>${t('procedures, change, information, revision, time and money', 'إجراءات، تغيير، معلومات، مراجعة، وقت وفلوس')}</${Hand}>`, t('Limits and failure', 'الحدود والفشل')),

        page(html`<${Box} kind="exam">${mq('e-lim', /Procedural inflexibility/)}</${Box}>
          <${Box} kind="exam" title=${practice}>${pq('p-lim', /not one of the limitations/)}</${Box}>`),

        page(html`
          <${H2}>${t('Why plans fail: ten reasons (book)', 'الخطط بتفشل ليه: عشر أسباب (من الكتاب)')}</${H2}>
          <${OL} items=${A ? ['التخطيط <b>مش مربوط</b> بنظام الإدارة كله.', '<b>مش فاهمين</b> خطوات التخطيط المختلفة.', 'المديرين في المستويات المختلفة <b>مش مشاركين</b> كويس.', 'المسؤولية مرمية على <b>قسم التخطيط لوحده</b>.', 'الإدارة فاكرة إنها هتتحقق <b>بمجهود قليل</b>.', 'بنحاول نعمل <b>حاجات كتير مرة واحدة</b> في البداية.', 'الإدارة <b>مش بتشتغل بالخطة</b>.', 'بنخلط بين <b>التوقعات المالية</b> والتخطيط.', '<b>المدخلات</b> المستخدمة مش كفاية.', 'الإدارة مش شايفة <b>عملية التخطيط ككل</b>.'] : ['Planning is <b>not integrated</b> into the total management system.', 'A <b>lack of understanding</b> of the different steps of the planning process.', 'Management at different levels has <b>not properly engaged in</b> or contributed to planning activities.', 'Responsibility is wrongly vested <b>solely in the planning department</b>.', 'Management expects plans to be realized with <b>little effort</b>.', 'In starting formal planning, <b>too much is attempted at once</b>.', 'Management <b>fails to operate by the plan</b>.', '<b>Financial projections</b> are confused with planning.', '<b>Inadequate inputs</b> are used in planning.', 'Management fails to see the <b>overall planning process</b>.']} />`),

        page(html`
          <${H1}>${t('What makes a goal effective?', 'إيه اللي يخلي الهدف فعّال؟')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Clear', 'واضح'], ['Accurate', 'دقيق، محدش يختلف عليه'], ['Achievable', 'واقعي وممكن يتحقق'], ['Divisible', 'ينفع يتقسم لأجزاء أصغر'], ['Challenging', 'فيه تحدي يخلي الناس تجتهد'], ['Team-member participation', 'الفريق يشارك في وضعه وتحقيقه']] : [['1. Clear', 'no doubt about what is wanted ‡'], ['2. Accurate', 'exact, not vague ‡'], ['3. Achievable', 'realistic ‡'], ['4. Divisible', 'can be split into smaller parts ‡'], ['5. Challenging', 'pushes people to work harder ‡'], ['6. Team-member participation', 'in setting and achieving them']]} />
          <${P} small=${true}>${X('Achievable and challenging go together: goals that are <b>specific and moderately difficult</b> can motivate people to work harder, especially if reaching them is likely to bring rewards (book).', 'الـ achievable والـ challenging مش عكس بعض: الهدف <b>المحدد اللي صعوبته متوسطة</b> بيحفّز الناس، خصوصًا لو وراه مكافأة (من الكتاب).')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S("The revision sheet's model answer lists only the first <b>five</b>. The slide and the book have <b>six</b>. If asked for all, write six.", 'ورقة المراجعة كاتبة أول <b>خمسة</b> بس، والسلايد والكتاب فيهم <b>ستة</b>. لو طلب الكل اكتب الستة.')}</${Box}>`, t('Effective goals', 'الأهداف الفعالة')),

        page(html`<${Box} kind="exam">${mq('e-char', /main characteristics of the effective goals/)}</${Box}>
          <${Grow} />
          <${Two} a=${[t('Weak goal', 'هدف ضعيف'), t('"Let us do better."', '"عايزين نبقى أحسن."')]} b=${[t('Effective goal', 'هدف فعّال'), t('"Reach a 95% pass rate this year, 1% more each month, as the team agreed."', '"نوصل لنسبة نجاح <bdi dir="ltr">95%</bdi> السنة دي، زيادة <bdi dir="ltr">1%</bdi> كل شهر، زي ما الفريق اتفق."')]} />
          <${Hand}>${t('(our own example)', '(مثال من عندنا)')}</${Hand}>`),
        page(html`
          <${H2}>${t('Think like a planner (book)', 'فكّر زي المخطِّط (من الكتاب)')}</${H2}>
          <${TB} cols="1fr 1.25fr" head=${true} rows=${A ? [['أغلب الناس', 'المخطِّط'], ['بيطنّشوا المشكلة لحد ما تبقى مفيش منها مفر', 'قلقان محترف: بيدوّر على المشاكل المحتملة عشان يخففها'], ['بيبصوا من زاوية واحدة', 'بيبص من كذا زاوية، ويسأل: إيه الأحسن للكل؟'], ['بيحبوا المشاكل والحلول البسيطة', 'بيقدّر التعقيد، ويدوّر على الأسباب الأعمق، ويشتغل مع الغموض'], ['شايفين الحل الوسط ضعف وفشل', 'بيحب الحل الوسط، لأنه بيحل الخلاف وغالبًا بيوصّل لحلول أحسن'], ['بيمسكوا موضوع واحد في المرة', 'بيحلل كله مع بعض، فالقرار القصير يمشي مع الأهداف الطويلة']] : [['Most people', 'Planners'], ['Ignore problems until they become unavoidable', 'Professional worriers: seek out potential problems, so they can be mitigated'], ['Look from a single perspective', 'Consider multiple perspectives: "what is best for everybody overall?"'], ['Prefer simple problems and solutions', 'Appreciate complexity, search for underlying causes, work with uncertainty and ambiguity'], ['Consider compromise weakness and failure', 'Passionate about compromise: it resolves conflicts and often leads to better solutions'], ['Consider one issue at a time', 'Integrated analysis: short-term decisions are consistent with long-term goals']]} />
          <${Grow} />
          <${Talk} who="lens" think=${true}>${X('A professional worrier. At last, a job title for me.', 'قلقان محترف. أخيرًا وظيفة على مقاسي.')}</${Talk}>`, t('Planners', 'المخطِّط')),

        page(html`
          <${H2}>${t('Good, bad, and how to get the best (book)', 'المزايا والعيوب، وإزاي ينجح (من الكتاب)')}</${H2}>
          <${P} small=${true}>${X('<b>Advantages</b>', '<b>المزايا</b>')}</${P}>
          <${OL} items=${A ? ['المدير يبقى <b>باصص للمستقبل</b>.', 'بيساعد على <b>تنسيق القرارات</b>.', 'بيركز على <b>أهداف المنظمة</b>، لأنها نقطة البداية.', 'مش بيلغي المخاطر، بس بيساعد نشيل <b>المشاكل قبل ما تحصل</b>.'] : ['Helps managers to be <b>future-oriented</b>.', 'Helps managers <b>coordinate their decisions</b>.', '<b>Emphasizes organizational objectives</b>: they are the starting point.', 'Does not eliminate risk, but can help to eliminate <b>problems before they arise</b>.']} />
          <${P} small=${true}>${X('<b>Disadvantages:</b> (1) an <b>overemphasized</b> program can take much managerial time; (2) the <b>incorrect use</b> of the planning function.', '<b>العيوب:</b> (1) <b>المبالغة</b> فيه بتاخد وقت كبير من المديرين. (2) <b>الاستخدام الغلط</b> لوظيفة التخطيط.')}</${P}>
          <${P} small=${true}>${X('<b>To maximize its effectiveness</b>', '<b>عشان يبقى فعّال</b>')}</${P}>
          <${OL} items=${A ? ['<b>ميخدش وقت كتير</b>: نوازن بينه وبين باقي الوظايف.', '<b>الإدارة العليا تدعمه</b> وتشارك فيه.', 'الخطط تبقى <b>قابلة للتطبيق ومرنة</b>.'] : ['It should <b>not take much time</b>: balance it with organizing, staffing, influencing, controlling.', '<b>Top management support</b>: it should participate.', 'Plans should be <b>applicable and flexible</b>.']} />`),

        page(html`
          <${H1}>${t('Tools 1: forecasting', 'أول أداة: forecasting')}</${H1}>
          <${P} small=${true}>${X('All from the book. Begin with an honest and realistic appraisal of the current position: <b>situational analysis</b>. Its true purpose is to determine <b>which opportunities to pursue</b>. <b>Planning tools</b> are techniques managers can use to help develop plans.', 'ده كله من الكتاب. البداية تقييم صريح وواقعي للوضع دلوقتي، واسمه <b>situational analysis</b>، وهدفه نعرف <b>أنهي فرص نجري وراها</b>. وأدوات التخطيط أساليب بتساعد المدير يعمل الخطط.')}</${P}>
          <${Def}>${X('<b>Forecasting</b> is a planning tool used to <b>predict future environmental happenings</b> that will influence the operation of the organization.', 'الـ <b>forecasting</b> أداة <b>بنتوقع بيها أحداث المستقبل</b> اللي هتأثر على شغل المنظمة.')}</${Def}>
          <${Two} a=${[t('Qualitative', 'الـ Qualitative'), t('<b>Judgmental</b> forecast: predictions on <b>subjective opinions</b>.', 'توقع <b>judgmental</b>، مبني على <b>آراء شخصية</b>.')]} b=${[t('Quantitative', 'الـ Quantitative'), t('<b>Time-series analysis</b> is a widely used method.', 'أشهر طريقة <b>time-series analysis</b>، توقع بالأرقام.')]} />
          <${Grow} />
          <${Hand}>${t('three widely used: economic, sales, technological', 'أشهر تلاتة: اقتصادية، ومبيعات، وتكنولوجية')}</${Hand}>`, t('Planning tools', 'أدوات التخطيط')),

        page(html`<${Box} kind="exam" title=${practice}>${xq('x-ts', /sales figures of past years/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('opinions = judgmental, numbers over time = time-series', 'آراء يعني judgmental، وأرقام على مدار الوقت يعني time-series')}</${Hand}>`),

        page(html`
          <${H1}>${t('Tools 2: scheduling', 'تاني أداة: scheduling')}</${H1}>
          <${P} small=${true}>${X('<b>Scheduling</b> is the process of:', 'الـ <b>scheduling</b> تلات حاجات:')}</${P}>
          <${OL} items=${A ? ['نكتب <b>الأنشطة بالتفصيل</b> عشان نخلّص المهمة.', '<b>نوزّع الموارد</b> اللازمة ليها.', 'نعمل <b>جدول زمني</b> ونمشي عليه.'] : ['formulating <b>detailed listings of activities</b> that must be performed to accomplish a task,', '<b>allocating resources</b> necessary to complete the task,', 'setting up and following <b>timetables</b> for completing the task.']} />
          <${TB} cols="auto 1fr" rows=${A ? [['Gantt chart', 'رسمة <b>للمخطط والفعلي</b> على مدة المشروع. بسيطة، لمشروع بيتعمل مرة.'], ['Milestone chart', 'قايمة <b>بالأنشطة الفرعية</b> اللازمة للأنشطة الكبيرة. بسيطة، لمشروع بيتعمل مرة.'], ['PERT network', 'بيرتب الـ events والـ activities ومعاهم <b>تقدير للوقت</b>. للمشاريع <b>المعقدة</b>.']] : [['Gantt chart', 'Graphically depicts the <b>planned and actual progress</b> of work over the period of a project. Simple; one-time projects.'], ['Milestone chart', 'Lists the <b>sub-activities</b> needed for the major activities. Simple; one-time projects.'], ['PERT network', 'Sequences events and activities with <b>time estimates</b>. <b>Complicated</b> projects.']]} />`),

        page(html`<${Fig} name="ba-plan-charts" head=${t('The same shop on two charts', 'نفس المحل على رسمتين')} />`),

        page(html`
          <${Interview} title=${t('The Critical Path, exposed', 'الـ Critical Path على المكشوف')} sub=${t("This week's interview: the slowest one in the network. (Dialogue ours, facts from the book.)", 'حوار الأسبوع: أبطأ واحد في الشبكة. (الحوار من عندنا والكلام من الكتاب.)')} lines=${A ? [
            ['المذيع', 'الشبكة دي مكوّنة من إيه؟'], ['الـ Critical Path', 'من <b>events</b>، يعني نقط قرار أو إنجاز، و <b>activities</b>، يعني المجهود البدني والذهني اللي بيخلّص الـ event ‡.'],
            ['المذيع', 'والمدير بيعمل إيه؟'], ['الـ Critical Path', 'بيرتب كل الـ events، ويقدّر وقت كل activity بتلات تقديرات: <b>متفائل ومتشائم ومحتمل</b>.'],
            ['المذيع', 'وإنت مين فيهم؟'], ['الـ Critical Path', '<b>أطول سلسلة في الوقت</b>. وأنا اللي <b>بحدد مدة المشروع</b>.'],
            ['المذيع', 'والـ PERT بيفيد في حاجة تانية؟'], ['الـ Critical Path', 'بيقدّر <b>الموارد والتكاليف</b> كمان. وساعات بنحسب الوقت المتوقع بالـ frequency distributions.']
          ] : [
            ['Head First', 'What is a PERT network made of?'], ['Critical Path', '<b>Events</b>, points of decision or accomplishment, and <b>activities</b>, the physical and mental effort required to complete an event ‡.'],
            ['Head First', 'What must the manager do?'], ['Critical Path', 'Sequence all the events and estimate the time of each activity: <b>optimistic, pessimistic, and probable</b>.'],
            ['Head First', 'And you?'], ['Critical Path', 'The <b>most time-consuming sequence</b> of activities and events. I determine the <b>duration of the project</b>.'],
            ['Head First', 'Anything else PERT can do?'], ['Critical Path', 'Estimate <b>resources and costs</b>. And frequency distributions sometimes help to calculate expected times.']
          ]} />
          <${Grow} />
          <${Hand}>${t('‡ the book prints "typical and mental"', '‡ الكتاب كاتب typical وغالبًا قصده physical')}</${Hand}>`),

        page(html`<${Fig} name="ba-critical-path" head=${t('Move the days', 'حرّك الأيام')} />`),
        page(html`<${Box} kind="exam" title=${practice}>${xq('x-cp', /three paths/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('add each path, then take the biggest sum', 'اجمع كل مسار، وخد أكبر مجموع')}</${Hand}>`),
        page(html`
          <${H1}>${t('Why have goals? (book)', 'ليه يبقى فيه أهداف؟ (من الكتاب)')}</${H1}>
          <${OL} items=${A ? ['بتدّي <b>إرشاد واتجاه واحد</b> للناس.', 'بتأثر على <b>باقي التخطيط</b>: هدف كويس يطلّع تخطيط كويس، والتخطيط الكويس يسهّل أهداف المستقبل.', 'مصدر <b>تحفيز</b>.', 'وسيلة فعالة <b>للتقييم والرقابة</b>.'] : ['They provide <b>guidance and a unified direction</b> for people.', 'They strongly <b>affect other aspects of planning</b>: effective goal setting promotes good planning, and good planning facilitates future goal setting.', 'They can be a source of <b>motivation</b>.', 'They provide an effective mechanism for <b>evaluation and control</b>.']} />
          <${H2}>${t('Kinds: by level, area, time frame', 'أنواعها: بالمستوى والمجال والمدة')}</${H2}>
          <${UL} items=${A ? ['<b>المجال:</b> زي العمليات والتسويق والمالية.', '<b>المدة:</b> الـ strategic طويل، والـ tactical متوسط، والـ operational قصير.', '<b>مدة محددة:</b> نفتح <bdi dir="ltr">150</bdi> مطعم جديد في عشر سنين.', '<b>مدة مفتوحة:</b> نحافظ على نمو <bdi dir="ltr">10%</bdi> كل سنة.'] : ['<b>Area:</b> such as operations, marketing, and finance.', '<b>Time frame:</b> strategic is long-term, tactical intermediate-term, operational short-term.', '<b>Explicit time frame:</b> open 150 new restaurants during the next ten years.', '<b>Open-ended:</b> maintain 10% annual growth.']} />`, t('Organizational goals', 'أهداف المنظمة')),

        page(html`
          <${H2}>${t('Four levels of goals (book)', 'أربع مستويات للأهداف (من الكتاب)')}</${H2}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['المستوى', 'معناه', 'مين بيحطه'], ['Mission', 'الغرض الأساسي للمنظمة', 'مجلس الإدارة والإدارة العليا'], ['Strategic', 'للإدارة العليا', 'مجلس الإدارة والإدارة العليا'], ['Tactical', 'للإدارة الوسطى', 'العليا والوسطى مع بعض'], ['Operational', 'للمستوى الأدنى', 'الوسطى والأدنى مع بعض']] : [['Level', 'Set by and for', 'Who sets it'], ['Mission', "states the organization's fundamental purpose", 'board of directors and top managers'], ['Strategic', 'top management', 'board of directors and top managers'], ['Tactical', 'middle managers', 'top and middle managers together'], ['Operational', 'lower-level managers', 'middle and lower-level managers jointly']]} />
          <${P} small=${true}>${X('"Long-term" itself <b>varies by level</b>:', 'حتى معنى "طويل المدى" <b>بيتغير حسب المستوى</b>:')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['المدى', 'في الـ strategic', 'في الـ operational'], ['طويل', 'عشر سنين أو أكتر', 'سنتين أو تلاتة'], ['متوسط', 'حوالي خمس سنين', '-'], ['قصير', 'حوالي سنة', 'أسابيع أو أيام']] : [['Term', 'Strategic level', 'Operational level'], ['Long', 'ten years or longer', 'two or three years'], ['Intermediate', 'around five years', '-'], ['Short', 'around one year', 'weeks or even days']]} />`),

        page(html`
          <${H2}>${t('Who sets the goals? (book)', 'مين بيحط الأهداف؟ (من الكتاب)')}</${H2}>
          <${P} small=${true}>${X('<b>All managers</b>, each at his or her own level. Many also set <b>individual goals</b>: career paths, informal work-related goals.', '<b>كل المديرين</b>، كل واحد حسب مستواه. وكتير منهم بيحطوا <b>أهداف شخصية</b> كمان، زي مسارهم الوظيفي.')}</${P}>
          <${Two} a=${['Top-Down', t('<b>Upper level managers</b> determine goals and objectives for subordinates.', '<b>المديرين الكبار</b> بيحددوا الأهداف للمرؤوسين.')]} b=${['Bottom-Up', t('<b>Subordinates initiate</b> the goals for their positions, and present them to their superiors.', '<b>المرؤوسين هم اللي بيبدأوا</b> ويعرضوا أهدافهم على رؤسائهم.')]} />
          <${P} small=${true}>${X('Both are essential. The emphasis depends on: <b>situation, size, culture, leadership style</b>.', 'الاتنين مهمين. والتركيز حسب: <b>الموقف، والحجم، والثقافة، وأسلوب القيادة</b>.')}</${P}>
          <${Def}>${X('<b>Optimizing:</b> balancing and reconciling possible <b>conflicts between goals</b>.', 'الـ <b>optimizing</b>: نوازن ونوفّق بين <b>الأهداف المتعارضة</b>.')}</${Def}>
          <${P} small=${true}>${X('The manager looks for inconsistencies, then either pursues <b>one goal to the exclusion</b> of another, or finds a <b>midrange target</b> between the extremes.', 'المدير بيدوّر على التعارض، وبعدها يا إما يمشي ورا <b>هدف واحد ويسيب التاني</b>، يا إما يلاقي <b>نقطة وسط</b> بين الطرفين.')}</${P}>`, t('Setting goals and MBO', 'وضع الأهداف والـ MBO')),

        page(html`
          <${H2}>MBO</${H2}>
          <${Def}>${X('<b>Management by Objectives (MBO)</b> is the most widely used <b>formal system</b> of <b>goal setting, planning, and reviewing</b> (book).', 'الـ <b>MBO</b> يعني الإدارة بالأهداف، وهو أشهر <b>نظام رسمي</b> <b>لوضع الأهداف والتخطيط والمراجعة</b> (من الكتاب).<span class="ltr">Management by Objectives</span>')}</${Def}>
          <${OL} items=${A ? ['أهداف <b>المنظمة</b>.', 'أهداف <b>الوحدة</b>.', '<b>اقتراحات</b> أعضاء المجموعة عن أهدافهم.', '<b>نتفاوض أو نوافق</b> على الاقتراحات.', '<b>خطط التنفيذ</b>.', '<b>مراجعة الأداء</b> (feedback).'] : ['Establishing <b>organizational goals</b>.', 'Establishing <b>unit objectives</b>.', 'Obtaining <b>proposals from group members</b> about their objectives.', '<b>Negotiating or agreeing</b> to proposals.', 'Developing <b>action plans</b>.', '<b>Reviewing performance</b> (feedback).']} />
          <${Grow} />
          <${Hand}>${t('our reading: steps 1 and 2 go down, step 3 comes up', 'ملاحظة من عندنا: أول خطوتين نازلين لتحت، والتالتة طالعة لفوق')}</${Hand}>`),
        page(html`<${Fig} name="ba-mbo" head=${t('Watch the arrows', 'تابع الأسهم')} />`),
        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${xq('x-mbo', /comes directly after establishing/)}<${Gap} h=${10} />${xq('x-bu', /Employees propose the goals/)}</${Box}>`),

        page(html`
          <${H1}>${t('Plans change. So do people?', 'الخطط بتتغير. والناس؟')}</${H1}>
          <${P} small=${true}>${X('Planning must include <b>awareness and acceptance of change</b> (book). People often resist, so managers build awareness, an ability to forecast change, and a welcoming attitude. <b>Change is more acceptable when:</b>', 'التخطيط لازم يكون فيه <b>وعي بالتغيير وقبول ليه</b> (من الكتاب). والناس بتقاوم، فالمدير يبني الوعي، والقدرة على التوقع، والترحيب بيه. <b>التغيير بيتقبل أكتر لما:</b>')}</${P}>
          <${OL} items=${A ? ['يبقى <b>مفهوم</b>.', '<b>ميهددش الأمان</b>.', 'المتأثرين بيه <b>شاركوا في عمله</b>، مش اتفرض من بره.', 'ييجي بعد <b>تغييرات ناجحة</b>، مش فاشلة.', 'يبدأ بعد ما <b>نستوعب اللي قبله</b>.', 'يبقى <b>متخطط</b>، مش تجربة.', 'الناس <b>جديدة في الشغل</b>.', 'الناس <b>تشارك في فوايده</b>.', 'المنظمة <b>متدربة</b> على قبوله.'] : ['it is <b>understood</b>;', 'it <b>does not threaten security</b>;', 'those affected have <b>helped create it</b>, rather than it being externally imposed;', 'it follows <b>successful changes</b>, not failures;', 'it starts after <b>prior change has been assimilated</b>;', 'it has been <b>planned</b>, not experimental;', 'people are <b>new on the job</b>;', 'people <b>share in the benefits</b>;', 'the organization has been <b>trained</b> to accept change.']} />`, t('Change and Case 9', 'التغيير والحالة 9')),

        page(html`
          <${H2}>${t('Case 9: the plan is never finished', 'الحالة 9: الخطة عمرها ما بتخلص')}</${H2}>
          <${P} small=${true}>${X('<b>Craig Knouf</b> is the founder and CEO of <b>Associated Business Systems</b>, an office equipment supplier in Portland, Oregon.', 'صاحب شركة <b>Associated Business Systems</b> ومديرها هو <b>Craig Knouf</b>. الشركة بتورّد أجهزة مكتبية في Portland بولاية Oregon.')}</${P}>
          <${UL} items=${A ? ['بيعتبر الخطة <b>شغل مستمر</b>.', 'أغلب الشركات بتراجعها مرة في السنة، وهو <b>كل شهر</b> مع <b>سبع نواب</b>.', 'عدّلها أكتر من <bdi dir="ltr">120</bdi> مرة من سنة <bdi dir="ltr">1997</bdi>.', 'مراجعة شهرية كشفت إن مبيعات أجهزة الـ <b>scanning</b> بتزيد، فضاف منها بسرعة.', 'الإيرادات كبرت من <bdi dir="ltr">$880,000</bdi> لأكتر من <bdi dir="ltr">$32.5 million</bdi>.'] : ['He treats the business plan as a <b>work in progress</b>.', 'Most firms review it once a year; he does it <b>every month</b>, with his <b>seven vice presidents</b>.', 'He has revised it <b>over 120 times since 1997</b>.', 'A monthly review showed rising sales of equipment with <b>scanning</b>, so he quickly added such products.', 'Revenues grew from <b>$880,000</b> to over <b>$32.5 million</b>.']} />
          <${Grow} />
          <${Box} kind="brain">${S('Which of the five limitations does he answer?', 'أنهي واحد من الحدود الخمسة هو حلّه؟')}
            <${Reveal} id="case"><${Hand}>${t('Lack of attention to periodic revision', 'عدم الاهتمام بالمراجعة الدورية')}</${Hand}></${Reveal}></${Box}>`),
        page(html`<${Fig} name="ba-plan-review" head=${t('Why every month?', 'ليه كل شهر؟')} />`),

        page(html`
          <${H2}>${t('Exam corner: written questions', 'ركن الامتحان: الأسئلة المقالي')}</${H2}>
          <${P} small=${true}>${X('<b>2024/25:</b> the characteristics of effective goals and objectives (set only 4).', 'امتحان <bdi dir="ltr">2024/25</bdi>: صفات الأهداف الفعالة، اكتب أربعة بس.')}</${P}>
          <${Reveal} id="w1"><${Hand}>${t('any four: clear, accurate, achievable, divisible, challenging, team-member participation', 'أي أربعة: واضحة، دقيقة، ممكنة، تتقسم، فيها تحدي، الفريق يشارك')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24:</b> illustrate using a diagram the various types of plans (hierarchy of plans).', 'امتحان <bdi dir="ltr">2023/24</bdi>: وضّح برسمة أنواع الخطط (hierarchy of plans).')}</${P}>
          <${Reveal} id="w2"><${Pyr} /></${Reveal}>
          <${P} small=${true}>${X('<b>From the lecture (slide 12):</b> the purposes and principles, the main steps, some of the limitations.', '<b>ومن أسئلة المحاضرة (سلايد 12):</b> الأهداف والمبادئ، والخطوات الأساسية، وبعض الحدود.')}</${P}>
          <${Reveal} id="w3"><${Hand}>${t('2 purposes + 4 principles, 6 steps, 5 limitations', 'هدفين و 4 مبادئ، و 6 خطوات، و 5 حدود')}</${Hand}></${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? [
            'التخطيط: <b>تحديد المهام</b> اللي لازم تتعمل عشان نحقق أهداف المنظمة.', 'المدد: الـ strategic طويل، والـ intermediate متوسط، والـ operational قصير.', 'الـ SWOT بيبص على البيئة <b>الداخلية والخارجية</b>.', 'الـ protective بيقلل المخاطر، والـ affirmative بيزوّد النجاح.', 'المبادئ: contribution، و primacy، و spread، و effectiveness.', 'الخطوات: أهداف، بدايل، افتراضات، اختيار، خطط مساعدة وميزانيات، تنفيذ.', 'الهرم: رسالة، أهداف، استراتيجيات، سياسات، إجراءات وقواعد، برامج، ميزانيات.', 'الحدود: جمود الإجراءات، رفض التغيير، نقص المعلومات، عدم المراجعة، الوقت والتكاليف.', 'الـ critical path <b>أطول</b> مسار، وبيحدد مدة المشروع.'
          ] : [
            'Planning = <b>determining tasks</b> to achieve the organizational goals.', 'Strategic long-term, intermediate medium-term, operational short-term.', 'SWOT scans the internal <b>and</b> external environments.', 'Protective: risk down. Affirmative: success up.', 'Principles: contribution, primacy, spread, effectiveness / efficiency.', 'Steps: goals, alternatives, premises, choose, supporting plans and budgets, action.', 'Pyramid: mission, goals, strategies, policies, procedures &amp; rules, programs, budgets.', 'Limits: procedural inflexibilities, refuse of change, shortage of information, no periodic revision, time and expenses.', 'Critical path = the <b>longest</b> path = the project duration.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You have a plan now', 'دلوقتي عندك خطة')}</${H1}>
            <${P}>${t('Step 6: put it into action.', 'فاضل الخطوة السادسة: نفّذها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
