// Head First chapter for Introduction to Database Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-db2')) {
    const s = document.createElement('style'); s.id = 'hf-css-db2';
    s.textContent = `
.hfb .hf-db2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:break-word; }
.hfb .hf-db2-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-db2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db2-tn{ font:800 13.5px/1.1 var(--body); color:var(--ink); margin:0 0 3px; text-align:left; }
.hfb .hf-db2-data{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db2-data > span{ padding:2px 6px; font:500 13px/1.4 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-db2-data > span.h{ font-weight:800; background:var(--hf-grey); border-top:0; }
.hfb .hf-db2-data > span.m{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-db2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-db2-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-db2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-db2-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db2-two p{ line-height:1.55; }
.hfb .hf-db2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:dbx; }
.hfb .hf-db2-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:dbx; }
.hfb .hf-db2-ol li::before{ content:counter(dbx); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-db2-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db2-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-db2-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-db2-tabs{ display:flex; gap:4px; }
.hfb .hf-db2-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-db2-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-db2-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-db2-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-db2-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-db2-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-db2-pick{ display:grid; gap:3px; }
.hfb .hf-db2-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-db2-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-db2-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-db2-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-db2-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-db2-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-db2-bar{ display:grid; grid-template-columns:92px 1fr 62px; gap:4px 7px; align-items:center; font:600 13px/1.2 var(--body); color:var(--ink); }
.hfb .hf-db2-bar i{ display:block; height:14px; border-radius:3px; background:var(--hf-k); min-width:3px; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-db2-game hf-in">
      <div className="hf-db2-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-db2-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-db2-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-db2-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-db2-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-db2-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      data: (name, cols, rows, mark) => html`<div dir="ltr" className="hf-in">${name && html`<p className="hf-db2-tn">${name}</p>`}<div className="hf-db2-data" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : mark && mark(r, j, i) ? 'm' : ''}>${c}</span>`))}</div></div>`,
      two: (a, b) => html`<div className="hf-db2-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-db2-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // incremental against full backups: the numbers are computed (our sizes, as in the notes)
  function Backups() {
    const ar = useAr(), [d, setD] = H.K.useSlot('bk', 0), F = 200, C = 5, inc = d * C, full = d * F, w = v => Math.max(1, Math.round(100 * v / (6 * F))) + '%';
    return html`<div className="hf-db2-game hf-in">
      <p className="hf-db2-fb" style=${{ minHeight: '40px' }}>${H.K.T(ar ? 'نسخة كاملة 200 GB يوم الجمعة، وكل يوم بعده تغييرات 5 GB. عدّي الأيام:' : 'Full backup of 200 GB on Friday, then changes of 5 GB each day. Pass the days:')}</p>
      <div className="hf-db2-bar" dir="ltr"><span>Incremental</span><i style=${{ width: w(inc) }}></i><b>${inc} GB</b><span>Full each day</span><i style=${{ width: w(full), background: 'var(--hf-red)' }}></i><b>${full} GB</b></div>
      <p className="hf-db2-fb" dir="ltr" style=${{ minHeight: '20px' }}><b>${d} × ${C} = ${inc} GB${'   '}|${'   '}${d} × ${F} = ${full} GB</b></p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${d >= 6} onClick=${() => setD(d + 1)}>${ar ? 'يوم كمان' : 'One more day'}</button><button className="hf-btn" onClick=${() => setD(0)}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score">${ar ? html`يوم <bdi dir="ltr">${d} / 6</bdi>` : 'day ' + d + ' / 6'}</span></div></div>`;
  }

  H.chapters.db[2] = {
    title: 'Database System Concepts and Architecture', kicker: 'Chapter 2', run: 'concepts and architecture',
    ar: { title: 'مفاهيم ومعمارية الـ Database System', kicker: 'الفصل 2', run: 'المفاهيم والمعمارية' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, data, two, fig, pre, mq, pq, wq, check, D } = tools(K, kit, 2);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go, P } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Where we stopped', 'وقفنا فين؟'),
          small('Chapter 1 promised something strange: change how the data is stored, and <b>no program is changed</b>. This chapter shows the machinery behind the promise.', 'الفصل الأول وعدنا بحاجة غريبة: نغيّر تخزين البيانات و<b>ولا برنامج يتغير</b>. الفصل ده بيوريك ده بيحصل إزاي.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['Data models', 'Schemas and states', 'Three-schema architecture and data independence', 'Languages and interfaces', 'Modules, utilities and tools', 'Centralized, two-tier and three-tier architectures'], ['الـ data models', 'الـ schemas والـ states', 'الـ three-schema architecture والـ data independence', 'اللغات والـ interfaces', 'الأجزاء الداخلية والـ utilities والأدوات', 'المعماريات: centralized و two-tier و three-tier']),
          small('The outline slide also names "classification of DBMSs", but no slide explains it.', 'الـ outline فيه كمان عنوان <bdi dir="ltr">"classification of DBMSs"</bdi>، بس مفيش سلايد بتشرحه.'),
          grow(), hand('"Ours" = our example. ‡ = the slide differs or does not say it.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مختلف أو مقالش كده.')),

        pg(t('Data abstraction', 'الـ data abstraction'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>المعمارية` : html`Chapter two<br/>Concepts and architecture`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Change Below, Calm Above', 'التغيير تحت والهدوء فوق')}</${H1}></div>`,
          say('disk', 'Last night they moved all my files and gave me an index!', 'امبارح بالليل نقلوا كل ملفاتي وعملولي index!'),
          say('mgr', 'Really? My report looks exactly the same.', 'بجد؟ التقرير بتاعي زي ما هو بالظبط.', true),
          p('That calm has a name: <b>data independence</b>. It is built with <b>three schemas</b> and the <b>mappings</b> between them.', 'الهدوء ده اسمه <b>data independence</b>. وبنوصله بـ <b>تلات schemas</b> والـ <b>mappings</b> اللي بينهم.'),
          grow(), hand('The architectures at the end came in many papers. Practise the drawings.', 'المعماريات اللي في الآخر جت في امتحانات كتير. اتمرن على الرسم.')),

        pg(null,
          h1('What is a data model?', 'يعني إيه data model؟'),
          def('<b>Data abstraction:</b> (1) <b>suppression of details</b> of data organization and storage; (2) <b>highlighting of the essential features</b> for an improved understanding of data.', 'الـ <b>data abstraction</b> حاجتين: <b>نخبي تفاصيل</b> تنظيم وتخزين البيانات، و<b>نبرز الحاجات الأساسية</b> عشان البيانات تتفهم أحسن.'),
          def('<b>Data model:</b> a <b>collection of concepts that describe the structure of a database</b>. Structure = <b>data types, relationships, constraints</b>.', 'الـ <b>data model</b>: <b>مجموعة مفاهيم بتوصف شكل الـ database</b>. والشكل يعني <b>أنواع البيانات والعلاقات والقيود</b>.'),
          ul(['<b>Basic operations:</b> specify <b>retrievals and updates</b> (insert, delete, modify, retrieve).', '<b>Dynamic aspect or behavior:</b> a set of <b>valid operations allowed on database objects</b>. Book example: COMPUTE_GPA on a STUDENT.'], ['الـ <b>basic operations</b>: <b>الاسترجاع والتعديل</b> (إضافة ومسح وتغيير وقراية).', 'الـ <b>dynamic aspect أو behavior</b>: <b>العمليات المسموحة على الـ objects</b>. مثال الكتاب COMPUTE_GPA على STUDENT.'])),

        pg(t('Three categories of data models', 'أنواع الـ data models'),
          h1('Three categories', 'التلات أنواع'),
          small('From close to people to close to the disk (Final 2023/2024):', 'من القريب للناس لحد القريب للـ disk (جه في <bdi dir="ltr">Final 2023/2024</bdi>):'),
          tb('128px 1fr', [['High-level (conceptual)', ['close to <b>the way many users perceive data</b> (ERD)', 'قريب من <b>طريقة تفكير المستخدمين</b> (ERD)']], ['Representational', ['users understand it, and a computer <b>can implement it directly</b>', 'المستخدم بيفهمه والكمبيوتر <b>ينفذه على طول</b>']], ['Low-level (physical)', ['<b>how data is stored as files</b>', '<b>البيانات متخزنة إزاي كملفات</b>']]], { nohead: true }),
          small('<b>The conceptual model</b> uses three concepts:', '<b>الـ conceptual</b> فيه تلات مفاهيم:'),
          tb('96px 1fr', [['Entity', ['a real-world <b>object or concept</b>: an employee', '<b>حاجة من الواقع</b>، زي موظف']], ['Attribute', ['a <b>property of interest</b> that further describes an entity: name, salary', '<b>صفة</b> بتوصف الـ entity، زي الاسم أو المرتب']], ['Relationship', ['an <b>association among two or more entities</b>: works-on, between employee and project', '<b>ارتباط بين اتنين entities أو أكتر</b>، زي works-on بين الموظف والمشروع']]], { nohead: true })),

        pg(null,
          h2('Representational and physical', 'الـ representational والـ physical'),
          small('<b>Representational</b> models hide many details of storage, and are used <b>most frequently in traditional commercial DBMSs</b>:', 'الـ <b>representational</b> بيخبي تفاصيل كتير من التخزين، وهو <b>الأكتر استخدامًا في الـ DBMSs التجارية التقليدية</b>:'),
          ul(['<b>Relational</b> data model (tables)', '<b>Network and hierarchical</b>: widely used in the past, called <b>legacy</b> data models', '<b>Object</b> data model: a new family of higher-level implementation models, closer to conceptual models'], ['الـ <b>relational</b>: جداول', 'الـ <b>network والـ hierarchical</b>: كانوا منتشرين زمان، واسمهم <b>legacy</b>', 'الـ <b>object</b> model: عيلة جديدة أعلى مستوى، وأقرب للـ conceptual']),
          small('<b>Physical</b> models represent <b>record formats, record orderings and access paths</b>. They are for computer specialists, not end users.', 'الـ <b>physical</b> بيوصف <b>شكل الـ record وترتيب الـ records والـ access paths</b>. وده للمتخصصين مش للمستخدم العادي.'),
          def('<b>Access path:</b> a structure that makes the <b>search for particular database records efficient</b>. Example: an <b>index</b>: direct access using an index term or a keyword.', 'الـ <b>access path</b>: تركيبة بتخلي <b>البحث عن records معينة سريع</b>. مثال: الـ <b>index</b>، بيوصلك على طول بكلمة أو قيمة.')),

        pg(null, pencil(t('Which category?', 'أنهي نوع؟'), 'C = conceptual, R = representational, P = physical.', 'اختار C للـ conceptual و R للـ representational و P للـ physical.'),
          html`<${Sort} id="s-dm" bins=${[['C', 'Conceptual'], ['R', 'Representational'], ['P', 'Physical']]} items=${[['Entity', 0], ['Relational', 1], ['Record orderings', 2], ['Hierarchical', 1], ['Attribute', 0], ['Index', 2], ['Object data model', 1], ['Relationship', 0]].map(([s, b]) => [D(s), b])} />`),

        pg(null, wq('w-dm', 'Final 2023/2024', 'Categories of Data Models', ['<b>High-level or conceptual (ERD):</b> close to the way many users perceive data. Concepts: entity, attribute, relationship.', '<b>Representational:</b> easily understood by end users, hide many storage details, can be implemented on a computer directly. Relational; network and hierarchical (legacy); object.', '<b>Low-level or physical:</b> how data is stored as files: record formats, record orderings, access paths (such as an index).'], 'ابدأ بتعريف الـ data model في سطر، وبعده التلات أنواع ومع كل واحد مثال.'),
          watch('‡ Slide 6 writes "Relational data model: called legacy". <b>Legacy</b> belongs to <b>network and hierarchical</b>.', '‡ سلايد 6 كاتبة إن الـ relational هو الـ legacy. الصح إن <b>legacy</b> للـ <b>network والـ hierarchical</b>.')),

        pg(t('Schema and state', 'الـ schema والـ state'),
          h1('The form and what is written in it', 'الاستمارة واللي مكتوب فيها'),
          def('<b>Database schema:</b> the <b>description of a database</b>. Specified during design, <b>not expected to change frequently</b>.', 'الـ <b>schema</b>: <b>وصف الـ database</b>. بتتحدد وقت التصميم و<b>مش متوقع تتغير كتير</b>.'),
          def('<b>Database state or snapshot:</b> the <b>data in the database at a particular moment in time</b>. Also: the current set of <b>occurrences or instances</b>.', 'الـ <b>state أو snapshot</b>: <b>البيانات الموجودة في لحظة معينة</b>. واسمها كمان <b>occurrences أو instances</b>.'),
          small('The state changes with <b>every</b> insert, delete or modification.', 'الـ state بتتغير مع <b>كل</b> إضافة أو مسح أو تعديل.'),
          two(['Schema', 'The empty form. Also called the <b>intension</b>.', 'الاستمارة الفاضية. واسمها كمان <b>intension</b>.'], ['State', 'What is written in the forms now. Also the <b>extension</b>.', 'اللي مكتوب في الاستمارات دلوقتي. واسمها كمان <b>extension</b>.']),
          grow(), pre(['Schema: STUDENT(Name, Class, ...)', 'State:  Smith 1,  Brown 2'])),

        pg(null,
          h2('The schema diagram', 'الـ schema diagram'),
          small('<b>Schema diagram:</b> displays the <b>structure of each record type but not the actual instances</b>. <b>Schema construct:</b> each object in it, such as STUDENT or COURSE. Slide 8:', 'الـ <b>schema diagram</b>: بتبين <b>شكل كل نوع record من غير البيانات نفسها</b>. والـ <b>schema construct</b>: كل object جواها زي STUDENT. ودي سلايد 8:'),
          tb('1fr 1.5fr', [['STUDENT', 'Name, Student_number, Class, Major'], ['COURSE', 'Course_name, Course_number, Credit_hours, Department'], ['PREREQUISITE', 'Course_number, Prerequisite_number'], ['SECTION', 'Section_identifier, Course_number, Semester, Year, Instructor'], ['GRADE_REPORT', 'Student_number, Section_identifier, Grade']], { nohead: true, ltr: true }),
          grow(), hand('No student, no grade, no data types, and no links between the files.', 'مفيهاش طلبة ولا درجات ولا أنواع بيانات ولا العلاقات بين الملفات.')),

        pg(null, fig('db-schema-state', 'STUDENT grows up in five steps', 'ملف STUDENT بيكبر في خمس خطوات')),

        pg(null,
          h2('Four moments, four names', 'أربع لحظات بأربع أسامي'),
          tb('96px 1fr', [['Empty state', ['we specified the <b>schema to the DBMS</b>; no data yet', 'قلنا للـ DBMS على <b>الـ schema بس</b>، ولسه مفيش بيانات']], ['Initial state', ['<b>populated or loaded with the initial data</b>', 'اتملت <b>بأول بيانات</b>']], ['Valid state', ['<b>satisfies the structure and constraints specified in the schema</b>', '<b>ماشية مع الشكل والقيود</b> اللي في الـ schema']], ['Schema evolution', ['<b>changes applied to the schema</b> as application requirements change', '<b>تغييرات في الـ schema نفسها</b> لما المتطلبات تتغير']]], { nohead: true }),
          small('The DBMS is <b>partly responsible</b> for keeping every state valid.', 'والـ DBMS عليه <b>جزء من المسؤولية</b> إن كل state تبقى valid.'),
          grow(),
          brain('A clerk changes the major of Smith. Is it schema evolution?', 'موظف غيّر الـ major بتاع Smith. ده schema evolution؟'),
          html`<${K.Reveal} id="r-ev">${small('No. Only the <b>state</b> changed: the form is the same, one value in it is new.', 'لأ. <b>الـ state</b> بس اتغيرت: الاستمارة زي ما هي، وقيمة واحدة جواها اتغيرت.')}</${K.Reveal}>`),

        pg(t('Three-schema architecture', 'الـ three-schema architecture'),
          h1('Three levels of description', 'تلات مستويات من الوصف'),
          small('<b>Goal:</b> separate the user applications from the physical database.', '<b>الهدف</b>: نفصل تطبيقات المستخدمين عن التخزين الفعلي.'),
          ol(['<b>Internal level:</b> an internal schema describes the <b>physical storage structure</b> (with a physical data model).', '<b>Conceptual level:</b> a conceptual schema describes the <b>structure of the whole database for a community of users</b>: entities, data types, relationships, user operations, constraints. It hides storage details.', '<b>External or view level:</b> several external schemas or user views; each describes the <b>part a particular user group is interested in</b> and hides the rest.'],
            ['الـ <b>internal level</b>: بيوصف <b>التخزين الفعلي</b> للـ database (بـ physical data model).', 'الـ <b>conceptual level</b>: بيوصف <b>شكل الـ database كلها لمجتمع المستخدمين</b>: الـ entities والأنواع والعلاقات والعمليات والقيود. وبيخبي تفاصيل التخزين.', 'الـ <b>external أو view level</b>: فيه كذا view، وكل واحدة بتوصف <b>الجزء اللي يهم مجموعة معينة</b> وبتخبي الباقي.']),
          grow(), hand('Many views, one conceptual, one internal.', 'الـ views كتير، والـ conceptual واحدة، والـ internal واحدة.')),

        pg(null, fig('db-three-schema', 'Down through the mappings, and up again', 'نازلين من الـ mappings وطالعين تاني')),

        pg(null,
          h2('Mappings, and the drawing of slide 11', 'الـ mappings ورسمة سلايد 11'),
          def('<b>Mappings:</b> the processes of <b>transforming requests and results between levels</b>.', 'الـ <b>mappings</b>: <b>تحويل الطلبات والنتايج من مستوى لمستوى</b>.'),
          small('The three schemas are <b>only descriptions</b>. The real data exists at the <b>physical level only</b>.', 'التلات schemas <b>مجرد وصف</b>. والبيانات الحقيقية موجودة في <b>المستوى الفعلي بس</b>.'),
          tb('92px 1fr', [['External', ['a TRANSCRIPT view for one office', 'الـ TRANSCRIPT view لمكتب واحد']], ['Conceptual', ['STUDENT, COURSE, SECTION, GRADE_REPORT, PREREQUISITE', 'الخمس ملفات كلهم: STUDENT و COURSE و SECTION و GRADE_REPORT و PREREQUISITE']], ['Internal', ['files on disk, record lengths, an index on Student_number', 'الملفات على الـ disk، وطول الـ record، و index على Student_number']]], { nohead: true }),
          pre(['End users', 'External views', '   ↕ external/conceptual mapping', 'Conceptual schema', '   ↕ conceptual/internal mapping', 'Internal schema', 'Stored database'])),

        pg(null, wq('w-3s', 'Revision sheet, Topic 02', 'Describe the three-schema architecture.', ['<b>Goal:</b> separate the user applications from the physical database.', '<b>Internal level:</b> describes the physical storage structure of the database.', '<b>Conceptual level:</b> describes the structure of the whole database for a community of users.', '<b>External or view level:</b> each view describes the part that a particular user group is interested in.', '<b>Mappings</b> transform requests and results between the levels.'], 'اكتب الهدف، وبعده التلات مستويات، وبعدهم الـ mappings، وارسم.')),

        pg(t('Data independence', 'الـ data independence'),
          h1('Data independence', 'الـ data independence'),
          def('The capacity to <b>change the schema at one level</b> of a database system <b>without having to change the schema at the next higher level</b>.', 'إنك <b>تغير الـ schema في مستوى</b> <b>من غير ما تضطر تغير الـ schema في المستوى اللي فوقه</b>.'),
          tb('72px 1fr 1fr', [[['Type', 'النوع'], ['What changes', 'إيه اللي بيتغير'], ['What stays', 'إيه اللي بيفضل']], ['Logical', ['conceptual schema', 'الـ conceptual schema'], ['external schemas and application programs', 'الـ external schemas والبرامج']], ['Physical', ['internal schema', 'الـ internal schema'], ['conceptual schema (and external schemas)', 'الـ conceptual schema (والـ external كمان)']]]),
          small('<b>Logical, example:</b> add a record type, or a field to GRADE_REPORT. The TRANSCRIPT view and its programs stay the same.', '<b>مثال الـ logical</b>: تضيف نوع record أو field في GRADE_REPORT. والـ TRANSCRIPT view وبرامجها زي ما هم.'),
          small('<b>Physical, example:</b> an index on Semester and Year. The query "list all sections offered in fall 2008" is not rewritten.', '<b>مثال الـ physical</b>: تعمل index على Semester و Year. والـ query بتاعة سكاشن fall 2008 متتكتبش من جديد.')),

        pg(null, fig('db-independence', 'Which boxes stay green?', 'أنهي مربعات بتفضل خضرا؟')),

        pg(null,
          h2('How does it work?', 'بتحصل إزاي؟'),
          small('In a multiple-level DBMS the <b>catalog is expanded</b> to include information on how to <b>map requests and data among the levels</b>. The schema at the next higher level remains unchanged; <b>only the mapping between the two levels is changed</b>.', 'الـ <b>catalog</b> بيبقى فيه كمان معلومات <b>تحويل الطلبات والبيانات بين المستويات</b>. ولما مستوى يتغير، اللي فوقه بيفضل زي ما هو، و<b>الـ mapping اللي بينهم بس هو اللي بيتغير</b>.'),
          html`<${Dumb} qa=${A ? [['أنهي نوع أصعب؟', 'الـ <b>logical</b>، لأن الشكل والقيود بيتغيروا والبرامج لازم ماتتلمسش.'], ['طب ليه مش كل الـ DBMSs بتنفذ التلات مستويات كاملين؟', 'الكتاب بيقول إن مستويين الـ mapping بياخدوا وقت زيادة (overhead)، فقليل اللي بينفذها كاملة.']] : [['Which type is harder?', '<b>Logical</b>, because the structure and constraints change without touching the application programs.'], ['Then why does not every DBMS have the full three levels?', 'The book: two levels of mapping add <b>overhead</b>, so few DBMSs implement the full three-schema architecture.']]} />`),

        pg(null, pencil(t('Logical or physical?', 'الـ logical ولا الـ physical؟'), 'The programs keep working after each change. Which independence is it? (L or P)', 'البرامج فضلت شغالة بعد كل تغيير. ده أنهي نوع؟ (L ولا P)'),
          html`<${Sort} id="s-ind" bins=${[['L', 'Logical'], ['P', 'Physical']]} items=${[[t('A new index on Student_number', 'عملنا index جديد على Student_number'), 1], [t('A new record type in the conceptual schema', 'ضفنا نوع record جديد في الـ conceptual schema'), 0], [t('Files reorganized to be faster', 'رتبنا الملفات من جديد عشان تبقى أسرع'), 1], [t('A new field in GRADE_REPORT', 'ضفنا field جديد في GRADE_REPORT'), 0]]} />`,
          grow(), hand('Storage only? Physical. Structure? Logical.', 'التخزين بس؟ يبقى physical. الشكل نفسه؟ يبقى logical.')),

        pg(null, wq('w-ind', 'Revision sheet, Topic 02', 'Data independence can be classified into two types. Describe them.', ['<b>Data independence:</b> the capacity to change the schema at one level without having to change the schema at the next higher level.', '<b>Logical data independence:</b> change the conceptual schema without having to change external schemas or application programs.', '<b>Physical data independence:</b> change the internal schema without having to change the conceptual schema.'], 'التعريف الأول، وبعده النوعين، ومع كل نوع مثال.')),

        pg(t('DBMS languages', 'لغات الـ DBMS'),
          h1('Two languages', 'لغتين'),
          def('<b>DDL (data definition language):</b> used by the DBA and database designers to <b>define both schemas</b> (conceptual and internal, when no strict separation is kept). The DDL compiler stores the description in the <b>catalog</b>.', 'الـ <b>DDL</b>: لغة <b>تعريف الـ schemas</b> (الـ conceptual والـ internal لو مفيش فصل صارم بينهم). بيستخدمها الـ DBA والـ designers، والوصف بيتخزن في الـ <b>catalog</b>.'),
          def('<b>DML (data manipulation language):</b> allows <b>retrieval, insertion, deletion, modification</b> of the data.', 'الـ <b>DML</b>: لغة <b>الاسترجاع والإضافة والمسح والتعديل</b> في البيانات.'),
          pre(['CREATE TABLE ...    DDL', 'SELECT ...          DML', 'INSERT ...          DML']),
          small('SQL contains <b>both</b>.', 'الـ SQL فيها <b>الاتنين</b>.'),
          grow(), small('<b>Also in the book:</b> <b>SDL</b> (storage definition language) specifies the internal schema. <b>VDL</b> (view definition language) specifies user views and their mappings to the conceptual schema.', '<b>وفي الكتاب كمان</b>: الـ <b>SDL</b> بتعرّف التخزين (internal schema)، والـ <b>VDL</b> بتعرّف الـ views والـ mapping بتاعها.')),

        pg(null,
          h2('Two kinds of DML', 'نوعين من الـ DML'),
          tb('66px 1fr 1fr', [['', 'High-level', 'Low-level'], [['Other name', 'اسمها كمان'], 'nonprocedural, declarative', 'procedural'], [['Use', 'بتشتغل إزاي'], ['on its own, <b>concisely</b> (or embedded)', '<b>لوحدها</b> وباختصار (أو جوه لغة)'], ['<b>must be embedded</b> in a general-purpose programming language', '<b>لازم تبقى جوه</b> لغة برمجة عامة']], [['Works on', 'بتاخد'], ['<b>set-at-a-time</b> (set-oriented)', 'مجموعة مرة واحدة <b>set-at-a-time</b>'], ['<b>record-at-a-time</b> (needs loops)', 'واحد واحد <b>record-at-a-time</b> ومحتاجة loops']], [['Says', 'بتقول'], ['<b>what</b> to retrieve', 'عايز <b>إيه</b>'], ['also <b>how</b> to retrieve it', 'وكمان <b>إزاي</b>']]]),
          small('<b>Host language:</b> the programming language in which the DML is embedded.', 'الـ <b>host language</b>: لغة البرمجة اللي بنكتب جواها الـ DML.'),
          watch('‡ Slide 13 writes "High-level or nonprocedural <b>DDL</b>". In the book <b>both high-level and low-level are types of DML</b>. The DDL is a separate language.', '‡ سلايد 13 حاطة الـ high-level مع الـ DDL. الصح في الكتاب إن <b>الاتنين أنواع من الـ DML</b>، والـ DDL لغة تانية.')),

        pg(null, fig('db-dml-sets', 'The CS students, two ways', 'طلبة الـ CS بطريقتين')),

        pg(t('DBMS interfaces', 'الـ interfaces'),
          h1('Seven interfaces', 'سبع interfaces'),
          small('The slide gives only the names; the explanations are from the course book.', 'السلايد فيها الأسامي بس، والشرح من كتاب المادة.'),
          tb('102px 1fr', [['1. Menu-based', ['lists of options, step by step; no commands to memorize. For Web clients or browsing', 'بتختار من قايمة خطوة خطوة، ومش محتاج تحفظ أوامر']], ['2. Forms-based', ['fill in a form to insert or retrieve', 'بتملى استمارة عشان تدخّل أو تجيب بيانات']], ['3. Graphical (GUI)', ['the schema as a diagram, usually with a mouse', 'الـ schema مرسومة قدامك وبتشتغل بالماوس']], ['4. Natural language', ['requests in English or another language', 'بتكتب طلبك بكلام عادي']], ['5. Speech input and output', ['limited vocabulary: phone directory, flight times, credit card information', 'بالصوت وبكلمات محدودة: دليل تليفونات ومواعيد طيران']], ['6. For parametric users', ['few keystrokes for repeated operations: function keys', 'زراير قليلة للشغل المتكرر']], ['7. For the DBA', ['privileged commands: accounts, parameters, authorization, change a schema, reorganize storage', 'أوامر خاصة: حسابات وصلاحيات وتغيير schema وترتيب التخزين']]], { nohead: true })),

        pg(null,
          pencil(t('Who uses which?', 'مين بيستخدم إيه؟'), 'Our scenes. Match each one with its interface.', 'المواقف من عندنا. وصّل كل موقف بالـ interface بتاعته.'),
          html`<${Match} id="m-if" left=${A ? ['موظف بنك وزراير F1 و F2', 'بتقول رقم الرحلة في التليفون', 'بتعمل account لموظف جديد', 'بتملى خانات طالب جديد', 'بتكتب: هات طلبة سنة أولى'] : ['A teller with keys F1 and F2', 'You say a flight number on the phone', 'Create an account for a new clerk', 'Fill in the boxes of a new student', 'You type: show me the first-year students']} right=${['Forms-based', 'For the DBA', 'Natural language', 'For parametric users', 'Speech input and output']} answer=${[3, 4, 1, 0, 2]} />`),

        pg(t('Inside the DBMS', 'جوه الـ DBMS'),
          h1('Open the box', 'افتح الصندوق'),
          small('This part is only in the class Drive edition of the slides (15 to 17) and in the book. The figure has <b>two parts</b>:', 'الجزء ده موجود بس في نسخة الـ Drive من السلايدز (15 لـ 17) وفي الكتاب. الرسمة <b>جزئين</b>:'),
          two(['Top', 'The <b>users and their interfaces</b>.', '<b>المستخدمين</b> وطريقة دخولهم.'], ['Lower', 'Internals for <b>storage of data and processing of transactions</b>.', 'الأجزاء المسؤولة عن <b>التخزين وتنفيذ الـ transactions</b>.']),
          tb('108px 1fr', [['DBA staff', ['DDL and privileged commands → <b>DDL compiler</b> → <b>catalog</b>', 'الـ DDL وأوامر خاصة، وبعدها الـ <b>DDL compiler</b>، وبعده الـ <b>catalog</b>']], ['Casual users', ['interactive query → <b>query compiler</b> → <b>query optimizer</b>', 'الـ interactive query، وبعدها الـ <b>query compiler</b>، وبعده الـ <b>optimizer</b>']], ['Application programmers', ['host language program → <b>precompiler</b> → <b>DML compiler</b> → compiled transactions', 'برنامج بلغة زي Java، وبعده الـ <b>precompiler</b>، وبعده الـ <b>DML compiler</b>']], ['Parametric users', ['only the <b>parameters</b>: account number, amount', 'الـ <b>parameters</b> بس: رقم الحساب والمبلغ']]], { nohead: true })),

        pg(null, fig('db-modules', 'Pick a user, follow the road', 'اختار مستخدم وامشي وراه')),

        pg(null,
          html`<${Interview} title=${t('The Runtime Database Processor', 'الـ Runtime Database Processor')} sub=${t('The busiest module speaks (our interview)', 'أكتر جزء مشغول بيتكلم (المقابلة من عندنا)')} lines=${A ? [['إحنا', 'إنت بتنفذ إيه بالظبط؟'], ['هو', 'تلات حاجات: أوامر الـ DBA الخاصة، وخطط الـ queries، والـ canned transactions بالـ parameters بتاعتها. وبدير نقل البيانات كمان، زي الـ <b>buffers في الـ main memory</b>.'], ['إحنا', 'ومين اللي بيروح للـ disk؟'], ['هو', 'الـ <b>stored data manager</b>. بيستخدم الـ operating system في القراية والكتابة <b>بين الـ disk والـ main memory</b>.'], ['إحنا', 'ولو اتنين اشتغلوا مع بعض أو النور قطع؟'], ['هو', 'الـ <b>concurrency control والـ backup and recovery</b> داخلين في شغلي عشان الـ transactions.']] : [['We', 'What exactly do you execute?'], ['It', 'Three things: the privileged commands, the executable query plans, and the canned transactions with runtime parameters. I also handle data transfer, such as management of <b>buffers in main memory</b>.'], ['We', 'Who goes to the disk?'], ['It', 'The <b>stored data manager</b>. It uses basic operating system services for input/output <b>between the disk and main memory</b>.'], ['We', 'And if two work at once, or the power fails?'], ['It', '<b>Concurrency control and backup and recovery systems</b> are integrated into me, for transaction management.']]} />`,
          grow(), small('The DBMS also interacts with the <b>operating system</b>, with <b>compilers</b>, and through the <b>network</b> with servers and client programs on other machines.', 'والـ DBMS بيتعامل كمان مع الـ <b>operating system</b>، ومع الـ <b>compilers</b>، ومع برامج على أجهزة تانية عن طريق الـ <b>network</b>.')),

        pg(t('Utilities and tools', 'الـ utilities والأدوات'),
          h1('Four utilities for the DBA', 'أربع utilities للـ DBA'),
          tb('112px 1fr', [['1. Loading', ['load <b>existing data files</b> into the database; the utility reformats the data to the target structure', 'تحميل <b>ملفات بيانات موجودة</b> جوه الـ database، والأداة بتظبط الشكل لوحدها']], ['2. Backup', ['creates a <b>backup copy</b>. <b>Incremental:</b> only changes since the previous backup', 'بتعمل <b>نسخة احتياطي</b>. والـ <b>incremental</b> بيسجل التغييرات من بعد آخر backup بس']], ['3. Database storage reorganization', ['reorganize files into different <b>file organizations</b>, for performance', 'إعادة ترتيب الملفات في <b>file organizations</b> مختلفة عشان الأداء']], ['4. Performance monitoring', ['monitors usage and provides <b>statistics to the DBA</b>', 'بتراقب الاستخدام وتدي <b>إحصائيات للـ DBA</b>']]], { nohead: true }),
          small('The DBA uses the statistics in decisions such as whether or not to reorganize files.', 'والـ DBA بيقرر من الإحصائيات دي مثلًا يعيد ترتيب الملفات ولا لأ.'),
          hand('"Describe the database system utilities" is on the revision sheet.', 'السؤال عن الـ utilities موجود في شيت المراجعة.')),

        pg(null,
          h2('Why incremental?', 'ليه incremental؟'),
          html`<${Backups} />`,
          grow(),
          brain('After six days: how much space did the incremental way save?', 'بعد ست أيام: الـ incremental وفّر قد إيه؟'),
          html`<${K.Reveal} id="r-bk">${small('1200 − 30 = <b>1170 GB</b>. The price: it is <b>more complex</b>.', 'الناتج: <bdi dir="ltr">1200 − 30 = 1170 GB</bdi>. والتمن إنه <b>أعقد</b>.')}</${K.Reveal}>`),

        pg(null,
          h2('Tools, environments, communications', 'الأدوات والبيئات والاتصالات'),
          def('<b>Data dictionary (data repository) system:</b> stores <b>usage standards, application descriptions, and user information</b>. Accessed mainly by <b>users</b> rather than by the DBMS.', 'الـ <b>data dictionary أو data repository</b>: بيخزن <b>قواعد الاستخدام ووصف التطبيقات ومعلومات المستخدمين</b>. واللي بيدخل عليه أساسًا <b>المستخدمين</b> مش الـ DBMS.'),
          def('<b>Application development environments:</b> for database design, GUI development, querying and updating, and application program development.', 'الـ <b>application development environments</b>: بيئة لتصميم الـ database والـ GUI والـ queries والبرامج.'),
          def('<b>Communications software:</b> allows users at <b>locations remote</b> from the database system site to access it through terminals, workstations, or personal computers.', 'الـ <b>communications software</b>: بيخلي الناس اللي <b>في أماكن بعيدة</b> يوصلوا للـ database من أجهزتهم.'),
          grow(), hand('‡ Slide 16 loses the word "users" in the first line.', '‡ سلايد 16 وقعت منها كلمة users في أول سطر.')),

        pg(t('Centralized architecture', 'الـ centralized architecture'),
          h1('One machine does it all', 'جهاز واحد بيعمل كله'),
          ol(['All <b>DBMS functionality, application program execution, and user interface processing</b> are carried out on <b>one machine</b> (mainframe computers).', 'As <b>prices of hardware declined</b>, most users replaced their terminals with <b>PCs and workstations</b>.', 'Gradually, DBMS systems started to <b>exploit the available processing power at the user side</b>, which led to <b>client/server DBMS architectures</b>.'],
            ['<b>كل حاجة على جهاز واحد</b> (mainframe): شغل الـ DBMS، وتشغيل البرامج، ومعالجة الـ user interface.', 'لما <b>أسعار الـ hardware نزلت</b>، المستخدمين بدّلوا الـ terminals بـ <b>PCs و workstations</b>.', 'واحدة واحدة الـ DBMS بدأ <b>يستغل قوة أجهزة المستخدمين</b>، وده وصّلنا للـ <b>client/server</b>.']),
          def('<b>Terminal:</b> only displays; it has no processing of its own for the application.', 'الـ <b>terminal</b>: بيعرض بس، ومش بيشغّل البرنامج عنده.'),
          grow(),
          say('table', 'I am a terminal. I show letters. Thinking is not my department.', 'أنا terminal. بعرض حروف. التفكير مش شغلتي.')),

        pg(null,
          h2('Draw it: slide 18', 'ارسمها: سلايد 18'),
          pre(['Terminal   Terminal   Terminal', '    ↕          ↕          ↕', '──────────── Network ──────────', '               ↕', 'ONE COMPUTER', ' Software: application programs,', '   terminal display control,', '   text editors, DBMS, compilers', ' Operating system', ' Hardware: CPU, memory, disk,', '   I/O devices (printers,', '   tape drives)']),
          small('The slide calls it "a physical centralized architecture". The hardware is joined by controllers on a <b>system bus</b>.', 'السلايد مسمياها <bdi dir="ltr">"a physical centralized architecture"</bdi>. والـ hardware متوصل بـ controllers على <b>system bus</b>.')),

        pg(null, wq('w-cen', 'Midterms 2022/2023 (CS123 A, CS206 A)', 'The Centralized DBMSs Architecture', ['All DBMS functionality, application program execution, and user interface processing are carried out on <b>one machine</b>.', 'As prices of hardware declined, most users replaced their terminals with PCs and workstations.', 'DBMS systems started to exploit the processing power at the user side, which led to client/server architectures.', 'Drawing: terminals ↔ network ↔ one computer.'], 'تلات نقط ورسمة.')),

        pg(t('Client/server', 'الـ client/server'),
          h1('Everybody has one job', 'كل واحد له شغلانة'),
          small('<b>Idea:</b> specialized <b>servers with specific functionalities</b>, and many <b>client machines</b> that use them through a network.', '<b>الفكرة</b>: <b>servers كل واحد له وظيفة محددة</b>، و <b>clients</b> كتير بيستخدموهم عن طريق network.'),
          tb('104px 1fr', [['File server', ['<b>maintains the files</b> of the client machines', '<b>بيحتفظ بملفات</b> أجهزة الـ clients']], ['Printer server', ['connected to various printers; <b>all print requests</b> are forwarded to it', 'متوصل بطابعات، و<b>كل طلبات الطباعة</b> بتروحله']], ['Web or e-mail servers', ['Web pages, e-mail', 'صفحات ويب وإيميل']], ['Database servers', ['named in the model answers', 'زوّدتها إجابات الدكاترة النموذجية']]], { nohead: true }),
          small('<b>Client machines</b> give the user: (1) <b>appropriate interfaces</b> to utilize these servers; (2) <b>local processing power</b> to run local applications.', 'الـ <b>client machines</b> بتدي المستخدم حاجتين: <b>interfaces مناسبة</b> يستخدم بيها الـ servers، و<b>قوة معالجة عنده</b> لبرامجه المحلية.')),

        pg(null,
          h2('Two definitions, two figures', 'تعريفين ورسمتين'),
          def('<b>Client:</b> a user machine that provides <b>user interface capabilities and local processing</b> (forms- or menu-based GUIs).', 'الـ <b>client</b>: جهاز المستخدم، بيوفر <b>الـ user interface ومعالجة محلية</b> (GUI فيها forms أو menus).'),
          def('<b>Server:</b> a system containing <b>both hardware and software</b> that <b>provides services to the client machines</b>: file access, printing, archiving, database access.', 'الـ <b>server</b>: سيستم فيه <b>hardware و software</b> و<b>بيقدم خدمات للـ clients</b>: ملفات وطباعة وأرشفة و database.'),
          small('<b>Slide 20:</b>', '<b>سلايد 20</b>:'),
          two(['Logical two-tier', 'Clients on one side of a network; print server, file server and DBMS server on the other.', 'الـ clients في ناحية من الـ network، والـ print والـ file والـ DBMS server في التانية.'], ['Physical two-tier', 'Sites: a diskless client, a client with disk, a server, and one site that is both.', 'مواقع: client من غير disk، و client بـ disk، و server، وموقع هو الاتنين مع بعض.']),
          grow(), hand('One machine can be server and client together.', 'ممكن نفس الجهاز يبقى server و client مع بعض.')),

        pg(null, wq('w-cs', 'Midterms 2022/2023 (CS123 B, CS206 B)', 'The Client Server Architecture', ['<b>Idea:</b> specialized servers with specific functionalities, used by many client machines through a network.', '<b>Servers:</b> file server, printer server, Web servers or e-mail servers, database servers.', '<b>Client:</b> a user machine that provides user interface capabilities and local processing.', '<b>Server:</b> a system containing both hardware and software that provides services to the client machines.'], 'الفكرة، وبعدها أنواع الـ servers، وبعدها تعريف الـ client والـ server.')),

        pg(t('Two-tier', 'الـ two-tier'),
          h1('Two-tier: split the work', 'الـ two-tier: قسّم الشغل'),
          two(['Client', '<b>User interface programs and application programs</b>', '<b>برامج الـ user interface والـ application programs</b>'], ['Server', '<b>Query and transaction functionality related to SQL processing</b>', '<b>الـ queries والـ transactions</b> الخاصة بالـ SQL']),
          small('Once the <b>connection</b> is created, the client program can communicate with the DBMS.', 'لما الـ <b>connection</b> يتعمل، برنامج الـ client يقدر يكلم الـ DBMS.'),
          def('<b>Open Database Connectivity (ODBC):</b> provides an <b>application programming interface (API)</b> that allows <b>client-side programs to call the DBMS</b>. Both machines must have the necessary software installed.', 'الـ <b>ODBC</b>: بتوفر <b>API</b> بتخلي <b>برامج الـ client تنادي الـ DBMS</b>. ولازم الـ software المطلوب يكون متسطب على الجهازين.'),
          def('<b>JDBC:</b> allows <b>Java client programs</b> to access one or more DBMSs through a <b>standard interface</b> (used in Lecture 8).', 'الـ <b>JDBC</b>: بتخلي <b>برامج Java</b> توصل لـ DBMS أو أكتر عن طريق <b>interface موحد</b> (هنستخدمها في محاضرة 8).')),

        pg(null, fig('db-two-tier', 'Where does the work happen?', 'الشغل بيحصل فين؟')),

        pg(null, wq('w-2t', 'Final 2022/2023 (2nd term), midterms 2020/2021 B, 2021/2022 A', 'Describe the Two-Tier Client/Server Architectures for DBMS.', ['<b>Server handles:</b> query and transaction functionality related to SQL processing.', '<b>Client handles:</b> user interface programs and application programs. Once the connection is created, it can communicate with the DBMS.', '<b>ODBC:</b> an API that allows client-side programs to call the DBMS.', '<b>JDBC:</b> Java client programs access one or more DBMSs through a standard interface.', 'Drawing: Client (UI + applications) ↔ network ↔ Server (DBMS + database).'], 'مين عليه إيه، وبعدها ODBC و JDBC، وبعدها الرسمة.')),

        pg(t('Three-tier and n-tier', 'الـ three-tier والـ n-tier'),
          h1('Three-tier: a guard in the middle', 'الـ three-tier: حارس في النص'),
          small('The change: an <b>application server or Web server</b> is an <b>intermediate layer between the client and the database server</b>. It <b>runs application programs and stores business rules</b>.', 'الجديد: <b>application server أو web server</b> وهو <b>طبقة في النص بين الـ client والـ database server</b>. <b>بيشغّل البرامج وبيخزن الـ business rules</b>.'),
          ol(['<b>Presentation layer</b> (client): <b>displays information to the user and allows data entry</b>.', '<b>Business logic layer</b> (middle): <b>handles intermediate rules and constraints</b> before data is passed up to the user or down to the DBMS.', '<b>Database services layer</b> (bottom, database server): <b>includes all data management services</b>.'],
            ['الـ <b>presentation layer</b> (عند الـ client): <b>بتعرض المعلومات وبتستقبل إدخال البيانات</b>.', 'الـ <b>business logic layer</b> (في النص): <b>بتطبق القواعد والقيود</b> قبل ما البيانات تطلع للمستخدم أو تنزل للـ DBMS.', 'الـ <b>database services layer</b> (تحت): <b>فيها كل خدمات إدارة البيانات</b>.']),
          watch('Slide 23 is titled "Two-tier" but already describes the application server and n-tier. That belongs to your <b>three-tier</b> answer.', 'سلايد 23 عنوانها Two-tier بس بتتكلم عن الـ application server والـ n-tier. ده يتكتب في إجابة الـ <b>three-tier</b>.')),

        pg(null, fig('db-three-tier', 'The results page', 'صفحة النتيجة')),

        pg(null,
          h2('The names, and more tiers', 'الأسامي، وطبقات أكتر'),
          tb('1fr 1.2fr 1fr', [['Tier', 'Common names (slide 24)', 'Layer'], ['Client', 'GUI, Web interface', 'Presentation'], ['Application or Web server', 'Application programs, Web pages', 'Business logic'], ['Database server', 'Database management system', 'Database services']], { ltr: true }),
          small('As a <b>Web server</b>, the middle layer <b>retrieves query results from the database server and formats them into dynamic Web pages</b>, viewed by the Web browser at the client side.', 'لو الطبقة اللي في النص <b>web server</b>، <b>بتجيب نتايج الـ queries من الـ database server وتعملها صفحات ويب ديناميكية</b> تتشاف في الـ browser.'),
          def('<b>N-tier:</b> <b>divide the layers between the user and the stored data further into finer components</b>.', 'الـ <b>n-tier</b>: <b>نقسم الطبقات اللي بين المستخدم والبيانات لأجزاء أصغر</b>.'),
          small('The doctors\' model answer starts: <b>"The three tiers are: user interface, application rules, and data access."</b>', 'إجابة الدكاترة النموذجية بتبدأ كده:<span class="ltr">"The three tiers are: user interface, application rules, and data access."</span>')),

        pg(null, wq('w-3t', 'Finals 2021/2022, 2022/2023 (1st term); midterms 2020/2021 A, 2021/2022 B', 'Describe the Three-Tier Architectures for Web Applications.', ['The three tiers are: user interface, application rules, and data access.', '<b>Presentation layer</b> (client): displays information to the user and allows data entry.', '<b>Business logic layer</b> (application or Web server): handles intermediate rules and constraints before data is passed up to the user or down to the DBMS; formats query results into dynamic Web pages.', '<b>Database services layer</b> (database server): includes all data management services.', 'Drawing: Client ↔ Application or Web server ↔ Database server.'], 'جه في <b>أربع امتحانات</b>. ابدأ بجملة الدكاترة وارسم التلات مربعات.')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Two-Tier and Three-Tier', 'الليلة: الـ Two-Tier والـ Three-Tier')} />`,
          html`<${Chat} names=${['Two-Tier', 'Three-Tier']} lines=${A ? [[0, 'أنا بسيط: client و server، وخلصنا.'], [1, 'والـ business rules فين؟'], [0, 'جوه الـ application programs، على جهاز كل client.'], [1, 'عندي أنا في <b>مكان واحد في النص</b>.'], [0, 'بس بـ ODBC بكلم الـ DBMS على طول.'], [1, 'والـ client بتاعي ممكن يبقى <b>browser</b> بس.'], [0, 'والـ database عندي وعندك على الـ server.'], [1, 'في دي متفقين. <b>إدارة البيانات تحت</b> دايمًا.']] : [[0, 'I am simple: a client, a server, done.'], [1, 'And where are the business rules?'], [0, 'In the application programs, on every client.'], [1, 'Mine are in <b>one place, in the middle</b>.'], [0, 'With ODBC I call the DBMS directly.'], [1, 'And my client can be just a <b>Web browser</b>.'], [0, 'We both keep the database on a server.'], [1, 'There we agree. <b>Data management is at the bottom.</b>']]} />`),

        pg(null, pencil(t('Client, middle or database?', 'فوق ولا في النص ولا تحت؟'), 'Three-tier. C = client, M = middle, D = database server.', 'في الـ three-tier: اختار C للـ client و M للنص و D للـ database server.'),
          html`<${Sort} id="s-3t" bins=${[['C', 'Client'], ['M', t('Middle', 'النص')], ['D', 'Database server']]} items=${[[t('Allows data entry', 'بيستقبل إدخال البيانات'), 0], [t('Stores business rules', 'بيخزن الـ business rules'), 1], [t('Runs the query', 'بينفذ الـ query'), 2], [t('Makes dynamic Web pages', 'بيعمل صفحات ويب ديناميكية'), 1], [t('Displays information', 'بيعرض المعلومات'), 0], [t('All data management services', 'كل خدمات إدارة البيانات'), 2]]} />`),

        pg(t('Exam corner', 'ركن الامتحان'),
          watch('<b>Three-schema</b> is not <b>three-tier</b>. Schemas are levels of <b>description</b> of the data. Tiers divide the <b>software</b> between client, middle and database server.', 'الـ <b>three-schema</b> غير الـ <b>three-tier</b>. الـ schemas مستويات <b>وصف</b> للبيانات. والـ tiers تقسيم <b>للـ software</b> بين client ونص و database server.'),
          K.html`${[['y1', 'Differentiate between DDL and DML (book).', '<b>DDL</b> defines the schemas (CREATE TABLE). <b>DML</b> retrieves, inserts, deletes, modifies the data (SELECT, INSERT).', 'الـ <b>DDL</b> بتعرّف الـ schemas، والـ <b>DML</b> بتشتغل على البيانات نفسها.'], ['y2', 'Schema or state: which one changes every day?', 'The <b>state</b>. The schema is not expected to change frequently.', 'الـ <b>state</b>. أما الـ schema فمش متوقع تتغير كتير.'], ['y3', 'What changes when a level changes?', '<b>Only the mapping</b> between the two levels.', '<b>الـ mapping بس</b> اللي بين المستويين.'], ['y4', 'Name the four utilities.', 'Loading, backup, storage reorganization, performance monitoring.', 'الأربعة هم: loading و backup و storage reorganization و performance monitoring.']].map(([id, q, e, a]) => html`<div key=${id}>${check(id, q, e, a)}</div>`)}`),

        pg(null, pq('p-idx', /DBA creates an index/)),
        pg(null, pq('p-cen', /In a centralized DBMS architecture/)),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ data models تلاتة: conceptual و representational و physical.', 'الـ <b>schema</b> هي الوصف، والـ <b>state</b> هي بيانات اللحظة دي.', 'المستويات تلاتة: external و conceptual و internal، وبينهم <b>اتنين mappings</b>.', 'الـ <b>logical</b> independence بتحمي البرامج من تغيير الـ conceptual، والـ <b>physical</b> بتحمي الـ conceptual من تغيير الـ internal.', 'الـ DDL بتعرّف، والـ DML بتشتغل. والـ high-level مجموعة مرة واحدة، والـ low-level واحد واحد.', 'الـ interfaces <b>سبعة</b>، والـ utilities <b>أربعة</b>.', 'الـ centralized جهاز واحد، والـ two-tier جهازين، والـ three-tier فيها طبقة في النص للـ business rules.'] : ['Data models: conceptual, representational, physical.', '<b>Schema</b> = the description. <b>State</b> = the data at this moment.', 'Three levels: external, conceptual, internal, with <b>two mappings</b> between them.', '<b>Logical</b> independence protects programs from conceptual changes; <b>physical</b> protects the conceptual schema from internal changes.', 'DDL defines; DML manipulates. High-level: set-at-a-time. Low-level: record-at-a-time.', '<b>Seven</b> interfaces, <b>four</b> utilities.', 'Centralized: one machine. Two-tier: client and server. Three-tier: a middle layer with the business rules.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Calm above. Well done.', 'الهدوء فوق. برافو عليك.')}</${H1}>
            <${P}>${t('Now change your state: from "read it" to "know it".', 'دلوقتي غيّر الـ state بتاعتك من "قريت" لـ "فاهم".')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
