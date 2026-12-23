// Head First chapter for Introduction to Information Systems Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Chapter 5 part 1, Database Systems and the Relational Model: database vs DBMS, the hierarchy of data, entities / attributes / data items / keys, the database approach and Tables 5.1 and 5.2,
// building a database, data models and ER diagrams, the relational model and its four operations, data cleanup, database types, schema / DDL / data dictionary, access paths, concurrency control, DML and SQL.
// Every fact comes from the lecture's notes (‡ = not on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is8')) {
    const s = document.createElement('style'); s.id = 'hf-css-is8';
    s.textContent = `
.hfb .hf-is8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hf-ar .hf-is8-tb[dir="ltr"] > span{ line-height:1.32; }
.hfb .hf-is8-tb.nw > span{ white-space:nowrap; padding-left:5px; padding-right:3px; font-size:13px; } .hfb .hf-is8-tb > span.x{ opacity:.35; text-decoration:line-through; } .hfb .hf-is8-tb > span.y{ background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); font-weight:700; }
.hfb .hf-is8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is8-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); } .hf-ar .hf-is8-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-is8-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-is8-two p{ line-height:1.52; }
.hfb .hf-is8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:b8; }
.hfb .hf-is8-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:b8; }
.hfb .hf-is8-ol li::before{ content:counter(b8); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is8-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-is8-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is8-tabs{ display:flex; gap:4px; }
.hfb .hf-is8-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is8-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is8-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is8-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is8-scn{ margin:0; min-height:76px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is8-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is8-pick{ display:grid; gap:4px; } .hfb .hf-is8-pick.g2{ grid-template-columns:1fr 1fr; }
.hfb .hf-is8-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is8-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is8-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is8-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-is8-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:54px; } .hf-ar .hf-is8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is8-in{ display:grid; grid-template-columns:auto 1fr; gap:8px; align-items:center; font:700 14px/1.2 var(--mono); color:var(--ink); }
.hfb .hf-is8-in input{ min-width:0; width:100%; box-sizing:border-box; font:700 17px/1 var(--mono); min-height:38px; padding:4px 10px; border:1.8px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); }
.hfb .hf-is8-j{ display:grid; grid-template-columns:1fr 1fr; gap:4px 0; direction:ltr; }
.hfb .hf-is8-j > span{ font:600 13.5px/1.32 var(--body); padding:5px 8px; color:var(--ink); border:1.5px solid var(--hf-line); background:var(--paper); } .hfb .hf-is8-j > span.b{ border-left:0; background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); } .hfb .hf-is8-j > span.h{ font-weight:800; border:0; background:none; padding:0 8px; }
.hfb .hf-is8-path{ display:grid; justify-items:center; gap:3px; direction:ltr; text-align:center; font:700 14px/1.25 var(--body); color:var(--ink); }
.hfb .hf-is8-path > div{ border:1.8px solid var(--hf-line); border-radius:8px; padding:7px 16px; background:var(--paper); } .hfb .hf-is8-path > div.k{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 15%, var(--paper)); }
.hfb .hf-is8-path > p{ margin:0; color:var(--hf-red); font-weight:700; font-size:14px; } .hfb .hf-is8-path > section{ display:grid; grid-template-columns:repeat(3,1fr); gap:6px; width:100%; } .hfb .hf-is8-path > section span{ border:1.6px solid var(--hf-line); border-radius:7px; padding:6px 2px; font-size:13.5px; background:var(--paper); }
`;
    document.head.appendChild(s);
  }

  // tap the levels from the smallest to the largest
  const LV = ['bits', 'characters', 'fields', 'records', 'files', 'databases'], SHOWN = [3, 0, 5, 2, 4, 1];
  function OrderGame() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('ord', []), full = seq.length === 6, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-is8-game hf-in">
      <div className="hf-is8-pick g2" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${LV[j]}</button>`; })}</div>
      <p className="hf-is8-fb">${!full ? (ar ? 'اضغط من الأصغر للأكبر. لو غلطت اضغط على الكلمة تاني.' : 'Tap from the smallest to the largest. Tap a word again to take it back.') : good ? (ar ? 'تمام! وكل مستوى مجموعة من المستوى اللي قبله.' : 'Exactly. Each level is a collection of the level before it.') : (ar ? 'مش مظبوط. افتكر: الـ fields بتعمل record، والـ records بتعمل file.' : 'Not quite. Fields make a record, and records make a file.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }

  // which of the four operations? requests on the lecture's own tables
  const OPS = ['Selecting', 'Projecting', 'Joining', 'Linking'];
  const SCN = [
    { a: 0, en: 'From the Manager table keep only the managers hired before 1990.', ar: 'من جدول المديرين، عايزين اللي اتعينوا قبل 1990 بس.', w: 'rows are eliminated according to a criterion.', wa: 'بنشيل صفوف حسب شرط.' },
    { a: 3, en: 'Use the department number, then the manager’s SSN, to find who manages the sales manual project.', ar: 'نستخدم رقم القسم وبعده الـ SSN عشان نعرف مين مدير مشروع الـ sales manual.', w: 'the tables share common data attributes.', wa: 'الجداول بينها attributes مشتركة.' },
    { a: 1, en: 'Show only the columns Last name and Hire date.', ar: 'نعرض عمودين بس: الاسم الأخير وتاريخ التعيين.', w: 'columns are eliminated.', wa: 'بنشيل أعمدة.' },
    { a: 2, en: '“Combines two or more tables.” The sentence says nothing more.', ar: 'الجملة بتقول "بيجمع جدولين أو أكتر" وبس.', w: 'only “combines” means joining. Common data attributes would mean linking.', wa: 'كلمة "بيجمع" لوحدها joining. لو فيها common data attributes تبقى linking.' },
    { a: 0, en: 'From Dues Paid keep only the rows of member SN656.', ar: 'من جدول Dues Paid، عايزين صفوف العضو SN656 بس.', w: 'two of the three rows stay, and all the columns stay.', wa: 'بيفضل صفين من التلاتة، وكل الأعمدة زي ما هي.' }
  ];
  function OpsGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('op:k', 0), [pick, setPick] = H.K.useSlot('op', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is8-game hf-in">
      <div className="hf-is8-tabs" dir="ltr" role="group" aria-label="Requests">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Request ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is8-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is8-pick g2" dir="ltr">${OPS.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is8-fb">${p == null ? (ar ? 'اختار العملية المناسبة.' : 'Pick the operation.') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 5</bdi></span>`}</div></div>`;
  }

  // the data dictionary entry PARTNO as a guard at the door: numeric, 100 to 5000, 4 positions
  function PartNo() {
    const ar = useAr(), [v, setV] = H.K.useSlot('part', '4500'), x = v.trim(), num = /^\d+$/.test(x);
    const r = !x ? 0 : !num ? 1 : x.length > 4 ? 2 : +x < 100 || +x > 5000 ? 3 : 4;
    const msg = (ar ? ['اكتب رقم قطعة.', 'مرفوض: نوع الداتا لازم يبقى Numeric، يعني أرقام بس.', 'مرفوض: أكتر من 4 خانات.', 'مرفوض: بره المدى المسموح، من 100 لـ 5000.', 'مقبول: أرقام، وجوه المدى، ومش أكتر من 4 خانات.']
      : ['Type a part number.', 'Rejected: the data type is Numeric, so digits only.', 'Rejected: more than 4 positions.', 'Rejected: outside the value range 100 to 5000.', 'Accepted: numeric, inside the range, and not more than 4 positions.'])[r];
    return html`<div className="hf-is8-game hf-in"><label className="hf-is8-in" dir="ltr"><span>PARTNO =</span><input value=${v} maxLength="7" inputMode="text" aria-label="Part number" onInput=${e => setV(e.target.value)} onChange=${() => {}} /></label>
      <div className="hf-row" dir="ltr">${['95', '100', '4500', '5400', 'A450'].map(b => html`<button key=${b} className="hf-btn" onClick=${() => setV(b)}>${b}</button>`)}</div>
      <p className="hf-is8-fb" style=${{ color: r === 4 ? 'var(--ok)' : r ? 'var(--hf-red)' : null, fontWeight: 700, minHeight: '40px' }}>${msg}</p></div>`;
  }

  H.chapters.is[8] = {
    title: 'Database Systems and the Relational Model', kicker: 'Chapter 8', run: 'databases',
    ar: { title: 'الـ Database Systems والـ Relational Model', kicker: 'الفصل 8', run: 'الـ databases' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en), L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[8]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src); our own practice questions come from the quiz or the extra set
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => !!x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${(arL.quiz || [])[i]} />`; };
      const pq = (id, re) => { const k = lec.quiz.some(x => !x.src && re.test(strip(x.q))) ? 'quiz' : 'extra', i = lec[k].findIndex(x => !x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec[k][i]} why=${(arL[k] || [])[i]} />`; };
      // three exam questions that live in the past papers, not in the lecture quiz (same text and reasons as there)
      const eq = (id, src, q, a, o, why) => html`<${MCQ} id=${id} q=${{ q, a, o, src }} why=${why} />`;
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const OL = ({ items }) => html`<ol className="hf-is8-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, head, ltr, nw, key1 = true, cls }) => html`<div className=${'hf-is8-tb hf-in' + (nw ? ' nw' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : (cls && cls(i, j)) || (j === 0 && key1 ? 'k' : '')}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is8-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const prac = t('Practice question', 'سؤال تدريب');
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A gym writes your name and phone every time you pay. Last month you gave a new number. Which number will they call?', 'الجيم بيكتب اسمك وتليفونك كل مرة تدفع فيها. الشهر اللي فات إدّيتهم رقم جديد. هيكلموك على أنهي رقم؟')}</${Box}>
          <${P} small=${true}>${X('Keep your answer. This exact gym is in the lecture, and by the end of the chapter you will fix its tables.', 'خلّي إجابتك معاك. الجيم ده موجود في المحاضرة، وقبل ما الفصل يخلص هتصلّح جداوله بنفسك.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span><b>‡</b></span><span>${t('Added or corrected by us; it is not on the slides.', 'معلومة أضفناها أو صححناها، ومش في السلايدز.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>Databases` : html`Chapter eight<br/>Databases`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Fact, One Place', 'كل معلومة ليها مكان واحد')}</${H1}></div>
          <${Talk} who="table">${X('I have three rows and five columns. I look simple.', 'أنا تلات صفوف وخمس أعمدة. شكلي بسيط.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('You were in <b>every final</b> we have. Nobody calls that simple.', 'إنت جيت في <b>كل final</b> عندنا. محدش يقول على ده بسيط.')}</${Talk}>
          <${P}>${X('In this chapter: what a <b>database</b> and a <b>DBMS</b> are, how data is built from bits, why programs <b>share</b> data, and how tables are <b>selected, projected, joined and linked</b>.', 'في الفصل ده: يعني إيه <b>database</b> و <b>DBMS</b>، والداتا بتتبني إزاي من الـ bits، وليه البرامج <b>بتشترك</b> في الداتا، والأربع عمليات على الجداول.')}</${P}>`, t('Database and DBMS', 'الـ database والـ DBMS')),

        page(html`
          <${H1}>${t('Why bother with databases?', 'ليه محتاجين databases؟')}</${H1}>
          ${S('Without data and the ability to process it, an organization <b>could not successfully complete most business activities</b>.', 'من غير داتا وقدرة على معالجتها، الشركة <b>مش هتعرف تكمّل معظم أنشطتها</b> بنجاح.')}
          ${S('Data consists of <b>raw facts</b>. To become useful <b>information</b> it must first be <b>organized in a meaningful way</b>.', 'الداتا <b>حقايق خام</b>. وعشان تبقى <b>information</b> مفيدة لازم الأول <b>تتنظم بطريقة ليها معنى</b>.')}
          <${Def}>${X('<b>Database:</b> an organized collection of data or related data.', 'الـ <b>database</b>: مجموعة منظمة من الداتا أو الداتا المرتبطة ببعضها.')}</${Def}>
          <${Def}>${X('<b>Database management system (DBMS):</b> a group of programs that <b>manipulate the database</b> and <b>provide an interface</b> between the database and its users and other application programs.', 'الـ <b>DBMS</b>: مجموعة برامج <b>بتتعامل مع الـ database</b>، و <b>بتوفّر interface</b> بينها وبين المستخدمين وباقي البرامج.')}</${Def}>
          <${Def}>${X('<b>Database administrator (DBA):</b> a skilled IS professional who <b>directs all activities</b> related to an organization’s database.', 'الـ <b>DBA</b>: متخصص IS ماهر <b>بيدير كل الأنشطة</b> اللي ليها علاقة بالـ database بتاعة الشركة.')}</${Def}>`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who is really in charge? (the scene is ours)", 'كلام الليلة: مين المهم فينا؟ (الحوار من عندنا)')} />
          <${Chat} names=${['Database', 'DBMS']} lines=${A ? [
            [0, 'أنا <b>الداتا نفسها</b>. سجلات الطلبة؟ دي أنا.'], [1, 'وأنا <b>البرنامج</b> اللي بيديرك. زي Access أو Oracle.'],
            [0, 'من غيري مفيش حاجة تديرها.'], [1, 'ومن غيري محدش هيوصلك. أنا الـ <b>interface</b>.'],
            [0, 'الناس بتلخبط بينا!'], [1, 'وعشان كده الفرق بينا <b>سؤال مقالي متكرر</b>.']
          ] : [
            [0, 'I am <b>the data itself</b>. The students’ records? That is me.'], [1, 'And I am <b>the software</b> that manages you. Access, for example, or Oracle.'],
            [0, 'Without me you have nothing to manage.'], [1, 'Without me nobody reaches you. I am the <b>interface</b>.'],
            [0, 'People mix us up!'], [1, 'That is why our difference is a <b>repeated written question</b>.']
          ]} />
          <${Grow} />
          <${Box} kind="watch">${S('"Access is a database" is loose talk. <b>Access is a DBMS</b>; the file of student records you build with it is the database.', 'جملة "برنامج Access هو database" مش دقيقة. <b>ده DBMS</b>، وسجلات الطلبة اللي بتعملها بيه هي الـ database.')}</${Box}>`),

        page(html`
          <${H2}>${t('Four basic functions of a DBMS', 'أربع وظايف أساسية للـ DBMS')}</${H2}>
          <${OL} items=${A ? ['يوفّر <b>user views</b>', '<b>ينشئ</b> الـ database و <b>يعدّلها</b>', '<b>يخزّن</b> الداتا و <b>يسترجعها</b>', '<b>يعالج</b> الداتا ويطلّع <b>reports</b>'] : ['providing <b>user views</b>', '<b>creating and modifying</b> the database', '<b>storing and retrieving</b> data', '<b>manipulating</b> data and generating <b>reports</b>']} />
          <${Hand}>${t('from the chapter summary; we meet them again at the end', 'من ملخص الشابتر، وهنرجعلهم في الآخر')}</${Hand}>
          <${Grow} />
          <${Box} kind="exam">${eq('e-fun', 'Summer Exam 2026/2027', 'What is the main function of a Database Management System (DBMS)?', 0, [
            ['Manage and organize data', 'Correct. A DBMS is a group of programs that manipulate the database and provide an interface between it and its users and application programs.'],
            ['Design computer hardware', 'Designing hardware is engineering work; the DBMS is software and works only on data.'],
            ['Increase monitor resolution', 'Monitor resolution depends on the display and its settings, not on the DBMS.'],
            ['Control electrical power', 'Electrical power is controlled by the power supply hardware, not by data management software.']],
            ['صح. الـ DBMS مجموعة برامج بتدير وتنظم الداتا وبتوفر interface بينها وبين المستخدمين والبرامج.', 'تصميم الـ hardware شغل مهندسين، والـ DBMS software شغله الداتا بس.', 'دقة الشاشة حاجة تخص الشاشة وإعداداتها، ومالهاش علاقة بالـ DBMS.', 'الكهربا بيتحكم فيها جزء hardware اسمه power supply، مش برنامج إدارة داتا.'])}</${Box}>`),

        page(html`
          <${H1}>${t('From a bit to a database', 'من bit لـ database')}</${H1}>
          <${TB} cols="82px 1fr" rows=${[['Bit', t('a binary digit: a circuit that is either <b>on or off</b>', 'رقم binary: دايرة يا <b>on</b> يا <b>off</b>')], ['Byte', t('typically made up of <b>eight bits</b>', 'غالبًا <b><bdi dir="ltr">8 bits</bdi></b>')], ['Character', t('<b>basic building block</b> of information', '<b>وحدة البناء الأساسية</b> للمعلومة')], ['Field', t('a <b>name, number, or combination of characters</b> that describes an aspect of a business object or activity', '<b>اسم أو رقم أو مجموعة حروف</b> بتوصف جانب من حاجة أو نشاط في الشغل')], ['Record', t('collection of related data <b>fields</b>', 'مجموعة <b>fields</b> مرتبطة')], ['File', t('collection of related <b>records</b>', 'مجموعة <b>records</b> مرتبطة')], ['Database', t('collection of integrated and related <b>files</b>', 'مجموعة <b>files</b> متكاملة ومرتبطة')]]} />
          <${Grow} />
          <${Hand} red=${true}>${t('each level is a collection of the level before it', 'كل مستوى مجموعة من المستوى اللي قبله')}</${Hand}>
          <${Box} kind="watch">${S('<b>Database</b> has two correct definitions: "organized collection of data or related data" and, in the hierarchy, "collection of integrated and related files".', 'الـ <b>database</b> ليها تعريفين صح: مجموعة داتا منظمة، وفي الـ hierarchy هي مجموعة files متكاملة ومرتبطة.')}</${Box}>`, t('The hierarchy of data', 'الـ hierarchy of data')),

        page(html`<${Fig} name="is-hierarchy" head=${t('Figure 5.1: follow the F in Fiske', 'رسمة 5.1: امشي ورا حرف F')} />`),

        page(html`
          <${H2}>${t('How is F stored?', 'حرف F بيتخزن إزاي؟')}</${H2}>
          ${S('By <b>encoding</b>: every character has its own pattern of bits.', 'بالـ <b>encoding</b>: كل حرف ليه شكل bits خاص بيه.')}
          <${Code} lines=${[['F in ASCII  = 1000110', ''], ['in a byte   = 01000110 ‡', '']]} />
          ${S('ASCII is a <b>7-bit</b> code. A byte has 8 bits, so it is stored with a 0 in front ‡.', 'كود ASCII من <b>7 bits</b>. والـ byte فيه 8، فبيتخزن وقدامه صفر ‡.')}
          <${Grow} />
          <${Box} kind="exam">${eq('e-bit', 'Final Exam 2025/2026', 'What does “bit” stand for?', 1, [
            ['binary item', 'It is a made-up expansion; the second word is "digit" because a bit is 0 or 1.'],
            ['binary digit', 'Correct. A bit is a binary digit: a circuit that is either on or off.'],
            ['binary information type.', 'A bit is not a type of information; it is the smallest unit, one binary digit.'],
            ['Basic Integer Term', 'An invented phrase: a bit is not an integer term, and the B stands for binary, not basic.']],
            ['ده فك اختصار غلط، الكلمة التانية digit لأن الـ bit يا 0 يا 1.', 'صح. كلمة bit اختصار binary digit، يعني دايرة يا إما on يا إما off.', 'الـ bit مش نوع معلومات، ده أصغر وحدة وهي رقم binary واحد.', 'تعبير مخترع، وحرف الـ B معناه binary مش basic.'])}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Small to large', 'من الصغير للكبير')}>${S('Put the hierarchy of data in order, without looking back.', 'رتّب الـ hierarchy of data من غير ما ترجع للصفحة.')}</${Box}>
          <${OrderGame} />
          <${Grow} />
          <${Hand}>${t('Our trick: Big Cats Find Really Fast Dinners.', 'حيلة من عندنا: احفظ أول حروف.')}${' '}<bdi dir="ltr">(B C F R F D)</bdi></${Hand}>`),

        page(html`
          <${H1}>${t('Rows, columns, cells', 'صفوف وأعمدة وخانات')}</${H1}>
          <${Def}>${X('<b>Entity:</b> a generalized class of <b>people, places, or things</b> (objects) for which data is collected, stored, and maintained. Example: Employee.', 'الـ <b>entity</b>: فئة عامة من <b>ناس أو أماكن أو حاجات</b> بنجمع عنها داتا ونخزنها ونحافظ عليها. زي الموظف.')}</${Def}>
          <${Two} a=${[L('Attribute'), t('A <b>characteristic</b> of an entity: a <b>column</b> (field). The same for all records.<br><i>Last name, hire date</i>', '<b>صفة</b> من صفات الـ entity، يعني <b>عمود</b> (field). ثابت لكل الـ records.<br>زي الاسم الأخير')]} b=${[L('Data item'), t('The <b>specific value</b> of an attribute: one <b>cell</b>. Changes from record to record.<br><i>Johns, 257</i>', '<b>القيمة المحددة</b> للـ attribute، يعني <b>خانة</b> واحدة. بتتغير من record للتاني.<br>زي Johns')]} />
          ${S('And each <b>row</b> (record) holds the data of one entity.', 'وكل <b>صف</b> (record) فيه داتا entity واحد.')}
          <${Grow} />
          <${Talk} who="table">${X('"Last name" is my <b>attribute</b>. "Buckley" is a <b>data item</b>. Please write both words in the exam, with an example.', 'العمود بتاع الاسم الأخير <b>attribute</b>. وكلمة Buckley اللي جواه <b>data item</b>. اكتب الاتنين في الامتحان بمثال.')}</${Talk}>`, t('Entity, attribute, key', 'الـ entity والـ attribute والـ key')),

        page(html`<${Fig} name="is-table-parts" head=${t('Figure 5.2: tap it', 'رسمة 5.2: اضغط عليها')} />`),

        page(html`
          <${H2}>${t('Who are you, exactly?', 'إنت مين بالظبط؟')}</${H2}>
          <${Def}>${X('<b>Key:</b> a field or set of fields in a record that is used to <b>identify</b> the record.', 'الـ <b>key</b>: عبارة عن field أو مجموعة fields بنستخدمها عشان <b>نتعرف</b> على الـ record.')}</${Def}>
          <${Def}>${X('<b>Primary key:</b> a field or set of fields that <b>uniquely</b> identifies the record.', 'الـ <b>primary key</b>: عبارة عن field أو مجموعة fields بتحدد الـ record <b>بشكل فريد</b>.')}</${Def}>
          ${S('In Figure 5.2 it is the <b>employee number</b>. Last name is not suitable: two employees can share it.', 'في رسمة 5.2 هو <b>رقم الموظف</b>. الاسم الأخير مينفعش، لأن ممكن اتنين يبقى ليهم نفس الاسم.')}
          <${Box} kind="exam">${mq('q-pk', /uniquely identifies a record/)}</${Box}>`),

        page(html`
          <${Box} kind="exam">${eq('e-pk', 'Summer Exam 2026/2027', 'Which of the following is a primary key?', 2, [
            ['An attribute that contains duplicate values', 'Duplicate values make it impossible to know which record is meant, the exact opposite of a key.'],
            ['A field containing only images', 'The type of content does not make a key; an image field does not identify records.'],
            ['An attribute that uniquely identifies each record', 'Correct. A primary key is a field or set of fields that uniquely identifies the record.'],
            ['A field that stores temporary data', 'A key must be stable and stay with the record; temporary data cannot identify it.']],
            ['القيم المتكررة مش هتعرفك أنهي record المقصود، وده عكس الـ key بالظبط.', 'نوع المحتوى مش هو اللي بيعمل key، والـ field بتاع الصور مش بيميز الـ records.', 'صح. الـ primary key هو اللي بيحدد كل record بشكل فريد، يعني مفيش قيمتين زي بعض.', 'الـ key لازم يفضل ثابت مع الـ record، والداتا المؤقتة ماتنفعش تحدده.'])}</${Box}>
          <${Talk} who="dev">${X('Two of us are called Ahmed Ali, same level, same department.', 'إحنا اتنين اسمنا أحمد علي، نفس السنة ونفس القسم.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Then your name is no key. Your <b>Student ID</b> is. <i>(ours)</i>', 'يبقى اسمك مش key. لكن <b>رقم الطالب</b> ينفع. (من عندنا)')}</${Talk}>`),

        page(html`
          <${H1}>${t('Everyone had their own file', 'كل واحد كان عنده ملفه')}</${H1}>
          <${Two} a=${[t('Database approach', '<bdi dir="ltr">Database approach</bdi>'), t('A <b>pool of related data</b> is <b>shared by multiple application programs</b>.', '<b>مجموعة داتا مرتبطة</b> (pool) <b>بيشترك فيها أكتر من برنامج</b>.')]} b=${[t('Traditional approach', '<bdi dir="ltr">Traditional</bdi>'), t('Each distinct operational system used <b>data files dedicated to that system</b>.', 'كل نظام تشغيلي ليه <b>ملفات داتا مخصصة ليه لوحده</b>.')]} />
          <${Talk} who="proc">${X('I am payroll. My files are <b>mine</b>. Invoicing has its own.', 'أنا برنامج المرتبات. ملفاتي <b>بتاعتي أنا</b>. والفواتير ليها ملفاتها.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('So when an employee moves, how many files do I edit?', 'يعني لو موظف غيّر عنوانه، هعدّل كام ملف؟')}</${Talk}>
          ${S('The chapter summary adds a second problem: traditional files often have <b>program-data dependence</b>: the program is tied to the way its own files are organized ‡.', 'ملخص الشابتر بيزود مشكلة تانية: الملفات التقليدية غالبًا فيها <b>program-data dependence</b>، يعني البرنامج مربوط بشكل تنظيم ملفاته ‡.')}`, t('The database approach', 'الـ database approach')),

        page(html`<${Fig} name="is-db-approach" head=${t('Figure 5.4: the diagram the exam asks for', 'رسمة 5.4 اللي بتيجي في الامتحان')} />`),

        page(html`
          <${H2}>${t('The key concept', 'المفهوم الأساسي')}</${H2}>
          <${Hand} red=${true} big=${true}>${t('a shared pool of related data', 'داتا مرتبطة ومشتركة')}</${Hand}>
          <${Box} kind="exam">${mq('q-pool', /key concept of the database approach/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('payroll has its own employee file, training has a second one? Traditional!', 'المرتبات ليها ملف موظفين والتدريب ليه ملف تاني؟ يبقى traditional')}</${Hand}>`),

        page(html`
          <${H1}>${t('Ten advantages (1 to 5)', 'عشر مميزات: أول خمسة')}</${H1}>
          <${TB} cols="118px 1fr" rows=${A ? [
            [L('1. Improved strategic use of corporate data'), 'داتا دقيقة وكاملة وحديثة لأصحاب القرار، في المكان والوقت والشكل اللي محتاجينه. وكمان داتا الشركة بتبان أكتر.'], [L('2. Reduced data redundancy'), 'الـ DBMS بينظم الداتا وبتتخزن في <b>مكان واحد بس</b>، فالمساحة بتستغل أحسن.'], [L('3. Improved data integrity'), 'زمان بعض التعديلات مكنتش بتوصل لكل النسخ. هنا <b>مفيش ملفات منفصلة</b>.'], [L('4. Easier modification and updating'), 'الـ DBMS بينسّق التعديلات، ومش لازم تعرف الداتا متخزنة فين. بتتخزن وتتعدل <b>مرة واحدة</b>.'], [L('5. Data and program independence'), 'البرنامج مش بيتأثر بمكان الداتا أو نوعها. ولو ضفنا نوع داتا ميخصوش <b>مش هنعيد كتابته</b>.']
          ] : [
            ['1. Improved strategic use of corporate data', 'Accurate, complete, up-to-date data for decision makers <b>where, when, and in the form they need it</b>. Greater visibility of data resources.'], ['2. Reduced data redundancy', 'Organized by the DBMS and stored in <b>only one location</b>: more efficient use of storage space.'], ['3. Improved data integrity', 'In the traditional approach some changes were not reflected in all copies. Here <b>no separate files</b> are maintained.'], ['4. Easier modification and updating', 'The DBMS coordinates updates; you need not know where data is physically stored. Stored and modified <b>once</b>.'], ['5. Data and program independence', 'The program is not affected by the <b>location or type</b> of data. New data types not relevant to it do not require rewriting it.']
          ]} />`, t('Advantages and disadvantages', 'المميزات والعيوب')),

        page(html`
          <${H2}>${t('Ten advantages (6 to 10)', 'عشر مميزات: تاني خمسة')}</${H2}>
          <${TB} cols="118px 1fr" rows=${A ? [
            [L('6. Better access to data and information'), 'أوامر بسيطة بتجيب الداتا، والعلاقات بين الـ records بتبان وتتستغل أسهل، والبرامج بتتجمع مع بعض أسهل.'], [L('7. Standardization of data access'), 'كل البرامج بتستخدم <b>نفس الإجراءات العامة</b> عشان توصل للداتا.'], [L('8. A framework for program development'), 'كل برنامج بيتعامل مع <b>الـ DBMS بس</b> مش مع الملفات، فوقت التطوير بيقل.'], [L('9. Better overall protection of the data'), 'الداتا في مكان مركزي فمراقبتها أسهل. وأكواد الأمان والـ <b>passwords</b> بتدخّل المصرح لهم بس، فالخصوصية محفوظة.'], [L('10. Shared data and information resources'), 'تكلفة الـ hardware والـ software والموظفين <b>بتتوزع</b> على برامج ومستخدمين كتير. دي ميزة أساسية للـ DBMS.']
          ] : [
            ['6. Better access to data and information', 'Users give <b>simple commands</b>. Relationships between records are more easily investigated and exploited; applications are more easily combined.'], ['7. Standardization of data access', 'All application programs use the <b>same overall procedures</b> to retrieve data.'], ['8. A framework for program development', 'Each program addresses <b>only the DBMS</b>, not the actual data files: less development time.'], ['9. Better overall protection of the data', 'Centrally located data is easier to monitor and control. Security codes and <b>passwords</b> admit only authorized people, ensuring privacy.'], ['10. Shared data and information resources', 'The cost of hardware, software, and personnel is <b>spread over many applications and users</b>. A primary feature of a DBMS.']
          ]} />
          <${Grow} />
          <${Hand}>${t('one word each: use, redundancy, integrity, updating, independence, access, standard, framework, protection, sharing', 'بكلمة لكل واحدة: استخدام، تكرار، سلامة، تعديل، استقلال، وصول، توحيد، إطار، حماية، مشاركة')}</${Hand}>`),

        page(html`<${Fig} name="is-one-address" head=${t('Redundancy breaks integrity', 'التكرار بيضيّع الـ integrity')} />`),

        page(html`
          <${H2}>${t('Who said it? Match the advantage', 'وصّل الميزة بالموقف')}</${H2}>
          ${S('The situations are ours. Tap the advantage, then its situation.', 'المواقف من عندنا. اضغط على الميزة وبعدها الموقف.')}
          <${Match} id="adv" left=${['Reduced redundancy', 'Data integrity', 'Program independence', 'Better protection', 'Shared resources']} right=${A ? ['نوع داتا جديد، والبرنامج القديم متلمسش', 'العنوان متخزن مرة واحدة فالمساحة أقل', 'اللي معاه password بس يشوف المرتبات', 'خمس أقسام بيشيلوا تمن السيرفر مع بعض', 'مفيش عنوانين مختلفين لنفس الموظف'] : ['A new data type is added; the old program is not rewritten', 'The address is stored once, so less space is used', 'Only people with a password see the salaries', 'Five departments share the cost of one server', 'No two copies of an address can disagree']} answer=${[1, 4, 0, 2, 3]} />`),

        page(html`
          <${H2}>${t('Three disadvantages (Table 5.2)', 'تلات عيوب (جدول 5.2)')}</${H2}>
          <${TB} cols="104px 1fr" rows=${A ? [[L('More complexity'), 'صعب يتركّب ويشتغل. قرارات كتير لازم تبقى صح، والمستخدمين لازم <b>يتعلموا إجراءات جديدة</b>.'], [L('More difficult to recover from a failure'), 'زمان عطل ملف كان بيأثر على <b>برنامج واحد</b>. مع الـ DBMS العطل ممكن <b>يوقف الـ database كلها</b>.'], [L('More expensive'), 'أغلى في الشرا والتشغيل: الـ database نفسها، ومتخصصين زي الـ <b>DBA</b>، وممكن hardware زيادة.']] : [['More complexity', 'Difficult to set up and operate. Many decisions must be made correctly, and users have to <b>learn new procedures</b>.'], ['More difficult to recover from a failure', 'A failed traditional file affects only a <b>single program</b>. With a DBMS, a failure can <b>shut down the entire database</b>.'], ['More expensive', 'To purchase and operate: the database, specialized personnel such as a <b>DBA</b> to design and operate it, perhaps additional hardware.']]} />
          <${Grow} />
          <${Box} kind="brain">${S('One disk error stops payroll, invoicing and inventory together. Which disadvantage is this? (ours)', 'عطل واحد في الـ disk وقّف المرتبات والفواتير والمخزون مع بعض. ده أنهي عيب؟ (من عندنا)')}
            <${Reveal} id="dis"><${Hand}>${t('More difficult to recover from a failure', 'التاني: الرجوع بعد العطل أصعب')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Four questions before you build', 'أربع أسئلة قبل ما تبني')}</${H1}>
          <${TB} cols="104px 1fr" rows=${[[L('Content'), t('What data should be <b>collected</b> and at what <b>cost</b>?', 'هنجمع داتا إيه، وبتكلفة كام؟')], [L('Access'), t('What data should be provided to <b>which users and when</b>?', 'مين يشوف إيه، وإمتى؟')], [L('Logical structure'), t('How should data be <b>arranged</b> so that it makes sense to a given user?', 'نرتب الداتا إزاي عشان تبقى مفهومة للمستخدم؟')], [L('Physical organization'), t('<b>Where</b> should data be physically located?', 'الداتا هتبقى موجودة فين فعليًا؟')]]} />
          <${Def}>${X('<b>Data center:</b> a <b>climate-controlled</b> building or set of buildings that house <b>database servers</b> and the systems that deliver <b>mission-critical</b> information and services.', 'الـ <b>data center</b>: مبنى أو مجموعة مباني <b>متحكم في مناخها</b>، جواها الـ <b>database servers</b> والأنظمة اللي بتقدم معلومات وخدمات <b>حرجة للشغل</b>.')}</${Def}>
          ${S('Traditional data centers consist of warehouses filled with <b>row upon row of server racks</b> and powerful <b>cooling systems</b>.', 'الـ data centers التقليدية مخازن مليانة <b>صفوف ورا بعض من الـ server racks</b>، ومعاها <b>أنظمة تبريد</b> قوية.')}`, t('Building a database', 'بناء الـ database')),

        page(html`
          <${H2}>${t('Logical first, physical second', 'الـ logical الأول والـ physical بعده')}</${H2}>
          <${Two} a=${[L('Logical design'), t('An <b>abstract model</b> of how data should be structured and arranged to meet an organization’s information needs.', '<b>نموذج مجرد</b> لشكل وترتيب الداتا عشان تلبي احتياجات الشركة من المعلومات.')]} b=${[L('Physical design'), t('Starts from the logical design and <b>fine-tunes it for performance and cost</b>.', 'بيبدأ من الـ logical و <b>يظبطه عشان الأداء والتكلفة</b>.')]} />
          <${Def}>${X('<b>Planned data redundancy:</b> done to <b>improve system performance</b> so that user reports or queries can be created more quickly.', 'الـ <b>planned data redundancy</b>: تكرار مقصود <b>عشان الأداء يتحسن</b>، والـ reports والـ queries تطلع أسرع.')}</${Def}>
          <${Grow} />
          <${Box} kind="exam" title=${prac}>${pq('p-red', /redundancy in a database is always a mistake/)}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Which question is it? (ours)', 'أنهي سؤال؟ (من عندنا)')}><${Sort} id="four" bins=${[['C', 'Content'], ['A', 'Access'], ['L', 'Logical structure'], ['P', 'Physical organization']]} items=${A ? [['شؤون الطلبة بس تشوف الدرجات', 1], ['نجمع تاريخ الميلاد ولا لأ؟', 0], ['السيرفر في القاهرة ولا إسكندرية؟', 3], ['الاسم قبل القسم، زي ما الموظف متعود', 2]] : [['Only registration staff see the grades', 1], ['Is the birth date worth collecting?', 0], ['Is the server in Cairo or Alexandria?', 3], ['Group the fields the way the clerk reads them', 2]]} /></${Box}>
          <${Grow} />
          <${Talk} who="disk">${X('"Where?" is my question. Cairo or Alexandria, I still need a cooling system.', 'سؤال "فين؟" ده بتاعي أنا. القاهرة ولا إسكندرية، برضه محتاج تبريد.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Draw it before you build it', 'ارسمها قبل ما تبنيها')}</${H1}>
          <${Def}>${X('<b>Data model:</b> a diagram of data <b>entities and their relationships</b>.', 'الـ <b>data model</b>: رسمة بتوضح الـ <b>entities والعلاقات</b> اللي بينهم.')}</${Def}>
          ${S('<b>Enterprise data modeling</b> starts by investigating the general data and information needs of the organization at the <b>strategic level</b>.', 'الـ <b>enterprise data modeling</b> بيبدأ بدراسة احتياجات الشركة العامة من الداتا والمعلومات على <b>المستوى الاستراتيجي</b>.')}
          <${Box} kind="exam">${mq('q-ent', /organizational level roadmap/)}</${Box}>`, t('Data models and ER', 'الـ data models والـ ER')),

        page(html`
          <${H2}>${t('ER diagrams', 'الـ ER diagrams')}</${H2}>
          <${Def}>${X('<b>Entity-relationship (ER) diagrams:</b> data models that use <b>basic graphical symbols</b> to show the organization of and relationships between data.', 'الـ <b>ER diagrams</b>: نوع data models بيستخدم <b>رموز رسومية بسيطة</b> عشان يوضح تنظيم الداتا والعلاقات بينها.')}</${Def}>
          <${Def}>${X('<b>Purpose:</b> helps ensure that the logical structure of application programs is <b>consistent with the data relationships</b> in the database.', 'الغرض منها: بتساعد إن الـ logical structure بتاع البرامج يبقى <b>متوافق مع علاقات الداتا</b> في الـ database.')}</${Def}>
          <svg className="hf-in" viewBox="0 0 330 96" style=${{ width: '100%', maxWidth: '340px', direction: 'ltr', display: 'block', margin: '0 auto' }} role="img" aria-label="A plain end means one, a three-branched end means many"><g fill="var(--paper)" stroke="var(--ink)" strokeWidth="1.8"><rect x="4" y="22" width="92" height="38" rx="5" /><rect x="234" y="22" width="92" height="38" rx="5" /></g><path d="M96 41H234M214 41L234 28M214 41L234 54" fill="none" stroke="var(--hf-k)" strokeWidth="2.6" /><g fill="var(--ink)" fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="var(--body)"><text x="50" y="46">Customer</text><text x="280" y="46">Orders</text><text x="160" y="32" fill="var(--hf-k)">Places</text><text x="112" y="84" fill="var(--hf-red)">one ‡</text><text x="216" y="84" fill="var(--hf-red)">many ‡</text></g></svg>
          ${S('Box = entity. Word on the line = relationship. Three branches (<b>crow’s foot</b> ‡) = <b>many</b>, not the number 3.', 'المربع entity، والكلمة على الخط هي العلاقة. والتلات فروع (<b>crow’s foot</b> ‡) معناها <b>كتير</b>، مش الرقم 3.')}
          <${Grow} />
          <${Talk} who="cust">${X('I place many orders. Each order is mine alone. See, you can read it already.', 'أنا بعمل طلبات كتير، وكل طلب بتاعي لوحدي. شفت؟ إنت بتقراها خلاص.')}</${Talk}>`),

        page(html`<${Fig} name="is-er-orders" head=${t('Figure 5.7: a customer order database', 'رسمة 5.7: داتا طلبات العملاء')} />`),

        page(html`
          <${H2}>${t('Figure 5.9: our three tables', 'رسمة 5.9: التلات جداول بتوعنا')}</${H2}>
          <${TB} ltr=${true} cols="1fr 1fr 1fr" head=${true} key1=${false} rows=${[['Entity', 'Relationship', 'Entity (many)'], ['Manager', '<b>supervises</b>', 'Department'], ['Department', '<b>performs</b>', 'Project']]} />
          ${S('The branches are at Department and at Project, so one department can perform <b>many projects</b>.', 'التفريعة عند القسم وعند المشروع، يعني القسم الواحد ممكن ينفذ <b>مشاريع كتير</b>.')}
          <${Grow} />
          <${Box} kind="exam" title=${prac}>${pq('p-er', /branches into three at the Orders end/)}</${Box}>`),

        page(html`
          <${H1}>${t('Everything is a table', 'كل حاجة جدول')}</${H1}>
          <${Def}>${X('<b>Relational model:</b> describes data using a <b>standard tabular format</b>. All data elements are placed in two-dimensional tables, called <b>relations</b>.', 'الـ <b>relational model</b>: بيوصف الداتا في <b>شكل جداول قياسي</b>. كل الداتا بتتحط في جداول ليها بعدين اسمها <b>relations</b>.')}</${Def}>
          <${UL} items=${A ? ['كل <b>صف</b> data entity، يعني <b>record</b>', 'كل <b>عمود</b> attribute، يعني <b>field</b>', 'الـ <b>domain</b>: القيم <b>المسموح بيها</b> للـ attribute. مثاله: الـ gender يا male يا female'] : ['Each <b>row</b> represents a data entity (<b>record</b>)', '<b>Columns</b> represent attributes (<b>fields</b>)', '<b>Domain:</b> the <b>allowable values</b> for data attributes. Example: the domain for gender would be male or female']} />
          ${S('In the three tables of the next page the <b>department number</b> is in all three, and the <b>manager’s SSN</b> is in tables 2 and 3. Tables that share at least <b>one common element</b> can be linked to output useful information.', 'في التلات جداول اللي في الصفحة الجاية، <b>رقم القسم</b> موجود فيهم كلهم، والـ <b>SSN بتاع المدير</b> في التاني والتالت. وطول ما فيه <b>عنصر مشترك</b> واحد على الأقل نقدر نربط الجداول ونطلع معلومات مفيدة.')}
          <${Grow} />
          <${Hand}>${t('row = record, column = field. Never swap them.', 'الصف record والعمود field. أوعى تعكسهم')}</${Hand}>`, t('The relational model', 'الـ relational model')),

        page(html`
          <${H2}>${t('Figure 5.8: learn these three', 'رسمة 5.8: احفظ التلاتة دول')}</${H2}>
          <${TB} ltr=${true} cols="64px 1fr 100px" head=${true} rows=${[['Project', 'Description', 'Dept. number'], ['155', 'Payroll', '257'], ['498', 'Widgets', '632'], ['226', 'Sales manual', '598']]} />
          <${TB} ltr=${true} cols="64px 1fr 104px" head=${true} rows=${[['Dept.', 'Dept. name', 'Manager SSN'], ['257', 'Accounting', '005-10-6321'], ['632', 'Manufacturing', '549-77-1001'], ['598', 'Marketing', '098-40-1370']]} />
          <${TB} ltr=${true} nw=${true} cols="auto 1fr auto auto" head=${true} rows=${[['SSN', 'Last, first', 'Hire date', 'Dept.'], ['005-10-6321', 'Johns, Francine', '10-07-1997', '257'], ['549-77-1001', 'Buckley, Bill', '02-17-1979', '632'], ['098-40-1370', 'Fiske, Steven', '01-05-1985', '598']]} />

          <${Hand}>${t('(in table 3 the first and last names are two columns)', '(في الجدول التالت الاسمين عمودين منفصلين)')}</${Hand}>`),

        page(html`
          <${Box} kind="exam" title=${prac}>${pq('p-dom', /domain of an attribute is the specific value/)}</${Box}>
          <${Box} kind="exam">${mq('q-rel', /two-dimensional tables called relations/)}</${Box}>`),

        page(html`
          <${H1}>${t('Four things you do to tables', 'أربع حاجات بتعملها في الجداول')}</${H1}>
          ${S('The <b>four basic data manipulations</b>. A full written question in Final 2025/26 (4 marks).', '<b>الأربع عمليات الأساسية</b>. جم سؤال مقالي كامل في <bdi dir="ltr">Final 2025/26</bdi> بأربع درجات.')}
          <${TB} cols="92px 1fr" rows=${[[L('Selecting'), t('eliminates <b>rows</b> according to certain criteria', 'بيشيل <b>صفوف</b> حسب شرط')], [L('Projecting'), t('eliminates <b>columns</b> in a table', 'بيشيل <b>أعمدة</b> من الجدول')], [L('Joining'), t('<b>combines</b> two or more tables', '<b>بيجمع</b> جدولين أو أكتر')], [L('Linking'), t('manipulates two or more tables that share at least one <b>common data attribute</b>', 'بيشتغل على جدولين أو أكتر بينهم <b>attribute مشترك</b> واحد على الأقل')]]} />
          <${Grow} />
          <${Box} kind="watch">${S('Both first words mean <b>eliminate</b>. Students swap them: <b>S</b>electing works on row<b>s</b>, projecting on columns.', 'أول اتنين معناهم <b>نشيل</b>، والطلبة بتبدّلهم: الـ selecting للصفوف، والـ projecting للأعمدة.')}</${Box}>
          <${Hand}>${t('one table: selecting, projecting. Two or more: joining, linking', 'جدول واحد: أول اتنين. جدولين أو أكتر: آخر اتنين')}</${Hand}>`, t('The four operations', 'الأربع عمليات')),

        page(html`
          <${H2}>${t('Selecting: hired before 1990', 'الـ selecting: اللي اتعينوا قبل 1990')}</${H2}>
          <${TB} ltr=${true} nw=${true} cols="auto 1fr auto auto" head=${true} key1=${false} cls=${(i) => i === 1 ? 'x' : ''} rows=${[['SSN', 'Last, first', 'Hire date', 'Dept.'], ['005-10-6321', 'Johns, Francine', '10-07-1997', '257'], ['549-77-1001', 'Buckley, Bill', '02-17-1979', '632'], ['098-40-1370', 'Fiske, Steven', '01-05-1985', '598']]} />
          ${S('1997 no, 1979 yes, 1985 yes. One row is eliminated, <b>all the columns stay</b>.', 'سنة 1997 لأ، و 1979 آه، و 1985 آه. اتشال صف واحد، و <b>كل الأعمدة فضلت</b>.')}
          <${H2}>${t('Projecting: last name, hire date', 'الـ projecting: الاسم الأخير والتاريخ')}</${H2}>
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} key1=${false} rows=${[['Last name', 'Hire date'], ['Johns', '10-07-1997'], ['Buckley', '02-17-1979'], ['Fiske', '01-05-1985']]} />
          ${S('Three columns are eliminated (SSN, First name, Dept. number), <b>all three rows stay</b>.', 'اتشال تلات أعمدة (الـ SSN والاسم الأول ورقم القسم)، و <b>التلات صفوف فضلوا</b>.')}`),

        page(html`<${Fig} name="is-select-project" head=${t('Your turn: cut the table', 'دورك: قص الجدول')} />`),

        page(html`
          <${H2}>${t('Count before you answer', 'عدّ قبل ما تجاوب')}</${H2}>
          <${TB} cols="1fr 118px" key1=${false} rows=${[[t('Manager table', 'جدول المديرين'), '<bdi dir="ltr">3 rows × 5 cols</bdi>'], [t('after the select', 'بعد الـ select'), '<bdi dir="ltr"><b>2</b> × 5</bdi>'], [t('after the project only', 'بعد الـ project بس'), '<bdi dir="ltr">3 × <b>2</b></bdi>'], [t('after both: Buckley 02-17-1979, Fiske 01-05-1985', 'بعد الاتنين: المدير Buckley والمدير Fiske'), '<bdi dir="ltr"><b>2 × 2</b></bdi>']]} />
          <${Box} kind="exam" title=${prac}>${pq('p-size', /200 rows and 8 columns/)}</${Box}>`),

        page(html`
          <${H2}>${t('Joining: side by side', 'الـ joining: جنب بعض')}</${H2}>
          ${S('Combine the Project table with the Department table: each project row is put beside the row of its department.', 'نجمع جدول المشاريع مع جدول الأقسام: كل مشروع جنبه صف القسم بتاعه.')}
          <div className="hf-is8-j hf-in"><span className="h">Project</span><span className="h">Department</span>${[['155 · Payroll', '257', 'Accounting', '005-10-6321'], ['498 · Widgets', '632', 'Manufacturing', '549-77-1001'], ['226 · Sales manual', '598', 'Marketing', '098-40-1370']].map((r, i) => [html`<span key=${'a' + i}>${r[0]}<br/>Dept. <b>${r[1]}</b></span>`, html`<span key=${'b' + i} className="b"><b>${r[1]}</b> · ${r[2]}<br/>${r[3]}</span>`])}</div>
          <${Hand} red=${true}>${t('3 columns + 3 columns = 6 columns', '3 أعمدة ومعاهم 3 أعمدة بقوا 6')}</${Hand}>
          ${S('The department number appears <b>twice</b>.', 'رقم القسم ظهر <b>مرتين</b>.')}
          <${Grow} />
          <${Talk} who="dev">${X('Twice? Can I have it without the repetition?', 'مرتين؟ طب ينفع من غير تكرار؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Then you are asking for <b>linking</b>. Turn the page.', 'يبقى إنت عايز <b>linking</b>. اقلب الصفحة.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Linking: follow what they share', 'الـ linking: امشي ورا المشترك')}</${H2}>
          <${Def}>${X('Manipulating two or more tables that <b>share at least one common data attribute</b>, to form a new table with only the <b>unique</b> data attributes.', 'التعامل مع جدولين أو أكتر <b>بينهم attribute مشترك واحد على الأقل</b>، ويطلع جدول جديد فيه الـ attributes <b>من غير تكرار</b>.')}</${Def}>
          <${Box} kind="exam">${mq('q-link', /combine two or more tables through common/)}</${Box}>`),


        page(html`<${Fig} name="is-link-tables" head=${t('Figure 5.10: who manages it?', 'رسمة 5.10: مين المدير؟')} />`),

        page(html`
          <${H2}>${t('A new table, made by linking', 'جدول جديد طلع من الربط')}</${H2}>
          ${S('Link all three tables, then keep three useful columns:', 'نربط التلات جداول، ونسيب تلات أعمدة مفيدة:')}
          <${TB} ltr=${true} cols="1fr 1fr 80px" head=${true} key1=${false} rows=${[['Description', 'Dept. name', 'Manager'], ['Payroll', 'Accounting', 'Johns'], ['Widgets', 'Manufacturing', 'Buckley'], ['Sales manual', 'Marketing', 'Fiske']]} />
          <${Box} kind="exam" title=${prac}>${pq('p-hire', /When was the manager of the Payroll/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('Payroll, 257, 005-10-6321, Johns: walk it with your finger', 'امشي بصباعك على السكة من Payroll لحد Johns')}</${Hand}>`),

        page(html`
          <${H2}>${t('Name that operation', 'سمّي العملية')}</${H2}>
          <${OpsGame} />
          <${Grow} />
          <${Box} kind="watch">${S('Only "combines two or more tables" = <b>joining</b>. With "<b>common data attributes</b>" = <b>linking</b>.', 'لو "بيجمع جدولين أو أكتر" وبس، يبقى <b>joining</b>. ولو فيها <b>common data attributes</b>، يبقى <b>linking</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Back to the gym', 'نرجع للجيم')}</${H1}>
          <${Def}>${X('<b>Data cleanup:</b> the process of <b>looking for and fixing inconsistencies</b> to ensure that data is <b>accurate and complete</b>.', 'الـ <b>data cleanup</b>: عملية <b>البحث عن التناقضات وتصليحها</b> عشان الداتا تبقى <b>دقيقة وكاملة</b>.')}</${Def}>
          ${S('<b>Data anomalies</b> often result in incorrect information, causing users to be <b>misinformed about actual conditions</b>. They <b>must be corrected</b>: bad data causes problems!', 'الـ <b>data anomalies</b> غالبًا بتطلّع معلومات غلط، فالمستخدم <b>ياخد فكرة غلط عن الواقع</b>. و <b>لازم تتصلح</b>: الداتا الوحشة بتعمل مشاكل!')}
          <${Box} kind="exam">${mq('q-clean', /detecting and then correcting or deleting/)}</${Box}>`, t('Data cleanup', 'الـ data cleanup')),

        page(html`<${Fig} name="is-anomaly" head=${t('Find it, then fix it', 'لاقيها وصلّحها')} />`),

        page(html`
          <${Talk} who="cust">${X('So which of my numbers will the gym call?', 'طب الجيم هيكلمني على أنهي رقم؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Now there is only <b>one</b>. It is stored in one place, so it cannot disagree with itself.', 'دلوقتي مفيش غير رقم <b>واحد</b>. متخزن في مكان واحد، فمش هيختلف مع نفسه.')}</${Talk}>
          <${Box} kind="exam" title=${prac}>${pq('p-dues', /From Table 5.5/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('cleanup is also called data cleansing, cleaning or scrubbing ‡', 'أسماء تانية للـ cleanup: cleansing و cleaning و scrubbing ‡')}</${Hand}>`),

        page(html`
          <${H1}>${t('Three types of database', 'تلات أنواع databases')}</${H1}>
          ${S('Creating and implementing the <b>right</b> database system ensures that the database will support both <b>business activities and goals</b>. Capabilities and types vary considerably.', 'اختيار وتنفيذ نظام الـ database <b>المناسب</b> بيضمن إنها تدعم <b>أنشطة الشركة وأهدافها</b>. والإمكانيات والأنواع بتختلف كتير.')}
          <${TB} cols="84px 1fr" rows=${[[L('Flat file'), t('Simple database program whose records have <b>no relationship to one another</b>', 'برنامج بسيط الـ records بتاعته <b>مفيش بينها علاقة</b>')], [L('Single user'), t('Only <b>one person</b> at a time.<br><i>Access, FileMaker Pro, InfoPath</i>', '<b>شخص واحد</b> بس في الوقت الواحد.<br><span class="ltr">Access, FileMaker Pro, InfoPath</span>')], [L('Multiple users'), t('<b>Dozens or hundreds</b> of people at the same time.<br><i>Oracle, Sybase, IBM</i>', '<b>عشرات أو مئات</b> في نفس الوقت.<br><span class="ltr">Oracle, Sybase, IBM</span>')]]} />
          <${Box} kind="relax">${S('Two examples need care ‡: IBM is a company (its best known DBMS is DB2), and InfoPath was for forms. In the exam write them as the slide does.', 'مثالين محتاجين توضيح ‡: شركة IBM اسم شركة والـ DBMS بتاعها DB2، وبرنامج InfoPath كان للـ forms. في الامتحان اكتبهم زي السلايد.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('for "flat file" the slide gives no example', 'السلايد مش كاتب مثال للـ flat file')}</${Hand}>`, t('Types of databases', 'أنواع الـ databases')),

        page(html`
          <${H1}>${t('Tell the DBMS the plan', 'قول للـ DBMS على الخطة')}</${H1}>
          <${Def}>${X('<b>Schema:</b> used to <b>describe the entire database</b>. It can be part of the database or a separate schema file.', 'الـ <b>schema</b>: بيستخدم عشان <b>يوصف الـ database كلها</b>. ممكن يبقى جزء منها أو ملف منفصل.')}</${Def}>
          ${S('<b>How it is used:</b> the DBMS can reference a schema to find <b>where to access the requested data</b> in relation to another piece of data.', '<b>استخدامه:</b> الـ DBMS بيرجع للـ schema عشان يعرف <b>يوصل للداتا المطلوبة فين</b> بالنسبة لداتا تانية.')}
          <${Grow} />
          <${Talk} who="table">${X('Before I hold one row, the DBMS wants my <b>logical and physical structure</b>, and my relationships.', 'قبل ما أشيل صف واحد، الـ DBMS عايز يعرف الـ <b>logical والـ physical structure</b> بتاعي وعلاقاتي.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('That is the schema. It is in <b>all five finals</b> we have.', 'ده الـ schema. وجه في <b>الخمس finals</b> اللي عندنا.')}</${Talk}>`, t('Schema, DDL, data dictionary', 'الـ schema والـ DDL والـ dictionary')),

        page(html`
          <${H2}>${t('DDL: the language of the plan', 'الـ DDL: لغة الخطة')}</${H2}>
          <${Def}>${X('<b>Data definition language (DDL):</b> a collection of <b>instructions and commands</b> used to <b>define and describe data and relationships</b> in a specific database.', 'الـ <b>DDL</b>: مجموعة <b>تعليمات وأوامر</b> بنستخدمها عشان <b>نعرّف ونوصف الداتا والعلاقات</b> في database معينة.')}</${Def}>
          ${S('It allows the database’s creator to describe the data and relationships that are to be <b>contained in the schema</b>. Figure 5.13 shows five parts:', 'بيها اللي بينشئ الـ database بيوصف الداتا والعلاقات اللي هتبقى <b>جوه الـ schema</b>. ورسمة 5.13 فيها خمس أجزاء:')}
          <${OL} items=${['Schema description', 'File description', 'Area description', 'Record description', 'Set description'].map(L)} />
          <${Grow} />
          <${Hand}>${t('Definition = Describe', 'حرف D التاني: Definition يعني وصف')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('q-sch', /This description of an entire database/)}</${Box}>
          <${Grow} />
          <${Hand}>${t('entire database = schema. All the data in detail = data dictionary.', 'وصف الـ database كلها = schema. وصف تفصيلي لكل الداتا = data dictionary')}</${Hand}>`),

        page(html`
          <${H2}>${t('Figure 5.13 (XXXX = you fill it in)', 'رسمة 5.13 (إنت بتملا XXXX)')}</${H2}>
          <${Code} lines=${['SCHEMA DESCRIPTION', '  SCHEMA NAME IS XXXX', '  AUTHOR XXXX', '  DATE XXXX', 'FILE DESCRIPTION', '  FILE NAME IS XXXX', '    ASSIGN XXXX', '  FILE NAME IS XXXX', '    ASSIGN XXXX', 'AREA DESCRIPTION', '  AREA NAME IS XXXX', 'RECORD DESCRIPTION', '  RECORD NAME IS XXXX', '  RECORD ID IS XXXX', '  LOCATION MODE IS XXXX', '  WITHIN XXXX AREA', '    FROM XXXX THRU XXXX', 'SET DESCRIPTION', '  SET NAME IS XXXX', '  ORDER IS XXXX', '  MODE IS XXXX', '  MEMBER IS XXXX ...']} />`),

        page(html`
          <${H2}>${t('The data dictionary', 'الـ data dictionary')}</${H2}>
          <${Def}>${X('<b>Data dictionary:</b> a <b>detailed description of all the data</b> used in the database.', 'الـ <b>data dictionary</b>: <b>وصف تفصيلي لكل الداتا</b> المستخدمة في الـ database.')}</${Def}>
          ${S('One typical entry (Figure 5.14), for one data element:', 'مثال على entry واحد (رسمة 5.14) لعنصر داتا واحد:')}
          <${TB} ltr=${true} cols="118px 1fr" head=${true} rows=${[['Northwestern', 'Manufacturing'], ['Prepared by', 'D. Bordwell, 04 August 2010'], ['Approved by', 'J. Edwards, 13 October 2010'], ['Version, page', '3.1, page 1 of 1'], ['Data element', '<b>PARTNO</b>'], ['Description', 'Inventory part number'], ['Other names', 'PTNO'], ['Value range', '<b>100 to 5000</b>'], ['Data type', '<b>Numeric</b>'], ['Positions', '4 positions or columns']]} />
          <${Grow} />
          <${Two} a=${[L('Schema'), t('describes the <b>whole database</b> and its structure', 'بيوصف <b>الـ database كلها</b> وتركيبها')]} b=${[L('Dictionary'), t('describes <b>each data element</b> in detail', 'بيوصف <b>كل عنصر داتا</b> بالتفصيل')]} />`),

        page(html`
          <${H2}>${t('Be the data dictionary', 'العب دور الـ data dictionary')}</${H2}>
          ${S('Type a part number, or tap one. Would the entry of Figure 5.14 allow it?', 'اكتب رقم قطعة أو اضغط على واحد. هل الـ entry بتاع رسمة 5.14 هيسمح بيه؟')}
          <${PartNo} />
          <${Grow} />
          <${Hand}>${t('a value range works like a domain: it says what is allowed', 'الـ value range زي الـ domain: بيقول إيه المسموح')}</${Hand}>`),

        page(html`
          <${H1}>${t('Two paths to the data', 'سكتين للداتا')}</${H1}>
          ${S('When an application program needs data, it <b>requests the data through the DBMS</b>. Figure 5.15:', 'لما أي برنامج يحتاج داتا، <b>بيطلبها عن طريق الـ DBMS</b>. رسمة 5.15:')}
          <div className="hf-is8-path hf-in"><div>Data on storage device</div><p>↕ physical access path (PAP)</p><div className="k">DBMS</div><p>↕ logical access path (LAP)</p><section><span>Management inquiries</span><span>Other software</span><span>Application programs</span></section></div>
          <${Hand}>${t('Physical = near the disk. Logical = near the programs.', 'الـ physical ناحية الـ disk، والـ logical ناحية البرامج')}</${Hand}>
          <${Grow} />
          ${S('<b>PAP:</b> between the DBMS and the data on the storage device. <b>LAP:</b> between the DBMS and whoever asks (management inquiries, other software, application programs).', 'الـ <b>PAP</b>: بين الـ DBMS والداتا اللي على الـ storage device. والـ <b>LAP</b>: بين الـ DBMS واللي بيطلب الداتا (استفسارات الإدارة وبرامج تانية و application programs).')}`, t('Access paths and concurrency', 'الـ access paths والـ concurrency')),

        page(html`
          <${H2}>${t('Two people, one record', 'اتنين على record واحد')}</${H2}>
          <${Def}>${X('<b>Concurrency control:</b> a method of dealing with a situation in which <b>two or more users or applications</b> need to access the <b>same record at the same time</b>.', 'الـ <b>concurrency control</b>: طريقة للتعامل مع موقف إن <b>اتنين أو أكتر</b> (مستخدمين أو برامج) محتاجين <b>نفس الـ record في نفس الوقت</b>.')}</${Def}>
          <${Box} kind="brain">${S('The stock is 10. Clerk A sells 3 while clerk B sells 4. What number should be left, and what could go wrong?', 'المخزون 10. الموظف A باع 3، وفي نفس اللحظة B باع 4. المفروض يفضل كام؟ وإيه اللي ممكن يبوظ؟')}</${Box}>
          <${Grow} />
          <${Talk} who="proc">${X('I read 10. I am working on it.', 'أنا قريت 10. وشغال عليها.')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Funny. I read 10 too.', 'غريبة. أنا كمان قريت 10.')}</${Talk}>`),

        page(html`<${Fig} name="is-lost-update" head=${t('The lost update ‡', 'التعديل اللي ضاع ‡')} />`),

        page(html`
          <${H1}>${t('Talking to the data', 'نكلّم الداتا إزاي')}</${H1}>
          <${Two} a=${['DDL', t('<b>Describes</b> the data and relationships (the schema).', '<b>بتوصف</b> الداتا والعلاقات (الـ schema).')]} b=${['DML', t('<b>Works on</b> the data that is already there.', '<b>بتشتغل على</b> الداتا الموجودة.')]} />
          <${Def}>${X('<b>Data manipulation language (DML):</b> commands that <b>manipulate the data</b> in a database.', 'الـ <b>DML</b>: أوامر <b>بتتعامل مع الداتا نفسها</b> اللي جوه الـ database.')}</${Def}>
          <${Def}>${X('<b>Structured query language (SQL):</b> adopted by the <b>American National Standards Institute (ANSI)</b> as the <b>standard query language for relational databases</b>.', 'الـ <b>SQL</b>: اعتمدته منظمة <b>ANSI</b> كلغة الـ <b>query القياسية للـ relational databases</b>.<span class="ltr">Structured query language</span>')}</${Def}>
          <${Grow} />
          ${S('Once a database has been set up and loaded with data, it can produce <b>reports, documents, and other outputs</b>.', 'بعد ما الـ database تتجهز وتتملي داتا، تقدر تطلّع <b>reports و documents ومخرجات تانية</b>.')}`, t('DML and SQL', 'الـ DML والـ SQL')),

        page(html`
          <${H2}>${t('A small SQL example ‡', 'مثال SQL صغير ‡')}</${H2}>
          <${Code} lines=${[['SELECT LastName, HireDate', ''], ['FROM Manager', ''], ['WHERE DeptNumber = 598;', '']]} />
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} key1=${false} rows=${[['LastName', 'HireDate'], ['Fiske', '01-05-1985']]} />
          <${Box} kind="watch">${S('The <b>WHERE</b> line does the <b>selecting</b> (rows). The list after the word SELECT does the <b>projecting</b> (columns).', 'سطر <b>WHERE</b> هو اللي بيعمل <b>selecting</b> للصفوف. والأسماء اللي بعد كلمة SELECT بتعمل <b>projecting</b> للأعمدة.')}</${Box}>
          <${Grow} />
          <${Box} kind="pencil" title=${t('Your turn (ours)', 'دورك (من عندنا)')}>${S('Change one line to get the manager of department 257. Who appears?', 'غيّر سطر واحد عشان يطلع مدير القسم 257. مين هيظهر؟')}
            <${Reveal} id="sql"><${Hand}>${t('', 'نكتب ')}<bdi dir="ltr">WHERE DeptNumber = 257;</bdi> ${t('gives', 'والنتيجة')} <bdi dir="ltr">Johns, 10-07-1997</bdi></${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو التكرار وحش، ليه فيه planned data redundancy؟', 'لأنه <b>مقصود</b>: بيسرّع الـ reports والـ queries. اللي وحش هو التكرار اللي محدش مخططله في الملفات التقليدية.'],
            ['الـ record والـ entity نفس الحاجة؟', 'الـ entity هو الشخص أو المكان أو الحاجة، والـ record هو الصف اللي فيه الداتا بتاعته.'],
            ['الـ primary key لازم يبقى عمود واحد؟', 'لأ. التعريف بيقول field <b>أو مجموعة fields</b>.'],
            ['أكتب إيه عن الفرق بين الـ domain والـ data item؟', 'الـ domain هو كل القيم <b>المسموحة</b>، والـ data item هو القيمة <b>الفعلية</b> في خانة واحدة.']
          ] : [
            ['If redundancy is bad, why is there "planned data redundancy"?', 'Because it is <b>on purpose</b>: reports and queries are created more quickly. The bad kind is the unwanted repetition of traditional files.'],
            ['Are a record and an entity the same thing?', 'The entity is the person, place, or thing. The record is the row that holds its data.'],
            ['Must a primary key be one column?', 'No. The definition says a field <b>or set of fields</b>.'],
            ['Domain or data item?', 'The domain is all the <b>allowable</b> values. The data item is the <b>actual</b> value in one cell.']
          ]} />`, t('Questions and exam corner', 'أسئلة وركن الامتحان')),

        page(html`
          <${H2}>${t('Exam corner: written', 'ركن الامتحان: مقالي')}</${H2}>
          <${Box} kind="exam" title="Summer 2026/27 (5)"><p className="hf-p small" dir="ltr">How would you define the terms: database - database management system. Draw a diagram showing a relationship between database, applications software and users.</p></${Box}>
          <${Reveal} id="w1">${S('Two definitions, then: <b>Database ↔ DBMS (interface) ↔ application programs → reports for users</b>.', 'التعريفين، وبعدها الرسمة:<span class="ltr">Database ↔ DBMS (interface) ↔</span><span class="ltr">application programs → users</span>')}</${Reveal}>
          <${Box} kind="exam" title="Final 2024/25 (5)"><p className="hf-p small" dir="ltr">How database is different from database management system?</p></${Box}>
          <${Reveal} id="w2">${S('The database is <b>the data</b>; the DBMS is <b>the software</b> that manages it. Example: student records, and Access. Also asked in 2022/23 and 2023/24 as "define the terms".', 'الـ database هي <b>الداتا</b>، والـ DBMS <b>البرنامج</b> اللي بيديرها. مثال: سجلات الطلبة وبرنامج Access. وجم كتعريف في <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2023/24</bdi>.')}</${Reveal}>`),

        page(html`
          <${Box} kind="exam" title="Summer 2026/27 (5)"><p className="hf-p small" dir="ltr">In the hierarchy of data, what is the difference between a data attribute and a data item? Give examples of each one.</p></${Box}>
          <${Reveal} id="w3">${S('<b>Attribute</b>: a characteristic (column), such as Last name. <b>Data item</b>: its specific value (cell), such as Johns.', 'الـ <b>attribute</b> صفة (عمود) زي الاسم الأخير. والـ <b>data item</b> قيمتها المحددة (خانة) زي Johns.')}</${Reveal}>
          <${Box} kind="exam" title="Final 2025/26 (4)"><p className="hf-p small" dir="ltr">State the types of operations to manipulate the data in database.</p></${Box}>
          <${Reveal} id="w4">${S('<b>Selecting</b> (rows), <b>projecting</b> (columns), <b>joining</b> (combines tables), <b>linking</b> (common data attribute). One line and one example for each.', 'الـ <b>selecting</b> للصفوف، والـ <b>projecting</b> للأعمدة، والـ <b>joining</b> بيجمع جداول، والـ <b>linking</b> بالـ attribute المشترك. سطر ومثال لكل واحدة.')}</${Reveal}>`),

        page(html`
          <${Box} kind="exam" title="Final 2025/26 (4)"><p className="hf-p small" dir="ltr">Define: DDL - Primary key - Domain of an attribute - Schema - Data dictionary</p></${Box}>
          ${S('Final 2024/25 also asked for <b>Record</b>. Match all six:', 'امتحان <bdi dir="ltr">2024/25</bdi> طلب كمان <b>Record</b>. وصّل الستة:')}
          <${Match} id="defs" left=${['DDL', 'Primary key', 'Domain', 'Schema', 'Data dictionary', 'Record']} right=${A ? ['بيوصف الـ database كلها', 'مجموعة fields مرتبطة', 'القيم المسموح بيها للـ attribute', 'أوامر لتعريف ووصف الداتا والعلاقات', 'وصف تفصيلي لكل الداتا المستخدمة', 'بيحدد الـ record بشكل فريد'] : ['describes the entire database', 'collection of related data fields', 'allowable values for an attribute', 'commands that define and describe data and relationships', 'detailed description of all the data used', 'uniquely identifies the record']} answer=${[3, 5, 2, 0, 4, 1]} />`),

        page(html`
          <${H2}>${t('Sheet 4: review questions', 'أسئلة Sheet 4')}</${H2}>
          ${S('Answer aloud first, then look.', 'جاوب بصوتك الأول وبعدين بص.')}
          <${P} small=${true}>${X('<b>What is meant by the database approach?</b>', 'يعني إيه <b>database approach</b>؟')}</${P}>
          <${Reveal} id="s1">${S('A pool of related data is shared by multiple application programs, instead of data files dedicated to each system.', 'داتا مرتبطة بيشترك فيها أكتر من برنامج، بدل ملفات مخصصة لكل نظام.')}</${Reveal}>
          <${P} small=${true}>${X('<b>What is an ER diagram, and what is its purpose?</b>', 'يعني إيه <b>ER diagram</b> والغرض منه إيه؟')}</${P}>
          <${Reveal} id="s2">${S('A data model with basic graphical symbols. It keeps the logical structure of programs consistent with the data relationships.', 'نوع data model برموز بسيطة. بيخلي الـ logical structure بتاع البرامج متوافق مع علاقات الداتا.')}</${Reveal}>
          <${P} small=${true}>${X('<b>What is a schema, and how is it used?</b>', 'يعني إيه <b>schema</b> وبيستخدم إزاي؟')}</${P}>
          <${Reveal} id="s3">${S('It describes the entire database. Written with a DDL; the DBMS references it to find the requested data.', 'بيوصف الـ database كلها. بيتكتب بالـ DDL، والـ DBMS بيرجعله عشان يلاقي الداتا.')}</${Reveal}>
          <${P} small=${true}>${X('<b>What is concurrency control? Why is it important?</b>', 'يعني إيه <b>concurrency control</b> وليه مهم؟')}</${P}>
          <${Reveal} id="s4">${S('It deals with two or more users needing the same record at the same time. Without it, updates can be lost ‡.', 'بيتعامل مع اتنين أو أكتر محتاجين نفس الـ record في نفس الوقت. ومن غيره فيه تعديلات بتضيع ‡.')}</${Reveal}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ database هي <b>الداتا</b>، والـ DBMS <b>البرنامج</b> والـ interface، والـ DBA بيدير كل الأنشطة.', 'العمود attribute، والخانة data item، والـ primary key بيحدد الـ record بشكل فريد.', 'الـ database approach: داتا <b>مشتركة</b>. ليها 10 مميزات و 3 عيوب (تعقيد، وصعوبة الرجوع بعد العطل، وتكلفة).', 'قبل البناء: content و access و logical structure و physical organization.', 'الـ selecting صفوف، والـ projecting أعمدة، والـ joining بيجمع، والـ linking بالـ attribute المشترك.', 'الـ schema للـ database كلها، والـ data dictionary لكل عنصر.', 'الـ DDL بتوصف، والـ DML بتشتغل على الداتا، والـ SQL هي اللغة القياسية (ANSI).', 'الـ PAP ناحية الـ storage، والـ LAP ناحية البرامج.', 'الـ concurrency control: نفس الـ record في نفس الوقت.'
          ] : [
            'The database is <b>the data</b>; the DBMS is <b>the software</b> and the interface; the DBA directs all the activities.', 'Column = attribute, cell = data item, primary key = uniquely identifies the record.', 'Database approach = a <b>shared pool</b>. 10 advantages; 3 disadvantages (complexity, recovery, expense).', 'Before building: content, access, logical structure, physical organization.', 'Selecting: rows. Projecting: columns. Joining: combines. Linking: through a common attribute.', 'Schema: the entire database. Data dictionary: each data element in detail.', 'DDL describes, DML manipulates, SQL is the ANSI standard query language.', 'PAP is on the storage side, LAP on the side of the programs.', 'Concurrency control: same record, same time.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Your data is clean now', 'الداتا بتاعتك بقت نضيفة')}</${H1}>
            <${P}>${t('Lecture 9 fills the data warehouse. First, check this one.', 'المحاضرة 9 فيها الـ data warehouse. بس الأول اختبر نفسك في دي.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
