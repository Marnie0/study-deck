// Head First chapter for Introduction to Database Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-db1')) {
    const s = document.createElement('style'); s.id = 'hf-css-db1';
    s.textContent = `
.hfb .hf-db1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:break-word; }
.hfb .hf-db1-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-db1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db1-tn{ font:800 13.5px/1.1 var(--body); color:var(--ink); margin:0 0 3px; text-align:left; }
.hfb .hf-db1-data{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db1-data > span{ padding:2px 6px; font:500 13px/1.4 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-db1-data > span.h{ font-weight:800; background:var(--hf-grey); border-top:0; }
.hfb .hf-db1-data > span.m{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-db1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-db1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-db1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-db1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db1-two p{ line-height:1.55; }
.hfb .hf-db1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:dbx; }
.hfb .hf-db1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:dbx; }
.hfb .hf-db1-ol li::before{ content:counter(dbx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-db1-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db1-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-db1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-db1-tabs{ display:flex; gap:4px; }
.hfb .hf-db1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-db1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-db1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-db1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-db1-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-db1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-db1-pick{ display:grid; gap:3px; }
.hfb .hf-db1-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-db1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-db1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-db1-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-db1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-db1-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-db1-bar{ display:grid; grid-template-columns:92px 1fr 62px; gap:4px 7px; align-items:center; font:600 13px/1.2 var(--body); color:var(--ink); }
.hfb .hf-db1-bar i{ display:block; height:14px; border-radius:3px; background:var(--hf-k); min-width:3px; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-db1-game hf-in">
      <div className="hf-db1-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-db1-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-db1-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-db1-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-db1-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-db1-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      data: (name, cols, rows, mark) => html`<div dir="ltr" className="hf-in">${name && html`<p className="hf-db1-tn">${name}</p>`}<div className="hf-db1-data" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : mark && mark(r, j, i) ? 'm' : ''}>${c}</span>`))}</div></div>`,
      two: (a, b) => html`<div className="hf-db1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-db1-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  const PH = ['1. Requirements', '2. Conceptual design', '3. Logical design', '4. Physical design'];
  const PHS = [
    { a: 1, en: 'The team draws an ER diagram with STUDENT, COURSE and the relationship between them.', ar: 'الفريق بيرسم ER diagram فيها STUDENT و COURSE والعلاقة بينهم.', w: 'entities and relationships (what?) belong to conceptual design.', wa: 'الـ entities والـ relationships تبع الـ conceptual design.' },
    { a: 0, en: 'The team sits with the registrar and writes down in detail what he needs.', ar: 'الفريق قاعد مع مسؤول التسجيل وبيكتب بالتفصيل هو محتاج إيه.', w: 'finding out and documenting what the users need is the first phase.', wa: 'إننا نعرف المستخدمين محتاجين إيه ونكتبه دي أول مرحلة.' },
    { a: 3, en: 'The team decides how the records are stored on the target DBMS and which access to make fast.', ar: 'الفريق بيقرر الـ records هتتخزن إزاي على الـ DBMS وأنهي وصول يبقى سريع.', w: 'how it is physically implemented on the target DBMS: physical design.', wa: 'إزاي هيتنفذ فعليًا على الـ DBMS، يبقى physical design.' },
    { a: 2, en: 'The team translates the diagram to the relations STUDENT(...) and COURSE(...).', ar: 'الفريق بيترجم الرسمة لجداول: STUDENT وبعدها COURSE.', w: 'designing the relations (tables) is logical design. The result is the schema.', wa: 'تصميم الـ relations يعني الجداول هو الـ logical design، والناتج هو الـ schema.' }];
  const WHOS = ['DBA', 'Database designer', 'Casual end user', 'Parametric end user', 'System analyst', 'Application programmer'];
  const WHO = [
    { a: 3, en: 'I do the same deposits and withdrawals all day at the bank counter.', ar: 'أنا طول اليوم على شباك البنك بعمل نفس الإيداع والسحب.', w: 'naive or parametric users repeat standard (canned) transactions.', wa: 'الـ parametric بيكرر نفس العمليات الجاهزة طول اليوم.' },
    { a: 0, en: 'I decide who may enter, I watch how the database is used, and I buy the disks.', ar: 'أنا اللي بدي صلاحيات الدخول، وبراقب الاستخدام، وبجيب الـ disks.', w: 'authorize, coordinate and monitor, acquire resources: the DBA.', wa: 'صلاحيات ومراقبة وتوفير موارد، ده الـ DBA.' },
    { a: 4, en: 'I ask the end users what they need and write their requirements.', ar: 'أنا بسأل المستخدمين محتاجين إيه وبكتب متطلباتهم.', w: 'the system analyst determines the requirements of end users.', wa: 'الـ system analyst هو اللي بيحدد متطلبات المستخدمين.' },
    { a: 1, en: 'I identify the data to be stored and choose the structures for it.', ar: 'أنا بحدد البيانات اللي هتتخزن وبختار الشكل المناسب ليها.', w: 'identifying data and choosing structures is the database designer\'s job.', wa: 'تحديد البيانات واختيار شكلها شغلانة الـ database designer.' },
    { a: 2, en: 'I am a manager. I look into the database now and then, and each time I want something different.', ar: 'أنا مدير. بدخل على الـ database كل فين وفين، وكل مرة عايز حاجة مختلفة.', w: 'occasional access with different information each time: casual.', wa: 'بيدخل قليل وكل مرة طلب مختلف، يبقى casual.' },
    { a: 5, en: 'I take the specifications and turn them into programs, then test them.', ar: 'أنا باخد المواصفات وبحولها لبرامج وبختبرها.', w: 'the application programmer implements the specifications as programs.', wa: 'الـ application programmer بيحول المواصفات لبرامج.' }];

  H.chapters.db[1] = {
    title: 'Databases and Database Users', kicker: 'Chapter 1', run: 'databases and their users',
    ar: { title: 'الـ Databases ومستخدمينها', kicker: 'الفصل 1', run: 'الـ databases ومستخدمينها' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, data, two, fig, mq, wq, D } = tools(K, kit, 1);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Go, P, Hand, Box } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Before we start', 'قبل ما نبدأ'),
          brain('Today you may have paid with a card, looked for a book in the library, or bought something online. Who remembered all those facts for you, and for thousands of people at the same moment?', 'ممكن النهارده تكون دفعت بالكارت، أو دورت على كتاب في المكتبة، أو اشتريت أونلاين. مين اللي فاكر كل ده ليك ولآلاف غيرك في نفس اللحظة؟'),
          small('A <b>database</b>. This book shows you what it is, who works with it, and why we do not simply keep files.', 'هي الـ <b>database</b>. الكتاب ده هيوريك هي إيه، ومين بيشتغل عليها، وليه مش بنكتفي بملفات عادية.'),
          html`<div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: right, but not written like this on the slides.', 'العلامة دي معناها: معلومة صح، بس مش مكتوبة كده في السلايدز.')}</span></div></div>`,
          grow(), hand('"Ours" = our own example, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال بتاعنا إحنا.')),

        pg(t('Where databases are used', 'الـ databases فين'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>Databases` : html`Chapter one<br/>Databases and users`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Fact, One Place', 'المعلومة الواحدة ليها مكان واحد')}</${H1}></div>`,
          say('cust', 'I told the university my new phone number. Twice. They still call the old one!', 'قلت للجامعة رقمي الجديد مرتين، ولسه بيكلموني على القديم!'),
          say('disk', 'That is because five offices keep five files. Give the fact to me, <b>once</b>.', 'عشان خمس مكاتب عندهم خمس ملفات. اديني المعلومة أنا، <b>مرة واحدة</b>.', true),
          p('In this chapter: what a database and a <b>DBMS</b> are, the <b>UNIVERSITY</b> example, the <b>four design phases</b>, transactions, the people, and the <b>advantages</b>.', 'في الفصل ده: يعني إيه database و <b>DBMS</b>، ومثال <b>UNIVERSITY</b>، و<b>مراحل التصميم الأربعة</b>، والـ transactions، والناس، و<b>المميزات</b>.'),
          grow(), hand('The design phases alone came in five papers.', 'مراحل التصميم لوحدها جت في خمس امتحانات.')),

        pg(null,
          h1('Five kinds of applications', 'خمس أنواع من التطبيقات'),
          small('Bank deposits, hotel and airline reservations, the library catalog, online shopping, the supermarket stock: all of them stand on a database.', 'إيداع البنك، وحجز الفندق والطيارة، وكتالوج المكتبة، والشرا أونلاين، ومخزون السوبر ماركت، كلهم وراهم database.'),
          tb('118px 1fr', [[['Kind', 'النوع'], ['What it stores or does', 'بيخزن أو بيعمل إيه']], ['Traditional', ['Textual or numeric data', 'نصوص وأرقام']], ['Multimedia', ['Images, audio clips, video streams', 'صور وصوت وفيديو']], ['GIS', ['Maps, weather data, satellite images', 'خرايط وطقس وصور قمر صناعي']], ['Data warehouses and OLAP', ['Analyze business information from very large databases; support decisions', 'تحليل معلومات الشغل من databases ضخمة عشان القرارات']], ['Real-time and active', ['Control industrial and manufacturing processes', 'التحكم في المصانع والتصنيع']]]),
          small('GIS = geographic information systems. OLAP = online analytical processing.', 'اختصار GIS يعني <bdi dir="ltr">geographic information systems</bdi>، واختصار OLAP يعني <bdi dir="ltr">online analytical processing</bdi>.')),

        pg(t('What is a database?', 'يعني إيه database'),
          h1('So what is a database?', 'طب يعني إيه database؟'),
          def('<b>Data:</b> known facts that can be recorded and that have <b>implicit meaning</b>, such as names, phone numbers and addresses of people you know.', 'الـ <b>data</b>: حقايق معروفة ينفع تتسجل و<b>ليها معنى</b>، زي أسامي وتليفونات وعناوين الناس اللي تعرفهم.'),
          def('<b>Database:</b> a collection of <b>related data</b>.', 'الـ <b>database</b>: مجموعة <b>بيانات مرتبطة ببعض</b>.<span class="ltr">"a collection of related data"</span>'),
          small('It has <b>three properties</b>:', 'وليها <b>تلات خواص</b>:'),
          ol(['It <b>represents some aspect of the real world</b>, called the <b>miniworld</b> or <b>Universe of Discourse (UoD)</b>. Changes there are reflected in the database.', 'It is a <b>logically coherent</b> collection with <b>inherent meaning</b>.', 'It is designed, built and populated <b>for a specific purpose</b>, for an intended group of users.'],
            ['بتمثل <b>جزء من الدنيا الحقيقية</b> اسمه <b>miniworld</b> أو <b>Universe of Discourse</b>. وأي تغيير فيه بيبان في الـ database.', 'بياناتها <b>متماسكة منطقيًا</b> وليها معنى.', 'معمولة <b>لغرض محدد</b> ولمستخدمين معينين.'])),

        pg(null,
          h2('Is it a database?', 'دي database ولا لأ؟'),
          brain('You open a drawer: an old ticket, a phone number without a name, half a shopping list (our example). It is data... Is it a database?', 'فتحت درج لقيت تذكرة قديمة، ورقم تليفون من غير اسم، ونص قايمة مشتريات (مثال من عندنا). دي بيانات، بس هل هي database؟'),
          html`<${K.Reveal} id="r-drawer">${small('No. A <b>random assortment of data is not a database</b>: it is not logically coherent, and nobody built it for a purpose.', 'لأ. <b>شوية بيانات عشوائية مش database</b>: مش متماسكة منطقيًا، ومحدش عملها لغرض معين.')}</${K.Reveal}>`,
          p('It can be of <b>any size</b>, and it can be <b>manual</b> (a library card catalog) or <b>computerized</b>.', 'ممكن تكون <b>بأي حجم</b>، وممكن تكون <b>يدوي</b> زي كروت المكتبة أو <b>على الكمبيوتر</b>.'),
          small('The slides\' example of a large commercial database is <b>Amazon.com</b>. Course book: over 20 million items, over 2 terabytes, 200 servers, about 15 million visitors a day, about 100 people who update it.', 'مثال السلايدز على database تجارية كبيرة هو <b>Amazon.com</b>. كتاب المادة بيقول: أكتر من 20 مليون منتج، وأكتر من 2 terabyte، و 200 server، وحوالي 15 مليون زائر في اليوم، وحوالي 100 شخص بيحدثوها.'),
          small('The book\'s tax example: 100 million taxpayers, 5 forms each, 400 characters a form. Four years:', 'مثال الضرايب في الكتاب: 100 مليون ممول، كل واحد 5 نماذج، والنموذج 400 حرف. وبعدها أربع سنين:'),
          html`<div className="hf-p small hf-in" dir="ltr">10<sup>8</sup> × 5 × 400 = 2 × 10<sup>11</sup> bytes<br/>2 × 10<sup>11</sup> × 4 = 8 × 10<sup>11</sup> bytes = 800 GB</div>`),

        pg(t('Lab 1: field and record', 'من Lab 1: الـ field والـ record'),
          h2('Lab 1: field and record', 'من Lab 1: الـ field والـ record'),
          data('Persons (our data)', '30px 58px 1fr 38px', [['id', 'name', 'email', 'age'], [1, 'Ali', 'ali@mail.com', 19], [2, 'Mona', 'mona@mail.com', 20], [3, 'Omar', 'omar@mail.com', 18]], (r, j, i) => j === 1 || i === 2),
          def('<b>Field:</b> the <b>smallest unit of information</b>: related characters (letters or digits) that define one characteristic of an entity. Holds the <b>same type</b> of data.', 'الـ <b>field</b>: <b>أصغر وحدة معلومات</b>، حروف أو أرقام بتوصف صفة واحدة. وكل بياناته من <b>نفس النوع</b>.'),
          def('<b>Record:</b> a collection of <b>related fields</b>, so it holds <b>different types</b> of data.', 'الـ <b>record</b>: مجموعة <b>fields مرتبطة ببعض</b>، فبياناته من <b>أنواع مختلفة</b>.'),
          grow(), hand('In a table: field = column, record = row.', 'في الجدول: العمود هو الـ field، والصف هو الـ record.')),

        pg(null,
          h2('Lab 1: four types, one purpose', 'من Lab 1: أربع أنواع وفايدة واحدة'),
          ul(['<b>Relational</b>', '<b>Hierarchical</b>', '<b>Network</b>', '<b>Object-oriented</b>'], ['الـ <b>relational</b>', 'الـ <b>hierarchical</b>', 'الـ <b>network</b>', 'الـ <b>object-oriented</b>']),
          small('A <b>relational (SQL)</b> database is a collection of <b>structured tables</b>: each row is a data entity, each column a specific information field.', 'الـ <b>relational (SQL)</b> عبارة عن <b>جداول منظمة</b>: كل صف كيان، وكل عمود معلومة محددة.'),
          h2('Why have one?', 'طب بنعملها ليه؟'),
          ol(['Easy access', 'Fast queries', 'Less room for error', 'Multiple users at the same time', 'Flexibility: each team sees the data it needs'], ['وصول سهل', 'الـ queries سريعة', 'أخطاء أقل', 'أكتر من مستخدم في نفس الوقت', 'مرونة: كل فريق بيشوف اللي يخصه']),
          grow(), relax('The four types come back in Lecture 2 as data models. Names are enough for now.', 'الأنواع دي هترجع في محاضرة 2 باسم data models. دلوقتي يكفيك الأسامي.')),

        pg(t('The DBMS', 'الـ DBMS'),
          h1('Meet the DBMS', 'أهلًا بالـ DBMS'),
          def('<b>Database management system (DBMS):</b> a <b>collection of programs</b> that <b>enables users to create and maintain a database</b>.', 'الـ <b>DBMS</b>: <b>مجموعة برامج</b> بتخلي المستخدمين <b>يعملوا database ويحافظوا عليها</b>.<span class="ltr">"a collection of programs that enables users to create and maintain a database"</span>'),
          p('It is <b>general-purpose</b> software: the same DBMS can serve a university, a bank or a company.', 'وهو برنامج <b>عام</b>: نفس الـ DBMS ينفع لجامعة أو بنك أو شركة.'),
          small('It helps with <b>four verbs</b>:', 'وبيساعدنا في <b>أربع أفعال</b>:'),
          tb('112px 1fr', [[['Verb', 'الفعل'], ['Meaning', 'معناه']], ['Defining', ['Specify the <b>data types, structures and constraints</b> of the data to be stored', 'نحدد <b>أنواع البيانات وشكلها والقيود</b> عليها']], ['Constructing', ['<b>Store the data</b> on a storage medium controlled by the DBMS (from the book)', '<b>نخزن البيانات</b> على وسيط الـ DBMS بيتحكم فيه (من الكتاب)']], ['Manipulating', ['<b>Query and update</b> the database, and <b>generate reports</b>', '<b>نسأل ونعدل</b> و<b>نطلع تقارير</b>']], ['Sharing', ['<b>Multiple users and programs</b> access it <b>simultaneously</b>', '<b>أكتر من مستخدم وبرنامج</b> في <b>نفس الوقت</b>']]]),
          grow()),

        pg(null, say('os', 'I am software. Not data, not people. Remember that in the exam.', 'أنا برنامج. مش بيانات ومش ناس. افتكر ده في الامتحان.'), mq('q-dbms', /What is a database management system/)),

        pg(t('Meta-data', 'الـ meta-data'),
          h1('Data about data', 'بيانات عن البيانات'),
          def('<b>Meta-data:</b> the <b>database definition or descriptive information</b>. The DBMS stores it in a <b>catalog</b> or <b>dictionary</b>.', 'الـ <b>meta-data</b>: <b>تعريف الـ database أو وصفها</b>. والـ DBMS بيخزنها في الـ <b>catalog</b> أو الـ <b>dictionary</b>.'),
          data('Catalog (part)', '1fr 1.3fr 1.1fr', [['Column', 'Type', 'Belongs to'], ['Name', 'Character(30)', 'STUDENT'], ['Class', 'Integer(1)', 'STUDENT']]),
          small('Three words that the exam loves to mix:', 'تلات كلمات الامتحان بيحب يلخبطك فيهم:'),
          ul(['<b>Application program:</b> accesses the database by <b>sending queries to the DBMS</b>.', '<b>Query:</b> causes some data to be <b>retrieved</b>.', '<b>Transaction:</b> may cause some data to be <b>read</b> and some data to be <b>written</b>.'], ['الـ <b>application program</b> بيوصل للبيانات بإنه <b>يبعت queries للـ DBMS</b>.', 'الـ <b>query</b> <b>بترجّع</b> بيانات.', 'الـ <b>transaction</b> ممكن <b>تقرا</b> بيانات و<b>تكتب</b> بيانات.'])),

        pg(null, say('table', 'The name "Smith" is data. "Name is Character(30)" is meta-data.', 'الاسم Smith دي بيانات. أما إن العمود Name نوعه حروف فدي meta-data.'), mq('q-meta', /What is the meta-data/)),

        pg(null, fig('db-figure11', 'Figure 1.1: a query goes down and comes back', 'رسمة 1.1: الـ query نازلة وراجعة')),

        pg(null,
          html`<${Dumb} qa=${A ? [['الـ database والـ DBMS حاجة واحدة؟', 'لأ. الـ database هي البيانات، والـ DBMS هو البرنامج اللي بيديرها. والاتنين مع بعض اسمهم <b>database system</b>.'], ['الـ meta-data بتتخزن فين؟', 'جوه السيستم نفسه في الـ catalog. في رسمة 1.1 فيه مخزنين: واحد للتعريف وواحد للبيانات.'], ['ليه الـ DBMS مرسوم جزئين؟', 'جزء بيعالج الـ queries والبرامج، وجزء بيوصل للبيانات المتخزنة.'], ['وأنا كمستخدم بكلم الملفات على طول؟', 'لأ. إنت بتكلم البرنامج، والبرنامج بيكلم الـ DBMS.']] : [['Are database and DBMS the same thing?', 'No. The database is the data; the DBMS is the software that manages it. Together they are the <b>database system</b>.'], ['Where is the meta-data kept?', 'Inside the system itself, in the catalog. Figure 1.1 has two stores: one for the definition, one for the data.'], ['Why is the DBMS drawn in two parts?', 'One part processes queries and programs; the other accesses the stored data.'], ['Do I talk to the files directly?', 'No. You use a program, and the program talks to the DBMS.']]} />`),

        pg(t('Protection', 'الحماية'),
          h1('Two kinds of protection', 'الحماية نوعين'),
          two(['System protection', 'Against <b>hardware or software malfunction (or crashes)</b>.', 'ضد <b>عطل الـ hardware أو الـ software</b> (الـ crash).'], ['Security protection', 'Against <b>unauthorized or malicious access</b>.', 'ضد <b>دخول حد مش مسموح له</b> أو نيته وحشة.']),
          tb('74px 1fr 1fr', [['', 'System', 'Security'], [['Example', 'مثال'], ['The power fails in the middle of an update', 'النور قطع في نص التعديل'], ['A student tries to change a grade', 'طالب بيحاول يغير درجة']], [['Helped by', 'بيحلها'], ['Backup and recovery subsystem', 'الـ backup and recovery'], ['Security and authorization subsystem: accounts, passwords, privileges', 'الـ security and authorization: حسابات و passwords وصلاحيات']]]),
          grow(), hand('Failures or people? Written question in two midterms (20/21 B, 22/23 CS206 B).', 'عطل ولا ناس؟ وده سؤال مقالي جه في اتنين ميدتيرم.')),

        pg(null,
          mq('q-prot', /Protection includes/),
          h2('And maintaining it', 'وكمان الصيانة'),
          p('<b>Maintaining</b> the database system: allow it to <b>evolve as requirements change over time</b>. A large database can live for many years.', 'الـ <b>maintain</b> معناها إن السيستم <b>يتطور لما المتطلبات تتغير مع الوقت</b>. الـ database الكبيرة بتعيش سنين.'),
          grow()),

        pg(t('The UNIVERSITY example', 'مثال UNIVERSITY'),
          h1('UNIVERSITY: five files', 'مثال UNIVERSITY: خمس ملفات'),
          small('Information about <b>students, courses and grades</b>. Each file stores records of the <b>same type</b>. The first two:', 'معلومات عن <b>الطلبة والمواد والدرجات</b>. وكل ملف فيه records من <b>نفس النوع</b>. أول اتنين:'),
          data('STUDENT', '1fr 1.5fr 1fr 1fr', [['Name', 'Student_number', 'Class', 'Major'], ['Smith', 17, 1, 'CS'], ['Brown', 8, 2, 'CS']]),
          data('COURSE', '1.35fr 1fr 48px 54px', [['Course_name', 'Course_number', 'Hours', 'Dept.'], ['Intro to Computer Science', 'CS1310', 4, 'CS'], ['Data Structures', 'CS3320', 4, 'CS'], ['Discrete Mathematics', 'MATH2410', 3, 'MATH'], ['Database', 'CS3380', 3, 'CS']]),
          small('Full names: Credit_hours and Department. <b>Class codes:</b> 1 freshman, 2 sophomore, 3 junior, 4 senior, 5 graduate student.', 'الأسامي الكاملة: Credit_hours و Department. و<b>أرقام الـ Class</b>: 1 أولى (freshman)، 2 تانية (sophomore)، 3 تالتة (junior)، 4 رابعة (senior)، 5 دراسات عليا.')),

        pg(null,
          h2('Two more files', 'ملفين كمان'),
          data('SECTION', '42px 1fr 58px 36px 78px', [['Id', 'Course_no.', 'Sem.', 'Yr', 'Instructor'], [85, 'MATH2410', 'Fall', '07', 'King'], [92, 'CS1310', 'Fall', '07', 'Anderson'], [102, 'CS3320', 'Spring', '08', 'Knuth'], [112, 'MATH2410', 'Fall', '08', 'Chang'], [119, 'CS1310', 'Fall', '08', 'Anderson'], [135, 'CS3380', 'Fall', '08', 'Stone']]),
          data('GRADE_REPORT', '1fr 1fr 60px', [['Student_no.', 'Section_id', 'Grade'], [17, 112, 'B'], [17, 119, 'C'], [8, 85, 'A'], [8, 92, 'A'], [8, 102, 'B'], [8, 135, 'A']])),

        pg(null,
          h2('The fifth file, and how it is built', 'الملف الخامس، وإزاي بنبنيها'),
          data('PREREQUISITE', '1fr 1fr', [['Course_number', 'Prerequisite_no.'], ['CS3380', 'CS3320'], ['CS3380', 'MATH2410'], ['CS3320', 'CS1310']]),
          ul(['<b>To define</b> it: give a <b>data type for each data element</b> of the records. Name: a string of alphabetic characters. Class: an integer.', '<b>To construct</b> it: store each student, course, section, grade report and prerequisite as a <b>record in the appropriate file</b>.'], ['عشان تعمل <b>define</b>: حدد <b>data type لكل عنصر</b>. الـ Name حروف، والـ Class رقم صحيح.', 'عشان تعمل <b>construct</b>: خزّن كل طالب ومادة وسكشن ودرجة ومتطلب كـ <b>record في الملف بتاعه</b>.']),
          small('The records are <b>related</b>:', 'الـ records <b>مربوطة ببعض</b>:'),
          tb('118px 1fr', [['Smith (17)', ['<b>two</b> GRADE_REPORT records', 'له <b>اتنين</b> records في الـ GRADE_REPORT']], ['Brown (8)', ['<b>four</b> GRADE_REPORT records', 'له <b>أربعة</b> records في الـ GRADE_REPORT']], [['Each PREREQUISITE', 'كل PREREQUISITE'], ['relates <b>two courses</b>: the course, and the one that must be taken before it', 'بيربط <b>مادتين</b>: المادة، واللي لازم تتاخد قبلها']]], { nohead: true }),
          grow(), hand('Count them yourself in GRADE_REPORT.', 'عدّهم بنفسك في الـ GRADE_REPORT.')),

        pg(t('Queries and updates', 'الـ queries والـ updates'),
          h1('Ask it, change it', 'اسألها وغيّر فيها'),
          small('<b>Manipulation</b> involves <b>querying</b> (only reads) and <b>updating</b> (changes the stored data).', 'الـ <b>manipulation</b> نوعين: <b>querying</b> بيقرا بس، و <b>updating</b> بيغير البيانات المتخزنة.'),
          small('<b>Three queries of the lecture:</b>', '<b>التلات queries بتوع المحاضرة:</b>'),
          ol(['Retrieve the <b>transcript</b>: all courses and grades of a student.', 'List the names of students who took the section of the <b>Database</b> course offered in <b>fall 2008</b>, and their grades in it.', 'List the <b>prerequisites</b> of the Database course.'], ['هات الـ <b>transcript</b>: كل مواد الطالب ودرجاته.', 'هات أسامي اللي أخدوا سكشن الـ <b>Database</b> في <b>fall 2008</b> ودرجاتهم فيه.', 'هات <b>متطلبات</b> مادة الـ Database.']),
          small('<b>Three updates:</b>', '<b>وتلات updates:</b>'),
          ol(['Change the class of Smith to <b>sophomore</b> (1 → 2).', 'Create a <b>new section</b> for the Database course for this semester.', 'Enter a grade of <b>A</b> for Smith in the Database section of last semester.'], ['غيّر الـ class بتاع Smith لـ <b>sophomore</b>، يعني من 1 لـ 2.', 'اعمل <b>سكشن جديد</b> لمادة الـ Database الترم ده.', 'سجّل درجة <b>A</b> لـ Smith في سكشن الـ Database بتاع الترم اللي فات.'])),

        pg(null, fig('db-query-trace', 'Follow the numbers from file to file', 'امشي ورا الأرقام من ملف لملف')),

        pg(null,
          pencil(t('Be the DBMS: the transcript of Brown', 'إنت الـ DBMS: طلّع transcript بتاع Brown'), 'Brown is number 8. Match each of his sections with its course and grade. Use the files SECTION and GRADE_REPORT, some pages back.', 'الطالب Brown رقمه 8. وصّل كل سكشن بمادته ودرجته، من ملفين SECTION و GRADE_REPORT اللي فاتوا.'),
          html`<${Match} id="m-brown" left=${['Section 85', 'Section 92', 'Section 102', 'Section 135']} right=${['CS1310, A', 'CS3380, A', 'MATH2410, A', 'CS3320, B']} answer=${[2, 0, 3, 1]} />`,
          grow(),
          watch('These requests are <b>informal</b>. To be processed, they must be written <b>precisely in the query language of the DBMS</b> (SQL, Lectures 5, 6).', 'الطلبات دي <b>كلام عادي</b>. لازم تتكتب <b>بلغة الـ DBMS بالظبط</b> (الـ SQL في محاضرة 5 و 6) عشان تتنفذ.')),

        pg(t('Four design phases', 'مراحل التصميم الأربعة'),
          h1('Four phases, one order', 'أربع مراحل بترتيب واحد'),
          ol(['<b>Requirements specification and analysis:</b> find out what the users need and document it in detail.', '<b>Conceptual design:</b> the conceptual representation: <b>identification of the important entities and relationships (what?)</b>. No storage details. Result: <b>ER diagram</b>.', '<b>Logical design:</b> <b>translate</b> it to the <b>logical structure</b>, which includes <b>designing the relations</b> (tables). Result: <b>schema</b>.', '<b>Physical design:</b> decide <b>how</b> the logical structure is <b>physically implemented on the target DBMS</b>.'],
            ['الـ <b>requirements specification and analysis</b>: نعرف المستخدمين محتاجين إيه ونكتبه بالتفصيل.', 'الـ <b>conceptual design</b>: نحدد <b>الـ entities المهمة والـ relationships</b> (إيه؟)، من غير تفاصيل تخزين. والناتج <b>ER diagram</b>.', 'الـ <b>logical design</b>: <b>نترجم</b> ده لـ <b>logical structure</b>، يعني نصمم الـ <b>relations</b> (الجداول). والناتج <b>schema</b>.', 'الـ <b>physical design</b>: نقرر <b>إزاي</b> هيتنفذ فعليًا <b>على الـ DBMS اللي هنستخدمه</b>.']),
          small('Then the database is implemented, filled with actual data, and maintained to reflect the miniworld.', 'وبعدها الـ database تتنفذ وتتملي بيانات حقيقية وتتحدث عشان تفضل زي الواقع.')),

        pg(null, fig('db-design-phases', 'One small wish, four phases', 'طلب صغير بيعدي على الأربع مراحل')),

        pg(null, pencil(t('Which phase are they in?', 'هم في أنهي مرحلة؟'), 'Four moments from one project (our scenes).', 'أربع لقطات من مشروع واحد (من عندنا).'),
          html`<${Game} id="g-ph" choices=${PH} scenes=${PHS} ask=${['Which phase is this?', 'دي أنهي مرحلة؟']} />`),

        pg(null, watch('Entities and relationships: <b>conceptual</b>. Relations (tables): <b>logical</b>. The words look alike; the phases are not.', 'الـ entities والـ relationships في الـ <b>conceptual</b>، والـ relations يعني الجداول في الـ <b>logical</b>. الكلام شبه بعض بس المراحل مختلفة.'), mq('q-ph', /Phases for designing a database/)),

        pg(null, wq('w-ph', 'Finals 2022/2023 (both terms), midterms 2022/2023 (CS123 B, CS206 A)', 'What are the phases for designing a database? Describe them.', ['<b>Requirements specification and analysis:</b> find out what the users need and document it in detail.', '<b>Conceptual design:</b> identify the important entities and relationships (what?). No details of storage or implementation. Result: ER diagram.', '<b>Logical design:</b> translate it to the logical structure, which includes designing the relations. Result: schema.', '<b>Physical design:</b> decide how the logical structure is physically implemented on the target DBMS.'], 'اكتبهم <b>بالترتيب</b> وقدام كل مرحلة الناتج بتاعها.'),
          hand('Our trick: Real Cats Love Playing. Requirements, Conceptual, Logical, Physical.', 'حيلة من عندنا: احفظ الحروف R ثم C ثم L ثم P.')),

        pg(t('Files or a database?', 'ملفات ولا database؟'),
          h1('Life before the database', 'الحياة قبل الـ database'),
          p('<b>File processing (the older way):</b> each user group defines its own files inside its own programs.', 'طريقة الـ <b>file processing</b> القديمة: كل مجموعة ليها ملفاتها جوه برامجها.'),
          small('<b>Problems of the traditional file environment</b> (a book exercise):', '<b>مشاكل الطريقة دي</b> (سؤال من تمارين الكتاب):'),
          ol(['<b>Redundancy:</b> the same data is stored many times.', '<b>Duplication of effort:</b> one update is entered several times.', '<b>Wasted storage space.</b>', '<b>Inconsistency:</b> an update reaches some files and not others.', '<b>Program-data dependence:</b> changing the file structure may require changing all programs that use it.'],
            ['<b>التكرار</b> (redundancy): نفس البيانات متخزنة كذا مرة.', '<b>مجهود متكرر</b>: التعديل الواحد بيتكتب كذا مرة.', '<b>مساحة ضايعة</b>.', '<b>تناقض</b> (inconsistency): التعديل بيوصل لملف وملف لأ.', '<b>البرامج مربوطة بالبيانات</b>: لو شكل الملف اتغير ممكن كل البرامج تتغير.']),
          small('<b>Database approach:</b> one repository. Data is defined <b>once</b>, then accessed by many users.', 'أما الـ <b>database approach</b> فمكان واحد. البيانات بتتعرّف <b>مرة واحدة</b> والكل بيستخدمها.')),

        pg(null, fig('db-file-chaos', 'What is the class of Smith?', 'الطالب Smith في سنة كام؟')),

        pg(null,
          h2('Four characteristics of the approach', 'أربع خصائص للـ database approach'),
          small('From the course book:', 'من كتاب المادة:'),
          ol(['<b>Self-describing</b> nature of a database system', '<b>Insulation</b> between programs and data, and <b>data abstraction</b>', 'Support of <b>multiple views</b> of the data', '<b>Sharing</b> of data and <b>multiuser transaction processing</b>'], ['السيستم <b>بيوصف نفسه</b> (self-describing).', 'البرامج <b>معزولة</b> عن البيانات، ومعاها الـ <b>data abstraction</b>.', 'بيدعم <b>أكتر من view</b> للبيانات.', '<b>مشاركة</b> البيانات والـ <b>transactions</b> لأكتر من مستخدم.']),
          def('<b>Self-describing:</b> the system contains the database <b>and</b> a complete definition of its structure and constraints (the meta-data in the catalog).', 'معنى <b>self-describing</b>: السيستم فيه الـ database <b>ومعاها</b> وصف كامل لشكلها وقيودها (الـ meta-data في الـ catalog).'),
          grow(), say('disk', 'Ask me what I look like. I carry my own description.', 'اسألني أنا شكلي إيه. أنا شايل وصفي معايا.')),

        pg(t('Data abstraction', 'الـ data abstraction'),
          h1('Change me, not the programs', 'غيّرني أنا وسيب البرامج'),
          small('<b>Data abstraction:</b> the characteristic that allows <b>program-data independence</b> and <b>program-operation independence</b>.', 'الـ <b>data abstraction</b>: الخاصية اللي بتسمح بـ <b>program-data independence</b> و <b>program-operation independence</b>.'),
          def('<b>Program-data independence:</b> the structure of the files is in the <b>catalog</b>, separate from the programs. Add Birth_date to STUDENT: change the description only; <b>no programs are changed</b>.', 'الـ <b>program-data independence</b>: شكل الملفات في الـ <b>catalog</b> بعيد عن البرامج. عايز تضيف Birth_date للطالب؟ غيّر الوصف بس، و<b>البرامج زي ما هي</b>.'),
          def('<b>Program-operation independence:</b> programs call an operation by its name and arguments (its <b>interface</b>), regardless of how it is <b>implemented</b>. Example: CALCULATE_GPA.', 'الـ <b>program-operation independence</b>: البرنامج بينادي العملية باسمها والـ arguments (الـ <b>interface</b>)، ومش فارق معاه متنفذة إزاي. مثال: CALCULATE_GPA.'),
          grow(), hand('Data: the structure is hidden. Operation: the code is hidden.', 'الأولى بتخبي شكل البيانات، والتانية بتخبي كود العملية.')),

        pg(null,
          h2('Hiding the details', 'نخبي التفاصيل'),
          def('<b>Conceptual representation</b> of data: does <b>not</b> include details of how data is stored or how operations are implemented.', 'الـ <b>conceptual representation</b>: <b>مفيهاش</b> تفاصيل التخزين ولا تنفيذ العمليات.'),
          def('<b>Data model:</b> a type of data abstraction used to provide this conceptual representation.', 'الـ <b>data model</b>: نوع من الـ data abstraction بنستخدمه عشان نوصل للتمثيل ده.'),
          small('<b>Three levels of abstraction</b> (study guide). Lecture 2 gives them other names:', '<b>تلات مستويات</b> (من المذكرة). ومحاضرة 2 بتسميهم أسامي تانية:'),
          tb('76px 1fr 88px', [[['Level', 'المستوى'], ['Tells', 'بيقول إيه'], ['Lecture 2', 'محاضرة 2']], ['Physical', ['<b>How</b> data is stored', 'متخزنة <b>إزاي</b>'], 'internal'], ['Logical', ['<b>What</b> data is stored, and its relationships', 'متخزن <b>إيه</b> والعلاقات'], 'conceptual'], ['View', ['The <b>tailored subset</b> a user sees', '<b>الجزء</b> اللي المستخدم بيشوفه'], 'external']])),

        pg(t('Multiple views', 'أكتر من view'),
          h1('Same data, different eyes', 'نفس البيانات بعيون مختلفة'),
          def('<b>View:</b> a <b>subset of the database</b>; or it contains <b>virtual data</b> that is <b>derived from the database files but is not explicitly stored</b>.', 'الـ <b>view</b>: <b>جزء من الـ database</b>، أو <b>virtual data</b> يعني بيانات <b>طالعة من الملفات بس مش متخزنة بنفسها</b>.'),
          small('<b>Multiuser DBMS:</b> its users have a <b>variety of distinct applications</b>, so it <b>must provide facilities for defining multiple views</b>.', 'الـ <b>multiuser DBMS</b>: مستخدمينه عندهم <b>تطبيقات مختلفة</b>، فـ<b>لازم يوفر طريقة لتعريف أكتر من view</b>.'),
          tb('1fr 1fr', [['TRANSCRIPT', 'COURSE_ PREREQUISITES'], [['For who prints transcripts', 'للي بيطبع الـ transcripts'], ['For who checks registrations', 'للي بيراجع التسجيل']], [['Student_name, Course_number, Grade, Semester, Year, Section_id'], ['Database: CS3320, MATH2410. Data Structures: CS1310']]].map((r, i) => i === 2 ? [D(r[0][0]), D(r[1][0])] : r)),
          grow(), hand('TRANSCRIPT is derived from STUDENT, GRADE_REPORT and SECTION.', 'الـ TRANSCRIPT طالعة من تلات ملفات: الطلبة والدرجات والسكاشن.')),

        pg(null, fig('db-views', 'Change the stored grade, watch the view', 'غيّر الدرجة المتخزنة وبص على الـ view')),
        pg(null, say('table', 'I look like a table. But try to find my rows on the disk!', 'أنا شكلي جدول. بس دوّر على الصفوف بتاعتي على الـ disk لو تقدر!'), mq('q-view', /A view in a database is/)),

        pg(t('Sharing and transactions', 'المشاركة والـ transactions'),
          h1('Everybody at the same time', 'كله في نفس الوقت'),
          p('A multiuser DBMS must <b>allow multiple users to access the database at the same time</b>.', 'الـ multiuser DBMS لازم <b>يسمح لأكتر من مستخدم يدخلوا في نفس الوقت</b>.'),
          def('<b>Concurrency control software:</b> ensures that several users trying to update the same data do so in a <b>controlled manner</b>, so that the <b>result of the updates is correct</b>.', 'الـ <b>concurrency control</b>: بيضمن إن لو كذا واحد بيعدلوا نفس البيانات يحصل ده <b>بشكل منظم</b>، و<b>النتيجة تطلع صح</b>.'),
          small('Example: each airline seat can be accessed by <b>only one agent at a time</b>.', 'مثال: كرسي الطيارة <b>موظف واحد بس</b> يمسكه في اللحظة.'),
          two(['OLTP', 'Online <b>transaction</b> processing: many daily transactions (reservations, banking).', 'شغل يومي كتير: حجز وبنوك. الحرف T يعني <b>transaction</b>.'], ['OLAP', 'Online <b>analytical</b> processing: analysis for decisions.', 'تحليل عشان القرارات. الحرف A يعني <b>analytical</b>.']),
          grow(), hand('One letter apart. Do not mix them.', 'الفرق حرف واحد. ماتلخبطش.', true)),

        pg(null, fig('db-seat-race', 'Seat 14A, two agents', 'الكرسي 14A وموظفين اتنين')),

        pg(null,
          h1('Transaction, isolation, atomicity', 'الـ transaction وخواصها'),
          def('<b>Transaction:</b> an <b>executing program or process that includes one or more database accesses</b>, such as reading or updating database records.', 'الـ <b>transaction</b>: <b>برنامج شغال فيه عملية وصول أو أكتر للـ database</b>، زي قراية أو تعديل records.'),
          def('<b>Isolation property:</b> each transaction <b>appears to execute in isolation from other transactions</b>, even when hundreds run at the same time.', 'الـ <b>isolation</b>: كل transaction <b>تبان كأنها شغالة لوحدها</b>، حتى لو مئات شغالين في نفس الوقت.'),
          def('<b>Atomicity property:</b> either <b>all</b> the database operations in a transaction are executed <b>or none</b> are.', 'الـ <b>atomicity</b>: يا <b>كل</b> العمليات اللي في الـ transaction تتنفذ يا <b>ولا واحدة</b>.'),
          grow(), small('‡ The slide loses the last word and writes "one or more database". The course book has the full sentence: "accesses".', '‡ السلايد وقعت منه آخر كلمة في تعريف الـ transaction. الجملة كاملة في كتاب المادة وآخرها كلمة accesses.')),

        pg(null, fig('db-atomic', 'Transfer 100, with a crash in the middle', 'تحويل 100 والسيستم بيقع في النص')),

        pg(null,
          h2('ACID (study guide, not on the slides)', 'الـ ACID (من المذكرة مش السلايدز)'),
          tb('104px 1fr', [['Atomicity', ['all or none', 'الكل أو ولا حاجة']], ['Consistency', ['the rules are followed', 'القواعد ماشية']], ['Isolation', ['no interference', 'محدش بيأثر على حد']], ['Durability', ['once done, it stays done', 'اللي خلص بيفضل']]], { nohead: true }),
          mq('q-acid', /NOT a property of a transaction/)),

        pg(null, wq('w-iso', 'Final 2023/2024', 'Transaction Isolation &amp; Atomicity Properties', ['<b>Transaction:</b> an executing program or process that includes one or more database accesses.', '<b>Isolation:</b> each transaction appears to execute in isolation from other transactions. Example: two agents cannot both sell the last seat.', '<b>Atomicity:</b> either all the database operations in a transaction are executed or none are. Example: 100 from A (500) to B (200); after a crash in the middle we are back to 500 and 200.'], 'عرّف الـ transaction الأول، وبعدها كل خاصية بجملتها ومثال. مثال الكرسي ومثال التحويل.'),
          hand('The exam asked these two only, not all of ACID.', 'الامتحان سأل عن الاتنين دول بس، مش الـ ACID كله.')),

        pg(t('Actors on the scene', 'الـ actors on the scene'),
          h1('Actors on the scene', 'اللي قدام الكاميرا'),
          small('The people whose jobs involve the <b>day-to-day use</b> of a large database. There are <b>five</b>:', 'الناس اللي <b>شغلهم اليومي</b> على الـ database، وهم <b>خمسة</b>:'),
          tb('116px 1fr', [['DBA (database administrator)', ['(1) <b>authorizing access</b><br>(2) <b>coordinating and monitoring</b> its use<br>(3) <b>acquiring software and hardware</b> resources', 'أول حاجة <b>إعطاء صلاحيات</b> الدخول، وبعدها <b>تنسيق ومراقبة</b> الاستخدام، وبعدها <b>توفير</b> الـ software والـ hardware']], ['Database designers', ['(1) <b>identifying the data</b> to be stored<br>(2) <b>choosing appropriate structures</b> to represent and store it', '<b>تحديد البيانات</b> اللي هتتخزن، و<b>اختيار الشكل المناسب</b> لتمثيلها وتخزينها']], ['End users', ['access the database: query, update, generate reports (next page)', 'بيسألوا ويعدلوا ويطلعوا تقارير (الصفحة الجاية)']], ['System analysts', ['<b>determine the requirements</b> of end users', '<b>بيحددوا متطلبات</b> المستخدمين']], ['Application programmers', ['<b>implement these specifications as programs</b>, test and maintain them', '<b>بيحولوا المواصفات لبرامج</b> ويختبروها ويصينوها']]], { nohead: true }),
          grow(), hand('"What are the actors on the scene?" is on the revision sheet.', 'السؤال ده موجود في شيت المراجعة: مين الـ actors؟')),

        pg(null,
          h2('Four kinds of end users', 'أربع أنواع من الـ end users'),
          tb('112px 1fr', [['Casual', ['Occasionally access; may need <b>different information each time</b>. A manager.', 'بيدخل كل فين وفين و<b>كل مرة عايز حاجة مختلفة</b>، زي المدير.']], ['Naive or parametric', ['A <b>sizable portion</b>; repeat standard queries and updates (<b>canned transactions</b>). Bank tellers, airline reservation agents.', '<b>نسبة كبيرة</b> من المستخدمين، بيكرروا نفس العمليات (<b>canned transactions</b>)، زي موظف البنك وموظف الحجز.']], ['Sophisticated', ['Know the facilities of the DBMS thoroughly; <b>implement their own applications</b> for complex requirements. Engineers, scientists, business analysts.', 'فاهمين الـ DBMS كويس و<b>بيعملوا تطبيقاتهم بنفسهم</b>، زي المهندسين والعلماء ومحللين الأعمال.']], ['Standalone', ['Ready-made packages for a <b>personal database</b>. User of a tax package.', 'برنامج جاهز لـ<b>database شخصية</b>، زي برنامج الضرايب.']]], { nohead: true }),
          grow(), hand('Analyst = what is needed. Programmer = the code.', 'الـ analyst بيقول محتاجين إيه، والـ programmer بيكتب الكود.')),

        pg(null, h2('Who am I? Name the job', 'أنا مين؟ قول الشغلانة'),
          html`<${Game} id="g-who" choices=${WHOS} scenes=${WHO} ask=${['Who is talking?', 'مين اللي بيتكلم؟']} />`),

        pg(null, mq('q-str', /Who defines DB structure/), hand('Choosing the structures is the designer\'s line in the list.', 'اختيار الشكل ده السطر بتاع الـ designer.')),

        pg(t('Workers behind the scene', 'الـ workers behind the scene'),
          h1('Workers behind the scene', 'اللي ورا الكواليس'),
          small('They design, develop and operate the DBMS software and its environment, but are typically <b>not interested in the database contents</b>.', 'بيعملوا برنامج الـ DBMS وبيئته وبيشغلوه، بس غالبًا <b>مش مهتمين بالبيانات اللي جوه</b>.'),
          ol(['<b>DBMS system designers and implementers:</b> design and implement the DBMS modules and interfaces as a <b>software package</b>.', '<b>Tool developers:</b> design and implement <b>tools</b>: optional packages for database design, performance monitoring, interfaces.', '<b>Operators and maintenance personnel:</b> <b>running and maintenance of the hardware and software environment</b>.'], ['الـ <b>DBMS system designers and implementers</b>: بيصمموا وينفذوا أجزاء الـ DBMS كـ <b>software package</b>.', 'الـ <b>tool developers</b>: بيعملوا <b>أدوات</b> إضافية للتصميم ومراقبة الأداء والـ interfaces.', 'الـ <b>operators and maintenance personnel</b>: <b>تشغيل وصيانة الـ hardware والـ software</b>.']),
          watch('The <b>database</b> designer (actor) designs one database. The <b>DBMS</b> designer (worker) builds the DBMS software itself.', 'الـ <b>database</b> designer (actor) بيصمم database معينة. أما الـ <b>DBMS</b> designer (worker) فبيعمل برنامج الـ DBMS نفسه.')),

        pg(t('Advantages', 'المميزات'),
          h1('Seven advantages', 'سبع مميزات'),
          tb('1.4fr 1fr', [[['Advantage (slides)', 'الميزة (بالإنجليزي للامتحان)'], ['Add', 'اكتب معاها']], ['1. Controlling redundancy', ['normalization, denormalization', 'الـ normalization والـ denormalization']], ['2. Restricting unauthorized access', ['security and authorization subsystem; privileged software', 'الـ security subsystem والـ privileged software']], ['3. Storage structures and search techniques for efficient query processing', ['indexes; buffering and caching; query processing and optimization', 'الـ indexes والـ buffering والـ query optimization']], ['4. Backup and recovery', ['a subsystem of the DBMS is responsible', 'جزء في الـ DBMS مسؤول عنها']], ['5. Multiple user interfaces', ['GUIs', 'زي الـ GUI']], ['6. Complex relationships among data', ['many varieties of data, interrelated in many ways', 'بيانات كتير مربوطة ببعض بطرق كتير']], ['7. Enforcing integrity constraints', ['referential, key, business rules, inherent rules', 'الـ referential والـ key والـ business والـ inherent']]].map((r, i) => i ? [D(r[0]), r[1]] : r))),

        pg(null,
          h2('Redundancy, the first enemy', 'التكرار أول عدو'),
          small('<b>Redundancy:</b> storing the same data more than once. It causes duplicated effort, wasted storage and <b>inconsistent</b> data.', 'الـ <b>redundancy</b>: نفس المعلومة متخزنة أكتر من مرة. بتضيّع مجهود ومساحة وممكن تخلي البيانات <b>متناقضة</b>.'),
          two(['Normalization', 'Each logical data item is stored in <b>only one place</b>.', 'كل معلومة في <b>مكان واحد بس</b>.'], ['Denormalization', '<b>Controlled redundancy</b>, sometimes necessary to <b>improve the performance of queries</b>.', '<b>تكرار متحكَّم فيه</b>، أحيانًا بنحتاجه عشان الـ queries تبقى أسرع.']),
          small('<b>Figure 1.6:</b> suppose Student_name is also kept in GRADE_REPORT.', '<b>رسمة 1.6</b>: لو خزّنّا اسم الطالب كمان في الـ GRADE_REPORT.'),
          data(null, '34px 1fr 40px 1fr 30px', [['No.', 'Name', 'Sec.', 'Course', 'Gr.'], [17, 'Brown', 112, 'MATH2410', 'B']], (r, j) => j < 2),
          brain('Something is wrong in this record. What?', 'فيه حاجة غلط في الـ record ده. إيه هي؟'),
          html`<${K.Reveal} id="r-16">${small('In STUDENT, number 17 is <b>Smith</b>. The record is <b>inconsistent</b>. The DBMS can prevent it by checking number and name against STUDENT.', 'في ملف STUDENT رقم 17 هو <b>Smith</b>، يبقى الـ record <b>متناقض</b>. والـ DBMS يقدر يمنع ده لو راجع الرقم والاسم مع STUDENT.')}</${K.Reveal}>`),

        pg(null,
          h2('Rules the DBMS enforces', 'قواعد الـ DBMS بيفرضها'),
          tb('104px 1fr', [['Referential integrity', ['every section record must be <b>related to a course record</b>', 'كل سكشن لازم يكون <b>تابع لمادة موجودة</b>']], ['Key or uniqueness', ['every course record must have a <b>unique value</b> for Course_number', 'كل مادة ليها Course_number <b>مش متكرر</b>']], ['Business rules', ['other rules of the application', 'قواعد الشغل نفسه']], ['Inherent rules', ['rules of the <b>data model</b>, assumed automatically: a relationship must involve at least two entities', 'قواعد <b>الموديل نفسه</b> وماشية لوحدها: أي relationship فيها على الأقل اتنين entities']]], { nohead: true }),
          h2('Four more implications', 'أربع فوايد كمان'),
          ol(['Reduced application <b>development time</b>', '<b>Flexibility</b> (the structure can change)', 'Availability of <b>up-to-date information</b>', '<b>Economies of scale</b>'], ['<b>وقت تطوير</b> أقل للبرامج', '<b>مرونة</b>: الشكل ينفع يتغير', '<b>معلومات محدثة</b> دايمًا', '<b>تكلفة أقل</b> لما الكل يستخدم سيستم واحد (economies of scale)'])),

        pg(null,
          relax('Three extras are in the course book only: the potential for <b>enforcing standards</b>, <b>persistent storage for program objects</b>, and <b>rules</b> such as a <b>trigger</b> (a rule activated by updates to a table).', 'تلات حاجات زيادة في الكتاب بس: توحيد الـ <b>standards</b>، و<b>تخزين دايم</b> لـ objects البرامج، والـ <b>rules</b> زي الـ <b>trigger</b> اللي بيشتغل لوحده لما الجدول يتعدل.'),
          mq('q-adv', /Advantages of Using the DBMS/)),

        pg(t('Disadvantages, and when not', 'العيوب وإمتى لأ'),
          h1('Now the bad news', 'دلوقتي الأخبار الوحشة'),
          small('<b>Disadvantages</b>, from the doctors\' model answer (Midterm 2022/2023 CS123 A). Not on the slides:', '<b>العيوب</b> من إجابة الدكاترة النموذجية (<bdi dir="ltr">Midterm 2022/2023 CS123 A</bdi>)، ومش في السلايدز:'),
          ol(['We must <b>invest a good amount</b> in hardware, software, installation facilities and <b>training</b>.', 'We have to keep <b>regular backups</b>: a failure can occur at any time.', 'If someone can <b>bypass the security system</b>, the database becomes open to any kind of mishandling.'], ['لازم <b>ندفع مبلغ كبير</b> في أجهزة وبرامج وتجهيزات و<b>تدريب</b>.', 'لازم <b>backup بانتظام</b>، لأن العطل ممكن ييجي في أي وقت.', 'لو حد <b>عدّى نظام الحماية</b>، الـ database كلها تبقى مكشوفة.']),
          small('Other lists agree. <b>Study guide:</b> complexity, cost, performance overhead. <b>Student summary:</b> high cost of creating, high cost of maintenance, complex to use without training.', 'قوايم تانية بتقول نفس المعنى. <b>المذكرة</b>: تعقيد وتكلفة وبطء (overhead). و<b>ملخص الطلبة</b>: تكلفة إنشاء عالية، وتكلفة صيانة عالية، وصعب من غير تدريب.')),

        pg(null, wq('w-adv', 'Midterms 2020/2021 A, 2021/2022 A, 2022/2023 CS123 A', 'The advantages and disadvantages of a Database Management System', ['<b>Advantages, the doctors\' four:</b> reduction of redundancies, sharing of data, data integrity, data security.', '<b>Add from the slides:</b> backup and recovery, efficient query processing (indexes), multiple user interfaces, complex relationships among data.', '<b>Disadvantages:</b> investment in hardware, software, installation and training; regular backups are needed; if the security system is bypassed, the database is open to mishandling.'], 'ابدأ بالأربعة بتوع الدكاترة وكمّل من السلايدز. والعيوب اكتبها لو السؤال طالبها.')),

        pg(null,
          h1('When NOT to use a DBMS', 'إمتى منستخدمش DBMS'),
          small('It is more desirable to use <b>regular files</b> for (Midterm 2021/2022 B):', 'الـ <b>ملفات العادية</b> أحسن في الحالات دي (<bdi dir="ltr">Midterm 2021/2022 B</bdi>):'),
          ol(['<b>Simple, well-defined</b> database applications <b>not expected to change at all</b>', '<b>Real-time requirements</b> that may not be met because of <b>DBMS overhead</b>', '<b>Embedded systems</b> with <b>limited storage capacity</b>', '<b>No multiple-user access</b> to data'], ['تطبيق <b>بسيط ومحدد</b> و<b>مش متوقع يتغير خالص</b>', 'متطلبات <b>real-time</b> ممكن ماتتحققش بسبب <b>الـ overhead بتاع الـ DBMS</b>', 'الـ <b>embedded systems</b> اللي <b>مساحتها محدودة</b>', '<b>مفيش أكتر من مستخدم</b> على البيانات']),
          watch('"Disadvantages" asks what is <b>bad about a DBMS</b>. "When not to use" asks for the <b>four cases</b> where files are better. Two questions, two answers.', 'سؤال الـ <b>disadvantages</b> عايز <b>عيوب الـ DBMS</b>. وسؤال <bdi dir="ltr">"when not to use"</bdi> عايز <b>الأربع حالات</b> اللي الملفات فيها أحسن. سؤالين وإجابتين.')),

        pg(null, pencil(t('Files or DBMS?', 'ملفات ولا DBMS؟'), 'F = regular files are enough, D = use a DBMS (our cases).', 'اختار F لو الملفات كفاية، و D لو محتاجين DBMS (الحالات من عندنا).'),
          html`<${Sort} id="s-fd" bins=${[['F', t('Files', 'ملفات')], ['D', 'DBMS']]} items=${[[t('A washing machine chip with very little storage', 'شريحة غسالة مساحتها صغيرة جدًا'), 0], [t('Hundreds of agents booking seats together', 'مئات الموظفين بيحجزوا كراسي مع بعض'), 1], [t('A fixed list for one user that will never change', 'قايمة ثابتة لمستخدم واحد وعمرها ما هتتغير'), 0], [t('A bank with rules on who sees each account', 'بنك فيه قواعد مين يشوف أنهي حساب'), 1], [t('A machine that must answer in real time, with no room for overhead', 'جهاز لازم يرد real-time ومفيش وقت للـ overhead'), 0], [t('Student data with many relationships', 'بيانات طلبة بينها علاقات كتير'), 1]]} />`),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: a File System and a DBMS', 'الليلة: الـ File System والـ DBMS')} />`,
          html`<${Chat} names=${['File System', 'DBMS']} lines=${A ? [[0, 'أنا بسيط ورخيص، ومحدش محتاج يتدرب عليا.'], [1, 'والـ redundancy عندك عالية. عندي أنا <b>متحكَّم فيها</b>.'], [0, 'القواعد؟ كل برنامج يراجع بنفسه.'], [1, 'يعني <b>يدوي</b>. عندي الـ integrity <b>أوتوماتيك</b>.'], [0, 'والحماية؟ على الـ OS.'], [1, 'وعندي على حسب <b>دور كل واحد</b>. بس في الغسالة إنت أحسن مني.']] : [[0, 'I am simple and cheap. Nobody needs training for me.'], [1, 'And your redundancy is high. Mine is <b>controlled</b>.'], [0, 'Rules? Each program checks them itself.'], [1, 'So: <b>manual</b>. My integrity is <b>automatic</b>.'], [0, 'Security? I leave it to the OS.'], [1, 'Mine is <b>role-based</b>. But in a washing machine, you win.']]} />`,
          tb('1fr 1fr 1fr', [['Feature', 'File system', 'DBMS'], ['Redundancy', 'High', 'Controlled'], ['Integrity', 'Manual', 'Automatic'], ['Concurrency', 'Difficult', 'Built-in'], ['Recovery', 'Manual', 'Built-in'], ['Security', 'OS-based', 'Role-based']], { ltr: true })),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Four more book exercises', 'أربع تمارين كمان من الكتاب'),
          K.html`${[['x0', 'How do key fields and indexes help a program reach one record?', 'A <b>key field</b> has a unique value for every record. An <b>index</b> is an auxiliary file, usually a tree or hash structure, that speeds up the disk search. The program gives the key, the index tells where the record is ‡, and only that record is read, not the whole file.', 'الـ <b>key field</b> قيمته مش بتتكرر. والـ <b>index</b> ملف مساعد، غالبًا tree أو hash، بيسرّع البحث. البرنامج بيدي الـ key، والـ index بيقول الـ record فين ‡، فنقراه هو بس من غير ما نقرا الملف كله.'], ['x1', 'What is a Management System?', 'Here it is the <b>DBMS</b>: a collection of programs that enables users to create and maintain a database. It helps in defining, constructing, manipulating and sharing databases.', 'المقصود هنا الـ <b>DBMS</b>: مجموعة برامج بتخلينا نعمل database ونحافظ عليها، وبتساعد في الأربع أفعال: define و construct و manipulate و share.'], ['x2', 'State the three views of data.', '<b>External:</b> the part one group is interested in. <b>Conceptual:</b> the structure of the whole database. <b>Internal:</b> how the data is physically stored.', 'الـ <b>external</b>: الجزء اللي يهم مجموعة معينة. والـ <b>conceptual</b>: شكل الـ database كلها. والـ <b>internal</b>: التخزين الفعلي.'], ['x3', 'Three components of a DBMS?', '<b>DDL</b> defines the structure. <b>DML</b> retrieves, inserts, deletes, modifies. <b>Data dictionary</b> (catalog) stores the definitions. ‡ The book gives no list; this is the usual one.', 'الـ <b>DDL</b> بتعرّف الشكل، والـ <b>DML</b> بتشتغل على البيانات، والـ <b>data dictionary</b> (الـ catalog) بيحفظ التعريفات. ‡ الكتاب مكتبش القايمة، ودي القايمة المعروفة.']].map(([id, q, e, a]) => html`<div key=${id}>${tools(K, kit, 1).check(id, q, e, a)}</div>`)}`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ database بيانات <b>مرتبطة</b>، والـ DBMS <b>مجموعة برامج</b>، والاتنين سوا database system.', 'الـ <b>meta-data</b> هي تعريف الـ database، ومكانها الـ catalog.', 'الحماية نوعين: <b>system</b> ضد الأعطال، و <b>security</b> ضد الدخول غير المصرح.', 'المراحل: requirements ثم conceptual ثم logical ثم physical.', 'الـ <b>view</b> جزء من الـ database أو virtual data مش متخزنة.', 'الـ <b>isolation</b> كأنها لوحدها، والـ <b>atomicity</b> الكل أو ولا حاجة.', 'الـ actors خمسة، والـ end users أربعة، والـ workers تلاتة.', 'المميزات <b>سبعة</b>، والحالات اللي مانستخدمش فيها DBMS <b>أربعة</b>.'] : ['A database is <b>related data</b>; a DBMS is a <b>collection of programs</b>; together: a database system.', '<b>Meta-data</b> is the definition of the database. It lives in the catalog.', '<b>System</b> protection: crashes. <b>Security</b> protection: unauthorized access.', 'Phases: requirements, conceptual, logical, physical.', 'A <b>view</b> is a subset, or virtual data that is derived and not stored.', '<b>Isolation:</b> as if alone. <b>Atomicity:</b> all or none.', 'Five actors, four kinds of end users, three kinds of workers.', '<b>Seven</b> advantages; <b>four</b> cases for not using a DBMS.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('One fact, one place. Done.', 'معلومة واحدة ومكان واحد. خلصنا.')}</${H1}>
            <${P}>${t('Now send some queries to your own memory.', 'دلوقتي ابعت شوية queries لدماغك إنت.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
