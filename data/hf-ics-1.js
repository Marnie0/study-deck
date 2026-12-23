// Head First chapter for Introduction to Computer Science Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Computer Systems and the Digital Revolution: digital revolution, information age, digitization, the four phases, four names, the computer and its operations, CPU, memory, storage,
// computer science and informatics, data / information / knowledge, the types of computers (Lec 02 and LAB 1), portable and embedded computers, the five characteristics.
// Every fact comes from the lecture's notes; analogies, scenes and jokes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics1')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics1';
    s.textContent = `
.hfb .hf-ics1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-ics1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-ics1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics1-tb.en > span{ font-family:var(--body); line-height:1.28; }
.hfb .hf-ics1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ics1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ics1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ics1-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-ics1-two p{ line-height:1.52; }
.hfb .hf-ics1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c1; }
.hfb .hf-ics1-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:c1; }
.hfb .hf-ics1-ol li::before{ content:counter(c1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ics1-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-ics1-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-ics1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ics1-tabs{ display:flex; gap:4px; }
.hfb .hf-ics1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-ics1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-ics1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-ics1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-ics1-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-ics1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); font-size:14.5px; line-height:1.6; }
.hfb .hf-ics1-pick{ display:grid; gap:4px; }
.hfb .hf-ics1-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ics1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ics1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-ics1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-ics1-flow{ display:grid; grid-template-columns:1fr 14px 1fr 14px 1fr; align-items:stretch; direction:ltr; }
.hfb .hf-ics1-flow > div{ border:1.6px solid var(--hf-k); border-radius:8px; padding:8px 5px; text-align:center; font-size:13.5px; line-height:1.3; color:var(--ink); min-width:0; }
.hfb .hf-ics1-flow > div b{ display:block; font:800 13.5px/1.2 var(--body); color:var(--hf-k); margin-bottom:3px; }
.hfb .hf-ics1-flow > div.x{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hfb .hf-ics1-flow > div.x b{ color:var(--paper); }
.hfb .hf-ics1-flow > i{ align-self:center; text-align:center; font-style:normal; color:var(--hf-k); }
.hfb .hf-ics1-chips{ display:flex; flex-wrap:wrap; gap:4px; direction:ltr; }
.hfb .hf-ics1-chips span{ font:600 13px/1.2 var(--body); border:1.4px solid var(--hf-line); border-radius:6px; padding:4px 6px; background:var(--paper); color:var(--ink); }
.hfb .hf-ics1-line{ display:grid; gap:0; }
.hfb .hf-ics1-line > div{ display:grid; grid-template-columns:78px 1fr; gap:12px; font-size:14px; line-height:1.36; color:var(--ink); }
.hfb .hf-ics1-line > div > b{ font:800 14px/1.36 var(--body); color:var(--hf-k); }
.hfb .hf-ics1-line > div > span{ border-left:3px solid var(--hf-k); padding:0 0 12px 11px; } .hf-ar .hf-ics1-line > div > span{ border-left:0; border-right:3px solid var(--hf-k); padding:0 11px 12px 0; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); }
`;
    document.head.appendChild(s);
  }

  // A scene, a few choices, a reason: used for the type of computer and for the characteristic (our own scenes)
  function Game({ id, scenes, opts, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-ics1-game hf-in">
      <div className="hf-ics1-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-ics1-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-ics1-pick" dir="ltr">${opts.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-ics1-fb">${p == null ? ask : ar ? (p === s.a ? 'صح! ' : 'مش ده. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }
  const TYPES = ['PC', 'Workstation', 'Minicomputer', 'Mainframe', 'Supercomputer'];
  const TSC = [
    { a: 2, en: 'One desk-sized computer serves the 60 employees of one department at the same time.', ar: 'جهاز واحد بحجم المكتب بيخدم 60 موظف في قسم واحد في نفس الوقت.', w: '60 is between 10 and hundreds of users.', wa: 'الـ 60 بين 10 ومئات المستخدمين.' },
    { a: 4, en: 'Controlling satellites needs an answer with extraordinary speed.', ar: 'التحكم في الأقمار الصناعية محتاج سرعة خارقة.', w: 'extraordinary speed is the key word of this type.', wa: 'السرعة الخارقة هي الكلمة المفتاح هنا.' },
    { a: 1, en: 'One designer needs more power than a normal PC, and a monitor of higher quality.', ar: 'مصمم واحد محتاج قوة أكتر من الـ PC العادي، وشاشة جودتها أعلى.', w: 'still single-user, but stronger, with a higher-quality monitor.', wa: 'لسه مستخدم واحد، بس معالج أقوى وشاشة أحسن.' },
    { a: 3, en: 'A large organization: 3000 people use the same computer simultaneously.', ar: 'مؤسسة كبيرة: 3000 شخص على نفس الكمبيوتر في نفس الوقت.', w: 'many hundreds or thousands of users simultaneously.', wa: 'مئات كتير أو آلاف في نفس الوقت.' },
    { a: 0, en: 'You write a report at home, alone, on a small and cheap computer.', ar: 'إنت بتكتب تقرير في البيت لوحدك، على جهاز صغير ورخيص.', w: 'small, single-user, based on a microprocessor.', wa: 'صغير ولمستخدم واحد ومبني على microprocessor.' }
  ];
  const TRAITS = ['Speed', 'Accuracy', 'Diligence', 'Storage Capability', 'Versatility'];
  const CSC = [
    { a: 2, en: 'Hour nine of the calculations. It is still as fast and as correct as in the first minute.', ar: 'الساعة التاسعة من الحسابات، ولسه سريع وصح زي أول دقيقة.', w: 'the same speed and accuracy from the start till the end.', wa: 'نفس السرعة والدقة من الأول للآخر.' },
    { a: 1, en: 'It divides two numbers, and all 10 decimal places are right.', ar: 'قسم رقمين، والعشر أرقام اللي بعد العلامة كلهم صح.', w: 'a high degree of accuracy, up to 10 decimal places.', wa: 'دقة عالية لحد 10 أرقام بعد العلامة.' },
    { a: 4, en: 'A letter now, music a moment later, then a document to print.', ar: 'دلوقتي جواب، وبعد لحظة موسيقى، وبعدها ورقة تتطبع.', w: 'different types of tasks with the same ease.', wa: 'أنواع شغل مختلفة بنفس السهولة.' },
    { a: 0, en: 'Millions of instructions are finished in one second.', ar: 'ملايين التعليمات خلصت في ثانية واحدة.', w: 'millions of instructions per second is how fast it is.', wa: 'ملايين التعليمات في الثانية معناها هو سريع قد إيه.' },
    { a: 3, en: 'A file you saved years ago opens again when you ask for it.', ar: 'ملف حفظته من سنين، واتفتح أول ما طلبته.', w: 'data is stored and retrieved whenever required.', wa: 'البيانات بتتخزن وترجع وقت ما تحب.' }
  ];

  // the black box of computer science: choose a problem, see input and output (our own problems)
  const PROB = [['45, 80, 62', '62.3', 'the average', 'المتوسط'], ['Dog, Apple, Cat', 'Apple, Cat, Dog', 'in order', 'ترتيب أبجدي'], ['2 and 5', '7', 'the sum', 'الجمع']];
  function BlackBox() {
    const ar = useAr(), [k, setK] = H.K.useSlot('bb', 0), p = PROB[k];
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '8px' }}><div className="hf-ics1-flow"><div><b>Input</b>${p[0]}</div><i>→</i><div className="x"><b>Computer Science</b>${ar ? '؟' : '?'}</div><i>→</i><div><b>Output</b>${p[1]}</div></div>
      <div className="hf-row">${PROB.map((x, j) => html`<button key=${j} className=${'hf-btn' + (j === k ? ' solid' : '')} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${ar ? x[3] : x[2]}</button>`)}</div></div>`;
  }

  H.chapters.ics[1] = {
    title: 'Computer Systems and the Digital Revolution', kicker: 'Chapter 1', run: 'computer systems',
    ar: { title: 'أنظمة الكمبيوتر والـ Digital Revolution', kicker: 'الفصل 1', run: 'أنظمة الكمبيوتر' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ics1-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key; en = an English table in both languages
      const TB = ({ cols, rows, head, en }) => html`<div className=${'hf-ics1-tb hf-in' + (en ? ' en' : '')} dir=${en ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const Line = ({ rows }) => html`<div className="hf-ics1-line hf-in">${rows.map((r, i) => html`<div key=${i}><b><bdi dir="ltr">${r[0]}</bdi></b><span>${T(r[1])}</span></div>`)}</div>`;
      const Flow = ({ a, b, c, x }) => html`<div className="hf-ics1-flow hf-in"><div><b>${a[0]}</b>${a[1]}</div><i>→</i><div className=${x ? 'x' : ''}><b>${b[0]}</b>${b[1]}</div><i>→</i><div><b>${c[0]}</b>${c[1]}</div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const SHEET = t('From Sheet 1', 'من Sheet 1');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Look around the room. How many computers can you count? Now count again: is there a television? A microwave? A car outside?', 'بص حواليك في الأوضة. شايف كام كمبيوتر؟ عدّ تاني: فيه تليفزيون؟ ميكروويف؟ عربية بره؟')}</${Box}>
          <${P} small=${true}>${X('Your second number is probably bigger. By the end of this chapter you will know why, and you will be able to name the type of each one.', 'غالبًا الرقم التاني طلع أكبر. في آخر الفصل هتعرف ليه، وهتقدر تسمّي نوع كل واحد.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('A fact or a correction that is <b>not on the slides</b>.', 'علامة لمعلومة أو تصحيح <b>مش في السلايدز</b>.')}</span></div>
            <div className="row"><span className="hf-hand">${t('ours', 'مننا')}</span><span>${t('Examples marked "ours" are not from the slides.', 'الأمثلة المكتوب عليها "من عندنا" مش من السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>أنظمة الكمبيوتر` : html`Chapter one<br/>Computer systems`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('They Are Everywhere. What Are They?', 'موجودين في كل حتة. بس هما إيه؟')}</${H1}></div>
          <${Talk} who="dev">${X('I use a computer all day. Surely I know what it is.', 'أنا على الكمبيوتر طول اليوم. أكيد عارف هو إيه.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Good. Then <b>define</b> it, in the words of the exam.', 'حلو. طب <b>عرّفه</b>، بكلام الامتحان.')}</${Talk}>
          <${P}>${X('In this chapter: <b>what computers do and how they work</b>, the <b>correct terms</b> for computers and their components, and a <b>comparison between the categories</b> of computers.', 'في الفصل ده: الكمبيوتر <b>بيعمل إيه وبيشتغل إزاي</b>، و <b>المصطلحات الصح</b> ليه ولأجزائه، و <b>مقارنة بين أنواعه</b>.')}</${P}>
          <${P} small=${true}>${X('Hardware parts come in Lecture 2, and the booting steps in Lecture 7.', 'أجزاء الـ hardware في المحاضرة 2، وخطوات الـ booting في المحاضرة 7.')}</${P}>`, t('The digital revolution', 'الـ digital revolution')),

        page(html`
          <${H1}>${t('A process and a period', 'واحدة عملية وواحدة فترة')}</${H1}>
          <${Def}>${X('<b>The Digital Revolution</b> is an <b>ongoing process</b> of social, political, and economic <b>change</b> brought about by <b>digital technology</b>, such as computers and the Internet.', 'الـ <b>Digital Revolution</b> عملية <b>لسه مستمرة</b> من التغيير الاجتماعي والسياسي والاقتصادي، سببها الـ digital technology زي الكمبيوتر والإنترنت.<span class="ltr">"an ongoing process of social, political, and economic change brought about by digital technology"</span>')}</${Def}>
          <${Def}>${X('<b>Information Age</b> is a <b>period</b> in history when <b>information is easy to access and affects many aspects</b> of everyday life, from the economy to politics and social relationships.', 'الـ <b>Information Age</b> <b>فترة</b> في التاريخ، المعلومة فيها <b>سهل توصلها وبتأثر على حاجات كتير</b> في حياتنا: الاقتصاد والسياسة والعلاقات.<span class="ltr">"a period in history when information is easy to access"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('revolution = process (ongoing), age = period', 'الثورة عملية مستمرة، والعصر فترة')}</${Hand}>
          <${Talk} who="dev" think=${true}>${X('So the revolution is not finished. I am inside it.', 'يعني الثورة لسه مخلصتش. أنا جواها.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Digitization', 'الـ Digitization')}</${H1}>
          <${Def}>${X('<b>Digitization</b> is a <b>process of converting</b> text, numbers, sound, photos, and video <b>into data</b> that can be processed by digital devices.', 'الـ <b>Digitization</b> هي <b>عملية تحويل</b> النص والأرقام والصوت والصور والفيديو <b>لـ data</b> الأجهزة الرقمية تقدر تعالجها.<span class="ltr">"a process of converting text, numbers, sound, photos, and video into data"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>The significant advantage:</b> books, movies, songs, conversations, documents, and photos can all be distilled down to a <b>common set of signals</b> that <b>do not require separate devices</b>.', '<b>الميزة الكبيرة:</b> الكتب والأفلام والأغاني والمكالمات والمستندات والصور كلها بتبقى <b>نفس نوع الإشارات</b>، فـ <b>مش محتاج جهاز لكل حاجة</b>.')}</${P}>
          <${Talk} who="cam">${X('I needed film. My sister the record player needed records.', 'أنا كنت محتاجة فيلم. وأختي الـ record player كانت محتاجة أسطوانات.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Give me signals. I do not mind if they were a song or a photo.', 'هاتولي إشارات. مش فارق معايا كانت أغنية ولا صورة.')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('(this chat is ours)', '(الكلام ده من عندنا)')}</${Hand}>`, t('Digitization', 'الـ digitization')),

        page(html`<${Fig} name="ic-digitize" head=${t('Five different things, one kind of signals', 'خمس حاجات مختلفة، ونفس نوع الإشارات')} />`),

        page(html`
          <${H2}>${t('From analog to digital', 'من الـ analog للـ digital')}</${H2}>
          <${P} small=${true}>${X('The slides show old things beside the new ones:', 'السلايدات فيها الحاجات القديمة جنب الجديدة:')}</${P}>
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['قبل (analog)', 'بعد (digital)'], ['ساعة جيب', 'ساعة رقمية'], ['كاميرا فيلم', 'كاميرا رقمية'], ['تليفزيون قديم', 'تليفزيون رقمي مسطح'], ['جرامافون، وبعده record player، وبعده راديو كاسيت', 'مشغل موسيقى رقمي'], ['كومة ورق', 'مجلدات على الكمبيوتر']] : [['Before (analog)', 'After (digital)'], ['Pocket watch', 'Digital watch'], ['Film camera', 'Digital camera'], ['Old TV', 'Flat digital TV'], ['Gramophone, then record player, then radio cassette', 'Digital music player'], ['A pile of paper', 'Folders on a computer']]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-dig', /example of digitization/)}</${Box}>`),

        page(html`
          <${H1}>${t('When did it begin?', 'بدأت إمتى؟')}</${H1}>
          <${Line} rows=${A ? [['1939–1945', '<b>الحرب العالمية التانية:</b> المهندسين بنوا <b>أول digital computers</b> عشان <b>فك الشفرات</b> و <b>حساب مسار الصواريخ</b>.'], ['1950s', 'الكمبيوتر بدأ <b>يتباع للشركات</b> عشان <b>المرتبات</b> (payroll) و <b>إدارة المخزون</b> (inventory management).'], ['1980s', '<b>بعض المؤرخين</b> شايفين التمانينات بداية الثورة الرقمية.']] : [['1939–1945', '<b>World War II:</b> engineers built the <b>first digital computers</b> for <b>breaking codes</b> and <b>calculating missile trajectories</b>.'], ['1950s', 'Computers were <b>marketed for business applications</b>, such as <b>payroll</b> and <b>inventory management</b>.'], ['1980s', '<b>Some historians</b> mark the 1980s as the beginning of the digital revolution.']]} />
          <${Box} kind="watch">${S('Three different questions: the <b>first</b> digital computers (the war), computers for <b>business</b> (1950s), and the start of the <b>revolution</b> (1980s, some historians).', 'دول تلات أسئلة مختلفة: <b>أول</b> digital computers (الحرب)، والكمبيوتر <b>للشركات</b> (الخمسينات)، وبداية <b>الثورة</b> (التمانينات عند بعض المؤرخين).')}</${Box}>
          <${Grow} />
          <${Hand}>${t('trap: "first ones, 1950s, payroll" mixes two dates', 'الفخ: يخلط أول كمبيوتر بتاريخ الشركات')}</${Hand}>`, t('Dates and phases', 'التواريخ والمراحل')),

        page(html`<${Fig} name="ic-phases" head=${t('The four phases, in order', 'المراحل الأربعة بالترتيب')} />`),

        page(html`
          <${H2}>${t('Phase or phrase?', 'وصّل كل مرحلة بكلامها')}</${H2}>
          <${P} small=${true}>${X('Tap a phase, then what the slide says about it.', 'اضغط على المرحلة، وبعدها على كلام السلايد عنها.')}</${P}>
          <${Match} id="ph" left=${['1. Data Processing', '2. Personal Computing', '3. Network Computing', '4. Cloud Computing']} right=${A ? ['أجهزة متوصلة ببعض وبتشارك وصلة الإنترنت', 'أجهزة ضخمة ومعقدة وغالية عند الشركات الكبيرة والحكومة', 'المعلومات والتطبيقات والتواصل والتخزين عن طريق الإنترنت', 'كل جهاز لوحده ومش متوصل بشبكة'] : ['computers connected together, sharing the Internet connection', 'huge, complex, and expensive devices in big corporations and government agencies', 'access to information, applications, communication, and storage over the Internet', 'self-contained units, not connected to networks']} answer=${[1, 3, 0, 2]} />
          <${Grow} />
          <${Hand}>${t('Our trick: one big, one mine, many joined, all in the sky.', 'حيلة من عندنا: جهاز ضخم، فجهازي لوحدي، فأجهزة متوصلة، فكله على السحابة.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Four names', 'أربع أسماء')}</${H1}>
          <${P} small=${true}>${X('Learn each name <b>with its own contribution</b>. The easy trap is to swap them.', 'احفظ كل اسم <b>مع اللي عمله</b>. أسهل فخ إنهم يتبدلوا.')}</${P}>
          <${TB} cols="1fr 1.7fr" head=${true} en=${true} rows=${[['Person', 'Contribution'], ['Ismail al-Jazari', 'Invented the first programmable humanoid <b>robots</b> in <b>1206</b>.'], ['Ada Lovelace', "Writer of the world's first computer <b>program</b>."], ['George Boole', 'Invented <b>Boolean logic</b>, the basis of modern digital computer logic.'], ['Alan Turing', '<b>Father</b> of theoretical computer science and artificial intelligence.']]} />
          <${Talk} who="dev">${X('A programmable robot in 1206? That is more than 800 years ago!', 'روبوت بيتبرمج سنة 1206؟ ده من أكتر من 800 سنة!')}</${Talk}>
          <${Grow} />
          <${Hand}>${t('al-Jazari: robots. Lovelace: program. Boole: logic. Turing: father.', 'الجزري روبوتات، و Lovelace برنامج، و Boole منطق، و Turing الأب')}</${Hand}>`, t('Four names', 'أربع أسماء')),

        page(html`
          <${H2}>${t('Who did what?', 'مين عمل إيه؟')}</${H2}>
          <${Match} id="who" left=${['Alan Turing', 'Ada Lovelace', 'al-Jazari', 'George Boole']} right=${A ? ['أول برنامج كمبيوتر في العالم', 'أبو علوم الكمبيوتر النظرية والذكاء الاصطناعي', 'أساس منطق الكمبيوتر الرقمي الحديث', 'أول روبوتات بتتبرمج، سنة 1206'] : ['wrote the first computer program in the world', 'father of theoretical computer science and artificial intelligence', 'the basis of modern digital computer logic', 'the first programmable humanoid robots, 1206']} answer=${[1, 0, 3, 2]} />
          <${Grow} />
          <${Hand}>${t('tap a name first, then the work', 'اضغط على الاسم الأول، وبعده على شغله')}</${Hand}>`),

        page(html`
          <${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>
            ${pq('p-boole', /Modern digital computer logic/)}<${Gap} h=${12} />
            ${pq('p-war', /first digital computers were built in the 1950s/)}</${Box}>`),

        page(html`
          <${H1}>${t('So, what is a computer?', 'طب إيه هو الكمبيوتر؟')}</${H1}>
          <${P} small=${true}>${X('The word <b>computer</b> is derived from <b>compute</b>, that is, <b>to calculate</b>.', 'كلمة <b>computer</b> جاية من كلمة compute، يعني <b>يحسب</b>.')}</${P}>
          <${Def}>${X('A computer is an <b>electronic device, operating under the control of instructions stored in its own memory</b> that can accept data (<b>input</b>), process the data according to specified rules, produce information (<b>output</b>), and store the information for future use.', 'جهاز <b>إلكتروني</b> بيشتغل <b>تحت تحكم تعليمات متخزنة في الـ memory بتاعته</b>: بيستقبل بيانات، ويعالجها حسب قواعد، ويطلّع معلومات، ويخزنها.<span class="ltr">"an electronic device, operating under the control of instructions stored in its own memory that can accept data (input), process the data according to specified rules, produce information (output), and store the information for future use"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('quoted in the midterm: learn it by heart', 'دي جت بالنص في الـ midterm: احفظها')}</${Hand}>
          <${Grow} />
          <${Talk} who="lens">${X('<b>Its own memory.</b> Those three words were in the question.', 'ركّز في <b>its own memory</b>. الكلمات دي كانت في السؤال.')}</${Talk}>`, t('What is a computer?', 'يعني إيه computer؟')),

        page(html`
          <${H2}>${t('Two more ways to say it', 'وفيه صيغتين كمان')}</${H2}>
          <${P} small=${true}>${X("<b>This year's lecture:</b> a <b>programmable, electronic device</b> that accepts data (<b>input</b>), performs operations on that data (<b>processing</b>), and stores the data (<b>storage</b>) or results (<b>output</b>) as needed.", '<b>محاضرة السنة دي:</b> جهاز <b>إلكتروني وبيتبرمج</b>، بياخد بيانات (input)، ويعمل عليها عمليات (processing)، ويخزن البيانات (storage) أو النتايج (output) حسب الحاجة.')}</${P}>
          <${P} small=${true}>${X('<b>LAB 1:</b> a <b>programmable, electronic, digital device</b> that accepts data, performs operations on the data, presents the results and stores the data or results as needed.', 'كلام الـ <b>LAB 1</b>: جهاز <b>بيتبرمج وإلكتروني ورقمي</b>، بياخد البيانات ويعمل عليها عمليات ويعرض النتايج ويخزن.')}</${P}>
          <${Box} kind="brain">${S('What does "<b>programmable</b>" add? The same machine plays music and writes letters. Who decides?', 'كلمة <b>programmable</b> بتزوّد إيه؟ نفس الجهاز بيشغل موسيقى وبيكتب جواب. مين اللي بيقرر؟')}</${Box}>
          <${P} small=${true}>${X('<b>Programmable</b> means that a computer will do <b>whatever the instructions (program) tell it to do</b>. Programs determine the tasks the computer will perform.', '<b>الإجابة:</b> الكمبيوتر بيعمل <b>اللي التعليمات (الـ program) تقوله عليه</b>. يعني البرنامج هو اللي بيحدد الشغل.')}</${P}>
          <${Grow} />
          <${Hand}>${t('three wordings, the same four operations', 'تلات صيغ، ونفس الأربع عمليات')}</${Hand}>`),

        page(html`
          <${H2}>${t('Four primary operations', 'أربع عمليات أساسية')}</${H2}>
          <${OL} items=${A ? ['الـ <b>Input</b>: <b>إدخال</b> البيانات للكمبيوتر.', 'الـ <b>Processing</b>: <b>تنفيذ عمليات</b> على البيانات.', 'الـ <b>Output</b>: <b>عرض</b> النتايج.', 'الـ <b>Storage</b>: <b>حفظ</b> البيانات أو البرامج أو الـ output لبعدين.'] : ['<b>Input:</b> entering data into the computer.', '<b>Processing:</b> performing operations on the data.', '<b>Output:</b> presenting the results.', '<b>Storage:</b> saving data, programs or output for future use.']} />
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-tf', /programmable electronic device that accepts/)}</${Box}>`),

        page(html`<${Fig} name="ic-ops" head=${t('The laptop on the slide: 2 and 5', 'اللابتوب اللي في السلايد: 2 و 5')} />`),

        page(html`
          <${H2}>${t('They asked for the definition', 'سألوا عن التعريف')}</${H2}>
          <${Box} kind="exam">${mq('e-own', /operating under the control of instructions/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('memory is inside the computer; the computer is the whole device', 'الـ memory جزء جوه الكمبيوتر، والكمبيوتر هو الجهاز كله')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-tool', /electronic tool that allows/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('input + processed + output in one sentence = the whole computer', 'إدخال ومعالجة وإخراج في جملة واحدة: يبقى الكمبيوتر كله')}</${Hand}>`),

        page(html`
          <${H1}>${t('Five functionalities', 'خمس وظايف')}</${H1}>
          <${P} small=${true}>${X('Any digital computer carries out five functions in gross terms:', 'أي digital computer بيعمل خمس وظايف بشكل عام:')}</${P}>
          <${OL} items=${A ? ['بياخد البيانات كـ <b>input</b>.', '<b>بيخزن</b> البيانات والتعليمات في الـ memory، ويستخدمها وقت الحاجة.', '<b>بيعالج</b> البيانات ويحولها لمعلومات مفيدة.', '<b>بيطلّع</b> الـ output.', '<b>بيتحكم</b> في الأربع خطوات اللي فاتوا.'] : ['Takes data as <b>input</b>.', '<b>Stores</b> the data/instructions in its memory and uses them when required.', '<b>Processes</b> the data and converts it into useful information.', '<b>Generates the output</b>.', '<b>Controls</b> all the above four steps.']} />
          <${Flow} a=${['Data', t('goes in', 'داخلة')]} b=${['Processing', t('inside', 'جوه')]} c=${['Information', t('comes out', 'طالعة')]} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Four or five?</b> "Primary <b>operations</b>": four. "<b>Functionalities</b>": five, the same four plus <b>control</b>.', '<b>أربعة ولا خمسة؟</b> لو قال primary <b>operations</b> يبقوا أربعة. ولو قال <b>functionalities</b> يبقوا خمسة: نفسهم وزيادة عليهم الـ <b>control</b>.')}</${Box}>`, t('Five functionalities', 'الوظايف الخمسة')),

        page(html`
          <${H1}>${t('Inside: the CPU', 'من جوه: الـ CPU')}</${H1}>
          <${P} small=${true}>${X('In a computer, <b>most processing takes place</b> in a component called the <b>Central Processing Unit</b> or <b>CPU</b>.', '<b>معظم المعالجة</b> بتحصل في جزء اسمه الـ <b>CPU</b>.<span class="ltr">Central Processing Unit</span>')}</${P}>
          <${P} small=${true}>${X('The CPU of most modern computers is a <b>microprocessor</b>: an <b>electronic component</b> that can be <b>programmed to perform tasks</b> based on data it receives.', 'الـ CPU في معظم الأجهزة الحديثة هو <b>microprocessor</b>: <b>قطعة إلكترونية بتتبرمج تعمل مهام</b> حسب البيانات اللي بتوصلها.')}</${P}>
          <${Flow} a=${['Unsorted', 'Bowtie, Dog, Apple, Cat']} b=${['CPU', '']} c=${['Sorted', 'Apple, Bowtie, Cat, Dog']} x=${true} />
          <${Grow} />
          <${Box} kind="exam">${mq('e-cpu', /most processing takes place/)}</${Box}>`, t('CPU, memory, storage', 'الـ CPU والـ memory والـ storage')),

        page(html`
          <${Fireside} sub=${t('Tonight: Memory and Storage. Who keeps your work?', 'الليلة: الـ Memory والـ Storage. مين فيهم شايل شغلك؟')} />
          <${Chat} names=${['Memory', 'Storage']} lines=${A ? [
            [0, 'كل حاجة بتعدّي عليا الأول. أنا <b>شايلة البيانات مؤقتًا</b> وهي مستنية.'],
            [1, 'مستنية إيه بالظبط؟'],
            [0, 'مستنية <b>تتعالج، أو تتخزن، أو تطلع</b>.'],
            [1, 'وبعدين بتجيلي أنا. عندي بتفضل بشكل <b>دايم</b>.'],
            [0, 'بس إنت بعيد عن الشغل!'],
            [1, 'ده دوري. أنا للي <b>مش محتاجين نعالجه دلوقتي</b>.'],
            [0, 'يعني أنا المكتب، وإنت الدولاب.'],
            [1, 'بالظبط. وإنتي <b>محدودة</b>، وأنا <b>كبير</b>.']
          ] : [
            [0, 'Everything passes by me first. I <b>temporarily hold data</b> that is waiting.'],
            [1, 'Waiting for what, exactly?'],
            [0, 'To be <b>processed, stored, or output</b>.'],
            [1, 'And then it comes to me, and stays on a <b>permanent basis</b>.'],
            [0, 'But you are far from the action!'],
            [1, 'That is my job: data <b>not immediately needed for processing</b>.'],
            [0, 'So I am the desk, and you are the cupboard.'],
            [1, 'Exactly. And you are <b>limited</b>, while I am <b>large</b>.']
          ]} />
          <${Grow} />
          <${Hand}>${t('(desk and cupboard: our analogy)', '(المكتب والدولاب تشبيه من عندنا)')}</${Hand}>`),

        page(html`<${Fig} name="ic-micro" head=${t('Follow one list through the computer', 'امشي ورا قايمة واحدة جوه الكمبيوتر')} />`),

        page(html`
          <${H2}>${t('Files, programs, software', 'الـ file والـ program والـ software')}</${H2}>
          <${Def}>${X('<b>File:</b> a <b>named collection of data</b> that exists on a <b>storage medium</b>, such as a hard disk, CD, DVD, or flash drive.', 'الـ <b>file</b>: <b>مجموعة بيانات ليها اسم</b> موجودة على <b>وسيط تخزين</b>، زي الـ hard disk أو الـ CD أو الـ DVD أو الـ flash drive.')}</${Def}>
          <${Def}>${X('<b>Computer program:</b> a <b>series of instructions</b> that tells a computer how to carry out processing tasks.', 'الـ <b>program</b>: <b>سلسلة تعليمات</b> بتقول للكمبيوتر يعمل المهام إزاي.')}</${Def}>
          <${P} small=${true}>${X('Programs form the <b>software</b> that sets up a computer to do a specific task. When a computer <b>"runs" software</b>, it performs the instructions.', 'البرامج بتكوّن الـ <b>software</b> اللي بيجهّز الكمبيوتر لمهمة معينة. ولما الكمبيوتر يعمل <b>run</b>، يبقى بينفذ التعليمات.')}</${P}>
          <${Two} a=${['Application', t('Helps a <b>person</b> carry out a task. Example: word processing.', 'بيساعد <b>الإنسان</b> يعمل مهمة. مثال: كتابة المستندات.')]} b=${['System', t('Helps the <b>computer system</b> monitor itself to function efficiently. Example: operating system.', 'بيساعد <b>الكمبيوتر</b> يراقب نفسه ويشتغل بكفاءة. مثال: الـ operating system.')]} />
          <${Grow} />
          <${Hand}>${t('details in Lecture 2 and Lecture 7', 'التفاصيل في المحاضرة 2 والمحاضرة 7')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Memory, storage, file or program?', 'أنهي واحد فيهم؟')}>${S('M = memory, S = storage, F = file, P = program.', 'الحروف: M للـ memory، و S للـ storage، و F للـ file، و P للـ program.')}</${Box}>
          <${Sort} id="msfp" bins=${[['M', 'Memory'], ['S', 'Storage'], ['F', 'File'], ['P', 'Program']]} items=${A ? [
            ['بيانات ليها اسم', 2], ['سلسلة تعليمات', 3], ['مكان بيشيل مؤقتًا', 0], ['مكان دايم', 1], ['الكمبيوتر بيعمله run', 3], ['مكان الانتظار قبل المعالجة', 0]
          ] : [
            ['A named collection of data', 2], ['A series of instructions', 3], ['Holds data temporarily', 0], ['Keeps data permanently', 1], ['The computer "runs" it', 3], ['Data waits here to be processed', 0]
          ]} />
          <${Grow} />
          <${Hand}>${t('temporarily = memory, permanent = storage', 'مؤقتًا يعني memory، ودايم يعني storage')}</${Hand}>`),

        page(html`
          <${H1}>${t('Computer science: open the box', 'الـ computer science: افتح الصندوق')}</${H1}>
          <${Def}>${X('<b>Computer science</b> is the study of <b>computation</b> and <b>information</b>. It is <b>fundamentally problem-solving</b>.', 'الـ <b>computer science</b> دراسة <b>الحوسبة</b> (computation) و <b>المعلومات</b> (information). وأساسه <b>حل المشاكل</b>.<span class="ltr">"the study of computation and information"</span>')}</${Def}>
          <${P} small=${true}>${X('Take some <b>input</b> (details about our problem) and generate some <b>output</b> (the solution to our problem). The <b>"black box"</b> in the middle is the computer science.', 'بناخد <b>input</b> (تفاصيل المشكلة) ونطلّع <b>output</b> (الحل). والـ <b>black box</b> اللي في النص هو الـ computer science نفسه.')}</${P}>
          <${BlackBox} />
          <${Hand}>${t('tap a problem (our own three)', 'اضغط على مشكلة (التلاتة من عندنا)')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('Choose a problem from your day. Input? Output?', 'اختار مشكلة من يومك. إيه الـ input والـ output؟')}</${Box}>`, t('Computer science', 'الـ computer science')),

        page(html`
          <${H2}>${t('Its fields: 19, and more', 'مجالاته: 19 ولسه')}</${H2}>
          <${P} small=${true}>${X('The fields are <b>theoretical and practical disciplines</b>. The slide shows 19 and a box with "..".', 'المجالات منها <b>النظري ومنها العملي</b>. السلايد فيه 19 ولسه فيه (خانة "..").')}</${P}>
          <div className="hf-ics1-chips hf-in">${['Programming Concepts & Languages', 'Data Structures', 'Algorithms', 'Databases', 'Operating Systems', 'Computer Architecture', 'Parallel & Distributed Computation', 'Data/Digital Communication & Computer Networks', 'Computer Security & Cryptography', 'Software Engineering', 'Human-Computer Interaction', 'Digital Signal & Image Processing', 'Computer Graphics', 'Computer Vision', 'Robotics', 'Artificial Intelligence & Machine Learning', 'Statistics', 'Linear Algebra', 'Discrete Math'].map((x, i) => html`<span key=${i}>${x}</span>`)}</div>
          <${Grow} />
          <${Hand}>${t('the exercise wants only 3: Algorithms, Databases, Operating Systems', 'التمرين طالب 3 بس، زي الـ Algorithms والـ Databases والـ Robotics')}</${Hand}>`),

        page(html`
          <${H1}>${t('Informatics', 'الـ Informatics')}</${H1}>
          <${Def}>${X('<b>Informatics</b> is the <b>application of methods from the computer and information sciences in other fields of science</b>. It is also a <b>field in its own right</b>.', 'الـ <b>informatics</b> هو <b>تطبيق طرق علوم الكمبيوتر والمعلومات في مجالات علم تانية</b>. وهو كمان <b>مجال قائم بذاته</b>.<span class="ltr">"the application of methods from the computer and information sciences in other fields of science"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>The names:</b> prefix the term, usually with a Greek root or two: <b>bioinformatics, neuro-informatics, psycho-informatics, ecoinformatics</b>. All are well-established subfields behind many of the most exciting recent discoveries in their parent disciplines.', '<b>الأسماء:</b> بنحط قبل الكلمة مقطع، غالبًا يوناني. ودي فروع راسخة ووراها اكتشافات حديثة كتير في علومها الأصلية.<span class="ltr">bioinformatics, neuro-informatics, psycho-informatics, ecoinformatics</span>')}</${P}>
          <${Grow} />
          <${Talk} who="lens">${X('Computer science alone, or computer science <b>inside another science</b>? The second one is informatics.', 'علوم كمبيوتر لوحدها، ولا علوم كمبيوتر <b>جوه علم تاني</b>؟ التانية هي الـ informatics.')}</${Talk}>`, t('Informatics', 'الـ informatics')),

        page(html`
          <${H2}>${t('Seven examples (1 to 4)', 'سبع أمثلة (من 1 لـ 4)')}</${H2}>
          <${TB} cols="1fr 1.8fr" en=${true} rows=${[
            ['Psycho-informatics', 'Emerging [research] discipline: tools and techniques from the computer and information sciences to improve the <b>acquisition, organization, and synthesis of psychological data</b>.'],
            ['Ecoinformatics (ecological informatics)', 'The application of computer/information science in <b>Ecology and Environmental science</b>.'],
            ['Business Informatics (BI)', 'Combines <b>economics, business administration, information technology, and concepts of computer science</b>.'],
            ['Geographic Information Science (GIScience, GISc)', 'Techniques to <b>capture, represent, process, and analyze geographic information</b>, using Geographic Information Systems "GIS" (software tools).']]} />
          <${Grow} />
          <${Hand}>${t('BI here = Business Informatics. In Lecture 5: Business Intelligence.', 'الـ BI هنا Business Informatics. في المحاضرة 5 معناها Business Intelligence.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Seven examples (5 to 7), and health', 'سبع أمثلة (من 5 لـ 7)، والصحة')}</${H2}>
          <${TB} cols="1.12fr 1.75fr" en=${true} rows=${[
            ['Engineering Informatics', 'Use of information and the design of <b>information structures</b> that facilitate the <b>practice of engineering</b>.'],
            ['Astroinformatics', 'Combines <b>astronomy</b>, data science, machine learning, informatics, and communications technologies.'],
            ['Disaster Informatics (Crisis)', 'Information &amp; technology in the <b>preparation, mitigation, response, and recovery</b> phases of disasters and other emergencies.'],
            ['Health informatics', 'The <b>generation, processing, storage, and use</b> of health-related data, information, and knowledge.']]} />
          <${P} small=${true}>${X('<b>Under health informatics:</b> Bioinformatics, Biomedical, Medical, Clinical, Nursing, Pharmacy, and Public Health Informatics (and more).', 'تحت الـ <b>health informatics</b> سبع فروع (ولسه فيه):<span class="ltr">Bioinformatics, Biomedical, Medical, Clinical, Nursing, Pharmacy, Public Health Informatics</span>')}</${P}>`),

        page(html`
          <${H2}>${t('Which field?', 'أنهي فرع؟')}</${H2}>
          <${P} small=${true}>${X('The exercise asks: define informatics and mention <b>5</b> applied fields.', 'التمرين طالب التعريف و <b>5</b> فروع.')}</${P}>
          <${Match} id="inf" left=${['Psycho', 'Eco', 'Business', 'Astro', 'Disaster']} right=${A ? ['التجهيز والاستجابة والتعافي في الطوارئ', 'الاقتصاد وإدارة الأعمال', 'البيانات النفسية', 'علم الفلك', 'علم البيئة'] : ['preparation, response, recovery', 'economics and business administration', 'psychological data', 'astronomy', 'ecology and environmental science']} answer=${[2, 4, 1, 3, 0]} />
          <${Grow} />
          <${Hand}>${t('the first half of the name tells you the other science', 'أول نص من الاسم بيقولك العلم التاني')}</${Hand}>`),

        page(html`
          <${H1}>${t('Data', 'الـ Data')}</${H1}>
          <${Def}>${X('<b>Data:</b> <b>raw, unorganized facts</b> (can be in the form of <b>text, graphics, audio, or video</b>).', 'الـ <b>data</b>: <b>حقايق خام مش منظمة</b>، ممكن تبقى نص أو رسومات أو صوت أو فيديو.<span class="ltr">"raw, unorganized facts"</span>')}</${Def}>
          <${P} small=${true}>${X('Lec 02 says: facts and figures which <b>relay something specific</b> but which are <b>not organized in any way</b> and which provide <b>no further information regarding patterns</b>; <b>unstructured</b> facts and figures; symbols.', 'كلام Lec 02: حقايق وأرقام بتقول حاجة محددة بس <b>مش منظمة</b>، و <b>مش بتقولك حاجة عن أي نمط</b> (pattern). يعني unstructured أو symbols.')}</${P}>
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-data', /can be in the form of text/)}</${Box}>`, t('Data, information, knowledge', 'الـ data والـ information والـ knowledge')),

        page(html`
          <${H2}>${t('Information', 'الـ Information')}</${H2}>
          <${Def}>${X('<b>Information:</b> data that has been <b>processed into a meaningful form</b> (Lec 02: <b>processed to be useful</b>). It is <b>data with relevance and purpose</b>.', 'الـ <b>information</b>: بيانات <b>اتعالجت وبقى ليها معنى</b> وبقت مفيدة. يعني بيانات <b>ليها علاقة وهدف</b>.<span class="ltr">"data that has been processed into a meaningful form"</span>')}</${Def}>
          <${P} small=${true}>${X('To become information, data must be <b>contextualized, categorized, calculated and condensed</b>. It answers <b>"who", "what", "where", and "when"</b>.', 'عشان الـ data تبقى information لازم <b>تتحط في سياق، وتتصنف، وتتحسب، وتتلخص</b>. وبتجاوب على <b>مين وإيه وفين وإمتى</b>.<span class="ltr">contextualized, categorized, calculated, condensed</span>')}</${P}>
          <${Flow} a=${['Data', '']} b=${['Information processing', '']} c=${['Information', 'data + meaning']} x=${true} />
          <${P} small=${true}>${X('<b>Information processing</b> is converting data into information.', 'الـ <b>information processing</b> هي تحويل الـ data لـ information.')}</${P}>
          <${Grow} />
          <${Hand}>${t('four Cs and four Ws', 'أربع كلمات بحرف C، وأربع أسئلة بحرف W')}</${Hand}>`),

        page(html`
          <${H2}>${t('Knowledge', 'الـ Knowledge')}</${H2}>
          <${Def}>${X('<b>Knowledge:</b> the <b>application of data and information</b>; it is closely linked to <b>doing</b> and implies <b>know-how and understanding</b>. It answers <b>"how"</b> questions.', 'الـ <b>knowledge</b>: <b>تطبيق</b> الـ data والـ information، ومرتبطة <b>بالعمل</b> ومعناها <b>خبرة وفهم</b>. وبتجاوب على <b>إزاي</b>.<span class="ltr">"the application of data and information"</span>')}</${Def}>
          <${P} small=${true}>${X('Processing <b>data</b> produces information. Processing <b>information</b> produces knowledge.', 'لما نعالج الـ <b>data</b> تطلع information. ولما نعالج الـ <b>information</b> تطلع knowledge.')}</${P}>
          <${TB} cols="1fr 1.3fr" en=${true} rows=${[['Data ↓', 'words, images, numbers'], ['Information ↓', 'purpose, meaning, process'], ['Knowledge', 'structure, growth, system']]} />
          <${Hand}>${t('(the words in the Lec 02 figure)', '(الكلمات اللي في رسمة Lec 02)')}</${Hand}>
          <${Grow} />
          <${Box} kind="watch">${S('The figure writes "contextualized" on the arrow to <b>knowledge</b>. The text puts it at the step to <b>information</b>. In a definition, follow the text.', 'الرسمة كاتبة contextualized على سهم الـ <b>knowledge</b>. لكن النص حاططها في خطوة الـ <b>information</b>. في التعريف امشي ورا النص.')}</${Box}>`),

        page(html`<${Fig} name="ic-dik" head=${t('Three marks climb the ladder', 'تلات درجات بيطلعوا السلم')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Data, information or knowledge?', 'أنهي واحدة فيهم؟')}>${S('D = data, I = information, K = knowledge. (Our own items)', 'الحروف: D للـ data، و I للـ information، و K للـ knowledge. (من عندنا)')}</${Box}>
          <${Sort} id="dik" bins=${[['D', 'Data'], ['I', 'Information'], ['K', 'Knowledge']]} items=${A ? [
            ['الأرقام 38 و 39 و 40', 0], ['حرارة المريض زادت درجة كل يوم', 1], ['إزاي نعالج المريض', 2], ['كلمات متسجلة من غير ترتيب', 0], ['مين جاب أعلى درجة', 1], ['الامتحان إمتى وفين', 1], ['إزاي طالب ضعيف يتحسن', 2]
          ] : [
            ['38, 39, 40', 0], ["The patient's temperature rose 1 degree a day", 1], ['How to treat the patient', 2], ['Recorded words in no order', 0], ['Who got the highest mark', 1], ['When and where the exam is', 1], ['How a weak student can improve', 2]
          ]} />`),

        page(html`
          <${H2}>${t('The written question', 'السؤال المقالي')}</${H2}>
          <${Box} kind="exam"><p className="hf-p small" dir="ltr"><b>Midterm 2023/24:</b> "What is Data, Information and Knowledge?"</p></${Box}>
          <${P} small=${true}>${X('Say it aloud first. Then open the answer.', 'قول الإجابة بصوت عالي الأول، وبعدها افتحها.')}</${P}>
          <${Reveal} id="w-dik"><${OL} items=${A ? ['الـ <b>data</b>: حقايق وأرقام خام مش منظمة.<span class="ltr">unstructured facts and figures</span>', 'الـ <b>information</b>: بيانات اتعالجت عشان تبقى مفيدة، وليها هدف. مين وإيه وفين وإمتى.<span class="ltr">data that are processed to be useful</span>', 'الـ <b>knowledge</b>: تطبيق الاتنين، خبرة وفهم. إزاي.<span class="ltr">application of data and information</span>', 'العلاقة: معالجة الـ data بتطلّع information، ومعالجة الـ information بتطلّع knowledge.'] : ['<b>Data:</b> facts and figures not organized in any way; unstructured (symbols).', '<b>Information:</b> data that are processed to be useful: contextualized, categorized, calculated and condensed. Relevance and purpose. Who, what, where, when.', '<b>Knowledge:</b> application of data and information; linked to doing; know-how and understanding. How.', '<b>Relation:</b> processing data produces information, and processing information produces knowledge.']} /></${Reveal}>
          <${Grow} />
          <${Hand} red=${true}>${t('add one small example: 45, 80, 62', 'زوّد مثال صغير: الدرجات التلاتة')}</${Hand}>`),

        page(html`
          <${H1}>${t('Five types, by size and power', 'خمس أنواع حسب الحجم والقوة')}</${H1}>
          <${TB} cols="auto 1fr" en=${true} rows=${[
            ['1. PC', 'a <b>small, single-user</b> computer based on a <b>microprocessor</b>'],
            ['2. Workstation', 'a <b>powerful, single-user</b> computer: like a PC, but a <b>more powerful microprocessor</b> and a <b>higher-quality monitor</b>'],
            ['3. Minicomputer', '<b>multi-user</b>: from <b>10 to hundreds</b> of users simultaneously'],
            ['4. Mainframe', '<b>powerful multi-user</b>: <b>many hundreds or thousands</b> of users simultaneously'],
            ['5. Supercomputer', '<b>extremely fast</b>: <b>hundreds of millions of instructions per second</b>']]} />
          <${Grow} />
          <${Hand}>${t('hundreds of millions: the lecture\'s number. Real ones are far faster today ‡', 'مئات الملايين ده رقم المحاضرة. الحقيقي النهارده أسرع بكتير ‡')}</${Hand}>`, t('Five types of computers', 'أنواع الكمبيوتر الخمسة')),

        page(html`<${Fig} name="ic-users" head=${t('Be the examiner: change the clues', 'خليك الممتحن: غيّر الكلمات المفتاح')} />`),

        page(html`
          <${H2}>${t('Name that computer (5 scenes, ours)', 'سمّي الكمبيوتر (5 مواقف من عندنا)')}</${H2}>
          <${Game} id="ty" scenes=${TSC} opts=${TYPES} ask=${t('Look for the key word, then pick the type.', 'دوّر على الكلمة المفتاح واختار النوع.')} />`),

        page(html`
          <${H2}>${t('One keyword decides', 'كلمة واحدة بتحسمها')}</${H2}>
          <${Box} kind="exam">${mq('e-mini', /from 10 to hundreds/)}</${Box}>`),

        page(html`
          <${Box} kind="exam">${mq('e-main', /many hundreds or thousands/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('10 to hundreds: mini. Hundreds or thousands: main.', 'من 10 لمئات: mini. ومئات أو آلاف: main.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-work', /more powerful microprocessor and a higher/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('"more powerful than..." what? Than a PC.', 'أقوى من مين؟ من الـ PC.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-main2', /hundreds of thousands of users/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('the paper wrote "of" where the slide has "or"', 'الورقة كاتبة of، والسلايد فيه or')}</${Hand}>`),

        page(html`
          <${H2}>${t('The empty table: single-user', 'الجدول الفاضي: لمستخدم واحد')}</${H2}>
          <${P} small=${true}>${X('A PC has a microprocessor, a <b>keyboard</b> for entering data, a <b>monitor</b> for displaying information, and a <b>storage device</b> for saving data.', 'الـ PC فيه microprocessor و <b>keyboard</b> للإدخال و <b>monitor</b> للعرض و <b>جهاز تخزين</b> للحفظ.')}</${P}>
          <${P} small=${true}>${X('The slide asks for this comparison and leaves it empty. Cells with ‡ are ours.', 'السلايد طالب المقارنة دي وسايبها فاضية. الخانات اللي عليها ‡ من عندنا.')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} en=${true} rows=${[['', 'PC', 'Workstation'], ['Price', 'Cheap', 'More than a PC ‡'], ['Processing speed', 'Lowest of the five ‡', 'Faster than a PC ‡'], ['Storage capacity', 'Smallest ‡', 'Larger than a PC ‡'], ['Powerful', 'Least powerful', 'More powerful than a PC'], ['Users', 'Single-user', 'Single-user'], ['Computer size', 'Small', 'About the size of a PC ‡'], ['Companies size', 'Individuals, homes, small offices ‡', 'Engineers and designers who need more power ‡']]} />
`, t('The comparison table', 'جدول المقارنة')),

        page(html`
          <${H2}>${t('The empty table: the big three', 'الجدول الفاضي: التلاتة الكبار')}</${H2}>
          <${TB} cols="62px 1fr 1fr 1.08fr" head=${true} en=${true} rows=${[['', 'Mini', 'Mainframe', 'Super'], ['Price', 'Less than a mainframe', 'Very expensive (£100,000 upwards)', 'Most expensive (several million dollars)'], ['Speed', 'Between workstation and mainframe ‡', 'Millions of instructions per second', 'Hundreds of millions of instructions per second'], ['Storage', 'Medium ‡', 'Very large ‡', 'Very large ‡'], ['Power', 'Many jobs once done only by mainframes', 'Powerful', 'Most powerful']]} />
          <${Grow} />
          <${Hand}>${t('from the PC to the supercomputer: price, speed and power grow', 'من الـ PC للـ supercomputer: السعر والسرعة والقوة بيزيدوا')}</${Hand}>`),

        page(html`
          <${TB} cols="50px 1.12fr 1fr 1fr" head=${true} en=${true} rows=${[['', 'Mini', 'Mainframe', 'Super'], ['Users', '10 to hundreds', 'Many hundreds or thousands', 'Shared by many ‡'], ['Size', 'Desk-sized', 'Large, in specific rooms', 'About 5200 square feet'], ['Used in', 'Medium-sized organizations or departments', 'Large organizations', 'Very large scientific or military centres ‡']]} />
          <${Grow} />
          <${Box} kind="exam" title=${SHEET}>${mq('s-org', /Large Organization often use/)}</${Box}>`),

        page(html`
          <${H1}>${t('LAB 1 counts six', 'الـ LAB 1 بيعدّ ستة')}</${H1}>
          <${P} small=${true}>${X('According to <b>physical size, processing power, and price</b>:', 'حسب <b>الحجم والقوة والسعر</b>:')}</${P}>
          <${TB} cols="1fr" en=${true} rows=${[['1. Supercomputers'], ['2. Mainframes'], ['3. Minicomputers (midrange servers)'], ['4. Microcomputers (personal computers)'], ['5. Mobile devices (portable computers)'], ['6. Embedded computers']]} />
          <${Box} kind="watch">${S('<b>Two lists, no contradiction.</b> "By size and power": five, with the <b>workstation</b>. "Six basic types": no workstation, but <b>mobile</b> and <b>embedded</b>. The microcomputer is the PC.', '<b>قايمتين ومفيش تعارض.</b> لو قال by size and power يبقوا خمسة ومنهم الـ <b>workstation</b>. ولو قال six يبقى من غيرها، وبزيادة الـ <b>mobile</b> والـ <b>embedded</b>. والـ microcomputer هو الـ PC.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('five in Lec 02, six in LAB 1', 'خمسة في Lec 02، وستة في LAB 1')}</${Hand}>`, t('Six types in LAB 1', 'الست أنواع في الـ lab')),

        page(html`<${Fig} name="ic-lab6" head=${t('Six cards to turn', 'ست كروت تقلّب فيهم')} />`),

        page(html`<${Box} kind="exam" title=${SHEET}>${mq('s-main', /main types of computers are/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('any three of the six LAB 1 types fit the blanks', 'أي تلات أنواع من ستة الـ lab ينفعوا')}</${Hand}>`),

        page(html`
          <${Interview} title=${t('Mainframe, live', 'لقاء مع الـ Mainframe')} sub=${t("This week's interview (ours): \"No, I am not a supercomputer\"", 'لقاء الأسبوع (من عندنا): "لأ، أنا مش supercomputer"')} lines=${A ? [
            ['المذيع', 'إنت والـ supercomputer واحد؟'],
            ['الـ mainframe', 'لأ. هو كلمته <b>السرعة</b>، لمهمة واحدة صعبة زي توجيه الصواريخ. أنا كلمتي <b>مستخدمين كتير</b> و <b>بيانات كتير</b>.'],
            ['المذيع', 'يعني بتعمل إيه؟'],
            ['الـ mainframe', 'مهام مختلفة <b>لناس كتير في نفس الوقت</b>، وملايين التعليمات في الثانية.'],
            ['المذيع', 'ومين بيشغلك؟'],
            ['الـ mainframe', 'متخصصين. والمستخدم العادي <b>دخوله محدود</b>.'],
            ['المذيع', 'وساكن فين؟ وبكام؟'],
            ['الـ mainframe', 'في <b>أوض مخصوصة</b> ليا. وتمني من <bdi dir="ltr">£100,000</bdi> وطالع.']
          ] : [
            ['Host', 'Are you the same as a supercomputer?'],
            ['Mainframe', 'No. Its word is <b>speed</b>, for one demanding job such as missile guidance. My words are <b>many users</b> and <b>large volumes of data</b>.'],
            ['Host', 'So what do you do?'],
            ['Mainframe', 'Different tasks <b>for several people at the same time</b>, at millions of instructions per second.'],
            ['Host', 'Who operates you?'],
            ['Mainframe', 'Specialists. Ordinary users have only <b>limited access</b>.'],
            ['Host', 'Where do you live, and for how much?'],
            ['Mainframe', 'In <b>specific rooms</b> designed for me. £100,000 upwards.']
          ]} />`),

        page(html`<${Box} kind="exam">${mq('e-sat', /missile guidance systems and satellites/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('extraordinary speed = supercomputer', 'سرعة خارقة يعني supercomputer')}</${Hand}>`),

        page(html`<${Box} kind="exam">${mq('e-sup', /characteristic of a supercomputer/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('most powerful and most expensive: remember both', 'أقوى نوع وأغلى نوع: افتكر الاتنين')}</${Hand}>`),

        page(html`
          <${H2}>${t('Sheet 1, Question 1: the table', 'السؤال الأول في Sheet 1: الجدول')}</${H2}>
          <${TB} cols="78px 1fr 1fr 1fr" head=${true} en=${true} rows=${[['', 'Main-frames', 'Minicom-puters', 'Micro-computer'], ['Size', 'Large machines', 'Desk-sized', 'Small, CPU based on a micro-processor'], ['Used for', 'Very large volumes of data', 'Powerful jobs once only done by mainframes', 'Least powerful, most widely used; desk-top or carried'], ['Operated by', 'Specialists', 'Personnel specifically trained in an application', 'Anyone requiring modest computing facilities']]} />
          <${Grow} />
          <${Hand}>${t('these are the words of LAB 1', 'ده كلام الـ LAB 1')}</${Hand}>`, t('Sheet 1 table', 'جدول Sheet 1')),

        page(html`
          <${TB} cols="78px 1fr 1fr 1fr" head=${true} en=${true} rows=${[['', 'Main-frames', 'Minicom-puters', 'Micro-computer'], ['Cost', 'Very expensive, £100,000 upwards', 'Less than a mainframe', 'Cheap'], ['Accom-modated', 'Specific rooms designed for the mainframe', 'An office environ-ment', 'Usually found in a home'], ['Users', 'Large organiza-tions', 'Medium-sized organiza-tions or departments of large companies', 'Depends on the type of task']]} />
          <${Grow} />
          <${Box} kind="brain">${S('Cover the two tables. Write the six rows on paper: size, used for, operated by, cost, accommodated, users.', 'غطّي الجدولين واكتب الست صفوف على ورقة: الحجم، والاستخدام، ومين بيشغله، والتكلفة، والمكان، والمستخدمين.')}</${Box}>`),

        page(html`
          <${H2}>${t('Why does the solved sheet differ?', 'ليه الـ sheet المحلول مختلف؟')}</${H2}>
          <${Dumb} qa=${A ? [
            ['الـ sheet المحلول كاتب إيه غير كده؟', 'في الـ minicomputer كاتب إنه لبيانات كتيرة وبيشغله specialists. وفي الـ microcomputer كاتب "حسب نوع المهمة" في الاستخدام، و "ordinary users" في المستخدمين.'],
            ['طب أكتب أنهي؟', 'امشي على كلام الـ LAB 1. المعنى قريب من بعضه.'],
            ['الـ microcomputer أضعف نوع وأكتر نوع منتشر؟', 'أيوه، الاتنين مع بعض: <b>أقل قوة</b> و <b>أكتر انتشارًا</b>. على مكتب أو بيتشال، وأي حد يقدر يشغله.']
          ] : [
            ['What does the solved sheet write?', 'For the minicomputer: "large volumes of data" and "specialists". For the microcomputer: "depends on the type of task" as its <b>use</b>, and "ordinary users" as its <b>users</b>.'],
            ['Which one do I write?', 'Follow LAB 1. The meaning is close.'],
            ['The microcomputer is the weakest and the most popular?', 'Yes, both: <b>least powerful</b> but <b>most widely used</b>. It sits on a desk-top or is carried, and anyone requiring modest computing facilities can operate it.']
          ]} />
          <${Grow} />
          <${Talk} who="dev">${X('Weak, cheap, and in every home. Like my umbrella.', 'ضعيف ورخيص وفي كل بيت. زي الشمسية بتاعتي.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Computers you can carry', 'كمبيوتر تشيله معاك')}</${H1}>
          <${P} small=${true}>${X('<b>Portable computers (mobile devices):</b> designed to be <b>carried around easily</b>, in a briefcase or pocket, depending on their size. Used by students, individuals buying a new home computer, and many businesses. LAB 1 calls them the <b>cheapest type</b>.', 'الـ <b>portable computers</b>: معمولة عشان <b>تتشال بسهولة</b> في شنطة أو جيب حسب حجمها. بيستخدمها الطلبة والأفراد وشركات كتير. والـ lab كاتب إنها <b>أرخص نوع</b>.')}</${P}>
          <${Two} a=${['Laptop', t('A portable PC used in a variety of locations. Runs the <b>same software and applications as PCs</b>.', 'كمبيوتر شخصي محمول لأي مكان. بيشغل <b>نفس برامج الـ PC</b>.')]} b=${['Netbook', t('A <b>type of laptop</b>, even more portable. <b>Cheaper and less powerful</b>; enough for email and internet.', '<b>نوع من الـ laptop</b> أسهل في الشيل. <b>أرخص وأضعف</b>، ومكفّي الإيميل والإنترنت.')]} />
          <${P} small=${true}>${X('<b>Mobile device:</b> basically <b>any handheld computer</b>, designed to be <b>extremely portable</b>. Three types: <b>tablet computers, e-book readers, smartphones</b>.', 'الـ <b>mobile device</b>: <b>أي كمبيوتر بيتمسك في الإيد</b> وسهل جدًا يتشال. وأنواعه تلاتة:<span class="ltr">tablet computers, e-book readers, smartphones</span>')}</${P}>
          <${Grow} />
          <${Hand}>${t('the name "netbook" comes from email and internet access', 'اسم الـ netbook جاي من الإيميل والإنترنت')}</${Hand}>`, t('Portable and embedded', 'الـ portable والـ embedded')),

        page(html`<${Fig} name="ic-portable" head=${t('Pick a device', 'اختار جهاز')} />`),

        page(html`
          <${H2}>${t('"Compare it with the tablet?"', 'قارن الـ smartphone بالـ tablet')}</${H2}>
          <${P} small=${true}>${X('A question on the slide itself. Both are handheld mobile devices with touch screens and applications ‡', 'سؤال مكتوب في السلايد نفسه. الاتنين بيتمسكوا في الإيد وليهم شاشة لمس وتطبيقات ‡')}</${P}>
          <${Two} a=${['Smartphone', t('A <b>powerful mobile phone</b>: a variety of applications <b>in addition to phone service</b>. Internet access (3G or 4G, Wi-Fi) is an important feature. Fits in a pocket ‡', '<b>موبايل قوي</b>: تطبيقات كتير <b>زيادة على المكالمات</b>. الإنترنت ميزة مهمة فيه (3G أو 4G أو <bdi dir="ltr">Wi-Fi</bdi>). وبيدخل الجيب ‡')]} b=${['Tablet', t('<b>No keyboard or touchpad</b>: the entire screen is touch-sensitive, with a virtual keyboard. Mostly for <b>consuming media</b>. Larger screen ‡', '<b>من غير keyboard ولا touchpad</b>: الشاشة كلها لمس، والـ keyboard وهمي. معمول أكتر <b>للفرجة والقراية</b>. وشاشته أكبر ‡')]} />
          <${P} small=${true}>${X('<b>Consuming media:</b> web browsing, watching videos, reading e-books, and playing games.', 'يعني <b>تصفح</b> النت، و <b>فيديوهات</b>، و <b>كتب</b> إلكترونية، و <b>ألعاب</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="dev" flip=${true}>${X('On a tablet, my finger is the mouse pointer.', 'على الـ tablet، صباعي هو الماوس.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The hidden ones: embedded', 'المستخبيين: الـ embedded')}</${H1}>
          <${Def}>${X('<b>Embedded computer:</b> a <b>tiny computer embedded into a product</b>, designed to perform <b>specific tasks or functions for that product</b>.', 'الـ <b>embedded computer</b>: كمبيوتر <b>صغير جدًا جوه منتج</b>، بيعمل <b>مهام محددة للمنتج ده</b>.<span class="ltr">"a tiny computer embedded into a product"</span>')}</${Def}>
          <${UL} items=${A ? ['<b>أجهزة منزلية:</b> غسالة أطباق، ميكروويف، فرن، ماكينة قهوة.', '<b>حاجات تانية:</b> answering machine، ومشغل DVD، وتليفزيون.', '<b>العربيات</b> فيها منه كتير.'] : ['<b>Household appliances:</b> dishwashers, microwaves, ovens and coffee makers.', '<b>Other objects:</b> answering machines, DVD players and televisions.', '<b>Cars</b> also use many embedded computers.']} />
          <${Grow} />
          <${Box} kind="brain">${S('Go back to the first page: how many computers are in your room <b>now</b>?', 'ارجع لأول صفحة: دلوقتي بقى فيه كام كمبيوتر في أوضتك؟')}</${Box}>
          <${Talk} who="cpu" think=${true}>${X('I only heat the soup. But I am a computer too.', 'أنا بسخّن الشوربة بس. لكن أنا كمان كمبيوتر.')}</${Talk}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Laptop family, mobile or embedded?', 'أنهي عيلة فيهم؟')}>${S('L = laptop family, M = mobile device, E = embedded computer.', 'الحروف: L لعيلة الـ laptop، و M للـ mobile device، و E للـ embedded.')}</${Box}>
          <${Sort} id="emb" bins=${[['L', 'Laptop family'], ['M', 'Mobile device'], ['E', 'Embedded']]} items=${A ? [
            ['الكمبيوتر اللي جوه ماكينة القهوة', 2], ['الـ e-book reader', 1], ['الـ netbook', 0], ['كمبيوتر جوه العربية', 2], ['الـ tablet', 1], ['كمبيوتر غسالة الأطباق', 2], ['الـ smartphone', 1]
          ] : [
            ['The computer inside a coffee maker', 2], ['E-book reader', 1], ['Netbook', 0], ['A computer inside a car', 2], ['Tablet', 1], ["The dishwasher's computer", 2], ['Smartphone', 1]
          ]} />
          <${Grow} />
          <${Hand}>${t('in your hand: mobile. Inside a product: embedded.', 'في إيدك: mobile. وجوه منتج: embedded.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Five characteristics', 'خمس خصائص')}</${H1}>
          <${OL} items=${A ? [
            'الـ <b>Speed</b>: بيعالج بسرعة <b>ملايين التعليمات في الثانية</b>.',
            'الـ <b>Accuracy</b>: دقة عالية، زي قسمة أي رقمين لحد <b>10 أرقام بعد العلامة</b>.',
            'الـ <b>Diligence</b>: <b>مش بيتعب</b>. نفس السرعة والدقة من الأول للآخر.',
            'الـ <b>Storage Capability</b>: بيخزن كتير و <b>يرجّعه وقت ما تحب</b>. الـ primary memory محدودة ومؤقتة، والـ secondary storage (زي الـ floppy disk والـ compact disk) كبيرة ودايمة.',
            'الـ <b>Versatility</b>: <b>شغل مختلف بنفس السهولة</b>: جواب، وبعده موسيقى أو طباعة.'
          ] : [
            '<b>Speed:</b> very fast, at the rate of <b>millions of instructions per second</b>.',
            '<b>Accuracy:</b> a high degree of accuracy, e.g. the <b>division of any two numbers up to 10 decimal places</b>.',
            '<b>Diligence:</b> <b>does not get tired or fatigued</b>. Long and complex calculations with the same speed and accuracy from the start till the end.',
            '<b>Storage Capability:</b> large volumes, <b>retrieved whenever required</b>. Primary memory: limited, temporary. Secondary storage (floppy disk, compact disk): large, permanent.',
            '<b>Versatility:</b> <b>different types of tasks with the same ease</b>: a letter, then music, then printing.'
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('Speed is <b>how fast</b>. Accuracy is <b>how correct</b>. Diligence is staying fast and correct <b>for a long time</b>.', 'الـ speed يعني <b>سريع قد إيه</b>. والـ accuracy يعني <b>صح قد إيه</b>. والـ diligence يفضل كده <b>لوقت طويل</b>.')}</${Box}>`, t('Five characteristics', 'الخصائص الخمسة')),

        page(html`<${Fig} name="ic-traits" head=${t('Try each one', 'جرّب كل واحدة')} />`),

        page(html`
          <${H2}>${t('Which characteristic? (5 scenes, ours)', 'أنهي خاصية؟ (5 مواقف من عندنا)')}</${H2}>
          <${Game} id="tr" scenes=${CSC} opts=${TRAITS} ask=${t('Pick the characteristic this scene shows.', 'اختار الخاصية اللي الموقف بيوصفها.')} />`),

        page(html`
          <${H2}>${t("The lecture's own exercises", 'تمارين المحاضرة نفسها')}</${H2}>
          <${P} small=${true}>${X('Answer on paper first.', 'جاوب على ورقة الأول.')}</${P}>
          <p className="hf-p small" dir="ltr">1. What is a computer?</p>
          <${Reveal} id="x1"><${Hand}>${t('electronic device + instructions in its own memory + input, process, output, store', 'جهاز إلكتروني، وتعليمات في الـ memory بتاعته، والعمليات الأربعة')}</${Hand}></${Reveal}>
          <p className="hf-p small" dir="ltr">2. What is Computer Science?</p>
          <${Reveal} id="x2"><${Hand}>${t('study of computation and information; problem-solving', 'دراسة الحوسبة والمعلومات، وأساسه حل المشاكل')}</${Hand}></${Reveal}>
          <p className="hf-p small" dir="ltr">3. What's the difference between data and information?</p>
          <${Reveal} id="x3"><${Hand}>${t('raw facts; processed, with meaning and purpose', 'حقايق خام، والتانية اتعالجت وبقى ليها معنى وهدف')}</${Hand}></${Reveal}>
          <p className="hf-p small" dir="ltr">4. Mention 3 computer science Fields.</p>
          <${Reveal} id="x4"><${Hand}><bdi dir="ltr">Algorithms, Databases, Operating Systems</bdi></${Hand}></${Reveal}>
          <p className="hf-p small" dir="ltr">5. Define informatics and mention 5 applied fields for it.</p>
          <${Reveal} id="x5"><${Hand}>${t('CS methods in other sciences: psycho, eco, business, geographic, health', 'طرق علوم الكمبيوتر في علوم تانية: نفسي، بيئة، أعمال، جغرافيا، صحة')}</${Hand}></${Reveal}>`, t('Exercises', 'التمارين')),

        page(html`
          <${Bullets} items=${A ? [
            'الـ digital revolution <b>عملية مستمرة</b>، والـ information age <b>فترة</b>، والـ digitization <b>تحويل لـ data</b>.',
            'المراحل: data processing ثم personal ثم network ثم cloud.',
            'الكمبيوتر جهاز إلكتروني بيشتغل بتعليمات <b>في الـ memory بتاعته</b>. العمليات أربعة، والوظايف خمسة بالـ control.',
            'معظم المعالجة في الـ <b>CPU</b>. الـ memory مؤقتة، والـ storage دايم.',
            'الـ computer science حل مشاكل، والـ informatics تطبيقه في علوم تانية.',
            'الـ data خام، والـ information ليها معنى، والـ knowledge تطبيق.',
            'المستخدم الواحد: PC أو workstation. من 10 لمئات: minicomputer. مئات أو آلاف: mainframe. السرعة: supercomputer. جوه منتج: embedded.',
            'الخصائص: سرعة، ودقة، وعدم تعب، وتخزين، وتعدد استخدامات.'
          ] : [
            'Digital revolution: an ongoing <b>process</b>. Information age: a <b>period</b>. Digitization: <b>converting</b> into data.',
            'Phases: data processing, personal, network, cloud.',
            'A computer is an electronic device under the control of instructions <b>in its own memory</b>. 4 operations; 5 functionalities with control.',
            'Most processing takes place in the <b>CPU</b>. Memory is temporary, storage is permanent.',
            'Computer science is problem-solving; informatics applies it in other sciences.',
            'Data is raw, information has meaning, knowledge is applied.',
            'Single-user: PC, workstation. 10 to hundreds: minicomputer. Hundreds or thousands: mainframe. Speed: supercomputer.',
            'Embedded: a tiny computer inside a product.',
            'Speed, accuracy, diligence, storage capability, versatility.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Now you can define it', 'دلوقتي تقدر تعرّفه')}</${H1}>
            <${P}>${t('Input: this chapter. Output: your quiz mark.', 'الـ input: الفصل ده. والـ output: درجتك في الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
