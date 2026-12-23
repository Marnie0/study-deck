// Head First chapter for Introduction to Information Systems Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Chapter 5 part 2, Data Warehouses and Business Intelligence: DBA and data administrator, DaaS, choosing a DBMS, front-end and back-end, the Semantic Web, Figure 5.22, data mining and Table 5.8,
// predictive analysis, BI / competitive intelligence / counterintelligence / DLP, distributed and replicated databases with Figure 5.23, OLAP and Table 5.9, the other database systems, the chapter summary.
// Every fact comes from the lecture's notes (‡ = not on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is9')) {
    const s = document.createElement('style'); s.id = 'hf-css-is9';
    s.textContent = `
.hfb .hf-is9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is9-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is9-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is9-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is9-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-is9-two p{ line-height:1.55; }
.hfb .hf-is9-six{ display:grid; grid-template-columns:repeat(3, 1fr); gap:6px; direction:ltr; }
.hfb .hf-is9-six > div{ border:1.6px solid var(--hf-k); border-radius:8px; padding:8px 4px; text-align:center; font:700 13.5px/1.2 var(--body); color:var(--ink); background:color-mix(in srgb, var(--hf-k) 9%, var(--paper)); }
.hfb .hf-is9-six b{ display:block; font:800 19px/1 var(--body); color:var(--hf-k); margin-bottom:4px; }
.hfb .hf-is9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is9-tabs{ display:flex; gap:4px; }
.hfb .hf-is9-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is9-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is9-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is9-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is9-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is9-pick{ display:grid; gap:4px; }
.hfb .hf-is9-pick button{ font:600 13.5px/1.2 var(--body); min-height:33px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is9-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is9-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is9-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is9-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-is9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Which application of Table 5.8? our own scenes
  const APPS = ['Branding and positioning', 'Customer churn', 'Direct marketing', 'Fraud detection', 'Market basket analysis', 'Market segmentation', 'Trend analysis'];
  const SCN = [
    { a: 3, en: 'A card buys lunch in Cairo. Four minutes later the same card pays in Paris.', ar: 'كارت دفع غدا في القاهرة، وبعدها بأربع دقايق نفس الكارت دفع في باريس.', w: 'the transaction is likely to be deceptive or illegal.', wa: 'العملية دي غالبًا فيها خداع أو مخالفة للقانون.' },
    { a: 2, en: 'We will post 1,000 letters. Which 1,000 people will probably answer them?', ar: 'هنبعت 1,000 جواب. مين الألف واحد اللي غالبًا هيردوا؟', w: 'prospects most likely to respond to the campaign.', wa: 'الناس اللي غالبًا هترد على الحملة.' },
    { a: 6, en: 'How did our spending on promotions change, month after month?', ar: 'صرفنا على العروض اتغير إزاي شهر ورا شهر؟', w: 'key variables that vary over time.', wa: 'متغيرات مهمة بتتغير مع الوقت.' },
    { a: 0, en: 'Put every brand of phone on one drawing with two axes, price and quality.', ar: 'حط كل ماركات الموبايل في رسمة واحدة بمحورين: السعر والجودة.', w: 'a perceptual map of only two or three dimensions.', wa: 'دي الـ perceptual map، بُعدين أو تلاتة بس.' },
    { a: 4, en: 'People who buy shampoo usually buy conditioner in the same visit.', ar: 'اللي بيشتري شامبو غالبًا بيشتري بلسم في نفس الزيارة.', w: 'products commonly purchased at the same time.', wa: 'منتجات بتتشري في نفس الوقت.' },
    { a: 1, en: 'Which of our subscribers will leave us for the other company next month?', ar: 'مين من المشتركين بتوعنا هيسيبنا الشهر الجاي ويروح للشركة التانية؟', w: 'current customers likely to switch to a competitor.', wa: 'عملاء حاليين غالبًا هيروحوا للمنافس.' },
    { a: 5, en: 'Students in one list, families in another, sports fans in a third.', ar: 'الطلبة في قايمة، والعائلات في قايمة، ومحبين الرياضة في قايمة تالتة.', w: 'groups by who they are or what they prefer.', wa: 'مجموعات حسب هما مين أو بيحبوا إيه.' }
  ];
  function AppGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('app:k', 0), [pick, setPick] = H.K.useSlot('app', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is9-game hf-in">
      <div className="hf-is9-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is9-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is9-pick" dir="ltr">${APPS.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is9-fb">${p == null ? (ar ? 'أنهي تطبيق من السبعة؟' : 'Which of the seven applications is it?') : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 7</bdi></span>`}</div></div>`;
  }

  // Tap the elements of Figure 5.22 in order
  const BOX = ['The three sources', 'Data extraction process', 'Data cleanup process', 'Data warehouse', 'Query and analysis tools', 'End-user access'], SHOWN = [3, 5, 1, 0, 4, 2];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 6, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is9-game hf-in">
      <div className="hf-is9-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${BOX[j]}</button>`; })}</div>
      <p className="hf-is9-fb">${!full ? (ar ? 'اضغط عليهم بالترتيب. لو غلطت اضغط على المربع تاني.' : 'Tap them in order. Tap one again to take it back.') : good ? (ar ? 'تمام! والتنضيف جه قبل التخزين.' : 'Exactly. And cleanup came before storing.') : (ar ? 'مش مظبوط. امسح وجرّب تاني: نسحب الأول، وبعدها ننضّف، وبعدها نخزن.' : 'Not quite. Clear it and try again: take out, then clean, then store.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  H.chapters.is[9] = {
    title: 'Data Warehouses and Business Intelligence', kicker: 'Chapter 9', run: 'warehouses and intelligence',
    ar: { title: 'الـ Data Warehouses والـ Business Intelligence', kicker: 'الفصل 9', run: 'الـ warehouse والـ BI' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[9]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Prac = ({ children }) => html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${children}</${Box}>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-is9-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is9-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const Ours = () => html`<${Hand}>${t('(our own example)', '(مثال من عندنا)')}</${Hand}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A shop has five years of receipts in its database. The owner asks: "Why did sales fall last month, and who will leave us next?" Which of these can a plain list of receipts answer?', 'محل عنده فواتير 5 سنين في الـ database. صاحبه بيسأل: "المبيعات نزلت ليه الشهر اللي فات؟ ومين هيسيبنا بعد كده؟" هل قايمة فواتير عادية تجاوب على ده؟')}</${Box}>
          <${P} small=${true}>${X('Lecture 8 <b>stored</b> the data. This lecture <b>uses</b> it: collect it in one place, find patterns in it, protect it, and share it between places.', 'محاضرة 8 كانت عن <b>تخزين</b> الداتا. المحاضرة دي عن <b>استخدامها</b>: نجمعها في مكان واحد، ونلاقي فيها أنماط، ونحميها، ونوزعها على كذا مكان.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are easy mistakes.', '<b>خلّي بالك!</b> دي غلطات سهل تقع فيها.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${t('Not on the slides, but true: our explanation or an extra fact.', 'مش في السلايدز بس معلومة صح: شرح مننا أو معلومة زيادة.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>Data Warehouses` : html`Chapter nine<br/>Data Warehouses`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Gold Is Already in Your Data', 'الدهب موجود جوه الداتا بتاعتك')}</${H1}></div>
          <${Talk} who="mgr">${X('We have millions of records. I still do not know what to do on Sunday morning.', 'عندنا ملايين الـ records، ولسه مش عارف أعمل إيه يوم الحد الصبح.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Then stop storing and start <b>digging</b>.', 'يبقى كفاية تخزين، وابدأ <b>تنقّب</b>.')}</${Talk}>
          <${P}>${X('In this chapter: who runs a database, <b>DaaS</b>, the <b>data warehouse</b>, <b>data mining</b> and its seven applications, <b>business intelligence</b>, <b>distributed</b> databases, and <b>OLAP</b>.', 'في الفصل ده: مين بيدير الـ database، والـ <b>DaaS</b>، والـ <b>data warehouse</b>، والـ <b>data mining</b> وتطبيقاته السبعة، والـ <b>business intelligence</b>، والـ databases الموزعة، والـ <b>OLAP</b>.')}</${P}>`, t('Who runs the database?', 'مين بيدير الـ database؟')),

        page(html`
          <${H1}>${t('Who looks after it?', 'مين مسؤول عنها؟')}</${H1}>
          <${P} small=${true}>${X('A company database is shared by many people and programs, so someone must be responsible for it. The lecture names <b>two jobs</b>.', 'الـ database في الشركة بيشتغل عليها ناس وبرامج كتير، فلازم حد يبقى مسؤول عنها. المحاضرة فيها <b>وظيفتين</b>.')}</${P}>
          <${Def}>${X('<b>DBA</b> (database administrator): works with <b>users</b> to decide the <b>content</b> of the database, and with <b>programmers</b> as they build applications, to ensure that their programs comply with DBMS <b>standards and conventions</b>.', 'الـ <b>DBA</b> (اختصار database administrator): بيشتغل مع الـ <b>users</b> عشان يقرروا <b>محتوى</b> الـ database، ومع الـ <b>programmers</b> وهما بيبنوا البرامج، عشان يتأكد إنها ماشية على الـ <b>standards والـ conventions</b> بتاعة الـ DBMS.')}</${Def}>
          <${Def}>${X('<b>Data administrator:</b> responsible for defining and implementing <b>consistent principles</b> for a variety of <b>data issues</b>.', 'الـ <b>data administrator</b>: مسؤول يحدد ويطبّق <b>مبادئ ثابتة</b> لموضوعات الداتا المختلفة.<span class="ltr">"defining and implementing consistent principles for a variety of data issues"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('DBA: close to the database. Data administrator: the general rules', 'الـ DBA قريب من الـ database، والتاني بيحط القواعد العامة')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two doors, two people (our scene)', 'مكتبين وشخصين (من عندنا)')}</${H2}>
          <${Talk} who="dev">${X('My program writes dates in its own way. Is that a problem?', 'البرنامج بتاعي بيكتب التاريخ بطريقته هو. فيها مشكلة؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('<b>DBA:</b> yes. Programs must follow the DBMS standards. Let us fix it together.', 'الـ <b>DBA</b>: أيوه. البرامج لازم تمشي على standards الـ DBMS. تعال نظبطها سوا.')}</${Talk}>
          <${Talk} who="cust">${X('Sales says "customer" is anyone who asked for a price. Finance says only people who paid.', 'قسم المبيعات بيقول إن customer هو أي حد سأل على سعر، والحسابات بتقول اللي دفع بس.')}</${Talk}>
          <${Talk} who="scales" flip=${true}>${X('<b>Data administrator:</b> one word, one meaning, in every department.', 'الـ <b>data administrator</b>: كلمة واحدة بمعنى واحد في كل الأقسام.')}</${Talk}>
          <${Grow} />
          <${Box} kind="watch">${S('With users: the <b>content</b>. With programmers: the <b>standards</b>. Do not swap them.', 'مع الـ users على <b>المحتوى</b>، ومع الـ programmers على الـ <b>standards</b>. متبدّلش بينهم.')}</${Box}>`),

        page(html`<${Prac}>${pq('p-dba', /Why does the DBA work with programmers/)}</${Prac}>
          <${Grow} />
          <${Hand}>${t('content with users, standards with programmers', 'المحتوى مع الـ users والـ standards مع الـ programmers')}</${Hand}>`),

        page(html`<${Prac}>${pq('p-da', /each department has its own rules/)}</${Prac}>
          <${Grow} />
          <${Talk} who="mgr">${X('Forty tables and ten departments. Why should <b>we</b> own the servers too?', 'أربعين جدول وعشر أقسام. طب ليه كمان السيرفرات تبقى <b>عندنا</b>؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Maybe you should not. Turn the page.', 'يمكن مش لازم. اقلب الصفحة.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Rent the database: DaaS', 'أجّر الـ database: الـ DaaS')}</${H1}>
          <${P} small=${true}>${X('Popular DBMSs for <b>end users</b>: Microsoft\'s <b>Access</b>, and <b>FileMaker Pro</b>. The slide marks them <b>small scale</b>. What if you do not want to own servers at all?', 'أشهر DBMSs للـ <b>end users</b>: برنامج Microsoft <b>Access</b> وبرنامج <b>FileMaker Pro</b>. والسلايد كاتب عليهم <b>small scale</b>. طب لو مش عايز سيرفرات خالص؟')}</${P}>
          <${Def}>${X('<b>Database as a Service (DaaS):</b> an emerging database system. Database <b>administration is provided by the service provider</b>. The database is <b>stored on a service provider\'s servers</b> and accessed by the client <b>over a network</b>.', 'الـ <b>DaaS</b> (اختصار Database as a Service): نظام database لسه طالع. <b>الإدارة على الـ service provider</b>، والـ database <b>متخزنة على سيرفراته</b>، والعميل بيدخل عليها <b>من خلال network</b>.')}</${Def}>
          <${UL} items=${A ? ['شيت 4 بيقول إن الـ network هي <b>الإنترنت</b>.', 'كلمة emerging كانت صح وقت الكتاب. النهارده الـ DaaS منتشر جدًا ‡.', 'مثال: خدمة Amazon RDS.'] : ['Sheet 4 adds that the network is <b>the Internet</b>.', '"Emerging" was true when the book was written. Today DaaS is very common ‡.', 'Example: Amazon RDS.']} />
          <${Grow} />
          <${Hand}>${t('their servers + their administration + a network', 'سيرفراته + إدارته + network')}</${Hand}>`, 'DaaS'),

        page(html`<${Fig} name="is-daas" head=${t('Cut the connection and see', 'اقطع الاتصال وشوف')} />`),

        page(html`
          <${H2}>${t('Good and bad sides ‡', 'المميزات والعيوب ‡')}</${H2}>
          <${P} small=${true}>${X('Sheet 4 asks for both lists. No slide gives them, so these are general facts ‡.', 'شيت 4 بيسأل عن القايمتين، ومفيش سلايد فيه إجابة، فدي معلومات عامة ‡.')}</${P}>
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['المميزات', 'العيوب'], ['مش بتشتري سيرفرات و DBMS ولا بتسطّب وتصلّح', 'الداتا على سيرفرات غيرك، فالأمان والخصوصية في إيده'], ['تكلفة أقل: أجهزة وبرامج وموظفين', 'تحكمك في الـ database أقل'], ['الإدارة والتحديثات والـ backup عليه هو', 'مفيش اتصال يعني مفيش داتا، والبطيء يبطّأ الشغل'], ['المساحة تكبر وتصغر حسب احتياجك', 'معتمد عليه في السعر والأعطال، والنقل لغيره صعب'], ['تدخل من أي مكان فيه اتصال', '']] : [['Advantages', 'Disadvantages'], ['No need to buy, install and maintain your own servers and DBMS', "Your data is on another company's servers, so security and privacy depend on it"], ['Lower hardware, software and staff cost', 'Less control over the database'], ['The provider does the administration, updates and backups', 'No connection means no access; a slow one means slow work'], ['Storage can grow or shrink with need', 'You depend on the provider (price, failures), and moving is hard'], ['Users reach it from any place with a connection', '']]} />
          <${Grow} />
          <${Talk} who="mgr" think=${true}>${X('It is like renting a flat: no repairs, but not my walls.', 'زي الشقة الإيجار: مفيش تصليحات عليّا، بس الحيطان مش بتاعتي.')}</${Talk}>
          <${Hand}>${t('(our analogy)', '(تشبيه من عندنا)')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-daas', /database administration handled by the service provider/)}</${Box}>
          <${P} small=${true}>${X('<b>Sheet 4, review:</b> what is DaaS? What are the advantages and disadvantages of using the DaaS approach?', 'شيت 4 سؤال مقالي: يعني إيه DaaS، وإيه مميزاته وعيوبه؟')}</${P}>
          <${Reveal} id="w-daas" label=${t('Show the plan of the answer', 'ورّيني خطة الإجابة')}><${Hand}>${t('Definition in 3 parts, then two short lists', 'التعريف في 3 أجزاء، وبعده قايمتين قصيرين')}</${Hand}></${Reveal}>`),

        page(html`
          <${H1}>${t('Databases with one special job', 'أنظمة معمولة لشغلانة واحدة')}</${H1}>
          <${P} small=${true}>${X('Some specialized database packages are used for <b>specific purposes or in specific industries</b>.', 'فيه database packages متخصصة معمولة <b>لغرض معين أو لصناعة معينة</b>.')}</${P}>
          <${Two} a=${['Rex-Book', t('From <b>Urbanspoon</b>, for restaurant reservations. Real name: Rezbook; the slide\'s spelling is a slip ‡.', 'من شركة <b>Urbanspoon</b>، لحجوزات المطاعم. اسمه الحقيقي Rezbook، يعني السلايد غلط في الاسم ‡.')]} b=${['Morphbank', t('Researchers continually update and expand a library of more than <b>96,000</b> biological images.', 'الباحثين بيحدّثوا ويكبّروا باستمرار مكتبة فيها أكتر من <b>96,000</b> صورة بيولوجية.')]} />
          <${H2}>${t('And how do you choose a DBMS?', 'طب تختار DBMS إزاي؟')}</${H2}>
          <${P} small=${true}>${X('Six characteristics to consider, in order:', 'ست خصائص مهمة تبص عليها، بترتيب السلايد:')}</${P}>
          <div className="hf-is9-six hf-in">${['Database size', 'Database cost', 'Concurrent users', 'Performance', 'Integration', 'Vendor'].map((x, i) => html`<div key=${i}><b>${i + 1}</b>${x}</div>`)}</div>
          <${Grow} />
          <${Hand}>${t('Our trick: Small Cats Can Play In Vases', 'للحفظ: الحجم، التكلفة، المستخدمين، الأداء، التكامل، البايع')}</${Hand}>`, t('Choosing a DBMS', 'اختيار الـ DBMS')),

        page(html`
          <${H2}>${t('Six questions to ask the seller ‡', 'ست أسئلة تسألهم قبل ما تشتري ‡')}</${H2}>
          <${TB} cols="auto 1fr" head=${true} rows=${A ? [['الخاصية', 'السؤال ‡'], ['Database size', 'هتشيل داتا قد إيه دلوقتي وبعدين؟'], ['Database cost', 'شراها وتشغيلها بكام؟'], ['Concurrent users', 'كام واحد هيستخدمها في نفس الوقت؟'], ['Performance', 'بترد وتحدّث بسرعة قد إيه؟'], ['Integration', 'بتشتغل مع برامجنا والـ databases التانية؟'], ['Vendor', 'البايع مستقر ودعمه كويس؟']] : [['Characteristic', 'Question ‡'], ['Database size', 'How much data must it hold, now and later?'], ['Database cost', 'What do buying and running it cost?'], ['Concurrent users', 'How many people will use it at the same time?'], ['Performance', 'How fast does it answer and update?'], ['Integration', 'Does it work with our other programs and databases?'], ['Vendor', 'Is the seller stable, with good support?']]} />
          <${P} small=${true}>${X('<b>Concurrent users</b> is linked to <b>concurrency control</b> in Lecture 8: two users who need the same record at the same time.', 'الـ <b>concurrent users</b> مرتبطة بالـ <b>concurrency control</b> في محاضرة 8: اتنين محتاجين نفس الـ record في نفس الوقت.')}</${P}>
          <${Grow} />
          <${Hand}>${t('the slide gives only the six names', 'السلايد فيه الأسماء الستة بس')}</${Hand}>`),
        page(html`
          <${Prac}>${pq('p-six', /NOT one of the six characteristics/)}</${Prac}>
          <${Grow} />
          <${Talk} who="cust">${X('The seller showed me a beautiful web page. Can I sign now?', 'البايع ورّاني صفحة شكلها جميل. أمضي العقد؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Ask your six questions first.', 'اسأل أسئلتك الستة الأول.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Who is it talking to?', 'بيكلم مين؟')}</${H1}>
          <${P} small=${true}>${X('DBMSs can act as <b>front-end</b> or <b>back-end</b> applications.', 'الـ DBMS ممكن يشتغل <b>front-end</b> أو <b>back-end</b>.')}</${P}>
          <${Two} a=${['Front-end', t('Interacts <b>directly with people</b>. A clerk types an order in a form ‡.', 'بيتعامل <b>مع الناس مباشرة</b>. موظف بيكتب أوردر في form ‡.')]} b=${['Back-end', t('Interacts with <b>other programs or applications</b>. A website asks for a price ‡.', 'بيتعامل <b>مع برامج تانية</b>. موقع بيطلب السعر ‡.')]} />
          <${H2}>${t('Database applications', 'تطبيقات الـ database')}</${H2}>
          <${P} small=${true}>${X("Today's database applications manipulate the content of a database to produce <b>useful information</b>. Common manipulations:", 'الـ database applications بتشتغل على محتوى الـ database عشان تطلّع <b>معلومات مفيدة</b>. والعمليات المشهورة:')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['Searching', t('find it', 'تدوّر')], ['Filtering', t('keep only what you need', 'تصفّي وتسيب اللي محتاجه بس')], ['Synthesizing', t('put pieces of data together', 'تجمّع الداتا على بعض')], ['Assimilating', t('absorb it and make it part of what you know', 'تستوعبها وتبقى جزء من معرفتك')]]} />
          <${Grow} />
          <${Hand}>${t('the four names are the slide\'s, the short meanings are ours ‡', 'الأسماء من السلايد، والمعاني القصيرة شرح مننا ‡')}</${Hand}>`, t('Front-end and back-end', 'الـ front-end والـ back-end')),

        page(html`<${Fig} name="is-frontback" head=${t('One DBMS, two ways to work', 'الـ DBMS واحد، وبيشتغل بطريقتين')} />`),

        page(html`
          <${Prac}>${pq('p-front', /cashier types each sale directly/)}</${Prac}>
          <${Grow} />
          <${Dumb} qa=${A ? [['الموظف اللي بيكتب في موقع الشركة، ده front-end ولا back-end للـ DBMS؟', 'اسأل مين اللي بيكلم الـ DBMS. الموقع هو اللي بيكلمه، والموقع برنامج، فالـ DBMS هنا <b>back-end</b> ‡.']] : [['An employee types into the company website. Is the DBMS front-end or back-end?', 'Ask who talks to the DBMS. The website does, and a website is a program, so here the DBMS is <b>back-end</b> ‡.']]} />`),

        page(html`
          <${H1}>${t('Give the Web some meaning', 'خلي الويب يفهم')}</${H1}>
          <${Def}>${X('<b>Semantic Web:</b> developing a <b>seamless integration</b> of <b>traditional databases with the Internet</b>. It provides <b>metadata with all Web content</b>, using a technology called the <b>Resource Description Framework (RDF)</b>.', 'الـ <b>Semantic Web</b>: نعمل <b>دمج سلس</b> بين الـ <b>databases التقليدية والإنترنت</b>. وبيحط <b>metadata مع كل محتوى الويب</b>، بتكنولوجيا اسمها <b>Resource Description Framework</b> واختصارها RDF.')}</${Def}>
          <${P} small=${true}>${X('<b>Metadata</b> is data about data ‡. With it, programs can understand what a page is <b>about</b>, not only show it ‡.', 'الـ <b>metadata</b> يعني داتا عن الداتا ‡. بيها البرامج تفهم الصفحة <b>بتتكلم عن إيه</b>، مش تعرضها وبس ‡.')}</${P}>
          <${TB} cols="auto 1fr" head=${true} rows=${A ? [['الصورة', 'الـ metadata بتاعتها ‡'], ['مين', 'اللي صوّرها'], ['إمتى', 'اتصوّرت'], ['فين', 'اتصوّرت']] : [['A photo', 'Its metadata ‡'], ['Who', 'took it'], ['When', 'it was taken'], ['Where', 'it was taken']]} />
          <${P} small=${true}>${X('The slide also has a link, <b>"HTML 5 and the Semantic Web"</b>, with no text to learn. HTML 5 has tags with a meaning, such as <code>&lt;article&gt;</code> and <code>&lt;nav&gt;</code> ‡.', 'السلايد فيه كمان لينك عنوانه <bdi dir="ltr">"HTML 5 and the Semantic Web"</bdi> من غير شرح. الـ HTML 5 فيه tags ليها معنى زي <code>&lt;article&gt;</code> و <code>&lt;nav&gt;</code> ‡.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('Semantic Web = databases + Internet, by RDF', 'الـ databases مع الإنترنت عن طريق RDF')}</${Hand}>`, t('The Semantic Web', 'الـ Semantic Web')),

        page(html`<${Prac}>${pq('p-rdf', /Semantic Web provides metadata/)}</${Prac}>
          <${Grow} />
          <${Box} kind="brain">${S('A shop has a sales database, old flat files and forty spreadsheets. The manager wants <b>one</b> answer from all of them. What would you build?', 'محل عنده database للمبيعات، وملفات flat قديمة، وأربعين spreadsheet. المدير عايز إجابة <b>واحدة</b> منهم. تبني له إيه؟')}</${Box}>`),

        page(html`
          <${H1}>${t('One big store: the data warehouse', 'المخزن الكبير: الـ data warehouse')}</${H1}>
          <${Def}>${X('<b>Data warehouse:</b> a database that holds <b>business information from many sources in the enterprise</b>.', 'الـ <b>data warehouse</b>: هي database فيها <b>معلومات الشغل من مصادر كتير في الشركة كلها</b>.<span class="ltr">"a database that holds business information from many sources in the enterprise"</span>')}</${Def}>
          <${P} small=${true}>${X('The chapter summary adds the purpose: relational database management systems <b>specifically designed to support management decision making</b>.', 'ملخص الشابتر بيزوّد الهدف: relational DBMSs معمولة مخصوص عشان <b>تساعد الإدارة في اتخاذ القرار</b>.')}</${P}>
          <${Def}>${X('<b>Data mart:</b> a <b>subset of a data warehouse</b>. Example: only the sales part, for the sales department.', 'الـ <b>data mart</b>: <b>جزء (subset) من الـ data warehouse</b>. مثال: جزء المبيعات بس.')}</${Def}>
          <${Grow} />
          <${Talk} who="table">${X('I came from three different files. Here I finally meet my family.', 'جينا من تلات ملفات، وأخيرًا اتقابلنا هنا.')}</${Talk}>
          <${Hand}>${t('Doctors\' board list before the final: OLAP, data mining, data warehouse', 'قايمة السبورة: OLAP و mining و warehouse')}</${Hand}>`, t('The data warehouse', 'الـ data warehouse')),

        page(html`
          <${H2}>${t('How does the data get in?', 'الداتا بتدخل إزاي؟')}</${H2}>
          <${P} small=${true}>${X('From the class lecture notes book: the <b>ETL</b> process.', 'من كتاب المحاضرات: عملية اسمها <b>ETL</b>.')}</${P}>
          <${TB} cols="auto 1fr" rows=${[['1. Extract', t('take the raw data from many sources', 'نسحب الداتا الخام من مصادر كتير')], ['2. Transform', t('change it into a format that supports the analysis', 'نحوّلها لشكل ينفع للتحليل')], ['3. Load', t('put it into the data warehouse', 'نحطها في الـ data warehouse')]]} />
          <${Def}>${X('<b>Data lake:</b> a "<b>store everything</b>" approach to big data. It saves all the data in its <b>raw and unaltered form</b>.', 'الـ <b>data lake</b>: بيخزن <b>كل حاجة</b> بشكلها <b>الخام من غير أي تغيير</b>.')}</${Def}>
          <${Grow} />
          <${Talk} who="table">${X('In the warehouse I must be clean first. In the lake I jump in as I am.', 'في الـ warehouse لازم أنضف الأول. وفي الـ lake بنط زي ما أنا.')}</${Talk}>`),

        page(html`<${Fig} name="is-warehouse" head=${t('Figure 5.22, Elements of a Data Warehouse', 'شكل 5.22: عناصر الـ data warehouse')} />`),

        page(html`
          <${H2}>${t('Now you: tap the figure in order', 'دورك: اضغط على الرسمة بالترتيب')}</${H2}>
          <${OrderGame} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Cleanup comes before storing.</b> And the user reaches the warehouse through the <b>query and analysis tools</b>, not directly.', '<b>التنضيف قبل التخزين.</b> والمستخدم بيوصل للـ warehouse عن طريق <b>أدوات الـ query والتحليل</b>، مش على طول.')}</${Box}>`),

        page(html`<${Prac}>${pq('p-fig', /right after it is extracted/)}<${Gap} h=${10} />${pq('p-mart', /marketing team gets only the marketing part/)}</${Prac}>`),

        page(html`
          <${H1}>${t('Now dig: data mining', 'دلوقتي نقّب: الـ data mining')}</${H1}>
          <${Def}>${X('<b>Data mining:</b> an <b>information-analysis tool</b> that involves the <b>automated discovery of patterns and relationships in a data warehouse</b>.', 'الـ <b>data mining</b>: أداة لتحليل المعلومات <b>بتكتشف أوتوماتيك الأنماط والعلاقات جوه الـ data warehouse</b>.<span class="ltr">"an information-analysis tool that involves the automated discovery of patterns and relationships in a data warehouse"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('write this sentence in the exam', 'اكتب الجملة دي زي ما هي في الامتحان')}</${Hand}>
          <${P} small=${true}>${X('The key word is <b>automated</b>: the tool finds the pattern itself. The user did not have to guess it first.', 'الكلمة المهمة هي <b>automated</b>: الأداة هي اللي بتلاقي النمط لوحدها، من غير ما المستخدم يخمّنه الأول.')}</${P}>
          <${Grow} />
          <${TB} cols="auto 1fr" rows=${[['Warehouse', t('the <b>big store</b>', '<b>المخزن</b> الكبير')], ['Mart', t('a <b>part</b> of it', '<b>جزء</b> منه')], ['Mining', t('the <b>search for patterns</b> inside it', '<b>التنقيب</b> عن الأنماط جواه')]]} />
          <${Hand}>${t('three words, one family: never mix them', 'التلاتة قرايب، متخلطهمش')}</${Hand}>`, t('Data mining', 'الـ data mining')),

        page(html`<${Fig} name="is-mining" head=${t('What do these receipts hide?', 'الفواتير دي مخبية إيه؟')} />`),

        page(html`<${Box} kind="exam">${mq('e-mine', /reveal hidden patterns and trends/)}</${Box}>`),
        page(html`
          <${H1}>${t('What do people dig for?', 'الناس بتنقّب على إيه؟')}</${H1}>
          <${P} small=${true}>${X('Table 5.8, <b>Common Data-Mining Applications</b>, has <b>seven</b> rows. Here are the first four, with a key word for each.', 'جدول 5.8 فيه <b>سبع</b> تطبيقات مشهورة. دول أول أربعة، ومع كل واحد كلمة مفتاح.')}</${P}>
          <${TB} cols="1fr 1.75fr" rows=${A ? [['Branding and positioning of products and services', 'الخبير الاستراتيجي يشوف أماكن <b>المنافسين</b> في السوق، من داتا الأداء عن عشرات الصفات، ملخصة في <b>perceptual map</b> من بُعدين أو تلاتة بس.'], ['Customer churn', 'يتوقع العملا <b>الحاليين</b> اللي غالبًا <b>هيروحوا للمنافس</b>.'], ['Direct marketing', 'يحدد الناس اللي غالبًا <b>هترد على الحملة</b>، زي رسايل البريد.'], ['Fraud detection', 'يعلّم على العمليات اللي غالبًا فيها <b>خداع أو مخالفة للقانون</b>.']] : [['Branding and positioning of products and services', 'Enable the strategist to visualize the positions of <b>competitors</b> in a given market, using performance (or other) data on dozens of key features, condensed into a <b>perceptual map</b> of only two or three dimensions.'], ['Customer churn', 'Predict <b>current</b> customers who are likely to <b>switch to a competitor</b>.'], ['Direct marketing', 'Identify prospects most likely to <b>respond</b> to a direct marketing campaign (such as a direct mailing).'], ['Fraud detection', 'Highlight transactions most likely to be <b>deceptive or illegal</b>.']]} />
          <${Grow} />
          <${Hand}>${t('map, switch, respond, illegal', 'خريطة، هيمشي، هيرد، نصب')}</${Hand}>`, t('Seven applications', 'التطبيقات السبعة')),

        page(html`
          <${H2}>${t('...and the last three', 'وآخر تلاتة')}</${H2}>
          <${TB} cols="1fr 1.75fr" rows=${A ? [['Market basket analysis', 'يحدد المنتجات والخدمات اللي غالبًا <b>بتتشري في نفس الوقت</b>، زي المانيكير والروج.'], ['Market segmentation', '<b>يقسّم</b> العملا مجموعات حسب هما مين أو بيحبوا إيه.'], ['Trend analysis', 'يحلل المتغيرات المهمة، زي المبيعات والصرف والعروض، <b>بتتغير إزاي مع الوقت</b>.']] : [['Market basket analysis', 'Identify products and services most commonly <b>purchased at the same time</b> (e.g., nail polish and lipstick).'], ['Market segmentation', '<b>Group</b> customers based on who they are or on what they prefer.'], ['Trend analysis', 'Analyze how key variables (e.g., sales, spending, promotions) <b>vary over time</b>.']]} />
          <${Box} kind="watch">
            ${S('<b>Direct marketing</b> picks who will <b>respond</b>. <b>Segmentation</b> only <b>groups</b> customers.', 'الـ <b>direct marketing</b> بيختار مين <b>هيرد</b>. والـ <b>segmentation</b> <b>بيقسّم</b> بس.')}<${Gap} h=${6} />
            ${S('<b>Churn</b>: our customers may <b>leave</b>. <b>Branding and positioning</b>: where <b>competitors</b> stand.', 'الـ <b>churn</b>: عملائنا ممكن <b>يمشوا</b>. والـ <b>branding and positioning</b>: مكان <b>المنافسين</b>.')}</${Box}>
          <${Grow} />
          <${Talk} who="cust" think=${true}>${X('I bought nail polish, and now I see lipstick. How?', 'اشتريت مانيكير، وفجأة عايزة روج. عرفوا منين؟')}</${Talk}>`),

        page(html`<${Fig} name="is-dmapps" head=${t('One picture for each row of Table 5.8', 'رسمة لكل سطر في جدول 5.8')} />`),

        page(html`
          <${H2}>${t('Name it! (7 scenes, ours)', 'سمّي التطبيق (7 مواقف من عندنا)')}</${H2}>
          <${AppGame} />`),

        page(html`<${Prac}>${pq('p-churn', /list the current customers who will probably move/)}</${Prac}>
          <${Grow} />
          <${Talk} who="cust" think=${true}>${X('The other company is cheaper this month...', 'الشركة التانية أرخص الشهر ده...')}</${Talk}>`),

        page(html`<${Prac}>${pq('p-basket', /tea and biscuits are usually bought together/)}</${Prac}>
          <${Grow} />
          <${Box} kind="brain">${S('The shop knows the pattern now. Should it put the biscuits <b>next to</b> the tea, or at the <b>other end</b> of the shop? (our question, no fixed answer)', 'المحل عرف النمط. يحط البسكويت <b>جنب</b> الشاي، ولا في <b>آخر</b> المحل؟ (سؤال من عندنا وملوش إجابة واحدة)')}</${Box}>`),

        page(html`
          <${H1}>${t('Predictive analysis', 'نتوقع اللي جاي')}</${H1}>
          <${Def}>${X('<b>Predictive analysis:</b> a <b>form of data mining</b> that combines <b>historical data</b> with <b>assumptions about future conditions</b> to <b>predict outcomes of events</b>.', 'الـ <b>predictive analysis</b>: <b>نوع من الـ data mining</b> بيجمع <b>الداتا القديمة</b> مع <b>افتراضات عن ظروف المستقبل</b> عشان <b>يتوقع نتايج الأحداث</b>.<span class="ltr">historical data + assumptions about future conditions → predicted outcomes of events</span>')}</${Def}>
          <${UL} items=${A ? ['المحلات بتستخدمه عشان تحوّل <b>الزبون اللي بييجي كل فين وفين</b> لزبون <b>بيشتري على طول</b>.', 'فيه برامج بتحلل <b>قايمة العملا ومبيعات سنة كاملة</b> عشان تلاقي <b>شرايح جديدة في السوق</b> <bdi dir="ltr">(new market segments)</bdi>.'] : ['Used by <b>retailers</b> to upgrade <b>occasional customers into frequent purchasers</b>.', "Software can analyze a company's <b>customer list and a year's worth of sales data</b> to find <b>new market segments</b>."]} />
          <${Grow} />
          <${Talk} who="dice">${X('I can guess the future too!', 'أنا كمان بعرف أخمّن المستقبل!')}</${Talk}>
          <${Talk} who="curve" flip=${true}>${X('You have no history and no assumptions. That is only luck.', 'إنت معندكش داتا قديمة ولا افتراضات. ده حظ وبس.')}</${Talk}>`, t('Predictive analysis', 'الـ predictive analysis')),

        page(html`<${Fig} name="is-predict" head=${t('Move the assumption', 'حرّك الافتراض')} />`),

        page(html`<${Prac}>${pq('p-pred', /combining historical data with/)}</${Prac}>
          <${Grow} />
          <${Hand}>${t('past + assumption = prediction', 'اللي فات + افتراض = توقع')}</${Hand}>`),

        page(html`
          <${H1}>${t('Intelligence, not spying', 'مخابرات؟ لأ، business')}</${H1}>
          <${Def}>${X('<b>Business intelligence (BI):</b> involves gathering <b>enough of the right information</b>, in a <b>timely manner and usable form</b>, and <b>analyzing</b> it to have a <b>positive impact on business strategy, tactics, or operations</b>.', 'الـ <b>business intelligence (BI)</b>: نجمع <b>قدر كافي من المعلومات الصح</b>، في <b>الوقت المناسب وبشكل ينفع نستخدمه</b>، و <b>نحللها</b> عشان تأثر بشكل إيجابي على الـ <b>strategy أو الـ tactics أو الـ operations</b>.')}</${Def}>
          <${Def}>${X('<b>Competitive intelligence:</b> <b>limited to information about competitors</b> and the ways that knowledge affects strategy, tactics, and operations.', 'الـ <b>competitive intelligence</b>: <b>مقصورة على معلومات المنافسين</b>، وإزاي المعرفة دي بتأثر على الـ strategy والـ tactics والـ operations.')}</${Def}>
          <${P} small=${true}>${X('So competitive intelligence is <b>one part</b> of BI ‡.', 'يعني الـ competitive intelligence <b>جزء</b> من الـ BI ‡.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('Three checks for good BI: is it <b>enough</b>, is it <b>on time</b>, can I <b>use</b> it?', 'تلات أسئلة للـ BI الكويس: المعلومات <b>كفاية</b>؟ وصلت <b>في وقتها</b>؟ أقدر <b>أستخدمها</b>؟')}</${Box}>`, 'Business intelligence'),

        page(html`
          <${H2}>${t('Now protect your own side', 'دلوقتي احمي نفسك')}</${H2}>
          <${Def}>${X('<b>Counterintelligence:</b> the steps an organization takes to <b>protect information sought by "hostile" intelligence gatherers</b>.', 'الـ <b>counterintelligence</b>: الخطوات اللي الشركة بتاخدها عشان <b>تحمي معلوماتها من اللي بيحاولوا يجمعوها ضدها</b>.<span class="ltr">"protect information sought by hostile intelligence gatherers"</span>')}</${Def}>
          <${Def}>${X('<b>Data loss prevention (DLP):</b> systems designed to <b>lock down data within an organization</b>.', 'الـ <b>data loss prevention (DLP)</b>: أنظمة <b>بتقفل على الداتا جوه الشركة</b>.')}</${Def}>
          <${P} small=${true}>${X('DLP is important for two reasons:', 'الـ DLP مهم لسببين:')}</${P}>
          <${UL} items=${A ? ['أداة قوية للـ <b>counterintelligence</b>.', 'ضرورية عشان <b>تلتزم بالقوانين</b> اللي بتطلب من الشركات تحمي <b>داتا العملا الخاصة</b>.'] : ['a <b>powerful tool for counterintelligence</b>', 'a <b>necessity in complying with government regulations</b> that require companies to safeguard <b>private customer data</b>']} />
          <${Grow} />
          <${Talk} who="bug">${X('I only want to see your price list...', 'أنا بس عايز أبص على قايمة الأسعار...')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('This data does not leave the building.', 'الداتا دي مش بتخرج من هنا.')}</${Talk}>`),

        page(html`<${Fig} name="is-intel" head=${t('In, in, blocked, locked', 'داخلة، داخلة، ممنوعة، مقفولة')} />`),

        page(html`
          <${H2}>${t('Which one is it? (scenes: ours)', 'أنهي واحدة؟ (المواقف من عندنا)')}</${H2}>
          <${Sort} id="intel" bins=${[['BI', 'Business intelligence'], ['CI', 'Competitive intelligence'], ['CO', 'Counterintelligence'], ['DL', 'DLP system']]} items=${A ? [
            ['نحلل مبيعاتنا وآراء عملائنا ونغيّر الخطة', 0], ['نعرف المنافس هينزّل إيه السنة الجاية', 1], ['ندرّب الموظفين ميقولوش أسعارنا لحد', 2], ['برنامج بيمنع نسخ ملف العملا على فلاشة', 3], ['نقارن أسعار المنافسين بأسعارنا', 1], ['تقرير كامل وصل للمدير في وقته', 0]
          ] : [
            ['We analyze our own sales, then change the plan', 0], ['We learn what a competitor will launch next year', 1], ['We train employees not to tell anyone our prices', 2], ['A program stops copying the customer file to a USB stick', 3], ["We compare the competitors' prices with ours", 1], ['A complete report reaches the manager in time', 0]
          ]} />`),

        page(html`<${Prac}>${pq('p-ci', /Competitive intelligence covers every kind/)}<${Gap} h=${10} />${pq('p-dlp', /hospital must obey a law/)}</${Prac}>`),

        page(html`
          <${H2}>${t('An old friend from Lecture 2', 'سؤال قديم من محاضرة 2')}</${H2}>
          <${P} small=${true}>${X('<b>Midterm 2022/2023:</b> decision support systems, executive information systems, OLAP, business intelligence and business analytics have grown over time, but they all have had the <b>same goal</b>. Which one?', 'جه في midterm <bdi dir="ltr">2022/2023</bdi>: الـ DSS والـ EIS والـ OLAP والـ BI والـ business analytics كبروا مع الوقت، بس <b>هدفهم واحد</b>. إيه هو؟')}</${P}>
          <${Reveal} id="w-goal"><${Def}>${X('<b>Deriving the most value out of the data available.</b>', 'إنهم <b>يطلّعوا أكبر قيمة من الداتا الموجودة</b>.<span class="ltr">"deriving the most value out of the data available"</span>')}</${Def}></${Reveal}>
          <${TB} cols="1.1fr 1fr 1.3fr" head=${true} rows=${A ? [['المصطلح', 'الاتجاه', 'الكلمات المفتاح'], ['BI', 'نجمع ونحلل', 'كفاية، صح، في وقتها، تنفع'], ['Competitive', 'نجمع عن غيرنا', 'المنافسين بس'], ['Counter-intelligence', 'نحمي نفسنا', '<bdi dir="ltr">"hostile"</bdi>'], ['DLP', 'نحمي نفسنا', 'أنظمة بتقفل على الداتا']] : [['Term', 'Direction', 'Key words'], ['BI', 'Collect and analyze', 'enough of the right information, timely, usable'], ['Competitive', 'Collect about others', 'limited to competitors'], ['Counter-intelligence', 'Protect ourselves', '"hostile" intelligence gatherers'], ['DLP', 'Protect ourselves', 'systems that lock down data']]} />
          <${Grow} />
          <${Hand}>${t('intelligence comes in, counter keeps it in', 'الـ intelligence بتجيب معلومات، والـ counter بتمنع خروجها')}</${Hand}>`),
        page(html`
          <${H1}>${t('Split it, or copy it', 'وزّعها ولا انسخها')}</${H1}>
          <${Def}>${X('<b>Distributed database:</b> a database in which the data may be <b>spread across several smaller databases connected via telecommunications devices</b>.', 'الـ <b>distributed database</b>: الداتا ممكن تبقى <b>متوزعة على كذا database أصغر، متوصلين ببعض عن طريق أجهزة telecommunications</b>.')}</${Def}>
          <${P} small=${true}>${X('It gives corporations <b>more flexibility</b> in how databases are organized and used.', 'ميزتها إنها بتدي الشركات <b>مرونة أكتر</b> في تنظيم الـ databases واستخدامها.')}</${P}>
          <${Def}>${X('<b>Replicated database:</b> holds a <b>duplicate set of frequently used data</b>.', 'الـ <b>replicated database</b>: فيها <b>نسخة مكررة من الداتا اللي بتتستخدم كتير</b>.')}</${Def}>
          <${P} small=${true}>${X('A copy near the user means faster access, but the copies must be kept up to date ‡.', 'النسخة القريبة بتخلي الشغل أسرع، بس لازم النسخ تفضل متحدثة ‡.')}</${P}>
          <${Grow} />
          <${Two} a=${['Distributed', t('key word: <b>spread</b>, connected', 'الكلمة: <b>spread</b> يعني متوزعة')]} b=${['Replicated', t('key word: <b>duplicate</b>, copy', 'الكلمة: <b>duplicate</b> يعني نسخة')]} />`, t('Distributed databases', 'الـ databases الموزعة')),

        page(html`<${Fig} name="is-distributed" head=${t('Figure 5.23, The Use of a Distributed Database', 'شكل 5.23: استخدام الـ distributed database')} />`),

        page(html`
          <${H2}>${t('The story of Figure 5.23', 'حكاية شكل 5.23')}</${H2}>
          <${P} small=${true}>${X('A <b>clothing manufacturer</b> has computers at: (1) corporate <b>headquarters</b>, (2) the <b>research and development</b> center, (3) the <b>warehouse</b>, (4) a company-owned <b>retail store</b>.', 'مصنع <b>هدوم</b> عنده أجهزة في 4 أماكن: المقر الرئيسي <bdi dir="ltr">(1)</bdi>، ومركز البحث والتطوير <bdi dir="ltr">(2)</bdi>، والمخزن <bdi dir="ltr">(3)</bdi>، ومحل بيع تابع للشركة <bdi dir="ltr">(4)</bdi>.')}</${P}>
          <${P} small=${true}>${X('Headquarters is in the middle, with <b>two-way arrows</b> to the other three. The <b>user request</b> goes to computer 1.', 'المقر في النص، وبينه وبين التلاتة التانيين <b>أسهم في الاتجاهين</b>. و <b>طلب المستخدم</b> داخل على جهاز 1.')}</${P}>
          <${Def}>${X('Telecommunications systems link the computers, so users at <b>all locations</b> can access the <b>same distributed database</b>, no matter <b>where the data is actually stored</b>.', 'أنظمة الـ telecommunications بتوصل الأجهزة ببعض، فالمستخدمين في <b>كل الأماكن</b> يقدروا يوصلوا <b>لنفس الـ distributed database</b>، مهما كان <b>مكان تخزين الداتا الفعلي</b>.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('The word "warehouse" here is a <b>real building</b> full of clothes. A <b>data warehouse</b> is a database.', 'كلمة warehouse هنا <b>مخزن حقيقي</b> فيه هدوم. أما الـ <b>data warehouse</b> فهي database.')}</${Box}>`),

        page(html`<${Prac}>${pq('p-523', /user at headquarters asks for data/)}</${Prac}>`),

        page(html`
          <${H1}>${t('OLAP: you ask, it answers', 'الـ OLAP: اسأله يجاوبك')}</${H1}>
          <${Def}>${X('<b>Online analytical processing (OLAP):</b> software that allows users to <b>explore data from a number of different perspectives</b>.', 'الـ <b>OLAP</b> (اختصار online analytical processing): برنامج بيخلي المستخدم <b>يستكشف الداتا من زوايا مختلفة</b>.<span class="ltr">"software that allows users to explore data from a number of different perspectives"</span>')}</${Def}>
          <${UL} items=${A ? ['تحليله <b><bdi dir="ltr">top-down, query-driven</bdi></b>، يعني بتبدأ بسؤال وتنزل للتفاصيل.', 'محتاج <b>اختبار متكرر لنظريات المستخدم نفسه</b>.', 'محتاج <b>ذكاء بشري وتفاعل كبير</b> مع الـ database عشان توصل للمعلومة.'] : ['It provides <b>top-down, query-driven</b> data analysis.', 'It requires <b>repetitive testing of user-originated theories</b>.', 'It requires a great deal of <b>human ingenuity and interaction</b> with the database to find information.']} />
          <${Grow} />
          <${Talk} who="mgr">${X('I <b>think</b> sales fell because of one city.', 'أنا <b>شاكك</b> إن المبيعات نزلت بسبب مدينة واحدة.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Good theory. Ask me by city, then by month, then by product ‡.', 'اسألني بالمدينة، وبعدها بالشهر، وبعدها بالمنتج ‡.')}</${Talk}>`, 'OLAP'),

        page(html`<${Fig} name="is-olap" head=${t('Prove it or drop it', 'أثبتها أو انساها')} />`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who finds the answer? (the roles are ours, the facts are Table 5.9)", 'كلام الليلة: مين بيلاقي الإجابة؟ (الحوار من عندنا، والمعلومات من جدول 5.9)')} />
          <${Chat} names=${['OLAP', 'Data mining']} lines=${A ? [
            [0, 'أنا <b><bdi dir="ltr">top-down</bdi></b>. لازم حد يسألني الأول.'], [1, 'وأنا <b><bdi dir="ltr">bottom-up</bdi></b>. ببدأ من الداتا <b>وأكتشف</b> لوحدي.'],
            [0, 'المستخدم بتاعي لازم يكون <b>فاهم الداتا والشغل</b> كويس جدًا.'], [1, 'والمستخدم بتاعي لازم <b>يثق في الأدوات</b>.'],
            [0, 'هو صاحب النظرية وأنا بختبرها.'], [1, 'وأنا بطلّع <b>hypotheses</b> صحيحة وتستاهل.'],
            [0, 'بس في الآخر هدفنا واحد.'], [1, 'أيوه: <b>تحليل الداتا واتخاذ القرار</b>.']
          ] : [
            [0, 'I am <b>top-down</b>. Somebody must ask me first.'], [1, 'I am <b>bottom-up</b>. I start from the data and <b>discover</b>.'],
            [0, 'My user must be <b>very knowledgeable</b> of the data and its business context.'], [1, 'My user must <b>trust the tools</b>.'],
            [0, 'He brings the theory. I test it.'], [1, 'I uncover valid and worthwhile <b>hypotheses</b>.'],
            [0, 'Still, we have the same purpose.'], [1, 'Yes: <b>data analysis and decision making</b>.']
          ]} />`),

        page(html`
          <${H2}>${t('Table 5.9, ready for the exam', 'جدول 5.9 جاهز للامتحان')}</${H2}>
          <${TB} cols=".8fr 1fr 1fr" head=${true} rows=${A ? [['', 'OLAP', 'Data mining'], ['الهدف', 'دعم تحليل الداتا واتخاذ القرار', 'دعم تحليل الداتا واتخاذ القرار'], ['نوع التحليل', '<bdi dir="ltr">Top-down, query-driven</bdi>', '<bdi dir="ltr">Bottom-up, discovery-driven</bdi>'], ['مهارة المستخدم', 'فاهم الداتا والشغل بتاعها كويس جدًا', 'يثق إن الأدوات هتطلّع hypotheses صحيحة وتستاهل']] : [['', 'OLAP', 'Data mining'], ['Purpose', 'Supports data analysis and decision making', 'Supports data analysis and decision making'], ['Type of analysis supported', '<b>Top-down, query-driven</b> data analysis', '<b>Bottom-up, discovery-driven</b> data analysis'], ['Skills required of user', 'Must be <b>very knowledgeable</b> of the data and its business context', 'Must <b>trust in data-mining tools</b> to uncover valid and worthwhile hypotheses']]} />
          <${Grow} />
          <${Box} kind="watch">${S('The <b>purpose</b> row is the same for both. Only the <b>type of analysis</b> and the <b>skills</b> differ.', 'سطر <b>الهدف</b> واحد في الاتنين. الفرق في <b>نوع التحليل</b> و <b>مهارة المستخدم</b> بس.')}</${Box}>
          <${Hand}>${t('OLAP: you have the idea. Mining: the tool has it.', 'في الـ OLAP الفكرة منك، وفي الـ mining الفكرة من الأداة')}</${Hand}>`),

        page(html`
          <${H2}>${t('OLAP, mining, or both?', 'ده OLAP ولا mining ولا الاتنين؟')}</${H2}>
          <${Sort} id="olap" bins=${[['O', 'OLAP'], ['M', 'Data mining'], ['B', t('Both', 'الاتنين')]]} items=${A ? [
            ['بيدعم اتخاذ القرار', 2], ['بيبدأ من سؤال المستخدم', 0], ['بيكتشف النمط لوحده', 1], ['التحليل <bdi dir="ltr">bottom-up</bdi>', 1], ['محتاج اختبار متكرر لنظريات المستخدم', 0], ['المستخدم لازم يثق في الأدوات', 1], ['محتاج ذكاء بشري وتفاعل كبير', 0]
          ] : [
            ['Supports decision making', 2], ['Starts from the user\'s query', 0], ['Discovers the pattern by itself', 1], ['Bottom-up analysis', 1], ['Repetitive testing of user-originated theories', 0], ['The user must trust the tools', 1], ['Much human ingenuity and interaction', 0]
          ]} />`),

        page(html`<${Prac}>${pq('p-olap', /asks one query after another/)}<${Gap} h=${10} />${pq('p-olaptf', /OLAP supports bottom-up/)}</${Prac}>`),

        page(html`
          <${H1}>${t('More kinds of databases', 'أنواع databases تانية')}</${H1}>
          <${UL} items=${A ? [
            'الـ <b>object-oriented database</b>: بتخزن <b>الداتا ومعاها تعليمات معالجتها</b>. وبتستخدم <b>OODBMS</b> عشان يوفر واجهة للمستخدم واتصال بالبرامج التانية.',
            'الـ <b>object-relational DBMS</b> واختصاره ORDBMS: بيسمح <b>لأطراف تالتة تضيف أنواع داتا وعمليات جديدة</b>.',
            'الـ <b>visual databases</b>: ممكن تتخزن في بعض الـ object-relational databases أو في أنظمة special-purpose.',
            'الـ <b>virtual database systems</b>: بتخلي databases مختلفة <b>تشتغل كأنها نظام واحد موحد</b>.',
            'الـ <b>spatial data technology</b>: نخزن الداتا ونوصلها <b>حسب الأماكن اللي بتوصفها</b>.'
          ] : [
            '<b>Object-oriented database:</b> stores <b>both data and its processing instructions</b>. It uses an object-oriented DBMS (<b>OODBMS</b>) to provide a user interface and connections to other programs.',
            '<b>Object-relational DBMS (ORDBMS):</b> provides the ability for <b>third parties to add new data types and operations</b> to the database.',
            '<b>Visual databases:</b> can be stored in some object-relational databases or special-purpose database systems.',
            '<b>Virtual database systems:</b> allow different databases to <b>work together as a unified database system</b>.',
            '<b>Spatial data technology:</b> using a database to store and access data <b>according to the locations it describes</b>.'
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('visual = pictures. virtual = many that look like one ‡', 'الـ visual صور، والـ virtual كذا database كأنهم واحدة ‡')}</${Hand}>`, t('Other database systems', 'أنظمة تانية')),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${Match} id="kinds" left=${['Object-oriented', 'ORDBMS', 'Virtual', 'Spatial', 'Replicated']} right=${A ? ['بترتب الداتا حسب <b>المكان</b>', 'نسخة <b>مكررة</b> من داتا بتتستخدم كتير', 'الداتا ومعاها <b>تعليمات معالجتها</b>', 'كذا database <b>كأنهم نظام واحد</b>', '<b>طرف تالت</b> يضيف أنواع داتا وعمليات'] : ['data by the <b>locations</b> it describes', 'a <b>duplicate</b> set of frequently used data', 'data and its <b>processing instructions</b>', 'different databases as <b>one unified</b> system', '<b>third parties</b> add data types and operations']} answer=${[2, 4, 3, 0, 1]} />`),

        page(html`<${Prac}>${pq('p-ord', /third parties to add new data types/)}<${Gap} h=${10} />${pq('p-virt', /Two merged companies/)}</${Prac}>`),

        page(html`
          <${H2}>${t('Three links on the slide', 'تلات لينكات في السلايد')}</${H2}>
          <${P} small=${true}>${X('"Related data topics" gives only three links, with no text. The class lecture notes book explains them:', 'السلايد فيه 3 لينكات بس من غير شرح. وكتاب المحاضرات بيشرحهم:')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['NoSQL', 'بيخزن الداتا بأشكال <b>غير الجداول</b>. أربع أنواع: key-value و document و graph و column'], ['Big data', 'داتا أكبر وأعقد من إن الأدوات التقليدية تتعامل معاها'], ['Hadoop', 'برنامج <b>open source</b> بيخزن ويعالج داتا ضخمة على سيرفرات كتير. جزئين: MapReduce للمعالجة و HDFS للتخزين']] : [['NoSQL', 'stores data by means <b>other than two-dimensional tables</b>. Four types: key-value, document, graph, column'], ['Big data', 'data sets too large and complex for traditional data-processing tools'], ['Hadoop', 'open-source framework for extremely large data sets on many servers. Two parts: MapReduce (processing) and HDFS (storage)']]} />
          <${Dumb} qa=${A ? [['الـ data mart هو distributed database؟', 'لأ. الـ mart <b>جزء</b> من الـ warehouse. والـ distributed داتا <b>متوزعة</b> على كذا database متوصلين.'], ['والـ DaaS هو distributed؟', 'مش بالضرورة ‡. الـ DaaS عن <b>مين</b> بيخزن ويدير: الـ service provider.']] : [['Is a data mart a distributed database?', 'No. A mart is a <b>subset</b> of the warehouse. Distributed means the data is <b>spread</b> across several connected databases.'], ['Is DaaS a distributed database?', 'Not necessarily ‡. DaaS is about <b>who</b> stores and administers it: the service provider.']]} />
          <${Grow} />`),

        page(html`
          <${H1}>${t('The chapter summary', 'ملخص الشابتر')}</${H1}>
          <${P} small=${true}>${X('Four ideas come from <b>Lecture 8</b>:', 'أربع أفكار من <b>محاضرة 8</b>:')}</${P}>
          <${TB} cols="1fr 1.7fr" rows=${A ? [['Data', 'من أغلى الموارد عند الشركة'], ['Entity', 'فئة عامة من الأشياء بنجمع عنها داتا ونخزنها ونحافظ عليها'], ['Traditional file-oriented applications', 'فيها غالبًا program-data dependence'], ['Relational model', 'بيحط الداتا في جداول من بُعدين']] : [['Data', 'one of the most valuable resources that a firm possesses'], ['Entity', 'generalized class of objects for which data is collected, stored, and maintained'], ['File-oriented applications (traditional)', 'often characterized by program-data dependence'], ['Relational model', 'places data in two-dimensional tables']]} />
          <${P} small=${true}>${X('<b>DBMS:</b> a group of programs used as an <b>interface</b> between a database and its users and other application programs. Its <b>four basic functions</b>:', 'الـ <b>DBMS</b>: مجموعة برامج بتشتغل <b>كواجهة</b> بين الـ database والمستخدمين والبرامج التانية. ووظايفه الأساسية <b>أربعة</b>:')}</${P}>
          <${UL} items=${A ? ['يوفر <b>user views</b>', '<b>ينشئ ويعدّل</b> الـ database', '<b>يخزن ويسترجع</b> الداتا', '<b>يعالج</b> الداتا ويطلّع <b>reports</b>'] : ['providing <b>user views</b>', '<b>creating and modifying</b> the database', '<b>storing and retrieving</b> data', '<b>manipulating</b> data and generating <b>reports</b>']} />
          <${Grow} />`, t('Summary', 'الملخص')),

        page(html`
          <${H2}>${t('Written questions they asked', 'أسئلة مقالي جت قبل كده')}</${H2}>
          <${P} small=${true}>${X('<b>Final 2023/2024</b> (4 marks for four terms): define domain of an attribute, schema, data dictionary, and <b>OLAP</b>.', 'جه في final <bdi dir="ltr">2023/2024</bdi> (4 درجات على 4 مصطلحات): عرّف الـ domain والـ schema والـ data dictionary والـ <b>OLAP</b>.')}</${P}>
          <${Reveal} id="w-olap" label=${t('Show the OLAP answer', 'ورّيني إجابة الـ OLAP')}><${Def}><span dir="ltr" style=${{ display: 'block' }}>Software that allows users to explore data from a number of different perspectives. It provides top-down, query-driven data analysis.</span></${Def}></${Reveal}>
          <${P} small=${true}>${X('<b>Final 2022/2023</b> (4 marks for three terms): define schema, domain of an attribute, and <b>data mining</b>.', 'جه في final <bdi dir="ltr">2022/2023</bdi> (4 درجات على 3 مصطلحات): عرّف الـ schema والـ domain والـ <b>data mining</b>.')}</${P}>
          <${Reveal} id="w-dm" label=${t('Show the data mining answer', 'ورّيني إجابة الـ data mining')}><${Def}><span dir="ltr" style=${{ display: 'block' }}>An information-analysis tool that involves the automated discovery of patterns and relationships in a data warehouse. Example: market basket analysis.</span></${Def}></${Reveal}>
          <${Grow} />
          <${Hand}>${t('Schema, domain and data dictionary are in Lecture 8.', 'الـ schema والـ domain والـ data dictionary في محاضرة 8')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Practise three long answers', 'اتدرب على تلات إجابات طويلة')}</${H2}>
          <${P} small=${true}>${X('<b>1.</b> Explain the elements of a data warehouse with a diagram.', 'السؤال الأول: اشرح عناصر الـ data warehouse برسمة.')}</${P}>
          <${Reveal} id="l1"><${Hand}>${t('3 sources, extraction, cleanup, warehouse, query and analysis tools, end user', 'المصادر، وبعدها السحب، والتنضيف، والـ warehouse، وأدوات التحليل، والمستخدم')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>2.</b> Name the seven data-mining applications.', 'السؤال التاني: اذكر تطبيقات الـ data mining السبعة.')}</${P}>
          <${Reveal} id="l2"><${Hand}>${t('branding, churn, direct marketing, fraud, basket, segmentation, trend', 'التطبيقات: branding و churn و direct marketing و fraud و basket و segmentation و trend')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>3.</b> Compare OLAP and data mining.', 'السؤال التالت: قارن بين الـ OLAP والـ data mining.')}</${P}>
          <${Reveal} id="l3"><${Hand}>${t('same purpose; type of analysis; skills of the user', 'الهدف واحد، والفرق في نوع التحليل ومهارة المستخدم')}</${Hand}></${Reveal}>
          <${Grow} />
          <${Hand}>${t('(these three are ours, not from an exam)', '(التلاتة دول من عندنا، مش من امتحان)')}</${Hand}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>DBA</b> مع الـ users على المحتوى ومع الـ programmers على الـ standards. والـ <b>data administrator</b> بيحط المبادئ الثابتة.', 'الـ <b>DaaS</b>: التخزين والإدارة على الـ provider، والدخول من خلال network.', 'اختيار الـ DBMS: الحجم، والتكلفة، والمستخدمين مع بعض، والأداء، والتكامل، والبايع.', 'الـ <b>warehouse</b> معلومات من مصادر كتير، والـ <b>mart</b> جزء منها، والـ <b>mining</b> اكتشاف أوتوماتيك للأنماط.', 'الترتيب: سحب، تنضيف، تخزين، أدوات تحليل، مستخدم.', 'الـ <b>predictive analysis</b>: داتا قديمة وافتراضات.', 'الـ <b>BI</b> بتجمع وتحلل، والـ <b>counterintelligence</b> والـ <b>DLP</b> بيحموا.', 'الـ <b>distributed</b> متوزعة، والـ <b>replicated</b> نسخة.', 'الـ <b>OLAP</b> من فوق لتحت بسؤال، والـ mining من تحت لفوق بالاكتشاف.'
          ] : [
            '<b>DBA</b>: users (content) and programmers (standards). <b>Data administrator</b>: consistent principles.', '<b>DaaS</b>: stored and administered by the provider, accessed over a network.', 'Choosing a DBMS: size, cost, concurrent users, performance, integration, vendor.', '<b>Warehouse</b>: information from many sources. <b>Mart</b>: a subset. <b>Mining</b>: automated discovery of patterns.', 'Order: extract, clean, store, query and analyze, end user.', '<b>Predictive analysis</b>: historical data + assumptions.', '<b>BI</b> gathers and analyzes. <b>Counterintelligence</b> and <b>DLP</b> protect.', '<b>Distributed</b>: spread. <b>Replicated</b>: a duplicate.', '<b>OLAP</b>: top-down, query-driven. <b>Mining</b>: bottom-up, discovery-driven.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You found the gold', 'لقيت الدهب')}</${H1}>
            <${P}>${t('Extract it, clean it, store it, ask it. Now test yourself.', 'اسحب، نضّف، خزّن، واسأل. دلوقتي اختبر نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
