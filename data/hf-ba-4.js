// Head First chapter for Business Administration Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The Elements and Purposes of Organizing: the definition, the 2 purposes, the 4 steps, structure (formal / informal), the chart, the 6 elements with the book's details
// (specialization and its alternatives, departmentalization, chain of commands and span, delegation and decentralization, coordination, line and staff), Nokia and PepsiCo.
// Every fact comes from the lecture's notes; analogies, scenarios and numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ba4')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba4';
    s.textContent = `
.hfb .hf-ba4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ba4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba4-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba4-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ba4-two p{ line-height:1.52; }
.hfb .hf-ba4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b4; }
.hfb .hf-ba4-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b4; }
.hfb .hf-ba4-ol li::before{ content:counter(b4); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba4-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ba4-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba4-tabs{ display:flex; gap:4px; }
.hfb .hf-ba4-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba4-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba4-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba4-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba4-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba4-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ba4-pick{ display:grid; gap:4px; }
.hfb .hf-ba4-pick button{ font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba4-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba4-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba4-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ba4-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ba4-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ba4-men{ display:grid; grid-template-columns:repeat(5,1fr); gap:6px 4px; } .hfb .hf-ba4-men span{ display:grid; justify-items:center; font:700 13.5px/1.2 var(--body); color:var(--ink); }
.hfb .hf-ba4-tot{ margin:0; text-align:center; font:600 16px/1.3 var(--body); color:var(--ink); } .hfb .hf-ba4-tot b{ font-size:24px; color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // the pin factory of Adam Smith: pins in a day, alone and together
  function PinFactory() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('pins', false), M = ['draws the wire', 'straightens it', 'cuts it', 'grinds the point'];
    return html`<div className="hf-ba4-game hf-in">
      <div className="hf-ba4-tabs" dir="ltr"><button aria-pressed=${String(!on)} onClick=${() => setOn(false)}>${ar ? 'كل واحد لوحده' : 'Each man alone'}</button><button aria-pressed=${String(on)} onClick=${() => setOn(true)}>${ar ? 'متقسمين' : 'Work divided'}</button></div>
      <div className="hf-ba4-men" dir="ltr">${Array.from({ length: 10 }, (_, j) => html`<span key=${j}><svg viewBox="0 0 24 26" width="22" height="24" aria-hidden="true"><circle cx="12" cy="7" r="5" fill="var(--hf-k)" /><path d="M2 25C2 12 22 12 22 25Z" fill="var(--hf-k)" /></svg>${on ? '4,800' : '20'}</span>`)}</div>
      <p className="hf-ba4-tot" dir="ltr">10 × ${on ? '4,800' : '20'} = <b>${on ? '48,000' : '200'}</b> pins in a day</p>
      <p className="hf-ba4-fb" dir=${on ? 'ltr' : null}>${on ? html`<span>${M.map((x, j) => (j ? ', ' : '') + 'man ' + (j + 1) + ' ' + x)}, and so on.</span>` : ar ? 'كل واحد بيعمل الدبوس كله من الأول للآخر. اضغط على الزرار التاني.' : 'Every man makes the whole pin, from start to finish. Press the other button.'}</p></div>`;
  }

  // which of the six elements? our own scenes
  const EL = ['a) Designing jobs', 'b) Grouping jobs', 'c) Reporting relationships', 'd) Distributing authority', 'e) Coordinating activities', 'f) Differentiating positions'];
  const SCN = [
    { a: 2, en: '"From today, Mona reports to one boss only: the sales manager."', ar: 'المدير قال: من النهارده منى تابعة لمدير واحد بس، مدير المبيعات.', w: 'who reports to whom is the chain of commands.', wa: 'مين تابع لمين دي سلسلة الأوامر.' },
    { a: 1, en: 'The company puts all jobs that serve hospitals in one department, and all jobs that serve schools in another.', ar: 'الشركة حطت كل الوظايف اللي بتخدم المستشفيات في قسم، واللي بتخدم المدارس في قسم تاني.', w: 'departmentalization, here by customer.', wa: 'ده departmentalization، وهنا حسب العميل.' },
    { a: 5, en: 'The production manager works for the goal directly. The lawyer only advises him.', ar: 'مدير الإنتاج شغال على الهدف مباشرة. والمحامي بينصحه بس.', w: 'the first is line, the second is staff.', wa: 'الأول line والتاني staff.' },
    { a: 3, en: 'Branch managers may now decide the discounts themselves.', ar: 'مديرين الفروع بقوا يقرروا الخصومات بنفسهم.', w: 'power moved down to lower-level managers: decentralization.', wa: 'السلطة نزلت للمديرين اللي تحت، يعني decentralization.' },
    { a: 0, en: 'Write exactly what the new cashier is responsible for.', ar: 'نكتب بالظبط الكاشير الجديد مسؤول عن إيه.', w: "it determines an individual's work-related responsibilities.", wa: 'بنحدد مسؤوليات الشخص في الشغل.' },
    { a: 4, en: 'Every Sunday, sales tells production how many units were ordered.', ar: 'كل يوم حد قسم المبيعات بيبلّغ الإنتاج اتطلب كام وحدة.', w: 'it links the activities of two departments.', wa: 'بنربط أنشطة قسمين ببعض.' }
  ];
  function ElementGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('el:k', 0), [pick, setPick] = H.K.useSlot('el', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba4-game hf-in">
      <div className="hf-ba4-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba4-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba4-pick" dir="ltr">${EL.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba4-fb">${p == null ? (ar ? 'اختار العنصر اللي الموقف ده بيوضحه.' : 'Pick the element this scene shows.') : ar ? (p === s.a ? 'صح! ' : 'مش ده. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 6</bdi></span>`}</div></div>`;
  }

  H.chapters.ba[4] = {
    title: 'The Elements and Purposes of Organizing', kicker: 'Chapter 4', run: 'organizing',
    ar: { title: 'الـ Organizing: العناصر والأغراض', kicker: 'الفصل 4', run: 'الـ organizing' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const PT = t('Practice question', 'سؤال تدريب');
      const L = s => '<bdi dir="ltr">' + s + '</bdi>';
      const OL = ({ items }) => html`<ol className="hf-ba4-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-ba4-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba4-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Five friends come to help you move to a new flat. One van, two hours. Nobody was told what to do. What goes wrong?', 'خمس أصحاب جم يساعدوك تنقل لشقة جديدة. معاكم عربية واحدة وساعتين. ومحدش اتقاله يعمل إيه. إيه اللي هيبوظ؟')}</${Box}>
          <${P} small=${true}>${X('Two carry the same sofa twice, one sits idle, and you pay for a second van. Somebody had to <b>organize</b>. That is this whole chapter.', 'اتنين هيشيلوا نفس الكنبة مرتين، وواحد قاعد فاضي، وهتدفع فلوس عربية تانية. كان لازم حد <b>ينظّم</b>. وهو ده الفصل كله.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are not from the slides or the book.', 'الأمثلة المكتوب عليها "من عندنا" مش من السلايدز ولا الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"(book)" means a detail from the book. The past papers we have ask the slides, so learn those first.', 'كلمة "من الكتاب" يعني تفصيلة زيادة. الامتحانات اللي عندنا سألت في السلايدز، فابدأ بيها.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>Organizing` : html`Chapter four<br/>Organizing`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Great Plan. Now Who Does What?', 'الخطة جميلة. بس مين يعمل إيه؟')}</${H1}></div>
          <${Talk} who="mgr">${X('The plan is ready! Everybody, start working!', 'الخطة جاهزة! يلا كله يشتغل!')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Work on <b>what</b>? With <b>which</b> money? And who is my boss?', 'نشتغل في <b>إيه</b>؟ وبفلوس <b>منين</b>؟ ومين مديري أصلًا؟')}</${Talk}>
          <${P}>${X('In this chapter: what organizing is, its <b>2 purposes</b>, its <b>4 steps</b>, the <b>structure</b> and its <b>chart</b>, and the <b>6 elements</b> that build an organization.', 'في الفصل ده: يعني إيه organizing، و <b>الغرضين</b> بتوعه، و <b>4 خطوات</b>، والـ <b>structure</b> والـ <b>chart</b>، و <b>6 عناصر</b> بنبني بيهم المنظمة.')}</${P}>`, t('What is organizing?', 'يعني إيه organizing؟')),

        page(html`
          <${H1}>${t('What is organizing?', 'يعني إيه organizing؟')}</${H1}>
          <${Def}>${X('Organizing is the process of <b>assigning the tasks developed during planning to different members</b>, and <b>establishing orderly uses for all resources in the organization</b>.', 'الـ organizing هو إننا <b>نوزّع المهام اللي طلعت من الـ planning على الأعضاء</b>، ونحط <b>استخدام منظم لكل الموارد</b> في المنظمة.<span class="ltr">"the process of assigning the tasks developed during planning to different members, and establishing orderly uses for all resources in the organization"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('two halves: tasks to people + order for resources', 'نصين: مهام للناس + نظام للموارد')}</${Hand}>
          <${P} small=${true}>${X('The tasks come <b>from planning</b>. So planning is first, and organizing follows it.', 'المهام جاية <b>من التخطيط</b>. يعني بنخطط الأول، وبعدين ننظّم.')}</${P}>
          <${Grow} />
          <${P} small=${true}>${X('<b>Complete:</b> assigning the tasks developed during ______ to different members.', 'أكمل:<span class="ltr">assigning the tasks developed during ______ to different members</span>')}</${P}>
          <${Reveal} id="r-def"><${Hand}>${t('planning', 'التخطيط (planning)')}</${Hand}></${Reveal}>
          <${Talk} who="dev">${X('So without a plan, there is nothing to organize.', 'يعني من غير خطة، مفيش حاجة ننظمها.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Same blocks, two castles', 'نفس المكعبات وقلعتين')}</${H2}>
          <${P} small=${true}>${X("The book's picture: two children get the <b>same set of building blocks</b>, and each one builds a <b>different castle</b>.", 'تشبيه الكتاب: طفلين معاهم <b>نفس المكعبات</b>، وكل واحد فيهم بنى <b>قلعة مختلفة</b>.')}</${P}>
          <${P} small=${true}>${X('The manager does the same with structural possibilities. So organizing is also <b>deciding how best to group organizational activities and resources</b>.', 'والمدير زيهم: بيختار المكعبات ويركّبها بطريقته. يعني التنظيم كمان هو إنك <b>تقرر أحسن طريقة تجمع بيها الأنشطة والموارد</b>.')}</${P}>
          <${Def}>${X('In other words (book), organizing determines <b>what individuals will do</b>, and <b>how their efforts should be best combined</b> to contribute to the attainment of organizational objectives.', 'بكلام الكتاب: التنظيم بيحدد <b>كل واحد هيعمل إيه</b>، و <b>إزاي نجمع مجهود الناس بأحسن شكل</b> عشان نوصل لأهداف المنظمة.')}</${Def}>
          <${Grow} />
          <${Talk} who="dev" think=${true}>${X('So two companies with the same people and money can look totally different.', 'يعني شركتين عندهم نفس الناس ونفس الفلوس ممكن يطلعوا مختلفين خالص.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Organizing gives an organization', 'التنظيم بيطلّع منظمة')}</${H2}>
          <${P} small=${true}>${X('<b>Organization</b> is the <b>result</b> of the organizing process. The most widely used form is the <b>bureaucracy</b>:', 'المنظمة (organization) هي <b>نتيجة</b> عملية التنظيم. وأكتر شكل منتشر هو الـ <b>bureaucracy</b>:')}</${P}>
          <${Def}>${X('a <b>multilevel</b> organization in which <b>authority flows downward</b>, and <b>rules and regulations are carefully specified</b>.', 'منظمة <b>كذا مستوى</b>، و <b>السلطة فيها نازلة من فوق لتحت</b>، و <b>القواعد مكتوبة بدقة</b>.')}</${Def}>
          <${Two} a=${[t('Good side', 'الميزة'), t('Can be highly <b>efficient</b>. Well suited to <b>repetitive, recurring tasks</b>.', 'كفء جدًا، ومناسبة <b>للشغل المتكرر</b>.')]} b=${[t('Bad side', 'العيب'), t('May be <b>rigid</b> in interpreting rules. May result in <b>decision making delays</b>.', 'جامدة في <b>تفسير القواعد</b>، و <b>القرارات</b> ممكن <b>تتأخر</b>.')]} />
          <${Grow} />
          <${Talk} who="cust">${X('One stamp is missing, so I must come back next week?', 'ناقص ختم واحد، فأرجع الأسبوع الجاي؟')}</${Talk}>
          <${Hand}>${t('(our own example of "rigid")', '(مثال من عندنا على إنها جامدة)')}</${Hand}>`),

        page(html`
          <${H1}>${t('Purpose 1: it minimizes', 'الغرض الأول: بيقلل')}</${H1}>
          <${Def}>${X('It <b>minimizes duplication of efforts, cost overruns, and idle organizational resources</b>.', 'التنظيم <b>بيقلل</b> تكرار المجهود، وزيادة التكاليف عن المتوقع، والموارد العاطلة.<span class="ltr">"minimizes duplication of efforts, cost overruns, and idle organizational resources"</span>')}</${Def}>
          <${TB} cols="1fr 1.35fr" rows=${A ? [['تكرار المجهود', 'اتنين بيعملوا نفس الشغلانة'], ['زيادة التكاليف', 'صرفنا أكتر من المخطط'], ['موارد عاطلة', 'فلوس أو مكن أو ناس مش مستغلين']] : [['duplication of efforts', 'two people do the same job'], ['cost overruns', 'spending more than planned'], ['idle resources', 'money, machines or people that are not being used']]} />
          <${Grow} />
          <${Box} kind="exam" title=${PT}>${pq('p-dup', /usually aims at increasing/)}</${Box}>`, t('Purposes', 'الأغراض')),

        page(html`
          <${H1}>${t('Purpose 2: it points at resources', 'الغرض التاني: الموارد')}</${H1}>
          <${Def}>${X('It assists managers to <b>identify the resources that should be used</b> to attain various objectives, by indicating:', 'بيساعد المدير <b>يحدد الموارد اللي هيستخدمها</b> عشان يحقق الأهداف، وده بإنه يوضح:')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['a) which', 'أنهي موارد'], ['b) when', 'هتتستخدم إمتى'], ['c) where', 'هتتستخدم فين'], ['d) how', 'هتتستخدم إزاي في أنشطة محددة']] : [['a) which', 'resources are to be used'], ['b) when', 'they are to be used'], ['c) where', 'they are to be used'], ['d) how', 'they are to be used for specified activities']]} />
          <${P} small=${true}>${X('Our example, the move: the <b>van</b> (which), at <b>10 am</b> (when), at the <b>old flat</b> (where), <b>furniture first</b> (how).', 'مثال من عندنا، النقل: <b>العربية</b> (أنهي)، الساعة <b>10</b> (إمتى)، عند <b>الشقة القديمة</b> (فين)، و <b>العفش الأول</b> (إزاي).')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('The verb of purpose 1 is <b>minimizes</b>. A sentence where organizing <b>increases</b> duplication, costs or idle resources is <b>False</b>.', 'الفعل في الغرض الأول هو <b>بيقلل</b>. أي جملة بتقول إن التنظيم <b>بيزوّد</b> التكرار أو التكاليف أو الموارد العاطلة تبقى غلط.')}</${Box}>`),


        page(html`
          <${H1}>${t('Four steps', 'أربع خطوات')}</${H1}>
          <${P} small=${true}>${X('Asked in <b>three</b> papers: in full in 2022/23, and as a trap in 2023/24 and 2024/25.', 'جت في <b>تلات</b> امتحانات: مقالي في <bdi dir="ltr">2022/23</bdi>، وفخ في <bdi dir="ltr">2023/24</bdi> و <bdi dir="ltr">2024/25</bdi>.')}</${P}>
          <${OL} items=${A ? ['<b>نوزّع المهام الكبيرة</b> اللي بتعبّر عن خطط وأهداف المنظمة على الأعضاء.<span class="ltr">Assigning major tasks</span>', '<b>نقسمها</b> لمهام أصغر.<span class="ltr">Dividing major tasks into subtasks</span>', '<b>نخصص موارد</b> للمهام الصغيرة.<span class="ltr">Allocating resources for subtasks</span>', '<b>نقيّم نتايج</b> تنفيذ استراتيجية التنظيم.<span class="ltr">Evaluating the results</span>'] : ['<b>Assigning major tasks</b> that reflect the organizational plans and objectives to different members.', '<b>Dividing major tasks</b> into subtasks.', '<b>Allocating resources</b> for subtasks.', '<b>Evaluating the results</b> of implementing the organizing strategy.']} />
          <${Hand} red=${true}>${t('Assign, Divide, Allocate, Evaluate', 'وزّع، قسّم، خصّص، قيّم')}</${Hand}>
          <${Grow} />
          <${P} small=${true}>${X('Managers <b>continually repeat</b> them, to keep organizing as efficient as possible. Through the repetition the manager receives <b>feedback</b> about the organizing efforts.', 'المدير <b>بيكررهم باستمرار</b> عشان التنظيم يفضل بأعلى كفاءة. ومن التكرار بيوصله <b>feedback</b> عن شغل التنظيم.')}</${P}>`, t('The four steps', 'الخطوات الأربعة')),

        page(html`<${Fig} name="ba-org-steps" head=${t('The steps on a college event (ours)', 'الخطوات على حفلة في الكلية (من عندنا)')} />`),
        page(html`
          <${Box} kind="pencil" title=${t('Which step is it?', 'دي أنهي خطوة؟')}>${S('A new website for a shop. 1 = assign, 2 = divide, 3 = allocate, 4 = evaluate. The situations are ours.', 'محل عايز يعمل website. الرقم 1 يعني نوزّع، و 2 نقسم، و 3 نخصص موارد، و 4 نقيّم. والمواقف من عندنا.')}</${Box}>
          <${Sort} id="steps" bins=${[['1', 'Assigning'], ['2', 'Dividing'], ['3', 'Allocating'], ['4', 'Evaluating']]} items=${A ? [
            ['نقسم الـ website لتصميم وكتابة واختبار', 1], ['نشوف العملاء استخدموه ولا لأ بعد شهر', 3], ['نسلّم مشروع الـ website كله لفريق سارة', 0], ['ندّي التصميم ميزانية ولابتوبين', 2], ['نحجز اتنين موظفين للاختبار', 2]
          ] : [
            ['Split the website into design, writing and testing', 1], ['After a month, check if customers really used it', 3], ["Give the whole website project to Sara's team", 0], ['Give the design part a budget and two laptops', 2], ['Reserve two testers', 2]
          ]} />`),

        page(html`
          <${H2}>${t('Read the last word!', 'اقرا آخر كلمة!')}</${H2}>
          <${P} small=${true}>${X('The steps are listed correctly, then the sentence ends with the wrong function.', 'بيكتبلك الخطوات صح، وفي الآخر ينسبهم لوظيفة غلط.')}</${P}>
          <${Box} kind="exam">
            ${mq('e-mot', /main steps of motivation/)}</${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Right list, wrong owner. That is my favourite trick.', 'القايمة صح، بس منسوبة لوظيفة غلط. دي حيلتي المفضلة.')}</${Talk}>`),

        page(html`
          <${Box} kind="exam">${mq('e-plan', /main principles of planning/)}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('They are the <b>steps</b> of <b>organizing</b> only. Not planning, not motivation, and not "principles".', 'دول <b>خطوات</b> الـ <b>organizing</b> بس. مش التخطيط ولا التحفيز، ومش "مبادئ".')}</${Box}>`),

        page(html`
          <${H1}>${t('Organizational structure', 'الهيكل التنظيمي')}</${H1}>
          <${Def}>${X('A <b>system used to define a hierarchy</b> within an organization. It identifies <b>each job, its functions, and where it reports to</b> within the organization.', 'الـ structure <b>نظام بيحدد التسلسل</b> جوه المنظمة. بيعرّف <b>كل وظيفة، ومهامها، وتابعة لمين</b>.')}</${Def}>
          <${P} small=${true}>${X('It is developed to establish <b>how the organization operates</b>, and assists it in <b>obtaining its goals to allow for future growth</b>.', 'بيحدد <b>المنظمة بتشتغل إزاي</b>، وبيساعدها <b>توصل لأهدافها وتكبر في المستقبل</b>.')}</${P}>
          <${P} small=${true}>${X('Two types: <b>formal</b> and <b>informal</b>. (Book) It can be based on <b>functions, products, customers, and territories</b>.', 'نوعين: <b>formal</b> و <b>informal</b>. ومن الكتاب: أساسه <b>وظايف، أو منتجات، أو عملاء، أو مناطق</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="exam" title=${PT}>${pq('p-sys', /^"A system used to define/)}</${Box}>`, t('Structure', 'الهيكل')),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who really runs this place? (roles are ours, the definitions are the lecture's)", 'كلام الليلة: مين اللي ممشّي المكان؟ (الحوار من عندنا، والتعريفات من المحاضرة)')} />
          <${Chat} names=${A ? ['الـ Formal', 'الـ Informal'] : ['Formal', 'Informal']} lines=${A ? [
            [0, 'أنا العلاقات الرسمية بين الأعضاء <b>من خلال خطوط السلطة</b>.'], [1, 'وأنا العلاقات <b>غير الرسمية</b> بين الأعضاء. ومفيش عندي خطوط سلطة.'],
            [0, 'التقرير بيطلع للمدير من عندي.'], [1, 'والنصيحة من صاحبك في قسم تاني بتيجي من عندي.'],
            [0, 'أنا المرسوم على الـ chart.'], [1, 'وأنا الزمايل اللي بيتغدوا مع بعض وبيساعدوا بعض.']
          ] : [
            [0, 'I am the formal relationships among members <b>through lines of authority</b>.'], [1, 'I am the <b>informal</b> relationships among members. I have no lines of authority.'],
            [0, 'The report to your manager goes through me.'], [1, 'The advice from a friend in another department goes through me.'],
            [0, 'You see my lines on the chart.'], [1, 'You see me at lunch, when colleagues help each other.']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('the key phrase: through lines of authority', 'الكلمة المفتاح: خطوط السلطة')}</${Hand}>`, t('Formal and informal', 'الرسمي وغير الرسمي')),

        page(html`<${Fig} name="ba-formal" head=${t('Switch the two structures on and off', 'شغّل كل نوع وشوف الفرق')} />`),

        page(html`
          <${Box} kind="exam" title=${PT}>${pq('p-form', /"Formal Structure" refers to the informal/)}</${Box}>
          <${Grow} />
          <${H2}>${t('Four forces shape it (book)', 'أربع قوى بتشكّله (من الكتاب)')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['المدير', 'خلفيته، ومعرفته، وخبرته، وقيمه'], ['المهمة', 'درجة التكنولوجيا والتعقيد'], ['البيئة', 'العملاء، والموردين، والظروف السياسية والاجتماعية'], ['المرؤوسين', 'احتياجاتهم ومهاراتهم']] : [['The manager', 'background, knowledge, experience, values'], ['The task', 'degree of technology and complexity'], ['The environment', 'customers, suppliers, political and social conditions'], ['The subordinates', 'needs and skills']]} />
          ${S('An organization is the result of a <b>complex and dynamic interaction</b> among them.', 'شكل المنظمة نتيجة <b>تفاعل معقد ومتغيّر</b> بينهم.')}`),

        page(html`
          <${H1}>${t('The chart, or map', 'الـ chart أو الخريطة')}</${H1}>
          <${Def}>${X('A <b>diagram representing the organizational structure of a company</b>, showing the <b>responsibilities of each department</b>, the <b>relationships of the departments to each other</b>, and the <b>hierarchy of management</b>.', 'الـ chart <b>رسم بيمثل الهيكل التنظيمي للشركة</b>، وبيبيّن <b>مسؤوليات كل قسم</b>، و <b>علاقة الأقسام ببعض</b>، و <b>تسلسل الإدارة</b>.')}</${Def}>
          <${Two} a=${['Structure', t('the <b>system</b>', 'هو <b>النظام</b> نفسه')]} b=${['Chart / Map', t('the <b>diagram</b> of that system', 'هو <b>الرسم</b> بتاع النظام')]} />
          <${Hand} red=${true}>${t('"diagram" in the question? Answer: chart / map', 'لقيت كلمة diagram؟ الإجابة chart أو map')}</${Hand}>
          <${Grow} />
          <${P} small=${true}>${X('<b>Two types (book):</b> <b>flat</b> (horizontal) has few levels and each manager supervises many people. <b>Tall</b> (vertical) has many levels and each manager supervises few.', 'ونوعين من الكتاب: الـ <b>flat</b> (أفقي) مستوياته قليلة وكل مدير تحته ناس كتير. والـ <b>tall</b> (رأسي) مستوياته كتير وكل مدير تحته ناس قليلة.')}</${P}>`, t('The chart', 'الخريطة')),

        page(html`<${Fig} name="ba-chart-map" head=${t('Three things on one diagram', 'تلات حاجات في رسم واحد')} />`),

        page(html`
          <${H2}>${t('Asked in 2022/23 and 2024/25', 'جه في امتحانين')}</${H2}>
          <${Box} kind="exam">${mq('e-map', /is the diagram/)}</${Box}>`),
        page(html`
          <${H1}>${t('Six elements', 'الست عناصر')}</${H1}>
          <${P} small=${true}>${X('The <b>basic components</b> (building blocks) used in constructing an organization. In 2024/25: write <b>only 4</b>, with a line on each.', 'دول <b>المكونات الأساسية</b> اللي بنبني بيها المنظمة. وفي <bdi dir="ltr">2024/25</bdi> طلبوا <b>4 بس</b> مع سطر شرح.')}</${P}>
          <${TB} cols="1fr 1.35fr" rows=${A ? [[L('a) Designing jobs'), 'نحدد مسؤوليات الشخص في الشغل'], [L('b) Grouping jobs'), 'أشهر الأسس: function و product و customer و location'], [L('c) Establishing reporting relationships'), 'نوضّح الـ chain of commands والـ span of management'], [L('d) Distributing authority'), 'موضوعين: delegation و decentralization'], [L('e) Coordinating activities'), 'نربط أنشطة أقسام المنظمة ببعض'], [L('f) Differentiating between positions'), 'الـ line بينفذ، والـ staff بينصح']] : [['a) Designing jobs', "the determination of an individual's work-related responsibilities"], ['b) Grouping jobs', 'most common bases: function, product, customer, location'], ['c) Establishing reporting relationships', 'clarifying the chain of commands and the span of management'], ['d) Distributing authority', 'delegation and decentralization'], ['e) Coordinating activities', 'linking activities of the various departments'], ['f) Differentiating between positions', 'line positions and staff positions']]} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Training employees</b> is not one of the six. It is staffing.', 'تدريب الموظفين <b>مش</b> من الستة. ده تبع الـ staffing.')}</${Box}>`, t('The six elements', 'العناصر الستة')),

        page(html`<${Fig} name="ba-six-elements" head=${t('Build it, element by element', 'ابنيها عنصر عنصر')} />`),

        page(html`
          <${H2}>${t('Name that element (ours)', 'سمّي العنصر (من عندنا)')}</${H2}>
          <${ElementGame} />`),

        page(html`
          <${Box} kind="exam" title=${PT}>${pq('p-cd', /major issues involved in establishing reporting/)}</${Box}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>c</b> = chain of commands + span of management. <b>d</b> = delegation + decentralization. Both D words go with <b>D</b>istributing.', 'العنصر <b>c</b> فيه chain of commands و span of management. والعنصر <b>d</b> فيه delegation و decentralization. يعني الـ D مع الـ D.')}</${Box}>`),

        page(html`
          <${H1}>${t('(a) Designing jobs', 'العنصر a: تصميم الوظايف')}</${H1}>
          <${P} small=${true}>${X("<b>Job design:</b> the determination of an individual's work-related responsibilities. It is the first building block. The next pages are the book's details.", 'الـ <b>job design</b> إننا نحدد مسؤوليات الشخص في الشغل، وده أول عنصر. والصفحات الجاية تفاصيل من الكتاب.')}</${P}>
          <${Def}>${X('<b>Division of labor:</b> the assignment of various portions of a particular task among different members, to create a sort of specialization.', 'الـ <b>division of labor</b>: نوزّع أجزاء المهمة الواحدة على كذا شخص، عشان يحصل نوع من التخصص.')}</${Def}>
          <${OL} items=${A ? ['مهارة العامل <b>بتزيد</b> بسبب التخصص.', 'وقت الانتقال من مهمة للتانية <b>بيقل</b>.', 'كل عامل محتاج يعرف <b>الجزء بتاعه بس</b>، مش المنتج كله.'] : ["It <b>increases</b> worker's skills because of specialization.", "It <b>decreases</b> worker's time of moving from one task to another.", 'Workers need to know only <b>their part</b>, not the process for the entire product.']} />
          <${Grow} />
          <${P} small=${true}>${X('Then <b>coordination</b> becomes very important: the arrangement of group efforts to provide <b>unity of action</b> in performing a certain job.', 'وساعتها <b>التنسيق</b> بيبقى مهم جدًا: نرتّب مجهود المجموعة عشان الكل يشتغل <b>كأنه إيد واحدة</b>.')}</${P}>`, t('(a) Designing jobs', 'العنصر a: تصميم الوظايف')),

        page(html`
          <${H2}>${t('Two words that look alike', 'كلمتين شبه بعض')}</${H2}>
          <${Def}>${X('<b>Specialization:</b> the degree to which a <b>jobholder</b> performs only a limited number of tasks.', 'الـ <b>specialization</b>: لأي درجة <b>الموظف</b> بيعمل عدد محدود من المهام.')}</${Def}>
          <${Def}>${X('<b>Job specialization:</b> the degree to which the <b>overall task of the organization</b> is broken down into smaller component parts. It evolved from division of labor.', 'الـ <b>job specialization</b>: لأي درجة <b>مهمة المنظمة كلها</b> متقسمة لأجزاء أصغر. وأصله division of labor.')}</${Def}>
          <${UL} items=${A ? ['الميزة: بيزوّد <b>الخبرة</b> في كل المستويات، وممكن يقلل <b>وقت التدريب</b> في المستوى التنفيذي.', 'العيب: <b>تنسيق</b> المتخصصين صعب، وفيه ناس <b>بتزهق</b>.', 'الـ <b>automation</b> والروبوتات بيزوّدوا التخصص، وبيعملوا كمان الشغل <b>الخطر</b> على البشر.'] : ['It enhances <b>expertise</b> at all levels and can reduce <b>training time</b> at the operative level.', 'But <b>coordinating</b> specialists can be difficult, and some employees may become <b>bored</b>.', '<b>Automation</b>, including robotics, contributes to specialization. Robots also do tasks <b>unsafe</b> for humans.']} />
          <${Grow} />
          <${Hand}>${t('A more recent example: the automobile assembly line pioneered by Henry Ford (mass production at low cost).', 'مثال أحدث: خط تجميع العربيات بتاع هنري فورد، إنتاج كتير بتكلفة قليلة.')}</${Hand}>`),

        page(html`
          <${H2}>${t("Adam Smith's pin factory", 'مصنع الدبابيس بتاع آدم سميث')}</${H2}>
          <${P} small=${true}>${X('An <b>18th century economist</b> counted pins. Ten men, one day:', 'اقتصادي من <b>القرن الـ 18</b> عدّ الدبابيس. عشر رجالة في يوم واحد:')}</${P}>
          <${PinFactory} />
          <${P} small=${true}>${X('<span class="ltr">48,000 / 10 = 4,800 pins per man<br>4,800 / 20 = <b>240 times</b> as many</span>', 'الحساب:<span class="ltr">48,000 / 10 = 4,800 pins per man<br>4,800 / 20 = <b>240 times</b> as many</span>')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('same ten men, 240 times the pins', 'نفس العشرة، و 240 ضعف الدبابيس')}</${Hand}>`),

        page(html`
          <${H2}>${t('Four benefits, one big drawback', 'أربع فوايد وعيب كبير')}</${H2}>
          <${OL} items=${A ? ['العامل في مهمة صغيرة وبسيطة بيبقى <b>شاطر جدًا</b> فيها.', '<b>وقت الانتقال</b> بين المهام بيقل.', 'كل ما الوظيفة تبقى محددة أكتر، أسهل نعمل <b>معدات مخصوصة</b> ليها.', 'لو موظف غاب أو استقال، ندرّب غيره <b>بتكلفة قليلة نسبيًا</b>.'] : ['Workers performing small, simple tasks become very <b>proficient</b>.', '<b>Transfer time</b> between tasks decreases.', 'The more narrowly defined a job is, the easier it is to develop <b>specialized equipment</b> for it.', 'When an employee is absent or resigns, someone new can be <b>trained at relatively low cost</b>.']} />
          <${Talk} who="dev">${X('I have tightened the same bolt for three years.', 'أنا بربط نفس المسمار بقالي تلات سنين.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>The foremost criticism:</b> workers may become <b>bored and dissatisfied</b>, because the job offers no challenge or stimulation. Some specialization is necessary, but not carried to extremes.', 'أهم نقد: العامل ممكن <b>يزهق ويبقى مش راضي</b>، لأن الشغل مفيهوش تحدي. شوية تخصص مطلوب، بس <b>من غير مبالغة</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Five alternatives', 'خمس بدايل')}</${H2}>
          <${P} small=${true}>${X("A better balance between <b>efficiency and productivity</b> (the organization's demands) and <b>creativity and autonomy</b> (the individual's needs).", 'بندوّر على توازن بين <b>الكفاءة والإنتاجية</b> اللي المنظمة عايزاهم، و <b>الإبداع والاستقلالية</b> اللي الفرد محتاجهم.')}</${P}>
          <${Match} id="alt" left=${['Job rotation', 'Job enlargement', 'Job enrichment', 'Job characteristics approach', 'Work team']} right=${A ? ['نزوّد عدد المهام <b>والتحكم</b> في الشغل', '<b>مجموعة كاملة</b> بتصمم نظام شغلها', '<b>ننقل</b> الموظفين بنظام من وظيفة للتانية', 'نشخّص ونحسّن الوظيفة على <b>خمس أبعاد</b>', 'ندّي الموظف <b>مهام أكتر</b>'] : ['more tasks <b>and more control</b> over the job', 'an <b>entire group</b> designs the work system it will use', '<b>systematically moving</b> employees from one job to another', 'diagnose and improve jobs along <b>five core dimensions</b>', 'giving the employee <b>more tasks</b>']} answer=${[2, 4, 0, 3, 1]} />`),

        page(html`<${Fig} name="ba-job-mix" head=${t('The three that everybody mixes up', 'التلاتة اللي بيتلخبطوا')} />`),
        page(html`
          <${H2}>${t('Five core dimensions', 'الأبعاد الخمسة')}</${H2}>
          <${P} small=${true}>${X('The <b>job characteristics approach</b> takes into account both the <b>work system</b> and <b>employee preferences</b>. Its dimensions:', 'الـ <b>job characteristics approach</b> بياخد في اعتباره <b>نظام الشغل</b> و <b>تفضيلات الموظف</b>. وأبعاده:')}</${P}>
          <${OL} items=${A ? ['تنوع المهارات ' + L('(skill variety)'), 'هوية المهمة ' + L('(task identity)') + ': تعمل حاجة كاملة ليها أول وآخر ‡', 'أهمية المهمة ' + L('(task significance)'), 'الاستقلالية ' + L('(autonomy)'), 'المعلومات الراجعة ' + L('(feedback)')] : ['skill variety', 'task identity (doing a whole piece of work from start to finish ‡)', 'task significance', 'autonomy', 'feedback']} />
          <${Grow} />
          <${Box} kind="exam" title=${PT}>${pq('p-enr', /bank gives its clerks/)}</${Box}>`),

        page(html`
          <${H1}>${t('(b) Grouping jobs', 'العنصر b: تجميع الوظايف')}</${H1}>
          <${Def}>${X('<b>Departmentalization:</b> the grouping of jobs according to some <b>logical arrangement</b>.', 'الـ <b>departmentalization</b>: نجمّع الوظايف حسب <b>ترتيب منطقي</b>.')}</${Def}>
          <${P} small=${true}>${X('In a small organization the owner-manager oversees everyone personally. As it grows this becomes difficult, so new managerial positions are created and jobs are grouped <b>by a plan, not randomly</b>.', 'لما المنظمة صغيرة صاحبها بيتابع الكل بنفسه. ولما تكبر ده بيصعب، فبنعمل مناصب إدارية جديدة ونجمّع الوظايف <b>بخطة مش عشوائي</b>.')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Function', 'أنشطة واحدة أو شبه بعض. <b>أكترهم انتشارًا</b>، خصوصًا في المنظمات الصغيرة'], ['Product', 'حوالين المنتجات أو مجموعات المنتجات'], ['Customer', 'عشان نتعامل مع عملاء معينين أو مجموعات عملاء'], ['Location', 'أماكن أو مناطق جغرافية محددة']] : [['Function', 'the same or similar activities. <b>Most common of all</b>, especially among smaller organizations'], ['Product', 'around products or product groups'], ['Customer', 'to respond to and interact with specific customers or customer groups'], ['Location', 'defined geographic sites or areas']]} />
          <${Grow} />
          <${Hand}>${t('Our memory trick: Four People Came Late (Function, Product, Customer, Location)', 'حيلة من عندنا: بنعمل إيه؟ منتج إيه؟ لمين؟ وفين؟')}</${Hand}>`, t('(b) Grouping jobs', 'العنصر b: تجميع الوظايف')),

        page(html`<${Fig} name="ba-dept-bases" head=${t("The book's furniture company", 'شركة الأثاث بتاعة الكتاب')} />
          <${P} small=${true}>${X('Large organizations use <b>multiple bases</b> at different levels, and each has advantages and disadvantages. Here the president\'s vice presidents are divided by <b>location</b>, and under the northern one by <b>function</b>.', 'الشركات الكبيرة بتستخدم <b>أكتر من أساس</b>، وكل أساس ليه مميزات وعيوب. هنا نواب الرئيس متقسمين <b>بالمكان</b>، وتحت نائب الشمال <b>بالوظيفة</b>.')}</${P}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Grouped by what?', 'متجمعين على أساس إيه؟')}>${S('F = function, P = product, C = customer, L = location. The situations are ours.', 'الحروف: F يعني function، و P يعني product، و C يعني customer، و L يعني location. والمواقف من عندنا.')}</${Box}>
          <${Sort} id="base" bins=${[['F', 'Function'], ['P', 'Product'], ['C', 'Customer'], ['L', 'Location']]} items=${A ? [
            ['قسم للقاهرة وقسم لإسكندرية', 3], ['قسم للمحاسبة وقسم للتسويق', 0], ['قسم للموبايلات وقسم للتلاجات', 1], ['قسم للأفراد وقسم للشركات', 2], ['قسم لطلبات المدارس وقسم لطلبات الفنادق', 2]
          ] : [
            ['One department for Cairo, one for Alexandria', 3], ['One for accounting, one for marketing', 0], ['One for phones, one for fridges', 1], ['One for individuals, one for companies', 2], ['One for school orders, one for hotel orders', 2]
          ]} />
          <${Grow} />
          <${P} small=${true}>${X('<b>Other forms</b>, used occasionally: by <b>time</b> (some hospitals, many airlines) and by <b>sequence</b> (many college students must register in sequence).', 'وفيه <b>أشكال تانية</b> أحيانًا: <b>بالوقت</b> زي بعض المستشفيات وشركات طيران كتير، و <b>بالتسلسل</b> زي تسجيل طلبة الكلية بالدور.')}</${P}>`),

        page(html`
          <${H1}>${t('(c) Who reports to whom?', 'العنصر c: مين تابع لمين؟')}</${H1}>
          <${P} small=${true}>${X('A small business hires a marketing manager and a production manager. Does one report to the other, or both to the owner? The first issue is the <b>chain of commands</b>: clear and distinct lines of authority among all positions.', 'شركة صغيرة عيّنت مدير تسويق ومدير إنتاج. واحد تابع للتاني، ولا الاتنين لصاحب الشركة؟ أول حاجة الـ <b>chain of commands</b>: خطوط سلطة واضحة بين كل الوظايف.')}</${P}>
          <${Def}>${X('<b>1. Unity of command:</b> each person must have a clear reporting relationship to <b>one and only one boss</b>.', 'الجزء الأول الـ <b>unity of command</b>: كل واحد ليه <b>مدير واحد بس</b>.')}</${Def}>
          <${Def}>${X('<b>2. Scalar principle:</b> a clear and <b>unbroken line of authority</b> that extends from the <b>lowest to the highest</b> post in the organization.', 'الجزء التاني الـ <b>scalar principle</b>: خط سلطة واضح و <b>متصل</b> من <b>أقل وظيفة لأعلى وظيفة</b>.')}</${Def}>
          <${Grow} />
          <${Talk} who="mgr">${X('"<b>The buck stops here</b>": someone must ultimately be responsible for every decision.', 'المثل بيقول <bdi dir="ltr">"the buck stops here"</bdi>، يعني لازم حد في الآخر يتحمل مسؤولية كل قرار.')}</${Talk}>`, t('(c) Reporting relationships', 'العنصر c: علاقات التبعية')),

        page(html`<${Box} kind="exam" title=${PT}>${pq('p-unity', /designer receives orders from two managers/)}</${Box}>
          <${Grow} />
          <${Talk} who="dev">${X('Two bosses: one wants blue, one wants red. Whom do I obey?', 'عندي مديرين: واحد عايز أزرق وواحد عايز أحمر. أسمع كلام مين؟')}</${Talk}>`),

        page(html`
          <${H2}>${t('The span of management', 'نطاق الإشراف')}</${H2}>
          <${Def}>${X('<b>Span of management</b> (span of control or supervision): <b>the number of subordinates a manager supervises</b>.', 'الـ <b>span of management</b> (أو span of control أو supervision): <b>عدد المرؤوسين اللي المدير بيشرف عليهم</b>.')}</${Def}>
          <${P} small=${true}>${X('<b>Narrow</b> = few subordinates per manager, <b>wide</b> = many. Too many or too few is a <b>waste of resources</b>.', 'الـ <b>narrow</b> يعني عدد قليل لكل مدير، والـ <b>wide</b> يعني عدد كبير. والزيادة أو النقص عن اللازم <b>إهدار موارد</b>.')}</${P}>
          <${P} small=${true}>${X('<b>A. V. Graicunas</b> counted the interactions a manager deals with:', 'العالم <b>جرايكوناس</b> (Graicunas) حسب التفاعلات اللي المدير بيتعامل معاها:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Direct', 'المدير مع كل مرؤوس لوحده'], ['Cross', 'المرؤوسين مع بعض'], ['Group', 'بين مجموعات من المرؤوسين']] : [['Direct', 'the manager one-to-one with each subordinate'], ['Cross', 'among the subordinates themselves'], ['Group', 'between groups of subordinates']]} />
          <${Grow} />
          <${Box} kind="brain">${S('Two subordinates give 6 interactions. Do three give 9?', 'اتنين مرؤوسين بيدّوا 6 تفاعلات. يبقى التلاتة يدّوا 9؟')}</${Box}>`),

        page(html`<${Fig} name="ba-graicunas" head=${t('Three do not give 9', 'التلاتة مش بيدّوا 9')} />`),

        page(html`
          <${H2}>${t('Do it with a pencil', 'احسبها بالقلم')}</${H2}>
          <${P}>${X("<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>I</mi><mo>=</mo><mi>N</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><msup><mn>2</mn><mi>N</mi></msup><mn>2</mn></mfrac><mo>+</mo><mi>N</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>", "<math display=\"block\" class=\"tml-display\" style=\"display:block math;\"><mrow><mi>I</mi><mo>=</mo><mi>N</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"true\">(</mo><mfrac><msup><mn>2</mn><mi>N</mi></msup><mn>2</mn></mfrac><mo>+</mo><mi>N</mi><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"true\">)</mo></mrow></mrow></math>")}</${P}>
          <${P} small=${true}>${X("I = total interactions, N = subordinates. The book's numbers:", 'الرمز I هو كل التفاعلات، و N عدد المرؤوسين. أرقام الكتاب:')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['N = 2', '<bdi dir="ltr">2 (2 + 2 − 1) = 2 × 3 = <b>6</b></bdi>'], ['N = 3', '<bdi dir="ltr">3 (4 + 3 − 1) = 3 × 6 = <b>18</b></bdi>']]} />
          <${P} small=${true}>${X('Your turn (ours): N = 4 and N = 5.', 'دورك (من عندنا): احسب لـ 4 ولـ 5.')}</${P}>
          <${Reveal} id="g45"><${TB} cols="auto 1fr" rows=${[['N = 4', '<bdi dir="ltr">4 (8 + 4 − 1) = 4 × 11 = <b>44</b></bdi>'], ['N = 5', '<bdi dir="ltr">5 (16 + 5 − 1) = 5 × 20 = <b>100</b></bdi>']]} /></${Reveal}>
          <${Grow} />
          <${Box} kind="watch">${S('The book prints <b>2n</b> over 2 instead of 2 to the power N. A misprint: it would give 15 for N = 3, but the book\'s own answer is 18 ‡', 'الكتاب طابع <bdi dir="ltr"><b>2n</b></bdi> على 2 بدل 2 أس N. دي غلطة مطبعية: كانت هتدّي 15 للتلاتة، وإجابة الكتاب نفسه 18 ‡')}</${Box}>`),
        page(html`<${Fig} name="ba-span" head=${t('Wide span, flat organization', 'نطاق واسع يعني منظمة flat')} />`),

        page(html`
          <${P} small=${true}>${X('<b>Wide spans result in flat organizations</b>. They may increase employee <b>morale and productivity</b>, and also managerial <b>responsibility</b>. IBM and General Electric are moving toward flat structures to improve <b>communication and flexibility</b>.', '<b>النطاق الواسع بيطلّع منظمة flat</b>. وده ممكن يزوّد <b>الروح المعنوية والإنتاجية</b>، وكمان <b>مسؤولية</b> المدير. وشركات زي IBM و General Electric رايحة للاتجاه ده عشان <b>التواصل والمرونة</b>.')}</${P}>
          <${Box} kind="pencil" title=${t('Greater or smaller span?', 'النطاق يكبر ولا يصغر؟')}>${S('Each factor goes <b>up</b>. What happens to the right span?', 'كل عامل من دول <b>زاد</b>. النطاق المناسب يحصل له إيه؟')}</${Box}>
          <${Sort} id="span" bins=${[['+', t('greater', 'يكبر')], ['−', t('smaller', 'يصغر')]]} items=${A ? [['تعقيد الوظايف', 1], ['تشابه الوظايف', 0], ['ارتفاع الـ chart', 1], ['الوقت اللي بيروح في التنسيق', 1]] : [['Complexity of functions', 1], ['Similarity of functions', 0], ['Height of the organizational chart', 1], ['Time spent on coordination', 1]]} />
          <${Grow} />
          <${Hand} red=${true}>${t('only similarity makes the span greater', 'التشابه بس هو اللي بيكبّر النطاق')}</${Hand}>`),

        page(html`
          <${H1}>${t('(d) Distributing authority', 'العنصر d: توزيع السلطة')}</${H1}>
          <${P} small=${true}>${X('<b>Authority</b> is power that has been <b>legitimized by the organization</b>. Growth forces you to share it: a new sales representative must be able to decide on delivery dates and discounts.', 'الـ <b>authority</b> قوة <b>المنظمة خلّتها رسمية</b>. ولما تكبر لازم توزّعها: مندوب المبيعات الجديد لازم يقدر يقرر مواعيد التسليم والخصومات.')}</${P}>
          <${Def}>${X('<b>Delegation:</b> the establishment of authority between a superior and one or more subordinates. Managers <b>assign a portion of their total workload to others</b>.', 'الـ <b>delegation</b>: سلطة بين رئيس ومرؤوس أو أكتر. المدير <b>بيدّي جزء من شغله لغيره</b>.')}</${Def}>
          <${P} small=${true}><b>${t('Why delegate?', 'ليه نفوّض؟')}</b></${P}>
          <${UL} items=${A ? ['السبب الأساسي: المدير <b>يخلّص شغل أكتر</b>.', 'المرؤوس ممكن يكون <b>أشطر منه</b> في مشكلة معينة.', 'التفويض <b>بيطوّر المرؤوسين</b>: بيفهموا الشغل كله ومهاراتهم الإدارية بتتحسن.'] : ['The primary reason: the manager <b>gets more work done</b>.', 'A subordinate may have <b>more expertise</b> in a particular problem.', 'It <b>develops subordinates</b>: they learn about overall operations and improve their managerial skills.']} />`, t('(d) Distributing authority', 'العنصر d: توزيع السلطة')),

        page(html`
          <${H2}>${t('Three steps of delegation', 'خطوات التفويض التلاتة')}</${H2}>
          <${OL} items=${A ? ['نحدد <b>المسؤولية</b> ' + L('(responsibility)') + ': تدّيله شغلانة يعملها.', 'ندّي <b>السلطة</b> ' + L('(authority)') + ': زي إنه يطلب معلومات أو يوجّه عمال تانيين.', 'نثبّت <b>المساءلة</b> ' + L('(accountability)') + ': المرؤوس يقبل الالتزام إنه ينفذ المهام.'] : ['Assign <b>responsibility</b>: give the subordinate a job to do.', 'Give the <b>authority</b> to do the job, such as the power to requisition information or direct other workers.', 'Establish <b>accountability</b>: the subordinate accepts an obligation to carry out the tasks.']} />
          <${Gap} h=${6} />
          <${Talk} who="mgr">${X('Organize the exhibition. That is your job now.', 'نظّم المعرض. دي شغلانتك دلوقتي.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('May I book the hall and ask the designers for help?', 'ينفع أحجز القاعة وأطلب مساعدة المصممين؟')}</${Talk}>
          <${Talk} who="mgr">${X('Yes, you have my authority for both.', 'أيوه، معاك الصلاحية في الاتنين.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Deal. I will answer for the result.', 'اتفقنا. وأنا هتحاسب على النتيجة.')}</${Talk}>
          <${Hand}>${t('(our own scene) Can you see steps 1, 2 and 3?', '(مشهد من عندنا) لقيت الخطوات التلاتة فيه؟')}</${Hand}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: why does nobody delegate here? (roles are ours, the reasons are the book's)", 'كلام الليلة: ليه محدش بيفوّض هنا؟ (الحوار من عندنا، والأسباب من الكتاب)')} />
          <${Chat} names=${A ? ['المدير', 'المرؤوس'] : ['Manager', 'Subordinate']} lines=${A ? [
            [0, 'أنا <b>مش منظم</b> كفاية عشان أخطط الشغل بدري.'], [1, 'وأنا خايف لو غلطت <b>أتلام</b>.'],
            [0, 'ولو اشتغلت كويس زيادة ممكن <b>تهدد ترقيتي</b>.'], [1, 'ومش شايف أي <b>مكافأة</b> على المسؤولية الزيادة.'],
            [0, 'وبصراحة <b>مش واثق</b> إنك هتعملها كويس.'], [1, 'أنا بحب <b>أبعد عن المخاطرة</b>. خلّي المسؤولية كلها عندك.']
          ] : [
            [0, 'I am <b>too disorganized</b> to plan work in advance.'], [1, 'I am afraid that failure will bring a <b>reprimand</b>.'],
            [0, 'You may do too well and <b>threaten my own advancement</b>.'], [1, 'I see <b>no rewards</b> for accepting additional responsibility.'],
            [0, 'And I <b>do not trust</b> you to do the job well.'], [1, 'I prefer to <b>avoid risk</b>. Let the boss take all responsibility.']
          ]} />
          <${Grow} />
          <${Hand}>${t('three reasons on each side', 'تلات أسباب من كل ناحية')}</${Hand}>
          <${Box} kind="brain">${S('Which of the six would stop <b>you</b>?', 'أنهي سبب من الستة ممكن يوقّفك <b>إنت</b>؟')}</${Box}>`),

        page(html`
          <${H2}>${t('Down the ladder, or kept at the top?', 'السلطة تنزل ولا تفضل فوق؟')}</${H2}>
          <${Two} a=${['Decentra&shy;lization', t('systematically <b>delegating</b> power and authority to <b>middle and lower-level</b> managers', 'السلطة <b>بتتوزّع</b> بنظام على <b>الإدارة الوسطى والدنيا</b>')]} b=${['Centralization', t('systematically <b>retaining</b> power and authority in the hands of <b>higher-level</b> managers', 'السلطة <b>بتفضل</b> بنظام في إيد <b>الإدارة العليا</b>')]} />
          <${P} small=${true}>${X('They are the two ends of <b>one continuum</b>. Four factors decide the position on it:', 'الاتنين طرفين <b>لخط واحد</b>. وأربع عوامل بتحدد المكان عليه:')}</${P}>
          <${OL} items=${A ? ['<b>البيئة الخارجية</b>: كل ما تتعقد وتبقى مش مضمونة، نميل <b>للامركزية</b>.', '<b>تاريخ المنظمة</b>: الشركات بتكرر اللي عملته قبل كده.', '<b>نوع القرارات</b>: كل ما القرار يبقى غالي وخطر، نميل <b>للمركزية</b>.', '<b>قدرات المديرين اللي تحت</b>: لو قراراتهم ضعيفة، غالبًا <b>مركزية</b> عالية.'] : ['<b>External environment:</b> more complexity and uncertainty, more tendency to <b>decentralize</b>.', '<b>History:</b> firms tend to do what they did in the past.', '<b>Nature of the decisions:</b> the costlier and riskier, the more pressure to <b>centralize</b>.', '<b>Abilities of lower-level managers:</b> if they cannot make high-quality decisions, likely a high degree of <b>centralization</b>.']} />
          <${Grow} />
          <${Hand}>${t('delegation: person to person. decentralization: the whole organization.', 'الـ delegation بين شخص وشخص، والـ decentralization على المنظمة كلها')}</${Hand}>`),

        page(html`<${Fig} name="ba-centralize" head=${t('Push the marker', 'حرّك المؤشر')} />`),


        page(html`
          <${H1}>${t('(e) Coordinating activities', 'العنصر e: التنسيق')}</${H1}>
          <${Def}>${X('The process of <b>linking the activities of the various departments</b> of the organization.', 'الـ coordination هو <b>ربط أنشطة أقسام المنظمة المختلفة ببعض</b>.')}</${Def}>
          <${P} small=${true}>${X('We broke the work into jobs and departments. Coordination joins the pieces, so every department stays focused on the <b>organizational goals</b>.', 'إحنا قسمنا الشغل لوظايف وأقسام. التنسيق بيرجّع يربطهم، عشان كل قسم يفضل مركز على <b>أهداف المنظمة</b>.')}</${P}>
          <${P} small=${true}>${X('The primary reason: departments are <b>interdependent</b>, they depend on each other for <b>information and resources</b>. The <b>five most useful devices</b>:', 'السبب الأساسي: الأقسام <b>معتمدة على بعض</b> في <b>المعلومات والموارد</b>. و <b>أهم خمس أدوات</b>:')}</${P}>
          <${OL} items=${A ? ['التسلسل الإداري ' + L('(managerial hierarchy)'), 'القواعد والإجراءات ' + L('(rules and procedures)'), 'أدوار الاتصال ' + L('(liaison roles)'), 'فرق المهام ' + L('(task forces)'), 'أقسام الدمج ' + L('(integrating departments)')] : ['the managerial hierarchy', 'rules and procedures', 'liaison roles', 'task forces', 'integrating departments']} />
          <${Grow} />
          <${Hand} red=${true}>${t('the greater the interdependence, the more coordination', 'كل ما الاعتماد يزيد، التنسيق يزيد')}</${Hand}>`, t('(e) Coordination', 'العنصر e: التنسيق')),

        page(html`<${Fig} name="ba-interdepend" head=${t('Pooled, sequential, reciprocal', 'أشكال الاعتماد التلاتة')} />`),

        page(html`
          <${Box} kind="exam">${mq('e-coord', /Coordinating activities between jobs/)}</${Box}>
          <${Grow} />
          <${Box} kind="brain">${S('Cooking a big family lunch: which jobs are pooled, which are sequential, and which are reciprocal? (Our question.)', 'عزومة كبيرة في البيت: إيه فيها pooled، وإيه sequential، وإيه reciprocal؟ (سؤال من عندنا)')}</${Box}>`),

        page(html`
          <${H1}>${t('(f) Line or staff?', 'العنصر f: مين بينفذ ومين بينصح؟')}</${H1}>
          <${Def}>${X('<b>Line position:</b> a position <b>in the direct chain of commands</b> that is <b>responsible for the achievement of an organization\'s goals</b>.', 'الـ <b>line position</b>: منصب <b>جوه سلسلة الأوامر المباشرة</b> و <b>مسؤول عن تحقيق أهداف المنظمة</b>.')}</${Def}>
          <${Def}>${X('<b>Staff position:</b> provides <b>expertise, advice, and support for line positions</b>.', 'الـ <b>staff position</b>: بيقدّم <b>خبرة ونصيحة ودعم للـ line</b>.')}</${Def}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['الفرق', 'الـ Line', 'الـ Staff'], ['الغرض', 'شغال على الهدف <b>مباشرة</b>', '<b>بينصح ويساعد</b>'], ['السلطة', '<b>رسمية</b>، جاية من التسلسل الإداري', '<b>أقل وضوحًا</b>، وليها 3 أشكال']] : [['', 'Line', 'Staff'], ['Purpose', 'works <b>directly</b> toward the goals', '<b>advises and assists</b>'], ['Authority', '<b>formal</b>, created by the organizational hierarchy', '<b>less concrete</b>, one of three forms']]} />
          <${Grow} />
          <${Hand}>${t('Our example: in a factory the production manager is line, the legal adviser is staff.', 'مثال من عندنا: في مصنع، مدير الإنتاج line والمستشار القانوني staff.')}</${Hand}>`, t('(f) Line and staff', 'العنصر f: الـ line والـ staff')),

        page(html`<${Box} kind="exam">${mq('e-staff', /Staff Position. is the position/)}</${Box}>`),
        page(html`${mq('e-line', /Match the term/)}`),

        page(html`
          <${Interview} title=${t('The Staff Adviser, exposed', 'الـ Staff على المكشوف')} sub=${t("This week's interview: how much power does advice have?", 'حوار الأسبوع: النصيحة ليها سلطة قد إيه؟')} lines=${A ? [
            ['المذيع', 'لما بتنصح، لازم يسمعوا كلامك؟'], ['الـ Staff', 'حسب الشكل. لو <b>authority to advise</b>، المدير يسألني أو لأ، وممكن يتجاهلني حتى بعد ما يسأل.'],
            ['المذيع', 'والأقوى شوية؟'], ['الـ Staff', 'الـ <b>compulsory advice</b>: لازم <b>يسمع</b>، بس هو حر ياخد بيها أو لأ.'],
            ['المذيع', 'والأقوى خالص؟'], ['الـ Staff', 'الـ <b>functional authority</b>: سلطة <b>رسمية</b> على الأنشطة اللي في تخصصي.'],
            ['المذيع', 'زي إيه؟'], ['الـ Staff', 'مدير الموارد البشرية لو فيه شبهة <b>تمييز في التعيين</b>.']
          ] : [
            ['Head First', 'When you advise, must they listen?'], ['Staff', 'It depends. With the <b>authority to advise</b>, the line manager can seek or avoid my advice, and may ignore it even after asking.'],
            ['Head First', 'And one step stronger?'], ['Staff', '<b>Compulsory advice:</b> he <b>must listen</b>, but he can choose to heed it or ignore it.'],
            ['Head First', 'And the strongest?'], ['Staff', '<b>Functional authority:</b> I have <b>formal or legitimate</b> authority over activities related to my specialty.'],
            ['Head First', 'For example?'], ['Staff', 'A human resources manager, when there is a question of <b>discrimination in hiring</b>.']
          ]} />`),

        page(html`
          <${H2}>${t('Too many advisers?', 'ناصحين أكتر من اللازم؟')}</${H2}>
          <${Def}>${X('<b>Administrative intensity:</b> the degree to which <b>managerial positions are concentrated in staff positions</b>.', 'الـ <b>administrative intensity</b>: لأي درجة <b>المناصب الإدارية متركزة في الـ staff</b>.')}</${Def}>
          <${Two} a=${[t('High', 'عالية'), t('many <b>staff</b> positions relative to line positions', 'الـ <b>staff</b> كتير بالنسبة للـ line')]} b=${[t('Low', 'قليلة'), t('relatively more <b>line</b> positions', 'الـ <b>line</b> أكتر نسبيًا')]} />
          <${P} small=${true}>${X("A surplus of staff positions is a <b>drain on the organization's cash</b> and an <b>inefficient use of resources</b>. So organizations prefer to spend most of their human resources dollars on <b>line managers</b>.", 'الـ staff الزيادة <b>بيسحب كاش المنظمة</b> و <b>استخدام مش كفء للموارد</b>. عشان كده المنظمات بتفضّل تصرف أغلب فلوس الموارد البشرية على <b>الـ line managers</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('Functional authority is probably the <b>most effective</b> way to use staff positions: specialized expertise, and still a chain of commands.', 'الـ functional غالبًا <b>أحسن طريقة</b> نستفيد بيها من الـ staff: خبرة متخصصة، وسلسلة الأوامر لسه موجودة.')}</${Box}>`),

        page(html`
          <${H2}>${t('Case 1: Nokia, a company of teams', 'الحالة الأولى: Nokia وفرق العمل')}</${H2}>
          <${P} small=${true}>${X('<b>60,000</b> employees, and R&amp;D units in <b>14</b> countries with <b>one-third</b> of the workforce. Any task of significance is assigned to a <b>team</b>, starting with the top managers themselves.', 'عندها <b>60,000</b> موظف، ووحدات بحث وتطوير في <b>14</b> دولة فيها <b>تلت</b> الموظفين. وأي مهمة مهمة بتروح <b>لفريق</b>، بداية من الإدارة العليا نفسها.')}</${P}>
          <${P} small=${true}><b>${t('Why the teams work:', 'ليه الفرق نجحت:')}</b></${P}>
          <${UL} items=${A ? ['<b>استقلالية</b> عالية وتشجيع على الإبداع.', 'القرار بياخده <b>أكتر ناس فاهمة المشكلة</b> مهما كان منصبهم، لأن الهيكل <b>flat</b> جدًا.', 'الأعضاء بيتحملوا <b>مسؤولية شخصية</b>.', 'فيه <b>تواصل كويس واحترام متبادل</b>.'] : ['High <b>autonomy</b> and encouraged creativity.', 'Decisions are made by the people <b>most knowledgeable</b> about the problem, whatever their position: the hierarchy is very <b>flat</b>.', 'Members take <b>personal responsibility</b>.', 'Good <b>communication and mutual respect</b>.']} />
          <${P} small=${true}>${X('Annual meetings called the <b>"Nokia way"</b> keep teams on track and align team goals with organizational goals.', 'واجتماعات سنوية اسمها <bdi dir="ltr"><b>"Nokia way"</b></bdi> بتخلّي أهداف الفرق ماشية مع أهداف المنظمة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('= work teams + flat structure', 'يعني work teams وهيكل flat')}</${Hand}>`, t('Two cases', 'حالتين من الكتاب')),

        page(html`
          <${H2}>${t('Case 2: PepsiCo turns it over', 'الحالة التانية: PepsiCo قلبتها')}</${H2}>
          <${P} small=${true}>${X('<b>Restructuring</b> means <b>changing the corporate organizational structure</b>.', 'الـ <b>restructuring</b> يعني <b>تغيير الهيكل التنظيمي للشركة</b>.')}</${P}>
          <${Two} a=${[t('Before', 'قبل'), t('highly <b>decentralized, regional</b> divisions', 'أقسام <b>إقليمية</b> و <b>لامركزية</b> جدًا')]} b=${[t('Early 1990s', 'أول التسعينات'), t('<b>national</b> divisions with <b>limited</b> local adaptation', 'أقسام على مستوى <b>البلد كلها</b> مع تعديل محلي <b>محدود</b>')]} />
          <${UL} items=${A ? ['احتفظت بنظام <b>franchising</b> محلي.', '<b>أنظمة المعلومات</b> (في Frito-Lay، وبعدها مركز بيانات المطاعم) ساعدت في <b>التنسيق</b>.', 'قلبت الهرم <b>بالمقلوب</b> عشان تقول إن <b>العملاء والعمال</b> هم الأهم.', 'كانت بتغيّر <b>ثقافة</b> المنظمة كمان، مش الهيكل بس.'] : ['It kept a local <b>franchising</b> system.', '<b>Information systems</b> (at Frito-Lay, then the restaurant data center) helped to <b>coordinate</b> the parts.', 'It turned its pyramid chart <b>upside-down</b>: <b>customers and workers</b> are the more important parts.', 'It was changing its organizational <b>culture</b> too, not only its structure.']} />
          <${Grow} />
          <${Hand}>${t("Kodak's new chart was called the \"pizza chart\", because of its shape.", 'رسمة Kodak الجديدة سموها pizza chart عشان شكلها')}</${Hand}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['الـ delegation هي نفسها الـ decentralization؟', 'لأ. الأولى بين <b>شخص وشخص</b>، والتانية نفس الفكرة <b>بنظام على المنظمة كلها</b>.'],
            ['الـ span والـ chart إيه علاقتهم؟', 'النطاق الواسع بيدّي chart <b>flat</b>، والضيق بيدّي chart <b>tall</b>.'],
            ['حالة PepsiCo مثال على إيه؟', 'على الاختيار بين <b>المركزية واللامركزية</b>، وعلى <b>التنسيق</b> بين الأقسام.'],
            ['لازم أحفظ معادلة Graicunas؟', 'مفيش ورقة عندنا سألت فيها. بس فيه صفحة <b>ناقصة</b> من امتحان <bdi dir="ltr">2022/23</bdi>، فابدأ بالسلايدز وبعدها الكتاب.']
          ] : [
            ['Is delegation the same as decentralization?', 'No. Delegation is between <b>one individual and another</b>. Decentralization is the same idea applied <b>systematically across the whole organization</b>.'],
            ['What do the span and the chart have to do with each other?', 'A wide span gives a <b>flat</b> chart, a narrow span gives a <b>tall</b> one.'],
            ['What is PepsiCo an example of?', 'The choice between <b>decentralization and centralization</b>, and <b>coordination</b> between divisions.'],
            ['Must I learn the Graicunas formula?', 'No paper we have asks it, but one page of the 2022/23 paper is <b>missing</b>. Learn the slides first, then the book.']
          ]} />`),

        page(html`
          <${H2}>${t('Written questions they asked', 'أسئلة مقالي جت قبل كده')}</${H2}>
          <${P} small=${true}>${X('<b>2022/23:</b> clarify the four main steps of the organizing process.', 'امتحان <bdi dir="ltr">2022/23</bdi>: وضّح الخطوات الأربعة للتنظيم.')}</${P}>
          <${Reveal} id="w1"><${Hand}>${t('Assign major tasks, divide into subtasks, allocate resources, evaluate results', 'وزّع المهام، قسّمها، خصّص الموارد، قيّم النتايج')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24:</b> clarify the two basic types of organizational structures.', 'امتحان <bdi dir="ltr">2023/24</bdi>: وضّح نوعين الـ structure.')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('Formal: through lines of authority. Informal: informal relationships.', 'الـ formal بخطوط السلطة، والـ informal علاقات غير رسمية')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24, term:</b> "The diagram representing the organizational structure of a company."', 'امتحان <bdi dir="ltr">2023/24</bdi>، اكتب المصطلح:<span class="ltr">"The diagram representing the organizational structure of a company."</span>')}</${P}>
          <${Reveal} id="w3"><${Hand}>Organizational Chart / Map</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2024/25, term:</b> "The informal organizational relationships among members of the organization."', 'امتحان <bdi dir="ltr">2024/25</bdi>، اكتب المصطلح:<span class="ltr">"The informal organizational relationships among members of the organization."</span>')}</${P}>
          <${Reveal} id="w4"><${Hand}>Informal Structure</${Hand}></${Reveal}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('2024/25: any 4 of the 6', 'امتحان 2024/25: أي 4 من الستة')}</${H2}>
          <${P} small=${true}>${X('"The 6 elements of organizing / components that managers use in constructing an organization (set only 4)." Write yours on paper, then check:', 'السؤال:<span class="ltr">"The 6 elements of organizing / components that managers use in constructing an organization (set only 4)."</span>اكتب إجابتك على ورقة وبعدين راجعها:')}</${P}>
          <${Reveal} id="w5"><div dir="ltr"><${TB} cols="1fr" rows=${[['a) Designing jobs: an individual\'s work-related responsibilities'], ['b) Grouping jobs: function, product, customer, location'], ['c) Establishing reporting relationships: chain of commands, span of management'], ['d) Distributing authority: delegation, decentralization'], ['e) Coordinating activities: linking the activities of the departments'], ['f) Differentiating between positions: line, staff']]} /></div></${Reveal}>
          <${Grow} />
          <${Box} kind="watch">${S('A name alone is half an answer. Add <b>one line of explanation</b> to each element.', 'الاسم لوحده نص إجابة. اكتب <b>سطر شرح</b> مع كل عنصر.')}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ organizing: مهام التخطيط <b>للأعضاء</b>، و <b>استخدام منظم</b> لكل الموارد.', 'الغرضين: <b>بيقلل</b> التكرار والتكاليف والموارد العاطلة، وبيحدد الموارد: أنهي وإمتى وفين وإزاي.', 'الخطوات: وزّع، قسّم، خصّص، قيّم. وكررهم.', 'الـ structure هو <b>النظام</b>، والـ chart هو <b>الرسم</b>.', 'الـ formal من خلال <b>خطوط السلطة</b>.', 'العناصر الستة: تصميم، تجميع، تبعية، سلطة، تنسيق، مناصب.', 'الـ unity of command: <b>مدير واحد بس</b>. والنطاق الواسع بيدّي منظمة flat.', 'الـ delegation: مسؤولية وسلطة ومساءلة.', 'الـ line مسؤول عن الهدف، والـ staff بينصح ويدعم.'
          ] : [
            'Organizing: planning\'s tasks go to <b>members</b>, and all resources get <b>orderly uses</b>.', '2 purposes: it <b>minimizes</b> duplication, cost overruns and idle resources; it indicates which resources, when, where, how.', '4 steps: assign, divide, allocate, evaluate. Repeat.', 'Structure = the <b>system</b>. Chart / map = the <b>diagram</b>.', 'Formal = through <b>lines of authority</b>.', '6 elements: design, group, report, distribute authority, coordinate, differentiate.', 'Unity of command: <b>one and only one boss</b>. Wide spans give flat organizations.', 'Delegation: responsibility, authority, accountability.', 'Line is responsible for the goals; staff gives expertise, advice, and support.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Everything in its place', 'كل حاجة في مكانها')}</${H1}>
            <${P}>${t('Assign yourself one task now: the quiz.', 'وزّع على نفسك مهمة واحدة دلوقتي: الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
