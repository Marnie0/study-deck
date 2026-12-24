// Head First chapter for Introduction to Database Lecture 10 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Schema refinement and normal forms: redundancy and its four problems, functional dependencies, the anomalies on Hourly_Emps, decomposition and its problems, lossless join,
// 1NF and its three ways, FFD and 2NF, 3NF, the full example, a method for any question, BCNF. Every fact comes from the lecture's notes (‡ = not on the slides); analogies marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-db10')) {
    const s = document.createElement('style'); s.id = 'hf-css-db10';
    s.textContent = `
.hfb .hf-db10-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db10-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-db10-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-db10-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-db10-tb > span.hi{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; }
.hfb .hf-db10-tb > span.no{ background:color-mix(in srgb, var(--hf-red) 16%, var(--paper)); color:var(--hf-red); font-weight:700; }
.hf-ar .hf-db10-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db10-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db10-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-db10-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-db10-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-db10-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db10-two p, .hf-ar .hf-db10-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db10-ol{ list-style:none; margin:0; padding:0; display:grid; gap:5px; counter-reset:d; }
.hfb .hf-db10-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:d; }
.hfb .hf-db10-ol li::before{ content:counter(d); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-db10-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; font-family:"IBM Plex Sans Arabic", var(--body); } .hf-ar .hf-db10-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-db10-svg{ display:block; width:100%; max-width:300px; height:auto; margin:0 auto; } .hfb .hf-db10-svg text{ fill:var(--ink); font:700 14px var(--body); }
.hfb .hf-db10-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-db10-btns{ display:flex; gap:5px; align-items:center; } .hfb .hf-db10-btns b{ width:34px; font:800 14px/1 var(--mono); color:var(--hf-k); }
.hfb .hf-db10-btns button{ flex:1 1 0; min-width:0; font:700 13.5px/1.1 var(--body); min-height:34px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-db10-btns button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-db10-fb{ margin:0; font-size:13.5px; line-height:1.4; min-height:58px; padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); color:var(--ink); }
.hf-ar .hf-db10-fb{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-db10-f{ display:block; direction:ltr; unicode-bidi:isolate; text-align:left; font:600 13px/1.5 var(--mono); background:var(--hf-grey); border-left:3px solid var(--hf-k); padding:5px 8px; color:var(--ink); }
`;
    document.head.appendChild(s);
  }

  // is this a valid decomposition of R(A, B, C, D)? Build two pieces and the two conditions of the definition are checked
  const ATT = ['A', 'B', 'C', 'D'];
  function SplitGame() {
    const ar = useAr(), [v, setV] = H.K.useSlot('split', { a: ['A', 'B'], b: ['B', 'C'] }), tog = (k, c) => setV(Object.assign({}, v, { [k]: v[k].includes(c) ? v[k].filter(x => x !== c) : ATT.filter(x => x === c || v[k].includes(x)) }));
    const lost = ATT.filter(c => !v.a.includes(c) && !v.b.includes(c)), full = v.a.length === 4 || v.b.length === 4, empty = !v.a.length || !v.b.length, common = v.a.filter(c => v.b.includes(c)), ok = !lost.length && !full && !empty, B = s => '<bdi dir="ltr">' + s + '</bdi>';
    const msg = empty ? ['A relation needs at least one attribute.', 'الجدول لازم يكون فيه عمود واحد على الأقل.'] : full ? ['<b>Not valid.</b> One piece still has all the attributes of R. Each piece must be a <b>proper subset</b>.', '<b>مش تقسيم.</b> فيه جدول لسه فيه كل أعمدة R، والمفروض كل جدول ياخد <b>جزء بس</b>.']
      : lost.length ? [`<b>Not valid.</b> ${lost.join(', ')} disappeared. Every attribute of R must appear somewhere.`, `<b>مش تقسيم.</b> ضاع مننا ${B(lost.join(', '))}، وكل عمود في R لازم يظهر في مكان.`]
        : [`<b>Valid decomposition.</b> ` + (common.length ? `Common: ${common.join(', ')}. It is lossless only if that is a key of one piece ‡.` : 'But nothing is common, so there is no column to join on ‡.'), '<b>تقسيم صح.</b> ' + (common.length ? `المشترك هو ${B(common.join(', '))}، ومش هيبقى lossless إلا لو ده key في واحد منهم ‡.` : 'بس مفيش عمود مشترك نعمل عليه join ‡.')];
    return html`<div className="hf-db10-game hf-in">${[['a', 'R1'], ['b', 'R2']].map(([k, n]) => html`<div key=${k} className="hf-db10-btns" dir="ltr" role="group" aria-label=${'Attributes of ' + n}><b>${n}</b>${ATT.map(c => html`<button key=${c} aria-pressed=${String(v[k].includes(c))} onClick=${() => tog(k, c)}>${c}</button>`)}</div>`)}
      <p className="hf-db10-fb" style=${{ borderColor: ok ? 'var(--ok)' : 'var(--hf-red)' }}>${H.K.T(ar ? msg[1] : msg[0])}</p></div>`;
  }

  H.chapters.db[10] = {
    title: 'Schema Refinement and Normal Forms', kicker: 'Chapter 10', run: 'normal forms',
    ar: { title: 'تحسين الـ Schema والـ Normal Forms', kicker: 'الفصل 10', run: 'الـ normal forms' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 10), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[10]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const OL = ({ items, ltr }) => html`<ol className="hf-db10-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // a table; look(r, c) may give 'hi' or 'no'. Data tables use ltr; keyed = first column coloured
      const TB = ({ cols, rows, head, ltr, keyed, look = () => '' }) => html`<div className="hf-db10-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : look(i, j) || (keyed && j === 0 ? 'k' : '')}>${T(String(c))}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-db10-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const F = (...l) => html`<div className="hf-db10-f hf-in">${l.map((s, i) => html`<div key=${i}>${s}</div>`)}</div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const examP = (id, re, sec) => page(html`<${Box} kind="exam">${mq(id, re)}</${Box}>`, sec);
      const pracP = (id, re, sec) => page(html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq(id, re)}</${Box}>`, sec);
      const EMP = [['Attishoo', 48, 8, 10, 40], ['Smiley', 22, 8, 10, 30], ['Smethurst', 35, 5, 7, 30], ['Guldu', 35, 5, 7, 32], ['Madayan', 35, 8, 10, 40]];
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You write your phone number on five papers. Then you change your number. How many papers must you edit? And what happens if you forget one?', 'كتبت رقم موبايلك في خمس ورقات، وبعدين غيّرت الرقم. هتعدّل كام ورقة؟ ولو نسيت واحدة إيه اللي هيحصل؟')}</${Box}>
          ${S('That is the whole chapter. <b>The same fact in many places</b> brings trouble, and the cure is to <b>split the table</b> in the right way.', 'هو ده الفصل كله. <b>نفس المعلومة في كذا مكان</b> بتجيب مشاكل، والعلاج إننا <b>نقسم الجدول</b> بالطريقة الصح.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not on the slides.', 'العلامة دي معناها: معلومة صح، بس مش في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">10</span><span className="t">${A ? html`الفصل العاشر<br/>Normal Forms` : html`Chapter ten<br/>Normal Forms`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Say It Once', 'قولها مرة واحدة')}</${H1}></div>
          <${Talk} who="table">${X('I store everything! Names, lots, ratings, wages, the wages again, and the wages again...', 'أنا بخزن كل حاجة! أسماء و ratings وأجور، والأجور تاني، والأجور تالت...')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('And if one of those wages changes?', 'ولو أجر واحد من دول اتغير؟')}</${Talk}>
          <${P}>${X('In this chapter: the <b>four problems</b> of redundancy, <b>functional dependencies</b>, <b>decomposition</b>, and the forms <b>1NF, 2NF, 3NF</b> and BCNF.', 'في الفصل ده: <b>مشاكل التكرار الأربعة</b>، والـ <b>functional dependencies</b>، والـ <b>decomposition</b>، والأشكال <b>‎1NF و ‎2NF و ‎3NF</b> و BCNF.')}</${P}>`, t('Redundancy', 'التكرار')),

        page(html`
          <${H1}>${t('Redundancy and its four problems', 'التكرار ومشاكله الأربعة')}</${H1}>
          <${Def}>${X('<b>Redundancy:</b> storing the same information <b>in more than one place within a database</b>. It is the root cause of the problems of this chapter.', 'الـ <b>redundancy</b>: نفس المعلومة متخزنة <b>في أكتر من مكان جوه الـ database</b>. وده أصل كل مشاكل الفصل.')}</${Def}>
          <${OL} items=${A ? ['الـ <b>redundant storage</b>: معلومات متخزنة كذا مرة، مساحة ضايعة.', 'الـ <b>update anomaly</b>: لو عدّلت نسخة واحدة يحصل تناقض، إلا لو عدّلت كل النسخ زيها.', 'الـ <b>insertion anomaly</b>: ممكن ما تعرفش تخزن معلومة إلا لو خزنت معاها معلومة تانية.', 'الـ <b>deletion anomaly</b>: ممكن ما تعرفش تمسح معلومة من غير ما تضيع معلومة تانية ‡.']
            : ['<b>Redundant storage:</b> some information is stored <b>repeatedly</b> (waste of space).', '<b>Update anomaly:</b> if one copy of such repeated data is updated, an <b>inconsistency</b> is created unless all copies are similarly updated.', '<b>Insertion anomaly:</b> it may not be possible to <b>store</b> some information unless some other information is stored as well.', '<b>Deletion anomaly:</b> it may not be possible to <b>delete</b> some information without losing some other information as well ‡.']} />
          <${Grow} />
          <${Hand}>${t('‡ The slide prints number 4 only as "anomalies". Write "deletion".', '‡ السلايد كاتبة الرابعة "anomalies" بس. اكتبها deletion.')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('q-red', /Redundancy is desired/)}</${Box}>
          <${Hand}>${t('The four problems are on the revision sheet. Learn them by name.', 'المشاكل الأربعة في شيت المراجعة. احفظها بأساميها.')}</${Hand}>`),

        page(html`
          <${H1}>${t('X tells you Y', 'لو عرفت X عرفت Y')}</${H1}>
          <${Def}>${X('<b>Functional dependency X → Y:</b> an <b>integrity constraint</b>. X <b>determines</b> Y: for a given value of X there is <b>only one</b> permissible value of Y.', 'الـ <b>functional dependency</b> (اختصارها FD): <b>integrity constraint</b> معناها إن X <b>بيحدد</b> Y. لكل قيمة في X فيه <b>قيمة واحدة بس</b> مسموحة في Y.<span class="ltr">X → Y</span>')}</${Def}>
          <${P}>${X('In other words: if two tuples have the <b>same X</b>, they must have the <b>same Y</b>.', 'بكلام تاني: لو صفين ليهم <b>نفس X</b> لازم يكون ليهم <b>نفس Y</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('Our analogy: tell me the car\'s plate number and I tell you its owner. One plate, one owner.', 'تشبيه من عندنا: قوللي نمرة العربية أقولك صاحبها. نمرة واحدة، صاحب واحد.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('And from the owner to the plate?', 'ومن صاحبها للنمرة؟')}</${Talk}>
          <${Talk} who="dev">${X('No. He may have three cars. The arrow has <b>one direction</b>.', 'لأ. ممكن يكون عنده تلات عربيات. السهم له <b>اتجاه واحد</b>.')}</${Talk}>`, t('Functional dependency', 'الـ FD')),

        page(html`
          <${H2}>${t('The table of this chapter', 'جدول الفصل ده')}</${H2}>
          ${F('Hourly_Emps(ssn, name, lot,', '  rating, hourly_wages, hours_worked)')}
          <${TB} ltr=${true} head=${true} cols="102px 76px 28px 46px 42px 1fr" rows=${[['ssn', 'name', 'lot', 'rating', 'wage', 'hrs'], ...['123-22-3666', '231-31-5368', '131-24-3650', '434-26-3751', '612-67-4134'].map((s, i) => [s, ...EMP[i]])]} look=${(r, c) => r > 0 && (c === 3 || c === 4) ? 'hi' : ''} />
          <${UL} items=${A ? ['الـ <b>key</b> هو <b>ssn</b>.', 'وكمان الـ <b>rating بيحدد أجر الساعة</b>: رقم 8 أجره 10، ورقم 5 أجره 7.<span class="ltr">rating → hourly_wages</span>', 'معلومة "8 أجرها 10" متخزنة <b>تلات</b> مرات، ومعلومة "5 أجرها 7" <b>مرتين</b>.'] : ['The <b>key</b> is <b>ssn</b>.', 'In addition, <b>rating → hourly_wages</b>: rating 8 gives 10 and rating 5 gives 7.', 'The fact "rating 8 has wage 10" is stored <b>three</b> times, "rating 5 has wage 7" <b>two</b> times.']} />
          <${Grow} />
          <${Hand}>${t('This one arrow is the reason for all the trouble.', 'السهم ده هو سبب المشاكل كلها.')}</${Hand}>`, t('Hourly_Emps', 'جدول Hourly_Emps')),

        page(html`<${Fig} name="db-fd-test" head=${t('Test any arrow on the real table', 'جرّب أي سهم على الجدول')} />`),

        page(html`
          <${H2}>${t('What a table can and cannot tell you', 'الجدول يقدر يقولك إيه؟')}</${H2}>
          <${Two} a=${[t('It can break an FD', 'يقدر يكسر FD'), t('Same X and different Y in two tuples: the FD is <b>false</b>.', 'صفين ليهم نفس X وقيمتين مختلفتين في Y: يبقى الـ FD <b>غلط</b>.')]} b=${[t('It cannot prove one ‡', 'ما يقدرش يثبتها ‡'), t('An FD is about the <b>meaning</b> of the data. It must hold in <b>every</b> instance.', 'الـ FD قاعدة عن <b>معنى</b> الداتا، ولازم تتحقق <b>دايمًا</b>.')]} />
          <${Def}>${X('<b>Trivial FD ‡:</b> Y is <b>part of X</b>, for example (SSN, Pno) → SSN. Always true, tells us nothing new.', 'الـ <b>trivial FD</b> ‡: لما Y تكون <b>جزء من X</b>. صح دايمًا ومش بتقول حاجة جديدة.<span class="ltr">(SSN, Pno) → SSN</span>')}</${Def}>
          <${Grow} />
          <${Talk} who="table">${X('In my five rows nobody shares a name. So name → ssn?', 'في الخمس صفوف بتوعي مفيش اسمين زي بعض. يبقى الاسم بيحدد الـ ssn؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Today. Tomorrow we hire a second Smiley.', 'النهارده بس. بكرة هنعيّن Smiley تاني.')}</${Talk}>`),


        page(html`
          <${H1}>${t('The problems, on the real table', 'المشاكل على الجدول الحقيقي')}</${H1}>
          <${TB} cols=${A ? '92px 1fr' : '92px 1fr'} keyed=${true} rows=${[[L('Redundant storage'), t('The pair rating 8, wage 10 is repeated <b>three</b> times.', 'العلاقة بين rating رقم 8 والأجر 10 مكررة <b>تلات</b> مرات.')], [L('Update anomaly'), t('Change the wage of Attishoo, forget Smiley: rating 8 has <b>two wages</b>.', 'غيّرت أجر Attishoo ونسيت Smiley: الـ rating رقم 8 بقى له <b>أجرين</b>.')], [L('Insertion anomaly'), t('We cannot insert an employee unless we know the wage of the rating. And we cannot record the wage of a <b>new rating</b> until an employee has it.', 'ما تقدرش تضيف موظف إلا لو عارف أجر الـ rating بتاعه. وما تقدرش تسجل أجر <b>rating جديد</b> قبل ما يبقى فيه موظف عليه.')], [L('Deletion anomaly'), t('Delete Smethurst and Guldu (all of rating 5) and nobody knows any more that <b>rating 5 is paid 7</b>.', 'امسح Smethurst و Guldu (كل اللي على 5) تضيع معلومة إن <b>rating رقم 5 أجره 7</b>.')]]} />
          <${Grow} />
          <${Talk} who="mgr">${X('I only wanted to delete two people. Why did a salary rule disappear?', 'أنا كنت عايز أمسح اتنين بس. قاعدة الأجور راحت فين؟')}</${Talk}>`, t('The anomalies', 'الـ anomalies')),

        page(html`<${Fig} name="db-anomalies" head=${t('Do it yourself: one table, then two', 'جرّب بنفسك: جدول واحد وبعدين اتنين')} />`),

        page(html`
          <${H2}>${t('Can NULL save us? (book)', 'الـ NULL ينقذنا؟ (من الكتاب)')}</${H2}>
          <${TB} cols="118px 1fr" keyed=${true} rows=${[[L('Redundant storage'), t('No', 'لأ')], [L('Update'), t('No', 'لأ')], [L('Insertion'), t('<b>Partly:</b> a new employee can be stored with a NULL wage. But a wage without an employee needs ssn = NULL, and a primary key cannot be NULL.', '<b>جزئيًا:</b> تضيف موظف وتسيب أجره NULL. لكن أجر من غير موظف محتاج الـ ssn يبقى NULL، والـ primary key ممنوع يكون NULL.')], [L('Deletion'), t('No, for the same reason.', 'لأ، ولنفس السبب.')]]} />
          <${P}>${X('So NULL is <b>not a general solution</b>.', 'يعني الـ NULL <b>مش حل عام</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('Then what is?', 'أومال إيه الحل؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Cut me. In the right place, please.', 'اقسمني. بس من المكان الصح لو سمحت.')}</${Talk}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Name the problem', 'سمّي المشكلة')}>${S('Scenes: ours. S = storage, U = update, I = insertion, D = deletion.', 'المواقف من عندنا. S للـ storage و U للـ update و I للـ insertion و D للـ deletion.')}</${Box}>
          <${Sort} id="s1" bins=${[['S', 'Storage'], ['U', 'Update'], ['I', 'Insertion'], ['D', 'Deletion']]} items=${A ? [['عنوان القسم مكتوب مع كل طالب فيه', 0], ['العنوان اتغير عند طالب واحد بس', 1], ['قسم جديد من غير طلبة ومش عارفين نسجل عنوانه', 2], ['آخر طالب في القسم اتمسح ومعاه عنوان القسم', 3], ['نفس الكورس ظاهر بسعرين مختلفين', 1], ['ما ينفعش تخزن سعر منتج قبل أول بيعة', 2]] : [['The same address, once per student', 0], ['Address changed for one student only', 1], ['No students yet, so no address stored', 2], ['Last student deleted, address gone', 3], ['One course, two different prices', 1], ['No price before the first sale', 2]]} />`),
        pracP('p-insert', /new rating 10/),
        page(html`
          <${H1}>${t('The cure: decompose', 'العلاج: اقسم الجدول')}</${H1}>
          <${Def}>${X('<b>The essential idea:</b> many problems arising from redundancy can be addressed by replacing a relation with a collection of <b>smaller relations</b>.', '<b>الفكرة الأساسية:</b> مشاكل كتير من بتوع التكرار بتتحل لما نستبدل الجدول بمجموعة <b>جداول أصغر</b>.')}</${Def}>
          ${S('The arrow <b>rating → hourly_wages</b> gets a relation of its own, and rating stays behind as the link:', 'الـ FD بتاعة الأجر تاخد جدول لوحدها، والـ rating يفضل في الأول عشان يربطهم:')}
          ${F('Hourly_Emps2(ssn, name, lot, rating,', '             hours_worked)   key: ssn', 'Wages(rating, hourly_wages) key: rating')}
          <div dir="ltr" style=${{ display: 'grid', gridTemplateColumns: '1fr 104px', gap: '10px', alignItems: 'start' }}>
          <${TB} ltr=${true} head=${true} cols="1fr 32px 50px 44px" rows=${[['name', 'lot', 'rating', 'hours'], ...EMP.map(e => [e[0], e[1], e[2], e[4]])]} look=${(r, c) => r > 0 && c === 2 ? 'hi' : ''} />
          <${TB} ltr=${true} head=${true} cols="1fr 1fr" rows=${[['rating', 'wage'], [8, 10], [5, 7]]} look=${(r, c) => r > 0 && c === 0 ? 'hi' : ''} /></div>
          <${Grow} />
          <${Hand}>${t('(ssn is hidden here to save room.)', '(عمود ssn مش ظاهر هنا عشان المساحة.)')}</${Hand}>`, t('The solution', 'الحل')),

        page(html`
          <${H2}>${t('Now try to break it', 'جرّب تكسره دلوقتي')}</${H2}>
          <${OL} items=${A ? ['الـ <b>insertion</b>: سجّل أجر أي rating بصف في Wages، <b>حتى لو مفيش موظف</b> عليه.', 'الـ <b>update</b>: تغيير الأجر يعني تعديل <b>صف واحد</b> في Wages. أسرع، ومفيش تناقض.', 'الـ <b>deletion</b>: امسح Smethurst و Guldu، والصف <bdi dir="ltr">(5, 7)</bdi> لسه في Wages.'] : ['<b>Insertion:</b> record the wage of any rating by adding a tuple to Wages, <b>even if no employee</b> has that rating.', '<b>Update:</b> changing a wage means updating a <b>single</b> Wages tuple. More efficient than updating several tuples, and no inconsistency is possible.', '<b>Deletion:</b> delete Smethurst and Guldu: <b>(5, 7)</b> is still in Wages.']} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-upd', /wage of rating 8 changes from 10 to 12/)}</${Box}>`),

        page(html`
          <${H1}>${t('Decomposition, officially', 'الـ decomposition رسمي')}</${H1}>
          <${Def}>${X('Suppose R contains attributes A1 ... An. A <b>decomposition</b> of R consists of replacing R by <b>two or more relations</b> such that:', 'عندنا جدول R فيه أعمدة كتير. الـ <b>decomposition</b> إنك تستبدله <b>بجدولين أو أكتر</b> بشرطين:')}</${Def}>
          <${OL} items=${A ? ['كل جدول جديد فيه <b>جزء بس</b> من أعمدة R، يعني <b>proper subset</b>.', '<b>كل عمود في R</b> لازم يظهر في واحد من الجداول الجديدة.'] : ['each new relation scheme contains a <b>proper subset</b> of the attributes of R;', '<b>every attribute of R</b> appears as an attribute of one of the new relations.']} />
          ${S('We then store instances of the new schemes <b>instead of</b> instances of R. For example ABCD becomes AB and BCD, or ACD and ABD.', 'وبعدها بنخزن الجداول الجديدة <b>بدل</b> R. مثلًا ABCD يبقى AB و BCD، أو ACD و ABD.')}
          <${H3}>${t('Build one for R(A, B, C, D)', 'اعمل واحد للجدول R بأعمدته الأربعة')}</${H3}>
          <${SplitGame} />`, t('Decomposition', 'الـ decomposition')),

        page(html`
          <${H2}>${t('How do we find where to cut?', 'نعرف منين نقطع فين؟')}</${H2}>
          <${P}>${X('<b>Integrity constraints</b>, in particular <b>functional dependencies</b>, identify the schemas with such problems and suggest the refinement. The full process of reaching good relations is called <b>normalization</b>.', 'الـ <b>integrity constraints</b>، وبالذات الـ <b>FDs</b>، بتوضح الـ schema اللي فيها مشاكل وبتقترح التحسين. والعملية كلها اسمها <b>normalization</b>.')}</${P}>
          ${S('But use the knife <b>judiciously</b>. Two questions must be asked:', 'بس استخدم السكينة <b>بعقل</b>. اسأل سؤالين:')}
          <${OL} items=${A ? ['هل <b>محتاجين</b> نقسم أصلًا؟ الـ <b>normal forms</b> بتجاوب: الجدول اللي فيها مشاكل معينة مش ممكن تحصل فيه.', 'التقسيم ده <b>هيعمل مشاكل</b> إيه؟'] : ['Do we <b>need</b> to decompose the relation? The <b>normal forms</b> answer this: in a normal form certain kinds of problems cannot arise.', 'What <b>problems</b> (if any) does the given decomposition cause?']} />
          <${Grow} />
          <${Talk} who="lens">${X('Cutting is easy. Putting it back together is the test.', 'القطع سهل. الامتحان الحقيقي إنك تعرف تلزقه تاني.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The price of cutting', 'تمن التقسيم')}</${H1}>
          <${Two} a=${[t('Problem 1: slower queries', 'الأولى: queries أغلى'), t('Some <b>queries become more expensive</b>: they must <b>join</b> the pieces. E.g. find employee and department names.', 'بعض الـ <b>queries بتبقى أغلى</b> لأنها محتاجة <b>join</b>. زي اسم الموظف مع اسم قسمه.')]} b=${[t('Problem 2: no way back', 'التانية: مفيش رجوع'), t('Given the pieces, we <b>may not be able to reconstruct</b> the original relation.', 'ممكن <b>ما نعرفش نرجّع</b> الجدول الأصلي من القطع.')]} />
          <${Def}>${X('<b>Lossless-join property:</b> we can recover <b>any instance</b> of the decomposed relation from the corresponding instances of the smaller relations. A good decomposition <b>must</b> have it.', 'خاصية الـ <b>lossless join</b>: نقدر نرجّع <b>أي داتا</b> كانت في الجدول الأصلي من الجداول الأصغر. والتقسيم الصح <b>لازم</b> تكون فيه.')}</${Def}>
          <${Def}>${X('<b>Dependency preservation (book):</b> we can enforce any constraint of the original by enforcing constraints on <b>each smaller relation</b>, without joining.', 'خاصية الـ <b>dependency preservation</b> (من الكتاب): نتأكد من كل القواعد القديمة من جوه <b>كل جدول صغير لوحده</b> من غير join.')}</${Def}>`, t('Its problems', 'مشاكله')),

        page(html`<${Fig} name="db-join-play" head=${t('Two splits, one survives the join', 'تقسيمين، وواحد بس بيرجع صح')} />`),

        page(html`
          <${H2}>${t('Autopsy of the bad split', 'ليه التقسيم ده غلط؟')}</${H2}>
          ${S('LotWage(lot, hourly_wages) = (48, 10), (22, 10), (35, 7), (35, 10). Lot 35 has two wages, so <b>lot is not a key</b>. The join gives 1 + 1 + 2 + 2 + 2 = <b>8 tuples</b>. Three are <b>spurious</b>:', 'الجدول LotWage فيه الـ lot رقم 35 بأجرين، يعني <b>الـ lot مش key</b>. الـ join طلع <b>8 صفوف</b>، منهم تلاتة <b>spurious</b> (غلط):<span class="ltr">1 + 1 + 2 + 2 + 2 = 8</span>')}
          <${TB} ltr=${true} head=${true} cols="1fr 40px 52px 62px 54px" rows=${[['name', 'lot', 'rating', 'wrong', 'real'], ['Smethurst', 35, 5, 10, 7], ['Guldu', 35, 5, 10, 7], ['Madayan', 35, 8, 7, 10]]} look=${(r, c) => r > 0 && c === 3 ? 'no' : ''} />
          <${Def}>${X('<b>Quick test for two relations ‡:</b> the common attributes must be a <b>key</b> of at least one of the two.', '<b>اختبار سريع لجدولين</b> ‡: الأعمدة المشتركة لازم تكون <b>key</b> في واحد منهم على الأقل.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('"Lossless" is about <b>information</b>, not rows. The bad join has <b>more rows</b> and less information: nobody knows which wage is real.', 'كلمة lossless عن <b>المعلومة</b> مش عدد الصفوف. الـ join الغلط صفوفه <b>أكتر</b> ومعلوماته أقل، لأن محدش عارف أنهي أجر حقيقي.')}</${Box}>`),

        page(html`
          <${Fireside} sub=${t('Tonight: One Big Table and Small Tables', 'الليلة: الجدول الكبير والجداول الصغيرة')} />
          <${Chat} names=${[t('Big', 'الكبير'), t('Small', 'الصغيرين')]} lines=${A ? [[0, 'كل حاجة عندي في مكان واحد. من غير أي join.'], [1, 'وكل حاجة عندك مكررة. غيّر أجر واحد وشوف.'], [0, 'التعديل بيحصل مرة في السنة. الـ query كل دقيقة!'], [1, 'عشان كده فيه <b>tradeoff</b>: لو الـ join متكرر جدًا وبطؤه مش مقبول، ممكن نقبل شوية تكرار.'], [0, 'يعني أنا أكسب أحيانًا؟'], [1, 'أحيانًا، وبقرار محسوب. مش عشان نسينا نفكر.']] : [[0, 'Everything is in one place. No join, ever.'], [1, 'And everything is repeated. Change one wage and see.'], [0, 'Updates come once a year. Queries come every minute!'], [1, 'That is the <b>tradeoff</b>. If the join queries are common and the penalty is not acceptable, we may live with some redundancy.'], [0, 'So sometimes I win?'], [1, 'Sometimes, and as a decision. Not because somebody forgot to think.']]} />`),

        page(html`
          <${H1}>${t('Why normal forms?', 'ليه الـ normal forms؟')}</${H1}>
          <${P}>${X('First question: <b>is any refinement needed?</b> If a relation is in a certain normal form, certain problems are known to be <b>avoided or minimized</b>.', 'أول سؤال: <b>الجدول محتاج تحسين أصلًا؟</b> لو هو في normal form معينة نبقى عارفين إن مشاكل معينة <b>اتمنعت أو قلت</b>.')}</${P}>
          ${S('Take R(A, B, C). What do its FDs say about redundancy?', 'خد جدول R أعمدته A و B و C. الـ FDs بتقول إيه عن التكرار؟')}
          <${Two} a=${[t('No FDs hold', 'مفيش أي FD'), t('There is <b>no redundancy</b> here.', '<b>مفيش تكرار</b> هنا.')]} b=${[t('Given A → B', 'لو A بيحدد B'), t('Several tuples can have the same A, and then they <b>all have the same B</b>: B is repeated.', 'صفوف كتير ممكن ليها نفس A، وساعتها <b>كلها ليها نفس B</b>، يعني B متكررة.')]} />
          <${Def}>${X('<b>Normalization theory (book):</b> a set of concepts and rules that help in database design, to ensure the <b>correctness</b> of that design.', 'الـ <b>normalization theory</b> (من الكتاب): مفاهيم وقواعد بتساعد في تصميم الـ database وبتضمن إن التصميم <b>صح</b>.')}</${Def}>`, t('Normal forms', 'الـ normal forms')),

        page(html`
          <${H2}>${t('Boxes inside boxes', 'علب جوه بعض')}</${H2}>
          <svg className="hf-db10-svg hf-in" viewBox="0 0 300 190" role="img" aria-label="BCNF inside 3NF inside 2NF inside 1NF">
            ${['1NF', '2NF', '3NF', 'BCNF'].map((n, i) => html`<g key=${n}><rect x=${4 + i * 22} y=${4 + i * 30} width=${292 - i * 44} height=${182 - i * 38} rx="12" style=${{ fill: `color-mix(in srgb, var(--hf-k) ${6 + i * 9}%, var(--paper))`, stroke: 'var(--hf-k)', strokeWidth: 1.6 }} /><text x="150" y=${26 + i * 30} textAnchor="middle">${n}</text></g>`)}</svg>
          <${P}>${X('The forms based on FDs are <b>1NF, 2NF, 3NF and BCNF</b>, increasingly restrictive. Every BCNF relation is in 3NF, every 3NF in 2NF, every 2NF in 1NF.', 'الأشكال المبنية على الـ FDs هي <b>‎1NF و ‎2NF و ‎3NF و BCNF</b>، وكل واحدة أشد من اللي قبلها. كل BCNF هي ‎3NF، وكل ‎3NF هي ‎2NF، وكل ‎2NF هي ‎1NF.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('The opposite is <b>not</b> true: a 1NF relation may fail 2NF.', 'العكس <b>مش</b> صح: جدول ‎1NF ممكن ما يكونش ‎2NF.')}</${Box}>
          <${Talk} who="table">${X('So the smallest box is the cleanest table?', 'يعني أصغر علبة هي أنضف جدول؟')}</${Talk}>`),
        page(html`
          <${H1}>${t('1NF: one field, one value', 'الـ ‎1NF: خانة واحدة، قيمة واحدة')}</${H1}>
          <${Def}>${X('A relation is said to be in <b>1NF</b> if and only if <b>all attribute values are atomic</b>.', 'الجدول يبقى <b>‎1NF</b> لو وفقط لو <b>كل القيم اللي فيه atomic</b>، يعني كل خانة فيها قيمة واحدة ما بتتقسمش.<span class="ltr">"if and only if all attribute values are atomic"</span>')}</${Def}>
          ${S('1NF <b>disallows</b> three things:', 'الـ ‎1NF <b>بتمنع</b> تلات حاجات:')}
          <${OL} ltr=${true} items=${['<b>composite</b> attributes', '<b>multivalued</b> attributes', '<b>nested relations</b> (a table inside a field)']} />
          <${Grow} />
          <${Box} kind="relax">${S('The slide says "All relations are in first normal form": 1NF is considered <b>part of the formal definition of a relation</b>. A table with a set inside one field is not a proper relation yet ‡.', 'السلايد بتقول إن كل الـ relations في ‎1NF، لأنها <b>جزء من تعريف الـ relation</b> نفسه. الجدول اللي فيه مجموعة في خانة لسه مش relation مظبوطة ‡.')}</${Box}>`, t('1NF', 'الـ ‎1NF')),

        page(html`
          <${H2}>${t('DEPARTMENT is not in 1NF', 'جدول DEPARTMENT مش ‎1NF')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="100px 32px 82px 1fr" rows=${[['Dname', 'No', 'Dmgr_ssn', 'Dlocations'], ['Research', 5, '333445555', '{Bellaire, Sugarland, Houston}'], ['Administration', 4, '987654321', '{Stafford}'], ['Headquarters', 1, '888665555', '{Houston}']]} look=${(r, c) => r > 0 && c === 3 ? 'no' : ''} />
          ${S('No = <b>Dnumber</b>, the key. It determines Dname and Dmgr_ssn. But the arrow to Dlocations is <b>dashed</b> in the figure: department 5 has a <b>set</b> of three locations.', 'العمود No هو <b>Dnumber</b> وهو الـ key. بيحدد الاسم والمدير، لكن السهم للأماكن <b>متقطع</b> في الرسمة، لأن قسم 5 له <b>مجموعة</b> فيها تلات أماكن.')}
          <${Grow} />
          <${Box} kind="brain">${S('Invent a way to store the three locations with one value in each field. There are three ways in the lecture.', 'اخترع طريقة تخزن بيها التلات أماكن وكل خانة فيها قيمة واحدة. في المحاضرة تلات طرق.')}</${Box}>`),

        page(html`<${Fig} name="db-first-nf" head=${t('Three ways to 1NF', 'تلات طرق للـ ‎1NF')} />`),

        page(html`
          <${H2}>${t('The three ways, for the exam', 'التلات طرق للامتحان')}</${H2}>
          <${OL} items=${A ? ['<b>جدول منفصل:</b> شيل Dlocations وحطه في جدول DEPT_LOCATIONS، والـ primary key هو <bdi dir="ltr">{Dnumber, Dlocation}</bdi>، وصف لكل مكان: 3 صفوف و 5 صفوف.', '<b>نكبّر الـ key:</b> جدول واحد والـ key هو <bdi dir="ltr">{Dnumber, Dlocation}</bdi>. عيبه <b>redundancy</b>: اسم Research ومديره مكتوبين تلات مرات.', '<b>كذا عمود:</b> لو عارفين أقصى عدد (هنا 3) نعمل Dlocation1 و Dlocation2 و Dlocation3.'] : ['<b>Separate relation:</b> remove Dlocations and place it in <b>DEPT_LOCATIONS</b> with the primary key {Dnumber, Dlocation}. One tuple for each location: 3 + 5 tuples.', '<b>Expand the key:</b> one relation, primary key {Dnumber, Dlocation}. It <b>introduces redundancy</b>: Research and its manager are written three times.', '<b>Several columns:</b> if a maximum number is known (3 here): Dlocation1, Dlocation2, Dlocation3.']} />
          ${S('<b>Disadvantages of way 3:</b> too many NULL values (4 here), a false (spurious) <b>ordering</b> among the locations, and querying becomes more difficult.', '<b>عيوب التالتة:</b> قيم NULL كتير (هنا 4)، و<b>ترتيب</b> وهمي بين الأماكن، والبحث أصعب.')}
          <${Grow} />
          <${Hand}>${t('Way 1 is the best ‡. It is the one in red on the slide.', 'الأولى هي الأحسن ‡. وهي اللي بالأحمر في السلايد.')}</${Hand}>`),
        pracP('p-null', /Four departments have 1, 2, 4 and 1/),

        page(html`
          <${H1}>${t('The whole key, please', 'الـ key كله لو سمحت')}</${H1}>
          <${Def}>${X('<b>Full Function Dependence (FFD):</b> Y is fully functionally dependent on X <b>if and only if</b> Y is dependent on X <b>and not dependent on any proper subset of X</b>.', 'الـ <b>FFD</b>: العمود Y يبقى FFD على X <b>لو وفقط لو</b> معتمد على X كله <b>ومش معتمد على أي جزء من X</b>.<span class="ltr">Full Function Dependence</span>')}</${Def}>
          ${S('<b>Lecture example.</b> If both of these hold:', '<b>مثال المحاضرة.</b> لو الاتنين دول صح:')}
          ${F('(SSN, PNO) → Hours', 'SSN → Hours')}
          ${S('then Hours is <b>not FFD</b> on (SSN, PNO), because it depends on SSN, a subset of (SSN, PNO).', 'يبقى الـ Hours <b>مش FFD</b> على العمودين مع بعض، لأنها معتمدة على SSN وهو جزء منهم.')}
          <${Grow} />
          <${Box} kind="relax">${S('In real life the same employee works different hours on different projects. Then SSN → Hours is <b>false</b>, and Hours <b>is</b> FFD. That is the case in the big example later.', 'في الواقع نفس الموظف ساعاته بتختلف من مشروع لمشروع، فالـ SSN لوحده <b>مش بيحددها</b>، وساعتها الـ Hours <b>تبقى FFD</b>. وده اللي هتشوفه في المثال الكبير.')}</${Box}>`, t('FFD and 2NF', 'الـ FFD والـ ‎2NF')),
        examP('q-ffd', /then Hours is/),

        page(html`
          <${H1}>${t('Second normal form', 'الـ ‎2NF')}</${H1}>
          <${Def}>${X('A relation R is said to be in <b>2NF</b> if and only if <b>all non-key attributes are FFD on the primary key</b> of the relation.', 'الجدول يبقى <b>‎2NF</b> لو وفقط لو <b>كل الـ non-key attributes معتمدة FFD على الـ primary key</b>.<span class="ltr">"all non-key attributes are FFD on the primary key"</span>')}</${Def}>
          <${UL} items=${A ? ['لازم طبعًا يكون <b>‎1NF</b> الأول.', 'الـ <b>non-key attribute</b>: عمود مش داخل في الـ key.', 'الاعتماد على جزء بس من الـ key اسمه <b>partial dependency</b> ‡.'] : ['It must of course be in <b>1NF</b> first.', '<b>Non-key attribute:</b> not part of the key.', 'A dependency on only a part of the key is a <b>partial dependency</b> ‡.']} />
          <${Def}>${X('<b>Remark:</b> any relation with a <b>simple primary key</b> (one attribute) is in 2NF. A key of one attribute has no smaller part.', '<b>ملحوظة:</b> أي جدول الـ primary key بتاعه <b>عمود واحد</b> يبقى ‎2NF على طول، لأن مفيش جزء أصغر منه.')}</${Def}>`),
        examP('q-833', /in 1NF but not in 2NF/),
        page(html`
          <${Box} kind="pencil" title=${t('How to fix it', 'نصلحه إزاي؟')}>${S('Move the attributes that depend on a <b>part</b> of the key into a new relation with that part as its key. Keep the <b>full key</b> with the attributes that need all of it.', 'الأعمدة المعتمدة على <b>جزء</b> من الـ key تروح جدول جديد والجزء ده يبقى الـ key بتاعه. والـ <b>key الكامل</b> يفضل مع اللي محتاجه كله.')}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-simple', /primary key is one attribute is certainly in 3NF/)}</${Box}>`),

        page(html`
          <${H1}>${t('Third normal form', 'الـ ‎3NF')}</${H1}>
          <${Def}>${X('A relation is said to be in <b>3NF</b> if and only if <b>both</b>:', 'الجدول يبقى <b>‎3NF</b> لو وفقط لو <b>الشرطين مع بعض</b>:')}</${Def}>
          <${OL} ltr=${true} items=${['all non-key attributes are <b>FFD on the primary key</b>, and', 'all non-key attributes are <b>mutually independent</b>.']} />
          ${S('The second line means: <b>no non-key attribute determines another one</b>.', 'السطر التاني معناه: <b>مفيش عمود non-key بيحدد عمود non-key تاني</b>.')}
          <${Grow} />
          <${Talk} who="lens">${X('Our memory line: every attribute depends on <b>the key</b> (1NF), <b>the whole key</b> (2NF), and <b>nothing but the key</b> (3NF).', 'جملة للحفظ من عندنا: كل عمود معتمد على <b>الـ key</b>، وعلى <b>الـ key كله</b> (2NF)، و<b>مش على حاجة غير الـ key</b> (3NF).')}</${Talk}>
          <${Box} kind="watch">${S('One condition alone is not the definition. The exam offers each of them as a separate choice.', 'شرط واحد لوحده مش التعريف. الامتحان بيحط كل شرط في اختيار لوحده عشان يوقعك.')}</${Box}>`, t('3NF', 'الـ ‎3NF')),
        examP('q-3nf', /said to be in the \(3rd NF\)/),

        page(html`
          <${H2}>${t('Employee: 2NF but not 3NF', 'جدول Employee: ‎2NF ومش ‎3NF')}</${H2}>
          ${F('Employee(SSN, Name, Sex, Dno, Salary)', 'key: SSN')}
          ${S('All employees in one department have the <b>same salary</b>.', 'كل موظفين القسم الواحد <b>مرتبهم واحد</b>.')}
          <${TB} cols="70px 1fr" keyed=${true} rows=${[[t('First', 'الأول'), t('SSN → Name, Sex, Dno, Salary. The key is simple: <b>2NF holds</b> ✓', 'الـ SSN بيحدد الباقي، والـ key عمود واحد: يبقى <b>‎2NF</b> ✓')], [t('Second', 'التاني'), t('<b>Dno → Salary</b>: two non-key attributes. The figure says "Mutual Dependence. So, it\'s not in 3rd NF" ✗', 'الـ <b>Dno بيحدد الـ Salary</b> والاتنين non-key. الرسمة كاتبة Mutual Dependence، يبقى <b>مش ‎3NF</b> ✗')]]} />
          ${S('The solution: divide it into two relations without losing information.', 'الحل: نقسمه جدولين من غير ما نضيّع معلومات.')}
          ${F('R1(SSN, Name, Sex, Dno)   3NF', 'R2(Dno, Salary)           3NF')}
          <${Grow} />
          ${S('<b>Dno stays in R1</b> as the link, and it is the key of R2: the join is lossless. The chain SSN → Dno → Salary is a <b>transitive dependency</b> ‡.', 'الـ <b>Dno فضل في R1</b> عشان الربط، وهو الـ key في R2، فالـ join بيرجّع الأصل. والسلسلة دي اسمها <b>transitive dependency</b> ‡.<span class="ltr">SSN → Dno → Salary</span>')}
          <${Hand}>${t('‡ The slide prints SNN in R1. It is SSN.', '‡ السلايد كاتبة SNN في R1، والصح SSN.')}</${Hand}>`),
        examP('q-2n3', /In Employee\(SSN, Name, Sex, Dno, Salary\)/),
        examP('q-834', /in 2NF but not in 3NF/),
        page(html`
          <${H1}>${t('The big example', 'المثال الكبير')}</${H1}>
          ${F('Employee(SSN, Pno, Name, Dno,', '         Salary, Hours)', 'key: (SSN, Pno)')}
          ${S('Hours was added, so the key became <b>(SSN, Pno)</b>. One department still has one salary. (The slide forgets Pno in the list of attributes, although it is in the key ‡)', 'ضفنا عمود Hours، فالـ key بقى <b>العمودين الأول والتاني</b>. والقسم الواحد لسه مرتبه واحد. (السلايد ناسية Pno في الأعمدة مع إنه في الـ key ‡)')}
          <${H3}>${t('Step 1: write every dependency', 'الخطوة 1: اكتب كل الـ dependencies')}</${H3}>
          ${F('(SSN, Pno) → Hours', 'SSN → Name, Dno, Salary', 'Dno → Salary')}
          <${Grow} />
          <${Box} kind="pencil">${S('Stop here. Is it in 2NF? Write the relations you would make, then turn the page.', 'اقف هنا. هو ‎2NF؟ اكتب الجداول اللي هتعملها وبعدين اقلب الصفحة.')}</${Box}>`, t('The big example', 'المثال الكبير')),

        page(html`<${Fig} name="db-nf-steps" head=${t('Watch the arrows cut the table', 'اتفرج على الأسهم وهي بتقسم الجدول')} />`),

        page(html`
          <${H2}>${t('The full answer', 'الإجابة كاملة')}</${H2}>
          <${TB} cols="58px 1fr" keyed=${true} rows=${[[t('2NF?', 'هل ‎2NF؟'), t('No. Name, Dno and Salary depend on <b>SSN alone</b>, so not 2NF and not 3NF.', 'لأ. الـ Name والـ Dno والـ Salary معتمدين على <b>SSN لوحده</b>، يبقى لا ‎2NF ولا ‎3NF.')], [t('Divide', 'قسّم'), L('R1(SSN, Name, Dno, Salary) in 2NF<br>R2(SSN, Pno, Hours) in 3NF')], [t('3NF?', 'هل ‎3NF؟'), t('R1: no, <b>Dno → Salary</b>.', 'الـ R1 لأ، لأن الـ <b>Dno بيحدد الـ Salary</b>.')], [t('Divide', 'قسّم'), L('R3(SSN, Name, Dno) in 3NF<br>R4(Dno, Salary) in 3NF')]]} />
          <${Def}>${X('<b>Final answer: three relations</b>, R2, R3 and R4. R1 is not stored any more.', '<b>الإجابة النهائية تلات جداول</b>: R2 و R3 و R4. والـ R1 ما بقاش متخزن.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('The figure draws the arrows of Name, Dno and Salary from the whole box (SSN, Pno). The real dependency starts at <b>SSN</b>, as the solution shows ‡.', 'الرسمة راسمة أسهم Name و Dno و Salary من المربع كله. الاعتماد الحقيقي طالع من <b>SSN</b> بس، زي ما الحل نفسه بيقول ‡.')}</${Box}>`),
        examP('q-big', /Why is it not in 2NF/),

        page(html`
          <${H1}>${t('Your turn: Enroll', 'دورك: جدول Enroll')}</${H1}>
          ${F('Enroll(StId, CourseNo, SName, RoomNo,', '       Building, Grade)', 'key: (StId, CourseNo)')}
          ${S('Our own question. One name for each student, one room for each course, one building for each room, and one grade for a student in a course. Bring it to 3NF.', 'سؤال من عندنا. كل طالب له اسم واحد، وكل كورس له قاعة واحدة، وكل قاعة في مبنى واحد، والطالب له درجة واحدة في الكورس. وصّله لـ ‎3NF.')}
          <${Reveal} id="r-en" label=${t('Show the dependencies', 'ورّيني الـ dependencies')}>${F('(StId, CourseNo) → Grade', 'StId → SName', 'CourseNo → RoomNo', 'RoomNo → Building')}</${Reveal}>
          <${Grow} />
          <${Talk} who="dev">${X('Four arrows... so maybe four relations?', 'أربع أسهم... يبقى ممكن أربع جداول؟')}</${Talk}>`),

        page(html`
          <${H2}>${t('Enroll, solved', 'حل Enroll')}</${H2}>
          ${S('<b>1NF?</b> Yes, all values are atomic. <b>2NF?</b> No: SName depends on StId alone; RoomNo and Building on CourseNo alone.', '<b>هل ‎1NF؟</b> أيوه، كل القيم atomic. <b>هل ‎2NF؟</b> لأ: الـ SName معتمد على StId لوحده، والقاعة والمبنى على CourseNo لوحده.')}
          ${F('Student(StId, SName)', 'Course(CourseNo, RoomNo, Building)', 'Result(StId, CourseNo, Grade)')}
          ${S('<b>3NF?</b> Student and Result: yes. Course: no, because RoomNo → Building.', '<b>هل ‎3NF؟</b> الـ Student والـ Result أيوه. الـ Course لأ، لأن القاعة بتحدد المبنى.')}
          ${F('Course(CourseNo, RoomNo)', 'Room(RoomNo, Building)')}
          <${Def}>${X('<b>Answer: 4 relations in 3NF.</b> Check: every attribute still appears, and joining the four gives Enroll back.', '<b>الإجابة 4 جداول في ‎3NF.</b> راجع: كل عمود لسه موجود، والـ join بتاعهم بيرجّع Enroll.')}</${Def}>`),

        page(html`
          <${H2}>${t('The whole method on one page', 'الطريقة كلها في صفحة')}</${H2}>
          <${TB} head=${true} keyed=${true} cols="50px 1fr 1.15fr" rows=${[[t('Form', 'الشكل'), t('Check', 'راجع'), t('If it fails', 'لو مش متحقق')], [L('1NF'), t('All values atomic', 'كل القيم atomic'), t('Move the multivalued attribute to a new relation <b>with the key</b>', 'انقل العمود متعدد القيم لجدول جديد <b>مع الـ key</b>')], [L('2NF'), t('1NF, and every non-key attribute depends on the whole key', 'هو ‎1NF، وكل non-key معتمد على الـ key كله'), t('New relation: <b>the part of the key</b> + what depends on it', 'جدول جديد: <b>جزء الـ key</b> واللي معتمد عليه')], [L('3NF'), t('2NF, and non-key attributes are mutually independent', 'هو ‎2NF، والـ non-key مستقلين عن بعض'), t('New relation: <b>the determining non-key attribute</b> + what it determines', 'جدول جديد: <b>الـ non-key اللي بيحدد</b> واللي بيحدده')], [L('BCNF'), t('Every determinant is a candidate key', 'كل determinant هو candidate key'), t('New relation for <b>the determinant</b> that is not a candidate key', 'جدول جديد <b>للـ determinant</b> اللي مش candidate key')]]} />`, t('The method', 'الطريقة')),

        page(html`<${Fig} name="db-key-finder" head=${t('Key finder: follow the arrows', 'مكتشف الـ key: امشي ورا الأسهم')} />`),

        page(html`
          <${H1}>${t('BCNF, from the book', 'الـ BCNF من الكتاب')}</${H1}>
          ${S('Only in the book (8.2.7), not on the slides, and no final we have asks it. 3NF as defined above is not suitable for a relation with <b>more than one candidate key</b>. BCNF (Boyce-Codd) suits any relation, regardless of the number of candidate keys.', 'موجودة في الكتاب بس <bdi dir="ltr">(8.2.7)</bdi>، مش في السلايدات، ومفيش final معانا سأل فيها. تعريف الـ ‎3NF بتاعنا مش مناسب لجدول فيه <b>أكتر من candidate key</b>، والـ BCNF تنفع لأي جدول.')}
          <${Def}>${X('<b>Determinant:</b> any attribute (or combination) on which some other attribute is <b>fully functionally dependent</b>.', 'الـ <b>determinant</b>: عمود أو مجموعة أعمدة فيه عمود تاني <b>معتمد عليه FFD</b>.')}</${Def}>
          <${Def}>${X('R is in <b>BCNF</b> if and only if <b>every determinant is a candidate key</b>.', 'الجدول يبقى <b>BCNF</b> لو وفقط لو <b>كل determinant هو candidate key</b>.')}</${Def}>
          ${F('R(SSN, Name, Dno, Salary, Pno, Hours)')}
          ${S('<b>Example 1.</b> Three determinants: (SSN, Pno), SSN and Dno. Only (SSN, Pno) is a candidate key, so R is <b>not in BCNF</b>.', '<b>مثال 1.</b> عندنا 3 determinants: العمودين SSN و Pno مع بعض، والـ SSN، والـ Dno. الأول بس candidate key، يبقى <b>مش BCNF</b>.')}`, t('BCNF', 'الـ BCNF')),

        page(html`
          <${H2}>${t('Example 2: WORKS', 'مثال 2: جدول WORKS')}</${H2}>
          ${F('WORKS(SSN, Name, Pno, Hours)')}
          ${S('SSN is unique for each employee, and here <b>Name is unique too</b>.', 'الـ SSN مش بيتكرر، وهنا <b>الاسم كمان مش بيتكرر</b>.')}
          <${TB} ltr=${true} cols="96px 1fr" keyed=${true} rows=${[['Candidate keys', '(SSN, Pno)<br>(Name, Pno)'], ['Determinants', '(SSN, Pno) → Hours<br>(Name, Pno) → Hours<br>SSN → Name<br>Name → SSN']]} />
          ${S('SSN alone and Name alone are determinants but <b>not candidate keys</b>: not in BCNF. Break it:', 'الـ SSN لوحده والـ Name لوحده determinants بس <b>مش candidate keys</b>، يبقى مش BCNF. نقسمه:')}
          ${F('1: R1(SSN, Name)  R2(SSN, Pno, Hours)', '2: R1(SSN, Name)  R2(Name, Pno, Hours)')}
          <${Hand}>${t('Both suggestions are right.', 'الاقتراحين صح.')}</${Hand}>`),
        examP('q-works', /WORKS\(SSN, Name, Pno, Hours\)/),

        page(html`
          <${Dumb} qa=${A ? [['جدول R فيه Dno و Dname و MSSN، والـ Dno والـ Dname الاتنين مش بيتكرروا. ده ‎3NF؟', 'بتعريف الكورس الـ Dname بيحدد الـ MSSN والاتنين non-key، فالكتاب بيقول مش ‎3NF لكن <b>مش محتاج تقسيم</b>. الـ Dname أصلًا candidate key، يبقى الجدول BCNF، وبالتعريف العام للـ ‎3NF يبقى ‎3NF كمان ‡.'], ['جدول R فيه A و B و C، والـ B بيحدد الـ C، والـ A هو candidate key. ممكن يبقى BCNF؟', 'أيوه، <b>بس لو B كمان candidate key</b>، يعني B بيحدد A كمان. (سؤال الكتاب 8.3.5)'], ['ولو A بيحدد B و B بيحدد A في علاقة بين اتنين entities؟', 'يبقى العلاقة <b>one-to-one</b>: كل واحد قصاده واحد بس، والاتنين candidate keys ‡. (سؤال الكتاب 8.3.6)']]
            : [['R(Dno, Dname, MSSN), where Dno and Dname are both unique. Is it in 3NF?', 'By the course definition Dname → MSSN is between non-key attributes, so the book says it is not in 3NF but <b>needs no division</b>. Dname is a candidate key, so R is in BCNF, and by the general definition of 3NF it is in 3NF too ‡.'], ['R(A, B, C) has B → C and A is a candidate key. Can it be in BCNF?', 'Yes, <b>only if B is also a candidate key</b>, that is, if B → A holds too. (Book exercise 8.3.5)'], ['What if A → B and B → A, for the keys of two entity sets?', 'The relationship is <b>one-to-one</b>: each A has at most one B and the opposite, and both are candidate keys ‡. (Book exercise 8.3.6)']]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Which rule is broken?', 'أنهي قاعدة مكسورة؟')}>${S('Scenes: ours. Tap 1, 2 or 3 for the first form that fails.', 'المواقف من عندنا. اختار أول شكل بيقع: 1 أو 2 أو 3.')}</${Box}>
          <${Sort} id="s2" bins=${[['1', '1NF'], ['2', '2NF'], ['3', '3NF']]} items=${A ? [['كل موظف ليه قايمة تليفونات في خانة واحدة', 0], ['الـ key عمودين، والاسم معتمد على واحد منهم', 1], ['الـ key هو StId، والقسم بيحدد رئيسه', 2], ['خانة العنوان فيها الشارع والمدينة مع بعض', 0], ['الـ key رقم الأوردر مع الصنف، والصنف بيحدد سعره', 1], ['الـ key هو SSN، والـ Dno بيحدد الـ Salary', 2]] : [['A field holds a list of phone numbers', 0], ['Key of two columns; Name depends on one of them', 1], ['Key StId; the department determines its head', 2], ['One field holds street and city together', 0], ['Key (OrderNo, ItemNo); ItemNo gives the price', 1], ['Key SSN; Dno determines Salary', 2]]} />`),

        page(html`
          <${H2}>${t('Written questions of the revision sheet', 'الأسئلة المقالية في شيت المراجعة')}</${H2}>
          ${S('Say the answer aloud, then check it.', 'قول الإجابة بصوت عالي وبعدين راجع.')}
          ${[['w1', 'The problems of redundancy and the solution', 'Redundant storage, update, insertion and deletion anomalies. Solution: decomposition, guided by the FDs (Hourly_Emps2 and Wages).', 'الأربعة: storage و update و insertion و deletion. والحل decomposition حسب الـ FDs، زي Hourly_Emps2 و Wages.'], ['w2', '1st, 2nd and 3rd Normal Form', '1NF: all values atomic. 2NF: all non-key attributes FFD on the primary key. 3NF: that, and all non-key attributes mutually independent.', 'الأولى: كل القيم atomic. التانية: كل الـ non-key معتمدة FFD على الـ primary key. التالتة: ده كمان والـ non-key مستقلين عن بعض.'], ['w3', 'Decomposition of a relation scheme and its problems', 'Two or more relations, each a proper subset, every attribute kept. Problems: more expensive queries; may not reconstruct R. Tradeoff with redundancy.', 'جدولين أو أكتر، كل واحد proper subset ومفيش عمود يضيع. المشاكل: queries أغلى، وممكن ما نعرفش نرجّع R. والـ tradeoff مع التكرار.']].map(([id, q, a, b]) => html`<div key=${id}><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${S(a, b)}</${Reveal}></div>`)}`),

        page(html`
          <${Bullets} items=${A ? ['الـ redundancy نفس المعلومة في كذا مكان، ومشاكلها أربعة: storage و update و insertion و deletion.', 'الـ FD معناها إن لكل قيمة في X قيمة واحدة في Y. الجدول يكسرها، وما يثبتهاش ‡.', 'الـ decomposition: كل جدول proper subset، وكل عمود لازم يظهر.', 'مشاكله: queries أغلى، وممكن الأصل ما يرجعش. لازم يكون <b>lossless</b>.', 'الـ <b>‎1NF</b>: كل القيم atomic. وليها تلات طرق، والأحسن جدول منفصل ‡.', 'الـ <b>‎2NF</b>: كل non-key معتمد FFD على الـ primary key. والـ key البسيط يبقى ‎2NF على طول.', 'الـ <b>‎3NF</b>: هي ‎2NF والـ non-key مستقلين عن بعض.', 'الـ <b>BCNF</b>: كل determinant هو candidate key.']
            : ['Redundancy = the same information in more than one place. Four problems: storage, update, insertion, deletion.', 'X → Y: one permissible Y for each X. A table can break an FD, not prove it ‡.', 'Decomposition: proper subsets, and every attribute appears.', 'Its problems: expensive queries, and maybe no way back. It must be <b>lossless</b>.', '<b>1NF:</b> all values atomic. Three ways to reach it; a separate relation is the best ‡.', '<b>2NF:</b> all non-key attributes FFD on the primary key. A simple key is always 2NF.', '<b>3NF:</b> 2NF, and non-key attributes mutually independent.', '<b>BCNF:</b> every determinant is a candidate key.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('In normal form.', 'كده إنت في الـ normal form.')}</${H1}>
            <${P}>${t('Every idea in one place, no repetition. Now test it.', 'كل فكرة في مكانها ومن غير تكرار. جرّب نفسك دلوقتي.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [10], t: Date.now() } }}>${t('Take the Lecture 10 quiz', 'حل كويز المحاضرة 10')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 10, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 10, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
