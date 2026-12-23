// Head First chapter for Business Administration Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// The System and Techniques of Controlling: the definition and the rudder, the purpose, the 4 principles, the 4 steps and the seven-box diagram, the 3 time-based types,
// strategies, areas and levels of control, the controller, operations / financial / structural / strategic control, resistance, and the Greyhound case.
// Every fact comes from the lecture's notes; analogies, scenarios and shop numbers marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ba = H.chapters.ba || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-ba7')) {
    const s = document.createElement('style'); s.id = 'hf-css-ba7';
    s.textContent = `
.hfb .hf-ba7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ba7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ba7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ba7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ba7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ba7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ba7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ba7-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ba7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ba7-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ba7-two p{ line-height:1.52; }
.hfb .hf-ba7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b7; }
.hfb .hf-ba7-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b7; }
.hfb .hf-ba7-ol li::before{ content:counter(b7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ba7-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ba7-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ba7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ba7-tabs{ display:flex; gap:4px; }
.hfb .hf-ba7-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ba7-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ba7-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ba7-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ba7-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ba7-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ba7-pick{ display:grid; gap:4px; }
.hfb .hf-ba7-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ba7-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ba7-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ba7-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ba7-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ba7-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ba7-flow{ display:grid; grid-template-columns:1fr 14px 1fr 14px 1fr; align-items:stretch; }
.hfb .hf-ba7-flow > div{ border:1.6px solid var(--hf-k); border-radius:8px; padding:6px; text-align:center; font-size:13.5px; line-height:1.3; color:var(--ink); }
.hfb .hf-ba7-flow > div b{ display:block; font:800 13.5px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-ba7-flow > i{ align-self:center; text-align:center; font-style:normal; color:var(--hf-k); }
.hf-ar .hf-ba7-flow > div{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hf-ar .hf-ba7-flow > div b{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-ba7-bar{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-ba7-bar > div{ display:grid; grid-template-columns:52px 1fr 40px; gap:7px; align-items:center; font:700 13.5px/1 var(--body); color:var(--ink); }
.hfb .hf-ba7-bar > div > span{ height:20px; background:var(--hf-grey); border-radius:4px; overflow:hidden; } .hfb .hf-ba7-bar > div > span > i{ display:block; height:100%; background:var(--hf-k); } .hfb .hf-ba7-bar > div.x > span > i{ background:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // Which principle? our own scenarios, one for each half of the principles
  const PR = ['Principle of action', 'Principle of exception', 'Principle of future-directed controls', 'Efficient (principle 4)', 'Effective (principle 4)'];
  const SCN = [
    { a: 1, en: 'A manager of 20 shops studies closely only the 2 shops whose sales are far from the plan.', ar: 'مدير عنده 20 محل، وبيركّز بس على المحلين اللي مبيعاتهم بعيدة عن الخطة.', w: 'he concentrates his control efforts on the exceptions.', wa: 'ركّز مجهوده على الحالات الاستثنائية.' },
    { a: 2, en: "He asks for booking forecasts, so he sees next month's drop before it happens.", ar: 'بيطلب توقعات الحجز، فبيشوف نزول الشهر الجاي قبل ما يحصل.', w: 'feed forward shows the deviation before it occurs.', wa: 'الـ feed forward بيبيّن الانحراف قبل ما يحصل.' },
    { a: 0, en: 'A report shows a delay every week, but nobody corrects it. "Then this control is not justified," says the manager.', ar: 'فيه تقرير بيقول كل أسبوع إن فيه تأخير، ومحدش بيصلّحه. فالمدير قال: يبقى الرقابة دي ملهاش مبرر.', w: 'control is justified only if deviations are corrected.', wa: 'الرقابة ليها مبرر بس لو الانحرافات اتصلّحت.' },
    { a: 4, en: 'The standards are clear, accurate, suitable, and flexible, and they reflect the plans.', ar: 'المعايير واضحة ودقيقة ومناسبة ومرنة، وبتعكس خطط المنظمة.', w: 'these four words describe effective control techniques.', wa: 'الأربع كلمات دول بيوصفوا الأسلوب الـ effective.' },
    { a: 3, en: 'Two techniques detect the same deviations. The manager keeps the one with the minimum costs.', ar: 'أسلوبين بيكتشفوا نفس الانحرافات، والمدير اختار الأقل تكلفة.', w: 'detecting deviations with minimum costs is efficiency.', wa: 'اكتشاف الانحراف بأقل تكلفة هو الـ efficiency.' }
  ];
  function PrincipleGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('pr:k', 0), [pick, setPick] = H.K.useSlot('pr', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ba7-game hf-in">
      <div className="hf-ba7-tabs" dir="ltr" role="group" aria-label="Scenarios">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scenario ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ba7-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ba7-pick" dir="ltr">${PR.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ba7-fb">${p == null ? (ar ? 'اختار المبدأ اللي الموقف ده بيطبّقه.' : 'Pick the principle this scenario shows.') : ar ? (p === s.a ? 'صح! ' : 'مش ده. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 5</bdi></span>`}</div></div>`;
  }

  // Tap the seven boxes of the diagram in the order you would draw them
  const BOX = ['Set Standards', 'Measure Actual Performance', 'Compare Actual Performance to Standards', 'Take Corrective Action If Necessary'], SHOWN = [2, 0, 3, 1];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 4, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-ba7-game hf-in">
      <div className="hf-ba7-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${BOX[j]}</button>`; })}</div>
      <p className="hf-ba7-fb">${!full ? (ar ? 'اضغط على المربعات بالترتيب الصح. لو غلطت اضغط على المربع تاني.' : 'Tap the boxes in the right order. Tap a box again to take it back.') : good ? (ar ? 'تمام! وبعد الرابعة ارسم التلات اختيارات والخط الراجع لأول مربع.' : 'Exactly. After box 4 draw the three choices, and the line back to box 1.') : (ar ? 'مش مظبوط. افتكر: لازم يكون عندك معيار وقياس قبل ما تقارن.' : 'Not quite. You need a standard and a measurement before you can compare.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.ba[7] = {
    title: 'The System and Techniques of Controlling', kicker: 'Chapter 7', run: 'controlling',
    ar: { title: 'الـ Controlling: النظام والأساليب', kicker: 'الفصل 7', run: 'الـ controlling' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arL = (window.AR && window.AR.ba && window.AR.ba.lectures && window.AR.ba.lectures[7]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ba7-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-ba7-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ba7-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You planned to finish 4 lectures this week. It is Thursday. How do you know if you are on track? And if you are not, what can you do?', 'إنت مخطط تخلّص 4 محاضرات الأسبوع ده. النهارده الخميس. هتعرف منين إنك ماشي صح؟ ولو مش ماشي صح، تقدر تعمل إيه؟')}</${Box}>
          <${P} small=${true}>${X('You will count what you finished, compare it with your plan, and then change something. That is this whole chapter, done for an organization.', 'هتعدّ اللي خلّصته، وتقارنه بخطتك، وبعدها تغيّر حاجة. هو ده الفصل كله، بس على مستوى منظمة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are not from the slides or the book.', 'الأمثلة المكتوب عليها "من عندنا" مش من السلايدز ولا الكتاب.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>Controlling` : html`Chapter seven<br/>Controlling`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('A Plan Is Not Enough. Steer.', 'الخطة لوحدها مش كفاية. امسك الدفة.')}</${H1}></div>
          <${Talk} who="mgr">${X('We have a beautiful plan. Surely it will happen by itself?', 'عندنا خطة جميلة. أكيد هتحصل لوحدها، صح؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Did anyone <b>measure</b> what really happened? Did anyone <b>correct</b> it?', 'طب حد <b>قاس</b> اللي حصل فعلًا؟ وحد <b>صلّحه</b>؟')}</${Talk}>
          <${P}>${X('In this chapter: what controlling is, its <b>4 principles</b>, its <b>4 steps</b>, the <b>3 types</b> by time, and the book\'s <b>techniques</b>: operations, financial, structural and strategic.', 'في الفصل ده: يعني إيه controlling، و <b>4 مبادئ</b>، و <b>4 خطوات</b>، و <b>3 أنواع</b> حسب التوقيت، وأساليب الكتاب: عمليات، ومالية، وهيكلية، واستراتيجية.')}</${P}>`, t('What is controlling?', 'يعني إيه controlling؟')),

        page(html`
          <${H1}>${t('What is controlling?', 'يعني إيه controlling؟')}</${H1}>
          <${Def}>${X('Controlling is an <b>ongoing process</b> that means the <b>measurement and correction of performance</b>, in order to make sure that the <b>objectives and plans of the organization are accomplished</b>.', 'الـ controlling عملية <b>مستمرة</b> معناها <b>قياس الأداء وتصحيحه</b>، عشان نتأكد إن <b>أهداف المنظمة وخططها اتحققت</b>.<span class="ltr">"an ongoing process that means the measurement and correction of performance, in order to make sure that the objectives and plans of the organization are accomplished"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('ongoing + measurement + correction', 'مستمرة + قياس + تصحيح')}</${Hand}>
          <${P} small=${true}>${X('In simple words, the book says: control is <b>making something happen in the way it was planned to happen</b>.', 'ببساطة زي ما الكتاب قال: الرقابة إنك <b>تخلي الحاجة تحصل بالشكل اللي اتخطط ليها</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Measuring alone is <b>not</b> controlling. The performance must also be <b>corrected</b>. And it is ongoing, not a one-time activity.', 'القياس لوحده <b>مش</b> controlling. لازم الأداء كمان <b>يتصلّح</b>. وهي عملية مستمرة، مش مرة واحدة وخلاص.')}</${Box}>`),

        page(html`
          <${H2}>${t('Why bother?', 'وليه نتعب نفسنا؟')}</${H2}>
          <${P} small=${true}>${X('The book introduces control as the <b>regulation of organizational activities</b>, so that some targeted elements of performance remain <b>within acceptable limits</b>.', 'مقدمة الكتاب بتقول إن الرقابة هي <b>تنظيم وضبط أنشطة المنظمة</b>، عشان عناصر معينة من الأداء تفضل <b>جوه حدود مقبولة</b>.')}</${P}>
          <${P} small=${true}>${X('Without it, organizations have <b>no indication of how well they perform</b> in relation to their goals.', 'من غيرها المنظمة <b>مش هتعرف هي ماشية كويس</b> ناحية أهدافها ولا لأ.')}</${P}>
          <${P} small=${true}>${X('Control gives the organization ways to:', 'الرقابة بتساعد المنظمة إنها:')}</${P}>
          <${UL} items=${A ? ['<b>تتأقلم مع تغيّر البيئة</b>', '<b>تمنع الأخطاء إنها تتراكم</b>', '<b>تتعامل مع تعقيد المنظمة</b>', '<b>تقلل التكلفة</b>'] : ['<b>adapt to environmental change</b>', '<b>limit the accumulation of errors</b>', '<b>cope with organizational complexity</b>', '<b>minimize costs</b>']} />
          <${Grow} />
          <${Talk} who="mgr" think=${true}>${X("So even if we reach the goal, without control we would not know that we did!", 'يعني حتى لو وصلنا للهدف، من غير رقابة مش هنعرف إننا وصلنا!')}</${Talk}>`),

        page(html`<${Fig} name="ba-rudder" head=${t("The book's picture: control is a ship's rudder", 'تشبيه الكتاب: الرقابة زي دفة المركب')} />`),

        page(html`
          <${H1}>${t('What is it for?', 'طب هدفها إيه؟')}</${H1}>
          <${Def}>${X('The purpose of controlling is to <b>help managers enhance the success of the overall management system</b>.', 'هدف الـ controlling إنه <b>يساعد المديرين يزوّدوا نجاح نظام الإدارة كله</b>.<span class="ltr">"to help managers enhance the success of the overall management system"</span>')}</${Def}>
          <${UL} items=${A ? ['النظام الرقابي الفعال نتيجته <b>أداء أحسن وإنتاجية أعلى</b>، لأنه بيساعد الناس <b>تصلّح المشاكل</b>.', 'كمان بنقيّم بيها المدير: هل هو فعال في التخطيط والتنظيم والـ staffing والتواصل والتحفيز والقيادة؟ (من الكتاب)', 'وممكن نقيّم بيها <b>أنظمة الرقابة نفسها</b>. (من الكتاب)'] : ['An effective control system results in <b>improved job performance and productivity</b>, because it helps people <b>correct problems</b>.', 'It evaluates whether the manager is effective in <b>planning, organizing, staffing, communicating, motivating, and leading</b> (book).', 'It can also <b>evaluate control systems</b> themselves (book).']} />
          <${Grow} />
          <${Box} kind="watch">${S('"Controlling aims at <b>increasing</b> duplication of efforts or cost overruns" is <b>False</b>. <b>Minimizing</b> them is a purpose of <b>organizing</b> (Lecture 4). No function aims at increasing them.', 'لو الجملة قالت إن الرقابة هدفها <b>تزوّد</b> تكرار المجهود أو التكلفة، يبقى غلط. <b>تقليلهم</b> من أهداف الـ organizing (المحاضرة الرابعة)، ومفيش وظيفة هدفها تزوّدهم.')}</${Box}>`, t('Purpose', 'الهدف')),

        page(html`
          <${H2}>${t('Did you catch the trap?', 'أخدت بالك من الفخ؟')}</${H2}>
          <${Box} kind="exam">
            ${mq('e-inc24', /purpose of controlling is to increase/)}<${Gap} h=${12} />
            ${mq('e-inc23', /aims at increasing duplication/)}</${Box}>`),

        page(html`
          <${H1}>${t('Four principles', 'أربع مبادئ')}</${H1}>
          <${P} small=${true}>${X('Asked as a written question in 2024/25. Learn the <b>key words</b> and you can tell them apart.', 'جت سؤال مقالي في <bdi dir="ltr">2024/25</bdi>. احفظ <b>الكلمات المفتاح</b> وهتفرّق بينهم.')}</${P}>
          <${TB} cols="1.05fr 1fr" head=${true} rows=${[[t('Principle', 'المبدأ'), t('Key words', 'الكلمات المفتاح')], ['1. Principle of action', 'justified, corrected'], ['2. Principle of exception', 'exceptions'], ['3. Principle of future-directed controls', 'feed forward, before they occur'], ['4. Principle of efficiency and effectiveness of controls', '<b>efficient:</b> minimum costs<br><b>effective:</b> clear, accurate, suitable, flexible']].map((r, i) => i && A ? r.map(c => '<bdi dir="ltr">' + c + '</bdi>') : r)} />
          <${Grow} />
          <${Hand}>${t('Our memory trick: A, E, F, E. Act on Exceptions, Face the Future, Economically.', 'حيلة من عندنا: صلّح الاستثناء، وبص لقدام، ووفّر.')}</${Hand}>`, t('The four principles', 'المبادئ الأربعة')),

        page(html`
          <${H2}>${t('1 and 2: act, on the exceptions', 'الأول والتاني: صلّح، وركّز')}</${H2}>
          <${Def}>${X('<b>Principle of action:</b> control is justified <b>only if deviations from plans are corrected</b> through appropriate planning, organizing, staffing, and leading.', 'مبدأ الـ <b>action</b>: الرقابة ليها مبرر <b>بس لو الانحرافات عن الخطة اتصلّحت</b>، عن طريق تخطيط وتنظيم و staffing وقيادة مناسبين.')}</${Def}>
          <${Def}>${X('<b>Principle of exception:</b> the more the managers <b>concentrate control efforts on exceptions</b>, the more successful will be the results of their control.', 'مبدأ الـ <b>exception</b>: كل ما المديرين <b>ركّزوا مجهودهم على الاستثناءات</b>، كل ما نتيجة رقابتهم بقت أنجح.')}</${Def}>
          <${Grow} />
          <${Talk} who="mgr">${X('I read all 20 reports, line by line, every single day.', 'أنا بقرا العشرين تقرير، سطر سطر، كل يوم.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('18 of them are on plan. Look at the <b>2</b> that are not. Then <b>fix</b> them.', 'منهم 18 ماشيين على الخطة. بص على <b>الاتنين</b> التانيين، و <b>صلّحهم</b>.')}</${Talk}>
          <${Hand}>${t('(the 20 shops: our own example)', '(مثال العشرين محل من عندنا)')}</${Hand}>`),

        page(html`<${Fig} name="ba-exception" head=${t('Where should he look?', 'المفروض يبص على مين؟')} />`),

        page(html`
          <${H2}>${t('3: look ahead', 'التالت: بص لقدام')}</${H2}>
          <${Def}>${X('<b>Principle of future-directed controls:</b> the more a control system is based on <b>feed forward</b> rather than simple feedback of information, the more managers have the opportunity to perceive undesirable deviations from plans <b>before they occur</b> and to take action in time to prevent them.', 'مبدأ الـ <b>future-directed controls</b>: كل ما نظام الرقابة اعتمد على الـ <b>feed forward</b> بدل الـ feedback بس، كل ما المديرين قدروا يشوفوا الانحراف <b>قبل ما يحصل</b> ويلحقوا يمنعوه.')}</${Def}>
          <${Two} a=${['Feed forward', t('Booking forecasts say next month will be weak. Act <b>now</b>.', 'توقعات الحجز بتقول الشهر الجاي ضعيف. اتصرّف <b>دلوقتي</b>.')]} b=${[t('Simple feedback', 'الـ feedback بس'), t('The report says last month was weak. It <b>already happened</b>.', 'التقرير بيقول الشهر اللي فات كان ضعيف. <b>حصل خلاص</b>.')]} />
          <${Hand}>${t('(our own example)', '(مثال من عندنا)')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('Driving a car: which one is the windscreen, and which one is the mirror?', 'وإنت سايق عربية: أنهي فيهم الإزاز اللي قدام، وأنهي المراية؟')}</${Box}>`),

        page(html`
          <${H2}>${t('4: efficient and effective', 'الرابع: efficient و effective')}</${H2}>
          <${Two} a=${['Efficient', t('The techniques detect deviations from plans with <b>minimum costs</b>.', 'الأسلوب بيكتشف الانحراف عن الخطة <b>بأقل تكلفة</b>.')]} b=${['Effective', t('They are well-designed to <b>reflect the organizational plans</b> through <b>clear, accurate, suitable, and flexible standards</b>.', 'الأسلوب متصمم كويس و <b>بيعكس خطط المنظمة</b> بمعايير <b>واضحة ودقيقة ومناسبة ومرنة</b>.')]} />
          <${Box} kind="watch">${S('Don\'t swap them: "<b>effective</b> = minimum costs" is False. Minimum costs is <b>efficient</b>.', 'متبدّلش بينهم. أقل تكلفة يعني <b>efficient</b>، مش effective.')}</${Box}>
          <${P} small=${true}>${X('<b>Cost-benefit analysis</b> (book): control activities should be pursued if the <b>expected benefits</b> of performing them are <b>greater than the costs</b> of performing them.', 'الـ <b>cost-benefit analysis</b> (من الكتاب): نعمل النشاط الرقابي لو <b>الفايدة المتوقعة</b> منه <b>أكبر من تكلفته</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="mgr">${X('Two guards for one empty cupboard? That control costs more than it saves.', 'حارسين على دولاب فاضي؟ الرقابة دي بتكلّف أكتر ما بتوفّر.')}</${Talk}>
          <${Hand}>${t('(our own example)', '(مثال من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Name that principle (5 scenes, ours)', 'سمّي المبدأ (5 مواقف من عندنا)')}</${H2}>
          <${PrincipleGame} />`),

        page(html`
          <${H1}>${t('The process: four steps', 'العملية: أربع خطوات')}</${H1}>
          <${TB} cols="1fr" rows=${[[t('1. Setting standards', 'الخطوة 1: نحط المعايير (Setting standards)')]]} />
          <${P} small=${true}>${X('Controlling begins with setting <b>meaningful standards</b> that are accepted by the people <b>doing the measuring</b> and those <b>being measured</b>.', 'بنبدأ بمعايير <b>ليها معنى</b>، وموافق عليها <b>اللي بيقيس</b> و <b>اللي بيتقاس</b>.')}</${P}>
          <${TB} cols="1fr" rows=${[[t('2. Measuring performance', 'الخطوة 2: نقيس الأداء (Measuring performance)')]]} />
          <${P} small=${true}>${X('To measure actual performance, agreement must be reached on <b>three things</b>:', 'عشان نقيس الأداء الفعلي لازم نتفق على <b>تلات حاجات</b>:')}</${P}>
          <${UL} items=${A ? ['جوانب الأداء اللي <b>هنقيسها</b>', '<b>درجة الدقة</b> المطلوبة', '<b>مين</b> اللي هينفّذ القياس'] : ['the <b>aspects of performance</b> to be measured', 'the <b>degree of accuracy</b> needed', '<b>who</b> will implement this measurement']} />
          <${Grow} />
          <${Talk} who="cust">${X('You graded my work with a rule I never heard of!', 'إنت قيّمت شغلي بقاعدة أنا عمري ما سمعت عنها!')}</${Talk}>`, t('The four steps', 'الخطوات الأربعة')),

        page(html`
          <${TB} cols="1fr" rows=${[[t('3. Comparing measured performance to standards', 'الخطوة 3: نقارن بالمعايير (Comparing)')]]} />
          <${P} small=${true}>${X('Such standards can be <b>profitability, productivity, market position, leadership, employees\' attitudes</b>, etc.', 'المعايير دي زي <b>الربحية، والإنتاجية، والمركز في السوق، والقيادة، واتجاهات الموظفين</b>، وغيرها.')}</${P}>
          <${TB} cols="1fr" rows=${[[t('4. Taking corrective actions whenever necessary', 'الخطوة 4: نصلّح لو فيه داعي (Corrective actions)')]]} />
          <${P} small=${true}>${X('It aims at bringing performance <b>up to the level of the standards</b>. Example: <b>modifying past plans</b>. The manager has <b>three courses of action</b>:', 'هدفها نرفع الأداء <b>لمستوى المعايير</b>. ومثالها إننا <b>نعدّل الخطط القديمة</b>. وقدام المدير <b>تلات اختيارات</b>:')}</${P}>
          <${OL} items=${A ? ['ميعملش حاجة <bdi dir="ltr">(do nothing)</bdi>', 'يحل المشكلة <bdi dir="ltr">(solve the problem)</bdi>', 'يراجع المعايير <bdi dir="ltr">(revise the standards)</bdi>'] : ['to <b>do nothing</b>', 'to <b>solve the problem</b>', 'to <b>revise the standards</b>']} />
          <${Grow} />
          <${Box} kind="relax">${S('Corrective action on <b>significant deviations only</b> is called the <b>exception principle</b> (book). You know it already: it is principle 2.', 'لما نصلّح <b>الانحرافات المهمة بس</b>، ده اسمه الـ <b>exception principle</b> (من الكتاب). وإنت عارفه: هو المبدأ التاني.')}</${Box}>`),

        page(html`<${Fig} name="ba-calls" head=${t('All four steps, with numbers you can move', 'الخطوات الأربعة بأرقام تقدر تغيّرها')} />`),
        page(html`<${Fig} name="ba-process" head=${t('The diagram the exam asks for', 'الرسمة اللي بتيجي في الامتحان')} />`, t('The diagram', 'الرسمة')),

        page(html`
          <${Box} kind="pencil" title=${t('Put the boxes in order', 'رتّب المربعات')}>${S('Without looking back: what comes first?', 'انسى الصفحة اللي فاتت. مين الأول؟')}</${Box}>
          <${OrderGame} />
          <${Grow} />
          <${Box} kind="watch">${S('The full drawing has <b>seven</b> boxes: 4 steps + 3 choices, and the line from <b>Revise the Standards</b> back to <b>Set Standards</b>. The loop fits <b>ongoing</b>.', 'الرسمة الكاملة <b>سبع</b> مربعات: 4 خطوات و 3 اختيارات، ومعاهم الخط الراجع من Revise the Standards لأول مربع. والدايرة دي بتفكرك بكلمة <b>مستمرة</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Three types, by time', 'تلات أنواع حسب التوقيت')}</${H1}>
          <${P} small=${true}>${X('According to the phase (the time at which control happens) there are <b>three essential types</b>. Asked as an essay in 2022/23.', 'حسب <b>توقيت</b> الرقابة فيه <b>تلات أنواع أساسية</b>. جت مقالي في <bdi dir="ltr">2022/23</bdi>.')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Preventive', '<b>قبل</b> الشغل. بيركز على منع المشاكل المتوقعة، وبيحط معايير تمنعها.'], ['Concurrent', '<b>أثناء</b> الشغل. بيقيس النشاط وهو بيتنفذ.'], ['Feedback', '<b>بعد</b> الشغل. بيقيس النشاط النهائي، والمديرين بيحاولوا ياخدوا إجراء تصحيحي.']] : [['Preventive', '<b>Before</b> work is performed. Focuses on eliminating predicted problems; establishes standards to prevent them.'], ['Concurrent', '<b>As</b> work is being performed. Measures activity when performed.'], ['Feedback', '<b>After</b> work has been performed. Measures final activity; managers attempt to take corrective action.']]} />
          <${Grow} />
          <${Box} kind="watch">${S('True/False questions <b>swap the timing</b>. Concurrent means <b>at the same time</b>, so "after work" is never concurrent.', 'أسئلة الصح والغلط <b>بتبدّل التوقيت</b>. كلمة concurrent معناها <b>في نفس الوقت</b>، فلو قال بعد الشغل يبقى مش هي.')}</${Box}>`, t('Types by time', 'الأنواع حسب التوقيت')),

        page(html`<${Fig} name="ba-time-types" head=${t('One trip, three controls', 'رحلة واحدة وتلات أنواع رقابة')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Before, during or after?', 'قبل ولا أثناء ولا بعد؟')}>${S('P = preventive, C = concurrent, F = feedback. The situations are ours.', 'الحروف: P يعني preventive، و C يعني concurrent، و F يعني feedback. والمواقف من عندنا.')}</${Box}>
          <${Sort} id="time" bins=${[['P', 'Preventive'], ['C', 'Concurrent'], ['F', 'Feedback']]} items=${A ? [
            ['نعمل صيانة للمكن الجمعة عشان ميعطلش الأسبوع الجاي', 0], ['المشرف بيصلّح الغلط والعمال بيركّبوا', 1], ['نقرا شكاوى الركاب بعد الرحلة', 2], ['نتابع السرعة والأتوبيس ماشي', 1], ['نراجع مبيعات السنة اللي خلصت', 2], ['نكشف على الفرامل قبل ما نتحرك', 0]
          ] : [
            ['Service the machines on Friday so they do not fail next week', 0], ['Correct mistakes while the workers are assembling', 1], ["Read the passengers' complaints after the trip", 2], ['Watch the speed while the bus is moving', 1], ['Review the sales of the year that ended', 2], ['Check the brakes before leaving', 0]
          ]} />`),

        page(html`
          <${H2}>${t('The doctors swap the timing', 'الدكاترة بيبدّلوا التوقيت')}</${H2}>
          <${Box} kind="exam">
            ${mq('e-prev', /Preventive Control.*before work/)}<${Gap} h=${12} />
            ${mq('e-conc', /Concurrent Control.*after work/)}</${Box}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who should control the employee? (roles are ours, the two assumptions are the book's)", 'كلام الليلة: مين يراقب الموظف؟ (الحوار من عندنا، والفكرتين من الكتاب)')} />
          <${Chat} names=${A ? ['استراتيجية خارجية', 'استراتيجية داخلية'] : ['External', 'Internal']} lines=${A ? [
            [0, 'الناس بتتحفز أساسًا <b>بالمكافآت الخارجية</b>.'], [1, 'أنا شايف إن المدير يقدر <b>يبني جواهم التزام</b> بأهداف المنظمة.'],
            [0, 'عشان كده لازم <b>مديرهم يراقبهم</b>.'], [1, 'لو الهدف بقى هدفهم، هيتحفزوا من نفسهم.']
          ] : [
            [0, 'Employees are motivated primarily by <b>external rewards</b>.'], [1, 'I think managers can motivate them by <b>building commitment to organizational goals</b>.'],
            [0, 'So they need to be <b>controlled by their managers</b>.'], [1, 'If the goal becomes their own goal, the motivation comes from inside.']
          ]} />
          <${Grow} />
          <${Def}>${X('Controls can be classified by their <b>underlying strategy</b>: <b>external</b> or <b>internal</b> (book).', 'ممكن نقسّم الرقابة حسب <b>الاستراتيجية</b> اللي وراها: <b>external</b> أو <b>internal</b> (من الكتاب).')}</${Def}>`, t('Strategies and areas', 'الاستراتيجيات والمجالات')),

        page(html`
          <${H2}>${t('Four areas = four resources', 'أربع مجالات = أربع موارد')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Physical', 'إدارة المخزون، ورقابة الجودة، ورقابة المعدات'], ['Human', 'الاختيار والتعيين، والتدريب والتطوير، وتقييم الأداء، والأجور'], ['Information', 'توقعات المبيعات والتسويق، وتحليل البيئة، والعلاقات العامة، وجدولة الإنتاج، والتوقعات الاقتصادية'], ['Financial', 'إدارة الديون، وكاش كفاية من غير زيادة، والتحصيل ودفع الفواتير في الميعاد']] : [['Physical', 'Inventory management, quality control, equipment control'], ['Human', 'Selection and placement, training and development, performance appraisal, compensation'], ['Information', 'Sales and marketing forecasting, environmental analysis, public relations, production scheduling, economic forecasting'], ['Financial', 'Managing debt, enough cash on hand but not excess cash, collecting receivables and paying bills on a timely basis']]} />
          <${UL} items=${A ? ['المخزون: <b>لا أقل ولا أكتر</b> من اللازم', 'الجودة: نحافظ على مستوى جودة مناسب', 'المعدات: نوفّر الأماكن والماكينات المطلوبة', 'الفلوس: الديون متزيدش، ومفيش كاش زيادة راكن في الحساب الجاري'] : ['Inventory: <b>neither too few nor too many</b> units', 'Quality: appropriate levels of output quality', 'Equipment: the necessary facilities and machinery', 'Money: debt not excessive, and no excess cash sitting in a checking account']} />`),

        page(html`
          <${H2}>${t('Four levels of control', 'أربع مستويات للرقابة')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Operations', 'العمليات اللي بتحوّل الموارد لمنتجات أو خدمات.<br>مثال: رقابة الجودة'], ['Financial', 'موارد المنظمة المالية.<br>مثال: نتابع إن العملاء بيدفعوا في الميعاد'], ['Structural', 'هل أجزاء الهيكل بتأدي الغرض منها.<br>مثال: نتابع الـ administrative ratio عشان مصاريف الموظفين متزيدش'], ['Strategic', 'الاستراتيجيات (corporate و business و functional) بتساعد المنظمة توصل لأهدافها لأي درجة']] : [['Operations', 'The processes used to transform resources into products or services.<br><i>e.g.</i> quality control'], ['Financial', "The organization's financial resources.<br><i>e.g.</i> monitoring receivables so that customers pay on time"], ['Structural', 'How the elements of the structure are serving their intended purposes.<br><i>e.g.</i> monitoring the administrative ratio, so staff expenses do not become excessive'], ['Strategic', 'How effectively the corporate, business, and functional strategies help the organization meet its goals and objectives']]} />
          <${Grow} />
          <${Hand} arrow="up">${t('the four techniques of the book use these same four headings', 'أساليب الرقابة في الكتاب ماشية على نفس الأربع عناوين دول')}</${Hand}>`, t('Levels and the controller', 'المستويات والـ controller')),

        page(html`<${Fig} name="ba-areas-levels" head=${t('Do not mix the two lists', 'متخلطش بين القايمتين')} />`),

        page(html`
          <${Interview} title=${t('The Controller, exposed', 'الـ Controller على المكشوف')} sub=${t('This week\'s interview: a job in most larger organizations.', 'حوار الأسبوع: وظيفة موجودة في أغلب المنظمات الكبيرة.')} lines=${A ? [
            ['المذيع', 'يعني إنت المسؤول الأول عن الرقابة؟'], ['الـ Controller', 'لأ! المسؤولية النهائية على <b>كل المديرين</b> في المنظمة.'],
            ['المذيع', 'هم بيعملوا إيه؟'], ['الـ Controller', 'بيختاروا أنواع الرقابة، وبينفّذوا أنظمتها، وبياخدوا قرارات من معلوماتها.'],
            ['المذيع', 'وإنت؟'], ['الـ Controller', 'تلات حاجات: بساعد الـ <b>line managers</b> في الرقابة، وبنسّق <b>نظام الرقابة كله</b>، وبجمع <b>المعلومات المهمة</b> وأستوعبها.'],
            ['المذيع', 'وإمتى بتبقى مهم جدًا؟'], ['الـ Controller', 'لما أنظمة الرقابة تبقى <b>معقدة</b>.']
          ] : [
            ['Head First', 'So you carry the ultimate responsibility for control?'], ['Controller', 'No! It rests with <b>all managers</b> throughout the organization.'],
            ['Head First', 'What do they do?'], ['Controller', 'They decide which types of control to use, implement the control systems, and take actions based on the information.'],
            ['Head First', 'And you?'], ['Controller', 'I (1) <b>help line managers</b> with their control activities, (2) <b>coordinate</b> the overall control system, and (3) <b>gather and assimilate</b> relevant information.'],
            ['Head First', 'When are you especially important?'], ['Controller', 'Where control systems are <b>complex</b>.']
          ]} />`),

        page(html`
          <${H1}>${t('(a) Operations control', 'الأسلوب الأول: Operations')}</${H1}>
          <${P} small=${true}>${X('It is concerned with the <b>processes the organization uses to transform resources into products or services</b>. Three forms, at three points:', 'بيهتم <b>بالعمليات اللي بتحوّل الموارد لمنتجات أو خدمات</b>. وليه تلات أشكال في تلات نقط:')}</${P}>
          <${OL} items=${A ? ['الـ <b>Preliminary</b>: بيراقب جودة أو كمية الموارد (المالية والمادية والبشرية والمعلومات) <b>قبل ما تدخل السيستم</b>.', 'الـ <b>Screening</b>: معايير الجودة أو الكمية <b>أثناء التحويل</b> نفسه، وبيعتمد جدًا على <b>feedback</b>.', 'الـ <b>Post-Action</b>: بيراقب <b>المخرجات أو النتايج</b> بعد ما التحويل يخلص.'] : ['<b>Preliminary control:</b> monitors the quality or quantity of financial, material, human, and information resources <b>before they actually become part of the system</b>.', '<b>Screening control:</b> meets standards for quality or quantity <b>during the actual transformation process</b>; relies heavily on <b>feedback processes</b>.', '<b>Post-action control:</b> monitors the <b>outputs or results</b> after the transformation process is completed.']} />
          <${Grow} />
          <${Box} kind="watch">${S('Screening uses the word "feedback", but it still happens <b>during</b> the process. Don\'t match it with feedback control.', 'الـ screening فيه كلمة feedback، بس بيحصل <b>أثناء</b> العملية. متوصّلوش بالـ feedback control.')}</${Box}>`, t('(a) Operations control', 'أسلوب Operations')),

        page(html`<${Fig} name="ba-operations" head=${t('Follow the bread', 'امشي ورا الرغيف')} />`),

        page(html`
          <${H1}>${t('(b) Financial control', 'الأسلوب التاني: Financial')}</${H1}>
          <${P} small=${true}>${X('The control of financial resources in three moments:', 'الرقابة على الفلوس في تلات حالات:')}</${P}>
          <div className="hf-ba7-flow hf-in"><div><b>${t('Flow in', 'داخلة')}</b>${t('revenues, shareholder investments', 'إيرادات واستثمارات المساهمين')}</div><i>${t('→', '←')}</i><div><b>${t('Held', 'موجودة')}</b>${t('working capital, retained earnings', 'رأس المال العامل والأرباح المحتجزة')}</div><i>${t('→', '←')}</i><div><b>${t('Flow out', 'خارجة')}</b>${t('pay, expenses', 'مرتبات ومصاريف')}</div></div>
          <${P} small=${true}>${X("Revenues must be sufficient to <b>cover costs</b> and still <b>return a profit</b> to the firm's owners.", 'لازم الإيرادات <b>تغطي التكاليف</b> ويفضل <b>ربح</b> للمُلّاك.')}</${P}>
          <${Def}>${X('A <b>budget</b> is a <b>plan expressed in numerical terms</b>. ‡', 'الـ <b>budget</b> هي <b>خطة مكتوبة بالأرقام</b>. ‡')}</${Def}>
          <${Hand}>${t('‡ the book prints "Budgetary is a plan"; it means a budget', '‡ الكتاب كاتبها Budgetary والمقصود budget')}</${Hand}>
          <${P} small=${true}>${X('Budgets are made for work groups, departments, divisions, and the whole organization.', 'بتتعمل لمجموعات العمل، والأقسام، والقطاعات، والمنظمة كلها.')}</${P}>`, t('(b) Financial control', 'أسلوب Financial')),

        page(html`
          <${H2}>${t('What are budgets good for?', 'الميزانية بتفيد في إيه؟')}</${H2}>
          <${OL} items=${A ? ['تساعد المديرين <b>ينسّقوا الموارد والمشاريع</b> (بوحدة مشتركة، غالبًا الدولار).', 'تساعد في <b>تحديد المعايير</b> بتاعة الرقابة.', 'تدّي <b>إرشادات</b> عن موارد المنظمة وتوقعاتها.', 'تخلي المنظمة <b>تقيّم أداء</b> المديرين والوحدات.'] : ['Help managers <b>coordinate resources and projects</b> (a common denominator, usually dollars).', 'Help <b>define the established standards</b> for control.', "Provide <b>guidelines about the organization's resources and expectations</b>.", 'Enable the organization to <b>evaluate the performance</b> of managers and organizational units.']} />
          <${UL} items=${A ? ['مدتها المعتادة <b>سنة</b>، وعادي تتقسم بربع سنة أو شهر.', 'غالبًا بالفلوس، بس ممكن بعدد وحدات أو وقت أو أي حاجة تتقاس.', 'لأنها أرقام فهي <b>مقياس للأداء</b>، وبتسهّل المقارنة بين الأقسام والمستويات والفترات.'] : ['Usual period: <b>one year</b>, with breakdowns by quarter or month also common.', 'Generally financial, but may be in units of output, time, or other quantifiable factors.', 'Being quantitative, they are <b>yardsticks for measuring performance</b> and make comparisons easy: across departments, between levels, from one period to another.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('match each budget with the specific function being controlled', 'كل ميزانية لازم تناسب الوظيفة اللي بنراقبها بالظبط')}</${Hand}>`),

        page(html`<${Fig} name="ba-budgets" head=${t('Three categories, three budgets in each', 'تلات أنواع كبيرة، وكل نوع تحته تلاتة')} />`),

        page(html`
          <${H2}>${t('Pencil: cash, sales or hours?', 'كاش ولا مبيعات ولا ساعات؟')}</${H2}>
          ${S('F = financial, O = operating, N = non-monetary.', 'الحروف: F يعني financial، و O يعني operating، و N يعني non-monetary.')}
          <${Sort} id="bud" bins=${[['F', 'Financial'], ['O', 'Operating'], ['N', 'Non-monetary']]} items=${A ? [
            ['ساعات العمل المباشر المتاحة', 2], ['تكلفة مصنع جديد أو أرض', 0], ['الدخل من النشاط العادي', 1], ['الكاش الداخل والخارج كل شهر', 0], ['عدد الوحدات اللي هتتنتج', 2], ['المصاريف المتوقعة للفترة الجاية', 1], ['المساحة المتاحة بالمتر', 2], ['الفرق بين المبيعات والمصاريف', 1]
          ] : [
            ['Hours of direct labor available', 2], ['Costs of a new plant or land', 0], ['Income expected from normal operations', 1], ['Cash income and expenditures each month', 0], ['Number of units to be produced', 2], ['Anticipated expenses for the coming period', 1], ['Space available, in meters', 2], ['Differences between sales and expenses', 1]
          ]} />`),

        page(html`
          <${H2}>${t('Five more financial tools', 'خمس أدوات مالية تانية')}</${H2}>
          <${P} small=${true}>${X('Budgets are the most common means. Match the others: tool, then meaning.', 'الميزانيات أشهر وسيلة. وصّل الباقي: اضغط على الأداة وبعدها معناها.')}</${P}>
          <${Match} id="tools" left=${['Financial Statement', 'Balance Sheet', 'Income Statement', 'Ratio Analysis', 'Audit']} right=${A ? ['ملخص للأداء المالي <b>على مدار فترة</b>', 'تقييم <b>مستقل</b> للأنظمة المحاسبية والمالية والتشغيلية', 'صورة عن جانب من وضع المنظمة المالي', 'حساب نسبة مالية أو أكتر لتقييم الصحة المالية', 'قايمة بالأصول والالتزامات <b>في لحظة معينة</b>'] : ['a summary of financial performance <b>over a period of time</b>', 'an <b>independent appraisal</b> of accounting, financial, and operational systems', "a profile of some aspect of an organization's financial circumstances", 'calculating financial ratios to assess some aspect of financial health', 'a list of assets and liabilities <b>at a specific point in time</b>']} answer=${[2, 4, 0, 3, 1]} />`),

        page(html`
          <${H1}>${t('(c) Structural control', 'الأسلوب التالت: Structural')}</${H1}>
          <${P} small=${true}>${X("How are the elements of the organization's structure <b>serving their intended purposes</b>? Two major forms, at opposite ends of a <b>continuum</b>:", 'هل أجزاء هيكل المنظمة <b>بتأدي الغرض منها</b>؟ وليه شكلين كبار على طرفين عكس بعض:')}</${P}>
          <${Two} a=${['Bureaucratic', t('<b>Formal and mechanistic</b> arrangements. It follows the bureaucratic model. Goal: employee <b>compliance</b>.', 'ترتيبات <b>رسمية وآلية</b> (mechanistic). هدفه إن الموظف <b>يلتزم بالأوامر</b> (compliance).')]} b=${['Clan', t('<b>Informal and organic</b> arrangements. Goal: employee <b>commitment</b> to the organization.', 'ترتيبات <b>غير رسمية ومرنة</b> (organic). هدفه إن الموظف <b>ينتمي ويلتزم من جواه</b> (commitment).')]} />
          <${P} small=${true}>${X('Clan control relies on <b>group norms</b> and a strong <b>corporate culture</b>, and gives employees the responsibility for <b>controlling themselves</b>.', 'الـ clan معتمد على <b>أعراف المجموعة</b> و <b>ثقافة قوية</b>، وبيخلي الموظفين مسؤولين إنهم <b>يراقبوا نفسهم</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('Few organizations fall precisely at one extreme. Most tend toward one end but may have characteristics of either.', 'قليل لما تلاقي منظمة على طرف بالظبط. الأغلب بيميل لطرف ومعاه صفات من التاني.')}</${Box}>`, t('(c) Structural control', 'أسلوب Structural')),

        page(html`<${Fig} name="ba-continuum" head=${t('The six dimensions, one by one', 'الأبعاد الستة، واحد واحد')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Bureaucratic or clan?', 'الـ bureaucratic ولا الـ clan؟')}>${S('B = bureaucratic, C = clan.', 'الحروف: B يعني bureaucratic، و C يعني clan.')}</${Box}>
          <${Sort} id="clan" bins=${[['B', 'Bureaucratic'], ['C', 'Clan']]} items=${A ? [
            ['قواعد صارمة وتسلسل جامد', 0], ['أعراف المجموعة ورقابة ذاتية', 1], ['المكافأة على أداء المجموعة', 1], ['هيكل طويل والتأثير من فوق لتحت', 0], ['مشاركة محدودة ورسمية', 0], ['أداء أعلى من الحد الأدنى', 1], ['المكافأة على أداء الفرد', 0], ['هيكل مسطح وتأثير مشترك', 1]
          ] : [
            ['Strict rules, rigid hierarchy', 0], ['Group norms and self-control', 1], ['Rewards for group performance', 1], ['Tall structure, top-down influence', 0], ['Limited and formal participation', 0], ['Performance above and beyond the minimum', 1], ['Rewards for individual performance', 0], ['Flat structure, shared influence', 1]
          ]} />`),

        page(html`
          <${H1}>${t('(d) Strategic control', 'الأسلوب الرابع: Strategic')}</${H1}>
          <${P} small=${true}>${X('The organization must assess <b>how effective its strategy is in helping it to meet its goals</b>. So it must <b>integrate its strategy and control systems</b>, especially if it is global.', 'المنظمة لازم تقيّم <b>استراتيجيتها بتساعدها توصل لأهدافها لأي درجة</b>. فلازم <b>تربط الاستراتيجية بأنظمة الرقابة</b>، وخصوصًا لو منظمة عالمية.')}</${P}>
          <${P} small=${true}>${X('<b>Five aspects</b>. If one is inhibiting the goals, change it:', '<b>خمس جوانب</b>. لو واحد فيهم بيعطّل الأهداف، نغيّره:')}</${P}>
          <${TB} cols="1fr 1.1fr" head=${true} rows=${A ? [['الجانب', 'التغيير'], ['1. الهيكل', 'نعدّل الهيكل'], ['2. القيادة', 'نغيّر قادة أساسيين'], ['3. التكنولوجيا', 'نجيب تكنولوجيا جديدة'], ['4. الموارد البشرية', 'نعدّل الموارد البشرية'], ['5. أنظمة المعلومات والرقابة التشغيلية', 'نغيّر الأنظمة دي']] : [['Aspect', 'The firm might'], ['1. Structure', 'alter its structure'], ['2. Leadership', 'replace essential leaders'], ['3. Technology', 'adopt new technology'], ['4. Human resources', 'modify its human resources'], ['5. Information and operational control systems', 'change those systems']]} />
          <${Grow} />
          <${Hand}>${t('focus: does the implemented strategy achieve the strategic goals?', 'السؤال: الاستراتيجية اللي اتنفذت حققت الأهداف؟')}</${Hand}>`, t('(d) Strategic control', 'أسلوب Strategic')),

        page(html`
          <${H2}>${t('Going global: who holds the wheel?', 'الشركة العالمية: مين ماسك الدركسيون؟')}</${H2}>
          <${P} small=${true}>${X('Global organizations need an especially strong strategic view of control because of their <b>large size</b> and the <b>increased complexity of international business</b>.', 'المنظمات العالمية محتاجة نظرة استراتيجية أقوى للرقابة بسبب <b>حجمها الكبير</b> و <b>تعقيد الشغل الدولي</b>.')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'مركزية', 'لا مركزية'], ['التقارير', 'كل وحدة في العالم بتبعت نتايجها كتير للمقر الرئيسي', 'أقل وتفاصيلها أقل: ملخص كل ربع سنة، وكامل مرة في السنة بس'], ['الزيارات', 'المديرين بيزوروا الفروع كتير ويشوفوا بنفسهم', 'أقل، واهتمامها بمتابعة الأداء وتقييمه أقل']] : [['', 'Centralized', 'Decentralized'], ['Reporting', 'Each unit frequently reports its performance results to headquarters', 'Less frequently and in less detail, e.g. summary statements quarterly, full statements only once a year'], ['Visits', 'Managers often visit foreign branches to observe first-hand', 'Less frequent, less concerned with monitoring and assessing performance']]} />
          <${Grow} />
          <${Talk} who="mgr">${X('Quarterly summary, one full statement a year. My branch is <b>decentralized</b>.', 'ملخص كل ربع سنة، وتقرير كامل مرة في السنة. الفرع بتاعي <b>لا مركزي</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Why do people resist?', 'ليه الناس بتقاوم الرقابة؟')}</${H1}>
          <${P} small=${true}>${X('Managers sometimes wrongly assume that the value of control is self-evident to employees. They resist especially if:', 'المدير ساعات بيفتكر غلط إن فايدة الرقابة باينة لكل الناس. الموظفين بيقاوموها خصوصًا لو:')}</${P}>
          <${OL} items=${A ? ['حسّوا إن الرقابة عليهم <b>زيادة</b>.', 'شايفين إنها <b>بتكافئ عدم الكفاءة</b>.', 'مش مرتاحين لفكرة <b>المحاسبة</b>.'] : ['they feel <b>over controlled</b>', 'they think control is inappropriately focused on <b>rewarding inefficiency</b>', 'they are <b>uncomfortable with accountability</b>']} />
          <${H2}>${t('How to overcome it', 'نتغلب عليها إزاي؟')}</${H2}>
          <${UL} items=${A ? ['الأحسن: رقابة <b>فعالة من الأول</b>، يعني مربوطة بالتخطيط، ومرنة، ودقيقة، وفي وقتها، وموضوعية.', 'نشجّع <b>المشاركة</b>.', 'نعمل <b>إجراءات للتحقق</b>.'] : ['Best way: <b>create effective control to begin with</b>: integrated with planning, and <b>flexible, accurate, timely, and objective</b>', '<b>encouraging participation</b>', '<b>developing verification procedures</b>']} />
          <${Grow} />
          <${Talk} who="cust" think=${true}>${X('Ask me before you measure me.', 'اسألني قبل ما تقيسني.')}</${Talk}>`, t('Managing control', 'إدارة الرقابة')),

        page(html`
          <${H2}>${t('A good control measure...', 'المقياس الرقابي الفعال...')}</${H2}>
          <${OL} items=${A ? ['العمال <b>موافقين عليه</b>.', '<b>مناسب</b>.', 'بيدّي معلومات <b>تشخّص</b> المشكلة.', 'بيسمح بالـ feedback والرقابة <b>الذاتية</b>.', 'معلوماته <b>في وقتها</b>.', 'بيدّي الموظف <b>شوية تحكم</b> في السلوك اللي بيتقاس.', 'مفيهوش مقاييس <b>متناقضة</b>.', 'بيسمح <b>بالتغيّر العشوائي</b>.', 'تكلفته <b>معقولة</b> قصاد فايدته.'] : ['is <b>accepted</b> by workers', 'is <b>appropriate</b>', 'provides <b>diagnostic</b> information', 'allows for <b>self-feedback and self-control</b>', 'provides <b>timely</b> information', 'allows employees <b>some control</b> over the behavior measured', 'does <b>not</b> embody <b>contradictory</b> measures', 'allows for <b>random variation</b>', 'is <b>cost-effective</b>']} />
          <${P} small=${true}>${X('Teams can sometimes select their own relevant control measures.', 'وأحيانًا الفريق بيختار مقاييسه بنفسه.')}</${P}>
          <${Grow} />
          <${Hand}>${t('effective control regulates and monitors, at any level', 'الرقابة الفعالة بتضبط وبتتابع، في أي مستوى')}</${Hand}>`),

        page(html`
          <${H2}>${t('Planning and controlling: a pair', 'التخطيط والرقابة: اتنين مربوطين')}</${H2}>
          <${Two} a=${[t('Planning', 'التخطيط'), t('Sets forth the <b>strategies and goals</b> and defines the <b>means</b> to attain them.', 'بيحدد <b>الاستراتيجيات والأهداف</b> و <b>طريقة</b> الوصول ليها.')]} b=${[t('Controlling', 'الرقابة'), t('<b>Measures</b> progress toward goals, <b>identifies</b> deviations, and attempts to <b>correct</b> their causes.', '<b>بتقيس</b> التقدم ناحية الأهداف، و <b>بتكتشف</b> الانحراف، وبتحاول <b>تصلّح</b> سببه.')]} />
          <${P} small=${true}>${X('Controlling also alerts management when the strategies, goals or means <b>need to be re-evaluated</b>. So its results return to planning.', 'وكمان بتنبّه الإدارة لو الاستراتيجيات أو الأهداف أو الطريقة <b>محتاجة مراجعة</b>. يعني نتيجتها بترجع للتخطيط.')}</${P}>
          <${Dumb} qa=${A ? [['ينفع المدير ميعملش حاجة بعد المقارنة؟', 'أيوه. ده اختيار من التلاتة، لأن التصحيح بيبقى <b>لو فيه داعي</b>.'], ['ليه نراجع المعيار؟ مش كده بنهرب؟', 'مراجعة المعايير اختيار رسمي في الرسمة، وبيرجّعك لأول خطوة.']] : [['Can the manager really do nothing after comparing?', 'Yes. It is one of the three courses of action. Corrective action is taken only <b>if necessary</b>.'], ['Revising the standard: is that not cheating?', 'It is an official choice in the diagram, and it takes you back to step 1.']]} />`),

        page(html`
          <${H1}>${t('Case 8: Greyhound', 'حالة 8: شركة Greyhound')}</${H1}>
          <${P} small=${true}>${X('A bus company. After its bankruptcy it emerged in <b>1991</b> with a new CEO, <b>Frank J. Schmieder</b>. He cut costs, upgraded buses and facilities, and reached an agreement with the striking drivers. Still, ridership did not increase.', 'شركة أتوبيسات خرجت من الإفلاس سنة <b>1991</b> بمدير جديد اسمه <b>Frank J. Schmieder</b>. قلل التكاليف، وحدّث الأتوبيسات والأماكن، واتفق مع السواقين المضربين. ومع كده عدد الركاب مزادش.')}</${P}>
          <${H2}>${t('Early 1994: losing control', 'أول 1994: السيطرة بتضيع')}</${H2}>
          <${P} small=${true}>${t('On time performance:', 'الالتزام بالمواعيد:')}</${P}>
          <div className="hf-ba7-bar hf-in"><div><b>${t('from', 'من')}</b><span><i style=${{ width: '81%' }}></i></span>81%</div><div className="x"><b>${t('to', 'لـ')}</b><span><i style=${{ width: '59%' }}></i></span>59%</div></div>
          <${UL} items=${A ? ['الركاب قلّوا حوالي <bdi dir="ltr">10%</bdi> رغم الخصومات', 'الخصومات نفسها مش متراقبة كويس', 'اللي بيتصل بيلاقي التليفون مشغول', 'تقليل الأتوبيسات قلل الخدمة على أهم الخطوط', 'نظام الحجز فشل'] : ['ridership fell by about 10% despite discounted fares', 'the discounts were not controlled well', 'callers got busy signals', 'cutting the fleet reduced service on popular routes', 'the reservation system failed']} />`, t('Case: Greyhound', 'حالة Greyhound')),

        page(html`
          <${P} small=${true}>${X('An investor that owned more than <b>18%</b> called for his removal. He <b>resigned four days later</b>.', 'مستثمر عنده أكتر من <bdi dir="ltr">18%</bdi> طلب إنهم يمشّوه، <b>فاستقال بعدها بأربع أيام</b>.')}</${P}>
          <${Box} kind="brain">${S('He controlled the costs. So what did he not control in time? Think in the four steps before you look.', 'المدير راقب التكاليف. طيب إيه اللي مراقبهوش في وقته؟ فكّر بالخطوات الأربعة قبل ما تبص.')}</${Box}>
          <${Reveal} id="grey" label=${t('Show our reading', 'ورّيني رأينا')}><${Def}>${X('<b>Our reading:</b> controlling only costs is not enough. Standards such as <b>on time performance</b> and <b>ridership</b> must be measured, compared and corrected in time.', '<b>بفهمنا إحنا:</b> مراقبة التكاليف لوحدها مش كفاية. لازم نقيس كمان <b>المواعيد</b> و <b>عدد الركاب</b>، ونقارنهم بالمعايير، ونصلّح في الوقت المناسب.')}</${Def}></${Reveal}>
          <${Grow} />
          <${Talk} who="cust">${X('The ticket was cheap. The bus was late, and nobody answered the phone.', 'التذكرة كانت رخيصة. بس الأتوبيس اتأخر، ومحدش رد على التليفون.')}</${Talk}>
          <${Hand}>${t('(the passenger is ours)', '(الراكب من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Exam corner: principles', 'ركن الامتحان: المبادئ')}</${H2}>
          <${Box} kind="exam">${mq('e-act', /Principle of Action.*essential principles/)}</${Box}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${Box} kind="exam">${mq('e-fut', /Match the term.*Future-Directed/)}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-eff', /should be well-designed/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-eff', /are called effective when/)}</${Box}>`),

        page(html`
          <${H2}>${t('Written questions they asked', 'أسئلة مقالي جت قبل كده')}</${H2}>
          <${P} small=${true}>${X('<b>2022/23:</b> give the scientific term: "The process of measuring and correcting performance in order to make sure that the organizational goals and objectives are attained."', 'امتحان <bdi dir="ltr">2022/23</bdi>: اكتب المصطلح.<span class="ltr">"The process of measuring and correcting performance in order to make sure that the organizational goals and objectives are attained."</span>')}</${P}>
          <${Reveal} id="w1"><${Hand}>Controlling</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2022/23:</b> distinguish the three essential types of control.', 'امتحان <bdi dir="ltr">2022/23</bdi>: فرّق بين أنواع الرقابة التلاتة.')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('Preventive: before. Concurrent: as. Feedback: after.', 'قبل: Preventive، أثناء: Concurrent، بعد: Feedback')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2023/24:</b> mention the four main steps. <b>2024/25:</b> draw the process.', 'امتحان <bdi dir="ltr">2023/24</bdi>: الخطوات الأربعة. وفي <bdi dir="ltr">2024/25</bdi>: ارسم العملية.')}</${P}>
          <${Reveal} id="w3"><${Hand}>${t('Set, Measure, Compare, Correct (+ 3 choices + the return line)', 'معايير، قياس، مقارنة، تصحيح (و 3 اختيارات والخط الراجع)')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2024/25:</b> give a brief on the 4 principles.', 'امتحان <bdi dir="ltr">2024/25</bdi>: نبذة عن المبادئ الأربعة.')}</${P}>
          <${Reveal} id="w4"><${Hand}>${t('Action, exception, future-directed, efficiency and effectiveness', 'المبادئ: action ثم exception ثم future-directed ثم efficiency and effectiveness')}</${Hand}></${Reveal}>`),

        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>
            ${pq('p-rev', /which box is joined back/)}<${Gap} h=${10} />
            ${pq('p-cb', /According to cost-benefit/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ controlling عملية <b>مستمرة</b>: قياس الأداء و <b>تصحيحه</b>، عشان نظام الإدارة كله ينجح.', 'المبادئ: action، و exception، و future-directed، و efficiency and effectiveness.', 'الخطوات أربعة: معايير، وقياس، ومقارنة، وتصحيح لو فيه داعي (متعملش حاجة، أو حل المشكلة، أو راجع المعايير).', 'التوقيت: preventive قبل، و concurrent أثناء، و feedback بعد.', 'المجالات: مادية وبشرية ومعلومات ومالية. والمستويات: عمليات ومالية وهيكلية واستراتيجية.', 'الـ operations control ليه تلات أشكال: preliminary، و screening، و post-action.', 'الـ budget خطة بالأرقام: financial، و operating، و non-monetary.', 'الـ bureaucratic هدفه compliance، والـ clan هدفه commitment.', 'المسؤولية النهائية على <b>كل المديرين</b>.'
          ] : [
            'Controlling is <b>ongoing</b>: measure <b>and correct</b> performance, so the <b>overall management system</b> succeeds.', '4 principles: action, exception, future-directed, efficiency and effectiveness.', '4 steps: set standards, measure, compare, correct if necessary (do nothing, solve the problem, or revise the standards).', 'Timing: preventive before, concurrent during, feedback after.', 'Areas: physical, human, information, financial. Levels: operations, financial, structural, strategic.', 'Operations control: preliminary, screening, post-action.', 'A budget is a plan in numbers: financial, operating, non-monetary.', 'Bureaucratic seeks compliance; clan seeks commitment.', 'The ultimate responsibility rests with <b>all managers</b>.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You are in control now', 'الدفة بقت في إيدك')}</${H1}>
            <${P}>${t('Measure what you learned, then correct it.', 'قيس اللي اتعلمته، وبعدين صلّحه.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
