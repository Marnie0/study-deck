// Head First chapter for Introduction to Information Systems Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Chapter 1 part 2: the pyramid and the timeline, e-commerce, m-commerce and e-business, TPS, ERP, MIS, DSS, knowledge management, AI, virtual reality, multimedia,
// systems development, outsourcing and the five stages. Every fact comes from the lecture's notes; analogies and examples marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is2')) {
    const s = document.createElement('style'); s.id = 'hf-css-is2';
    s.textContent = `
.hfb .hf-is2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is2-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is2-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-is2-two p{ line-height:1.52; }
.hfb .hf-is2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i2; }
.hfb .hf-is2-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:i2; }
.hfb .hf-is2-ol li::before{ content:counter(i2); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is2-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-is2-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is2-tabs{ display:flex; gap:4px; }
.hfb .hf-is2-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is2-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is2-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-is2-pick{ display:grid; gap:4px; }
.hfb .hf-is2-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is2-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is2-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-is2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is2-tt .hf-opts{ display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.hfb .hf-is2-tree{ display:grid; grid-template-columns:repeat(3,1fr); gap:6px; }
.hfb .hf-is2-tree > div{ border:1.6px solid var(--hf-k); border-radius:8px; padding:7px 4px; text-align:center; font:700 13.5px/1.25 var(--body); color:var(--ink); background:var(--paper); }
.hfb .hf-is2-tree > div.top{ grid-column:1 / -1; justify-self:center; padding:7px 18px; background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
`;
    document.head.appendChild(s);
  }

  // one situation at a time, pick the right name (our own situations)
  function PickGame({ id, opts, scn, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scn[k], p = pick[k], right = scn.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is2-game hf-in">
      <div className="hf-is2-tabs" dir="ltr" role="group" aria-label="Situations">${scn.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Situation ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is2-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is2-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is2-fb">${p == null ? ask : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scn.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scn.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scn.length}</bdi></span>`}</div></div>`;
  }
  const SYS = ['TPS', 'MIS', 'ERP', 'DSS', 'KMS'];
  const SYSQ = [
    { a: 1, en: 'Every Sunday the marketing manager gets the same kind of sales report.', ar: 'كل يوم حد مدير التسويق بيوصله نفس نوع تقرير المبيعات.', w: 'routine information to managers is the MIS.', wa: 'معلومات روتينية للمديرين يبقى MIS.' },
    { a: 0, en: 'The cashier scans the items, and the sale is recorded.', ar: 'الكاشير عمل scan للحاجات، والبيعة اتسجلت.', w: 'recording a completed transaction is the TPS.', wa: 'تسجيل معاملة خلصت يبقى TPS.' },
    { a: 3, en: '"What if the rent goes up by 5,000? Do we still open the branch?"', ar: 'سؤال المدير: لو الإيجار زاد 5000، برضه نفتح الفرع؟', w: 'one specific problem and a model to try: the DSS.', wa: 'مشكلة معينة و model بنجربه يبقى DSS.' },
    { a: 2, en: 'Sales, accounting, inventory and human resources of all the branches work through one connected system.', ar: 'المبيعات والحسابات والمخزن والموارد البشرية في كل الفروع شغالين على نظام واحد متوصل.', w: 'integrated programs for the entire organization are the ERP.', wa: 'برامج متكاملة للمؤسسة كلها يبقى ERP.' },
    { a: 4, en: 'A new employee searches the solutions that experienced employees wrote before they left.', ar: 'موظف جديد بيدوّر في الحلول اللي كتبها الموظفين الخبرة قبل ما يمشوا.', w: 'storing and sharing knowledge and experience is the KMS.', wa: 'تخزين ومشاركة المعرفة والخبرة يبقى KMS.' }
  ];
  const STG = ['1. Investigation', '2. Analysis', '3. Design', '4. Implementation', '5. Maintenance and review'];
  const STGQ = [
    { a: 2, en: 'The team plans the screens, the database and the booking rules.', ar: 'الفريق بيخطط الشاشات والـ database وقواعد الحجز.', w: 'how the new system will work is design.', wa: 'النظام الجديد هيشتغل إزاي يبقى design.' },
    { a: 1, en: 'They find that the paper book allows two bookings at the same time.', ar: 'اكتشفوا إن الدفتر بيسمح بحجزين في نفس الميعاد.', w: 'a problem of the existing system is found in analysis.', wa: 'مشكلة في النظام الموجود يبقى analysis.' },
    { a: 4, en: 'After three months they add SMS reminders, because patients ask for them.', ar: 'بعد تلات شهور ضافوا رسايل تذكير عشان المرضى طلبوها.', w: 'modifying for changing needs is maintenance and review.', wa: 'تعديل عشان الاحتياجات اتغيرت يبقى maintenance and review.' },
    { a: 0, en: 'Patients wait too long. Is online booking an opportunity for us?', ar: 'المرضى بيستنوا كتير. هل الحجز أونلاين فرصة لينا؟', w: 'understanding the problem or opportunity is investigation.', wa: 'فهم المشكلة أو الفرصة يبقى investigation.' },
    { a: 3, en: 'They buy the computers, install the program and start using it.', ar: 'اشتروا الأجهزة، ونزّلوا البرنامج، وبدأوا يستخدموه.', w: 'acquire, assemble, put into operation: implementation.', wa: 'نجيب ونركب ونشغل يبقى implementation.' }
  ];

  // tap the five stages in the order of the figure
  const BOX = ['Systems investigation', 'Systems analysis', 'Systems design', 'Systems implementation', 'Systems maintenance and review'], SHOWN = [3, 1, 4, 0, 2];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 5, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is2-game hf-in">
      <div className="hf-is2-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${BOX[j]}</button>`; })}</div>
      <p className="hf-is2-fb">${!full ? (ar ? 'اضغط على المراحل بالترتيب. لو غلطت اضغط على المرحلة تاني.' : 'Tap the stages in order. Tap one again to take it back.') : good ? (ar ? 'تمام! ومتنساش الأسهم الراجعة على الشمال.' : 'Exactly. And do not forget the return arrows on the left.') : (ar ? 'مش مظبوط. افهم المشكلة، وبعدها النظام الموجود، وبعدها خطط الجديد.' : 'Not quite. Understand the problem, then study the existing system, then plan the new one.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  // an exam table of terms: one definition at a time, each one is the doctors' own question
  function TermTable({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0);
    return html`<div className="hf-is2-tt"><div className="hf-is2-tabs" dir="ltr" role="group" aria-label="Definitions">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)} aria-label=${'Definition ' + (j + 1)}>${j + 1}</button>`)}<button onClick=${() => setK(Math.min(items.length - 1, k + 1))} disabled=${k === items.length - 1}>${ar ? 'اللي بعده' : 'Next'}</button></div>
      <div key=${k} style=${{ marginTop: '6px' }}>${items[k]}</div></div>`;
  }

  H.chapters.is[2] = {
    title: 'Business Information Systems and Systems Development', kicker: 'Chapter 2', run: 'business information systems',
    ar: { title: 'أنظمة المعلومات في الشغل وتطوير الأنظمة', kicker: 'الفصل 2', run: 'أنظمة المعلومات في الشغل' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[2]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-is2-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head }) => html`<div className="hf-is2-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is2-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Q = s => '<span class="ltr">"' + s + '"</span>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your phone company sends you a bill, a manager there reads a monthly report, and another one asks "should we open a new branch?". Is that one system, or three?', 'شركة الموبايل بتبعتلك فاتورة، ومدير فيها بيقرا تقرير شهري، ومدير تاني بيسأل "نفتح فرع جديد؟". ده نظام واحد ولا تلاتة؟')}</${Box}>
          <${P} small=${true}>${X('Last lecture: input, processing, output, feedback. This lecture gives the systems their <b>names</b>, then shows how they are <b>built</b>. In the doctors\' slides it is the second part of Chapter 1.', 'المحاضرة اللي فاتت كانت input و processing و output و feedback. المرة دي هنعرف <b>أسامي</b> الأنظمة، وبعدها <b>بتتعمل إزاي</b>. وده الجزء التاني من Chapter 1 في سلايدز الدكاترة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are not from the slides. The mark ‡ means: true, but the slides do not say it.', 'الأمثلة المكتوب عليها "من عندنا" مش من السلايدز. وعلامة ‡ معناها: معلومة صح بس مش مكتوبة في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>Business IS` : html`Chapter two<br/>Business IS`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Company, Many Systems', 'شركة واحدة وأنظمة كتير')}</${H1}></div>
          <${Talk} who="mgr">${X('Just buy me one computer program that does everything!', 'هاتولي برنامج واحد يعمل كل حاجة وخلاص!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Everything? <b>Record</b> the sales, <b>report</b> them, or help you <b>decide</b>?', 'كل حاجة يعني إيه؟ <b>يسجّل</b> المبيعات، ولا <b>يعمل تقارير</b>، ولا يساعدك <b>تقرر</b>؟')}</${Talk}>
          <${P}>${X('In this chapter: <b>e-commerce</b> and <b>e-business</b>, then <b>TPS, ERP, MIS, DSS</b>, then the <b>specialized</b> systems, and the <b>five stages</b> of systems development.', 'في الفصل ده: الـ <b>e-⁠commerce</b> والـ <b>e-⁠business</b>، وبعدهم الـ <b>TPS</b> والـ <b>ERP</b> والـ <b>MIS</b> والـ <b>DSS</b>، وبعدهم الأنظمة <b>المتخصصة</b>، و <b>المراحل الخمسة</b> لتطوير الأنظمة.')}</${P}>`, t('The map of the systems', 'خريطة الأنظمة')),

        page(html`
          <${H1}>${t('Who is in the family?', 'مين في العيلة؟')}</${H1}>
          <${P} small=${true}>${X('The <b>most common types</b> of information systems in business are designed for:', 'أشهر أنواع أنظمة المعلومات في الشغل معمولة عشان:')}</${P}>
          <${UL} items=${A ? ['<b>التجارة الإلكترونية والموبايل</b>', '<b>تسجيل المعاملات</b> (transaction processing)', '<b>معلومات الإدارة</b> (management information)', '<b>دعم القرار</b> (decision support)'] : ['<b>electronic and mobile commerce</b>', '<b>transaction processing</b>', '<b>management information</b>', '<b>decision support</b>']} />
          <${P} small=${true}>${X('Some organizations also employ <b>special-purpose systems</b>, such as <b>virtual reality</b>, that not every organization uses.', 'وفيه مؤسسات بتستخدم كمان <b>أنظمة لأغراض خاصة</b> زي الـ <b>virtual reality</b>، ومش كل مؤسسة بتستخدمها.')}</${P}>
          <${Box} kind="watch">${S('TPS, MIS, DSS and KMS all open with the same words: "organized collection of <b>people, procedures, software, databases, and devices</b>". Learn the <b>ending</b>. Only the <b>ERP</b> opens differently: "a set of integrated programs".', 'تعريفات الـ TPS والـ MIS والـ DSS والـ KMS بتبدأ بنفس الجملة.<span class="ltr">"organized collection of people, procedures, software, databases, and devices"</span>فاحفظ <b>آخر</b> التعريف. والـ <b>ERP</b> بس اللي بدايته مختلفة.')}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('Same opening, different ending!', 'نفس البداية، والنهاية مختلفة!')}</${Hand}>`),

        page(html`<${Fig} name="is-pyramid" head=${t('Three levels, one pyramid', 'هرم واحد وتلات مستويات')} />`),

        page(html`<${Fig} name="is-timeline" head=${t('Figure 1.6: who came first?', 'شكل 1.6: مين ظهر الأول؟')} />
          <${P} small=${true}>${X('The slide numbers the <b>pyramid</b> Figure 1.5, the same number as the feedback figure of Lecture 1 ‡. So call it by its title.', 'السلايد مرقّمة <b>الهرم</b> بشكل 1.5، ونفس الرقم على رسمة الـ feedback في المحاضرة الأولى ‡. فسمّيه باسمه مش برقمه.')}</${P}>
          <${Hand}>${t('Our trick: first we record, then report, then decide.', 'حيلة من عندنا: سجّل، وبعدين اعمل تقرير، وبعدين قرّر.')}</${Hand}>`),

        page(html`
          <${H1}>${t('E-commerce: a deal online', 'الـ e-⁠commerce')}</${H1}>
          <${Def}>${X('<b>E-commerce:</b> any business transaction <b>executed electronically</b> between parties.', 'الـ <b>e-⁠commerce</b>: أي معاملة تجارية <b>بتتنفذ إلكترونيًا</b> بين أطراف.<span class="ltr">"any business transaction executed electronically"</span>')}</${Def}>
          <${P} small=${true}>${X('The slide lists <b>five</b> cases. Three have short names:', 'السلايد فيها <b>خمس</b> حالات، وتلاتة منهم ليهم اختصار:')}</${P}>
          <${TB} cols="1.5fr 1fr" head=${true} rows=${[[t('Between', 'بين مين'), t('Name', 'الاسم')], [t('Companies', 'شركات وبعض'), '<bdi dir="ltr">B2B</bdi>'], [t('Companies and consumers', 'شركات ومستهلكين'), '<bdi dir="ltr">B2C</bdi>'], [t('Consumers and other consumers', 'مستهلكين وبعض'), '<bdi dir="ltr">C2C</bdi>'], [t('Business and the public sector', 'شركات والقطاع الحكومي'), t('no short name', 'من غير اختصار')], [t('Consumers and the public sector', 'مستهلكين والقطاع الحكومي'), t('no short name', 'من غير اختصار')]]} />
          <${Grow} />
          <${Box} kind="watch">${S('A person sells to a person on a big company\'s website: it is still <b>C2C</b>. Ask who <b>sells</b> and who <b>buys</b>, not whose website it is.', 'اسأل مين <b>البايع</b> ومين <b>المشتري</b>، مش الموقع بتاع مين.')}</${Box}>`, t('E-commerce', 'الـ E-⁠commerce')),

        page(html`<${Fig} name="is-ecommerce" head=${t('Try all five cases', 'جرّب الخمس حالات')} />`),

        page(html`
          <${H2}>${t('Sharpen your pencil', 'امسك القلم')}</${H2}>
          <${P} small=${true}>${t('Which case is each deal? (our own examples)', 'كل صفقة تبع أنهي حالة؟ (أمثلة من عندنا)')}</${P}>
          <${Sort} id="ec" bins=${[['B2B', 'B2B'], ['B2C', 'B2C'], ['C2C', 'C2C'], ['Gov', t('public sector', 'قطاع حكومي')]]} items=${A ? [
            ['مصنع بيطلب كاوتش من شركة كاوتش أونلاين', 0], ['بتجدد رخصتك على موقع حكومي', 3], ['بتشتري جزمة من موقع المحل', 1], ['بتبيع عجلتك لشخص على موقع إعلانات', 2], ['شركة بتدفع ضرايبها أونلاين', 3], ['مطعم بيطلب دقيق من موقع المطحنة', 0]
          ] : [
            ['A factory orders tires from a tire company online', 0], ['You renew your driving licence on a government website', 3], ["You buy shoes from a store's website", 1], ['You sell your bicycle to a person on a marketplace', 2], ['A company pays its taxes online', 3], ["A restaurant orders flour on the mill's website", 0]
          ]} />`),

        page(html`
          <${H2}>${t('The long definition', 'التعريف الطويل')}</${H2}>
          <${P} small=${true}>${X('The sheet has a longer sentence, and exams copy it <b>word for word</b>:', 'الشيت فيه جملة أطول، والامتحانات بتنقلها <b>بالنص</b>:')}</${P}>
          <${Def}>${X('E-commerce involves the <b>exchange of money for goods and services over electronic networks</b>, and it encompasses many of an organization\'s <b>outward-facing processes</b> such as sales, marketing, order taking, delivery, procurement of goods and services, and customer service that touch customers, suppliers, and other business partners.', 'الـ e-⁠commerce هو <b>تبادل فلوس مقابل سلع وخدمات على شبكات إلكترونية</b>، وبيغطي العمليات اللي <b>بتواجه بره المؤسسة</b> (outward-facing): البيع والتسويق وأخذ الطلبات والتوصيل وشراء السلع والخدمات وخدمة العملاء، مع العملاء والموردين وشركاء الشغل التانيين.')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('money + electronic networks + outward-facing', 'فلوس + شبكات إلكترونية + بيواجه بره')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch">${S('E-commerce can <b>enhance a company\'s stock prices and market value</b>. That is a <b>benefit</b>, not the definition. Do not write it alone when they ask you to define e-commerce.', 'الـ e-⁠commerce ممكن <b>يزوّد سعر السهم وقيمة الشركة في السوق</b>. دي <b>فايدة</b> مش تعريف، فمتكتبهاش لوحدها.')}</${Box}>`),

        page(html`
          <${H2}>${t('And when you use your phone?', 'ولو من الموبايل؟')}</${H2}>
          <${Def}>${X('<b>Mobile commerce (m-commerce):</b> the use of <b>mobile, wireless devices</b> to place orders and conduct business.', 'الـ <b>m-⁠commerce</b>: استخدام <b>أجهزة موبايل لاسلكية</b> عشان تعمل طلبات وتخلّص شغل تجاري.<span class="ltr">"the use of mobile, wireless devices to place orders and conduct business"</span>')}</${Def}>
          <${Talk} who="cust">${X('So I ordered dinner from the bus. Was that m-commerce?', 'يعني أنا طلبت العشا وأنا في الأتوبيس، ده m-commerce؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Yes. A wireless device, and an order was placed.', 'أيوه. جهاز لاسلكي، وطلب اتعمل.')}</${Talk}>
          <${Grow} />
          <${Box} kind="brain">${S('You ordered from a wired desktop computer at home, on the shop\'s website. Is it still e-commerce? Is it m-commerce?', 'طلبت من موقع المحل وإنت قاعد على كمبيوتر مكتب في البيت. ده e-commerce؟ طب و m-commerce؟')}
            <${Reveal} id="desk"><${Hand}>${t('E-commerce: yes. M-commerce needs a mobile, wireless device.', 'أيوه e-commerce. بس الـ m-⁠commerce محتاج جهاز موبايل لاسلكي.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-long', /^Involves the exchange of money for goods and services over electronic networks, and it encompasses/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-mean', /What does E-Commerce mean/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-stock', /enhance a company's stock prices/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-c2c', /sells a used computer to another consumer/)}</${Box}>
          <${Grow} />
          <${Talk} who="cust">${X('But the marketplace belongs to a <b>company</b>!', 'بس موقع البيع ده بتاع <b>شركة</b>!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('It only <b>hosts</b> the deal. The seller and the buyer are both people.', 'هي <b>مستضيفة</b> الصفقة بس. البايع والمشتري الاتنين أشخاص.')}</${Talk}>`),

        page(html`
          <${H1}>${t('E-business: the whole house', 'الـ e-⁠business: البيت كله')}</${H1}>
          <${Def}>${X('<b>Electronic business (e-business)</b> uses information systems and the Internet to perform <b>all business-related tasks and functions</b>.', 'الـ <b>e-⁠business</b> بيستخدم أنظمة المعلومات والإنترنت عشان يعمل <b>كل</b> مهام ووظايف الشغل.<span class="ltr">"uses information systems and the Internet to perform all business-related tasks and functions"</span>')}</${Def}>
          <${P} small=${true}>${X('It <b>goes beyond e-commerce</b>. It includes activities such as <b>accounting, finance, marketing, manufacturing, and human resources</b>.', 'وهو <b>أوسع من الـ e-⁠commerce</b>. بيدخل فيه <b>الحسابات والتمويل والتسويق والتصنيع والموارد البشرية</b>.')}</${P}>
          <${P} small=${true}>${X('<b>E-procurement</b> is buying what the organization needs from its suppliers electronically ‡.', 'والـ <b>e-⁠procurement</b> يعني المؤسسة تشتري احتياجاتها من الموردين إلكترونيًا ‡.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Our picture: e-commerce is the shop window. E-business is the whole building.', 'تشبيه من عندنا: الـ e-⁠commerce هو فاترينة المحل، والـ e-⁠business هو المبنى كله.')}</${Hand}>`, t('E-business', 'الـ E-⁠business')),

        page(html`<${Fig} name="is-ebusiness" head=${t('Now draw it with me', 'ارسمها معايا')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: E-commerce and E-business. Who is bigger?', 'الليلة: الـ E-⁠commerce والـ E-⁠business. مين الأكبر؟')} />
          <${Chat} names=${['E-commerce', 'E-business']} lines=${A ? [
            [0, 'أنا اللي بجيب الفلوس! كل بيعة على الموقع بتعدّي عليّا.'], [1, 'تمام، وأنا بحبك. بس إنت <b>جزء مني</b>.'],
            [0, 'جزء؟! أنا بيع وتسويق وتوصيل وشراء وخدمة عملاء.'], [1, 'كل دول <b>بيواجهوا بره</b>. مين بيعمل الحسابات والمرتبات؟ ومين بيدير المصنع؟'],
            [0, 'مش أنا... أنا آخري العملاء والموردين والشركاء.'], [1, 'وأنا <b>كل</b> وظايف الشغل، جوه وبره، بأنظمة المعلومات والإنترنت.']
          ] : [
            [0, 'I bring the money! Every sale on the website passes through me.'], [1, 'True, and I love you for it. But you are <b>one part</b> of me.'],
            [0, 'A part?! I do sales, marketing, delivery, procurement, customer service.'], [1, 'All of that <b>faces outward</b>. Who does the accounts? Who runs the factory?'],
            [0, 'Not me. I stop at customers, suppliers and partners.'], [1, 'And I am <b>all</b> the tasks, outside and inside, through information systems and the Internet.']
          ]} />
          <${Grow} />
          <${Hand}>${t('(the chat is ours, the facts are the lecture\'s)', '(الدردشة من عندنا، والمعلومات من المحاضرة)')}</${Hand}>`),

        page(html`
          <${H2}>${t('Compare them in the exam', 'قارن بينهم في الامتحان')}</${H2}>
          <${P} small=${true}>${X('Written question, 4 marks, in <b>2023/24</b> and <b>2025/26</b>.', 'سؤال مقالي بـ 4 درجات، جه في <bdi dir="ltr">2023/24</bdi> و <bdi dir="ltr">2025/26</bdi>.')}</${P}>
          <${TB} cols="78px 1fr 1fr" head=${true} rows=${A ? [
            ['', 'E-commerce', 'E-business'], ['التعريف', 'أي معاملة تجارية بتتنفذ إلكترونيًا', 'أنظمة المعلومات والإنترنت في كل مهام ووظايف الشغل'], ['المدى', 'أضيق: معاملات، وفلوس مقابل سلع وخدمات', 'أوسع من الـ e-⁠commerce'], ['بيواجه', 'بره: عملاء وموردين وشركاء', 'بره وجوه المؤسسة'], ['الأنشطة', 'بيع، تسويق، طلبات، توصيل، شراء، خدمة عملاء', 'كل دول ومعاهم حسابات وتمويل وتصنيع وموارد بشرية'], ['مثال', 'تشتري موبايل من محل أونلاين', 'المحل بيدير البيع والحسابات والمخزن والموظفين أونلاين']
          ] : [
            ['', 'E-commerce', 'E-business'], ['Definition', 'Any business transaction executed electronically', 'IS and the Internet for all business-related tasks and functions'], ['Scope', 'Narrower: transactions, money for goods and services', 'Broader: goes beyond e-commerce'], ['Faces', 'Outward: customers, suppliers, partners', 'Outward and inside'], ['Activities', 'Sales, marketing, order taking, delivery, procurement, customer service', 'All of these plus accounting, finance, manufacturing, human resources'], ['Example', 'Buying a phone from an online shop', 'The shop runs sales, accounts, stock and staff online']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('The key word for e-business is ALL.', 'كلمة السر في الـ e-⁠business هي ALL.')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('e-beyond', /E-business goes beyond/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-proc', /e-procurement is connected with/)}</${Box}>`),

        page(html`
          <${H1}>${t('TPS: the one who writes it down', 'الـ TPS: اللي بيكتب كل حاجة')}</${H1}>
          <${Def}>${X('<b>Transaction:</b> any <b>business-related exchange</b>, such as <b>payments to employees</b> and <b>sales to customers</b>.', 'الـ <b>transaction</b>: أي <b>تبادل ليه علاقة بالشغل</b>، زي <b>دفع مرتبات الموظفين</b> و <b>البيع للعملاء</b>.')}</${Def}>
          <${Def}>${X('<b>Transaction processing system (TPS):</b> an organized collection of people, procedures, software, databases, and devices used to <b>record completed business transactions</b>.', 'الـ <b>TPS</b>: مجموعة منظمة من ناس وإجراءات و software و databases وأجهزة، بنستخدمها عشان <b>نسجل المعاملات اللي خلصت</b>.<span class="ltr">"used to record completed business transactions"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('record + completed', 'تسجيل + خلصت')}</${Hand}>
          <${P} small=${true}>${X('It supports the <b>routine, daily</b> operations. It does not advise managers. But its recorded data is used <b>later</b> by the MIS.', 'بيخدم الشغل <b>اليومي الروتيني</b>، ومبينصحش المديرين. بس الداتا اللي سجلها بيستخدمها الـ MIS <b>بعد كده</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="table">${X('Sold. Paid. Written. Next, please!', 'اتباع. اندفع. اتكتب. اللي بعده!')}</${Talk}>`, t('TPS and ERP', 'الـ TPS والـ ERP')),

        page(html`<${Fig} name="is-payroll" head=${t('Figure 1.9: a payroll TPS', 'شكل 1.9: نظام مرتبات')} />`),

        page(html`<${Box} kind="exam">${mq('e-daily', /supports routine daily business transactions/)}<${Gap} h=${10} />${mq('e-pay', /A payroll system is an example of/)}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-later', /When a customer buys product/)}<${Gap} h=${10} />${mq('e-cust', /should record completed customer payments/)}</${Box}>`),

        page(html`
          <${H1}>${t('ERP: one system for the giant', 'الـ ERP: نظام واحد للعملاق')}</${H1}>
          <${Def}>${X('<b>Enterprise resource planning (ERP):</b> a <b>set of integrated programs</b> that <b>manages the vital business operations</b> for an <b>entire multisite, global organization</b>.', 'الـ <b>ERP</b>: <b>مجموعة برامج متكاملة</b> بتدير <b>العمليات الحيوية</b> <b>لمؤسسة كاملة ليها مواقع كتير حول العالم</b>.<span class="ltr">"a set of integrated programs that manages the vital business operations for an entire multisite, global organization"</span>')}</${Def}>
          <${P} small=${true}>${t('Three parts to write in the exam:', 'تلات أجزاء تكتبهم في الامتحان:')}</${P}>
          <${OL} items=${A ? ['مجموعة برامج <b>متكاملة</b>', 'بتدير <b>العمليات الحيوية</b>', 'لمؤسسة <b>كاملة</b> متعددة المواقع وعالمية'] : ['set of <b>integrated</b> programs', 'manages the <b>vital</b> business operations', 'for an <b>entire</b> multisite, global organization']} />
          <${Grow} />
          <${P} small=${true}>${X('So sales, accounting, inventory and human resources work through <b>one connected system</b>. TPS and ERP are taught together as <b>Enterprise Systems</b>, the base of the pyramid.', 'يعني المبيعات والحسابات والمخزن والموارد البشرية شغالين على <b>نظام واحد متوصل</b>. والـ TPS والـ ERP مع بعض تحت عنوان <b>Enterprise Systems</b>، قاعدة الهرم.')}</${P}>`),

        page(html`<${Box} kind="exam">${mq('e-erp', /connects its sales, accounting, inventory/)}</${Box}>
          <${Grow} />
          <${Talk} who="mgr">${X('Four departments, four programs. They never agree!', 'أربع أقسام بأربع برامج، وعمرهم ما اتفقوا!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Look for the word <b>connects</b>, or <b>integrated</b>. That is an ERP.', 'دوّر على كلمة <b>ربط</b> أو <b>متكاملة</b>. يبقى ERP.')}</${Talk}>`),

        page(html`
          <${H1}>${t('MIS: the one who reports', 'الـ MIS: بتاع التقارير')}</${H1}>
          <${Def}>${X('<b>Management information system (MIS):</b> an organized collection of people, procedures, software, databases, and devices that <b>provides routine information to managers and decision makers</b>.', 'الـ <b>MIS</b>: مجموعة منظمة من ناس وإجراءات و software و databases وأجهزة <b>بتدّي معلومات روتينية للمديرين ومتخذي القرار</b>.<span class="ltr">"provides routine information to managers and decision makers"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Our example:</b> the TPS records every sale of the month. The marketing MIS turns the records into a <b>monthly sales report</b> for the marketing manager.', '<b>مثال من عندنا:</b> الـ TPS سجّل كل بيعة في الشهر، والـ MIS بتاع التسويق حوّلهم <b>لتقرير مبيعات شهري</b> لمدير التسويق.')}</${P}>
          <${Talk} who="table">${X('I have 9,000 sales written down.', 'أنا عندي 9000 بيعة مكتوبين.')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('I need <b>one page</b>, every month.', 'وأنا عايز <b>صفحة واحدة</b> كل شهر.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${S('Sheet 1, C4 asks for this sentence. A student solution that goes around marks <b>ERP</b>. That is wrong: it is the <b>MIS</b> definition word for word.', 'سؤال C4 في شيت 1 بيسأل عن الجملة دي. فيه حل طلبة منتشر مختار <b>ERP</b> وده غلط، دي تعريف الـ <b>MIS</b> بالنص.')}</${Box}>`, t('MIS', 'الـ MIS')),

        page(html`<${Fig} name="is-mis" head=${t('Figure 1.10: where does the data come from?', 'شكل 1.10: الداتا جاية منين؟')} />`),

        page(html`<${Box} kind="exam">${mq('e-mis', /^An organized collection of people, procedures, software, databases, and devices that provides routine/)}</${Box}>
          <${Hand}>${t('Caption of the figure: functional MISs draw data from the TPS.', 'تعليق الرسمة: أنظمة الـ MIS بتسحب داتا من الـ TPS.')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('e-mis2', /main purpose of a Management Information System/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('routine TRANSACTIONS: TPS. Routine INFORMATION: MIS.', 'كلمة transactions يبقى TPS، وكلمة information يبقى MIS.')}</${Hand}>`),

        page(html`
          <${H2}>${t('TPS, MIS, ERP side by side', 'التلاتة جنب بعض')}</${H2}>
          <${P} small=${true}>${X('Written in the finals of <b>2022/23</b> and <b>2025/26</b>, and Sheet 1. Definitions first.', 'مقالي في <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2025/26</bdi>. التعريفات الأول.')}</${P}>
          <${TB} cols=${A ? '46px 1fr 1fr 1fr' : '62px 1fr 1fr 1fr'} head=${true} rows=${A ? [
            ['', 'TPS', 'MIS', 'ERP'], ['الغرض', 'يسجل اللي خلص', 'معلومات روتينية', 'العمليات الحيوية'], ['بيخدم', 'الشغل اليومي وموظفينه ‡', 'المديرين ومتخذي القرار', 'مؤسسة كاملة متعددة المواقع'], ['داخل', 'البيع والمرتبات', 'داتا الـ TPS من الـ database', 'داتا كل الأقسام ‡'], ['خارج', 'سجلات وشيكات', 'تقارير روتينية', 'صورة متكاملة ‡'], ['مثال', 'نظام المرتبات', 'تقرير مبيعات شهري', 'نظام واحد لكل الأقسام']
          ] : [
            ['', 'TPS', 'MIS', 'ERP'], ['Purpose', 'Record completed transactions', 'Provide routine information', 'Manage the vital operations'], ['Serves', 'Daily operations and their employees ‡', 'Managers and decision makers', 'The entire multisite, global organization'], ['Input', 'Sales, payments to employees', 'Data from the TPS through the common database', 'Data of all departments ‡'], ['Output', 'Records, paychecks', 'Routine reports', 'One integrated picture ‡'], ['Example', 'Payroll system', 'Monthly sales report', 'One system for sales, accounts, stock, staff']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('TPS records, MIS reports, ERP integrates.', 'الـ TPS بيسجل، والـ MIS بيعمل تقارير، والـ ERP بيربط.')}</${Hand}>`),

        page(html`
          <${H1}>${t('DSS: the one who helps you decide', 'الـ DSS: اللي بيساعدك تقرر')}</${H1}>
          <${Def}>${X('<b>Decision support system (DSS):</b> an organized collection of people, procedures, software, databases, and devices that <b>support problem-specific decision making</b>.', 'الـ <b>DSS</b>: مجموعة منظمة من ناس وإجراءات و software و databases وأجهزة <b>بتدعم القرار في مشكلة معينة</b>.<span class="ltr">"support problem-specific decision making"</span>')}</${Def}>
          <${P} small=${true}>${t('Its three components:', 'مكوناته تلاتة:')}</${P}>
          <${OL} items=${A ? ['الـ <b>model base</b>: مجموعة <b>models</b> بتساعد متخذ القرار أو المستخدم. والـ model حساب أو تمثيل للمشكلة، زي توقع الربح ‡.', 'الـ <b>database</b>: مجموعة <b>حقايق ومعلومات</b> بتساعد في القرار.', 'الـ <b>user interface</b> أو الـ <b>dialogue manager</b>: <b>أنظمة وإجراءات</b> بتخلي متخذ القرار وغيره <b>يتعامل</b> مع الـ DSS.'] : ['<b>Model base:</b> a collection of <b>models</b> used to support a decision maker or user. A model is a calculation or representation of the problem, such as a profit forecast ‡.', '<b>Database:</b> a collection of <b>facts and information</b> to assist in decision making.', '<b>User interface</b> or <b>dialogue manager:</b> <b>systems and procedures</b> that help decision makers and other users <b>interact</b> with the DSS.']} />
          <${Grow} />
          <${Box} kind="watch">${S('The DSS <b>supports</b> the decision. The <b>person</b> takes it. "Replaces the decision maker" is always wrong.', 'الـ DSS <b>بيدعم</b> القرار، و <b>الإنسان</b> هو اللي بياخده. أي اختيار بيقول إنه بيستبدله يبقى غلط.')}</${Box}>`, t('DSS', 'الـ DSS')),

        page(html`<${Fig} name="is-dss" head=${t('The diagram they ask for', 'الرسمة اللي بتتطلب')} />`),

        page(html`
          <${H2}>${t('How does it operate?', 'بيشتغل إزاي؟')}</${H2}>
          <${OL} items=${A ? ['متخذ القرار بيدخل <b>سؤال</b> عن مشكلة معينة من الـ <b>user interface</b>.', 'الـ <b>DBMS</b> بيجيب <b>الحقايق</b> من الـ database، ولو محتاج من database خارجية أو شبكات تانية.', 'الـ <b>MMS</b> بيشغّل <b>model</b> مناسب من الـ model base على الحقايق دي.', '<b>النتيجة</b> بترجع عن طريق الـ user interface.', 'المستخدم ممكن <b>يغيّر الفروض</b> ويجرب تاني، وبعدها <b>يقرر</b>.'] : ['The decision maker enters a <b>question</b> about a specific problem through the <b>user interface</b>.', 'The <b>DBMS</b> brings the needed <b>facts</b> from the database, and from an external database or other networks if needed.', 'The <b>MMS</b> runs a suitable <b>model</b> from the model base on these facts.', 'The <b>result</b> returns through the user interface.', 'The user may <b>change the assumptions</b>, try again, and then <b>decides</b>.']} />
          <${Hand}>${t('DBMS: data. MMS: models. Do not swap them.', 'الـ DBMS للداتا، والـ MMS للـ models. متبدلش بينهم.')}</${Hand}>
          <${Grow} />
          <${Box} kind="pencil">${S('Rent 20,000 pounds a month, profit per customer 50 pounds. How many customers a month cover the rent? And if the rent becomes 25,000?', 'الإيجار <bdi dir="ltr">20,000</bdi> جنيه في الشهر، والربح من العميل 50 جنيه. محتاجين كام عميل في الشهر يغطوا الإيجار؟ ولو الإيجار بقى <bdi dir="ltr">25,000</bdi>؟')}
            <${Reveal} id="rent"><${Hand}><bdi dir="ltr">20,000 ÷ 50 = 400</bdi><br/><bdi dir="ltr">25,000 ÷ 50 = 500</bdi></${Hand}></${Reveal}></${Box}>`),

        page(html`<${Fig} name="is-dss-run" head=${t('What if? Move the numbers', 'ماذا لو؟ حرّك الأرقام')} />`),

        page(html`
          <${H2}>${t('DSS or MIS?', 'الـ DSS ولا الـ MIS؟')}</${H2}>
          <${Two} a=${['DSS', t('A <b>specific</b> problem. Uses <b>models</b>. Can use <b>external</b> data as well as internal data.', 'مشكلة <b>معينة</b>. بيستخدم <b>models</b>. وممكن ياخد داتا من <b>بره</b> ومن جوه.')]} b=${['MIS', t('<b>Routine</b> information, drawn from the organization\'s own TPS.', 'معلومات <b>روتينية</b>، جاية من الـ TPS بتاع المؤسسة نفسها.')]} />
          <${P} small=${true}>${X('Problems for a DSS are called <b>unstructured</b>: no fixed routine solves them ‡.', 'المشاكل بتاعة الـ DSS اسمها <b>unstructured</b>، يعني مفيش خطوات ثابتة بتحلها ‡.')}</${P}>
          <${P} small=${true}>${X('Over time, DSS, executive information systems, OLAP, business intelligence and business analytics gained capabilities. But they all had the same goal: <b>deriving the most value out of the data available</b>.', 'ومع الوقت الـ DSS وأنظمة معلومات الـ executives والـ OLAP والـ business intelligence والـ business analytics اتطوروا، بس هدفهم كلهم واحد: <b>نطلّع أكبر قيمة من الداتا المتاحة</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('The lecture names <b>no level</b> for the DSS. The system for top executives is the <b>executive support system (ESS)</b> ‡. So "a DSS is most commonly used by the executive level" is <b>False</b>.', 'المحاضرة <b>محددتش مستوى</b> للـ DSS. ونظام الإدارة العليا اسمه <b>ESS</b> ‡. فالجملة اللي بتقول إن الـ DSS أكتر حد بيستخدمه الـ executives <b>غلط</b>.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-dvm', /differs from a management information system mainly/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('Look at Figure 1.11: one of its boxes is "External database access".', 'بص على شكل 1.11: فيه صندوق اسمه External database access.')}</${Hand}>`),
        page(html`<${Box} kind="exam">${mq('e-uns', /A Decision Support System is primarily used to/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('unstructured = no fixed routine solves it ‡', 'كلمة unstructured يعني ملهاش خطوات ثابتة ‡')}</${Hand}>`),
        page(html`<${Box} kind="exam">${mq('e-ana', /use analytical models and data/)}<${Gap} h=${10} />${mq('e-exe', /most commonly used by the executive/)}</${Box}>`),
        page(html`<${Box} kind="exam">${mq('e-goal', /^Over time, decision support systems/)}</${Box}>`),

        page(html`
          <${H2}>${t('Who am I?', 'أنا مين؟')}</${H2}>
          <${PickGame} id="sys" opts=${SYS} scn=${SYSQ} ask=${t('Pick the system. (KMS comes on the next page. Try it anyway!) Our own situations.', 'اختار النظام. الـ KMS جاي في الصفحة الجاية، بس جرّب. المواقف من عندنا.')} />`),

        page(html`
          <${H1}>${t('KMS: the memory of the company', 'الـ KMS: ذاكرة الشركة')}</${H1}>
          <${Def}>${X('<b>Knowledge management system (KMS):</b> an organized collection of people, procedures, software, databases, and devices to <b>create, store, share, and use the organization\'s knowledge and experience</b>.', 'الـ <b>KMS</b>: مجموعة منظمة من ناس وإجراءات و software و databases وأجهزة عشان <b>نعمل ونخزن ونشارك ونستخدم معرفة وخبرة المؤسسة</b>.<span class="ltr">"to create, store, share, and use the organization\'s knowledge and experience"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Sheet 1 wording (B4):</b> stores and retrieves knowledge, improves collaboration, locates knowledge sources, and captures and uses knowledge. It is the same system.', '<b>صيغة شيت 1 (B4):</b> بيخزن المعرفة ويسترجعها، ويحسن التعاون، ويلاقي مصادر المعرفة، ويمسك المعرفة ويستخدمها. نفس النظام.')}</${P}>
          <${P} small=${true}>${X('<b>How might it be used?</b> (Sheet 1, question 9) Examples ‡:', '<b>ممكن نستخدمه في إيه؟</b> (سؤال 9 في شيت 1) أمثلة ‡:')}</${P}>
          <${UL} items=${A ? ['مكان ندوّر فيه على حلول مشاكل العملاء القديمة', 'دليل best practices كتبه الموظفين الخبرة', 'قايمة بمين خبير في إيه'] : ['a searchable store of solutions to old customer problems', 'a guide of best practices written by experienced employees', 'a directory that shows which employee is an expert in what']} />
          <${Grow} />
          <${Hand}>${t('People leave, the knowledge stays.', 'الناس بتمشي، والمعرفة بتفضل.')}</${Hand}>`, t('Specialized systems', 'الأنظمة المتخصصة')),

        page(html`<${Box} kind="exam">${mq('e-kms', /stores and retrieves knowledge/)}</${Box}>`),

        page(html`
          <${H1}>${t('AI and its six elements', 'الـ AI وعناصره الستة')}</${H1}>
          <${Def}>${X('<b>Artificial intelligence (AI):</b> the computer system <b>takes on characteristics of human intelligence</b>.', 'الـ <b>AI</b>: نظام الكمبيوتر <b>بياخد صفات من ذكاء الإنسان</b>.<span class="ltr">"the computer system takes on characteristics of human intelligence"</span>')}</${Def}>
          <div className="hf-is2-tree hf-in" dir="ltr"><div className="top">Artificial intelligence</div>${['Robotics', 'Vision systems', 'Natural language processing', 'Learning systems', 'Neural networks', 'Expert systems'].map(x => html`<div key=${x}>${x}</div>`)}</div>
          <${Def}>${X('<b>Expert systems:</b> give the computer the ability to <b>make suggestions and function like an expert in a particular field</b>.', 'الـ <b>expert systems</b>: بتدّي الكمبيوتر القدرة إنه <b>يقترح ويشتغل زي خبير في مجال معين</b>.<span class="ltr">"make suggestions and function like an expert in a particular field"</span>')}</${Def}>
          <${P} small=${true}>${X('It is <b>one element of AI</b>, not a separate family. Example ‡: a medical program asks about symptoms and suggests a diagnosis.', 'وهو <b>عنصر من الـ AI</b>، مش عيلة لوحده. مثال ‡: برنامج طبي بيسأل عن الأعراض ويقترح تشخيص.')}</${P}>`),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${P} small=${true}>${X('Tap an element, then its job ‡.', 'اضغط على العنصر، وبعده على شغلته ‡.')}</${P}>
          <${Match} id="ai" left=${['Robotics', 'Vision systems', 'Natural language processing', 'Learning systems', 'Neural networks', 'Expert systems']} right=${A ? ['تتحسن من التجربة', 'اقتراحات زي الخبير', 'آلات بتعمل شغل بدني', 'فهم لغة الإنسان والرد عليها', 'التقاط وفهم الصور', 'تقلّد طريقة شغل المخ عشان تلاقي أنماط'] : ['improve from experience', 'suggestions like an expert', 'machines that do physical tasks', 'understand and react to human language', 'capture and understand pictures', 'imitate the way the brain works to find patterns']} answer=${[2, 4, 3, 0, 5, 1]} />`),

        page(html`
          <${H2}>${t('Virtual reality or multimedia?', 'الـ virtual reality ولا الـ multimedia؟')}</${H2}>
          <${Def}>${X('<b>Virtual reality:</b> simulation of a <b>real or imagined environment</b> that can be experienced <b>visually in three dimensions</b>.', 'الـ <b>virtual reality</b>: محاكاة <b>لبيئة حقيقية أو خيالية</b> بتعيشها <b>بصريًا في تلات أبعاد</b>.<span class="ltr">"simulation of a real or imagined environment that can be experienced visually in three dimensions"</span>')}</${Def}>
          <${Def}>${X('<b>Multimedia</b> can include <b>photos and images, the manipulation of sound, and special 3D effects</b>.', 'الـ <b>multimedia</b> ممكن يبقى فيها <b>صور، وتعديل في الصوت، ومؤثرات <bdi dir="ltr">3D</bdi> خاصة</b>.')}</${Def}>
          <${Two} a=${['VR', t('Puts you <b>inside</b> a simulated environment. Example ‡: a pilot trains in a simulated cockpit.', 'بيدخلك <b>جوه</b> بيئة محاكاة. مثال ‡: طيار بيتدرب في كابينة محاكاة.')]} b=${['Multimedia', t('<b>Combines</b> media. Example ‡: a product video with sound and effects.', '<b>بتجمع</b> وسائط. مثال ‡: فيديو منتج بصوت ومؤثرات.')]} />
          <${Grow} />
          <${Hand}>${t('Virtual reality is the lecture\'s special-purpose example.', 'الـ virtual reality هو مثال المحاضرة على النظام الخاص.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Someone has to build them', 'لازم حد يبنيها')}</${H1}>
          <${Def}>${X('<b>Systems development:</b> the activity of <b>creating or modifying existing business systems</b>.', 'الـ <b>systems development</b>: نشاط <b>إنشاء أو تعديل</b> أنظمة الشغل الموجودة.<span class="ltr">"the activity of creating or modifying existing business systems"</span>')}</${Def}>
          <${P} small=${true}>${X('So changing a system that already works <b>is also</b> systems development.', 'يعني تعديل نظام شغال <b>برضه</b> تطوير.')}</${P}>
          <${Def}>${X('<b>Outsourcing</b> allows a company to <b>focus on what it does best</b> and <b>delegate other functions to companies with expertise in systems development</b>.', 'الـ <b>outsourcing</b>: الشركة <b>تركز في اللي بتعمله أحسن</b>، و <b>تسلّم الباقي لشركات خبيرة في تطوير الأنظمة</b>.<span class="ltr">"focus on what it does best and delegate other functions to companies with expertise in systems development"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Our example:</b> a bakery hires a software company to build its ordering website, and keeps its effort for baking.', '<b>مثال من عندنا:</b> مخبز جاب شركة برمجة تعمله الموقع، وركّز في الخبيز.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('Outsourcing is an <b>option</b>, not a rule. A company can also use its own staff ‡. "<b>Always</b> outsource" is False.', 'ده <b>اختيار</b> مش قاعدة. وممكن تطوّر بموظفينها ‡.')}</${Box}>`, t('Systems development', 'تطوير الأنظمة')),

        page(html`<${Box} kind="exam">${mq('e-out', /should always be outsourced/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-new', /means only building completely new systems/)}</${Box}>`),

        page(html`
          <${H1}>${t('The five stages', 'المراحل الخمسة')}</${H1}>
          <${OL} items=${A ? ['الـ <b>investigation</b>: <b>فهم واضح</b> للمشكلة اللي هنحلها أو الفرصة اللي هنستغلها.', 'الـ <b>analysis</b>: بتحدد <b>مشاكل وفرص النظام الموجود</b>.', 'الـ <b>design</b>: بتحدد <b>النظام الجديد هيشتغل إزاي</b> عشان يحقق احتياجات الشغل اللي اتحددت في الـ analysis.', 'الـ <b>implementation</b>: <b>نجيب</b> المكونات اللي اتحددت في الـ design، و <b>نركبها</b>، و <b>نشغّل</b> النظام الجديد.', 'الـ <b>maintenance and review</b>: <b>نراجع ونعدّل</b> النظام عشان يفضل يحقق <b>احتياجات الشغل المتغيرة</b>.'] : ['<b>Systems investigation:</b> gain a <b>clear understanding of the problem to be solved or opportunity to be addressed</b>.', '<b>Systems analysis:</b> defines the <b>problems and opportunities of the existing system</b>.', '<b>Systems design:</b> determines <b>how the new system will work</b> to meet the business needs defined during systems analysis.', '<b>Systems implementation:</b> <b>acquiring</b> the components defined in the design step, <b>assembling</b> them, and <b>putting the new system into operation</b>.', '<b>Systems maintenance and review:</b> <b>checks and modifies</b> the system so that it continues to meet <b>changing business needs</b>.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('Analysis: the existing system. Design: the new one.', 'الـ analysis للنظام الموجود، والـ design للجديد.')}</${Hand}>
          <${P} small=${true}>${X('"System development <b>life cycle</b> and its phases" (Midterm 2022/23) asks for these same five.', 'ولو السؤال قال life cycle and its phases (ميدتيرم <bdi dir="ltr">2022/23</bdi>) فهو عايز نفس الخمسة.')}</${P}>`),

        page(html`<${Fig} name="is-stages" head=${t('Figure 1.14 on a clinic (our example)', 'شكل 1.14 على عيادة (مثال من عندنا)')} />`),

        page(html`
          <${H2}>${t('Put the stages in order', 'رتّب المراحل')}</${H2}>
          <${OrderGame} />
          <${Grow} />
          <${Hand}>${t('Understand, study the old one, plan the new one, build it, look after it.', 'افهم، وادرس القديم، وخطط الجديد، ونفّذ، وتابع.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The short line under each box', 'السطر القصير تحت كل صندوق')}</${H2}>
          <${P} small=${true}>${t('Figure 1.14 writes one short line under each stage. Match them.', 'شكل 1.14 كاتب سطر قصير تحت كل مرحلة. وصّلهم.')}</${P}>
          <${Match} id="line" left=${['Investigation', 'Analysis', 'Design', 'Implementation', 'Maintenance and review']} right=${['Place solution into effect', 'Understand problem', 'Evaluate results of solution', 'Select and plan best solution', 'Understand solutions']} answer=${[1, 4, 3, 0, 2]} />
          <${Grow} />
          <${Box} kind="watch">${S('Investigation: understand the <b>problem</b>. Analysis: understand the <b>solutions</b>. One word apart!', 'أول مرحلة بتفهم <b>المشكلة</b> (problem)، والتانية بتفهم <b>الحلول</b> (solutions). الفرق كلمة واحدة!')}</${Box}>`),

        page(html`
          <${H2}>${t('Which stage is it?', 'دي أنهي مرحلة؟')}</${H2}>
          <${PickGame} id="stg" opts=${STG} scn=${STGQ} ask=${t('The clinic again. Pick the stage.', 'نفس العيادة. اختار المرحلة.')} />`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو الأنظمة دي مختلفة، ليه ساعات بلاقيها كلها في برنامج واحد؟', 'لأنها <b>غالبًا متجمعة في منتج واحد</b>، وممكن تيجي في <b>نفس الـ software package</b>. ده تعليق الهرم.'],
            ['الـ MIS بيجيب الداتا منين؟', 'من الـ <b>TPS</b>، عن طريق <b>database مشتركة</b>. سهم الـ TPS اتجاه واحد، وأسهم الـ MIS اتجاهين.'],
            ['بعد مرحلة الـ maintenance خلاص خلصنا؟', 'لأ. فيه سهم راجع لفوق بعد كل مرحلة، والشغل ممكن يبدأ من الأول.'],
            ['الـ MMS هو الـ MIS؟', 'لأ. الـ <b>MMS</b> جزء جوه الـ DSS وبيدير الـ model base. والـ <b>MIS</b> نظام كامل.']
          ] : [
            ['If these systems are different, why do I sometimes find them in one program?', 'Because they are <b>often integrated in one product</b> and can be <b>delivered by the same software package</b>. That is the caption of the pyramid.'],
            ['Where does the MIS get its data?', 'From the <b>TPS</b>, through a <b>common database</b>. The TPS arrow is one-way, the MIS arrows are two-way.'],
            ['After maintenance, are we finished?', 'No. After every stage an arrow goes back up, and the work can start again.'],
            ['Is the MMS the same as the MIS?', 'No. The <b>MMS</b> is a part inside the DSS and manages the model base. The <b>MIS</b> is a whole system.']
          ]} />`, t('Dumb questions and summary', 'أسئلة وملخص')),

        page(html`
          <${H2}>${t('The chapter summary slide', 'سلايد ملخص الشابتر')}</${H2}>
          <${P} small=${true}>${X('<b>Data:</b> raw facts.', 'الـ <b>data</b>: حقايق خام.')}</${P}>
          <${P} small=${true}>${X('<b>To be valuable, information must be</b> (the 11 of Lecture 1):', '<b>عشان المعلومة تبقى ليها قيمة</b> لازم تكون (الـ 11 صفة بتوع المحاضرة الأولى):')}</${P}>
          <${Def}>${A ? T('<span class="ltr">accurate, complete, economical to produce, flexible, reliable, relevant, simple to understand, timely, verifiable, accessible, secure</span>') : 'accurate, complete, economical to produce, flexible, reliable, relevant, simple to understand, timely, verifiable, accessible, and secure'}</${Def}>
          <${P} small=${true}>${t('Types of systems used within organizations:', 'أنواع الأنظمة المستخدمة في المؤسسات:')}</${P}>
          <${UL} items=${A ? ['الـ e-⁠commerce والـ m-⁠commerce', 'الـ TPS والـ ERP', 'الـ MIS والـ DSS', 'الأنظمة المتخصصة (specialized business information systems)'] : ['e-commerce and m-commerce', 'TPS and ERP', 'MIS and DSS', 'specialized business information systems']} />
          <${P} small=${true}>${X('<b>Systems development:</b> the activity of creating or modifying existing business systems.', 'الـ <b>systems development</b>: نشاط إنشاء أو تعديل أنظمة الشغل الموجودة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('One slide, the whole chapter.', 'سلايد واحدة فيها الشابتر كله.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Exam corner: the table of terms', 'ركن الامتحان: جدول المصطلحات')}</${H2}>
          <${P} small=${true}>${X('One list of terms, several definitions. Here: 2 from the <b>2024/25</b> final. Move with the numbers.', 'قايمة مصطلحات واحدة وكذا تعريف. دول اتنين من فاينال <bdi dir="ltr">2024/25</bdi>. اتنقل بالأرقام.')}</${P}>
          <${TermTable} id="t25" items=${[mq('t-out', /^Fill the table.*Allows a company to focus/), mq('t-ec', /^Fill the table.*involves the exchange of money/)]} />`, t('Exam corner', 'ركن الامتحان')),

        page(html`<${P} small=${true}>${t('Midterm, Form A and Model B:', 'ميدتيرم، النموذج A والنموذج B:')}</${P}>
          <${TermTable} id="tA" items=${[mq('t-tps', /^Fill the table.*record completed business transactions/), mq('t-exp', /^Fill the table.*Give computer ability/)]} />`),

        page(html`<${P} small=${true}>${t('Midterm, Form B and Model A:', 'ميدتيرم، النموذج B والنموذج A:')}</${P}>
          <${TermTable} id="tB" items=${[mq('t-dss', /^Fill the table.*problem-specific decision making/), mq('t-mis', /^Fill the table.*provide routine information/), mq('t-ec2', /^Fill the table.*transaction executed electronically between two companies/)]} />`),

        page(html`
          <${H2}>${t('Written questions they asked', 'أسئلة مقالي جت قبل كده')}</${H2}>
          <${P} small=${true}>${X('<b>DSS: components, operation, diagram</b> (2022/23, 2023/24, Summer 2026/27, Midterm 2023/24). The most repeated one.', 'الـ <b>DSS: المكونات والشغل والرسمة</b> (<bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2023/24</bdi> وصيفي <bdi dir="ltr">2026/27</bdi> وميدتيرم <bdi dir="ltr">2023/24</bdi>). أكتر سؤال اتكرر.')}</${P}>
          <${Reveal} id="w1"><${Hand}>${t('Definition + model base, database, user interface + 5 steps + DBMS|MMS in the middle', 'التعريف، والمكونات التلاتة، والخمس خطوات، والرسمة وفي نصها الـ DBMS والـ MMS')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>System development and its stages, with a diagram</b> (Midterms 2023/24 and 2026/27, Sheet 1).', 'الـ <b>system development ومراحله بالرسمة</b> (ميدتيرم <bdi dir="ltr">2023/24</bdi> و <bdi dir="ltr">2026/27</bdi> وشيت 1).')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('Investigation, analysis, design, implementation, maintenance and review (+ return arrows)', 'الترتيب: investigation ثم analysis ثم design ثم implementation ثم maintenance and review، والأسهم الراجعة')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Differences among TPS, MIS and ERP</b> (2022/23, 2025/26).', '<b>الفروق بين الـ TPS والـ MIS والـ ERP</b> (<bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2025/26</bdi>).')}</${P}>
          <${Reveal} id="w3"><${Hand}>${t('Records, reports, integrates. Definitions first.', 'بيسجل، بيعمل تقارير، بيربط. والتعريفات الأول.')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Define MIS, TPS, IS, ERP, E-business</b> (2024/25). Which one starts differently from MIS and TPS?', '<b>عرّف MIS و TPS و IS و ERP و E-business</b> (<bdi dir="ltr">2024/25</bdi>). مين فيهم بدايته "مجموعة برامج متكاملة"؟')}</${P}>
          <${Reveal} id="w4"><${Hand}>${t('ERP: a set of integrated programs', 'الـ ERP')}</${Hand}></${Reveal}>`),

        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-tps', /What feeds this database/)}<${Gap} h=${10} />${pq('p-ana', /defines the problems and opportunities of the existing/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الهرم من تحت: أنظمة المؤسسة والتجارة الإلكترونية، وبعدهم الـ MIS والـ DSS، وفوق المعرفة والأنظمة الخاصة.', 'الـ <b>e-⁠commerce</b>: معاملة بتتنفذ إلكترونيًا، خمس حالات. والـ <b>m-⁠commerce</b>: بأجهزة لاسلكية.', 'الـ <b>e-⁠business</b>: <b>كل</b> وظايف الشغل، والـ e-⁠commerce جزء منه.', 'الـ <b>TPS</b> بيسجل المعاملات اللي خلصت.', 'الـ <b>ERP</b> برامج متكاملة لمؤسسة كاملة.', 'الـ <b>MIS</b> معلومات روتينية للمديرين.', 'الـ <b>DSS</b> لمشكلة معينة: model base و database و user interface.', 'الـ <b>KMS</b>: نعمل ونخزن ونشارك ونستخدم المعرفة.', 'الـ <b>AI</b> ستة عناصر، منهم الـ expert systems.', 'الـ <b>systems development</b>: إنشاء أو تعديل، في خمس مراحل بأسهم راجعة.'
          ] : [
            'Pyramid from the base: enterprise systems with e- and m-commerce, then MIS and DSS, then knowledge management and special-purpose.', '<b>E-commerce:</b> a transaction executed electronically, five cases. <b>M-commerce:</b> mobile, wireless devices.', '<b>E-business:</b> <b>all</b> tasks and functions. E-commerce is one part.', '<b>TPS</b> records completed transactions.', '<b>ERP</b>: integrated programs for an entire organization.', '<b>MIS</b>: routine information to managers.', '<b>DSS</b>: problem-specific. Model base, database, user interface.', '<b>KMS</b>: create, store, share, use knowledge.', '<b>AI</b> has six elements; expert systems are one.', '<b>Systems development</b>: creating or modifying, in five stages with return arrows.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Recorded, reported, decided', 'اتسجل، واتعمل تقرير، واتقرر')}</${H1}>
            <${P}>${t('Now let the quiz check your system.', 'دلوقتي سيب الكويز يراجع نظامك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
