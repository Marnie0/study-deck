// Head First chapter for Business Administration Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The Staffing Process: the definition, HRM and its five components (figure 12), planning and job analysis (figure 13), external and internal recruiting, the six selection tools,
// interviews, training and development, performance appraisal and feedback, pay and benefits, labor relations, and the book's two cases.
// Every fact comes from the lecture's notes; analogies, scenarios and numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ba5')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba5';
    s.textContent = `
.hfb .hf-ba5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba5-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ba5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba5-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba5-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ba5-two p{ line-height:1.52; }
.hfb .hf-ba5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b5; }
.hfb .hf-ba5-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b5; }
.hfb .hf-ba5-ol li::before{ content:counter(b5); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba5-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ba5-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba5-tabs{ display:flex; gap:4px; }
.hfb .hf-ba5-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba5-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba5-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba5-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba5-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba5-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ba5-pick{ display:grid; gap:4px; }
.hfb .hf-ba5-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba5-p2{ grid-template-columns:1fr 1fr; }
.hfb .hf-ba5-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba5-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba5-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ba5-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ba5-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Which selection tool? our own scenarios, one for each of the book's six tools
  const TOOLS = ['Background information', 'Interviews', 'Paper-and-pencil tests', 'Physical ability tests', 'Performance tests', 'References'];
  const SCN = [
    { a: 4, en: 'A bakery asks the applicant to bake ten loaves while the owner watches.', ar: 'مخبز طلب من المتقدم يخبز عشر أرغفة قدام صاحب المخبز.', w: 'baking is an actual task of this job.', wa: 'الخبيز مهمة حقيقية من الشغل نفسه.' },
    { a: 0, en: 'The manager reads the resumes and puts aside everyone without the required degree.', ar: 'المدير قرا الـ resumes واستبعد كل اللي معندوش الشهادة المطلوبة.', w: 'applications and resumes help to screen out applicants lacking key qualifications.', wa: 'طلب التوظيف والـ resume بيساعدوا نستبعد اللي ناقصه مؤهل أساسي.' },
    { a: 3, en: 'Applicants for a package delivery job lift and carry heavy boxes, to measure strength and stamina.', ar: 'المتقدمين لتوصيل الطرود بيشيلوا صناديق تقيلة، عشان نقيس القوة والتحمل.', w: 'the target is physical strength and stamina.', wa: 'المقصود قياس القوة البدنية والتحمل.' },
    { a: 5, en: 'After choosing one applicant, the manager calls his college instructor and asks for candid information.', ar: 'بعد ما اختار واحد، المدير كلّم أستاذه في الكلية وطلب رأيه بصراحة.', w: 'a knowledgeable source is asked, at the end, to confirm the decision.', wa: 'سألنا حد يعرفه في الآخر، عشان نأكد القرار.' },
    { a: 2, en: 'Applicants answer a written test of verbal comprehension and numerical skills.', ar: 'المتقدمين بيحلّوا امتحان مكتوب في الفهم اللغوي والحساب.', w: 'this is an ability test, one of the two kinds of paper-and-pencil tests.', wa: 'ده ability test، وهو نوع من الاختبارات الورقية.' },
    { a: 1, en: 'The manager asks each applicant: "What are your unique qualifications for this position?"', ar: 'المدير بيسأل كل متقدم: إيه المؤهلات اللي بتميزك للوظيفة دي؟', w: 'it is a standard question of a structured interview.', wa: 'ده سؤال ثابت في مقابلة structured.' }
  ];
  function ToolGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('tl:k', 0), [pick, setPick] = H.K.useSlot('tl', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba5-game hf-in">
      <div className="hf-ba5-tabs" dir="ltr" role="group" aria-label="Scenarios">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scenario ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba5-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba5-pick hf-ba5-p2" dir="ltr">${TOOLS.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba5-fb">${p == null ? (ar ? 'اختار الأداة المستخدمة في الموقف ده.' : 'Pick the tool used in this scenario.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 6</bdi></span>`}</div></div>`;
  }

  // Tap the stages of filling a job in the right order
  const STG = ['Human resources planning and job analysis', 'Determine recruitment and selection needs', 'Recruitment: develop a pool', 'Selection: choose from the pool'], SHOWN = [3, 1, 2, 0];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 4, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-ba5-game hf-in">
      <div className="hf-ba5-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${STG[j]}</button>`; })}</div>
      <p className="hf-ba5-fb">${!full ? (ar ? 'اضغط على المراحل بالترتيب الصح. لو غلطت اضغط على المرحلة تاني.' : 'Tap the stages in the right order. Tap one again to take it back.') : good ? (ar ? 'تمام! الأول تعرف محتاج مين، وبعدين تجمع ناس، وبعدين تختار.' : 'Exactly. Know what you need, then build the pool, then choose.') : (ar ? 'مش مظبوط. مينفعش تختار من مجموعة لسه متكوّنتش، ولا تعلن قبل ما تعرف محتاج مين.' : 'Not quite. You cannot choose from a pool that does not exist, or recruit before you know what you need.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ba[5] = {
    title: 'The Staffing Process', kicker: 'Chapter 5', run: 'staffing',
    ar: { title: 'الـ Staffing: الناس الصح في المكان الصح', kicker: 'الفصل 5', run: 'الـ staffing' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[5]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ba5-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head, plain }) => html`<div className="hf-ba5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 && !plain ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba5-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You need one more player for your football team, and the match is on Friday. Where do you look? How do you choose? And how do you make him stay for the next match?', 'فريق الكورة بتاعك ناقصه لاعب والماتش يوم الجمعة. هتدوّر فين؟ وهتختار إزاي؟ وهتعمل إيه عشان يكمّل معاكم الماتش اللي بعده؟')}</${Box}>
          <${P} small=${true}>${X('Look, choose, develop, keep. An organization does the same with its people. That is this whole chapter. (The team is ours.)', 'ندوّر، ونختار، ونطوّر، ونحافظ. المؤسسة بتعمل كده بالظبط مع موظفيها، وهو ده الفصل كله. (الفريق مثال من عندنا.)')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are easy mistakes.', '<b>خلّي بالك!</b> دي غلطات سهل تقع فيها.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A printing mistake in the book that we corrected, or a fact the book does not give.', 'العلامة دي معناها غلطة طباعة في الكتاب صلّحناها، أو معلومة مش موجودة في الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>Staffing` : html`Chapter five<br/>Staffing`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('An Empty Chair Does No Work', 'الكرسي الفاضي مبيشتغلش')}</${H1}></div>
          <${Talk} who="mgr">${X('The plan is ready and the structure is drawn. So who will do the work?', 'الخطة جاهزة والهيكل مرسوم. طب مين اللي هيشتغل؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Me! Pick me!', 'أنا! اختارني أنا!')}</${Talk}>
          <${Talk} who="lens">${X('Slowly. Are you the <b>right person</b>, for the <b>right place</b>, at the <b>right time</b>?', 'بالراحة. إنت <b>الشخص الصح</b>، في <b>المكان الصح</b>، في <b>الوقت الصح</b>؟')}</${Talk}>
          <${P} small=${true}>${X('In this chapter: what staffing is, the <b>5 components</b> of HRM, the <b>6 selection tools</b>, the <b>3 appraisals</b>, the <b>7 feedback guidelines</b>, pay, and unions.', 'في الفصل ده: يعني إيه staffing، و <b>5 مكونات</b> للـ HRM، و <b>6 أدوات</b> للاختيار، و <b>3 أنواع</b> تقييم، و <b>7 نصايح</b> للـ feedback، والمرتبات، والنقابات.')}</${P}>`, t('What is staffing?', 'يعني إيه staffing؟')),

        page(html`
          <${H1}>${t('What is staffing?', 'يعني إيه staffing؟')}</${H1}>
          <${Def}>${X('Staffing is the process by which the organization <b>creates a pool of applicants</b> and <b>makes a choice from that pool</b> to provide <b>the right person in the right place at the right time</b>.', 'المؤسسة <b>بتكوّن مجموعة متقدمين</b> وبعدين <b>بتختار منهم</b>، عشان تجيب الشخص الصح في المكان الصح في الوقت الصح. احفظه بالإنجليزي:<span class="ltr">"the process by which the organization creates a pool of applicants and makes a choice from that pool to provide the right person in the right place at the right time"</span>')}</${Def}>
          <${UL} items=${A ? ['هو الوظيفة <b>التالتة</b> للإدارة: بعد الـ planning والـ organizing، وقبل الـ leading (أو influencing) والـ controlling.', 'تكوين المجموعة اسمه <b>recruitment</b>، والاختيار منها اسمه <b>selection</b>.'] : ['It is the <b>third managerial function</b>: planning, organizing, <b>staffing</b>, leading (influencing), controlling.', 'Creating the pool is <b>recruitment</b>. Choosing from it is <b>selection</b>.']} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Staffing</b> is a managerial function. A <b>staff position</b> (Lecture 4) provides expertise, advice, and support for line positions.', 'الـ <b>staffing</b> وظيفة من وظايف الإدارة. لكن الـ <b>staff position</b> (المحاضرة الرابعة) منصب بيقدّم خبرة ونصيحة ودعم للـ line positions.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-staff', /Match the term.*Staffing/)}</${Box}>`),

        page(html`
          <${H1}>${t('Managing the people: HRM', 'إدارة الناس: الـ HRM')}</${H1}>
          <${P} small=${true}>${X('Managers are responsible for <b>acquiring, developing, protecting, and utilizing</b> the resources an organization needs to be efficient and effective.', 'المدير مسؤول إنه <b>يجيب</b> الموارد و <b>يطوّرها</b> و <b>يحميها</b> و <b>يستخدمها</b>، عشان المؤسسة تبقى efficient و effective.')}</${P}>
          <${Def}>${X('<b>Human resources:</b> the people involved in the production and distribution of goods and services. <b>All</b> members, from top managers to entry-level employees.', 'الـ <b>human resources</b>: الناس اللي بيشتغلوا في إنتاج وتوزيع السلع والخدمات. <b>كلهم</b>، من الـ top managers لحد الموظف اللي لسه بيبدأ.')}</${Def}>
          <${Def}>${X('<b>Human Resources Management:</b> all activities the managers engage in to <b>attract and retain employees</b>, and to ensure that they <b>perform at a high level</b> and <b>contribute to the accomplishment of organizational goals</b>.', 'الـ <b>HRM</b>: كل الأنشطة اللي المديرين بيعملوها عشان <b>يجذبوا الموظفين ويحافظوا عليهم</b>، ويتأكدوا إن <b>أداءهم عالي</b> و <b>بيساهموا في تحقيق أهداف المؤسسة</b>.')}</${Def}>
          <${Grow} />
          <${Hand} arrow="up">${t("these activities make the HRM system, tailored to the organization's strategy and structure", 'الأنشطة دي مع بعض هي الـ HRM system، وبيتفصّل على الـ strategy والـ structure')}</${Hand}>`, t('HRM and its five components', 'الـ HRM ومكوناته الخمسة')),

        page(html`<${Fig} name="ba-hrm-web" head=${t('Five components, and none of them works alone', 'خمس مكونات، ومفيش واحد فيهم لوحده')} />`),

        page(html`
          <${H2}>${t('Four headings, five components', 'أربع عناوين وخمس مكونات')}</${H2}>
          <${TB} cols="92px 1fr" head=${true} rows=${A ? [['العنوان', 'المكوّن'], ['Attracting', '<b>1. التعيين والاختيار</b> <bdi dir="ltr">(recruitment and selection)</bdi>: نكوّن مجموعة مؤهلين ونختار منها'], ['Developing', '<b>2. التدريب والتطوير</b> <bdi dir="ltr">(training and development)</bdi>: معرفة ومهارات للشغل الحالي وللمسؤوليات الجديدة'], ['Developing', '<b>3. تقييم الأداء والـ feedback</b>: نقيّم الأداء ونشارك التقييم مع الموظف'], ['Maintaining', '<b>4. المرتبات والمزايا</b> (pay and benefits): مرتب أساسي وزيادات ومكافآت ومزايا'], ['Managing labor relations', '<b>5. علاقات العمل</b> (labor relations): علاقة شغل فعالة مع النقابات']] : [['Heading', 'Component'], ['Attracting', '<b>1. Recruitment and selection:</b> develop a pool of qualified candidates, then choose from it'], ['Developing', '<b>2. Training and development:</b> knowledge and skills for current jobs and for new responsibilities'], ['Developing', '<b>3. Performance appraisal and feedback:</b> evaluate performance and share the evaluation with subordinates'], ['Maintaining', '<b>4. Pay and benefits</b> (compensation): base salaries, pay raises, bonuses, and benefits'], ['Managing labor relations', '<b>5. Labor relations:</b> effective working relationships with the labor unions']]} />
          <${Grow} />
          <${Hand}>${t('"developing" holds two components: that is why 4 headings cover 5', 'الـ developing جواه مكوّنين، عشان كده 4 عناوين بيغطوا 5 مكونات')}</${Hand}>`),

        page(html`
          <${H2}>${t('Asked in two finals', 'جه في امتحانين')}</${H2}>
          <${Box} kind="exam">${mq('e-five', /basic functions of HRM/)}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('learn the five in order: one foreign word makes it False', 'احفظ الخمسة بالترتيب: كلمة غريبة واحدة تخليها غلط')}</${Hand}>`),

        page(html`
          <${H1}>${t('Pool first, choice second', 'نجمع الأول وبعدين نختار')}</${H1}>
          <${Two} a=${['Recruitment', t('All the activities managers engage in to <b>develop a pool of qualified candidates for open positions</b>.', 'كل الأنشطة اللي المدير بيعملها عشان <b>يجمع مجموعة مرشحين مؤهلين</b> للوظايف الفاضية.')]} b=${['Selection', t('The process by which managers <b>determine the relative qualifications</b> of job applicants and their <b>potential for performing well</b> in a particular job.', 'المدير <b>يقارن مؤهلات المتقدمين</b> ببعض، ويشوف <b>مين متوقع يشتغل كويس</b> في الوظيفة دي بالذات.')]} />
          <${Talk} who="mgr">${X('Great. I will put the ad online tonight!', 'حلو. هنزّل الإعلان الليلة!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('An ad for <b>which</b> job? Asking for <b>what</b>? Two things come first.', 'إعلان عن <b>أنهي</b> وظيفة؟ وطالب <b>إيه</b>؟ فيه حاجتين قبل كده.')}</${Talk}>
          <${OL} items=${A ? ['الـ <b>human resources planning</b>', 'الـ <b>job analysis</b>']: ['<b>Human resources planning</b>', '<b>Job analysis</b>']} />`, t('Before recruiting', 'قبل التعيين')),

        page(html`<${Fig} name="ba-before-recruiting" head=${t("The book's figure 13, box by box", 'شكل 13 في الكتاب، مربع مربع')} />`),

        page(html`
          <${H2}>${t('Human resources planning', 'تخطيط الموارد البشرية')}</${H2}>
          <${Def}>${X('All the activities managers engage in to <b>forecast their current and future human resources needs</b>.', 'كل الأنشطة اللي المدير بيعملها عشان <b>يتوقع احتياجه من الموظفين دلوقتي وبعدين</b>.')}</${Def}>
          <${TB} cols="80px 1fr" rows=${A ? [['Current', 'اللي محتاجينهم <b>النهارده</b> عشان نقدّم سلع وخدمات جودتها عالية'], ['Future', 'اللي هنحتاجهم <b>بعدين</b> عشان نحقق الأهداف طويلة المدى'], ['Demand', 'المؤهلات <b>والأعداد</b> اللي المؤسسة هتحتاجها، حسب أهدافها واستراتيجياتها'], ['Supply', 'المتاح: <b>الموظفين الحاليين</b> ومؤهلاتهم، دلوقتي وبعدين، والمؤهلين في <b>سوق العمل برّه</b>']] : [['Current needs', 'Employees needed <b>today</b> to provide high-quality goods and services'], ['Future needs', 'Employees needed <b>at some later date</b> to achieve long-term goals'], ['Demand forecasts', 'The <b>qualifications and numbers</b> of employees the organization will need, given its goals and strategies'], ['Supply forecasts', 'The availability and qualifications of <b>current employees</b>, now and in the future, and the supply of qualified workers in the <b>external labor market</b>']]} />
          <${Grow} />
          <${Box} kind="relax">${S('Sometimes the result is <b>outsourcing</b>: managers <b>contract with people who are not members of their organization</b> to produce goods and services.', 'أحيانًا النتيجة تبقى <b>outsourcing</b>: بدل ما نعيّن، <b>نتعاقد مع ناس مش أعضاء في المؤسسة</b> عشان يعملوا السلع أو الخدمات.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Demand or supply?', 'الـ demand ولا الـ supply؟')}>${S('A new hospital is planning (our example). D = demand, S = supply.', 'مستشفى جديد بيخطط (مثال من عندنا). الحروف: D يعني demand، و S يعني supply.')}</${Box}>
          <${Sort} id="ds" bins=${[['D', 'Demand'], ['S', 'Supply']]} items=${A ? [
            ['هنحتاج 40 ممرضة لما نفتح', 0], ['عندنا 12 ممرضة شغالين دلوقتي', 1], ['خريجين التمريض الموجودين في المدينة', 1], ['هنفتح قسم أشعة، فمحتاجين فنيين', 0], ['مين من موظفينا ينفع يبقى مدير بعد سنتين', 1]
          ] : [
            ['We will need 40 nurses when we open', 0], ['We already have 12 nurses working for us', 1], ['Nursing graduates looking for work in the city', 1], ['We will open an X-ray unit, so we need technicians', 0], ['Which of our employees could be managers in two years', 1]
          ]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Put the stages in order', 'رتّب المراحل')}>${S('Four stages to fill a job. What comes first?', 'أربع مراحل عشان نملى وظيفة. مين الأول؟')}</${Box}>
          <${OrderGame} />`),

        page(html`
          <${H1}>${t('Job analysis', 'الـ Job analysis')}</${H1}>
          <${P} small=${true}>${X('The process of identifying <b>two</b> things:', 'عملية بنحدد فيها <b>حاجتين</b>:')}</${P}>
          <${Two} a=${['Job description', t('The <b>tasks, duties, and responsibilities</b> that make up a job.', 'المهام والواجبات والمسؤوليات <bdi dir="ltr">(tasks, duties, responsibilities)</bdi> اللي بتكوّن الوظيفة.')]} b=${['Job specification', t('The <b>knowledge, skills, and abilities</b> needed to perform the job.', 'المعرفة والمهارات والقدرات <bdi dir="ltr">(knowledge, skills, abilities)</bdi> المطلوبة للوظيفة.')]} />
          <${Hand}>${t('description = the job. specification = the person.', 'الوصف عن الشغلانة، والمواصفات عن الشخص')}</${Hand}>
          <${P} small=${true}>${X('It needs to be done <b>for each job</b>. Ways to do it:', 'لازم يتعمل <b>لكل وظيفة</b>. وطرقه:')}</${P}>
          <${OL} items=${A ? ['<b>نراقب</b> الموظفين وهم شغالين.', 'نعمل معاهم <b>مقابلات</b>.', 'وكتير بنستخدم <b>استبيانات</b> بيملاها صاحب الوظيفة ومديره ‡.'] : ['<b>observing</b> current employees as they perform the job', '<b>interviewing</b> them', 'often, <b>questionnaires</b> completed by jobholders and their managers ‡']} />
          <${Grow} />
          <${Hand}>${t('‡ the book prints "complied by"; it means "completed by"', '‡ الكتاب كاتب complied والمقصود completed')}</${Hand}>`, t('Job analysis', 'الـ job analysis')),

        page(html`<${Fig} name="ba-job-ad" head=${t('Read a job ad like an examiner', 'اقرا إعلان الوظيفة بعين الممتحن')} />`),

        page(html`
          <${H2}>${t('What does the questionnaire ask?', 'الاستبيان بيسأل عن إيه؟')}</${H2}>
          <${UL} items=${A ? ['المهارات والقدرات المطلوبة للوظيفة', 'المهام، ووقت كل مهمة', 'المسؤوليات', 'أنشطة الإشراف', 'الأجهزة المستخدمة', 'التقارير اللي بتتكتب', 'القرارات اللي بتتاخد'] : ['skills and abilities needed to perform the job', 'job tasks and the amount of time spent on them', 'responsibilities', 'supervisory activities', 'equipment used', 'reports prepared', 'decisions made']} />
          <${H2}>${t('What if the job keeps changing?', 'طب لو الوظيفة بتتغير؟')}</${H2}>
          <${P} small=${true}>${X('In <b>more flexible jobs</b>, tasks and responsibilities change and cannot be clearly specified in advance. Then job analysis focuses <b>more on the skills and knowledge</b> workers need to be effective, and <b>less on specific duties</b>.', 'في <b>الوظايف المرنة</b> المهام والمسؤوليات بتتغير، وصعب نحددها من الأول. ساعتها الـ job analysis بيركز <b>أكتر على المهارات والمعرفة</b>، و <b>أقل على الواجبات المحددة</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('Planning done, job analysis done: managers know the jobs to fill and the people they need. <b>At this point, recruitment and selection can begin.</b>', 'خلّصنا التخطيط والـ job analysis: بقينا عارفين أنهي وظايف ومحتاجين مين. <b>دلوقتي بس يبدأ الـ recruitment والـ selection.</b>')}</${Box}>`),

        page(html`
          <${H1}>${t('External recruiting', 'التعيين من برّه')}</${H1}>
          <${P} small=${true}>${X('<b>Two main types</b> of recruiting: external and internal, now supplemented by recruiting over the Internet.', 'فيه <b>نوعين أساسيين</b>: من برّه (external) ومن جوه (internal)، ودلوقتي الإنترنت بيكمّلهم.')}</${P}>
          <${Def}>${X('<b>External:</b> managers look <b>outside</b> the organization for people who have not worked for the organization previously.', 'الـ <b>external</b>: المدير يدوّر <b>برّه</b> المؤسسة على ناس مشتغلوش فيها قبل كده.')}</${Def}>
          <${OL} items=${A ? ['<b>إعلانات</b> في الجرايد والمجلات.', '<b>أيام مفتوحة</b> (open houses) للطلبة والمرشدين المهنيين، في المدارس والكليات أو في مقر المؤسسة.', '<b>ملتقيات توظيف</b> (career fairs) في الكليات.', '<b>اجتماعات توظيف</b> مع مجموعات من المجتمع المحلي.'] : ['<b>Advertisements</b> in newspapers and magazines', '<b>Open houses</b> for students and career counselors, at high schools and colleges or on-site', '<b>Career fairs</b> at colleges', '<b>Recruitment meetings</b> with groups in the local community']} />
          <${Grow} />
          <${P} small=${true}>${X('Managers and job hunters also connect more and more through <b>employment websites</b>.', 'والمديرين واللي بيدوّروا على شغل بيوصلوا لبعض أكتر وأكتر عن طريق <b>مواقع التوظيف</b>.')}</${P}>`, t('External and internal recruiting', 'التعيين من برّه ومن جوه')),

        page(html`
          <${H2}>${t('External: the good and the bad', 'من برّه: المميزات والعيوب')}</${H2}>
          <${TB} cols="1fr" rows=${[[t('Advantages', 'المميزات')]]} />
          <${UL} items=${A ? ['عدد متقدمين <b>ممكن يبقى كبير</b>.', 'ناس عندها <b>المهارات والمعرفة والقدرات</b> اللي المؤسسة محتاجاها عشان تحقق أهدافها.', 'ناس جديدة بـ <b>تفكير جديد</b> ومتابعة لآخر تكنولوجيا.'] : ['a potentially <b>large applicant pool</b>', 'people with the <b>skills, knowledge, and abilities</b> the organization needs to achieve its goals', 'newcomers who may have a <b>fresh approach</b> and be up to date on the <b>latest technology</b>']} />
          <${TB} cols="1fr" rows=${[[t('Disadvantages', 'العيوب')]]} />
          <${UL} items=${A ? ['<b>تكلفة عالية</b> نسبيًا.', '<b>مش عارفين</b> الشغل ماشي إزاي من جوه، وممكن يحتاجوا <b>تدريب أكتر</b>.', 'دايمًا فيه <b>عدم تأكد</b>: هيطلعوا شاطرين فعلًا ولا لأ؟'] : ['relatively <b>high costs</b>', 'they <b>lack knowledge</b> of the inner working of the organization, so they may need <b>more training</b>', '<b>uncertainty</b> about whether they will actually be good performers']} />
          <${Grow} />
          <${Box} kind="watch">${S('After layoffs many people look for jobs, but recruiting is still often <b>not easy</b>: many open jobs need skills these job hunters do not have.', 'بعد تسريح الموظفين ناس كتير بتدوّر على شغل، بس التعيين برضه غالبًا <b>مش سهل</b>: وظايف كتير محتاجة مهارات مش عندهم.')}</${Box}>`),

        page(html`
          <${H1}>${t('Internal recruiting', 'التعيين من جوه')}</${H1}>
          <${Def}>${X('Managers turn to <b>existing employees</b> to fill open positions. They seek <b>lateral moves</b> or <b>promotions</b>.', 'المدير يملى الوظيفة من <b>الموظفين اللي عنده</b>، يا إما بنقلة جانبية (lateral move) يا إما بترقية (promotion).')}</${Def}>
          <${P} small=${true}>${X('A <b>lateral move</b> is a job change that entails <b>no major changes in responsibility or authority levels</b>.', 'الـ <b>lateral move</b> تغيير وظيفة <b>من غير تغيير كبير في المسؤولية أو السلطة</b>.')}</${P}>
          <${P} small=${true}>${X('<b>Four advantages:</b>', '<b>أربع مميزات:</b>')}</${P}>
          <${OL} items=${A ? ['<b>عارفين المؤسسة</b>: أهدافها وهيكلها وثقافتها وقواعدها وأعرافها.', '<b>المدير عارفهم</b>: مهاراتهم وقدراتهم وسلوكهم الفعلي في الشغل.', 'بيرفع <b>الحماس والروح المعنوية</b>.', 'في العادي <b>وقت أقل وفلوس أقل</b>.'] : ['They are <b>already familiar</b> with the organization: its goals, structure, culture, rules, and norms.', '<b>Managers already know them</b>: skills, abilities, and actual behavior on the job.', 'It can help boost <b>motivation and morale</b>.', 'It is normally <b>less time-consuming and less expensive</b>.']} />
          <${Grow} />
          <${Hand}>${t('you know them, they know you, and it is cheaper and faster', 'عارفينك وعارفهم، وكمان أرخص وأسرع')}</${Hand}>`),

        page(html`
          <${H2}>${t('Why does morale go up?', 'ليه الروح المعنوية بتعلى؟')}</${H2}>
          <${P} small=${true}>${X('For the employee who gets the job <b>and</b> for the others:', 'عند اللي خد الوظيفة <b>وعند زمايله كمان</b>:')}</${P}>
          <${UL} items=${A ? ['شايفين إن <b>الترقية ممكنة</b> في المستقبل.', 'النقلة الجانبية <b>بتكسر الملل</b> لما تتقن الشغلانة.', 'وكمان طريقة كويسة <b>تتعلم مهارات جديدة</b>.'] : ['they see that <b>promotion is a possibility</b> in the future', 'a lateral move can <b>alleviate boredom</b> once a job has been fully mastered', 'it is a useful way to <b>learn new skills</b>']} />
          <${H2}>${t('Disadvantages', 'العيوب')}</${H2}>
          <${UL} items=${A ? ['عدد المرشحين <b>محدود</b>، وساعات كتير مفيش حد مناسب من جوه أصلًا.', 'بيميلوا يبقوا <b>متعودين على طريقة المؤسسة</b>.'] : ['a <b>limited pool</b> of candidates; often there are simply no suitable ones', "those candidates tend to be <b>set in the organization's ways</b>"]} />
          <${Grow} />
          <${Box} kind="brain">${S('A suitable internal applicant exists. Why might a manager still recruit externally?', 'فيه موظف مناسب من جوه. ليه المدير ممكن برضه يدوّر برّه؟')}</${Box}>
          <${Reveal} id="why-ext"><${P} small=${true}>${X('To find <b>the very best candidate</b>, or to bring <b>new ideas and approaches</b>. An organization <b>in trouble and performing poorly</b> often brings in outside managers with a fresh approach.', 'عشان يلاقي <b>أحسن واحد</b>، أو يجيب <b>أفكار جديدة</b>. والمؤسسة اللي <b>في أزمة وأداؤها ضعيف</b> غالبًا بتجيب مديرين من برّه بتفكير جديد.')}</${P}></${Reveal}>`),

        page(html`<${Fig} name="ba-ext-int" head=${t('Side by side: the six points', 'جنب بعض: الست نقط')} />`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who should get the empty chair? (the talk is ours, the points are the book's)", 'كلام الليلة: مين ياخد الكرسي الفاضي؟ (الحوار من عندنا، والنقط من الكتاب)')} />
          <${Chat} names=${A ? ['من برّه', 'من جوه'] : ['External', 'Internal']} lines=${A ? [
            [0, 'أنا جاي بـ <b>تفكير جديد</b> وعارف آخر تكنولوجيا.'], [1, 'وأنا عارف <b>المؤسسة</b> من جوه، ومحتاج تدريب أقل.'],
            [0, 'ورايا <b>ناس كتير</b> تختاروا منهم.'], [1, 'بس تعيينك <b>أغلى</b>، وغالبًا ياخد وقت أكتر.'],
            [0, 'إنتوا متعودين على <b>طريقة واحدة</b>.'], [1, 'والمدير شاف شغلي بعينه. إنت لسه <b>مش مضمون</b>.'],
            [0, 'لما المؤسسة تبقى في أزمة، بينادوني.'], [1, 'ولما أترقى، <b>زمايلي كلهم</b> بيتحمّسوا.']
          ] : [
            [0, 'I bring a <b>fresh approach</b> and the latest technology.'], [1, 'I know the <b>organization</b> already. You may need more training.'],
            [0, 'Behind me there is a <b>large pool</b>.'], [1, 'And <b>high costs</b>. I am normally cheaper and faster.'],
            [0, "You are set in the <b>organization's ways</b>."], [1, 'My manager has seen my work. You are still <b>uncertain</b>.'],
            [0, 'When the organization is in trouble, they often call me.'], [1, 'When I get promoted, the <b>other workers</b> are motivated too.']
          ]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('External or internal?', 'من برّه ولا من جوه؟')}>${S('E = external, I = internal.', 'الحروف: E يعني external (من برّه)، و I يعني internal (من جوه).')}</${Box}>
          <${Sort} id="ei" bins=${[['E', 'External'], ['I', 'Internal']]} items=${A ? [
            ['ملتقى توظيف في الكلية', 0], ['ترقية المحاسب لرئيس حسابات', 1], ['عدد مرشحين محدود', 1], ['تكلفة عالية نسبيًا', 0], ['المدير عارف سلوكه الفعلي', 1], ['مش متأكدين من أداؤه', 0], ['نقلة جانبية بتكسر الملل', 1], ['إعلان في الجرنال', 0]
          ] : [
            ['A career fair at a college', 0], ['The accountant becomes head of accounts', 1], ['A limited pool of candidates', 1], ['Relatively high costs', 0], ['The manager knows his actual behavior', 1], ['Uncertainty about performance', 0], ['A lateral move that alleviates boredom', 1], ['An advertisement in a newspaper', 0]
          ]} />`),

        page(html`
          <${H1}>${t('Selection: two questions', 'الاختيار: سؤالين')}</${H1}>
          <${P} small=${true}>${X('Is each applicant <b>qualified for the position</b>? Is he <b>likely to be a good performer</b>? If more than one meets both conditions, find who is likely to perform <b>better than the others</b>.', 'كل متقدم: هل هو <b>مؤهل للوظيفة</b>؟ وهل متوقع <b>يشتغل كويس</b>؟ ولو أكتر من واحد عدّى السؤالين، نشوف مين متوقع يبقى <b>أحسن من الباقي</b>.')}</${P}>
          <${H2}>${t('The six selection tools', 'أدوات الاختيار الستة')}</${H2}>
          <${OL} items=${A ? ['معلومات الخلفية <bdi dir="ltr">(background information)</bdi>', 'المقابلات <bdi dir="ltr">(interviews)</bdi>', 'الاختبارات الورقية <bdi dir="ltr">(paper-and-pencil tests)</bdi>', 'القدرة البدنية <bdi dir="ltr">(physical ability tests)</bdi>', 'اختبارات الأداء <bdi dir="ltr">(performance tests)</bdi>', 'ناس تعرفه <bdi dir="ltr">(references)</bdi>'] : ['Background information', 'Interviews', 'Paper-and-pencil tests', 'Physical ability tests', 'Performance tests', 'References']} />
          <${Grow} />
          <${Box} kind="watch">${S('Every tool must be both <b>reliable</b> (consistent results when repeated ‡) and <b>valid</b> (it really measures what it is meant to measure ‡).', 'أي أداة لازم تبقى <b>reliable</b> (لو اتكررت تدي نتيجة ثابتة ‡) وكمان <b>valid</b> (بتقيس فعلًا اللي معمولة عشانه ‡).')}</${Box}>`, t('The selection process', 'عملية الاختيار')),

        page(html`<${Fig} name="ba-six-tools" head=${t('Watch the pool get smaller', 'شوف المجموعة وهي بتصغر')} />`),

        page(html`
          <${H2}>${t('On paper: tools 1 and 3', 'على الورق: الأداة 1 و 3')}</${H2}>
          <${P} small=${true}>${X('<b>Background information</b> comes from job applications and resumes. It helps to <b>screen out</b> applicants lacking key qualifications (such as a college degree) and shows who is more promising:', 'الـ <b>background information</b> من طلب التوظيف والـ resume. بنستبعد بيها اللي ناقصه مؤهل أساسي (زي الشهادة الجامعية)، ونعرف مين مبشّر أكتر:')}</${P}>
          <${UL} items=${A ? ['أعلى شهادة، والتخصص، ونوع الكلية', 'سنين الخبرة ونوعها، وإتقان اللغات الأجنبية'] : ['highest level of education, majors and minors, type of college', 'years and type of work experience, mastery of foreign languages']} />
          <${P} small=${true}>${X('<b>Paper-and-pencil tests</b>, two main kinds:', 'الاختبارات الورقية <b>نوعين</b>:')}</${P}>
          <${TB} cols="88px 1fr" rows=${A ? [['Ability', 'المهارات اللازمة للأداء، زي الفهم اللغوي والحساب'], ['Personality', 'صفات الشخصية المرتبطة بالأداء. واستخدامها في التعيين (ومنها اختبارات الأمانة) <b>عليه خلاف</b>']] : [['Ability', 'skills necessary for job performance: verbal comprehension, numerical skills'], ['Personality', 'traits relevant to job performance; using them for hiring (including honesty tests) is <b>controversial</b>']]} />
          <${Grow} />
          <${Box} kind="watch">${S('Managers need <b>sound evidence</b> that a paper test predicts performance on this job. Without it: <b>costly discrimination lawsuits</b>.', 'لازم <b>دليل قوي</b> إن الاختبار الورقي بيتنبأ بالأداء في الوظيفة دي. من غيره ممكن تيجي <b>قضايا تمييز</b> مكلفة.')}</${Box}>`),

        page(html`
          <${H2}>${t('In action: tools 4, 5 and 6', 'بالفعل: الأداة 4 و 5 و 6')}</${H2}>
          <${TB} cols="102px 1fr" rows=${A ? [['Physical ability', 'القوة البدنية والتحمل: الإطفاء، وجمع القمامة، وتوصيل الطرود'], ['Performance', 'أداء المتقدم في <b>مهام الشغل الحقيقية</b>:<br>اختبار كيبورد (سرعة ودقة الكتابة) للسكرتارية، أو مشروع قصير شبه مواقف الشغل للإدارة الوسطى والعليا، نشوف بيه المعرفة وحل المشاكل'], ['References', 'مدير قديم أو حد يعرفه كويس (زي أستاذه في الكلية). غالبًا <b>في الآخر</b> عشان <b>نأكد قرار التعيين</b>']] : [['Physical ability', 'physical strength and stamina: firefighting, garbage collecting, package delivery'], ['Performance', 'performance on <b>actual job tasks</b>:<br>a keyboarding test (speed and accuracy) for secretaries; short-term projects that mirror the job for middle and top managers, to assess knowledge and problem solving'], ['References', 'candid information from former employers or other knowledgeable sources (a college instructor or adviser); often <b>at the end</b>, to <b>confirm a decision to hire</b>']]} />
          <${Talk} who="mgr">${X('His old boss said: "He was... always on time." Is that good or bad?', 'مديره القديم قال: "كان... بييجي في ميعاده". ده حلو ولا وحش؟')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('many former employers are reluctant to give negative information, so a reference can be hard to interpret (the boss is ours)', 'مديرين كتير بيتحرّجوا يقولوا كلام سلبي، فصعب تفهم قصدهم (المدير ده من عندنا)')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Which tool is it?', 'دي أنهي أداة؟')}>${S('Six scenarios, all ours. One tool each.', 'ست مواقف من عندنا، ولكل موقف أداة.')}</${Box}>
          <${ToolGame} />`),

        page(html`
          <${H1}>${t('Two kinds of interview', 'نوعين من المقابلات')}</${H1}>
          <${P} small=${true}>${X('<b>Virtually all</b> organizations use interviews during selection.', 'تقريبًا <b>كل</b> المؤسسات بتستخدم المقابلات في الاختيار.')}</${P}>
          <${TB} cols="1fr 1fr" head=${true} plain=${true} rows=${A ? [['Structured', 'Unstructured'], ['<b>نفس الأسئلة الثابتة</b> لكل متقدم', 'مفيش أسئلة محددة من الأول'], ['أسئلة موحّدة', 'أقرب <b>لدردشة عادية</b>'], ['مثال: إيه المؤهلات اللي بتميزك للوظيفة دي؟', 'أسئلة استكشافية عشان نعرف شخصيته'], ['أقل في الرأي الشخصي', 'فيها رأي شخصي وتحيّز أكتر']] : [['Structured', 'Unstructured'], ['<b>The same standard questions</b> for each applicant', 'No fixed set of questions determined in advance'], ['Standard questions', 'More like an <b>ordinary conversation</b>'], ['"What characteristics of a job are most important to you?"', 'Probing questions to discover what the applicant is like'], ['Less subjective', 'More subjective, more open to bias']]} />
          <${P} small=${true}>${X('In general <b>structured is superior</b>:', 'بشكل عام <b>الـ structured أحسن</b>:')}</${P}>
          <${OL} items=${A ? ['بتطلّع معلومات <b>تساعد نعرف المؤهلين</b>.', '<b>أقل في الرأي الشخصي</b>.', 'تأثير <b>تحيّز</b> اللي بيعمل المقابلة أقل ‡.'] : ['more likely to yield <b>information that identifies qualified candidates</b>', '<b>less subjective</b>', "may be less influenced by the interviewer's <b>biases</b> ‡"]} />
          <${Grow} />
          <${Hand}>${t('‡ the book prints "interview\'s biases"', '‡ الكتاب كاتب interview\'s والمقصود interviewer\'s')}</${Hand}>`, t('Interviews', 'المقابلات')),

        page(html`
          <${H1}>${t('Training or development?', 'الـ training ولا الـ development؟')}</${H1}>
          <${Two} a=${['Training', t('Teaches members how to perform their <b>current jobs</b>. More frequent at <b>lower levels</b>.', 'بيعلّم الناس <b>شغلهم الحالي</b>. أكتر في <b>المستويات الأقل</b>.')]} b=${['Development', t('Builds knowledge and skills for <b>new responsibilities and challenges</b>. More frequent with <b>professionals and managers</b>.', 'معرفة ومهارات <b>لمسؤوليات وتحديات جديدة</b>. أكتر مع <b>المتخصصين والمديرين</b>.')]} />
          <${P} small=${true}>${X('Both help to ensure that members have the knowledge and skills to:', 'الاتنين عشان الناس يبقى عندها معرفة ومهارات تخليها:')}</${P}>
          <${UL} items=${A ? ['تشتغل بكفاءة', 'تشيل مسؤوليات جديدة', 'تتأقلم مع الظروف لما تتغير'] : ['perform jobs effectively', 'take on new responsibilities', 'adapt to changing conditions']} />
          <${Grow} />
          <${Box} kind="watch">${S('The first step, before any program, is a <b>needs assessment</b>: <b>which employees</b> need it, and <b>what type of skills or knowledge</b>.', 'أول خطوة قبل أي برنامج هي <b>needs assessment</b>: <b>مين</b> محتاج، ومحتاج <b>أنهي مهارات أو معرفة</b>.')}</${Box}>`, t('Training and development', 'التدريب والتطوير')),

        page(html`
          <${H2}>${t('Two types of training', 'نوعين للـ training')}</${H2}>
          <${TB} cols="88px 1fr" rows=${A ? [['Classroom instruction', 'في <b>فصل</b>، جوه المؤسسة أو برّه (كورسات في كليات وجامعات). ومؤسسات كتير عندها قسم تعليم خاص، وبعضها بيسميه college'], ['On-the-job training', '<b>في مكان الشغل وإنت بتشتغل</b>، من زميل أو مشرف أو من الخبرة نفسها']] : [['Classroom instruction', 'in a <b>classroom setting</b>, within the organization or outside it (courses at colleges and universities). Many organizations have their own instructional divisions; some are even called colleges'], ['On-the-job training', '<b>in the work setting as employees perform their job tasks</b>, from coworkers or supervisors, or simply as they gain experience']]} />
          <${P} small=${true}>${X('On-the-job training is often used on a <b>continuing basis</b>, to keep up with changes in goals, technology, products, or customer needs.', 'الـ on-the-job غالبًا <b>مستمر</b>، عشان الناس تتابع التغيير في الأهداف أو التكنولوجيا أو المنتجات أو احتياجات العملاء.')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('So the colleague who shows me the system on my first day is training me?', 'يعني زميلي اللي بيوريني السيستم أول يوم ده بيدرّبني؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('Yes: <b>on the job</b>. (Our example.)', 'أيوه، ده <b>on-the-job</b>. (مثال من عندنا.)')}</${Talk}>`),

        page(html`
          <${H2}>${t('Development often adds two more', 'والـ development بيزوّد اتنين')}</${H2}>
          <${P} small=${true}>${X('Both kinds of training can also be used for development. It often adds:', 'نوعين التدريب ينفعوا للـ development كمان، وغالبًا بيزوّد عليهم:')}</${P}>
          <${TB} cols="88px 1fr" rows=${A ? [['Varied work experiences', 'وظايف متنوعة، شوية <b>line</b> وشوية <b>staff</b>، عشان يفكر في <b>الصورة الكبيرة</b>'], ['Formal education', 'الشركة <b>بترجّع مصاريف</b> الكورسات والدراسات العليا']] : [['Varied work experiences', 'high-potential employees move through many jobs, some <b>line</b>, some <b>staff</b>, and think more about the <b>big picture</b>'], ['Formal education', 'many large corporations <b>reimburse tuition expenses</b> for college courses and advanced degrees']]} />
          <${P} small=${true}>${X('Why the variety? Top managers need understanding of, and expertise in, a variety of <b>functions, products, services, and markets</b>. It broadens horizons.', 'ليه التنويع؟ الـ top managers محتاجين يفهموا <b>وظايف ومنتجات وخدمات وأسواق</b> مختلفة ويبقوا خبرة فيها. وده بيوسّع أفقهم.')}</${P}>
          <${Grow} />
          <${Dumb} qa=${A ? [['الشركة بترجّع مصاريف الدراسة كرم منها؟', 'لأ، مش كرم ولا مكافأة وبس. دي <b>طريقة فعّالة</b> تطوّر بيها ناس تقدر تشيل مسؤوليات أصعب.']] : [['Is paying tuition just a kind gift?', 'No. It is not just benevolence or a simple reward. It is an <b>effective way to develop</b> employees for more challenging positions.']]} />`),

        page(html`<${Fig} name="ba-train-dev" head=${t('One box inside the other', 'مربع جوه مربع')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Training or development?', 'الـ training ولا الـ development؟')}>${S('T = training, D = development. The situations are ours.', 'الحروف: T يعني training، و D يعني development. والمواقف من عندنا.')}</${Box}>
          <${Sort} id="td" bins=${[['T', 'Training'], ['D', 'Development']]} items=${A ? [
            ['كاشير جديد بيتعلم ماكينة الكاشير اللي هيشتغل عليها', 0], ['محاسبة متوقع تبقى مديرة، فنقلوها بين كذا قسم', 1], ['الشركة بتدفع ماجستير لمهندس هيمسك إدارة', 1], ['عمال المصنع بيتعلموا الماكينة الجديدة وهم شغالين', 0]
          ] : [
            ['A new cashier learns the cash machine he will use', 0], ['A future manager moves through several departments', 1], ["Tuition paid for an engineer who will lead a unit", 1], ['Factory workers learn the new machine while working on it', 0]
          ]} />`),

        page(html`
          <${H1}>${t('How am I doing?', 'أنا ماشي إزاي؟')}</${H1}>
          <${Def}>${X("<b>Performance appraisal:</b> the <b>evaluation</b> of employees' job performance and contributions to the organization.", 'الـ <b>performance appraisal</b>: <b>تقييم</b> أداء الموظف ومساهمته في المؤسسة.')}</${Def}>
          <${Def}>${X('<b>Performance feedback:</b> managers <b>share</b> the appraisal with subordinates, let them <b>reflect on their own performance</b>, and develop, with them, <b>plans for the future</b>.', 'الـ <b>performance feedback</b>: المدير <b>يشارك</b> التقييم مع الموظف، ويديله فرصة <b>يراجع أداءه</b>، ويحطوا مع بعض <b>خطط للمستقبل</b>.')}</${Def}>
          <${Box} kind="watch">${S('Order: appraisal <b>before</b> feedback. It could happen without feedback, but wise managers give it: it helps motivation and performance.', 'الترتيب: التقييم <b>قبل</b> الـ feedback. ممكن يحصل تقييم من غيره، بس المدير الشاطر بيديه لأنه بيحمّس وبيحسّن الأداء.')}</${Box}>
          <${UL} items=${A ? ['<b>التقييم</b> بنبني عليه الزيادات والمكافآت والترقيات والنقل، ومين محتاج تدريب وفي إيه.', '<b>الـ feedback</b> بيقول للشاطر مجهودك متقدّر، وللضعيف لازم تتحسن، ويوضح للاتنين نقط القوة والضعف.'] : ['<b>Appraisal</b> informs raises, bonuses, promotions, job moves, and shows who needs training, and in what areas.', '<b>Feedback</b> tells good performers they are valued and poor ones to improve, and shows both their strengths and weaknesses.']} />`, t('Performance appraisal', 'تقييم الأداء')),

        page(html`<${Fig} name="ba-appraisals" head=${t('One employee, three questions', 'موظف واحد وتلات أسئلة')} />`),

        page(html`
          <${H2}>${t('Which one fits the job?', 'أنهي نوع يناسب الشغل؟')}</${H2}>
          <${TB} cols="80px 1fr" rows=${A ? [['Trait', 'الموظف <b>عامل إزاي</b>: مهاراته وقدراته وشخصيته المرتبطة بالشغل'], ['Behavior', 'الموظف <b>بيعمل إيه</b>: تصرفاته الفعلية وهو شغال'], ['Result', 'الموظف <b>حقق إيه</b>: النتايج الفعلية']] : [['Trait', '<b>what workers are like:</b> skills, abilities, or personality relevant to the job'], ['Behavior', '<b>what workers do:</b> their actual actions and behaviors'], ['Result', '<b>what workers accomplish:</b> the actual outcomes']]} />
          <${UL} items=${A ? ['لو المهم <b>حقق إيه</b>: نستخدم تقييم النتايج.', 'لو المهم <b>إزاي</b> بيشتغل: تقييم السلوك (subjective) أنسب.'] : ['What they <b>accomplish</b> matters more: use result appraisals.', '<b>How</b> they perform is important: subjective behavior appraisals are more appropriate.']} />
          <${H2}>${t('Fact or perception?', 'حقيقة ولا رأي؟')}</${H2}>
          <${Two} a=${['Objective', t('Based on <b>facts</b>, likely <b>numerical</b>: cars sold, meals prepared, times late, audits completed.', 'على <b>حقايق</b> وغالبًا <b>أرقام</b>: عربيات اتباعت، وجبات اتعملت، مرات تأخير، مراجعات خلصت.')]} b=${['Subjective', t("Based on <b>managers' perceptions</b> of traits, behaviors, or results. It may be <b>inaccurate</b>.", 'على <b>رأي المدير</b> في الصفات أو السلوك أو النتايج. وممكن يطلع <b>مش دقيق</b>.')]} />
          <${Hand}>${t('results are easier to count, so objective often goes with results', 'النتايج عدّها أسهل، فالـ objective غالبًا معاها')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Objective or subjective?', 'الـ objective ولا الـ subjective؟')}>${S('O = objective, S = subjective.', 'الحروف: O يعني objective، و S يعني subjective.')}</${Box}>
          <${Sort} id="os" bins=${[['O', 'Objective'], ['S', 'Subjective']]} items=${A ? [
            ['اتأخر 3 مرات الشهر ده', 0], ['شايف إنه متعاون', 1], ['خلّص 9 مراجعات', 0], ['بحس إن أسلوبه مع العملاء حلو', 1], ['جهّز 80 وجبة في الوردية', 0]
          ] : [
            ['He was late 3 times this month', 0], ['I see him as cooperative', 1], ['She completed 9 audits', 0], ['I feel his manner with customers is good', 1], ['He prepared 80 meals in the shift', 0]
          ]} />
          <${Hand}>${t('(the numbers are ours)', '(الأرقام من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Formal and informal', 'رسمي وغير رسمي')}</${H2}>
          <${Two} a=${['Formal', t('At <b>set times during the year</b>, on performance dimensions and measures <b>specified in advance</b>.', 'في <b>مواعيد محددة في السنة</b>، وعلى مقاييس <b>متحددة من الأول</b>.')]} b=${['Informal', t('Meetings <b>as the need arises</b>, about ongoing progress and areas for improvement.', 'مقابلة <b>وقت ما نحتاج</b>، عن التقدم وإيه اللي محتاج يتحسن.')]} />
          <${P} small=${true}>${X('Many companies <b>supplement</b> formal appraisal with frequent informal ones:', 'شركات كتير <b>بتكمّل</b> الرسمي بغير الرسمي:')}</${P}>
          <${UL} items=${A ? ['الموظف عايز feedback على فترات أقرب.', 'المدير عايز يحمّس وقت الحاجة.', 'لو المهام أو التكليفات أو الأهداف اتغيرت، بيدي feedback <b>في وقته</b>.'] : ['subordinates often want feedback more frequently', 'managers want to motivate as the need arises', 'when duties, assignments, or goals change, it gives <b>timely</b> feedback']} />
          <${Grow} />
          <${Talk} who="dev">${X('My manager waited eleven months to tell me about one mistake.', 'المدير استنى 11 شهر عشان يقولّي على غلطة واحدة.')}</${Talk}>
          <${Hand}>${t('(this employee is ours, but you may have met him)', '(الموظف ده من عندنا، بس غالبًا قابلته قبل كده)')}</${Hand}>`, t('Giving feedback', 'إزاي تدي feedback')),

        page(html`
          <${H1}>${t('The seven guidelines', 'النصايح السبعة')}</${H1}>
          <${P} small=${true}>${X('Managers often dislike giving feedback, especially <b>negative</b> feedback, but it is an important managerial activity.', 'المديرين غالبًا مش بيحبوا يدوا feedback، وخصوصًا <b>السلبي</b>، بس ده جزء مهم من شغلهم.')}</${P}>
          <${OL} items=${A ? ['خليك <b>محدد</b>، وركز على سلوك أو نتيجة <b>تتصلح</b> وفي قدرة الموظف يحسّنها.', 'اعتبر التقييم <b>حل مشكلة</b> وإيجاد حلول، <b>مش نقد</b>.', '<b>بيّن ثقتك</b> إنه يقدر يتحسن.', 'ادي feedback <b>رسمي وغير رسمي</b>.', '<b>امدح</b> الأداء العالي والحاجات اللي بيتفوق فيها.', 'ابعد عن <b>النقد الشخصي</b> واتعامل <b>باحترام</b>.', 'اتفقوا على <b>جدول زمني</b> للتحسين.'] : ["Be <b>specific</b>; focus on behaviors or outcomes that are <b>correctable</b> and within a worker's ability to improve.", 'Approach appraisal as <b>problem solving and solution finding, not criticizing</b>.', "<b>Express confidence</b> in a subordinate's ability to improve.", 'Provide feedback both <b>formally and informally</b>.', '<b>Praise</b> high performance and areas in which a worker excels.', '<b>Avoid personal criticisms</b>; treat subordinates with <b>respect</b>.', 'Agree to a <b>timetable</b> for performance improvements.']} />
          <${Grow} />
          <${Talk} who="mgr">${X('So I talk about the <b>work</b>, never about the person.', 'يعني أتكلم عن <b>الشغل</b>، مش عن الشخص نفسه.')}</${Talk}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Good feedback or bad?', 'الـ feedback ده صح ولا غلط؟')}>${S('Y = follows the guidelines, N = breaks one. The sentences are ours.', 'الحروف: Y يعني ماشي على النصايح، و N يعني كسر واحدة. والجمل من عندنا.')}</${Box}>
          <${Sort} id="fb" bins=${A ? [['Y', 'تمام'], ['N', 'كسر نصيحة']] : [['Y', 'Follows'], ['N', 'Breaks one']]} items=${A ? [
            ['التقرير اتأخر يومين. تعالى نشوف السبب', 0], ['إنت أصلًا شخص كسول', 1], ['أنا واثق إنك هتظبطها', 0], ['شغلك وحش وخلاص', 1], ['نراجع مع بعض بعد أسبوعين', 0], ['تعاملك مع العميل ده كان ممتاز', 0]
          ] : [
            ['The report was two days late. Let us find the reason', 0], ['You are a lazy person', 1], ['I am sure you can fix it', 0], ['Your work is just bad', 1], ['We will check again in two weeks', 0], ['You handled that customer very well', 0]
          ]} />`),

        page(html`
          <${H1}>${t('Pay and benefits', 'المرتبات والمزايا')}</${H1}>
          <${Two} a=${['Pay', t('<b>Base salaries, pay raises, and bonuses.</b> Determined by the organization, the job, and levels of performance.', '<b>المرتب الأساسي والزيادات والمكافآت.</b> بيتحدد حسب المؤسسة والوظيفة ومستوى الأداء.')]} b=${['Benefits', t('Based on <b>membership in the organization</b>, not necessarily on the job: sick days, vacation days, medical and life insurance.', 'عشان إنت <b>عضو في المؤسسة</b>، مش لازم عشان وظيفتك: إجازات مرضي وعادية، وتأمين طبي وعلى الحياة.')]} />
          <${Hand}>${t('pay should be linked to behaviors or results that contribute to organizational effectiveness', 'المرتب مهم يبقى مربوط بسلوك أو نتايج بتفيد المؤسسة')}</${Hand}>
          <${Def}>${X('<b>Pay level:</b> how an organization\'s pay incentives are <b>compared</b>, in general, to those of <b>other organizations in the same industry</b> employing similar kinds of workers.', 'الـ <b>pay level</b>: مرتبات المؤسسة بشكل عام <b>مقارنة</b> بمرتبات <b>المؤسسات التانية في نفس المجال</b> اللي بتشغّل نفس نوع العمال.')}</${Def}>
          <${Def}>${X('<b>Pay structure:</b> clusters jobs <b>into categories</b> by their relative importance to the organization and its goals, levels of skills required, and other characteristics managers consider important.', 'الـ <b>pay structure</b>: بيقسم الوظايف <b>لفئات</b> حسب أهميتها للمؤسسة وأهدافها، ومستوى المهارة، وحاجات تانية المدير شايفها مهمة.')}</${Def}>`, t('Pay and benefits', 'المرتبات والمزايا')),

        page(html`<${Fig} name="ba-pay" head=${t('Look outside, then look inside', 'بص برّه، وبعدين بص جوه')} />`),

        page(html`
          <${H2}>${t('Pay more or pay less?', 'ندفع أكتر ولا أقل؟')}</${H2}>
          <${P} small=${true}>${X("Managers choose relatively high, average, or relatively low wages, taking into account their organization's <b>strategy</b>.", 'المدير بيختار مرتبات عالية نسبيًا أو متوسطة أو قليلة نسبيًا، حسب <b>استراتيجية</b> المؤسسة.')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'الميزة', 'العيب'], ['عالية', 'بنجيب الشاطرين ونحافظ عليهم', 'التكلفة بتزيد'], ['قليلة', 'توفير في التكلفة', 'صعب نجيب الشاطرين، أو نحمّس اللي عندنا']] : [['Wages', 'Advantage', 'Problem'], ['High', 'recruit, select, and retain high performers', 'raise costs'], ['Low', 'a cost advantage', 'may undermine the ability to select and recruit high performers, and to motivate current employees']]} />
          <${P} small=${true}>${X('The book adds that either of these situations may lead to <b>inferior quality</b> or <b>inadequate customer service</b>.', 'والكتاب بيضيف إن أي حالة من دول ممكن تأدي <b>لجودة أقل</b> أو <b>خدمة عملاء مش كفاية</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('Each category in the pay structure gets a <b>pay range</b>. Your place inside it depends on factors such as <b>performance, seniority, and skill levels</b>.', 'كل فئة في الـ pay structure ليها <b>pay range</b>. ومكانك جواه حسب حاجات زي <b>الأداء والأقدمية ومستوى المهارة</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Three benefits required by law', 'تلات مزايا إجبارية بالقانون')}</${H2}>
          <${OL} items=${A ? ['الـ <b>workers\' compensation</b>: مساعدة مالية لو مقدرش يشتغل بسبب <b>إصابة أو مرض من الشغل</b>.', 'الـ <b>social security</b>: مساعدة مالية <b>للمتقاعدين</b> والموظفين السابقين اللي عندهم عجز.', 'الـ <b>unemployment insurance</b>: مساعدة مالية للي خسر شغله <b>من غير ذنب منه</b>.'] : ["<b>Workers' compensation:</b> financial assistance if employees become unable to work due to a <b>work-related injury or illness</b>.", '<b>Social security:</b> financial assistance to <b>retirees</b> and disabled former employees.', '<b>Unemployment insurance:</b> financial assistance to workers who lose their jobs due to <b>no fault of their own</b>.']} />
          <${H2}>${t('At the option of employers', 'على حسب صاحب العمل')}</${H2}>
          <${P} small=${true}>${X('Health insurance, dental insurance, vacation time, pension plans, life insurance, flexible working hours, company-provided day care, and employee assistance and wellness programs.', 'التأمين الصحي، وتأمين الأسنان، والإجازات، والمعاش، والتأمين على الحياة، ومواعيد مرنة، وحضانة من الشركة، وبرامج مساعدة وصحة للموظفين.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S("Some organizations give everyone the <b>same package</b>. Others know that employees' needs differ: in a <b>cafeteria-style benefit plan</b> employees <b>themselves choose</b> the benefits they want.", 'فيه مؤسسات بتدي الكل <b>نفس الباقة</b>. وفيه اللي عارفة إن الاحتياجات مختلفة، فبتعمل <b>cafeteria-style plan</b>: الموظف <b>يختار بنفسه</b> المزايا اللي عايزها.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Law or option?', 'قانون ولا اختياري؟')}>${S('L = required by law, O = at the option of employers.', 'الحروف: L يعني إجباري بالقانون، و O يعني اختياري لصاحب العمل.')}</${Box}>
          <${Sort} id="law" bins=${A ? [['L', 'إجباري بالقانون'], ['O', 'اختياري']] : [['L', 'Law'], ['O', 'Option']]} items=${A ? [
            ['التأمين الصحي', 1], ['تأمين البطالة', 0], ['المعاش (pension plan)', 1], ['تعويض إصابة العمل', 0], ['الإجازات', 1], ['الـ social security', 0], ['حضانة للأطفال', 1], ['التأمين على الحياة', 1]
          ] : [
            ['Health insurance', 1], ['Unemployment insurance', 0], ['Pension plans', 1], ["Workers' compensation", 0], ['Vacation time', 1], ['Social security', 0], ['Company-provided day care', 1], ['Life insurance', 1]
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('only one "insurance" is on the law list: unemployment', 'فيه insurance واحد بس في القانون: بتاع البطالة')}</${Hand}>`),

        page(html`
          <${H1}>${t('Managing labor relations', 'العلاقة مع النقابات')}</${H1}>
          <${Def}>${X("<b>Labor relations:</b> the activities managers engage in to ensure <b>effective working relationships with the labor unions</b> that represent their employees' interests.", 'الـ <b>labor relations</b>: اللي المديرين بيعملوه عشان <b>علاقتهم تبقى فعالة مع النقابات</b> اللي بتمثل مصالح الموظفين.')}</${Def}>
          <${P} small=${true}>${X('<b>Why unions exist:</b> managers have more power than rank-and-file workers, and may help one set of stakeholders while hurting another. The book\'s example: a faster production line lowers costs for the <b>shareholders</b>, but <b>employees</b> get a rapid pace, more risk of injuries, and no additional pay.', '<b>ليه فيه نقابات؟</b> المدير أقوى من العامل العادي، وممكن يفيد ناس ويضر ناس. مثال الكتاب: تسريع خط الإنتاج بيقلل التكلفة عشان <b>المساهمين</b>، بس <b>العمال</b> عليهم ضغط أكتر وخطر إصابات ومن غير فلوس زيادة.')}</${P}>
          <${P} small=${true}>${X('<b>Why employees vote for a union:</b>', '<b>ليه الموظفين بيختاروا نقابة:</b>')}</${P}>
          <${UL} items=${A ? ['المرتبات وظروف الشغل محتاجة تتحسن', 'مفيش احترام، أو المواعيد مش عادلة', 'عايزين أمان وظيفي أو مكان أأمن', 'مش راضيين وصعب يوصّلوا صوتهم'] : ['wages and working conditions need improvement', 'no respect from managers, or unfair working hours', 'more job security or a safer work environment', 'dissatisfied, and hard to communicate concerns']} />
          <${Hand} red=${true}>${t('the overriding reason: POWER. A united group beats one person', 'السبب الأهم: القوة. المجموعة المتحدة أقوى من الفرد')}</${Hand}>`, t('Labor relations', 'علاقات العمل')),

        page(html`
          <${H2}>${t('Sit down and negotiate', 'اقعدوا واتفاوضوا')}</${H2}>
          <${Def}>${X('<b>Collective bargaining:</b> <b>negotiation between labor unions and managers</b> to resolve disputes about important issues such as working hours, wages, working conditions, and job security.', 'الـ <b>collective bargaining</b>: <b>تفاوض بين النقابات والمديرين</b> عشان يحلّوا الخلافات على حاجات مهمة زي ساعات الشغل والأجور والظروف والأمان الوظيفي.')}</${Def}>
          <${TB} cols="80px 1fr" rows=${A ? [['Strike', 'الإضراب: أحيانًا أعضاء النقابة بيعملوه <b>قبل</b> التفاوض'], ['Mediator', 'طرف محايد أحيانًا بيساعدهم <b>يوصلوا لاتفاق</b>'], ['Contract', 'بعد الاتفاق، قيادات النقابة والمديرين بيمضوه'], ['Arbitrator', 'طرف محايد بيحل الخلاف على <b>تفسير العقد</b> بعد الإمضا'], ['Grievance procedure', 'العامل اللي حاسس بظلم <b>يوصّل شكوته</b>، والنقابة <b>تمثله</b>']] : [['Strike', 'union members sometimes do it <b>before</b> negotiating'], ['Mediator', 'a neutral third party who sometimes helps them <b>reach the agreement</b>'], ['Contract', 'signed by union leaders and managers after the agreement'], ['Arbitrator', 'a neutral third party who resolves a conflict over the <b>interpretation of the contract</b>'], ['Grievance procedure', 'unfairly treated workers <b>voice their concerns</b>; the union <b>represents</b> them']]} />
          <${Grow} />
          <${Box} kind="watch">${S('Signing the contract does <b>not</b> bring collective bargaining to a halt.', 'إمضا العقد <b>مش</b> نهاية الـ collective bargaining.')}</${Box}>`),

        page(html`<${Fig} name="ba-bargaining" head=${t('Follow the dot past the contract', 'امشي ورا النقطة لحد ما تعدّي العقد')} />`),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${P} small=${true}>${X('Tap a word, then its meaning.', 'اضغط على الكلمة، وبعدها على معناها.')}</${P}>
          <${Match} id="lab" left=${['Mediator', 'Arbitrator', 'Grievance', 'Strike', 'Collective bargaining']} right=${A ? ['عامل بيقدّم شكوى إنه اترفد ظلم', 'التفاوض نفسه بين النقابة والمديرين', 'بيساعد <b>قبل</b> توقيع العقد', 'أحيانًا بيحصل قبل التفاوض', 'بيحل الخلاف على <b>تفسير</b> العقد'] : ['a worker complains that he was unjustly fired', 'the negotiation itself, unions and managers', 'helps <b>before</b> the contract is signed', 'sometimes happens before negotiating', 'resolves a conflict over <b>interpreting</b> the contract']} answer=${[2, 4, 0, 3, 1]} />
          <${Grow} />
          <${Hand}>${t('memory trick (ours): in "MA", M comes first. Mediator before, Arbitrator after', 'للحفظ (من عندنا): في كلمة MA حرف الـ M الأول، يعني الـ mediator قبل العقد')}</${Hand}>`),

        page(html`
          <${H1}>${t('An investment, not a cost', 'استثمار مش تكلفة')}</${H1}>
          <${P} small=${true}>${X('Leading firms call their employees <b>human capital</b> or <b>intangible assets</b>: a <b>strategic investment rather than a cost</b>.', 'الشركات الكبيرة بتسمي موظفيها <b>human capital</b> أو <b>intangible assets</b>: يعني <b>استثمار استراتيجي مش تكلفة</b>.')}</${P}>
          <${Box} kind="brain">${S("The book's own question: could the human factor be the most important source of competitive advantage today? Why?", 'سؤال الكتاب نفسه: هل العنصر البشري ممكن يبقى أهم مصدر للميزة التنافسية النهارده؟ وليه؟')}</${Box}>
          <${Reveal} id="hc"><${OL} items=${A ? ['أيوه. رأس المال والتكنولوجيا والخامات والمعلومات <b>سهل تتقلد</b>.', 'فجودة الناس هي <b>المصدر الوحيد</b> للميزة التنافسية <bdi dir="ltr">(sole source)</bdi>.', 'والـ HRM بقى معترف بيه أكتر كعامل أساسي <b>للنجاح في البيئة العالمية</b>.'] : ['Yes. Capital, technology, raw material, and information <b>can be easily duplicated</b>.', 'So the quality of human resources will be the <b>sole source of competitive advantage</b>.', 'HRM is increasingly recognized as a <b>major determinant of success in the global environment</b>.']} /></${Reveal}>
          <${Grow} />
          <${P} small=${true}>${X("An organization's <b>corporate strategy drives</b> ‡ its approach to HRM, and this approach influences how the five functions are implemented.", '<b>استراتيجية المؤسسة هي اللي بتوجّه</b> ‡ أسلوبها في الـ HRM، والأسلوب ده بيأثر على تنفيذ الوظايف الخمسة.')}</${P}>
          <${Hand}>${t('‡ the book prints "derives"', '‡ الكتاب كاتب derives والمقصود drives')}</${Hand}>`, t('Conclusion and cases', 'الخلاصة والحالات')),

        page(html`
          <${H2}>${t('Case 4: The Four Seasons', 'حالة 4: فندق Four Seasons')}</${H2}>
          <${TB} cols="88px 1fr" rows=${A ? [['Selection', '<b><bdi dir="ltr">25,000</bdi></b> متقدم على <b>600</b> وظيفة قبل افتتاح فندق الدوحة في قطر'], ['Training', '<b>3 شهور</b> تدريب للجداد فيها أنشطة ارتجال، والتدريب عمره ما بيقف'], ['Internal recruiting', 'بيحب <b>يرقّي من جوه</b>: خريج يبدأ assistant manager ممكن يبقى general manager في أقل من 15 سنة']] : [['Selection', '<b>25,000</b> applicants for <b>600</b> positions before the hotel in Doha, Qatar opened'], ['Training', 'a <b>three-month</b> program for new hires with improvisation activities; training never really stops'], ['Internal recruiting', 'it tends to <b>promote from within</b>: a graduate who starts as assistant manager could become general manager in less than 15 years']]} />
          <${H2}>${t('Case 5: Guerra DeBerry Coody', 'حالة 5: شركة Guerra DeBerry Coody')}</${H2}>
          <${P} small=${true}>${X('A firm of 61 employees with <b>family-friendly benefits</b>:', 'شركة فيها 61 موظف، ومزاياها <b>بتراعي العيلة</b>:')}</${P}>
          <${UL} items=${A ? ['حضانة في الشغل، والشركة بتدفع <bdi dir="ltr">85%</bdi> من تكلفتها', 'سلف من غير فوايد لأزمة مالية كبيرة', 'شغل من البيت ومواعيد مرنة', 'تأمين صحي مجاني للكل، ومساهمة في المعاش'] : ['on-site childcare, the firm covers 85% of the cost', 'interest-free loans for a major financial problem', 'working from home and flexible schedules', 'free health insurance for all, and a contribution to a retirement plan']} />
          <${Grow} />
          <${Hand}>${t('25,000 for 600: about 42 people for each job (our division)', 'حوالي 42 متقدم لكل وظيفة (القسمة من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Exam corner: written questions', 'ركن الامتحان: أسئلة مكتوبة')}</${H2}>
          <${P} small=${true}>${X('<b>Exam 2024/25:</b> give the scientific term: "The process by which the organization creates a pool of applicants and makes a choice from that pool to provide the right person in the right place at the right time."', 'امتحان <bdi dir="ltr">2024/25</bdi>: اكتب المصطلح.<span class="ltr">"The process by which the organization creates a pool of applicants and makes a choice from that pool to provide the right person in the right place at the right time."</span>')}</${P}>
          <${Reveal} id="w1"><${Hand}>Staffing</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Revision sheet:</b> True or False? The same definition, but the first word is "Organizing".', 'ورقة المراجعة، صح ولا غلط؟ نفس التعريف بالظبط، بس أول كلمة فيه "Organizing".')}</${P}>
          <${Reveal} id="w2"><${Hand} red=${true}>${t('False: pool of applicants = staffing', 'غلط: أي pool of applicants يبقى staffing')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X("<b>The book's own question:</b> explain the components of human resources management.", 'سؤال الكتاب: اشرح مكونات إدارة الموارد البشرية.')}</${P}>
          <${Reveal} id="w3"><${P} small=${true}>${X('Define HRM, then the five in order with one line each: recruitment and selection, training and development, performance appraisal and feedback, pay and benefits, labor relations. End with: <b>each influences the others, and all five must fit together</b>.', 'عرّف الـ HRM، وبعدين الخمسة بالترتيب وكل واحد بسطر: التعيين والاختيار، التدريب والتطوير، التقييم والـ feedback، المرتبات والمزايا، علاقات العمل. واختم إن <b>كل واحد بيأثر في الباقي</b>.')}</${P}></${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-key', /keyboarding test/)}<${Gap} h=${8} />${pq('p-after', /are done after recruitment and selection/)}</${Box}>`),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-tr', /Training tends to be used more frequently with professionals/)}<${Gap} h=${12} />${pq('p-lat', /A lateral move is a job change/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ staffing: نكوّن مجموعة متقدمين ونختار منها. الشخص الصح في المكان الصح في الوقت الصح.', 'الـ HRM خمس مكونات بترتيبهم، وكل واحد بيأثر في الباقي.', 'قبل التعيين: planning (فيه demand و supply) و job analysis (فيه description و specification).', 'من برّه: عدد كبير وأفكار جديدة بس أغلى. ومن جوه: معروفين وأرخص بس محدودين.', 'أدوات الاختيار ستة، ولازم تبقى reliable و valid.', 'الـ training للشغل الحالي، والـ development للمسؤوليات الجديدة.', 'التقييم: trait و behavior و result. والـ objective أرقام، والـ subjective رأي.', 'الـ pay level مقارنة ببرّه، والـ pay structure فئات من جوه.', 'الـ mediator قبل العقد، والـ arbitrator بعده.'
          ] : [
            'Staffing: create a pool, choose from it. Right person, right place, right time.', 'HRM has five components, in order; each influences the others.', 'Before recruiting: planning (demand, supply) and job analysis (description, specification).', 'External: large pool, fresh ideas, high costs. Internal: known, cheaper, limited.', 'Six selection tools, all reliable and valid.', 'Training: current jobs. Development: new responsibilities.', 'Appraisals: trait, behavior, result. Objective = facts, subjective = perceptions.', 'Pay level compares with others; pay structure makes categories inside.', 'Mediator before the contract, arbitrator after it.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You got the job', 'مبروك، اتقبلت')}</${H1}>
            <${P}>${t('Now your own performance appraisal. Objective, of course.', 'دلوقتي تقييم أداءك إنت. وأكيد objective.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
