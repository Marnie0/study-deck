// Head First chapter for Introduction to Database Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  if (!document.getElementById('hf-css-db3')) {
    const s = document.createElement('style'); s.id = 'hf-css-db3';
    s.textContent = `
.hfb .hf-db3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db3-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-db3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-db3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db3-tb.data{ direction:ltr; text-align:left; } .hfb .hf-db3-tb.data > span{ font:500 12.5px/1.25 var(--body); padding:3px 4px; overflow-wrap:break-word; } .hfb .hf-db3-tb.data > span.h{ font-weight:800; } .hfb .hf-db3-tb.data > span.hot{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; } .hfb .hf-db3-tb.data > span.pk{ text-decoration:underline; }
.hfb .hf-db3-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-db3-cap{ font:800 14px/1.2 var(--body); margin:0 0 3px; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-db3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-db3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-db3-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db3-two p{ line-height:1.52; }
.hfb .hf-db3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-db3-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-db3-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-db3-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db3-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-db3-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-db3-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-db3-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-db3-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-db3-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-db3-tf .b{ display:flex; gap:5px; } .hfb .hf-db3-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-db3-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-db3-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-db3-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-db3-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-db3-c .hf-code{ font-size:13.5px; line-height:1.38; padding:6px 10px; direction:ltr; text-align:left; } .hfb .hf-db3-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-db3-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-db3-src{ margin:0 0 -4px; direction:ltr; text-align:left; font:600 12.5px/1.2 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--graphite); }
.hfb .hf-db3-ans{ margin:0; direction:ltr; text-align:left; display:grid; gap:4px; } .hfb .hf-db3-ans p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hfb .hf-db3-nest{ border:2px solid var(--hf-line); border-radius:12px; padding:7px 9px; text-align:center; direction:ltr; font:800 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-db3-nest .hf-db3-nest{ margin-top:6px; border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 9%, var(--paper)); } .hfb .hf-db3-nest small{ display:block; font:500 13px/1.3 var(--body); }
`;
    document.head.appendChild(s);
  }
  // several True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-db3-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p>${q.src && html`<small>${q.src}</small>`}${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-db3-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // rows of the lecture's figures used on the pages
  const CARS = [['Texas ABC-739', 'A69352', 'Ford', 'Mustang', '02'], ['Florida TVP-347', 'B43696', 'Oldsmobile', 'Cutlass', '05'], ['New York MPO-22', 'X83554', 'Oldsmobile', 'Delta', '01'], ['California 432-TFY', 'C43742', 'Mercedes', '190-D', '99'], ['California RSK-629', 'Y82935', 'Toyota', 'Camry', '04'], ['Texas RSK-629', 'U028365', 'Jaguar', 'XJS', '04']];
  const EMP = [['John Smith', '123456789', '30000', '333445555', '5'], ['Franklin Wong', '333445555', '40000', '888665555', '5'], ['Alicia Zelaya', '999887777', '25000', '987654321', '4'], ['Jennifer Wallace', '987654321', '43000', '888665555', '4'], ['Ramesh Narayan', '666884444', '38000', '333445555', '5'], ['Joyce English', '453453453', '25000', '333445555', '5'], ['Ahmad Jabbar', '987987987', '25000', '987654321', '4'], ['James Borg', '888665555', '55000', 'NULL', '1']];

  H.chapters.db[3] = {
    title: 'The Relational Model and its Constraints', kicker: 'Chapter 3', run: 'keys and constraints',
    ar: { title: 'الـ relational model والـ constraints', kicker: 'الفصل 3', run: 'المفاتيح والـ constraints' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[3]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // mq: the doctors' questions (with src); pq: practice questions of the Quiz tab; xq: the extra practice questions
      const ask = (id, re, bank, src) => { const L = lec[bank], i = L.findIndex(x => re.test(strip(x.q)) && (src == null || !!x.src === src)); return [L[i], ((arL[bank] || [])[i])]; };
      const Ask = ([q, why], id) => html`<${MCQ} id=${id} q=${q} why=${why} />`;
      const mq = (id, re) => Ask(ask(id, re, 'quiz', true), id), pq = (id, re) => Ask(ask(id, re, 'quiz', false), id), xq = (id, re) => Ask(ask(id, re, 'extra'), id), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res, src = true) => html`<${TrueFalse} id=${id} qs=${res.map(re => ask(id, re, 'quiz', src))} />`;
      // an answer of the Q&A tab, in the exam's language, opened with a tap
      const Ans = ({ id, re, from = 0, to = 99 }) => { const q = lec.qa.find(x => re.test(x[0])); return html`<${Reveal} id=${id}><div className="hf-db3-ans hf-in">${q[1].split('\n').slice(from, to).map((x, i) => html`<p key=${i}>${x}</p>`)}</div></${Reveal}>`; };
      const SEC = lec.notes.map((s, i) => A && arL.notes ? arL.notes[i].h : s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const HD = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`;
      const Q = s => html`<p className="hf-db3-q">${T(s)}</p>`;
      const Src = s => html`<p className="hf-db3-src">${s}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-db3-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-db3-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      // a data table: hot(row, col) marks cells, pk lists the underlined columns
      const Data = ({ name, cols, head, rows, hot, pk = [] }) => html`<div className="hf-in">${name && html`<p className="hf-db3-cap">${name}</p>`}<div className="hf-db3-tb data" style=${{ gridTemplateColumns: cols }}>${head.map((c, j) => html`<span key=${'h' + j} className=${'h' + (pk.includes(j) ? ' pk' : '')}>${TT(c)}</span>`)}${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${hot && hot(i, j) ? 'hot' : ''}>${c}</span>`))}</div></div>`;
      const Code = ({ lines }) => html`<div className="hf-db3-c"><${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-db3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          ${HD('Before we start', 'قبل ما نبدأ')}
          <${Box} kind="brain">${S('Two students in your class have the same name. One gets a mark of 50, the other gets 90. The office writes only the name on the paper. <b>What is missing</b>, and why does every form ask you for a number?', 'فيه طالبين في الدفعة بنفس الاسم. واحد جاب 50 والتاني جاب 90، والشؤون كاتبة الاسم بس. <b>إيه اللي ناقص؟</b> وليه كل استمارة بتطلب منك رقم؟')}</${Box}>
          <${P} small=${true}>${X('That number is a <b>key</b>. This chapter is about tables, their keys, and the rules (<b>constraints</b>) that keep the data honest.', 'الرقم ده اسمه <b>key</b>. الفصل ده عن الجداول ومفاتيحها، وعن القواعد (الـ <b>constraints</b>) اللي بتخلي البيانات مظبوطة.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Answer on paper</b> before you tap.', '<b>جاوب على ورقة</b> قبل ما تدوس.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not written on the slides, or the slide has a slip.', 'معلومة صح بس مش مكتوبة في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          <${Hand}>${t('one table = one relation. Remember it now!', 'الجدول الواحد يعني relation. احفظها من دلوقتي!')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">3</span><span className="t">${t('relations, keys, constraints', 'الجداول والمفاتيح والقواعد')}</span></div></div>
          <${H1}>${t('Every table has rules', 'لكل جدول قواعده')}</${H1}>
          <${Talk} who="table">${t('I am only rows and columns. Anyone can write anything in me!', 'أنا شوية صفوف وأعمدة. أي حد يكتب فيّا أي حاجة!')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${t('Not any more. No double keys, no empty keys, and no department that does not exist.', 'خلاص، من النهارده لأ. مفيش مفتاح متكرر، ولا مفتاح فاضي، ولا قسم مش موجود.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Finals ask for the keys in true / false and MCQ, and ask you to <b>draw a schema with its foreign key arrows</b>.', 'الفاينال بيسأل عن المفاتيح في الصح والغلط والاختياري، وبيطلب <b>ترسم الـ schema بأسهم الـ foreign keys</b>.')}</${Box}>`, 0),

        page(html`
          ${HD('A database is a pile of tables', 'الداتابيز عبارة عن شوية جداول')}
          <${Def}>${X('The relational model <b>represents the database as a collection of relations</b>. Each relation looks like a <b>table of values</b>.', 'الـ relational model بيمثل الداتابيز كمجموعة <b>relations</b>، وكل relation شكلها <b>جدول فيه قيم</b>.')}</${Def}>
          <${P} small=${true}>${X('The same three things have two names. In the exam use the formal one.', 'نفس التلات حاجات ليهم اسمين. في الامتحان استخدم الاسم الرسمي.')}</${P}>
          <${TB} cols="1fr 1fr 1.7fr" rows=${A ? [['بالعادي', 'الرسمي', 'معناه'], ['الجدول', 'relation', 'مجموعة tuples'], ['الصف', 'tuple', 'قيم مرتبطة ببعض، بتمثل <b>حقيقة</b> عن entity أو relationship'], ['العمود', 'attribute', 'اسمه بيفهمنا القيمة معناها إيه']] : [['Everyday', 'Formal', 'What it is'], ['table', 'relation', 'a set of tuples'], ['row', 'tuple', 'a collection of related values: a <b>fact</b> about a real-world entity or relationship'], ['column', 'attribute', 'its name helps to interpret the values']]} />
          <${P} small=${true}>${X('The <b>table name and the column names</b> give the values their meaning. A lonely 19 says nothing. 19 under Age, in STUDENT, is the age of a student.', 'اسم <b>الجدول وأسامي الأعمدة</b> هم اللي بيدوا القيم معنى. رقم 19 لوحده مالوش معنى. لكن 19 تحت العمود Age في STUDENT يبقى عمر طالب.')}</${P}>`, 0),

        page(html`
          ${HD('Meet STUDENT', 'اتعرف على STUDENT')}
          <${Data} name="STUDENT (4 of its 7 attributes)" cols="1.3fr 1.1fr 1.15fr .5fr" head=${['Name', 'Ssn', 'Office_phone', 'Age']} rows=${[['Benjamin Bayer', '305-61-2435', 'NULL', '19'], ['Chung-cha Kim', '381-62-1245', 'NULL', '18'], ['Dick Davidson', '422-11-2320', '(817)749-1253', '25'], ['Rohan Panchal', '489-22-1100', '(817)749-6492', '28'], ['Barbara Benson', '533-69-1238', 'NULL', '19']]} hot=${(r, c) => c === 2 && [0, 1, 4].includes(r)} />
          <${P} small=${true}>${X('The slide\'s figure has <b>seven attributes</b> (also Home_phone, Address and Gpa) and <b>five tuples</b>.', 'الرسمة في السلايد فيها <b>سبع attributes</b> (كمان Home_phone و Address و Gpa) و<b>خمس tuples</b>.')}</${P}>
          <${P} small=${true}>${X('<b>NULL</b> stands where a student has no known value: the office phone of Benjamin Bayer, or the home phone of Dick Davidson.', 'كلمة <b>NULL</b> موجودة في المكان اللي مفيش فيه قيمة معروفة: تليفون الشغل بتاع Benjamin Bayer، أو تليفون البيت بتاع Dick Davidson.')}</${P}>
          <${Box} kind="brain">${S('Can one relation hold two rows that are equal in <b>every</b> column? (Hint: a relation is a <b>set</b>.)', 'ينفع في relation واحدة صفين زي بعض في <b>كل</b> الأعمدة؟ (تلميح: الـ relation عبارة عن <b>set</b>.)')}</${Box}>
          <${Reveal} id="r-set">${S('No. A set has no duplicate elements, so a relation has no duplicate tuples ‡.', 'لأ. الـ set مفيهاش عنصر متكرر، فالـ relation مفيهاش صفين متطابقين ‡.')}</${Reveal}>`, 0),

        page(html`
          ${HD('Domain: what may go in here?', 'الـ domain: إيه المسموح هنا؟')}
          <${Def}>${X('A <b>domain D</b> is a set of <b>valid values</b>. <b>Atomic</b> means that each value in the domain is <b>indivisible</b>.', 'الـ <b>domain</b> هو مجموعة <b>القيم المسموح بيها</b>. وكلمة <b>atomic</b> معناها إن كل قيمة فيه <b>مش بتتقسم</b>.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>Names</b>: مجموعة النصوص اللي بتمثل أسامي.', 'الـ <b>Ages</b>: رقم صحيح من 15 لـ 80.', 'الرمز <code>dom(Ai)</code> معناه الـ domain بتاع الـ attribute ده.'] : ['<b>Names:</b> the set of character strings that represent names.', '<b>Ages:</b> an integer value between 15 and 80.', '<code>dom(Ai)</code> means "the domain of attribute Ai".']} />
          <${TB} cols="64px 1fr" rows=${A ? [['العمر', 'مسموح؟'], ['19', 'أيوه، جوه المدى'], ['12', 'لأ، أقل من 15'], ['NULL', 'أيوه، إلا لو فيه constraint بيمنعه']] : [['Age', 'Allowed?'], ['19', 'yes, inside 15 to 80'], ['12', 'no, below 15'], ['NULL', 'yes, unless a constraint forbids it']]} />
          <${Hand}>${t('domain = the guest list of a column', 'الـ domain زي لستة المعازيم بتاعة العمود (تشبيه من عندنا)')}</${Hand}>`, 1),

        page(html`<${Box} kind="exam">${mq('m-atomic', /^A domain is ______/)}</${Box}>
          <${Hand}>${t('indivisible = atomic. The exact words of the slide.', 'كلمة indivisible يعني atomic. دي كلمة السلايد بالحرف.')}</${Hand}>`, 1),

        page(html`
          ${HD('R, its list, and its degree', 'الـ schema والـ degree')}
          <${Def}>${X('A <b>relation schema R</b>, written <b>R(A1, A2, ..., An)</b>, is made up of a relation name R and a list of attributes A1, A2, ..., An.', 'الـ <b>relation schema</b> هو الوصف: اسم الـ relation ولستة الـ attributes بتاعتها. <span class="ltr"><b>R(A1, A2, ..., An)</b></span>')}</${Def}>
          <${P} small=${true}>${X('The <b>degree</b> (or <b>arity</b>) is the number of attributes n. A relation of degree seven:', 'الـ <b>degree</b> (أو <b>arity</b>) هو عدد الـ attributes. ودي relation الـ degree بتاعها سبعة:')}</${P}>
          <${Code} lines=${['STUDENT(Name, Ssn, Home_phone,', '  Address, Office_phone,', '  Age, Gpa)']} />
          <${P} small=${true}>${X('You may also write the data type of each attribute:', 'وممكن تكتب نوع البيانات جنب كل attribute:')}</${P}>
          <${Code} lines=${['STUDENT(Name: string,', '  Ssn: string,', '  Home_phone: string,', '  Address: string,', '  Office_phone: string,', '  Age: integer, Gpa: real)']} />
          <${Hand} red=${true}>${t('degree counts columns, never rows', 'الـ degree بيعد الأعمدة، مش الصفوف')}</${Hand}>`, 1),

        page(html`<${Box} kind="exam">${mq('m-degree', /^What is the degree of STUDENT/)}</${Box}>
          <${Dumb} qa=${A ? [['والـ arity دي حاجة تانية؟', 'لأ، هي نفس الـ degree: عدد الـ attributes.']] : [['And what is the arity?', 'The same thing as the degree: the number of attributes.']]} />`, 1),

        page(html`
          ${HD('The state: the rows of right now', 'الـ state: الصفوف الموجودة دلوقتي')}
          <${Def}>${X('A <b>relation state r of R</b> is a set of n-tuples. Each value vi is an element of <b>dom(Ai)</b> or is <b>NULL</b>.', 'الـ <b>relation state</b> هي مجموعة الـ tuples. وكل قيمة يا إما من <b>الـ domain</b> بتاع عمودها يا إما <b>NULL</b>.')}</${Def}>
          <${Code} lines=${['r = {t1, t2, ..., tm}', 't = <v1, v2, ..., vn>']} />
          <${P} small=${true}>${X('m tuples, and each is an <b>ordered list</b> of n values, 1 ≤ i ≤ n. (The slide forgets the closing &gt; of t ‡.)', 'عندنا m من الـ tuples، وكل واحد <b>لستة مرتبة</b> فيها n قيمة. (السلايد ناسية قوس القفل في آخر الـ tuple ‡.)')}</${P}>
          <${Two} a=${A ? ['الـ schema', 'الوصف. نادر لما يتغير. في الرسمة n بـ 7.'] : ['Schema', 'The description. It rarely changes. In the figure n = 7.']} b=${A ? ['الـ state', 'البيانات. بتتغير مع كل insert و delete و update. في الرسمة m بـ 5.'] : ['State', 'The data. It changes with every insert, delete or update. In the figure m = 5.']} />
          <${Hand}>${t('schema = the empty form, state = the filled forms', 'الـ schema زي الاستمارة الفاضية، والـ state الاستمارات المليانة (من عندنا)')}</${Hand}>`, 1),

        page(html`<${Fig} name="db-relation-parts" head=${t('Every part has a name', 'كل جزء وله اسم')} />`, 1),

        page(html`
          ${HD('Does the order matter?', 'هل الترتيب مهم؟')}
          <${P} small=${true}>${X('<b>Order of the tuples: no.</b> A relation is a <b>set</b> of tuples, and the elements of a set have no order. The slide shows STUDENT again with its rows shuffled: it is the <b>same relation</b>.', '<b>ترتيب الصفوف: لأ.</b> الـ relation عبارة عن <b>set</b>، وعناصر الـ set مالهاش ترتيب. السلايد رسمت STUDENT تاني بصفوف متلخبطة، وهي <b>نفس الـ relation</b>.')}</${P}>
          <${Two} a=${['Bayer', 'Bayer, Kim, Davidson, Panchal, Benson']} b=${['Davidson', 'Davidson, Benson, Panchal, Kim, Bayer']} />
          <${P} small=${true}>${X('<b>Order of the values inside a tuple:</b> not that important, <b>as long as the correspondence between attributes and values is maintained</b>.', '<b>ترتيب القيم جوه الصف:</b> مش مهم أوي، <b>بشرط</b> إن كل قيمة تفضل مربوطة بالـ attribute بتاعها.')}</${P}>
          <${P} small=${true}>${X('<b>Alternative definition:</b> a tuple is a <b>set of (&lt;attribute&gt;, &lt;value&gt;) pairs</b>. Then order does not matter at all:', '<b>التعريف البديل:</b> الصف مجموعة أزواج، كل زوج فيه الـ attribute وقيمته. ساعتها الترتيب مش مهم خالص:')}</${P}>
          <${Code} lines=${['{(Name, Dick Davidson),', ' (Age, 25)}']} />
          <${Hand} red=${true}>${t('this course uses the first one: values ARE ordered', 'المادة ماشية بالتعريف الأول: القيم ليها ترتيب')}</${Hand}>`, 2),

        page(html`
          ${HD('One cell, one value', 'خانة واحدة، قيمة واحدة')}
          <${Def}>${X('Each value in a tuple is <b>atomic</b>. This is the <b>flat relational model</b>: composite and multivalued attributes are <b>not allowed</b>.', 'كل قيمة في الصف <b>atomic</b>. ده اسمه الـ <b>flat relational model</b>، وممنوع فيه الـ composite والـ multivalued attributes.')}</${Def}>
          <${P} small=${true}>${X('<b>Multivalued?</b> Give it a <b>separate relation</b>, one row for each value:', 'لو <b>multivalued</b> اعمله <b>relation لوحده</b>، وكل قيمة في صف:')}</${P}>
          <${Data} name="DEPT_LOCATIONS" cols="1fr 1.6fr" head=${['Dnumber', 'Dlocation']} rows=${[['5', 'Bellaire'], ['5', 'Sugarland'], ['5', 'Houston']]} />
          <${P} small=${true}>${X('<b>Composite?</b> Keep only its <b>simple component attributes</b>: the Name of an employee becomes three columns.', 'لو <b>composite</b> خد <b>أجزاءه البسيطة</b> بس: اسم الموظف بقى تلات أعمدة.')}</${P}>
          <${Data} name="EMPLOYEE" cols="1fr .7fr 1fr" head=${['Fname', 'Minit', 'Lname']} rows=${[['John', 'B', 'Smith']]} />`, 2),

        page(html`
          ${HD('NULL has three meanings', 'الـ NULL ليه 3 معاني')}
          <${OL} items=${A ? ['القيمة <b>مش معروفة</b>. مش عارفين هي موجودة أصلًا ولا لأ: تليفون البيت بتاع واحد.', 'القيمة <b>موجودة بس مش متاحة</b> عندنا: طول الشخص.', 'الـ attribute <b>مش بينطبق</b> على الصف ده (value undefined): رقم الشقة لواحد ساكن في بيت مستقل، أو الشهادات الجامعية لواحد معندوش شهادة.'] : ['Value <b>unknown</b>. We do not even know whether it exists: the Home_phone of a person.', 'Value <b>exists but is not available</b>: the Height of a person.', 'Attribute <b>does not apply</b> to this tuple (also called value undefined): Apartment_number of a single-family home, College_degrees of a person with no degree.']} />
          <${Box} kind="watch">${S('NULL is <b>not zero</b> and <b>not an empty string</b>. It means that there is no value ‡.', 'الـ NULL <b>مش صفر</b> و<b>مش نص فاضي</b>. معناه مفيش قيمة خالص ‡.')}</${Box}>
          <${Dumb} qa=${A ? [['الأمثلة دي من السلايدز؟', 'المعاني التلاتة من السلايدز، والأمثلة من كتاب المادة.']] : [['Are these examples on the slides?', 'The three meanings are. The examples come from the course book.']]} />`, 2),

        page(html`
          ${HD('Which NULL is it?', 'أنهي NULL فيهم؟')}
          <${Sort} id="s-null" bins=${A ? [['1', 'مش معروفة'], ['2', 'موجودة ومش متاحة'], ['3', 'مش بينطبق']] : [['1', 'unknown'], ['2', 'exists, not available'], ['3', 'does not apply']]} items=${A ? [['رقم الشقة، والبيت مستقل', 2], ['طول شخص', 1], ['شهادات واحد معندوش شهادة', 2], ['تليفون بيت، مش عارفين عنده ولا لأ', 0]] : [['Apartment_number of a single-family home', 2], ['Height of a person', 1], ['College_degrees of a person with no degree', 2], ['Home_phone, and we do not know if there is one', 0]]} />
          <${Box} kind="pencil" title=${PQ}>${tf('t-flat', [/^True or False: in the flat relational model/], false)}</${Box}>`, 2),

        page(html`
          ${HD('Short names for long ideas', 'رموز قصيرة لأفكار طويلة')}
          <${TB} cols="1.15fr 1.5fr" rows=${A ? [['الرمز', 'معناه'], ['<code>STUDENT</code>', 'الـ schema، وكمان <b>الصفوف الموجودة دلوقتي</b>'], ['<code>STUDENT(Name, Ssn, ...)</code>', 'الـ <b>schema بس</b>'], ['<code>STUDENT.Name</code>', 'الـ attribute ده تبع أنهي relation (dot notation)'], ['<code>t = &lt;v1, ..., vn&gt;</code>', 'صف واحد، و vi قيمة الـ attribute رقم i'], ['<code>t[Ai]</code> <code>t.Ai</code>', 'قيمة واحدة من الصف'], ['<code>t[Au, ..., Az]</code> <code>t.(Au, ..., Az)</code>', 'جزء من الصف: <b>subtuple</b>']] : [['You write', 'It means'], ['<code>STUDENT</code>', 'the schema, and also the <b>current set of tuples</b>'], ['<code>STUDENT(Name, Ssn, ...)</code>', '<b>only</b> the relation schema'], ['<code>STUDENT.Name</code>', 'attribute Name of STUDENT (dot notation)'], ['<code>t = &lt;v1, ..., vn&gt;</code>', 'one tuple; vi is the value of attribute Ai'], ['<code>t[Ai]</code> <code>t.Ai</code>', 'one value of t'], ['<code>t[Au, ..., Az]</code> <code>t.(Au, ..., Az)</code>', 'a <b>subtuple</b> of t']]} />
          <${P} small=${true}>${X('You <b>need</b> the dot when two relations use the same name: <code>DEPARTMENT.Dnumber</code> and <code>DEPT_LOCATIONS.Dnumber</code>.', 'النقطة <b>ضرورية</b> لما نفس الاسم يتكرر في جدولين: <code>DEPARTMENT.Dnumber</code> و <code>DEPT_LOCATIONS.Dnumber</code>.')}</${P}>`, 3),

        page(html`
          ${HD('Read one tuple', 'اقرا صف واحد')}
          <${Code} lines=${["t = <'Dick Davidson',", "     '422-11-2320', NULL,", "     '3452 Elgin Road',", "     '(817)749-1253', 25, 3.53>"]} />
          <${Box} kind="pencil">${S('Write t[Name], t.Age and t[Ssn, Gpa, Age].', 'اكتب قيمة التلاتة دول: <span class="ltr">t[Name], t.Age, t[Ssn, Gpa, Age]</span>')}</${Box}>
          <${Reveal} id="r-tup"><${Code} lines=${["t[Name] = <'Dick Davidson'>", 't.Age = 25', 't[Ssn, Gpa, Age] =', "  <'422-11-2320', 3.53, 25>"]} />${S('The values come in the order <b>you wrote</b> the attributes, not in the order of the table ‡.', 'القيم بتطلع بالترتيب <b>اللي إنت كتبته</b>، مش بترتيب الجدول ‡.')}</${Reveal}>
          <${Hand}>${t('try the same with your own row', 'جرب نفس الكلام على صف باسمك')}</${Hand}>`, 3),


        page(html`
          ${HD('Rules come from real life', 'القواعد جاية من الواقع')}
          <${Def}>${X('<b>Constraints</b> are restrictions on the actual values in a database state. They are derived from the rules in the <b>miniworld</b> that the database represents.', 'الـ <b>constraints</b> هي قيود على القيم الموجودة في الداتابيز، وجاية من قواعد الـ <b>miniworld</b> اللي الداتابيز بتمثله.')}</${Def}>
          <${OL} items=${A ? ['الـ <b>model-based</b> (implicit): موجودة في الموديل نفسه. زي إن الـ relation عبارة عن set فمفيش صفين متطابقين ‡.', 'الـ <b>schema-based</b> (explicit): بتتكتب في الـ schema بأوامر الـ <b>DDL</b>: الـ domain والـ key والـ NOT NULL والـ entity integrity والـ referential integrity.', 'الـ <b>application-based</b> (semantic أو business rules): مش بتتكتب في الـ schema، والـ <b>application program</b> هو اللي بيطبقها.'] : ['<b>Model-based</b> (implicit): inherent in the data model itself. A relation is a set, so it has no duplicate tuples ‡.', '<b>Schema-based</b> (explicit): directly expressed in the schema, by specifying them in the <b>DDL</b>. Domain, key, NOT NULL, entity integrity, referential integrity.', '<b>Application-based</b> (semantic, or business rules): cannot be directly expressed in the schema. The <b>application program</b> expresses and enforces them.']} />
          <${Hand}>${t('born with it, written down, or checked by the program', 'مولود بيها، أو مكتوبة، أو البرنامج بيراجعها')}</${Hand}>`, 4),

        page(html`
          ${HD('Who enforces it?', 'مين اللي بيطبقها؟')}
          <${Sort} id="s-cat" bins=${[['M', 'model-based'], ['S', 'schema-based'], ['A', 'application-based']]} items=${A ? [['مفيش صفين متطابقين في الـ relation', 0], ['الـ <code>PRIMARY KEY</code>', 1], ['المرتب مايزيدش عن مرتب المدير المباشر', 2], ['الـ <code>FOREIGN KEY</code>', 1], ['الـ <code>NOT NULL</code>', 1]] : [['No duplicate tuples in a relation', 0], ['<code>PRIMARY KEY</code>', 1], ['Salary not above the supervisor\'s salary', 2], ['<code>FOREIGN KEY</code>', 1], ['<code>NOT NULL</code>', 1]]} />
          <${TB} cols="1fr 1fr" rows=${A ? [['النوع', 'الاسم التاني'], ['model-based', 'implicit'], ['schema-based', 'explicit'], ['application-based', 'semantic, business rules']] : [['Category', 'Other name'], ['model-based', 'implicit'], ['schema-based', 'explicit'], ['application-based', 'semantic, business rules']]} />`, 4),

        page(html`
          ${HD('Domain constraints', 'الـ domain constraints')}
          <${P} small=${true}>${X('Each value must come from the <b>domain of its attribute</b>. The data types of domains typically include:', 'كل قيمة لازم تيجي من <b>الـ domain بتاع عمودها</b>. وأنواع البيانات في العادة:')}</${P}>
          <${UL} items=${A ? ['أرقام: صحيحة (integers) وبكسور (real)', 'حروف (characters)', 'قيم Booleans', 'نصوص طولها ثابت (fixed-length strings)', 'نصوص طولها متغير (variable-length strings)', 'تاريخ ووقت (date and time)', 'جزء من مدى قيم (a subrange of values)', 'أنواع خاصة تانية'] : ['Numeric types for integers and real numbers', 'Characters', 'Booleans', 'Fixed-length strings', 'Variable-length strings', 'Date and time', 'A subrange of values', 'Other special data types']} />
          <${Two} a=${A ? ['نوع غلط', 'كلمة مكان رقم: <bdi dir="ltr">Age = \'ten\'</bdi>'] : ['Wrong type', 'Age = \'ten\'']} b=${A ? ['بره المدى', 'المدى من 15 لـ 80، والقيمة <bdi dir="ltr">Age = 12</bdi>'] : ['Outside the subrange', 'Age = 12, but the domain is 15 to 80']} />`, 4),

        page(html`
          ${HD('Six cars. Who is who?', 'ست عربيات. مين فيهم مين؟')}
          <${Data} name="CAR" pk=${[0]} cols="1.3fr 1fr 1.22fr .95fr .62fr" head=${['License_<wbr>number', 'Engine_<wbr>serial_<wbr>number', 'Make', 'Model', 'Year']} rows=${CARS} hot=${(r, c) => (c === 2 && (r === 1 || r === 2)) || (c === 4 && r > 3)} />
          <${Def}>${X('<b>Superkey (SK):</b> a set of attributes such that <b>no two distinct tuples have the same value for SK</b>.', 'الـ <b>superkey</b>: مجموعة attributes <b>مفيش صفين مختلفين ليهم نفس قيمتها</b>.')}</${Def}>
          <${P} small=${true}>${X('Oldsmobile appears twice and 04 appears twice, so {Make} and {Year} are not superkeys.', 'كلمة Oldsmobile متكررة والسنة 04 متكررة، يبقى الماركة لوحدها مش superkey والسنة لوحدها كمان لأ.')}</${P}>`, 5),

        page(html`
          ${HD('A key travels light', 'الـ key مفيهوش زيادة')}
          <${P} small=${true}>${X('A superkey may carry extra attributes that are not needed. All the attributes together are always a superkey ‡. A <b>key</b> has <b>two properties</b>:', 'الـ superkey ممكن يشيل attributes زيادة. وكل الأعمدة مع بعض دايمًا superkey ‡. أما الـ <b>key</b> فليه <b>شرطين</b>:')}</${P}>
          <${OL} items=${A ? ['صفين مختلفين <b>في أي state</b> مايكونش ليهم نفس القيم في كل attributes المفتاح.', 'يبقى <b>minimal superkey</b>: لو شلنا منه أي attribute، شرط الـ uniqueness يقع.'] : ['Two distinct tuples in <b>any state</b> of the relation cannot have identical values for (all) the attributes in the key.', 'It is a <b>minimal superkey</b>: we cannot remove any attribute and still have the uniqueness constraint hold.']} />
          <${Box} kind="pencil">${S('Is {License_number, Make} a key of CAR?', 'هل المجموعة دي key في CAR؟ <span class="ltr">{License_number, Make}</span>')}</${Box}>
          <${Reveal} id="r-lm">${S('It is a superkey but <b>not a key</b>. Remove Make, and License_number alone is still unique.', 'هي superkey بس <b>مش key</b>. شيل الماركة، وهتلاقي رقم الرخصة لوحده لسه مش بيتكرر.')}</${Reveal}>
          <${Hand}>${t('minimal = nothing left to throw away', 'كلمة minimal يعني مفيش حاجة تتشال')}</${Hand}>`, 5),

        page(html`<${Fig} name="db-car-keys" head=${t('Build a set, and let CAR judge it', 'كوّن مجموعة وخلي CAR يحكم')} />`, 5),

        page(html`
          ${HD('Candidates and the winner', 'المرشحين والفايز')}
          <${UL} items=${A ? ['الـ <b>candidate key</b>: الـ relation ممكن يبقى ليها أكتر من key، وكل واحد فيهم اسمه candidate key.', 'الـ <b>primary key (PK)</b>: الـ candidate اللي <b>اخترناه</b> عشان نميز بيه الصفوف، وبنحط تحته <b>خط</b>.', 'الباقي اسمه <b>unique</b> أو alternate keys ‡.'] : ['<b>Candidate key:</b> a relation schema may have more than one key. Each of the keys is called a candidate key.', '<b>Primary key (PK):</b> the one <b>designated among the candidate keys</b> to identify the tuples. Its attributes are <b>underlined</b>.', 'The other candidate keys are called <b>unique</b> (or alternate) keys ‡.']} />
          <${P} small=${true}>${X('CAR has <b>two candidate keys</b>: License_number and Engine_serial_number. License_number is underlined, so it is the primary key.', 'جدول CAR فيه <b>اتنين candidate keys</b>: رقم الرخصة ورقم الموتور. اللي تحته خط هو رقم الرخصة، يبقى هو الـ primary key.')}</${P}>
          <${Talk} who="dev">${t('So Engine_serial_number lost. Is it still a key?', 'يعني رقم الموتور خسر. هو لسه key؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${t('Of course. Still unique, still minimal, still a candidate key.', 'طبعًا. لسه مش بيتكرر، ولسه minimal، ولسه candidate key.')}</${Talk}>`, 5),

        page(html`<${Box} kind="exam">${mq('m-car', /^In CAR, License_number and Engine_serial_number are both unique/)}</${Box}>`, 5),

        page(html`
          ${HD('Two halves make one key', 'نصين يعملوا مفتاح')}
          <${P} small=${true}>${X('<b>Composite key</b> (course book): several attributes <b>together</b> form a key. The <b>combination</b> of values must be distinct, and the key must be minimal.', 'الـ <b>composite key</b> (من كتاب المادة): أكتر من attribute <b>مع بعض</b> عاملين key. <b>التركيبة</b> هي اللي مش بتتكرر، ولازم يبقى minimal.')}</${P}>
          <${Data} name="WORKS_ON (some rows)" pk=${[0, 1]} cols="1.3fr .7fr .8fr" head=${['Essn', 'Pno', 'Hours']} rows=${[['123456789', '1', '32.5'], ['123456789', '2', '7.5'], ['453453453', '1', '20.0'], ['453453453', '2', '20.0']]} />
          <${P} small=${true}>${X('Essn repeats. Pno repeats. The <b>pair</b> never does: {Essn, Pno} is the key.', 'رقم الموظف بيتكرر، ورقم المشروع بيتكرر، لكن <b>الاتنين مع بعض</b> عمرهم ما يتكرروا. يبقى المفتاح: <span class="ltr">{Essn, Pno}</span>')}</${P}>
          <${P} small=${true}>${X('In the book\'s CAR entity, Registration is a composite key made of State and Number. Neither of the two is a key on its own.', 'في كتاب المادة، الـ Registration بتاع العربية composite key من State و Number، وولا واحد فيهم key لوحده.')}</${P}>`, 5),

        page(html`
          ${HD('Unique today is not enough', 'مش بيتكرر النهارده؟ مش كفاية')}
          <${P} small=${true}>${X('In our six rows no two cars have the same <b>Model</b>. Is Model a key?', 'في الست صفوف بتوعنا مفيش عربيتين بنفس الـ <b>Model</b>. هل ده key؟')}</${P}>
          <${Talk} who="table">${t('Tomorrow I may get a second Camry.', 'بكرة ممكن تدخل عندي Camry تانية.')}</${Talk}>
          <${Box} kind="watch">${S('A key is a property of the <b>schema</b>, not of one state. It must hold in <b>every</b> state, also the ones you have not seen.', 'الـ key قاعدة على <b>الـ schema</b> مش على state واحدة. لازم يصح في <b>كل</b> state، حتى اللي لسه ماشفتهاش.')}</${Box}>
          <div className="hf-db3-nest hf-in">superkeys<small>unique</small><div className="hf-db3-nest">candidate keys<small>unique and minimal</small><div className="hf-db3-nest">primary key<small>the chosen one</small></div></div></div>
          ${S("Every primary key is a candidate key, every candidate key is a superkey, but not every superkey is a key.", "كل primary key هو candidate key، وكل candidate key هو superkey، لكن مش كل superkey يبقى key.")}`, 5),

        page(html`
          <${Box} kind="exam">${tf('t-keys', [/^A primary key is an attribute that uniquely/, /^Candidate key is any column/, /primary key fields may be duplicated/])}</${Box}>
          <${Hand}>${t('three statements, one final paper', 'تلات جمل من فاينال واحد')}</${Hand}>`, 5),

        page(html`<${Box} kind="pencil" title=${PQ}>${xq('x-enroll', /^ENROLL\(Sid, Course, Term, Grade\)/)}</${Box}>`, 5),

        page(html`
          <${Fireside} sub=${t('Tonight: a superkey and a primary key', 'الليلة: الـ superkey والـ primary key')} />
          <${Chat} names=${A ? ['الـ Superkey', 'الـ Primary key'] : ['Superkey', 'Primary key']} lines=${A ? [[0, 'أنا عمري ما بتكرر.'], [1, 'ولا أنا. بس إنت شايل شنط كتير.'], [0, 'أنا بحب آخد الـ Make والـ Year معايا.'], [1, 'ومحدش محتاجهم. أنا minimal.'], [0, 'فيه مني كتير في الجدول الواحد.'], [1, 'وأنا واحد بس: اللي <b>اختاروه</b>.'], [0, 'وعمرك كنت NULL؟'], [1, 'مستحيل. دي الـ <b>entity integrity</b>، وجاية كمان شوية.']] : [[0, 'I am never repeated.'], [1, 'Neither am I. But you carry a lot of bags.'], [0, 'I like to take Make and Year with me.'], [1, 'Nobody needs them. I am minimal.'], [0, 'One relation has many of me.'], [1, 'And only one of me: the one they <b>designated</b>.'], [0, 'Were you ever NULL?'], [1, 'Never. That is <b>entity integrity</b>, coming soon.']]} />
          <${Hand}>${t('our joke, but every line is examinable', 'الدردشة من عندنا، بس كل سطر فيها ييجي في الامتحان')}</${Hand}>`, 5),

        page(html`
          ${HD('From one relation to a database', 'من relation واحدة لداتابيز كاملة')}
          <${Def}>${X('A <b>relational database schema S</b> is a set of relation schemas S = {R1, R2, ..., Rm} <b>and</b> a set of integrity constraints IC.', 'الـ <b>relational database schema</b> حاجتين: مجموعة relation schemas <b>ومعاها</b> مجموعة integrity constraints اسمها IC.')}</${Def}>
          <${P} small=${true}>${X('A <b>relational database state</b> is a set of relation states DB = {r1, r2, ..., rm}. Each ri is a state of Ri, and together they satisfy the constraints in IC.', 'الـ <b>relational database state</b> هي مجموعة الـ relation states. كل واحدة فيهم state لجدول من الجداول، ولازم كلهم يحققوا اللي في الـ IC.')}</${P}>
          <${Code} lines=${['S  = {R1, R2, ..., Rm} and IC', 'DB = {r1, r2, ..., rm}']} />
          <${Two} a=${A ? ['الـ valid state', 'محققة <b>كل</b> الـ integrity constraints.'] : ['Valid state', 'Satisfies <b>all</b> the integrity constraints.']} b=${A ? ['الـ invalid state', '<b>مش</b> محققاهم كلهم. واحد مكسور كفاية.'] : ['Invalid state', 'Does <b>not obey all</b> of them. One broken constraint is enough.']} />
          <${P} small=${true}>${X('<b>COMPANY</b> has m = 6 relation schemas: EMPLOYEE, DEPARTMENT, DEPT_LOCATIONS, PROJECT, WORKS_ON and DEPENDENT.', 'داتابيز <b>COMPANY</b> فيها 6 جداول: <span class="ltr">EMPLOYEE, DEPARTMENT, DEPT_LOCATIONS, PROJECT, WORKS_ON, DEPENDENT</span>')}</${P}>`, 6),

        page(html`<${Box} kind="exam">${mq('m-rdb', /^The database design that consists of multiple tables/)}</${Box}>
          <${Hand}>${t('matching data = foreign key meets primary key', 'كلمة matching data يعني foreign key قصاد primary key')}</${Hand}>`, 6),

        page(html`
          ${HD('No name tag, no entry', 'من غير رقم مفيش دخول')}
          <${Def}>${X('<b>Entity integrity constraint:</b> no primary key value can be <b>NULL</b>.', 'الـ <b>entity integrity constraint</b>: مفيش قيمة primary key ينفع تبقى <b>NULL</b>.')}</${Def}>
          <${P} small=${true}>${X('Why? The primary key identifies each tuple. A tuple with a NULL key could not be identified ‡. In a <b>composite</b> primary key no part can be NULL ‡.', 'ليه؟ لأن الـ primary key هو اللي بيميز كل صف، ولو NULL مش هنعرف نميزه ‡. ولو المفتاح <b>composite</b> يبقى ولا جزء فيه ينفع يبقى NULL ‡.')}</${P}>
          <${Data} name="WORKS_ON" pk=${[0, 1]} cols="1.3fr .9fr .9fr 1fr" head=${['Essn', 'Pno', 'Hours', '']} rows=${[['888665555', '20', 'NULL', 'fine ✓'], ['888665555', 'NULL', '10.0', 'rejected ✗'], ['NULL', '20', '10.0', 'rejected ✗']]} hot=${(r, c) => r > 0 && c === 3} />
          <${P} small=${true}>${X('The first row is in the slide\'s state. The other two are ours: they break the rule.', 'أول صف موجود في السلايد. الاتنين التانيين من عندنا، وبيكسروا القاعدة.')}</${P}>
          <${Hand}>${t('entity integrity looks at ONE relation', 'الـ entity integrity بتبص على جدول واحد')}</${Hand}>`, 7),

        page(html`
          ${HD('Two tables hold hands', 'جدولين ماسكين إيد بعض')}
          <${P} small=${true}>${X('The <b>referential integrity constraint</b> is specified <b>between two relations</b>. It maintains the <b>consistency among tuples</b> in the two relations.', 'الـ <b>referential integrity constraint</b> بتبقى <b>بين جدولين</b>، ووظيفتها إن الصفوف في الاتنين تفضل متوافقة.')}</${P}>
          <${Def}>${X('<b>Foreign key (FK):</b> a set of attributes in the referencing relation R1 that refers to the primary key PK of the referenced relation R2.', 'الـ <b>foreign key</b>: مجموعة attributes في جدول (referencing) بتشاور على الـ primary key بتاع جدول تاني (referenced).')}</${Def}>
          <${OL} items=${A ? ['الـ FK ليه <b>نفس الـ domain</b> بتاع الـ PK.', 'قيمة الـ FK يا إما <b>موجودة كقيمة PK</b> في صف من الجدول التاني، يا إما <b>NULL</b>.'] : ['The attributes in FK have the <b>same domain(s)</b> as the primary key attributes PK.', 'The value of FK in a tuple t1 of r1(R1) <b>either occurs as a value of PK</b> for some tuple t2 in r2(R2), <b>or is NULL</b>.']} />
          <${P} small=${true}>${X('All integrity constraints should be specified on the relational database schema.', 'كل الـ integrity constraints المفروض تتكتب على الـ database schema.')}</${P}>`, 7),

        page(html`
          ${HD('Is this Dno legal?', 'رقم القسم ده ينفع؟')}
          <${Data} name="DEPARTMENT" pk=${[1]} cols="1.4fr 1fr" head=${['Dname', 'Dnumber']} rows=${[['Research', '5'], ['Administration', '4'], ['Headquarters', '1']]} hot=${(r, c) => c === 1} />
          <${TB} cols="92px 1fr" rows=${A ? [['قيمة Dno', 'الحكم'], ['5', 'تمام، القسم موجود'], ['7', 'مخالفة: مفيش قسم 7'], ['NULL', 'ماشي مع القاعدة التانية، إلا لو Dno متعرف NOT NULL']] : [['Dno', 'Verdict'], ['5', 'legal: department 5 exists'], ['7', 'violation: there is no department 7'], ['NULL', 'obeys rule 2, unless Dno is declared NOT NULL']]} />
          <${P} small=${true}>${X('A foreign key can refer to <b>its own relation</b>: Super_ssn of EMPLOYEE refers to Ssn of EMPLOYEE. James Borg has Super_ssn = NULL: he has no supervisor.', 'الـ foreign key ممكن يشاور على <b>نفس جدوله</b>: العمود Super_ssn بيشاور على Ssn في نفس EMPLOYEE. و James Borg قيمته NULL لأنه مالوش مدير.')}</${P}>
          <${Hand}>${t('in a diagram: an arrow from the FK to the relation it references', 'في الرسم: سهم طالع من الـ FK للجدول اللي بيشاور عليه')}</${Hand}>`, 7),

        page(html`
          ${HD('Rules the DDL cannot say', 'قواعد مش بتتكتب بسهولة')}
          <${UL} items=${A ? ['الـ <b>semantic integrity constraint</b>: مرتب الموظف مايزيدش عن مرتب مديره المباشر. ممكن تتعمل بـ <b>triggers و assertions</b>، بس الأشهر إن <b>الـ application program</b> هو اللي يراجعها.', 'الـ <b>functional dependency</b>: علاقة بين مجموعتين attributes. قيمة X بتحدد قيمة <b>واحدة</b> لـ Y. مثال ‡: <span class="ltr">X → Y &nbsp; Ssn → Lname</span>'] : ['<b>Semantic integrity constraint:</b> the salary of an employee should not exceed the salary of the employee\'s supervisor. It can be specified with <b>triggers and assertions</b>, but it is more common to check it <b>within the application programs</b>.', '<b>Functional dependency constraint:</b> a functional relationship among two sets of attributes X and Y. The value of X determines a <b>unique</b> value of Y, written X → Y. Example ‡: Ssn → Lname.']} />
          <${Two} a=${A ? ['الـ state constraint', 'شروط لازم تحققها أي <b>valid state</b>. زي المفاتيح والـ entity والـ referential integrity ‡.'] : ['State constraint', 'What a <b>valid state</b> must satisfy. Keys, entity and referential integrity ‡.']} b=${A ? ['الـ transition constraint', 'شروط على <b>تغيير الـ state</b>. المرتب يزيد بس. لازم تقارن القديم بالجديد.'] : ['Transition constraint', 'Deals with <b>state changes</b>. A salary can only increase: compare the old state with the new.']} />
          <${Hand}>${t('state = a photo. transition = two photos', 'الـ state صورة واحدة، والـ transition صورتين (من عندنا)')}</${Hand}>`, 8),

        page(html`<${Fig} name="db-salary-rules" head=${t('Give Alicia a new salary', 'ادي Alicia مرتب جديد')} />`, 8),

        page(html`
          ${HD('COMPANY: the staff', 'داتابيز COMPANY: الموظفين')}
          <${Data} name="EMPLOYEE (5 of its 10 columns)" pk=${[1]} cols="1.3fr 1.2fr .8fr 1.2fr .5fr" head=${['Name', 'Ssn', 'Salary', 'Super_ssn', 'Dno']} rows=${EMP} />
          <${P} small=${true}>${X('8 tuples, degree 10: <b>Fname, Minit, Lname</b>, Ssn, Bdate, Address, Sex, Salary, Super_ssn, Dno. We joined the names to save room. This is <b>one possible state</b>, and the whole term uses it.', 'عندنا 8 صفوف، والـ degree بـ 10: <span class="ltr">Fname, Minit, Lname, Ssn, Bdate, Address, Sex, Salary, Super_ssn, Dno</span>إحنا جمعنا الاسم في عمود عشان المساحة. ودي <b>state واحدة ممكنة</b>، وشغالين عليها طول الترم.')}</${P}>`, 9),

        page(html`
          ${HD('COMPANY: departments and projects', 'داتابيز COMPANY: الأقسام والمشاريع')}
          <${Data} name="DEPARTMENT" pk=${[1]} cols="1.35fr .8fr 1.05fr 1.05fr" head=${['Dname', 'Dnumber', 'Mgr_ssn', 'Mgr_start_<wbr>date']} rows=${[['Research', '5', '333445555', '1988-05-22'], ['Administration', '4', '987654321', '1995-01-01'], ['Headquarters', '1', '888665555', '1981-06-19']]} />
          <${Data} name="PROJECT" pk=${[1]} cols="1.5fr .9fr 1fr .6fr" head=${['Pname', 'Pnumber', 'Plocation', 'Dnum']} rows=${[['ProductX', '1', 'Bellaire', '5'], ['ProductY', '2', 'Sugarland', '5'], ['ProductZ', '3', 'Houston', '5'], ['Computerization', '10', 'Stafford', '4'], ['Reorganization', '20', 'Houston', '1'], ['Newbenefits', '30', 'Stafford', '4']]} />
          <${P} small=${true}>${X('<b>DEPT_LOCATIONS:</b> (1, Houston), (4, Stafford), (5, Bellaire), (5, Sugarland), (5, Houston). Dnumber repeats, so the key is {Dnumber, Dlocation}.', 'جدول <b>DEPT_LOCATIONS</b>: <span class="ltr">(1, Houston), (4, Stafford), (5, Bellaire), (5, Sugarland), (5, Houston)</span>رقم القسم متكرر، فالمفتاح هو العمودين مع بعض.')}</${P}>`, 9),

        page(html`
          ${HD('COMPANY: who works on what', 'مين شغال على إيه')}
          <${Data} name="WORKS_ON: 16 tuples, key {Essn, Pno}" cols="1fr 1.75fr" head=${['Essn', 'Pno (Hours)']} rows=${[['123456789', '1 (32.5), 2 (7.5)'], ['666884444', '3 (40.0)'], ['453453453', '1 (20.0), 2 (20.0)'], ['333445555', '2, 3, 10, 20 (10.0 each)'], ['999887777', '30 (30.0), 10 (10.0)'], ['987987987', '10 (35.0), 30 (5.0)'], ['987654321', '30 (20.0), 20 (15.0)'], ['888665555', '20 (NULL)']]} hot=${(r, c) => r === 7 && c === 1} />
          <${P} small=${true}>${X('We grouped the rows by employee to save room. In the real table each pair is <b>its own row</b>: one cell, one value!', 'جمعنا الصفوف لكل موظف عشان المساحة. في الجدول الحقيقي كل زوج في <b>صف لوحده</b>: خانة واحدة، قيمة واحدة!')}</${P}>
          <${Box} kind="watch">${S('The last Hours is NULL, so this state permits it. The CREATE TABLE of Lecture 5 says NOT NULL: the two slides disagree ‡.', 'آخر قيمة في Hours هي NULL، يعني مسموح بيها هنا. لكن الـ CREATE TABLE في المحاضرة 5 كاتبها NOT NULL: السلايدين مش متفقين ‡.')}</${Box}>`, 9),

        page(html`
          ${HD('COMPANY: the families', 'داتابيز COMPANY: التابعين')}
          <${Data} name="DEPENDENT: 7 tuples" pk=${[0, 1]} cols="1.15fr 1.35fr 1.1fr" head=${['Essn', 'Dependent_name', 'Relationship']} rows=${[['333445555', 'Alice', 'Daughter'], ['333445555', 'Theodore', 'Son'], ['333445555', 'Joy', 'Spouse'], ['987654321', 'Abner', 'Spouse'], ['123456789', 'Michael', 'Son'], ['123456789', 'Alice', 'Daughter'], ['123456789', 'Elizabeth', 'Spouse']]} hot=${(r, c) => c === 1 && (r === 0 || r === 5)} />
          <${P} small=${true}>${X('The slide also has the columns Sex and Bdate.', 'السلايد فيها كمان العمودين Sex و Bdate.')}</${P}>
          <${Box} kind="brain">${S('Alice is here twice. So what is the primary key?', 'اسم Alice موجود مرتين. يبقى الـ primary key إيه؟')}</${Box}>
          <${Reveal} id="r-alice">${S('{Essn, Dependent_name}. The two Alices belong to two different employees, so the name alone is not a key.', 'المفتاح هو <span class="ltr">{Essn, Dependent_name}</span>الاتنين Alice تبع موظفين مختلفين، فالاسم لوحده مش key.')}</${Reveal}>`, 9),

        page(html`<${Fig} name="db-company-follow" head=${t('Tap a person, follow the foreign keys', 'دوس على موظف وامشي ورا الـ foreign keys')} />`, 9),

        page(html`
          ${HD('The drawing the exams want', 'الرسمة اللي الامتحان عايزها')}
          <${P} small=${true}>${X('Draw each relation as a <b>row of boxes</b>, <b>underline</b> the primary key, and draw <b>one arrow for each foreign key</b>, from the foreign key to the primary key it refers to. The exams call it the "referential constraints schema".', 'ارسم كل relation <b>صف مربعات</b>، وحط <b>خط</b> تحت الـ primary key، وارسم <b>سهم لكل foreign key</b> رايح للـ primary key. الامتحان بيسميها "referential constraints schema".')}</${P}>
          <${TB} cols="1.35fr 1.2fr" rows=${[[t('Foreign key', 'الـ foreign key'), t('Refers to', 'بيشاور على')], ['EMPLOYEE.<wbr>Super_ssn', 'EMPLOYEE.Ssn'], ['EMPLOYEE.Dno', 'DEPARTMENT.<wbr>Dnumber'], ['DEPARTMENT.<wbr>Mgr_ssn', 'EMPLOYEE.Ssn'], ['DEPT_LOCATIONS.<wbr>Dnumber', 'DEPARTMENT.<wbr>Dnumber'], ['PROJECT.Dnum', 'DEPARTMENT.<wbr>Dnumber'], ['WORKS_ON.Essn', 'EMPLOYEE.Ssn'], ['WORKS_ON.Pno', 'PROJECT.Pnumber'], ['DEPENDENT.Essn', 'EMPLOYEE.Ssn']]} />
          <${Hand}>${t('8 arrows: 4 to Ssn, 3 to Dnumber, 1 to Pnumber', 'عندنا 8 أسهم: 4 للـ Ssn و 3 للـ Dnumber و 1 للـ Pnumber')}</${Hand}>`, 10),

        page(html`<${Fig} name="db-fk-arrows" head=${t('Watch the eight arrows appear', 'اتفرج على التمن أسهم')} />`, 10),

        page(html`
          ${HD('Where does the arrow end?', 'السهم رايح فين؟')}
          <${Match} id="mt-fk" left=${['Super_ssn', 'Dno', 'WORKS_ON.Pno', 'Mgr_ssn']} right=${A ? ['مدير القسم، موظف', 'المشروع اللي شغالين عليه', 'المدير المباشر، موظف برضه', 'قسم الموظف'] : ['manager of the department: an employee', 'the project worked on', 'supervisor: also an employee', 'the department of the employee']} answer=${[2, 3, 1, 0]} />
          <${UL} items=${A ? ['<b>الأسامي ممكن تختلف</b>: Dno و Dnum و Dnumber تلاتتهم أرقام أقسام. اللي لازم يبقى واحد هو الـ domain.', 'الـ foreign key ممكن يبقى <b>جزء من primary key</b>: زي Essn و Pno في WORKS_ON، و Essn في DEPENDENT، و Dnumber في DEPT_LOCATIONS. ساعتها مستحيل يبقى NULL بسبب الـ entity integrity.'] : ['<b>The names may differ:</b> Dno, Dnum and Dnumber all hold department numbers. The domain must be the same, not the name.', '<b>A foreign key may be part of a primary key:</b> Essn and Pno in WORKS_ON, Essn in DEPENDENT, Dnumber in DEPT_LOCATIONS. It can never be NULL, because of entity integrity.']} />`, 10),

        page(html`
          ${HD('Changing the state', 'نغيّر الـ state')}
          <${P} small=${true}>${X('Operations are <b>retrievals</b> (only read, the state stays) and <b>updates</b>. Three basic operations change the states of relations:', 'العمليات نوعين: <b>retrievals</b> بتقرا بس، و <b>updates</b>. وتلات عمليات أساسية بتغير الـ state:')}</${P}>
          <${TB} cols="78px 1fr" rows=${A ? [['العملية', 'بتعمل إيه'], ['Insert', 'لستة قيم لصف جديد t يدخل في R'], ['Delete', 'تمسح صفوف'], ['Update', 'أو <b>Modify</b>: تغير قيم في صفوف موجودة']] : [['Operation', 'What it does'], ['Insert', 'provides a <b>list of attribute values for a new tuple t</b> to be inserted into R'], ['Delete', 'removes tuples'], ['Update', 'or <b>Modify</b>: changes values of existing tuples']]} />
          <${Def}>${X('If an insertion violates one or more constraints, the <b>default option is to reject the insertion</b>.', 'لو الإضافة كسرت constraint أو أكتر، <b>التصرف الافتراضي هو رفض الإضافة</b>.')}</${Def}>
          <${Hand} red=${true}>${t('Insert can violate all four: domain, key, entity, referential ‡', 'الـ Insert ممكن يكسر الأربعة كلهم ‡')}</${Hand}>`, 11),

        page(html`
          ${HD('Five people want to join', 'خمسة عايزين يدخلوا')}
          <${P} small=${true}>${X('New EMPLOYEE tuples, on the COMPANY state. Cover the right column and decide.', 'صفوف جديدة لجدول EMPLOYEE. غطي العمود اليمين في الجدول وقرر إنت.')}</${P}>
          <div dir="ltr"><${TB} cols="1.15fr 1.5fr" rows=${[[t('New tuple', 'الصف الجديد'), t('Result', 'النتيجة')], ['Ssn 677678989, Dno 4, Super_ssn NULL', t('<b>Accepted.</b> New key, department 4 exists, no supervisor', '<b>مقبول.</b> رقم جديد، والقسم 4 موجود، ومالوش مدير')], ['Ssn 999887777, Dno 4', t('Rejected, <b>key</b>: Alicia Zelaya has this Ssn', 'مرفوض، <b>key</b>: الرقم ده بتاع Alicia')], ['Ssn NULL, Dno 4', t('Rejected, <b>entity integrity</b>: the primary key is NULL', 'مرفوض، <b>entity integrity</b>: المفتاح NULL')], ['Ssn 677678989, Dno 7', t('Rejected, <b>referential integrity</b>: no department 7', 'مرفوض، <b>referential integrity</b>: مفيش قسم 7')], ["Ssn 677678989, Dno 'Research'", t('Rejected, <b>domain</b>: Dno must be an integer', 'مرفوض، <b>domain</b>: رقم القسم لازم رقم صحيح')]]} /></div>`, 11),

        page(html`<${Fig} name="db-bouncer" head=${t('Try to get past the bouncer', 'حاول تعدي من البواب')} />`, 11),

        page(html`
          ${HD('Delete has one enemy', 'الـ Delete ليه عدو واحد')}
          <${P} small=${true}>${X('Delete <b>can violate only referential integrity</b>: when the deleted tuple is <b>referenced by foreign keys from other tuples</b>. The options:', 'المسح ممكن يكسر <b>الـ referential integrity بس</b>: لما صفوف تانية تكون <b>بتشاور بـ foreign key</b> على الصف اللي بيتمسح. والاختيارات:')}</${P}>
          <${TB} cols="84px 1fr 1.25fr" rows=${A ? [['الاختيار', 'الصف نفسه', 'اللي بيشاوروا عليه'], ['Restrict', 'مش بيتمسح', 'زي ما هم'], ['Cascade', 'بيتمسح', 'بيتمسحوا كمان'], ['Set null', 'بيتمسح', 'بيفضلوا، والـ FK يبقى NULL'], ['Set default', 'بيتمسح', 'بيفضلوا، والـ FK ياخد القيمة الافتراضية']] : [['Option', 'The tuple', 'Those that refer to it'], ['Restrict', 'not deleted: rejected', 'not changed'], ['Cascade', 'deleted', 'deleted too'], ['Set null', 'deleted', 'kept, foreign key becomes NULL'], ['Set default', 'deleted', 'kept, foreign key takes the default value']]} />
          <${Box} kind="watch">${S('Set null cannot be used if the foreign key is <b>part of a primary key</b> or declared NOT NULL ‡.', 'الـ set null مش بينفع لو الـ foreign key <b>جزء من primary key</b> أو متعرف NOT NULL ‡.')}</${Box}>`, 12),

        page(html`
          ${HD('Three deletes, from easy to hard', 'تلات مرات مسح')}
          <${OL} items=${A ? ['<b>سهل:</b> امسح من WORKS_ON الصف بتاع Essn رقم 999887777 و Pno رقم 10. مفيش جدول بيشاور على WORKS_ON، فالمسح <b>مقبول</b>.', '<b>فيه مشكلة:</b> امسح الموظفة 999887777. فيه صفين في WORKS_ON بيشاوروا عليها. الـ restrict هترفض، والـ cascade هتمسح الصفين كمان: 16 يبقوا 14.', '<b>كبير:</b> امسح Franklin Wong رقم 333445555. متشاور عليه من <b>أربع أماكن</b>.'] : ['<b>Easy:</b> delete the WORKS_ON tuple with Essn = 999887777 and Pno = 10. Nothing refers to WORKS_ON: <b>accepted</b>.', '<b>A problem:</b> delete the EMPLOYEE tuple with Ssn = 999887777. Two WORKS_ON tuples refer to it. Restrict rejects; cascade also deletes the two (16 become 14).', '<b>Bigger:</b> delete Ssn = 333445555, Franklin Wong. He is referenced from <b>four places</b>.']} />
          <${TB} cols="1.6fr 1fr" rows=${A ? [['مين بيشاور على Franklin', 'كام صف'], ['EMPLOYEE.Super_ssn', '3 موظفين'], ['DEPARTMENT.Mgr_ssn', 'القسم 5'], ['WORKS_ON.Essn', '4 صفوف'], ['DEPENDENT.Essn', '3 صفوف']] : [['Refers to Franklin', 'Tuples'], ['EMPLOYEE.Super_ssn', '3 employees'], ['DEPARTMENT.Mgr_ssn', 'department 5'], ['WORKS_ON.Essn', '4'], ['DEPENDENT.Essn', '3']]} />`, 12),

        page(html`<${Fig} name="db-delete-options" head=${t('Same delete, three options', 'نفس المسح بتلات اختيارات')} />`, 12),

        page(html`<${Box} kind="pencil" title=${PQ}>${xq('x-wong', /^Franklin Wong \(333445555\) is deleted after/)}</${Box}>`, 12),

        page(html`
          ${HD('Update: it depends on the column', 'الـ Update: على حسب العمود')}
          <${P} small=${true}>${X('Update changes values of existing tuples. You must <b>specify a condition on attributes</b> to select the tuple (or tuples). Here: Ssn = 999887777, Alicia.', 'الـ Update بيغير قيم في صفوف موجودة، ولازم <b>شرط على الـ attributes</b> يحدد أنهي صفوف. مثالنا على الموظفة 999887777 (Alicia).')}</${P}>
          <${TB} cols="1.05fr 1.6fr" rows=${A ? [['التعديل', 'النتيجة'], ['Salary → 28000', 'مقبول. مش PK ومش FK، فغالبًا مفيش مشكلة، طالما القيمة في الـ domain ‡'], ['Dno → 1', 'مقبول، القسم 1 موجود'], ['Dno → 7', 'مخالفة referential integrity'], ['Ssn → 987654321', 'مخالفة key: الرقم بتاع Jennifer Wallace'], ['Ssn → 111111111', 'رقم جديد، بس WORKS_ON لسه بيشاور على القديم: referential integrity، إلا لو cascade']] : [['Change', 'Result'], ['Salary → 28000', 'accepted: neither PK nor FK, usually no problems (still in the domain ‡)'], ['Dno → 1', 'accepted: department 1 exists'], ['Dno → 7', 'violates referential integrity'], ['Ssn → 987654321', 'violates the key constraint: Jennifer Wallace has it'], ['Ssn → 111111111', 'new value, but WORKS_ON still refers to the old one: referential integrity, unless cascaded']]} />
          <${Hand}>${t('changing a primary key = delete one, insert another', 'تغيير الـ primary key كأنك مسحت صف وحطيت غيره')}</${Hand}>`, 13),

        page(html`
          ${HD('Who can break what?', 'مين بيكسر إيه؟')}
          <${TB} cols="1.15fr .8fr .8fr 1.25fr" rows=${A ? [['الـ constraint', 'Insert', 'Delete', 'Update'], ['Domain', 'ممكن', 'لأ', 'ممكن ‡'], ['Key', 'ممكن', 'لأ', 'لو الـ PK اتغير'], ['Entity integrity', 'ممكن', 'لأ', 'لو الـ PK بقى NULL'], ['Referential integrity', 'ممكن', 'ممكن', 'لو PK أو FK اتغير']] : [['Constraint', 'Insert', 'Delete', 'Update'], ['Domain', 'can', 'no', 'can ‡'], ['Key', 'can', 'no', 'if the PK changes'], ['Entity integrity', 'can', 'no', 'if the PK becomes NULL'], ['Referential integrity', 'can', 'can', 'if a PK or an FK changes']]} />
          <${Hand}>${t('learn the Delete column first: one yes', 'احفظ عمود الـ Delete الأول: واحدة بس')}</${Hand}>
          <${Dumb} qa=${A ? [['ليه المسح مش بيكسر الـ key؟', 'لأنه بيشيل قيم ومش بيضيف. مفيش قيمة جديدة تتكرر أو تبقى NULL ‡.']] : [['Why can a delete not break a key?', 'It removes values and adds none, so nothing new can repeat or be NULL ‡.']]} />`, 13),

        page(html`
          ${HD('All of it, or nothing', 'كله يا بلاش')}
          <${Def}>${X('A <b>transaction</b> is an <b>executing program</b> that includes some database operations (retrievals, insertions, deletions, updates) and <b>must leave the database in a valid or consistent state</b>.', 'الـ <b>transaction</b> هو <b>برنامج بيتنفذ</b> جواه عمليات على الداتابيز (قراية وإضافة ومسح وتعديل)، و<b>لازم يسيب الداتابيز في حالة valid أو consistent</b>.')}</${Def}>
          <${P} small=${true}>${X('Example ‡: a bank transfer takes 100 from one account and adds 100 to another. Doing only the first half leaves an inconsistent state, so the two updates form <b>one transaction</b>.', 'مثال ‡: تحويل في البنك بيشيل 100 من حساب ويضيف 100 لحساب تاني. لو عملنا النص الأول بس تبقى الداتابيز غلط، فالخطوتين مع بعض <b>transaction واحدة</b>.')}</${P}>
          <${P} small=${true}>${X('<b>OnLine Transaction Processing (OLTP) systems</b> execute transactions at rates that reach <b>several hundred per second</b>.', 'أنظمة الـ <b>OLTP</b> (اختصار OnLine Transaction Processing) بتنفذ transactions بمعدل بيوصل لـ <b>كذا مية في الثانية</b>.')}</${P}>
          <${Talk} who="cust">${t('My 100 left, and never arrived?', 'الـ 100 بتوعي خرجوا وماوصلوش؟')}</${Talk}>
          <${Talk} who="proc" flip=${true}>${t('Not with me. I finish both steps.', 'مش معايا. أنا بخلص الخطوتين.')}</${Talk}>`, 13),

        page(html`
          ${HD('Exam corner: definitions', 'ركن الامتحان: التعريفات')}
          ${Q('Define: tuple, relation, relational database, domain, null values.')}
          <${Ans} id="e-1" re=${/^Define: tuple/} />
          <${Hand}>${t('course book, exercise 3.8.1: write, then open', 'تمرين 3.8.1 في كتاب المادة: اكتب وبعدها افتح')}</${Hand}>`, 13),

        page(html`
          ${HD('Exam corner: five keys', 'ركن الامتحان: خمس مفاتيح')}
          ${Q('Define: super key, candidate key, primary key, composite key, foreign key. Give an example of each.')}
          <${Ans} id="e-2" re=${/^Define: super key/} />`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ relation جدول، والـ tuple صف، والـ attribute عمود، والـ degree عدد الأعمدة.', 'الـ relation عبارة عن set: مفيش ترتيب للصفوف ومفيش تكرار. وكل قيمة atomic.', 'الـ NULL: مش معروفة، أو موجودة ومش متاحة، أو مش بتنطبق.', 'أنواع الـ constraints: implicit و explicit و business rules.', 'الـ key هو superkey لكن minimal. والـ primary key هو الـ candidate اللي اخترناه.', 'الـ entity integrity: مفيش primary key بـ NULL.', 'الـ foreign key: قيمته موجودة كـ PK، أو NULL.', 'الـ Delete بيكسر الـ referential integrity بس: restrict أو cascade أو set null أو set default.', 'الـ transaction لازم تسيب الداتابيز consistent.'] : ['Relation = table, tuple = row, attribute = column, degree = number of columns.', 'A relation is a set: no order, no duplicates. Every value is atomic.', 'NULL: unknown, exists but not available, or does not apply.', 'Constraints: implicit, explicit (DDL), application-based.', 'Key = minimal superkey. Primary key = the chosen candidate key.', 'Entity integrity: no primary key value is NULL.', 'Foreign key: occurs as a PK value, or is NULL.', 'Delete can break only referential integrity: restrict, cascade, set null, set default.', 'A transaction must leave a valid, consistent state.']} />
          <${Hand}>${t('close the book and say them aloud', 'اقفل الكتاب وقولهم بصوت عالي')}</${Hand}>`, 13),

        page(html`
          ${HD('Your turn', 'دورك')}
          <${P}>${X('You know the rules. Next to come: writing them in SQL, in Lecture 5.', 'كده عرفت القواعد. وفي المحاضرة 5 هتكتبها بنفسك بالـ SQL.')}</${P}>
          <${P} small=${true}>${X('The other essay questions of this lecture, with full answers, are in the notes\' Q&A.', 'باقي الأسئلة المقالية بتاعة المحاضرة بإجاباتها موجودة في الـ Q&A.')}</${P}>
          <div className="hf-row"><${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the quiz', 'حل الكويز')}</${Go}><${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Cards', 'الكروت')}</${Go}><${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Notes', 'الملخص')}</${Go}></div>
          <${Talk} who="table">${t('Now nobody writes just anything in me.', 'دلوقتي محدش يكتب فيّا أي كلام.')}</${Talk}>`, 13)
      ];
    }
  };
})();
