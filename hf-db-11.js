// Head First chapter for Introduction to Database Lecture 11 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Parallel and distributed databases: definitions, what is not a DDBMS, architecture, transparency, the parallel architectures, speed-up and scale-up, advantages and disadvantages, types of DDBMS,
// fragmentation, replication, the COMPANY allocation, concurrency and recovery problems, two-phase commit, lock management. Facts come from the lecture's notes (‡ = not on the slides); "ours" = our own.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-db11')) {
    const s = document.createElement('style'); s.id = 'hf-css-db11';
    s.textContent = `
.hfb .hf-db11-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db11-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-db11-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-db11-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-db11-tb > span.hi{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; }
.hfb .hf-db11-tb > span.no{ background:color-mix(in srgb, var(--hf-red) 16%, var(--paper)); color:var(--hf-red); font-weight:700; }
.hf-ar .hf-db11-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db11-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db11-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-db11-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-db11-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-db11-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db11-two p, .hf-ar .hf-db11-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db11-ol{ list-style:none; margin:0; padding:0; display:grid; gap:5px; counter-reset:d; }
.hfb .hf-db11-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:d; }
.hfb .hf-db11-ol li::before{ content:counter(d); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-db11-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-db11-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-db11-svg{ display:block; width:100%; max-width:300px; height:auto; margin:0 auto; } .hfb .hf-db11-svg text{ fill:var(--ink); font:700 14px var(--body); }
.hfb .hf-db11-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-db11-btns{ display:flex; gap:5px; align-items:center; } .hfb .hf-db11-btns b{ width:34px; font:800 14px/1 var(--mono); color:var(--hf-k); }
.hfb .hf-db11-btns button{ flex:1 1 0; min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-db11-btns button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-db11-fb{ margin:0; font-size:13.5px; line-height:1.4; min-height:58px; padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); color:var(--ink); }
.hf-ar .hf-db11-fb{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-db11-f{ display:block; direction:ltr; unicode-bidi:isolate; text-align:left; font:600 13px/1.5 var(--mono); background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:5px 8px; color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  H.chapters.db[11] = {
    title: 'Parallel and Distributed Databases', kicker: 'Chapter 11', run: 'distributed databases',
    ar: { title: 'الـ Parallel والـ Distributed Databases', kicker: 'الفصل 11', run: 'الـ distributed databases' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 11), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[11]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const OL = ({ items, ltr }) => html`<ol className="hf-db11-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // a table; look(r, c) may give 'hi' or 'no'. Data tables use ltr; keyed = first column coloured
      const TB = ({ cols, rows, head, ltr, keyed, look = () => '' }) => html`<div className="hf-db11-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : look(i, j) || (keyed && j === 0 ? 'k' : '')}>${T(String(c))}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-db11-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const F = (...l) => html`<div className="hf-db11-f hf-in">${l.map((s, i) => html`<div key=${i}>${s}</div>`)}</div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const examP = (id, re, sec) => page(html`<${Box} kind="exam">${mq(id, re)}</${Box}>`, sec);
      const pracP = (id, re, sec) => page(html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq(id, re)}</${Box}>`, sec);
      const { Code } = K, GN = [[7, 1, 1], [0, 5, 1], [0, 0, 1]], sumG = l => l.reduce((a, g) => a + GN.flat()[g - 1], 0);   // WORKS_ON tuples in G1 ... G9
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You opened your bank account in Tanta. Today you withdraw money in Aswan, and it takes three seconds. Where is your account stored? And what if the line to Tanta is cut?', 'فتحت حسابك في البنك في طنطا. والنهارده سحبت فلوس من أسوان في تلات ثواني. حسابك متخزن فين؟ ولو الخط مع طنطا اتقطع؟')}</${Box}>
          ${S('Until now our database lived on <b>one computer</b>. In this chapter it lives in <b>many places</b> and still pretends to be one.', 'لحد دلوقتي الـ database كانت على <b>كمبيوتر واحد</b>. في الفصل ده هتبقى في <b>كذا مكان</b> ولسه عاملة نفسها واحدة.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not on the slides.', 'العلامة دي معناها: معلومة صح، بس مش في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">11</span><span className="t">${A ? html`الفصل الحداشر<br/>Distributed DB` : html`Chapter eleven<br/>Distributed DB`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Database, Many Homes', 'داتابيز واحدة وبيوت كتير')}</${H1}></div>
          <${Talk} who="disk">${X('I am in Cairo. I have half of the customers.', 'أنا في القاهرة، ومعايا نص العملاء.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('I am in Aswan with the other half. But do not tell the user.', 'وأنا في أسوان ومعايا النص التاني. بس ما تقولش للمستخدم.')}</${Talk}>
          <${P}>${X('In this chapter: the <b>definitions</b>, <b>parallel</b> DBMSs, the types of <b>DDBMS</b>, <b>fragmentation</b>, <b>replication</b>, and what goes wrong when sites fail.', 'في الفصل ده: <b>التعريفات</b>، والـ <b>parallel</b> DBMS، وأنواع الـ <b>DDBMS</b>، والـ <b>fragmentation</b>، والـ <b>replication</b>، وإيه اللي بيحصل لما موقع يقع.')}</${P}>`, t('Distributed databases', 'الـ distributed databases')),

        page(html`
          <${H1}>${t('Three definitions to learn', 'تلات تعريفات للحفظ')}</${H1}>
          <${Def}>${X('<b>Centralized database:</b> resides on a <b>single hardware computer</b>, with its secondary storage devices such as disks.', 'الـ <b>centralized database</b>: موجودة على <b>كمبيوتر واحد</b> بالـ disks بتاعته.')}</${Def}>
          <${Def}>${X('<b>Distributed database:</b> a <b>logically interrelated collection of shared data</b> (and a description of this data), <b>physically distributed over a computer network</b>.', 'الـ <b>distributed database</b>: داتا مشتركة <b>مترابطة منطقيًا</b> (ومعاها وصفها)، بس <b>متوزعة فعليًا على شبكة</b>.')}</${Def}>
          <${Def}>${X('<b>Distributed DBMS (DDBMS):</b> the <b>software system</b> that permits the management of the distributed database and makes the <b>distribution transparent</b> to users.', 'الـ <b>DDBMS</b>: الـ <b>software</b> اللي بيدير الـ distributed database وبيخلي التوزيع <b>شفاف</b> للمستخدم.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Two words carry the marks: LOGICALLY one, PHYSICALLY spread.', 'كلمتين عليهم الدرجة: منطقيًا واحدة، وفعليًا متوزعة.')}</${Hand}>`),

        page(html`
          <${H2}>${t('What we get and what we pay', 'بنكسب إيه وبندفع إيه')}</${H2}>
          ${S('Data is stored in several <b>sites (nodes)</b>, geographically or administratively, across multiple systems, and <b>each site is running an independent DBMS</b>.', 'الداتا متخزنة في كذا <b>site</b> (أو node)، والتوزيع جغرافي أو إداري، و<b>كل موقع عليه DBMS مستقل</b>.')}
          <${Two} a=${[t('We get', 'بنكسب'), t('Increased <b>availability and reliability</b>.<br>Increased <b>parallelism</b>.', 'الـ <b>availability والـ reliability</b> بيزيدوا.<br>والـ <b>parallelism</b> بيزيد.')]} b=${[t('We pay', 'بندفع'), t('<b>Query processing and optimization</b> with replication and fragmentation.<br>Higher <b>update costs</b> and <b>concurrency control</b>: locking, deadlock, commit protocol, recovery.', 'الـ <b>query processing</b> أصعب.<br>والـ <b>updates</b> أغلى، والـ <b>concurrency control</b> أصعب: locking و deadlock و commit protocol و recovery.')]} />
          <${H3}>${t('Reliable or available? (book)', 'الـ reliability ولا الـ availability؟ (كتاب)')}</${H3}>
          <${TB} cols="88px 1fr" keyed=${true} rows=${[[L('Reliability'), t('the probability that the system is <b>up at a particular moment</b>', 'احتمال إن السيستم شغال في <b>لحظة معينة</b>')], [L('Availability'), t('the system is <b>continuously available during a time interval</b>', 'السيستم متاح باستمرار <b>خلال فترة</b>')]]} />
          <${Grow} />
          <${Hand}>${t('Other books define these two the other way round ‡. Use this book\'s words.', 'فيه كتب بتعرّفهم بالعكس ‡. امشي على كلام كتابنا.')}</${Hand}>`),

        page(html`
          <${H1}>${t('What is NOT a DDBMS', 'إيه اللي مش DDBMS')}</${H1}>
          <${OL} items=${A ? ['مجرد <b>ملفات</b> ممكن تتخزن على كل node في الشبكة.', 'الـ <b>multiprocessor</b> DBMS، يعني الـ <b>parallel database system</b>.', 'سيستم الداتا بتاعته كلها على <b>node واحدة بس</b>.'] : ['A <b>"collection of files"</b> that can be stored at each node of a computer network.', 'A <b>multiprocessor</b> system based DBMS (<b>parallel database system</b>).', 'A system wherein <b>data resides only at one node</b>.']} />
          <${Grow} />
          <${Talk} who="disk">${X('I have a folder of Excel files on every PC in the lab. Am I distributed?', 'عندي فولدر ملفات Excel على كل جهاز في المعمل. كده أنا distributed؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('No. Files are not <b>logically related data under a DBMS</b>. (Example: ours.)', 'لأ. الملفات مش <b>داتا مترابطة تحت سيطرة DBMS</b>. (المثال من عندنا)')}</${Talk}>`, t('What is not a DDBMS', 'إيه اللي مش DDBMS')),

        page(html`
          <${H2}>${t('The eight concepts', 'المفاهيم التمانية')}</${H2}>
          ${S('First four: the <b>data</b>. Last four: the <b>system</b>.', 'أول أربعة عن <b>الداتا</b>، وآخر أربعة عن <b>السيستم</b>.')}
          <${OL} items=${A ? ['داتا مشتركة <b>مترابطة منطقيًا</b>.', 'الداتا متقسمة لـ <b>fragments</b>.', 'الـ fragments ممكن <b>تتنسخ</b> (replicated).', 'الأجزاء والنسخ <b>بتتوزع على المواقع</b> (allocated).', 'المواقع مربوطة <b>بشبكة</b>.', 'داتا كل موقع تحت سيطرة <b>DBMS</b>.', 'كل DBMS بيخدم <b>التطبيقات المحلية لوحده</b>.', 'كل DBMS مشارك في <b>global application واحد على الأقل</b>.'] : ['Collection of <b>logically-related shared data</b>.', 'Data split into <b>fragments</b>.', 'Fragments may be <b>replicated</b>.', 'Fragments/replicas <b>allocated to sites</b>.', 'Sites linked by a <b>communications network</b>.', 'Data at each site is <b>under control of a DBMS</b>.', 'DBMSs handle <b>local applications autonomously</b>.', 'Each DBMS participates in <b>at least one global application</b>.']} />
          <${Two} a=${[t('Local ‡', 'تطبيق local ‡'), t('Uses only the data of <b>its own site</b>: a branch shows its own accounts.', 'بيستخدم داتا <b>موقعه بس</b>: فرع بيعرض حساباته.')]} b=${[t('Global ‡', 'تطبيق global ‡'), t('Needs <b>more than one site</b>: a transfer between two branches.', 'محتاج <b>أكتر من موقع</b>: تحويل بين فرعين.')]} />`),

        page(html`
          <${H1}>${t('Inside a DDBMS', 'جوه الـ DDBMS')}</${H1}>
          <svg className="hf-db11-svg hf-in" viewBox="0 0 300 150" role="img" aria-label="Site 1 has DDBMS, DC, LDBMS with a DB, and GDD. Site 2 has DDBMS, DC and GDD. A computer network joins them.">
            ${[[4, 'Site 1', ['DDBMS + DC', 'LDBMS + DB', 'GDD']], [176, 'Site 2', ['DDBMS + DC', 'no local DB', 'GDD']]].map(([x, n, r]) => html`<g key=${n}><rect x=${x} y="4" width="120" height="112" rx="9" style=${{ fill: 'color-mix(in srgb, var(--hf-k) 10%, var(--paper))', stroke: 'var(--hf-k)', strokeWidth: 1.6 }} /><text x=${x + 60} y="22" textAnchor="middle">${n}</text>${r.map((s, i) => html`<g key=${i}><rect x=${x + 8} y=${30 + i * 28} width="104" height="24" rx="5" style=${{ fill: 'var(--paper)', stroke: 'var(--hf-line)', strokeWidth: 1.2, strokeDasharray: s[0] === 'n' ? '4 4' : 'none' }} /><text x=${x + 60} y=${47 + i * 28} textAnchor="middle">${s}</text></g>`)}</g>`)}
            <path d="M64 116V132H236V116" style=${{ fill: 'none', stroke: 'var(--hf-line)', strokeWidth: 2.4 }} /><text x="150" y="147" textAnchor="middle">computer network</text></svg>
          <${TB} cols="68px 1fr" keyed=${true} rows=${[[L('LDBMS'), t('Local DBMS component', 'الـ DBMS المحلي')], [L('DC'), t('Data communication component', 'جزء الاتصال بالشبكة')], [L('GDD'), t('Global Data Dictionary: describes the data of the <b>whole</b> distributed database ‡', 'القاموس العام: بيوصف داتا <b>السيستم كله</b> ‡')]]} />
          <${Grow} />
          <${Box} kind="watch">${S('Site 2 has <b>no local DB</b>. A site may have no data of its own and still be part of the system.', 'الموقع التاني <b>من غير DB محلية</b>. ممكن موقع ما يكونش عليه داتا وبرضه جزء من السيستم.')}</${Box}>`, t('Architecture', 'المعمارية')),

        page(html`
          <${H2}>${t('Hardware and software (book)', 'الـ hardware والـ software (كتاب)')}</${H2}>
          ${S('<b>Hardware:</b> two things distinguish it from a centralized system: (1) <b>multiple computers</b>, called sites or nodes; (2) a <b>communication network</b> between them. In one building (local area network) or far apart (long-haul network).', '<b>من ناحية الـ hardware</b> فيه فرقين عن المركزي: <b>كذا كمبيوتر</b> (sites أو nodes)، و<b>شبكة</b> بينهم. ممكن في نفس المبنى (LAN) أو بعيد عن بعض (long-haul).')}
          <${H3}>${t('Three software modules', 'تلات أجزاء software')}</${H3}>
          <${TB} cols="112px 1fr" keyed=${true} rows=${[[L('Data processor (DP)'), t('<b>local data management</b> at a site, much like a centralized DBMS', 'بيدير <b>الداتا المحلية</b> في الموقع، زي DBMS مركزي')], [L('Application processor (AP)'), t('most of the <b>distribution functions</b>: reads the DDBMS catalog, processes requests that access more than one site', 'معظم <b>وظايف التوزيع</b>: بيقرا الـ catalog وبينفذ الطلبات اللي على أكتر من موقع')], [L('Communication software'), t('transmits <b>commands and data</b> among the sites', 'بينقل <b>الأوامر والداتا</b> بين المواقع')]]} />
          ${S('Some sites have both AP and DP. Mainly the <b>DB function</b> = <b>back-end machine</b>. Primarily the <b>AP function</b> = <b>front-end machine</b>.', 'فيه مواقع عليها الاتنين. اللي شغله الأساسي <b>الـ DB</b> اسمه <b>back-end machine</b>، واللي شغله <b>الـ AP</b> اسمه <b>front-end machine</b>.')}`),

        page(html`
          <${H1}>${t('The dream: transparency', 'الحلم: الشفافية')}</${H1}>
          ${S('<b>Ideal situation:</b> a <b>single application</b> operates <b>transparently</b> on data that is:', '<b>الوضع المثالي:</b> <b>تطبيق واحد</b> يشتغل بشكل <b>شفاف</b> على داتا:')}
          <${OL} items=${A ? ['موزعة على <b>DBMSs</b> مختلفة', 'شغالة على <b>أجهزة</b> مختلفة', 'عليها <b>operating systems</b> مختلفة', 'مربوطة <b>بشبكات</b> مختلفة'] : ['spread across a variety of different <b>DBMSs</b>', 'running on a variety of different <b>machines</b>', 'supported by a variety of different <b>operating systems</b>', 'connected by a variety of different <b>communication networks</b>']} />
          ${S('The distribution can be <b>geographical or local</b>.', 'والتوزيع ممكن يبقى <b>جغرافي أو في نفس المكان</b>.')}
          <${Def}>${X('<b>Distribution transparency (book):</b> the user writes global queries as though the database were <b>centralized</b>, <b>without specifying the sites</b> where the data resides. The AP hides the details.', 'الـ <b>distribution transparency</b> (كتاب): المستخدم يكتب الـ query كأن الـ database <b>مركزية</b>، <b>من غير ما يحدد المواقع</b>، والـ AP بيخبي التفاصيل.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Our analogy: you order a book online. You do not ask which store it comes from.', 'تشبيه من عندنا: بتطلب كتاب أونلاين، ومش بتسأل جاي من أنهي مخزن.')}</${Hand}>`, t('Transparency', 'الشفافية')),

        page(html`
          <${H2}>${t('The workable definition', 'التعريف العملي')}</${H2}>
          <${Def}>${X('A <b>collection of sites connected together via some kind of communications network</b>, in which:', '<b>مجموعة مواقع مربوطة ببعض بشبكة</b>، وفيها:')}</${Def}>
          <${OL} items=${A ? ['كل موقع هو <b>database system كامل لوحده</b>.', 'المواقع متفقة <b>تشتغل مع بعض</b>، فالمستخدم في أي موقع يوصل لأي داتا <b>كأنها كلها متخزنة عنده</b>.'] : ['each site is a <b>database system site in its own right</b>;', 'the sites agree to <b>work together</b>, so a user at any site can access data anywhere <b>exactly as if the data were all stored at the user\'s own site</b>.']} />
          ${S('So it is a <b>logical union of real databases</b>, a kind of <b>partnership among individual local DBMSs</b>. It is different from remote access or distributed processing. The slides assume <b>strict homogeneity</b> for a start.', 'يعني هي <b>اتحاد منطقي بين databases حقيقية</b>، زي <b>شراكة بين الـ DBMSs المحلية</b>. وده غير الـ remote access والـ distributed processing. والسلايدات بتفترض في الأول إن المواقع <b>متجانسة</b>.')}
          <${Grow} />
          <${Box} kind="watch">${S('<b>Distributed processing</b> = a <b>centralized</b> database that can be accessed over a network. Only the <b>access</b> is distributed, not the data.', 'الـ <b>distributed processing</b>: database <b>مركزية</b> بندخل عليها من الشبكة. <b>الدخول</b> هو اللي متوزع، مش الداتا.')}</${Box}>`),

        page(html`<${Fig} name="db-where-data" head=${t('Where is the data?', 'الداتا فين؟')} />`),

        pracP('p-tanta', /server in Cairo/),
        page(html`
          <${H1}>${t('Parallel DBMS: many hands', 'الـ parallel DBMS: إيدين كتير')}</${H1}>
          <${Def}>${X('<b>Parallel DBMS:</b> a DBMS running across <b>multiple processors and disks</b>, designed to execute operations <b>in parallel</b>, whenever possible, to <b>improve performance</b>.', 'الـ <b>parallel DBMS</b>: هو DBMS شغال على <b>كذا processor وكذا disk</b>، وبينفذ العمليات <b>على التوازي</b> كل ما يقدر عشان <b>الأداء يتحسن</b>.')}</${Def}>
          ${S('<b>Why?</b> Single processor systems can no longer meet the requirements for cost-effective <b>scalability, reliability and performance</b>. So link multiple <b>smaller machines</b> to get the <b>same throughput as a single larger machine</b>, with greater scalability and reliability.', '<b>ليه؟</b> الـ processor الواحد ما بقاش كفاية للـ <b>scalability والـ reliability والـ performance</b> بتكلفة معقولة. فنربط <b>أجهزة أصغر</b> ناخد منها <b>نفس شغل جهاز كبير</b>.')}
          <${TB} ltr=${true} head=${true} keyed=${true} cols="120px 1fr 1fr" rows=${[['Architecture', 'Memory', 'Disks'], ['Shared memory', 'Shared', 'Shared'], ['Shared disk', 'Private', 'Shared'], ['Shared nothing', 'Private', 'Private']]} look=${(r, c) => r > 0 && c > 0 && (c === 1 ? r === 1 : r < 3) ? 'hi' : ''} />
          <${Grow} />
          <${Hand}>${t('The name tells you what is shared. Nothing more to memorize.', 'الاسم بيقولك إيه اللي مشترك. مش محتاج تحفظ حاجة تانية.')}</${Hand}>`, t('Parallel DBMS', 'الـ parallel DBMS')),

        page(html`<${Fig} name="db-parallel-arch" head=${t('CPU 1 wants something on disk 3', 'الـ CPU الأول عايز حاجة من الـ disk التالت')} />`),

        page(html`
          <${H2}>${t('Good and bad of each one', 'ميزة وعيب كل واحدة')}</${H2}>
          <${TB} cols="80px 1fr" keyed=${true} rows=${[[L('Shared memory'), t('CPUs share a <b>common main memory</b>. Low communication overhead, close to a normal machine. Suits only a few tens of CPUs: <b>memory contention</b> is the bottleneck.', 'كلهم على <b>memory واحدة</b>. اتصال رخيص وقريب من الجهاز العادي. بس يناسب عشرات قليلة من الـ CPUs، بعدها <b>زحمة على الـ memory</b>.')], [L('Shared disk'), t('<b>Private memory</b>, <b>direct access to all disks</b>. Large amounts of data are shipped through the network.', '<b>memory خاصة</b> لكل CPU و<b>وصول لكل الـ disks</b>. بس داتا كتير بتعدي على الشبكة.')], [L('Shared nothing'), t('Own memory and disk; no two CPUs access the same storage area; all communication through the network. <b>Best for large parallel systems</b> (book), but the DBMS code needs more reorganization.', 'كل CPU له memory و disk لوحده، والكلام عن طريق الشبكة بس. <b>الأحسن للأنظمة الكبيرة</b> (كتاب)، بس كود الـ DBMS محتاج تعديل أكتر.')]]} />
          <${Grow} />
          <${Talk} who="cpu">${X('Our analogy: one kitchen for ten cooks, or ten small kitchens and a phone?', 'تشبيه من عندنا: مطبخ واحد لعشر طباخين، ولا عشر مطابخ صغيرة وتليفون؟')}</${Talk}>`),
        pracP('p-sn', /its own memory and its own disk/),

        page(html`
          <${H1}>${t('Speed-up and scale-up (book)', 'الـ speed-up والـ scale-up (كتاب)')}</${H1}>
          <${Def}>${X('<b>Speed-up:</b> for a <b>fixed database size</b>, more transactions per second by adding CPUs. <b>Linear:</b> the time decreases in proportion to the increase in CPUs and disks.', 'الـ <b>speed-up</b>: <b>حجم الداتا ثابت</b> وبنزود CPUs فبنعمل transactions أكتر في الثانية. الـ <b>linear</b>: الوقت بيقل بنفس نسبة الزيادة.')}</${Def}>
          <${Def}>${X('<b>Scale-up:</b> CPUs and disks are increased <b>in proportion to the amount of data</b> (or of transactions). <b>Linear:</b> the performance is <b>sustained</b>.', 'الـ <b>scale-up</b>: بنزود الـ CPUs <b>مع الداتا بنفس النسبة</b>. الـ <b>linear</b>: الأداء <b>يفضل ثابت</b>.')}</${Def}>
          <${Def}>${X('<b>Interference:</b> when more CPUs are added, the existing ones are <b>slowed down</b> by contention for memory and network bandwidth. The basic problem of <b>shared memory and shared disk</b>.', 'الـ <b>interference</b>: لما نزود CPUs القديمة <b>بتبطأ</b> من الزحمة على الـ memory والشبكة. دي مشكلة الـ <b>shared memory والـ shared disk</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Shared nothing gives linear speed-up AND linear scale-up.', 'الـ shared nothing بيدي الاتنين linear.')}</${Hand}>`, t('Speed-up, scale-up', 'الـ speed-up والـ scale-up')),

        page(html`<${Fig} name="db-speedup" head=${t('Only 1% slower for each new CPU', 'بطء 1 في المية بس مع كل CPU')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Two sums', 'مسألتين')}>${S('<b>1.</b> 2 CPUs do 100 transactions per second. With linear speed-up, how many do 8 CPUs do?', '<b>الأولى:</b> معالجين بيعملوا 100 transaction في الثانية. مع linear speed-up، يبقى 8 معالجات يعملوا كام؟')}
            <${Reveal} id="r-su"><p className="hf-hand"><bdi dir="ltr">8 / 2 = 4,  4 × 100 = ${8 / 2 * 100}</bdi></p></${Reveal}>
            ${S('<b>2.</b> 10 GB on 2 CPUs takes 30 seconds. With linear scale-up, how long does 40 GB on 8 CPUs take?', '<b>التانية:</b> 10 جيجا على معالجين في 30 ثانية. مع linear scale-up، يبقى 40 جيجا على 8 معالجات في كام؟')}
            <${Reveal} id="r-sc"><p className="hf-hand"><bdi dir="ltr">data × 4, CPUs × 4: still 30 s</bdi></p></${Reveal}></${Box}>
          <${Box} kind="watch">${S('The book\'s numbers: with an average slowdown of only 1 percent per additional CPU, the <b>maximum speed-up is 37</b>, and <b>1000 CPUs are only 4 percent as effective as a single CPU</b>.', 'أرقام الكتاب: مع بطء 1 في المية بس لكل CPU زيادة، <b>أقصى speed-up هو 37</b>، و<b>1000 معالج بكفاءة 4 في المية من معالج واحد</b>.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('In Figure 9.3 the ideal is a straight line. Real systems below it are "sublinear".', 'في رسمة 9.3 المثالي خط مستقيم، واللي أداؤه أقل اسمه sublinear.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Parallel inside one query', 'التوازي جوه الـ query الواحدة')}</${H2}>
          <${Two} a=${[L('Pipelining'), t('The result of one operator <b>flows into the next</b>: a left-deep plan of joins.', 'ناتج عملية <b>يدخل على اللي بعدها</b> أول بأول (left-deep plan).')]} b=${[L('Independent operations'), t('They run <b>concurrently</b>: a <b>bushy</b> plan. Join A with B and C with D at the same time, then join the results.', 'عمليات شغالة <b>في نفس الوقت</b> (<b>bushy</b> plan): A مع B، وفي نفس اللحظة C مع D، وبعدين نجمعهم.')]} />
          <svg className="hf-db11-svg hf-in" viewBox="0 0 300 118" role="img" aria-label="Bushy plan: 6 seconds and 4 seconds in parallel, then 3 seconds">
            ${[[20, 78, 'A ⋈ B: 6 s', 110], [170, 78, 'C ⋈ D: 4 s', 110], [85, 8, 'final join: 3 s', 130]].map(([x, y, s, w]) => html`<g key=${s}><rect x=${x} y=${y} width=${w} height="30" rx="7" style=${{ fill: 'color-mix(in srgb, var(--hf-k) 16%, var(--paper))', stroke: 'var(--hf-k)', strokeWidth: 1.6 }} /><text x=${x + w / 2} y=${y + 20} textAnchor="middle">${s}</text></g>`)}
            <path d="M75 78L130 40M225 78L170 40" style=${{ fill: 'none', stroke: 'var(--hf-line)', strokeWidth: 2.2 }} /></svg>
          <${TB} cols="1fr 150px" rows=${[[t('<b>Time</b> = longer + final', '<b>الوقت</b> = الأطول + الأخير'), L(`6 + 3 = ${Math.max(6, 4) + 3} s`)], [t('<b>Total work</b> = the sum', '<b>الشغل الكلي</b> = المجموع'), L(`6 + 4 + 3 = ${6 + 4 + 3} s`)]]} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Quickest is not always cheapest.</b> Some parameters, such as free processors and buffer space, are known only at <b>run-time</b>.', '<b>الأسرع مش دايمًا الأرخص.</b> الـ processors الفاضية ومساحة الـ buffer بتتعرف وقت <b>التشغيل</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Seven advantages', 'سبع مميزات')}</${H1}>
          ${S('The slides give only the names. The explanations help you write.', 'السلايد كاتبة الأسامي بس. الشرح عشان تعرف تكتب.')}
          <${TB} cols="112px 1fr" keyed=${true} rows=${[['Organizational Structure', 'applications are naturally distributed, such as bank branches', 'المؤسسة أصلًا موزعة، زي فروع البنك'], ['Shareability and Local Autonomy', 'each site controls its data, and certain data can be accessed by others', 'كل موقع متحكم في داتاه، وبيشارك جزء منها'], ['Improved Availability', 'one site may fail while the others continue', 'موقع يقع والباقي يكمل'], ['Improved Reliability', 'only the failed site\'s data is lost to us, and a replica can replace it', 'داتا الموقع الواقع بس مش متاحة، والنسخة تسد مكانها'], ['Improved Performance', 'each site: smaller database, fewer transactions', 'كل موقع عليه داتا و transactions أقل'], ['Economics', 'several small computers can cost less than one large one ‡', 'كذا جهاز صغير ممكن أرخص من واحد كبير ‡'], ['Modular Growth', 'add a new site without disturbing the others ‡', 'تزود موقع من غير ما تعطل الباقي ‡']].map(([a, b, c], i) => [L((i + 1) + '. ' + a), t(b, c)])} />`, t('Advantages, disadvantages', 'المميزات والعيوب')),

        page(html`
          <${H1}>${t('Seven disadvantages', 'سبع عيوب')}</${H1}>
          <${TB} cols="122px 1fr" keyed=${true} rows=${[['Complexity', 'the software must hide distribution and keep the copies consistent', 'الـ software لازم يخبي التوزيع ويحافظ على تطابق النسخ'], ['Cost', 'hardware, network and staff cost more ‡', 'أجهزة وشبكة وموظفين بفلوس أكتر ‡'], ['Security', 'every site and the network must be secured ‡', 'كل موقع والشبكة محتاجين حماية ‡'], ['Integrity Control More Difficult', 'rules must be checked across sites ‡', 'القواعد بتتراجع على كذا موقع ‡'], ['Lack of Standards', '', ''], ['Lack of Experience', '', ''], ['Database Design More Complex', 'also decide fragmentation, replication and allocation', 'لازم نقرر كمان التقسيم والنسخ والتوزيع']].map(([a, b, c], i) => [L((i + 1) + '. ' + a), t(b || 'the name says it', c || 'الاسم بيشرح نفسه')])} />
          <${Grow} />
          <${Hand}>${t('Our trick for the names: two C, two S-I, two Lacks, one Design.', 'حيلة من عندنا: تعقيد وتكلفة، حماية وقواعد، نقصين، وتصميم.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Advantage or disadvantage?', 'ميزة ولا عيب؟')}></${Box}>
          <${Sort} id="s1" bins=${[['+', t('Advantage', 'ميزة')], ['−', t('Disadvantage', 'عيب')]]} items=${[[L('Modular growth'), 0], [L('Lack of standards'), 1], [L('Economics'), 0], [L('Cost'), 1], [L('Local autonomy'), 0], [L('Security'), 1], [L('Organizational structure'), 0], [L('Complexity'), 1]]} />
          <${Grow} />
          <${Hand}>${t('Economics (+) and Cost (−) are both on the lists. Learn which is where.', 'الـ Economics ميزة والـ Cost عيب. الاتنين موجودين، فخلّي بالك.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Extra jobs of the DDBMS (book)', 'شغل زيادة على الـ DDBMS (كتاب)')}</${H2}>
          <${OL} items=${A ? ['يوصل <b>للمواقع البعيدة</b> وينقل الـ queries والداتا.', 'يسجل <b>التوزيع والنسخ</b> في الـ catalog.', 'يحط <b>خطة</b> للـ query اللي على كذا موقع.', 'يقرر يقرا من <b>أنهي نسخة</b>.', 'يحافظ على <b>تطابق النسخ</b>.', 'يعمل <b>recovery</b> لو موقع وقع أو خط اتقطع.'] : ['Access <b>remote sites</b> and transmit queries and data.', 'Keep track of the <b>distribution and replication</b> in the catalog.', 'Devise <b>execution strategies</b> for queries over several sites.', 'Decide <b>which copy</b> of a replicated item to access.', 'Maintain the <b>consistency of the copies</b>.', '<b>Recover</b> from site crashes and communication link failures.']} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-mod', /opens a branch and simply adds/)}</${Box}>`),

        page(html`
          <${H1}>${t('Same or different?', 'زي بعض ولا مختلفين؟')}</${H1}>
          <${Def}>${X('<b>Homogeneous DDBMS:</b> all sites use the <b>same DBMS product</b>. <b>Much easier to design and manage</b>. Provides <b>incremental growth</b> and allows <b>increased performance</b>.', 'الـ <b>homogeneous</b>: كل المواقع عليها <b>نفس الـ DBMS</b>. <b>أسهل بكتير في التصميم والإدارة</b>، وبيسمح <b>بالنمو خطوة خطوة</b> و<b>أداء أعلى</b>.')}</${Def}>
          <${Def}>${X('<b>Heterogeneous DDBMS:</b> sites may run <b>different DBMS products</b>. Occurs when sites have <b>implemented their own databases</b> and <b>integration is considered later</b>.', 'الـ <b>heterogeneous</b>: المواقع ممكن عليها <b>DBMS مختلف</b>. بيحصل لما كل موقع يبقى <b>عامل الـ database بتاعته</b> و<b>يفكروا في الدمج بعدين</b>.')}</${Def}>
          ${S('<b>Translations are required</b> to allow for: different hardware; different DBMS products; different hardware <b>and</b> different DBMS products. Typical solution: <b>gateways</b>. A gateway converts the language and data model of one DBMS into those of the other ‡.', '<b>محتاجين ترجمة</b> عشان: hardware مختلف، أو DBMS مختلف، أو <b>الاتنين</b>. والحل المعتاد: <b>gateways</b>. الـ gateway بيحوّل لغة DBMS للغة التاني ‡.')}
          <${Grow} />
          <${Hand}>${t('Homo = same. Hetero = different.', 'كلمة homo يعني زي بعض، و hetero يعني مختلف.')}</${Hand}>`, t('Types of DDBMS', 'أنواع الـ DDBMS')),

        page(html`
          <${H2}>${t('Tonight in the studio', 'ضيوفنا الليلة')}</${H2}>
          <${Chat} names=${['Homogeneous', 'Hetero']} lines=${A ? [[0, 'اتصممنا مع بعض من أول يوم. نفس المنتج في كل موقع.'], [1, 'وأنا جيت لما شركتين اتجوزوا. واحدة Oracle والتانية SQL Server.'], [0, 'الـ query عندي بتدخل على <b>global schema</b>، وتحته <b>local schema</b> لكل موقع.'], [1, 'وأنا محتاج <b>gateway</b> يترجم في النص.'], [0, 'أنا أسهل في الإدارة.'], [1, 'وأنا الواقع لما كل واحد يكون بنى بيته قبل ما يعرف التاني.']] : [[0, 'We were designed together. The same product at every site.'], [1, 'I was born when two companies married. One had Oracle, the other SQL Server.'], [0, 'A query enters my <b>global schema</b>. Below it each site has its <b>local schema</b>, DBMS and DB. One answer comes back.'], [1, 'I need a <b>gateway</b> to translate in the middle.'], [0, 'I am much easier to manage.'], [1, 'And I am what happens when everybody builds a house before meeting the neighbours.']]} />`),

        page(html`
          <${H2}>${t('Three factors (book)', 'تلات عوامل (كتاب)')}</${H2}>
          ${S('What differentiates one distributed system from another?', 'إيه اللي بيفرق distributed system عن التاني؟')}
          <${TB} cols="104px 1fr" keyed=${true} rows=${[[L('Homogeneity'), t('All DPs use identical software and all APs use the same software: <b>homogeneous</b>. Otherwise heterogeneous.', 'كل الـ DPs بنفس الـ software وكل الـ APs بنفس الـ software: <b>homogeneous</b>. غير كده heterogeneous.')], [L('Local autonomy'), t('All access must go through an AP: <b>none</b>. Local transactions may access a DP directly: <b>some</b>.', 'لو كله لازم يعدي على AP: <b>مفيش استقلال</b>. لو الـ transaction المحلية توصل للـ DP على طول: <b>فيه</b>.')], [L('Distribution transparency'), t('User sees <b>one integrated schema</b>, nothing about fragmentation, replication or distribution: <b>high</b>. He sees them all: <b>none</b>.', 'المستخدم شايف <b>schema واحدة</b> ومش شايف التقسيم والنسخ والتوزيع: <b>عالية</b>. شايفهم كلهم: <b>مفيش</b>.')]]} />
          <${Grow} />
          <${Talk} who="cust">${X('I see one schema and I know nothing about sites.', 'أنا شايف schema واحدة ومش عارف حاجة عن المواقع.')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Perfect. That is <b>high transparency</b>.', 'ممتاز. دي <b>شفافية عالية</b>.')}</${Talk}>`),
        pracP('p-uni', /Two universities/),
        page(html`
          <${H1}>${t('Cut it, copy it', 'قسّمها وانسخها')}</${H1}>
          <${Def}>${X('<b>Fragmentation:</b> a relation may be <b>divided into a number of sub-relations</b>, which are then distributed.', 'الـ <b>fragmentation</b>: الـ relation <b>تتقسم لأجزاء</b> وبعدين تتوزع.')}</${Def}>
          <${Def}>${X('<b>Replication:</b> a <b>copy of a fragment</b> may be maintained at <b>several sites</b>.', 'الـ <b>replication</b>: <b>نسخة من الجزء</b> تتحفظ في <b>كذا موقع</b>.')}</${Def}>
          <${Box} kind="exam">${mq('q-frag', /Fragmentation is the relation/)}</${Box}>`, t('Fragmentation', 'الـ fragmentation')),
        page(html`
          <${Box} kind="exam">${mq('q-rep', /Replication is the copy/)}</${Box}>
          <${Hand}>${t('Both came in 2024/25. The trap would be to swap the two names.', 'الاتنين جم في 2024/25. الفخ هيبقى لو بدّل الاسمين.')}</${Hand}>`),

        page(html`
          <${H1}>${t('Three ways to cut', 'تلات طرق للتقسيم')}</${H1}>
          <${TB} cols="78px 1fr" keyed=${true} rows=${[[L('Vertical'), t('A <b>projection</b>: a subset of the <b>attributes</b>. Reconstruct by <b>join</b>. Updates require <b>no tuple migration</b>.', 'هو <b>projection</b>: <b>أعمدة</b> معينة. نرجّع بالـ <b>join</b>. والـ update <b>مش بينقل صفوف</b>.')], [L('Horizontal'), t('A <b>selection</b>: a subset of the <b>tuples</b>, specified by a <b>condition</b> on one or more attributes. Reconstruct by <b>union</b>. Updates <b>may require tuple migration</b>.', 'هو <b>selection</b>: <b>صفوف</b> معينة <b>بشرط</b> على عمود أو أكتر. نرجّع بالـ <b>union</b>. والـ update <b>ممكن ينقل صف</b>.')], [L('Mixed'), t('A <b>Select-Project query</b>: both together. Reconstruct by <b>union and outer join</b>. Tuple migration may be required ‡.', 'هو <b>Select-Project query</b>: الاتنين مع بعض. نرجّع بالـ <b>union والـ outer join</b>. وممكن صف يتنقل ‡.')]]} />
          <${Box} kind="watch">${S('Every <b>vertical</b> fragment must keep the <b>primary key</b>. Otherwise the join is not lossless (Lecture 10).', 'كل جزء <b>vertical</b> لازم يفضل فيه الـ <b>primary key</b>. من غيره الـ join مش هيبقى lossless (المحاضرة 10).')}</${Box}>
          <${Grow} />
          <${Hand}>${t('Vertical knife: columns. Horizontal knife: rows.', 'السكينة بالطول: أعمدة. وبالعرض: صفوف.')}</${Hand}>`),

        page(html`
          <${H2}>${t('In SQL', 'بالـ SQL')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="1fr 1fr 1fr" rows=${[['eid', 'name', 'city'], ['001', 'joe', 'NYC'], ['002', 'mary', 'NYC'], ['003', 'grace', 'EDI']]} />
          ${S('Person ‡ (the slide\'s relation has no name). Horizontal by city, "local ownership":', 'الجدول سميناه Person ‡. أفقي بالمدينة (local):')}
          <${Code} lines=${["SELECT * FROM Person", "WHERE city = 'NYC';", "SELECT * FROM Person", "WHERE city = 'EDI';"]} />
          ${S('Vertical, 3 rows each, and the way back:', 'الرأسي، 3 صفوف في كل جزء، وطريق الرجوع:')}
          <${Code} lines=${['SELECT eid, name FROM Person;  -- V1', 'SELECT eid, city FROM Person;  -- V2', 'V1 JOIN V2 ON V1.eid = V2.eid']} />
          ${S('Mixed, M1 = eid and name of the NYC rows:', 'المختلط، M1 فيه eid و name لصفوف NYC:')}
          <${Code} lines=${['SELECT eid, name FROM Person', "WHERE city = 'NYC';"]} />`),

        page(html`<${Fig} name="db-fragments" head=${t('Cut, rebuild, and move joe', 'قسّم ورجّع وانقل joe')} />`),

        pracP('p-mig', /NYC rows at site A/),

        page(html`
          <${H1}>${t('Why fragment?', 'بنقسم ليه؟')}</${H1}>
          <${OL} items=${A ? ['الـ <b>usage</b>: التطبيقات بتشتغل على <b>views مش على الجدول كله</b>.', 'الـ <b>efficiency</b>: الداتا <b>قريبة من مكان استخدامها</b>، واللي مش محتاجينه محليًا مش متخزن.', 'الـ <b>parallelism</b>: الـ transaction تتقسم لـ <b>subqueries</b> بتشتغل على الأجزاء.', 'الـ <b>security</b>: اللي مش محتاجينه محليًا مش موجود، فمش <b>متاح لحد غير مصرح له</b>.'] : ['<b>Usage:</b> applications work with <b>views rather than entire relations</b>.', '<b>Efficiency:</b> data is stored <b>close to where it is most frequently used</b>; data not needed by local applications is not stored.', '<b>Parallelism:</b> a transaction can be divided into several <b>subqueries that operate on fragments</b>.', '<b>Security:</b> data not required by local applications is not stored, and so <b>not available to unauthorized users</b>.']} />
          <${Grow} />
          <${Hand}>${t('Four words: usage, efficiency, parallelism, security.', 'أربع كلمات: الاستخدام، والكفاءة، والتوازي، والأمان.')}</${Hand}>`, t('Why fragment', 'بنقسم ليه')),

        page(html`
          <${H2}>${t('Two disadvantages', 'عيبين')}</${H2}>
          <${TB} cols="104px 1fr" keyed=${true} rows=${[[L('Performance'), t('a global application that needs several fragments at different sites is slower ‡', 'التطبيق اللي محتاج أجزاء من كذا موقع أبطأ ‡')], [L('Integrity'), t('control is harder when the data of a rule is at different sites ‡', 'صعب تراجع القاعدة والداتا بتاعتها متفرقة ‡')]]} />
          <${Grow} />
          <${Box} kind="watch">${S('Performance is a <b>disadvantage of fragmentation</b>, but "improved performance" is an <b>advantage of DDBMSs</b>. Local queries get faster; queries that collect many fragments get slower.', 'الـ performance <b>عيب للـ fragmentation</b>، و improved performance <b>ميزة للـ DDBMS</b>. المحلي أسرع، واللي بيلم أجزاء كتير أبطأ.')}</${Box}>
          <${Grow} />
          <${Talk} who="proc">${X('One query, five sites, five answers to collect. I was faster when it was all here.', 'الـ query واحدة وخمس مواقع وخمس ردود ألمّهم. كنت أسرع لما كله كان هنا.')}</${Talk}>
          <${Talk} who="cust" flip=${true}>${X('But my own branch opens in a blink now.', 'بس داتا الفرع بتاعي بقت تفتح في لحظة.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Why replicate?', 'بننسخ ليه؟')}</${H1}>
          <${OL} items=${A ? ['نزود الـ <b>availability والـ reliability</b>: موقع يقع، فيه نسخة تانية.', 'نزود الـ <b>parallelism</b>: الـ query أسرع.'] : ['Increase <b>availability/reliability</b>: one site fails, another copy is there.', 'Increase <b>parallelism</b>: faster query evaluation.']} />
          <${Box} kind="watch">${S('The slide has a third line: <b>increased overhead on updates</b> (consistency). That is the <b>price</b>, not a benefit.', 'السلايد فيها سطر تالت: <b>increased overhead on updates</b>. ده <b>التمن</b> مش ميزة.')}</${Box}>
          ${S('<b>Slide figure:</b> Site 1 holds <b>R1 and R2</b>, Site 2 holds <b>R3 and R2</b>. If Site 1 fails, R2 and R3 are still available at Site 2, but <b>R1 is not</b>.', '<b>رسمة السلايد:</b> الموقع الأول عليه <b>R1 و R2</b>، والتاني عليه <b>R3 و R2</b>. لو الأول وقع، لسه معانا R2 و R3، بس <b>R1 مش متاح</b>.')}
          <${Def}>${X('<b>Primary copy:</b> one copy is chosen as the main one. A <b>bank</b> account: the site where it was <b>opened</b>. An <b>airline</b> flight: the site from which it <b>originates</b>.', 'الـ <b>primary copy</b>: نسخة واحدة هي الأساسية. حساب <b>البنك</b>: الموقع اللي <b>اتفتح</b> فيه. رحلة <b>الطيران</b>: الموقع اللي <b>بتطلع</b> منه.')}</${Def}>`, t('Replication', 'الـ replication')),

        page(html`
          <${H1}>${t('Now or later?', 'دلوقتي ولا بعدين؟')}</${H1}>
          <${Def}>${X('<b>Synchronous replication:</b> <b>all copies must be updated before the transaction commits</b>. Distribution is transparent, copies are consistent, but it is <b>expensive</b>.', 'الـ <b>synchronous</b>: <b>كل النسخ لازم تتحدث قبل الـ commit</b>. التوزيع شفاف والنسخ متطابقة، بس <b>غالي</b>.')}</${Def}>
          <${Def}>${X('<b>Asynchronous replication:</b> copies are <b>periodically updated</b>. The transaction may <b>commit before all copies have been changed</b>. Users are <b>aware</b> of distribution and consistency issues. <b>Cheaper</b>: current products follow this approach.', 'الـ <b>asynchronous</b>: النسخ <b>بتتحدث كل فترة</b>، وممكن نعمل <b>commit قبل ما كل النسخ تتغير</b>. المستخدم <b>حاسس</b> بالتوزيع. <b>أرخص</b>، والمنتجات الحالية ماشية عليه.')}</${Def}>
          <${H3}>${t('Asynchronous has two kinds', 'الـ asynchronous نوعين')}</${H3}>
          <${Two} a=${[L('Peer-to-peer'), t('Several copies are <b>master copies</b>: each can be updated.', 'كذا نسخة <b>master</b>، وكل واحدة ينفع تتعدل.')]} b=${[L('Primary site'), t('<b>Only the primary</b> is updateable. The others follow it.', '<b>الأساسية بس</b> بتتعدل، والباقي بياخد منها.')]} />`, t('Types of updates', 'أنواع الـ updates')),

        page(html`<${Fig} name="db-sync-async" head=${t('One account, three copies', 'حساب واحد وتلات نسخ')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Sync or async?', 'الـ sync ولا الـ async؟')}></${Box}>
          <${Sort} id="s2" bins=${[['S', 'Synchronous'], ['A', 'Asynchronous']]} items=${A ? [['كل النسخ تتحدث قبل الـ commit', 0], ['النسخ بتتحدث كل فترة', 1], ['أغلى واحد', 0], ['له نوع اسمه peer-to-peer', 1], ['المستخدم مش حاسس بالتوزيع خالص', 0], ['معظم المنتجات الحالية بتستخدمه', 1], ['ممكن تقرا 1000 بعد ما بقت 800', 1]] : [['All copies are updated before the commit', 0], ['Copies are periodically updated', 1], ['The expensive one', 0], ['Has a kind called peer-to-peer', 1], ['Distribution is transparent to the user', 0], ['Current products follow it', 1], ['A reader may see 1000 after it became 800', 1]]} />`),

        page(html`
          <${H1}>${t('How many copies? (book)', 'كام نسخة؟ (كتاب)')}</${H1}>
          <${TB} cols="86px 1fr" keyed=${true} rows=${[[L('Full replication'), t('The whole database at <b>every site</b>. Works while <b>at least one site is up</b>; global queries answered locally. But every update goes to <b>every copy</b>: slow updates, expensive recovery.', 'الـ database كلها في <b>كل موقع</b>. شغال طول ما <b>موقع واحد شغال</b>، والقراءة محلية. بس كل update على <b>كل نسخة</b>: بطيء والـ recovery أغلى.')], [L('No replication'), t('(non-redundant) Each fragment at <b>exactly one site</b>. Fragments are <b>disjoint</b>, except the primary keys repeated in vertical or mixed fragments.', 'كل جزء في <b>موقع واحد بالظبط</b>. الأجزاء <b>مش متكررة</b>، ما عدا الـ primary keys في الأجزاء الرأسية والمختلطة.')], [L('Partial replication'), t('<b>Some fragments are replicated, others not</b>. From one copy to the number of sites.', '<b>أجزاء منسوخة وأجزاء لأ</b>. من نسخة واحدة لحد عدد المواقع.')]]} />
          ${S('The <b>replication schema</b> describes the replication. Assigning each copy to a site = <b>data distribution</b> (allocation).', 'الـ <b>replication schema</b> بيوصف النسخ. وتحديد موقع كل نسخة اسمه <b>data distribution</b> أو allocation.')}
          ${S('<b>It depends on:</b> (1) performance and availability <b>goals</b>; (2) types and frequencies of <b>transactions</b> at each site.', '<b>على حسب:</b> (1) <b>أهداف</b> الـ performance والـ availability، (2) نوع وعدد الـ <b>transactions</b> في كل موقع.')}`, t('Degree of replication', 'درجة الـ replication')),

        page(html`<${Fig} name="db-site-fails" head=${t('Pull the plug on a site', 'شيل الفيشة من موقع')} />`),

        page(html`
          <${H2}>${t('COMPANY on three sites (book)', 'شركة COMPANY على تلات مواقع (كتاب)')}</${H2}>
          ${S('Site 1 = headquarters, holds everything. Site 2 = department 5. Site 3 = department 4. They need Name, SSN, Salary, SuperSSN of <b>their own</b> employees: a <b>mixed</b> cut of EMPLOYEE.', 'الموقع 1 هو المركز وعليه كل حاجة، و2 لقسم 5، و3 لقسم 4. كل موقع محتاج الاسم والـ SSN والمرتب والـ SuperSSN <b>لموظفينه بس</b>: تقسيم <b>mixed</b>.')}
          ${S('WORKS_ON has <b>no department column</b>, so it is cut by two conditions through <b>subqueries</b>: the employee\'s department and the project\'s department. 9 disjoint fragments:', 'جدول WORKS_ON <b>مفيهوش عمود قسم</b>، فبيتقسم بشرطين بالـ <b>subqueries</b>: قسم الموظف وقسم المشروع. الناتج 9 أجزاء:')}
          <${TB} ltr=${true} head=${true} keyed=${true} cols="1fr 1fr 1fr 1fr" rows=${[['tuples', 'Proj. of 5', 'Proj. of 4', 'Proj. of 1'], ['Emp. of 5', ...GN[0]], ['Emp. of 4', ...GN[1]], ['Emp. of 1', ...GN[2]]].map((r, i) => i ? r.map((v, j) => j ? `G${(i - 1) * 3 + j}: ${v}` : v) : r)} look=${(r, c) => r === 1 && c === 2 ? 'hi' : ''} />
          <${TB} cols="64px 1fr 34px" keyed=${true} rows=${[[t('Site 2', 'موقع 2'), L('G1, G2, G3, G4, G7'), String(sumG([1, 2, 3, 4, 7]))], [t('Site 3', 'موقع 3'), L('G4, G5, G6, G2, G8'), String(sumG([4, 5, 6, 2, 8]))]]} />
          <${Grow} />
          <${Hand}>${t('G2 is at both sites: an employee of 5 on a project of 4. So: partial replication.', 'الجزء G2 في الموقعين: موظف من 5 في مشروع لـ 4. يبقى partial replication.')}</${Hand}>`),
        page(html`
          <${H1}>${t('What makes it hard', 'إيه اللي بيصعّبها')}</${H1}>
          <${TB} cols="88px 1fr" keyed=${true} rows=${[[t('Replicated data', 'الداتا المنسوخة'), t('The DDBMS must <b>choose one of the stored copies</b> to read, and make sure the <b>effect of an update is reflected on each copy</b>.', 'الـ DDBMS لازم <b>يختار نسخة يقرا منها</b>، ويتأكد إن <b>أي update وصل لكل النسخ</b>.')], [t('Consistency', 'التطابق'), t('No site has <b>instantaneous information</b> on the actions at other sites, so <b>synchronizing transactions</b> is harder than in a centralized system.', 'مفيش موقع يعرف <b>في نفس اللحظة</b> الباقي بيعمل إيه، فالـ <b>synchronization</b> أصعب من المركزي.')], [t('Others', 'غيرهم'), t('Complexity, cost, distribution of control, security.', 'التعقيد، والتكلفة، وتوزيع التحكم، والـ security.')]]} />
          <${Grow} />
          <${Talk} who="dev">${X('Two clerks at two sites sell the last seat at the same moment. (Example: ours.)', 'موظفين في موقعين باعوا آخر كرسي في نفس اللحظة. (المثال من عندنا)')}</${Talk}>
          <${Talk} who="clock" flip=${true}>${X('And each site thought it was the only one.', 'وكل موقع فاكر إنه لوحده.')}</${Talk}>`, t('Complicating factors', 'العوامل المعقدة')),

        page(html`
          <${H1}>${t('Five problems', 'خمس مشاكل')}</${H1}>
          ${S('Of <b>concurrency control and recovery</b> in a distributed database:', 'بتوع الـ <b>concurrency control والـ recovery</b> في الـ distributed database:')}
          <${OL} items=${A ? ['<b>نسخ كتير من نفس الداتا:</b> نحافظ على تطابقهم ‡، والـ recovery يظبط النسخة اللي موقعها وقع ورجع.', '<b>موقع يقع:</b> السيستم <b>يكمل</b> بالباقي. ولما يرجع، الداتا بتاعته <b>تتحدث قبل ما يدخل</b> تاني.', '<b>خط اتصال يقطع:</b> لازم نتعامل مع خط أو أكتر.', '<b>الـ distributed commit:</b> موقع يقع <b>وسط الـ commit</b>. الحل غالبًا <b>two-phase commit protocol</b>.', '<b>الـ distributed deadlock:</b> بيحصل <b>بين كذا موقع</b>، فلازم نوسّع الطرق العادية.'] : ['<b>Multiple copies of data items:</b> keep the copies consistent ‡; recovery makes a copy consistent if its site fails and recovers later.', '<b>Failure of individual sites:</b> <b>continue to operate</b> with the running sites. A recovered site is <b>brought up to date before it rejoins</b>.', '<b>Failure of communication links:</b> deal with the failure of one or more links.', '<b>Distributed commit:</b> some sites fail <b>during the commit process</b>. Often used: the <b>two-phase commit protocol</b>.', '<b>Distributed deadlock:</b> may occur <b>among several sites</b>, so the usual techniques must be extended.']} />
          <${Grow} />
          <${Hand}>${t('‡ The slide\'s first sentence is cut. This is what it means.', '‡ أول جملة في السلايد ناقصة، وده معناها.')}</${Hand}>`),

        page(html`<${Fig} name="db-two-phase" head=${t('Two-phase commit: all or none', 'الـ two-phase commit: يا كله يا بلاش')} />`),

        page(html`
          <${H2}>${t('Two-phase commit in short ‡', 'الـ two-phase commit باختصار ‡')}</${H2}>
          <${Two} a=${[t('Phase 1: ask', 'الأولى: اسأل'), t('The coordinator asks every site "can you commit?". Each site <b>writes its log and votes</b>.', 'المنسق يسأل كل موقع "جاهز؟"، وكل موقع <b>يكتب الـ log ويصوّت</b>.')]} b=${[t('Phase 2: order', 'التانية: أمر'), t('<b>All</b> yes: commit. Any no, or no answer: <b>abort</b>.', '<b>الكل</b> وافق: commit. رفض أو سكوت: <b>abort</b>.')]} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-2pc', /Some sites fail while a transaction/)}</${Box}>`),

        page(html`
          <${H1}>${t('Who holds the locks? (book)', 'مين ماسك الـ locks؟ (كتاب)')}</${H1}>
          <${TB} cols="88px 1fr" keyed=${true} rows=${[[L('Centralized'), t('A <b>single site</b> handles lock and unlock requests for <b>all objects</b>. Weak point: <b>vulnerable to the failure of that site</b>.', '<b>موقع واحد</b> مسؤول عن الـ locks <b>كلها</b>. نقطة ضعفه: <b>لو وقع كله يقف</b>.')], [L('Primary copy'), t('Requests for any copy go to the site of the <b>primary copy</b>. But <b>reading</b> generally needs <b>two sites</b>: the primary\'s and the copy that is read.', 'أي طلب يروح لموقع <b>النسخة الأساسية</b>. بس <b>القراءة</b> غالبًا محتاجة <b>موقعين</b>.')], [L('Fully distributed'), t('Requests are handled <b>where that copy is stored</b>. Read: one site. But a <b>write sets locks at all sites</b> where copies are modified.', 'الطلب في <b>موقع النسخة نفسها</b>. القراءة موقع واحد، بس <b>الكتابة lock في كل مواقع النسخ</b>.')]]} />
          <${Def}>${X('<b>Best?</b> Fully distributed, if <b>reads are much more frequent than writes</b>, as is usually the case.', '<b>الأحسن؟</b> الـ fully distributed لو <b>القراءة أكتر بكتير من الكتابة</b>، وده المعتاد.')}</${Def}>
          <${Grow} />
          ${S('With <b>4 copies</b>, a write needs locks at <b>4 sites</b> in fully distributed, and at <b>1 site</b> in primary copy.', 'لو فيه <b>4 نسخ</b>، الكتابة محتاجة lock في <b>4 مواقع</b> في الـ fully distributed، وفي <b>موقع واحد</b> في الـ primary copy.')}`, t('Locks and recovery', 'الـ locks والـ recovery')),

        page(html`
          <${H2}>${t('Is site Y down?', 'هو الموقع Y واقع؟')}</${H2}>
          <${Talk} who="cpu">${X('I am X. I sent Y a message. Nothing came back.', 'أنا X. بعت رسالة لـ Y وما جاش رد.')}</${Talk}>
          ${S('Three explanations:', 'فيه تلات احتمالات:')}
          <${OL} items=${A ? ['الرسالة <b>ما وصلتش</b> لـ Y.', 'الموقع Y <b>واقع فعلًا</b>.', 'الموقع Y شغال ورد، بس <b>الرد ضاع</b>.'] : ['The message was <b>not delivered</b> to Y.', 'Y is <b>down</b>.', 'Y is running and <b>sent a response that was not delivered</b>.']} />
          ${S('Without more messages X <b>cannot know</b> which one happened. (The book writes "from X" by mistake; it means from Y ‡)', 'من غير رسايل تانية X <b>مش هيعرف</b> أنهي فيهم. (الكتاب كاتب from X بالغلط، والمقصود Y ‡)')}
          <${H3}>${t('Why distributed recovery is harder', 'ليه الـ recovery هنا أصعب؟')}</${H3}>
          <${OL} items=${A ? ['<b>أعطال جديدة</b>: خط اتصال، أو موقع بعيد شغالة عليه sub-transaction.', '<b>يا كل الـ sub-transactions تعمل commit يا ولا واحدة</b>، مهما حصل. والـ <b>commit protocol</b> بيضمن ده.'] : ['<b>New kinds of failure:</b> a communication link, or a remote site where a sub-transaction is executing.', '<b>Either all sub-transactions commit or none does</b>, despite any failures. A <b>commit protocol</b> guarantees this.']} />
          <${Grow} />
          <${Hand}>${t('Before the commit, every site must have its local effects in its log ON DISK.', 'قبل الـ commit كل موقع لازم يكون كاتب اللي عمله في الـ log على الـ disk.')}</${Hand}>`),

        page(html`
          <${Dumb} qa=${A ? [['إيه الفرق بين الـ parallel والـ distributed DBMS؟', 'الاتنين فيهم كذا processor و disk، وبينفذوا الـ query على التوازي. بس الـ parallel هو <b>DBMS واحد</b> هدفه الأداء، والـ distributed <b>كذا موقع</b>، وكل موقع عليه DBMS مستقل، وبينهم شبكة.'], ['يعني إيه global deadlock؟', 'عندنا تلات مواقع: في الأول T1 مستني T2، وفي التاني T2 مستني T3، وفي التالت T3 مستني T1. مفيش موقع شايف دايرة لوحده، بس لما نجمعهم <b>فيه دايرة</b> ‡.'], ['محتاجين commit protocol ليه أصلًا؟', 'عشان ما تتسحبش فلوس من حساب في موقع <b>وما تتضافش</b> في الموقع التاني. يا الاتنين يا ولا واحدة.']]
            : [['Parallel DBMS or distributed DBMS: what is the difference?', 'Both use several processors and disks and run parts of a query in parallel. But parallel is <b>one DBMS</b> built for performance, and distributed has <b>several sites</b>, each with an independent DBMS, connected by a network.'], ['What is a global deadlock?', 'At site 1, T1 waits for T2. At site 2, T2 waits for T3. At site 3, T3 waits for T1. No site sees a cycle alone, but together <b>there is one</b> ‡.'], ['Why do we need a commit protocol at all?', 'So that money is not taken from an account at one site and <b>never added</b> at the other. Both or none.']]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Who is who?', 'مين فيهم؟')}>${S('Tap a name, then its meaning.', 'دوس على الاسم وبعدها على معناه.')}</${Box}>
          <${Match} id="m1" left=${['GDD', 'Gateway', 'AP', 'DP', 'Primary copy', 'Interference']} right=${A ? ['بيترجم بين DBMS والتاني', 'زحمة بتبطأ الـ CPUs', 'القاموس العام للداتا كلها', 'النسخة الأساسية', 'بيدير الداتا المحلية', 'مسؤول عن وظايف التوزيع'] : ['Translates between two DBMSs', 'Added CPUs slow the others down', 'Describes the data of the whole system', 'The main copy of an item', 'Local data management', 'Most of the distribution functions']} answer=${[2, 0, 5, 4, 3, 1]} />`),

        page(html`
          <${H2}>${t('The revision questions', 'أسئلة المراجعة')}</${H2}>
          ${S('Say the answer aloud, then check it.', 'قول الإجابة بصوت عالي وبعدين راجع.')}
          ${[['w1', 'Describe distributed databases.', 'Logically interrelated shared data, physically distributed over a network. A DDBMS manages it and makes the distribution transparent.', 'داتا مترابطة منطقيًا ومتوزعة فعليًا على شبكة، والـ DDBMS بيديرها ويخلي التوزيع شفاف.'], ['w2', 'Describe the types of DDBMS.', 'Homogeneous: same product, easier. Heterogeneous: different products, integrated later, translations, gateways.', 'الأول نفس المنتج وأسهل. والتاني منتجات مختلفة، ودمج بعدين، وترجمة، و gateways.'], ['w3', 'Types of data fragmentation?', 'Vertical: projection, join. Horizontal: selection, union. Mixed: Select-Project, union and outer join.', 'الـ vertical أعمدة و join. والـ horizontal صفوف و union. والـ mixed الاتنين، و union مع outer join.'], ['w4', 'Why fragmentation? Disadvantages?', 'Usage, efficiency, parallelism, security. Disadvantages: performance, integrity.', 'أربعة: usage و efficiency و parallelism و security. والعيوب: performance و integrity.'], ['w5', 'Why replication? Types of updates?', 'Availability/reliability and parallelism. Synchronous; asynchronous (peer-to-peer, primary site).', 'الـ availability والـ parallelism. والأنواع synchronous و asynchronous (نوعين: peer-to-peer و primary site).']].map(([id, q, a, b]) => html`<div key=${id}><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${S(a, b)}</${Reveal}></div>`)}`),

        page(html`
          <${Bullets} items=${A ? ['الـ distributed database منطقيًا واحدة وفعليًا متوزعة، والـ DDBMS بيخلي التوزيع شفاف.', 'مش DDBMS: ملفات، أو parallel system، أو داتا على node واحدة.', 'المعماريات: shared memory و shared disk و <b>shared nothing</b> (الأحسن للكبير).', 'الـ speed-up داتا ثابتة، والـ scale-up الداتا بتكبر مع الـ CPUs.', 'مميزات سبعة وعيوب سبعة.', 'الـ homogeneous نفس المنتج. والـ heterogeneous محتاج <b>gateways</b>.', 'الـ vertical أعمدة و join. والـ horizontal صفوف و union. والـ mixed فيه outer join.', 'الـ synchronous قبل الـ commit وغالي. والـ asynchronous كل فترة وأرخص.', 'الـ replication: full أو partial أو مفيش.', 'خمس مشاكل، وحل الـ distributed commit هو <b>two-phase commit</b>.']
            : ['A distributed database is logically one, physically spread. The DDBMS makes the distribution transparent.', 'Not a DDBMS: files, a parallel system, data at one node only.', 'Shared memory, shared disk, <b>shared nothing</b> (best for large systems).', 'Speed-up: fixed data. Scale-up: data grows with the CPUs.', 'Seven advantages, seven disadvantages.', 'Homogeneous: same product. Heterogeneous: <b>gateways</b>.', 'Vertical: columns, join. Horizontal: rows, union. Mixed: union and outer join.', 'Synchronous: before the commit, expensive. Asynchronous: periodic, cheaper.', 'Replication: full, partial or none.', 'Five problems; for the distributed commit: <b>two-phase commit</b>.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('All sites are up.', 'كل المواقع شغالة.')}</${H1}>
            <${P}>${t('Commit what you learned: vote yes and take the quiz.', 'اعمل commit للي اتعلمته: وافق وادخل الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [11], t: Date.now() } }}>${t('Take the Lecture 11 quiz', 'حل كويز المحاضرة 11')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 11, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 11, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
