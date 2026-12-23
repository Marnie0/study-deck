// Head First chapter for Introduction to Information Systems Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Information Systems in Organizations (Chapter 2 of the textbook): organizations and IS, the value chain, supply chain management, culture, structure and change, reengineering and
// continuous improvement, outsourcing / on-demand / downsizing, competitive advantage and the five forces, productivity / ROI / TCO, careers.
// This term has no slides for this chapter: the facts come from the lecture's notes, checked against the class's lecture notes book of 2023/24 (Chapter 2); the mark ‡ = not in the course files. Analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is3')) {
    const s = document.createElement('style'); s.id = 'hf-css-is3';
    s.textContent = `
.hfb .hf-is3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is3-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is3-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is3-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-is3-two p{ line-height:1.52; }
.hfb .hf-is3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i3; }
.hfb .hf-is3-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i3; }
.hfb .hf-is3-ol li::before{ content:counter(i3); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is3-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-is3-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is3-nums{ display:flex; gap:4px; }
.hfb .hf-is3-nums button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is3-nums button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is3-nums button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is3-nums button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is3-scn{ margin:0; min-height:74px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is3-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is3-pick{ display:grid; gap:4px; }
.hfb .hf-is3-pick button{ font:600 13.5px/1.2 var(--body); min-height:33px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is3-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is3-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is3-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is3-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-is3-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is3-five{ display:grid; grid-template-columns:repeat(5, minmax(0,1fr)); gap:4px; direction:ltr; }
.hfb .hf-is3-five span{ border:1.6px solid var(--hf-k); border-radius:8px; padding:8px 2px; text-align:center; font:800 13.5px/1.2 var(--body); color:var(--ink); background:var(--hf-grey); }
.hfb .hf-is3-five small{ display:block; font:600 13px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-is3-eq{ direction:ltr; text-align:center; font:700 14.5px/1.5 var(--body); color:var(--ink); border:1.6px solid var(--hf-k); border-radius:8px; padding:6px 6px; background:var(--paper); }
.hfb .hf-is3-eq b{ color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // One word, several situations (all ours): pick the right name for each
  function PickGame({ id, opts, scn, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scn[k], p = pick[k], right = scn.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is3-game hf-in">
      <div className="hf-is3-nums" dir="ltr" role="group" aria-label="Situations">${scn.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is3-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is3-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is3-fb">${p == null ? ask : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scn.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scn.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scn.length}</bdi></span>`}</div></div>`;
  }
  const WORDS = ['Outsourcing', 'On-demand computing', 'Downsizing', 'Reengineering'];
  const WSCN = [
    { a: 1, en: 'An online shop rents more computing power for the sales week, and gives it back after it.', ar: 'محل أونلاين بيأجر قدرة كمبيوتر زيادة في أسبوع التخفيضات، ويرجّعها بعده.', w: 'computer resources follow the need, and you pay for what you use ‡.', wa: 'موارد الكمبيوتر بتمشي مع الاحتياج، وبتدفع على قد استخدامك ‡.' },
    { a: 3, en: 'A clinic cancels its paper booking steps and designs new online steps from the beginning.', ar: 'عيادة لغت خطوات الحجز الورق، وصممت خطوات أونلاين جديدة من الأول.', w: 'the process itself was radically redesigned.', wa: 'طريقة الشغل نفسها اتصممت من جديد بشكل جذري.' },
    { a: 0, en: 'A bakery lets an expert company run its web site, so the bakers can focus on bread.', ar: 'فرن سايب موقعه لشركة خبيرة تديره، عشان يركز هو في العيش.', w: 'the work went to a company with the expertise.', wa: 'الشغل راح لشركة عندها الخبرة.' },
    { a: 2, en: 'A company cuts 50 jobs to reduce its costs. The steps of the work stay the same.', ar: 'شركة قللت 50 وظيفة عشان التكلفة تقل. وخطوات الشغل زي ما هي.', w: 'fewer employees, to cut costs.', wa: 'موظفين أقل عشان التكلفة تقل.' }
  ];
  const FORCES = ['Competitive rivalry', 'Threat of new entrants', 'Bargaining power of customers', 'Threat of substitutes ‡', 'Bargaining power of suppliers ‡'];
  const FSCN = [
    { a: 4, en: 'Only one factory makes the sugar your sweets need, and it raises the price.', ar: 'مصنع واحد بس بيعمل السكر اللي محتاجه لحلوياتك، ورفع السعر.', w: 'he sells to you, and he can raise the price.', wa: 'هو اللي بيبيعلك، ويقدر يغلّي السعر.' },
    { a: 1, en: 'Anybody with a phone can open a sweets page this week and sell in your area.', ar: 'أي حد معاه موبايل يقدر يفتح صفحة حلويات الأسبوع ده ويبيع في منطقتك.', w: 'new companies can enter easily.', wa: 'سهل إن شركات جديدة تدخل السوق.' },
    { a: 2, en: 'Your buyers compare prices online and ask for a discount, or they leave.', ar: 'الزباين بيقارنوا الأسعار أونلاين، ويا تعمل خصم يا يمشوا.', w: 'those who buy can force a better price.', wa: 'اللي بيشتروا يقدروا يجبروك على سعر أحسن.' },
    { a: 0, en: 'The sweets shop next door cuts its prices again today.', ar: 'محل الحلويات اللي جنبك نزّل أسعاره تاني النهارده.', w: 'a competitor that already exists is fighting you.', wa: 'منافس موجود أصلًا بيحاربك.' },
    { a: 3, en: 'People start to give fruit boxes as gifts in place of sweets.', ar: 'الناس بدأت تهادي بعلب فاكهة بدل الحلويات.', w: 'another kind of product does the same job.', wa: 'نوع منتج تاني بيعمل نفس الشغلانة.' }
  ];

  // Tap the eight boxes of the supply chain figure in the order you would draw them
  const BOX = ['Raw materials', 'Inbound logistics', 'Warehouse and storage', 'Production', 'Finished product storage', 'Outbound logistics', 'Marketing and sales', 'Customer service'], SHOWN = [3, 5, 0, 7, 2, 6, 1, 4];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 8, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is3-game hf-in">
      <div className="hf-is3-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full && good) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${BOX[j]}</button>`; })}</div>
      <p className="hf-is3-fb">${!full ? (ar ? 'اضغط على المربعات بالترتيب. لو غلطت اضغط على المربع تاني.' : 'Tap the boxes in order. Tap a box again to take it back.') : good ? (ar ? 'تمام! ارسمهم بنفس الترتيب ده وبينهم أسهم.' : 'Exactly. Draw them in this order, with arrows between them.') : (ar ? 'مش مظبوط. فيه تخزين قبل التصنيع، وتخزين بعده.' : 'Not quite. One storage is before production, and one is after it.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5, 6, 7])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.is[3] = {
    title: 'Information Systems in Organizations', kicker: 'Chapter 3', run: 'information systems in organizations',
    ar: { title: 'نظم المعلومات في المؤسسات', kicker: 'الفصل 3', run: 'نظم المعلومات في المؤسسات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[3]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-is3-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-is3-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is3-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const Eq = ({ s }) => html`<div className="hf-is3-eq hf-in" dir="ltr">${T(s)}</div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const p = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Two shops sell the same bread at the same price. One of them lets you order online and track your order. Where will you buy next month?', 'محلين بيبيعوا نفس العيش بنفس السعر. واحد فيهم بتطلب منه أونلاين وتتابع الأوردر. هتشتري من مين الشهر الجاي؟')}</${Box}>
          ${p('The bread did not win. The <b>information system</b> did. This chapter is about what happens when a system meets an organization.', 'اللي كسب مش العيش، ده <b>نظام المعلومات</b>. الفصل ده عن اللي بيحصل لما النظام يدخل المؤسسة.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Situations and pictures marked "ours" are our own.', 'المواقف والرسومات المكتوب عليها "من عندنا" إحنا اللي عاملينها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>المؤسسات` : html`Chapter three<br/>Organizations`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The System Moves In', 'النظام دخل الشركة')}</${H1}></div>
          <${Talk} who="mgr">${X('I bought the best system in the country. Why is nothing better?', 'أنا اشتريت أحسن نظام في البلد. ليه مفيش حاجة اتحسنت؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Did you look at your <b>process</b>? Your <b>people</b>? Your <b>competitors</b>?', 'طب بصيت على <b>طريقة الشغل</b>؟ وعلى <b>الناس</b>؟ وعلى <b>المنافسين</b>؟')}</${Talk}>
          <${P}>${X('In this chapter: the <b>value chain</b>, the <b>supply chain</b>, <b>culture</b> and change, <b>reengineering</b>, <b>outsourcing</b>, <b>competitive advantage</b>, and how to measure what a system is worth.', 'في الفصل ده: الـ <b>value chain</b>، والـ <b>supply chain</b>، و <b>الثقافة</b> والتغيير، والـ <b>reengineering</b>، والـ <b>outsourcing</b>، و <b>الميزة التنافسية</b>، وإزاي نقيس قيمة النظام.')}</${P}>
          <${Hand}>${t('no slides this term: the next page says where it comes from, and what ‡ means', 'الترم ده من غير سلايدز: الصفحة الجاية بتقول جاي منين، ويعني إيه ‡')}</${Hand}>`),

        page(html`
          <${H2}>${t('No slides, but there is a book', 'مفيش سلايدز، بس فيه كتاب')}</${H2}>
          <${Box} kind="watch" title=${t('Read this once', 'اقرا دي مرة واحدة')}>${S('This term has <b>no slides and no sheet</b> for this chapter (Chapter 2 of the textbook). But every final since 2024/25 asked about it.', 'الترم ده <b>مفيش سلايدز ولا شيت</b> للفصل ده (وهو Chapter 2 في الكتاب). بس كل فاينال من <bdi dir="ltr">2024/25</bdi> سأل فيه.')}</${Box}>
          ${p('So the lecture is built from four things:', 'عشان كده المحاضرة معمولة من أربع حاجات:')}
          <${OL} items=${A ? ['جمل الامتحانات وإجاباتها.', 'لستة الطلبة بالنقط المهمة قبل امتحان <bdi dir="ltr">2026/27</bdi>.', 'رسمة الـ supply chain في محاضرة الـ software (المحاضرة 7).', 'كتاب المحاضرات بتاع المادة لسنة <bdi dir="ltr">2023/24</bdi>، وفيه الـ chapter كامل.'] : ['the exam sentences and their answers', "the students' list of points stressed before the 2026/27 exam", 'the supply chain figure in the software lecture (Lecture 7)', 'the class\'s lecture notes book of 2023/24, which has the whole chapter']} />
          <${Def}>${X('The mark <b>‡</b> means: this fact is <b>not in the files of the course</b>, not even in that book. It is general knowledge of the subject.', 'علامة <b>‡</b> معناها إن المعلومة <b>مش موجودة في ملفات المادة</b>. ولا حتى في الكتاب ده. معروفة في المجال بس.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('Learn the points without ‡ first: they are the course.', 'ابدأ بالنقط اللي من غير ‡ لأنها هي المادة.')}</${Hand}>`, t('Sources and the mark ‡', 'المصادر وعلامة ‡')),

        page(html`
          <${H2}>${t('What did the papers ask?', 'الامتحانات سألت في إيه؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Final 2024/25', '<b>مقالي بـ 5 درجات:</b> أنشطة الـ supply chain management.<br>جدول: reengineering.<br>صح وغلط: تعريف الـ value chain.'], ['Final 2025/26', 'اختيارات: reengineering.<br>صح وغلط: الميزة التنافسية، والشركات الكبيرة بس، وخدمة العملاء، وتعريف الـ value chain، والخمس أنشطة.'], ['Summer 2026/27', 'اختيارات: علاقة الـ IS بالمؤسسات، والـ culture، ومثال على الميزة التنافسية.']]
            : [['Final 2024/25', '<b>Written, 5 marks:</b> activities encompassed by supply chain management.<br>Matching table: reengineering.<br>True/False: definition of the value chain.'], ['Final 2025/26', 'Choice: reengineering.<br>True/False: competitive advantage; only large corporations; customer service; definition of the value chain; the five primary activities.'], ['Summer 2026/27', 'Choices: relationship between IS and organizations; organizational culture; an example of a competitive advantage.']]} />
          ${p("The students' list names two points for this chapter: <b>organizational culture</b> and <b>competitive advantage</b>.", 'لستة الطلبة فيها نقطتين للفصل ده: الـ <b>organizational culture</b> والـ <b>competitive advantage</b>.')}
          <${Grow} />
          <${Talk} who="lens">${X('No earlier paper and no midterm asks it. All of these questions are in this book.', 'مفيش امتحان أقدم ولا ميدتيرم سأل فيه. وكل الأسئلة دي موجودة في الكتاب ده.')}</${Talk}>`),

        page(html`
          <${H1}>${t('What is an organization?', 'يعني إيه مؤسسة؟')}</${H1}>
          <${Def}>${X('<b>Organization:</b> a <b>group of people</b> that is <b>structured and managed</b> to meet its <b>mission or set of group goals</b>.', 'المؤسسة (organization): <b>مجموعة ناس متنظمة وليها إدارة</b> عشان تحقق <b>رسالتها أو أهدافها</b>.')}</${Def}>
          ${p('And how do information systems fit in? This is the sentence the Summer 2026/27 paper wanted:', 'طب ونظم المعلومات مكانها فين؟ دي الجملة اللي امتحان Summer <bdi dir="ltr">2026/27</bdi> كان عايزها:')}
          <${Def}>${X('Organizations <b>use information systems to improve business operations</b>.', 'المؤسسات <b>بتستخدم نظم المعلومات عشان تحسّن شغلها</b>.<span class="ltr">"organizations use information systems to improve business operations"</span>')}</${Def}>
          ${p('Lecture 1 says it as: businesses can use information systems to <b>increase revenues</b> and <b>reduce costs</b>.', 'والمحاضرة الأولى قالتها كده: الشركات بتستخدم نظم المعلومات عشان <b>تزوّد الإيرادات</b> و <b>تقلل التكلفة</b>.')}
          <${Grow} />
          <${Box} kind="brain">${S('An organization takes things in, works on them, and gives things out. Which word from Lecture 1 is that?', 'المؤسسة بتاخد حاجات، وتشتغل عليها، وتطلّع حاجات. دي أنهي كلمة من المحاضرة الأولى؟')}</${Box}>`, t('Organizations and IS', 'المؤسسات ونظم المعلومات')),

        page(html`
          <${H2}>${t('The model of an organization', 'موديل المؤسسة')}</${H2}>
          ${p('Figure 2.1 of the class book. An organization is an <b>open system</b>: it affects its environment, and its environment affects it.', 'دي Figure 2.1 في كتاب المادة. المؤسسة <b>open system</b>: بتأثر في اللي حواليها وبتتأثر بيه.')}
          <${TB} cols="auto 1fr" rows=${[['Inputs', t('capital, equipment, facilities, materials, supplies, labor, knowledge', 'رأس مال، ومعدات، ومباني، وخامات، وعمالة، ومعرفة')], ['Transformation', t('alteration, manufacture, transportation, storage', 'تعديل، وتصنيع، ونقل، وتخزين')], ['Outputs', t('goods and services', 'سلع وخدمات')], ['Monitoring and control', t('takes <b>feedback</b>, sends <b>corrective actions</b>', 'بياخد <b>feedback</b> وبيرجّع <b>تصحيح</b>')], ['Environment', t('customers, suppliers, competition, governments, the economy', 'عملاء، وموردين، ومنافسين، وحكومات، والاقتصاد')]]} />
          <${Grow} />
          <${Hand}>${t('main goal: provide value to a stakeholder (customer, supplier, partner, shareholder, employee)', 'الهدف: قيمة للـ stakeholder، زي العميل والمورد والمساهم والموظف')}</${Hand}>`),

        page(html`<${Fig} name="is-org-system" head=${t('It is a system! And the IS?', 'دي system! طب والـ IS؟')} />`),

        page(html`<${Box} kind="exam">${mq('e-rel', /relationship between Information Systems/)}</${Box}>
          <${Grow} /><${Hand}>${t('too strong = suspicious: "no effect", "only", "cannot"', 'الكلمة المبالغ فيها مشكوك فيها، زي only و cannot')}</${Hand}>`),

        page(html`
          <${H2}>${t('Outside, or part of the work?', 'بره الشغل ولا جزء منه؟')}</${H2}>
          <${Two} a=${[t('Traditional view', 'النظرة القديمة'), t('The IS is <b>external</b> to the process. It only monitors or controls it.', 'الـ IS <b>بره العملية</b>. بيراقبها ويتحكم فيها بس.')]} b=${[t('Contemporary view', 'النظرة الحديثة'), t('The IS is <b>part of the process</b>: it gives input, helps the transformation, or produces output.', 'الـ IS <b>جزء من العملية</b>: بيدخّل، أو بيساعد في التحويل، أو بيطلّع الناتج.')]} />
          ${p('Some teams live completely inside the system:', 'وفيه فرق عايشة جوه النظام خالص:')}
          <${Def}>${X('<b>Virtual team:</b> people who are <b>distributed geographically</b>, but <b>collaborate and complete work through information systems</b>. They can be from one organization or several.', 'الـ <b>virtual team</b>: ناس <b>في أماكن مختلفة</b> بس <b>بيتعاونوا ويخلصوا الشغل بنظم المعلومات</b>. من مؤسسة واحدة أو من كذا مؤسسة.')}</${Def}>
          <${Grow} />
          <${Box} kind="brain">${S('Your project group writes one report from five homes. What stops working if the Internet stops?', 'مجموعة المشروع بتكتب تقرير واحد من خمس بيوت. إيه اللي هيقف لو النت وقف؟')}</${Box}>`),

        page(html`
          <${H2}>${t('Who uses them? Everybody.', 'مين بيستخدمها؟ الكل.')}</${H2}>
          ${p('Organizations of <b>every size</b> use information systems, and individuals too. A small shop that records its sales already has one.', 'المؤسسات <b>بكل الأحجام</b> بتستخدم نظم المعلومات، والأفراد كمان. محل صغير بيسجل مبيعاته عنده نظام فعلًا.')}
          ${p('And they <b>improve customer service</b>, for example by:', 'وكمان <b>بتحسّن خدمة العملاء</b>، زي:')}
          <${UL} items=${A ? ['الطلب أونلاين', 'متابعة الأوردر', 'الرد الأسرع'] : ['online ordering', 'order tracking', 'faster answers']} />
          <${Two} a=${['Efficiency ‡', t('<b>Output</b> compared with the <b>resources consumed</b>.', '<b>الناتج</b> بالنسبة <b>للموارد</b> اللي استهلكتها.')]} b=${['Effectiveness ‡', t('How far the system <b>achieves its goals</b>.', 'النظام <b>حقق أهدافه</b> لحد فين.')]} />
          <${Grow} />
          <${Box} kind="watch">${S('Two small words made two sentences false in 2025/26: <b>only</b> large corporations, and <b>no</b> impact. Read them slowly.', 'كلمتين صغيرين خلّوا جملتين غلط في <bdi dir="ltr">2025/26</bdi>: كلمة <b>only</b> وكلمة <b>no</b>. اقرا الجملة على مهلك.')}</${Box}>`, t('Every size, better service', 'كل الأحجام وخدمة أحسن')),

        page(html`<${Box} kind="exam">${mq('e-only', /Only large corporations/)}<${Gap} h=${12} />${mq('e-noimp', /no impact on customer service/)}</${Box}>`),

        page(html`
          <${H1}>${t('The value chain', 'الـ value chain')}</${H1}>
          <${Def}>${X('<b>Value chain:</b> a <b>series of activities</b> that an organization performs to transform <b>inputs into outputs</b> in such a way that <b>the value of the input is increased</b>.', 'سلسلة <b>أنشطة</b> المؤسسة بتعملها عشان تحوّل <b>الـ inputs لـ outputs</b> بطريقة <b>تزوّد قيمة الـ input</b>.<span class="ltr">"a series of activities that an organization performs to transform inputs into outputs in such a way that the value of the input is increased"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('asked word for word, twice. Both times: True', 'جت بالحرف مرتين، والإجابة True في المرتين')}</${Hand}>
          ${p('Three keys to check in the sentence:', 'تلات مفاتيح تتأكد منهم في الجملة:')}
          <${OL} items=${A ? ['سلسلة أنشطة <bdi dir="ltr">(series of activities)</bdi>', 'تحويل المدخلات لمخرجات <bdi dir="ltr">(inputs into outputs)</bdi>', 'القيمة بتزيد <bdi dir="ltr">(value increased)</bdi>'] : ['series of activities', 'inputs into outputs', 'value <b>increased</b>']} />
          <${Grow} />
          <${Box} kind="watch">${S('If the sentence says the value is <b>decreased</b> or <b>kept the same</b>, it is false.', 'لو الجملة قالت القيمة <b>بتقل</b> أو <b>بتفضل زي ما هي</b>، تبقى غلط.')}</${Box}>`, t('The value chain', 'الـ value chain')),

        page(html`
          <${H2}>${t('Five that do, four that help', 'خمسة بيعملوا وأربعة بيساعدوا')}</${H2}>
          ${p('<b>Primary activities</b> are directly concerned with creating and delivering the product. In order:', 'الأنشطة <b>الأساسية (primary)</b> هي اللي بتعمل المنتج وتوصّله بشكل مباشر. بالترتيب:')}
          <${OL} items=${A ? ['استلام المواد وتخزينها: <b>inbound logistics</b>', 'تحويلها لمنتجات: <b>operations</b>', 'تخزين المنتج وتوصيله: <b>outbound logistics</b>', 'التسويق والبيع: <b>marketing and sales</b>', 'مساعدة العميل بعد البيع: <b>service</b>'] : ['<b>Inbound logistics:</b> receiving and storing the materials', '<b>Operations:</b> turning the materials into products', '<b>Outbound logistics:</b> storing finished products and delivering them', '<b>Marketing and sales:</b> making customers want the product and selling it', '<b>Service:</b> helping the customer after the sale']} />
          ${p('<b>Support activities</b> help the primary ones (names from the class book):', 'الأنشطة <b>المساعدة (support)</b> بتخدم الأساسية (بأسامي كتاب المادة):')}
          <${UL} items=${A ? ['بنية التكنولوجيا والبحث والتطوير: <b>technology infrastructure</b>', 'الموارد البشرية: <b>human resource management</b>', 'الحسابات والتمويل: <b>accounting and finance</b>', 'المشتريات: <b>procurement</b>'] : ['<b>technology infrastructure:</b> also research and development', '<b>human resource management</b>', '<b>accounting and finance</b>', '<b>procurement</b>']} />`),

        page(html`<${Fig} name="is-value-chain" head=${t('A bakery: flour in, bread out ‡', 'فرن عيش: دقيق داخل وعيش خارج ‡')} />`),

        page(html`
          <${H2}>${t('Where does the IS help?', 'الـ IS بيساعد فين؟')}</${H2}>
          ${p('Everywhere along the chain. One system for each primary activity ‡:', 'في السلسلة كلها. نظام لكل نشاط أساسي ‡:')}
          <${TB} cols="1fr 1.25fr" head=${true} rows=${[[t('Primary activity', 'النشاط'), t('IS example ‡', 'مثال IS ‡')], ['Inbound logistics', t('Inventory tracking', 'متابعة المخزون')], ['Operations', t('Production and machine control', 'التحكم في الإنتاج والماكينات')], ['Outbound logistics', t('Shipment planning and tracking', 'تخطيط الشحنات وتتبعها')], ['Marketing and sales', t('Web site and online ordering', 'الموقع والطلب أونلاين')], ['Service', t('Customer relationship management (CRM)', 'برامج إدارة علاقات العملاء (CRM)')]]} />
          <${Grow} />
          <${Talk} who="cust">${X('I pay for the bread, not for the flour. So what did I pay the extra for?', 'أنا بدفع في العيش مش في الدقيق. طب الفرق ده دفعته في إيه؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('For receiving, baking, delivering, selling, and serving you. Every step <b>added something</b> ‡.', 'في الاستلام والخبز والتوصيل والبيع والخدمة. كل خطوة <b>ضافت حاجة</b> ‡.')}</${Talk}>`),

        page(html`<${Box} kind="exam">${mq('e-vc', /^Value chain is a series/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-inb', /Receiving raw materials from suppliers/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Primary or support?', 'أساسي ولا مساعد؟')}>${S('P = primary, S = support.', 'الحروف: P يعني primary، و S يعني support.')}</${Box}>
          <${Sort} id="ps" bins=${[['P', 'Primary'], ['S', 'Support']]} items=${A ? [
            ['تعيين الموظفين وتدريبهم', 1], ['توصيل المنتج للعميل', 0], ['الحسابات والتمويل', 1], ['استلام المواد وتخزينها', 0], ['المشتريات (procurement)', 1], ['مساعدة العميل بعد البيع', 0], ['البحث والتطوير', 1], ['تحويل المواد لمنتجات', 0]
          ] : [
            ['Hiring and training the staff', 1], ['Delivering the product to customers', 0], ['Accounting and finance', 1], ['Receiving and storing the materials', 0], ['Procurement', 1], ['Helping the customer after the sale', 0], ['Research and development', 1], ['Turning the materials into products', 0]
          ]} />`),

        page(html`
          <${H1}>${t('Supply chain management', 'الـ supply chain management')}</${H1}>
          <${Hand} red=${true}>${t('the 5-mark written question of 2024/25', 'سؤال المقالي بـ 5 درجات في 2024/25')}</${Hand}>
          <${Def}>${X('<b>SCM</b> covers <b>all the activities</b> required to get the <b>right product</b> into the <b>right consumer\'s hands</b>, in the <b>right quantity</b>, at the <b>right time</b> and at the <b>right cost</b>, from finding suppliers and raw materials to customer delivery.', 'الـ <b>SCM</b> هي <b>كل الأنشطة</b> اللي بتوصّل <b>المنتج الصح للعميل الصح بالكمية الصح في الوقت الصح وبالتكلفة الصح</b>، من تحديد الموردين وشراء الخامات لحد التسليم.')}</${Def}>
          <div className="hf-is3-five hf-in">${[['product'], ['customer'], ['quantity'], ['time'], ['cost']].map((x, i) => html`<span key=${i} style=${{ fontSize: '13px' }}><small>right</small>${x[0]}</span>`)}</div>
          <${Grow} />
          <${Talk} who="mgr">${X('The bread arrived! Two days late, at the wrong shop.', 'العيش وصل! بس بعد يومين، وفي محل غلط.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Right product. Wrong <b>time</b>, wrong <b>customer</b>. That is not SCM.', 'المنتج صح. بس <b>الوقت</b> غلط و <b>العميل</b> غلط. ده مش SCM.')}</${Talk}>`, t('Supply chain management', 'الـ supply chain')),

        page(html`<${Fig} name="is-supply-chain" head=${t('The figure to draw (Lecture 7, Figure 4.15)', 'الرسمة اللي ترسمها (المحاضرة 7، رسمة 4.15)')} />`),

        page(html`<${H2}>${t('Now you draw it', 'دورك ترسمها')}</${H2}><${OrderGame} />
          ${p('In Lecture 7 it is called: Use of Integrated Supply Chain Management Software.', 'اسمها في المحاضرة 7: <bdi dir="ltr">Use of Integrated Supply Chain Management Software</bdi>')}`),

        page(html`
          <${H2}>${t('Eight steps or five activities?', 'تمن خطوات ولا خمس أنشطة؟')}</${H2}>
          ${p('<b>Both are right.</b> The exam of 2025/26 gives the short list. The figure has eight boxes. This is how they fit:', '<b>الاتنين صح.</b> امتحان <bdi dir="ltr">2025/26</bdi> كتب اللستة القصيرة، والرسمة فيها تمن مربعات. وبيركبوا على بعض كده:')}
          <${TB} cols="1fr 1.35fr" head=${true} rows=${[[t('Short list (5)', 'اللستة القصيرة (5)'), t('Boxes of the figure (8)', 'مربعات الرسمة (8)')], ['Inbound logistics', 'Raw materials<br>Inbound logistics<br>Warehouse and storage'], ['Operations', 'Production'], ['Outbound logistics', 'Finished product storage<br>Outbound logistics'], ['Marketing and sales', 'Marketing and sales'], ['Service', 'Customer service']]} />
          <${Hand}>${t('Production in the figure = operations in the list', 'كلمة production في الرسمة هي operations في اللستة')}</${Hand}>
          <${Grow} />
          <${Box} kind="relax">${S('The caption of the figure in Lecture 7 is "Integrated Enterprise Software to Support Supply Chain Management".', 'الكلام اللي تحت الرسمة في المحاضرة 7:<span class="ltr">"Integrated Enterprise Software to Support Supply Chain Management"</span>')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-prim', /^Primary activities of supply chain/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-aft', /immediately after Production/)}</${Box}>`),

        page(html`
          <${H2}>${t('What does SCM decide? ‡', 'الـ SCM بيقرر إيه؟ ‡')}</${H2}>
          <${OL} items=${A ? ['محتاجين <b>خامات إيه</b>.', 'محتاجين <b>كميات قد إيه</b> عشان نغطي طلب العملاء.', 'هنحوّل الخامات لسلع وخدمات <b>إزاي</b>.', 'شحن الخامات والمنتجات هنعمل له <b>جدول ومراقبة وتحكم</b> إزاي.'] : ['<b>Which supplies</b> are required.', '<b>What quantities</b> are needed to meet customer demand.', '<b>How</b> the supplies are processed into finished goods and services.', 'How the <b>shipment</b> of supplies and products to customers is scheduled, monitored and controlled.']} />
          <${Two} a=${['Upstream ‡', t('The side of the <b>raw materials</b> and inbound logistics.', 'ناحية <b>الخامات</b> والـ inbound logistics.')]} b=${['Downstream ‡', t('The side of the <b>finished product</b>, from its storage to the customer.', 'ناحية <b>المنتج الجاهز</b>، من تخزينه لحد العميل.')]} />
          <${Def}>${X('<b>CRM</b> programs help a company manage <b>all aspects of its dealings with customers</b>: marketing, sales, service, and collecting feedback to improve products ‡.', 'برامج الـ <b>CRM</b> بتساعد الشركة تدير <b>كل تعاملها مع العملاء</b>: تسويق وبيع وخدمة، وتجمع رأيهم عشان تحسّن المنتجات ‡.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('think of a river: up is the source, down is the customer (ours)', 'تخيلها نهر: فوق المنبع وتحت العميل (من عندنا)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two chains, two questions', 'سلسلتين وسؤالين')}</${H2}>
          <${Two} a=${['Value chain', t('Looks at how each activity <b>adds value</b> inside an organization.', 'بتبص على <b>القيمة</b> اللي كل نشاط بيضيفها جوه المؤسسة.')]} b=${['Supply chain ‡', t('Looks at the <b>flow of the goods</b>. It usually crosses several companies: suppliers, manufacturer, distributors.', 'بتبص على <b>حركة البضاعة</b>. وبتعدي غالبًا على كذا شركة: موردين ومصنع وموزعين.')]} />
          <${Box} kind="watch">${S('The class book says it: in a manufacturing organization, the supply chain is a <b>key value chain</b>. So "primary activities of <b>supply chain management</b> include inbound logistics, ..." is <b>True</b>. Do not mark it false because of the name.', 'كتاب المادة كاتبها: الـ supply chain في المصانع هي <b>value chain أساسية</b>. عشان كده جملة الخمس أنشطة بتاعة الـ <b>SCM</b> إجابتها <b>True</b>. متقولش غلط بسبب الاسم.')}</${Box}>
          <${Grow} />
          <${Talk} who="dev" think=${true}>${X('Value: <b>how much is it worth now?</b> Supply: <b>where is it now?</b>', 'الـ value بتسأل: <b>بقى يساوي كام؟</b> والـ supply بتسأل: <b>وصل فين؟</b>')}</${Talk}>`),

        page(html`
          <${H2}>${t('Written, 5 marks (Exam 2024/25)', 'مقالي بـ 5 درجات')}</${H2}>
          <${Def}>${T(A ? '<span class="ltr">"What are activities encompassed by supply chain management?"</span>السؤال ده جه في امتحان <bdi dir="ltr">2024/25</bdi>.' : '"What are activities encompassed by supply chain management?"')}</${Def}>
          ${p('Write your answer on paper first. Then compare.', 'اكتب إجابتك على ورقة الأول، وبعدها قارن.')}
          <${Reveal} id="w5" label=${t('Show a full answer', 'ورّيني إجابة كاملة')}>
            <${OL} items=${A ? ['<b>التعريف:</b> كل الأنشطة اللي بتوصّل المنتج الصح للعميل الصح بالكمية والوقت والتكلفة الصح.', '<b>الخطوات بالترتيب:</b><span class="ltr">raw materials, inbound logistics, warehouse and storage, production, finished product storage, outbound logistics, marketing and sales, customer service</span>', '<b>باختصار الخمسة:</b><span class="ltr">inbound logistics, operations, outbound logistics, marketing and sales, service</span>', '<b>الرسمة:</b> التمن مربعات وبينهم أسهم.'] : ['<b>Definition:</b> all the activities required to get the right product to the right customer, in the right quantity, at the right time and at the right cost.', '<b>The steps in order:</b> raw materials, inbound logistics, warehouse and storage, production, finished product storage, outbound logistics, marketing and sales, customer service.', '<b>In short, the five:</b> inbound logistics, operations, outbound logistics, marketing and sales, service.', '<b>The drawing:</b> the eight boxes with arrows between them.']} />
          </${Reveal}>
          <${Grow} />
          <${Hand}>${t('definition + ordered steps + drawing', 'تعريف + خطوات بالترتيب + رسمة')}</${Hand}>`, t('The 5-mark question', 'سؤال الـ 5 درجات')),

        page(html`
          <${H1}>${t('Organizational culture', 'ثقافة المؤسسة')}</${H1}>
          <${Def}>${X("The <b>major understandings and assumptions</b> within an organization that <b>influence its information systems</b>.", '<b>المفاهيم والافتراضات الأساسية</b> جوه المؤسسة اللي <b>بتأثر على نظم المعلومات</b> فيها. اسمها organizational culture.')}</${Def}>
          <${Hand}>${t("(the students' list before the 2026/27 exam)", '(لستة الطلبة قبل امتحان 2026/27)')}</${Hand}>
          <${Def}>${X('<b>Shared values, beliefs, and behaviors</b> within an organization.', '<b>القيم والمعتقدات والسلوكيات المشتركة</b> جوه المؤسسة.<span class="ltr">"shared values, beliefs, and behaviors within an organization"</span>')}</${Def}>
          <${Hand}>${t('(the wording of the Summer 2026/27 paper)', '(صيغة امتحان Summer 2026/27)')}</${Hand}>
          ${p('Same meaning, two wordings. Recognise either one.', 'نفس المعنى بصيغتين. اعرف الاتنين.')}
          <${Grow} />
          <${Box} kind="watch">${S('Culture is <b>not</b> equipment, financial reports, or the number of employees. Those were the wrong choices.', 'الثقافة <b>مش</b> أجهزة، ولا تقارير مالية، ولا عدد الموظفين. دول كانوا الاختيارات الغلط.')}</${Box}>`, t('Culture', 'الثقافة')),

        page(html`<${Box} kind="exam">${mq('e-cul', /^What is organizational culture/)}</${Box}>
          <${Grow} /><${Talk} who="os">${X('Same me, two companies. One <b>trusts paper</b>, so I may fail. One <b>uses data every day</b>, so I succeed ‡.', 'أنا نفس النظام في شركتين. واحدة <b>واثقة في الورق</b>، فممكن أفشل. وواحدة <b>متعودة على الداتا</b>، فبنجح ‡.')}</${Talk}>`),

        page(html`
          <${H2}>${t('What the class book adds', 'كتاب المادة بيزوّد إيه؟')}</${H2}>
          <${UL} items=${A ? ['الـ <b>culture</b>: مفاهيم وافتراضات أساسية <b>مشتركة بين مجموعة</b>.', 'بيدخل فيها المعتقدات والقيم و <b>طريقة أخذ القرار</b>.', 'غالبًا <b>مش مكتوبة</b> في أي حتة.'] : ['<b>Culture:</b> major understandings and assumptions <b>shared by a group</b>.', 'It can include beliefs, values and <b>approaches to decision making</b>.', 'It is often <b>not stated or documented</b>.']} />
          ${p('That is why a change can fail. It works only when people <b>accept the need for it</b>. If not, they resist the new system.', 'عشان كده التغيير ممكن يفشل. بينجح لما الناس <b>تقتنع إنه لازم</b>. وإلا هيقاوموا النظام الجديد.')}
          <${Two} a=${[t('Internal causes', 'أسباب من جوه'), t('the employees themselves', 'الموظفين نفسهم')]} b=${[t('External causes', 'أسباب من بره'), t('competitors, laws, natural disasters, the economy', 'منافسين، وقوانين، وكوارث، والاقتصاد')]} />
          <${Grow} />
          <${Talk} who="mgr">${X('Nobody told me that the rule is "never answer email after four".', 'محدش قالّي إن القاعدة هنا إن مفيش رد على الإيميل بعد أربعة.')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Nobody wrote it either. That is <b>culture</b>.', 'ومحدش كتبها كمان. هي دي الـ <b>culture</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Organizational structure ‡', 'شكل المؤسسة ‡')}</${H2}>
          <${Def}>${X('The organizational <b>subunits</b> and the way they <b>relate to the overall organization</b> ‡.', 'الـ <b>organizational structure</b> هو <b>الأقسام</b> وعلاقتها <b>بالمؤسسة كلها</b> ‡.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[['Traditional', t('hierarchical, by function', 'هرمي حسب الوظايف')], ['Project', t('around products or services', 'حوالين المنتجات أو الخدمات')], ['Team', t('work groups', 'مجموعات عمل')], ['Virtual', t('people or units in different places, linked by technology', 'ناس أو وحدات في أماكن مختلفة مربوطين بالتكنولوجيا')]]} />
          ${p('A <b>flat</b> structure has <b>fewer levels of management</b> ‡.', 'الشكل الـ <b>flat</b> معناه <b>مستويات إدارة أقل</b> ‡.')}
          <${Grow} />
          <${Box} kind="brain">${S('Your class group for a course project: which of the four is it closest to? And if you all work from home?', 'مجموعتك في مشروع مادة: أقرب لأنهي واحد من الأربعة؟ ولو كلكم شغالين من البيت؟')}</${Box}>`, t('Structure and change', 'الشكل والتغيير')),

        page(html`<${Fig} name="is-structures" head=${t('See the four', 'شوف الأربعة')} />`),

        page(html`
          <${H2}>${t('Changing an organization', 'تغيير المؤسسة')}</${H2}>
          <${Def}>${X('<b>Organizational change:</b> how organizations <b>plan for, implement and handle</b> change.', 'الـ <b>organizational change</b> هو إزاي المؤسسة <b>تخطط للتغيير وتنفذه وتتعامل معاه</b>.')}</${Def}>
          <${TB} cols="auto 1fr" rows=${[['1. Unfreezing ‡', t('leaving old habits', 'نسيب العادات القديمة')], ['2. Moving ‡', t('learning new methods', 'نتعلم الطرق الجديدة')], ['3. Refreezing ‡', t('making the new way normal', 'الجديد يبقى هو العادي')]]} />
          ${p('<b>Innovation:</b> applying new ideas to the products, processes and activities of a firm so that <b>value increases</b>.', 'الابتكار <b>(innovation)</b>: نطبّق أفكار جديدة على منتجات الشركة وشغلها عشان <b>القيمة تزيد</b>.')}
          <${Two} a=${['Sustaining ‡', t('<b>Improves an existing product</b>.', '<b>بيحسّن منتج موجود</b>.')]} b=${['Disruptive ‡', t('Starts <b>simpler or weaker</b>, improves, and can <b>replace</b> the old product.', 'بيبدأ <b>أبسط أو أضعف</b>، ويتحسن، وممكن <b>ياخد مكان</b> القديم.')]} />
          <${Grow} />
          <${Hand}>${t('digital cameras replaced film: disruptive ‡', 'الكاميرا الديجيتال خدت مكان الفيلم: disruptive ‡')}</${Hand}>`),

        page(html`<${Fig} name="is-change" head=${t('Change is like ice (our picture)', 'التغيير زي التلج (رسمة من عندنا)')} />`),

        page(html`
          <${H1}>${t('Reengineering', 'الـ reengineering')}</${H1}>
          <${Def}>${X('The <b>fundamental rethinking</b> and <b>radical redesign</b> of <b>business processes</b> to achieve improvements in <b>cost, quality, speed and service</b>.', '<b>إعادة تفكير من الأساس</b> و <b>إعادة تصميم جذرية</b> لعمليات الشغل عشان نحسّن <b>التكلفة والجودة والسرعة والخدمة</b>.<span class="ltr">"fundamental rethinking and radical redesign of business processes to achieve improvements in cost, quality, speed and service"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('asked in 2024/25 and again in 2025/26', 'جه في 2024/25 وتاني في 2025/26')}</${Hand}>
          ${p('Other names: <b>business process redesign</b>, <b>business process reengineering</b>.', 'أسماء تانية ليه:<span class="ltr">business process redesign, business process reengineering</span>')}
          <${Grow} />
          <${Box} kind="pencil" title=${t('Four targets', 'أربع أهداف')}>${S('Cover the page and say them: <b>c</b>..., <b>q</b>..., <b>s</b>..., <b>s</b>...', 'غطّي الصفحة وقولهم بالإنجليزي: <bdi dir="ltr"><b>c</b>..., <b>q</b>..., <b>s</b>..., <b>s</b>...</bdi>')}
            <${Reveal} id="four"><${Hand}><bdi dir="ltr">cost, quality, speed, service</bdi></${Hand}></${Reveal}></${Box}>`, t('Reengineering', 'الـ reengineering')),

        page(html`<${Fig} name="is-reengineering" head=${t('The jump and the staircase', 'القفزة والسلم')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: the radical one meets the patient one.', 'الليلة: الجذري قاعد مع الصبور.')} />
          <${Chat} names=${['Reengineering', t('Continuous improvement', 'Continuous improvement')]} lines=${A ? [
            [0, 'العملية دي قديمة. ارميها ونصممها من الأول.'], [1, 'استنى. أنا كل أسبوع بصلّح فيها حاجة صغيرة ‡.'], [0, 'كل أسبوع؟ أنا بدوّر على قفزة كبيرة ‡.'], [1, 'والقفزة محتاجة المدير الكبير معاك ‡. أنا ممكن أبدأ من العمال.'], [0, 'صح. أنا بعدّي على أقسام كتير، وإنت في مكان واحد ‡.'], [1, 'بس أنا مش بقف أبدًا ‡.']
          ] : [
            [0, 'This process is old. Throw it away. We design it from the beginning.'], [1, 'Wait. I fix one small thing in it every week ‡.'], [0, 'Every week? I look for one major breakthrough ‡.'], [1, 'And for that you need the senior managers ‡. I can start with the workers.'], [0, 'True. I go across departments. You stay in one area ‡.'], [1, 'But I never stop ‡.']
          ]} />`),

        page(html`
          <${H2}>${t('Side by side ‡', 'الاتنين جنب بعض ‡')}</${H2}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'Reengineering', 'Continuous improvement'], ['الحجم', 'جذري، غالبًا من الأول', 'خطوات صغيرة على الموجود'], ['مين بيقوده', 'من فوق لتحت، محتاج كبار المديرين', 'ممكن يبدأ من تحت، من العمال'], ['النطاق', 'واسع، على كذا قسم', 'أضيق، عملية أو مكان واحد'], ['الهدف', 'نقلة كبيرة', 'مكسب تدريجي مستمر']]
            : [['', 'Reengineering', 'Continuous improvement'], ['Size', 'Radical: often designed again from the beginning', 'Small steps that improve the existing process'], ['Driven by', 'Top-down: needs the senior managers', 'Can start bottom-up, from the workers'], ['Scope', 'Broad, across departments', 'Narrower, one process or area'], ['Goal', 'A major breakthrough', 'Continuous, gradual gains']]} />
          <${Def}>${X('<b>Continuous improvement:</b> <b>constantly</b> seeking ways to improve business processes and add value to products and services. Its Japanese name is <b>Kaizen</b>.', 'الـ <b>continuous improvement</b>: ندوّر <b>طول الوقت</b> على طرق تحسّن الشغل وتضيف قيمة للمنتجات والخدمات. واسمه بالياباني <b>Kaizen</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('radical, rethinking = reengineering. constantly, gradual = the other', 'كلمة radical يعني reengineering، وكلمة gradual يعني التاني')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Which one is it?', 'أنهي واحد فيهم؟')}>${S('R = reengineering, C = continuous improvement.', 'الحروف: R يعني reengineering، و C يعني continuous improvement.')}</${Box}>
          <${Sort} id="rc" bins=${[['R', 'Reengineering'], ['C', 'Continuous improvement']]} items=${A ? [
            ['بنختصر استمارة كل ترم', 1], ['لغينا طابور الورق وعملنا تسجيل أونلاين بخطوات جديدة', 0], ['تفكير من الأساس', 0], ['العمال بيقترحوا تحسين صغير كل أسبوع', 1], ['نقلة كبيرة على كذا قسم', 0], ['خطوات تدريجية مش بتقف', 1]
          ] : [
            ['One form is made shorter every term', 1], ['The paper queue is cancelled; online registration has new steps', 0], ['Fundamental rethinking', 0], ['Workers suggest one small improvement every week', 1], ['A major breakthrough across departments', 0], ['Gradual steps that never stop', 1]
          ]} />`),

        page(html`<${Box} kind="exam">${mq('e-re25', /speed and service is called/)}</${Box}>
          <${Grow} /><${Hand}>${t('radical redesign: that is the key', 'المفتاح هو radical redesign')}</${Hand}>`),

        page(html`
          <${H2}>${t('Four things change together', 'أربع حاجات بتتغير سوا')}</${H2}>
          ${p('The exam sentence is the one to learn. The class book says it wider: reengineering (BPR, process redesign) is the <b>radical redesign</b> of:', 'جملة الامتحان هي اللي تتحفظ. وكتاب المادة بيوسّعها: الـ reengineering واسمه كمان BPR هو <b>إعادة تصميم جذرية</b> لـ:')}
          <${OL} items=${A ? ['عمليات الشغل: <b>business processes</b>', 'شكل المؤسسة: <b>organizational structures</b>', 'النظم: <b>information systems</b>', 'قيم المؤسسة: <b>values of the organization</b>'] : ['<b>business processes</b>', '<b>organizational structures</b>', '<b>information systems</b>', '<b>values</b> of the organization']} />
          ${p('The aim: a <b>breakthrough in business results</b>. Figure 2.5 joins the four with two-way arrows: change one, and the others must move.', 'والهدف <b>نقلة كبيرة في النتايج</b>. وفي Figure 2.5 الأربعة مربوطين بأسهم رايحة جاية: لو واحد اتغير، الباقي لازم يتحرك.')}
          <${Grow} />
          <${Hand}>${t('faster delivery, better quality, happier customers, more revenue', 'تسليم أسرع، وجودة أعلى، وعملاء مبسوطين، وإيراد أكتر')}</${Hand}>`),

        page(html`${mq('e-re24', /^Fill the table with the correct term/)}`),

        page(html`
          <${H2}>${t('And quality? ‡', 'طب والجودة؟ ‡')}</${H2}>
          <${Def}>${X('<b>Quality:</b> the ability of a product or service to <b>meet or exceed customer expectations</b> ‡.', 'الجودة <b>(quality)</b>: قدرة المنتج أو الخدمة إنها <b>توصل لتوقعات العميل أو تزيد عنها</b> ‡.')}</${Def}>
          <${Two} a=${['TQM ‡', t('<b>Total quality management:</b> a commitment to quality across the <b>whole organization</b>.', 'التزام بالجودة في <b>المؤسسة كلها</b>. الاسم الكامل total quality management.')]} b=${['Six Sigma ‡', t('A <b>statistical method</b> that aims at <b>almost no defects</b>.', '<b>طريقة إحصائية</b> هدفها إن العيوب تبقى <b>شبه معدومة</b>.')]} />
          <${Grow} />
          <${Talk} who="cust">${X('I expected warm bread. I got warm bread, and it was sliced for me.', 'كنت متوقع عيش سخن. جالي سخن، وكمان متقطّع.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Expectations <b>exceeded</b>. That is quality ‡.', 'خدت <b>أكتر من اللي كنت متوقعه</b>. هي دي الجودة ‡.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Outsourcing', 'الـ outsourcing')}</${H1}>
          <${Def}>${X('It allows a company to <b>focus on what it does best</b> and delegate other functions to <b>companies with the expertise</b>.', 'بيخلي الشركة <b>تركز في اللي بتعمله أحسن</b>، وتدي الباقي <b>لشركات عندها الخبرة</b>.')}</${Def}>
          ${p('Lecture 2 says this for systems development. The class book: a <b>long-term arrangement</b> to contract for services with an outside organization that has the expertise. <b>Offshore</b> outsourcing: that organization is in another country.', 'المحاضرة 2 قالته عن الـ systems development. وكتاب المادة: <b>اتفاق طويل المدى</b> مع جهة بره عندها الخبرة. ولو الجهة دي في بلد تانية اسمه <b>offshore</b>.')}
          <${Two} a=${[t('Benefits', 'مميزات'), t('focus on the core business<br>experts do it better, faster, cheaper', 'تركيز على الشغل الأساسي<br>الخبراء أحسن وأسرع وأرخص')]} b=${[t('Risks ‡', 'عيوب ‡'), t('less control<br>less flexibility<br>loss of in-house knowledge', 'تحكم أقل<br>مرونة أقل<br>الخبرة بتضيع من جوه')]} />
          <${Grow} />
          <${Box} kind="watch">${S('It is an <b>option</b>, not a rule. "System development projects should <b>always</b> be outsourced" is <b>False</b> (Exam 2024/25; you will find it with the questions of Lecture 2).', 'ده <b>اختيار</b> مش قاعدة. جملة إن المشاريع لازم <b>دايمًا</b> (always) تتعمل outsourcing إجابتها <b>False</b> في امتحان <bdi dir="ltr">2024/25</bdi>، وهتلاقيها مع أسئلة المحاضرة 2.')}</${Box}>`, t('Outsourcing and friends', 'الـ outsourcing وإخواته')),

        page(html`
          <${H2}>${t('Two more words', 'كلمتين كمان')}</${H2}>
          <${Def}>${X('<b>On-demand computing</b> (on-demand business, <b>utility computing</b>): contracting for computer resources so that the company can <b>respond quickly as its need for them varies</b> ‡.', 'الـ <b>on-demand computing</b> واسمه كمان <b>utility computing</b>: نتعاقد على موارد كمبيوتر <b>تزيد وتقل بسرعة حسب الاحتياج</b> ‡.')}</${Def}>
          <${Hand}>${t('you pay for what you use, as with electricity ‡', 'بتدفع على قد استخدامك زي الكهربا ‡')}</${Hand}>
          <${Def}>${X('<b>Downsizing</b> (<b>rightsizing</b>): <b>reducing the number of employees</b> to cut costs.', 'الـ <b>downsizing</b> واسمه كمان <b>rightsizing</b>: <b>تقليل عدد الموظفين</b> عشان التكلفة تقل.')}</${Def}>
          <${Hand}>${t('side effects can be: lower quality, low morale', 'ممكن الجودة تقل والناس تحبط')}</${Hand}>
          <${Grow} />
          <${Talk} who="mgr">${X('So "utility" is the electricity one, and "rightsizing" is the sad one?', 'يعني utility دي بتاعة الكهربا، و rightsizing دي الزعلانة؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('That is one way to remember it!', 'طريقة حلوة تفتكرهم بيها!')}</${Talk}>`),

        page(html`<${Fig} name="is-four-words" head=${t('Work, power, jobs, process', 'الشغل والقدرة والوظايف والطريقة')} />`),

        page(html`
          <${H2}>${t('Name it (4 situations, ours)', 'سمّيها (4 مواقف من عندنا)')}</${H2}>
          <${PickGame} id="wd" opts=${WORDS} scn=${WSCN} ask=${t('What moved: the work, the computer power, the jobs, or the process?', 'إيه اللي اتغيّر: الشغل ولا قدرة الكمبيوتر ولا الوظايف ولا الطريقة؟')} />`),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-pay', /specialized firm run its payroll/)}<${Gap} h=${10} />${pq('p-wk', /suggest one small improvement/)}</${Box}>`),

        page(html`
          <${H1}>${t('Competitive advantage', 'الميزة التنافسية')}</${H1}>
          <${Def}>${X('A <b>long-term, significant benefit</b> to a company <b>over its competitors</b>.', '<b>ميزة كبيرة وطويلة المدى</b> للشركة <b>على المنافسين</b>. اسمها competitive advantage.<span class="ltr">"a long-term, significant benefit to a company over its competitors"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('long-term + significant + over competitors', 'طويلة المدى + كبيرة + على المنافسين')}</${Hand}>
          ${p('<b>Through an IS (Summer 2026/27):</b> improving customer service and reducing costs.', '<b>المثال بالـ IS</b> في Summer <bdi dir="ltr">2026/27</bdi>: خدمة عملاء أحسن وتكلفة أقل.')}
          ${p('<b>Lecture 7 adds:</b> <b>proprietary software</b> can give it, by providing services or solving problems in a <b>unique manner</b>.', '<b>المحاضرة 7 بتزوّد:</b> الـ <b>proprietary software</b> ممكن يديها، لأنه بيقدم خدمة أو يحل مشكلة <b>بطريقة مش عند غيرك</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('Delays, less communication between departments and more paperwork are the <b>opposite</b>. And a system can be <b>copied</b>, so the company must keep improving it ‡.', 'التأخير وقلة التواصل بين الأقسام والورق الزيادة <b>عكس</b> الميزة. والنظام ممكن <b>يتقلد</b>، فلازم الشركة تفضل تحسّنه ‡.')}</${Box}>`, t('Competitive advantage', 'الميزة التنافسية')),

        page(html`<${Box} kind="exam">${mq('e-ca', /example of a competitive advantage/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-can', /can provide organizations with a competitive/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-disc', /short discount/)}</${Box}>`),

        page(html`
          <${H2}>${t('What influences it?', 'إيه اللي بيأثر عليها؟')}</${H2}>
          ${p("The students' list has three factors:", 'لستة الطلبة فيها تلات عوامل:')}
          <${OL} items=${A ? ['المنافسة بين الموجودين: <b>competitive rivalry</b>', 'الداخلين الجداد: <b>threat of new entrants</b>', 'قوة العملاء: <b>bargaining power of customers</b>'] : ['competitive <b>rivalry</b>', 'threat of <b>new entrants</b>', 'bargaining power of <b>customers</b>']} />
          ${p("<b>Porter's five forces</b> model adds two ‡:", 'موديل <b>Porter</b> بيكمّلهم خمسة ‡:')}
          <${UL} items=${A ? ['البدايل: threat of <b>substitute</b> products and services ‡', 'قوة الموردين: bargaining power of <b>suppliers</b> ‡'] : ['threat of <b>substitute</b> products and services ‡', 'bargaining power of <b>suppliers</b> ‡']} />
          <${Grow} />
          <${Hand} red=${true}>${t('In the exam: write all five, and start with the three of the list.', 'في الامتحان: اكتب الخمسة، وابدأ بالتلاتة بتوع اللستة.')}</${Hand}>
          <${Box} kind="brain">${S('Rivalry is between companies that are <b>already</b> in the market. So who are the "new entrants"?', 'المنافسة (rivalry) بين شركات <b>موجودة أصلًا</b> في السوق. طب مين الـ new entrants؟')}</${Box}>`),

        page(html`<${Fig} name="is-five-forces" head=${t('Five sides push on you', 'خمس جهات بتضغط عليك')} />`),

        page(html`
          <${H2}>${t('A sweets shop under pressure (ours)', 'محل حلويات تحت الضغط (من عندنا)')}</${H2}>
          <${PickGame} id="fo" opts=${FORCES} scn=${FSCN} ask=${t('Who is pushing on your shop?', 'مين اللي بيضغط على محلك؟')} />`),

        page(html`
          <${H2}>${t('Six ways to get ahead ‡', 'ست طرق عشان تسبق ‡')}</${H2}>
          <${TB} cols="1.05fr 1fr" head=${true} rows=${[[t('Strategy ‡', 'الاستراتيجية ‡'), t('Meaning', 'المعنى')], ['Cost leadership', t('the lowest cost', 'أقل تكلفة')], ['Differentiation', t('a different product', 'منتج مختلف')], ['Niche strategy', t('one small market', 'سوق صغير محدد')], ['Altering the industry structure', t('such as alliances', 'تغيير شكل السوق، زي التحالفات')], ['Creating new products and services', t('something new', 'حاجات جديدة')], ['Improving existing ones', t('make what you have better', 'تحسين الموجود')]]} />
          <${Grow} />
          <${Talk} who="mgr">${X('Our phones are the cheapest in the whole market.', 'موبايلاتنا الأرخص في السوق كله.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('That is <b>cost leadership</b>. If you served one small market only, it would be a <b>niche</b> ‡.', 'دي <b>cost leadership</b>. ولو كنت بتخدم سوق صغير بس، كانت تبقى <b>niche</b> ‡.')}</${Talk}>`, t('Strategies', 'الاستراتيجيات')),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-list', /Which group contains only factors/)}<${Gap} h=${8} />${pq('p-hos', /Employees of a hospital/)}</${Box}>`),

        page(html`
          <${H1}>${t('Was it worth the money? ‡', 'النظام كان يستاهل؟ ‡')}</${H1}>
          ${p('<b>Productivity ‡:</b> the output achieved divided by the input required.', 'الـ <b>productivity</b> ‡: الناتج مقسوم على المدخل المطلوب.')}
          <${Eq} s="Productivity = (<b>Output</b> / <b>Input</b>) × 100%" />
          ${p('<b>Return on investment (ROI) ‡:</b> additional profits or benefits as a percentage of the investment in IS technology.', 'الـ <b>ROI</b> ‡: الأرباح أو الفوايد الإضافية كنسبة من اللي اتصرف على تكنولوجيا الـ IS.')}
          <${Eq} s="ROI = (<b>Additional profit</b> / <b>Investment</b>) × 100%" />
          ${p('<b>Total cost of ownership (TCO) ‡:</b> the sum of <b>all costs over the life</b> of the system, not only the price: hardware, software, support, training.', 'الـ <b>TCO</b> ‡: مجموع <b>كل التكاليف طول عمر</b> النظام، مش السعر بس: أجهزة وبرامج ودعم وتدريب.')}
          <${Eq} s="TCO = sum of <b>all</b> costs over the life" />
          <${Grow} />
          ${p('<b>Other measures ‡:</b> growth in earnings, market share, customer awareness and satisfaction.', '<b>مقاييس تانية ‡:</b> زيادة الأرباح، والحصة في السوق، ومعرفة العملاء بالشركة ورضاهم.')}`, t('Measuring the value', 'قياس القيمة')),

        page(html`<${Fig} name="is-measures" head=${t('Move the numbers', 'غيّر الأرقام')} />`),

        page(html`
          <${H2}>${t('Pencil time: three sums', 'امسك القلم: تلات مسائل')}</${H2}>
          ${p('<b>1.</b> A consultant is paid for 40 hours a week and bills 30 of them. Productivity?', '<b>الأولى:</b> استشاري بياخد أجر 40 ساعة في الأسبوع، و 30 منهم محسوبين على العملاء. الـ productivity كام؟')}
          <${Reveal} id="c1"><${Eq} s="30 / 40 × 100% = <b>75%</b>" /></${Reveal}>
          ${p('<b>2.</b> A system costs 200,000 and brings 30,000 additional profit. ROI?', '<b>التانية:</b> نظام بـ 200,000 جاب ربح إضافي 30,000. الـ ROI كام؟')}
          <${Reveal} id="c2"><${Eq} s="30,000 / 200,000 × 100% = <b>15%</b>" /></${Reveal}>
          ${p('<b>3.</b> Purchase 50,000, training 10,000, support 8,000 a year for 5 years. TCO?', '<b>التالتة:</b> شراء 50,000 وتدريب 10,000 ودعم 8,000 في السنة لمدة 5 سنين. الـ TCO كام؟')}
          <${Reveal} id="c3"><${Eq} s="8,000 × 5 = 40,000<br>50,000 + 10,000 + 40,000 = <b>100,000</b>" /></${Reveal}>
          <${Grow} />
          <${Box} kind="watch">${S('Do not flip the division: 40 / 30 is wrong. And do not add the support <b>once</b>: multiply it by the years.', 'متقلبش القسمة: <bdi dir="ltr">40 / 30</bdi> غلط. ومتجمعش الدعم <b>مرة واحدة</b>: اضربه في عدد السنين.')}</${Box}>`),

        page(html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-roi', /cost 80,000/)}<${Gap} h=${8} />${pq('p-bak', /small bakery uses/)}</${Box}>`),

        page(html`
          <${H2}>${t('Who works in the IS department?', 'مين شغال في قسم الـ IS؟')}</${H2}>
          ${p('Three main functions (Figure 2.14):', 'تلات وظايف أساسية للقسم (Figure 2.14):')}
          <${OL} items=${A ? ['تشغيل الأجهزة: <b>operations</b>', 'بناء النظم وصيانتها: <b>systems development</b>', 'مساعدة المستخدمين وتدريبهم والاهتمام بالداتا: <b>support</b>'] : ['<b>Operations:</b> running the equipment', '<b>Systems development:</b> building and maintaining systems', '<b>Support:</b> helping and training users, looking after the data']} />
          <${Match} id="jobs" left=${['CIO', 'Systems analyst', 'Programmer', 'DBA', 'LAN administrator']} right=${A ? ['بيكتب البرامج', 'مسؤول عن الشبكة المحلية', 'بيستخدم ناس وأجهزة القسم عشان المؤسسة توصل لأهدافها', 'مسؤول عن الـ databases', 'بيدرس الاحتياجات ويصمم النظم'] : ['writes the programs', 'sets up and manages the local network', "uses the department's equipment and personnel to help the organization attain its goals", 'looks after the databases', 'studies the needs and designs systems']} answer=${[2, 4, 0, 3, 1]} />`, t('Careers', 'الوظايف')),

        page(html`<${Dumb} qa=${A ? [
            ['لو الـ supply chain جت مكان الـ value chain في سؤال الخمس أنشطة، أختار إيه؟', 'اختار <b>True</b>. كتاب المادة بيعتبرها value chain أساسية.'], ['الـ procurement من الخمسة؟', 'لأ. دي نشاط <b>مساعد</b>.'], ['خصم أسبوع زوّد المبيعات، دي ميزة تنافسية؟', 'لأ. التعريف بيقول <b>طويلة المدى</b>.'], ['هو الـ reengineering معناه نمشّي موظفين؟', 'لأ. ده <b>downsizing</b>. الـ reengineering بيغيّر طريقة الشغل.'], ['سعر الشراء مش كفاية؟', 'لأ. الـ <b>TCO</b> فيه الدعم والتدريب كمان ‡.'], ['يعني إيه CIO و DBA؟', 'اختصار <bdi dir="ltr">chief information officer</bdi> و <bdi dir="ltr">database administrator</bdi>.']
          ] : [
            ['If the five activities say "supply chain" and not "value chain", what do I answer?', '<b>True.</b> The class book calls the supply chain a key value chain.'], ['Is procurement one of the five?', 'No. It is a <b>support</b> activity.'], ['A one-week discount raised our sales. A competitive advantage?', 'No. The definition says <b>long-term</b>.'], ['Does reengineering mean cutting jobs?', 'No, that is <b>downsizing</b>. Reengineering changes the process.'], ['Is the purchase price not enough?', 'No. The <b>TCO</b> adds support and training too ‡.'], ['What do CIO and DBA stand for?', '<b>Chief information officer</b> and <b>database administrator</b>.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'المؤسسات <b>بكل الأحجام</b> بتستخدم الـ IS عشان تحسّن شغلها.', 'الـ value chain: أنشطة بتحوّل inputs لـ outputs والقيمة <b>بتزيد</b>.', 'الخمسة: استلام، وتصنيع، وتوصيل، وبيع، وخدمة.', 'الـ SCM: <b>تمن مربعات</b> بأسهم من الخامات لخدمة العميل.', 'الـ culture: قيم ومعتقدات وسلوكيات <b>مشتركة</b> بتأثر على الـ IS.', 'الـ reengineering: تصميم <b>جذري</b> عشان التكلفة والجودة والسرعة والخدمة.', 'الـ outsourcing للشغل، والـ on-demand للقدرة ‡، والـ downsizing للوظايف.', 'الميزة التنافسية: كبيرة و <b>طويلة المدى</b> على المنافسين.', 'القوى: منافسة، وداخلين جداد، وعملاء، وبدايل ‡، وموردين ‡.', 'المقاييس ‡: الـ productivity والـ ROI والـ TCO.'
          ] : [
            'Organizations of <b>every size</b> use IS to improve business operations.', 'Value chain: activities transform inputs into outputs and the value is <b>increased</b>.', 'The five: inbound logistics, operations, outbound logistics, marketing and sales, service.', 'SCM: <b>eight boxes</b> with arrows, from raw materials to customer service.', 'Culture: <b>shared</b> values, beliefs and behaviors that influence the IS.', 'Reengineering: <b>radical redesign</b> for cost, quality, speed and service.', 'Outsourcing moves work, on-demand rents computer power ‡, downsizing cuts jobs.', 'Competitive advantage: <b>long-term</b>, significant, over competitors.', 'Forces: rivalry, new entrants, customers, substitutes ‡, suppliers ‡.', 'Measures ‡: productivity, ROI, TCO.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You added value to your input', 'زوّدت القيمة خلاص')}</${H1}>
            <${P}>${t('No slides, and still ready for every question they asked.', 'من غير سلايدز، ومع كده جاهز لكل سؤال جه.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
