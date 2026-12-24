// Head First chapter for Introduction to Database Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  if (!document.getElementById('hf-css-db5')) {
    const s = document.createElement('style'); s.id = 'hf-css-db5';
    s.textContent = `
.hfb .hf-db5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db5-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-db5-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-db5-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db5-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db5-tb.data{ direction:ltr; text-align:left; } .hfb .hf-db5-tb.data > span{ font:500 13px/1.25 var(--body); padding:3px 5px; } .hfb .hf-db5-tb.data > span.h{ font-weight:800; } .hfb .hf-db5-tb.data > span.hot{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; } .hfb .hf-db5-tb.data > span.pk{ text-decoration:underline; }
.hfb .hf-db5-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-db5-cap{ font:800 14px/1.2 var(--body); margin:0 0 3px; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-db5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-db5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-db5-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db5-two p{ line-height:1.52; }
.hfb .hf-db5-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-db5-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-db5-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-db5-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db5-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-db5-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-db5-tf{ display:grid; gap:9px; direction:ltr; text-align:left; }
.hfb .hf-db5-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-db5-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-db5-tf .r small{ display:block; font:600 12px/1.3 var(--body); color:var(--graphite); }
.hfb .hf-db5-tf .b{ display:flex; gap:5px; } .hfb .hf-db5-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; }
.hfb .hf-db5-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-db5-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-db5-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-db5-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-db5-c .hf-code{ font-size:13.5px; line-height:1.38; padding:6px 10px; direction:ltr; text-align:left; } .hfb .hf-db5-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-db5-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-db5-src{ margin:0 0 -4px; direction:ltr; text-align:left; font:600 12.5px/1.2 var(--body); text-transform:uppercase; letter-spacing:.06em; color:var(--graphite); }
.hfb .hf-db5-ans{ margin:0; direction:ltr; text-align:left; display:grid; gap:4px; } .hfb .hf-db5-ans p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); }
.hfb .hf-db5-nest{ border:2px solid var(--hf-line); border-radius:12px; padding:7px 9px; text-align:center; direction:ltr; font:800 14px/1.3 var(--body); color:var(--ink); } .hfb .hf-db5-nest .hf-db5-nest{ margin-top:6px; border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 9%, var(--paper)); } .hfb .hf-db5-nest small{ display:block; font:500 13px/1.3 var(--body); }
`;
    document.head.appendChild(s);
  }
  // several True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-db5-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p>${q.src && html`<small>${q.src}</small>`}${TT(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-db5-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : TT(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }
  // the statements of the lecture and the answers of the exam papers, line by line
  const C = {
    EMP: ['CREATE TABLE EMPLOYEE (', ' Fname VARCHAR(15) NOT NULL,', ' Minit CHAR,', ' Lname VARCHAR(15) NOT NULL,', ' Ssn CHAR(9) NOT NULL,', ' Bdate DATE,', ' Address VARCHAR(30),', ' Sex CHAR,', ' Salary DECIMAL(10,2),', ' Super_ssn CHAR(9),', ' Dno INT NOT NULL,', ' PRIMARY KEY (Ssn),', ' FOREIGN KEY (Super_ssn)', '  REFERENCES EMPLOYEE(Ssn),', ' FOREIGN KEY (Dno)', '  REFERENCES DEPARTMENT(Dnumber)', ');'],
    DEP: ['CREATE TABLE DEPARTMENT (', ' Dname VARCHAR(15) NOT NULL,', ' Dnumber INT NOT NULL,', ' Mgr_ssn CHAR(9) NOT NULL,', ' Mgr_start_date DATE,', ' PRIMARY KEY (Dnumber),', ' UNIQUE (Dname),', ' FOREIGN KEY (Mgr_ssn)', '  REFERENCES EMPLOYEE(Ssn)', ');'],
    LOC: ['CREATE TABLE DEPT_LOCATIONS (', ' Dnumber INT NOT NULL,', ' Dlocation VARCHAR(15) NOT NULL,', ' PRIMARY KEY (Dnumber, Dlocation),', ' FOREIGN KEY (Dnumber)', '  REFERENCES DEPARTMENT(Dnumber)', ');'],
    PRO: ['CREATE TABLE PROJECT (', ' Pname VARCHAR(15) NOT NULL,', ' Pnumber INT NOT NULL,', ' Plocation VARCHAR(15),', ' Dnum INT NOT NULL,', ' PRIMARY KEY (Pnumber),', ' UNIQUE (Pname),', ' FOREIGN KEY (Dnum)', '  REFERENCES DEPARTMENT(Dnumber)', ');'],
    WOR: ['CREATE TABLE WORKS_ON (', ' Essn CHAR(9) NOT NULL,', ' Pno INT NOT NULL,', ' Hours DECIMAL(3,1) NOT NULL,', ' PRIMARY KEY (Essn, Pno),', ' FOREIGN KEY (Essn)', '  REFERENCES EMPLOYEE(Ssn),', ' FOREIGN KEY (Pno)', '  REFERENCES PROJECT(Pnumber)', ');'],
    DPT: ['CREATE TABLE DEPENDENT (', ' Essn CHAR(9) NOT NULL,', ' Dependent_name VARCHAR(15) NOT NULL,', ' Sex CHAR,', ' Bdate DATE,', ' Relationship VARCHAR(8),', ' PRIMARY KEY (Essn, Dependent_name),', ' FOREIGN KEY (Essn)', '  REFERENCES EMPLOYEE(Ssn)', ');'],
    PER: ['CREATE TABLE Persons (', '  PersonID int NOT NULL PRIMARY KEY,', '  LastName varchar(255) NOT NULL,', '  FirstName varchar(255),', '  Age int CHECK (Age >= 18),', '  City varchar(255) DEFAULT \'giza\'', ');'],
    ORD: ['CREATE TABLE Orders (', '  OrderID int NOT NULL PRIMARY KEY,', '  OrderNumber int NOT NULL,', '  PersonID int,', '  FOREIGN KEY (PersonID)', '    REFERENCES Persons(PersonID)', ');'],
    xBANK: ['CREATE TABLE BANK (', '  Code INT NOT NULL,', '  Name VARCHAR(30) NOT NULL,', '  Address VARCHAR(50),', '  PRIMARY KEY (Code)', ');'],
    xCUST: ['CREATE TABLE CUSTOMER (', '  SSN CHAR(9) NOT NULL,', '  Name VARCHAR(30) NOT NULL,', '  Phone VARCHAR(15),', '  Address VARCHAR(50),', '  PRIMARY KEY (SSN)', ');'],
    xMARK: ['CREATE TABLE EMPLOYEE (', '  SSN VARCHAR(15) NOT NULL,', '  Fname VARCHAR(15) NOT NULL,', '  Lname VARCHAR(15) NOT NULL,', '  Address VARCHAR(30),', '  Sex CHAR(1),', '  BDate DATE,', '  PRIMARY KEY (SSN)', ');'],
    xCOMP: ['CREATE TABLE EMPLOYEE (', '  Ssn CHAR(9) NOT NULL,', '  Fname VARCHAR(15) NOT NULL,', '  Lname VARCHAR(15) NOT NULL,', '  Address VARCHAR(30),', '  Salary DECIMAL(10,2),', '  Sex CHAR(1),', '  Bdate DATE,', '  Super_ssn CHAR(9),', '  Dno INT NOT NULL,', '  PRIMARY KEY (Ssn),', '  FOREIGN KEY (Super_ssn)', '    REFERENCES EMPLOYEE(Ssn),', '  FOREIGN KEY (Dno)', '    REFERENCES DEPARTMENT(Dnumber)', ');'],
    xMAIL: ['ALTER TABLE EMPLOYEE', 'ADD EMail VARCHAR(30);'],
    xBOOK: ['CREATE TABLE BOOK (', '  ISBN VARCHAR(13) NOT NULL,', '  Title VARCHAR(50) NOT NULL,', '  Type VARCHAR(15) NOT NULL,', '  Page_Count INT NOT NULL,', '  Price INT NOT NULL,', '  Publisher_ID INT NOT NULL,', '  PRIMARY KEY (ISBN),', '  FOREIGN KEY (Publisher_ID)', '    REFERENCES PUBLISHER(Publisher_ID)', ');'],
    xDEPC: ['CREATE TABLE DEPARTMENT (', '  D_Name VARCHAR(15) NOT NULL,', '  Location VARCHAR(15) NOT NULL,', '  Instructor_ID INT NOT NULL,', '  PRIMARY KEY (D_Name),', '  FOREIGN KEY (Instructor_ID)', '    REFERENCES', '      INSTRUCTOR(Instructor_ID)', ');'],
    xPROJ: ['CREATE TABLE PROJECTS (', '  Code CHAR(5) NOT NULL,', '  Name VARCHAR(15) NOT NULL,', '  Location VARCHAR(15) NOT NULL,', '  PRIMARY KEY (Code)', ');'],
    xEMP2: ['CREATE TABLE EMPLOYEE (', '  Ssn CHAR(9) NOT NULL,', '  Fname VARCHAR(20) NOT NULL,', '  Lname VARCHAR(20),', '  Address VARCHAR(30),', '  Dno VARCHAR(5) NOT NULL,', '  PRIMARY KEY (Ssn),', '  FOREIGN KEY (Dno)', '    REFERENCES DEPARTMENT(Code)', ');'],
    xDEPM: ['CREATE TABLE DEPARTMENT (', '  D_Number INT NOT NULL,', '  Name VARCHAR(15) NOT NULL,', '  Location VARCHAR(15),', '  Manager CHAR(9) NOT NULL,', '  Start_Date DATE,', '  End_Date DATE,', '  PRIMARY KEY (D_Number),', '  FOREIGN KEY (Manager)', '    REFERENCES EMPLOYEE(Ssn)', ');']
  };
  const PUB = ["CREATE TABLE PUBLISHER (","  Publisher_ID INT NOT NULL,","  Name VARCHAR(30) NOT NULL,","  Address VARCHAR(50),","  Phone VARCHAR(15),","  PRIMARY KEY (Publisher_ID)",");"];

  H.chapters.db[5] = {
    title: 'SQL: Creating Tables, Data Types and Constraints', kicker: 'Chapter 5', run: 'create, constrain, alter',
    ar: { title: 'الـ SQL: عمل الجداول والأنواع والـ constraints', kicker: 'الفصل 5', run: 'الـ create والـ constraints والـ alter' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 5), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[5]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // mq: the doctors' questions (with src); pq: practice questions of the Quiz tab; xq: the extra practice questions
      const ask = (id, re, bank, src) => { const L = lec[bank], i = L.findIndex(x => re.test(strip(x.q)) && (src == null || !!x.src === src)); return [L[i], ((arL[bank] || [])[i])]; };
      const Ask = ([q, why], id) => html`<${MCQ} id=${id} q=${q} why=${why} />`;
      const mq = (id, re) => Ask(ask(id, re, 'quiz', true), id), pq = (id, re) => Ask(ask(id, re, 'quiz', false), id), xq = (id, re) => Ask(ask(id, re, 'extra'), id), PQ = t('Practice questions', 'أسئلة تدريب');
      const tf = (id, res, src = true) => html`<${TrueFalse} id=${id} qs=${res.map(re => ask(id, re, 'quiz', src))} />`;
      // an answer of the Q&A tab, in the exam's language, opened with a tap
      const Ans = ({ id, re, from = 0, to = 99 }) => { const q = lec.qa.find(x => re.test(x[0])); return html`<${Reveal} id=${id}><div className="hf-db5-ans hf-in">${q[1].split('\n').slice(from, to).map((x, i) => html`<p key=${i}>${x}</p>`)}</div></${Reveal}>`; };
      const SEC = lec.notes.map((s, i) => A && arL.notes ? arL.notes[i].h : s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const HD = (en, ar) => html`<${H2}>${t(en, ar)}</${H2}>`;
      const Q = s => html`<p className="hf-db5-q">${T(s)}</p>`;
      const Src = s => html`<p className="hf-db5-src">${s}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-db5-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-db5-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      // a data table: hot(row, col) marks cells, pk lists the underlined columns
      const Data = ({ name, cols, head, rows, hot, pk = [] }) => html`<div className="hf-in">${name && html`<p className="hf-db5-cap">${name}</p>`}<div className="hf-db5-tb data" style=${{ gridTemplateColumns: cols }}>${head.map((c, j) => html`<span key=${'h' + j} className=${'h' + (pk.includes(j) ? ' pk' : '')}>${TT(c)}</span>`)}${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${hot && hot(i, j) ? 'hot' : ''}>${c}</span>`))}</div></div>`;
      const Code = ({ lines }) => html`<div className="hf-db5-c"><${K.Code} lines=${lines} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-db5-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          ${HD('Before we start', 'قبل ما نبدأ')}
          <${Box} kind="brain">${S('In Lecture 3 you drew tables with keys and arrows. Now someone gives you an empty computer. <b>Which words</b> do you type so that it builds the table, refuses a double key, and refuses a department that does not exist?', 'في المحاضرة 3 رسمت جداول ومفاتيح وأسهم. دلوقتي قدامك كمبيوتر فاضي. <b>تكتبله إيه</b> عشان يعمل الجدول، ويرفض المفتاح المتكرر، ويرفض قسم مش موجود؟')}</${Box}>
          <${P} small=${true}>${X('The answer is one statement: <b>CREATE TABLE</b>. Every line of it is a sentence you already know.', 'الإجابة أمر واحد: <b>CREATE TABLE</b>. وكل سطر فيه جملة إنت عارفها قبل كده.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Write the code on paper</b> before you open an answer. The exam is on paper too.', '<b>اكتب الكود على ورقة</b> قبل ما تفتح الإجابة. الامتحان برضه على ورق.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a slip.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">5</span><span className="t">${t('create, constrain, alter', 'اعمل وقيّد وغيّر')}</span></div></div>
          <${H1}>${t('Say it in SQL', 'قولها بالـ SQL')}</${H1}>
          <${Talk} who="dev">${t('I have a drawing with boxes and arrows.', 'معايا رسمة فيها مربعات وأسهم.')}</${Talk}>
          <${Talk} who="disk" flip=${true}>${t('I cannot read drawings. Give me CREATE TABLE, and end it with a semicolon.', 'أنا مش بقرا رسومات. اديني CREATE TABLE، واقفلها بـ semicolon.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('<b>"Create the ... table"</b> is in almost every past paper we have, usually for 2 marks. It is the same recipe every time.', '<b>سؤال "Create the ... table"</b> موجود في كل ورق الامتحانات تقريبًا. وطريقته واحدة كل مرة.')}</${Box}>`, 0),

        page(html`
          ${HD('SQL: one language, two jobs', 'الـ SQL: لغة واحدة وشغلانتين')}
          <${Def}>${X('<b>SQL</b> = <b>Structured Query Language</b>: one of the major reasons for the <b>commercial success of relational databases</b>.', 'الـ <b>SQL</b> اختصار Structured Query Language، وهي من أهم أسباب <b>النجاح التجاري للـ relational databases</b>.')}</${Def}>
          <${UL} items=${A ? ['فيها أوامر <b>تعريف البيانات والأسئلة والتعديل</b>، فهي <b>DDL و DML مع بعض</b>.', 'بكلام اللاب: لغة قياسية لتخزين البيانات والتعامل معاها وقرايتها. شغالة في MySQL و SQL Server و MS Access و Oracle وغيرهم.', 'الأمر الأساسي لتعريف البيانات هو <b>CREATE</b>: بيعمل schemas و tables و domains و views.'] : ['Statements for <b>data definitions, queries, and updates</b>: it is <b>both a DDL and a DML</b>.', 'Lab 2: a standard language for storing, manipulating and retrieving data. Used in MySQL, SQL Server, MS Access, Oracle and others.', '<b>CREATE</b> is the <b>main command for data definition</b>. It creates schemas, tables, domains and views.']} />
          <${TB} cols="1fr 1fr" rows=${[[t('Relational model', 'الـ relational model'), t('SQL', 'الـ SQL')], ['relation', 'table'], ['tuple', 'row'], ['attribute', 'column']]} />
          <${Hand}>${t('new words, old ideas', 'أسامي جديدة لنفس الأفكار')}</${Hand}>`, 0),

        page(html`
          ${HD('Boxes inside boxes', 'علب جوه علب')}
          <div className="hf-db5-nest hf-in">SQL environment<small>an installation of an SQL-compliant RDBMS on a computer system</small><div className="hf-db5-nest">catalog<small>a named collection of schemas</small><div className="hf-db5-nest">schema<small>name, authorization identifier, descriptors</small><div className="hf-db5-nest">table<small>columns</small></div></div></div></div>
          <${P} small=${true}>${X('An <b>SQL schema</b> is identified by a <b>schema name</b>. It includes an <b>authorization identifier</b> (the user or account who owns it) and <b>descriptors for each element</b>: tables, constraints, views, domains, and others.', 'الـ <b>SQL schema</b> ليها <b>اسم</b>، وجواها <b>authorization identifier</b> (صاحبها) و<b>descriptors</b> يعني وصف لكل عنصر: الجداول والـ constraints والـ views والـ domains وغيرهم.')}</${P}>
          <${Code} lines=${['CREATE SCHEMA COMPANY', '  AUTHORIZATION Jsmith;']} />
          <${P} small=${true}>${X('A schema called COMPANY, owned by Jsmith. (The slide puts the name between quotes; standard SQL does not ‡.)', 'كده عملنا schema اسمها COMPANY وصاحبها Jsmith. (السلايد حاطة الاسم بين علامتين تنصيص، والمعيار لأ ‡.)')}</${P}>`, 1),

        page(html`
          ${HD('Two rules before you type', 'قاعدتين قبل ما تكتب')}
          <${Box} kind="watch">${S('<b>Each statement in SQL ends with a semicolon.</b>', '<b>كل أمر SQL بيخلص بـ semicolon.</b> ماتنساهاش.')}</${Box}>
          <${Box} kind="watch" title=${t('A table is not a set', 'الجدول مش set')}>${S('An SQL table <b>may contain two identical rows</b> unless it has a key. In general it is a <b>multiset (bag)</b>. So: declare a primary key in <b>every</b> table.', 'جدول الـ SQL <b>ممكن يبقى فيه صفين متطابقين</b> لو مالوش مفتاح. اسمه <b>multiset (bag)</b>. عشان كده حط primary key في <b>كل</b> جدول.')}</${Box}>
          <${Sort} id="s-env" bins=${[['C', 'catalog'], ['S', 'schema'], ['E', 'environment']]} items=${A ? [['مجموعة schemas ليها اسم', 0], ['الـ RDBMS لما يتسطب على جهاز', 2], ['ليها صاحب (authorization identifier)', 1]] : [['A named collection of schemas', 0], ['An installation of an RDBMS on a computer system', 2], ['It has an authorization identifier', 1]]} />`, 1),

        page(html`
          ${HD('The skeleton of CREATE TABLE', 'هيكل أمر CREATE TABLE')}
          <${Code} lines=${['CREATE TABLE table_name (', '  column1  datatype  NOT NULL,', '  column2  datatype,', '  column3  datatype  NOT NULL,', '  PRIMARY KEY (column1),', '  FOREIGN KEY (column3)', '    REFERENCES other_table(its_key)', ');']} />
          <${P} small=${true}>${X('<b>CREATE TABLE specifies a new relation:</b> give it a <b>name</b>, then specify the <b>attributes</b> and the <b>initial constraints</b>. Each attribute has a name, a data type and, if needed, a constraint such as NOT NULL.', '<b>الأمر ده بيعمل relation جديدة:</b> اديها <b>اسم</b>، وبعده الـ <b>attributes</b>، وبعدهم الـ <b>constraints</b>. كل attribute ليه اسم ونوع بيانات، ولو محتاج قيد زي NOT NULL.')}</${P}>
          <${P} small=${true}>${X('The schema name is optional:', 'اسم الـ schema اختياري:')}</${P}>
          <${Code} lines=${['CREATE TABLE COMPANY.EMPLOYEE ...', 'CREATE TABLE EMPLOYEE ...']} />`, 2),

        page(html`
          ${HD('Is it really on the disk?', 'هو فعلًا متخزن على الجهاز؟')}
          <${Two} a=${A ? ['الـ base table', 'الـ relation وصفوفها <b>موجودين فعلًا ومتخزنين في ملف</b>. بأمر CREATE TABLE.'] : ['Base table', 'The relation and its tuples are <b>actually created and stored as a file</b> by the DBMS. Made by CREATE TABLE.']} b=${A ? ['الـ virtual relation', 'بتتعمل بأمر <b>CREATE VIEW</b>، ومش شرط يبقى ليها ملف متخزن.'] : ['Virtual relation', 'Created through <b>CREATE VIEW</b>. It may not correspond to a stored file.']} />
          <${H3}>${t('The recipe for "Create the ... table"', 'طريقة حل "Create the ... table"')}</${H3}>
          <${OL} items=${A ? ['خد الـ relation من <b>رسمة الـ schema</b> بتاعتك.', 'سطر لكل attribute: الاسم، والنوع، و NOT NULL لو مطلوب.', 'بعدهم سطر الـ <code>PRIMARY KEY (...)</code>', 'سطر FOREIGN KEY ومعاه REFERENCES <b>لكل سهم</b>.', 'اقفل بالقوس والـ semicolon <code>);</code>'] : ['Take the relation from <b>your schema drawing</b>.', 'One line for each attribute: name, type, NOT NULL if it is required.', '<code>PRIMARY KEY (...)</code>', 'One FOREIGN KEY ... REFERENCES ... <b>for each arrow</b>.', 'Close with <code>);</code>']} />`, 2),

        page(html`
          ${HD('Be the DBMS', 'اعمل نفسك الـ DBMS')}
          <${P} small=${true}>${X('This statement has <b>four</b> mistakes. Find them.', 'الأمر ده فيه <b>أربع</b> غلطات. طلعهم.')}</${P}>
          <${Code} lines=${['CREATE TABLE BOOK (', '  ISBN VARCHAR(13) NOT NULL', '  Title NOT NULL,', '  Page-Count INT,', '  PRIMARY KEY (ISBN),', ');']} />
          <${Reveal} id="r-four"><${OL} items=${A ? ['مفيش <b>comma</b> بعد سطر الـ ISBN.', 'العمود Title مالوش <b>نوع بيانات</b>.', 'الاسم فيه <b>شرطة</b>. اكتب <code>Page_Count</code>', 'فيه <b>comma بعد آخر سطر</b>.'] : ['No <b>comma</b> after the ISBN line.', 'Title has no <b>data type</b>.', 'A <b>hyphen</b> in a name. Write <code>Page_Count</code>', 'A <b>comma after the last line</b>.']} /></${Reveal}>
          <${Box} kind="watch">${S('Also common: a space in a name, and <b>forgetting the primary key</b>.', 'غلطات تانية مشهورة: مسافة في الاسم، و<b>نسيان الـ primary key</b>.')}</${Box}>`, 2),

        page(html`
          ${HD('DEPARTMENT, word by word', 'جدول DEPARTMENT كلمة كلمة')}
          <${Code} lines=${C.DEP} />
          <${UL} items=${A ? ['الـ <b>UNIQUE (Dname)</b> بيخلي اسم القسم alternate key: مفيش قسمين بنفس الاسم.', 'سطر الـ <b>FOREIGN KEY</b> هو <b>سهم</b> من رسمة الـ referential integrity.', 'العمود <code>Mgr_start_date</code> من غير NOT NULL، فممكن يفضل فاضي.'] : ['<b>UNIQUE (Dname)</b> makes the name an alternate key: two departments cannot have the same name.', 'The <b>FOREIGN KEY</b> line is one <b>arrow</b> of the referential integrity figure.', '<code>Mgr_start_date</code> has no NOT NULL, so it may stay empty.']} />
          <${Hand}>${t('now watch it being built, on the next page', 'والصفحة الجاية هتشوفه وهو بيتبني')}</${Hand}>`, 3),

        page(html`<${Fig} name="db-create-lines" />`, 3),

        page(html`
          ${HD('EMPLOYEE: the big one', 'جدول EMPLOYEE: الكبير')}
          <${Code} lines=${C.EMP} />
          <${P} small=${true}>${X('Two FOREIGN KEY lines, two arrows: Super_ssn to EMPLOYEE itself, Dno to DEPARTMENT.', 'سطرين FOREIGN KEY يعني سهمين: واحد لنفس الجدول (المدير المباشر)، وواحد لجدول الأقسام.')}</${P}>
          <${Hand}>${t('this is the slide, exactly', 'ده كود السلايد زي ما هو')}</${Hand}>`, 3),

        page(html`
          ${HD('Why these types?', 'ليه الأنواع دي؟')}
          <${TB} cols="1.05fr 1.1fr 1.5fr" rows=${A ? [['العمود', 'النوع', 'ليه'], ['Fname, Lname', 'VARCHAR(15)', 'الأسامي طولها بيختلف'], ['Minit, Sex', 'CHAR', 'حرف واحد'], ['Ssn', 'CHAR(9)', 'دايمًا 9 أرقام، ومش بنحسب بيه'], ['Salary', 'DECIMAL(10,2)', '10 أرقام، منهم 2 بعد العلامة']] : [['Column', 'Type', 'Why'], ['Fname, Lname', 'VARCHAR(15)', 'names have different lengths'], ['Minit, Sex', 'CHAR', 'one character'], ['Ssn', 'CHAR(9)', 'always 9 digits, and we never calculate with it'], ['Salary', 'DECIMAL(10,2)', '10 digits, 2 of them after the point']]} />
          <${Box} kind="brain">${S('Ssn has only digits. So why is it not INT?', 'الـ Ssn كله أرقام. ليه مش INT؟')}</${Box}>
          <${Reveal} id="r-ssn">${S('It has always exactly <b>9 characters</b> and nobody adds or multiplies it: CHAR(9). A number would also lose a zero at the beginning ‡.', 'لأنه دايمًا <b>9 خانات</b>، ومحدش بيجمعه أو يضربه: CHAR(9)‎. وكمان الرقم بيضيع الصفر اللي في الأول ‡.')}</${Reveal}>
          <${Talk} who="lens">${t('Ask one question: will I calculate with it?', 'اسأل سؤال واحد: هحسب بيه حاجة؟')}</${Talk}>`, 3),

        page(html`
          ${HD('Some foreign keys cause errors', 'فيه foreign keys بتعمل error')}
          <${P} small=${true}>${X('They are specified either via:', 'السبب واحد من اتنين:')}</${P}>
          <${OL} items=${A ? ['الـ <b>circular references</b> (لفة دايرية): Super_ssn بيشاور على نفس الجدول، والموظفين والأقسام كل واحد بيشاور على التاني.', 'أو لأنها بتشاور على <b>جدول لسه ما اتعملش</b>: عمود Dno بيشاور على DEPARTMENT.'] : ['<b>Circular references:</b> Super_ssn of EMPLOYEE refers to EMPLOYEE itself; EMPLOYEE and DEPARTMENT refer to each other.', 'Or they <b>refer to a table that has not yet been created</b>: Dno of EMPLOYEE refers to DEPARTMENT.']} />
          <${P} small=${true}>${X('<b>The solution:</b> leave that foreign key out of the first CREATE TABLE, and add it later:', '<b>الحل:</b> سيب الـ foreign key ده بره أول CREATE TABLE، وضيفه بعدين:')}</${P}>
          <${Code} lines=${['ALTER TABLE EMPLOYEE', 'ADD FOREIGN KEY (Dno)', '  REFERENCES DEPARTMENT(Dnumber);']} />
          <${Box} kind="relax">${S('In the <b>exam</b>, writing the full statement with all its foreign keys is correct: the slides do the same.', 'في <b>الامتحان</b> اكتب الأمر كامل بكل الـ foreign keys، وده صح: السلايدز عاملة كده.')}</${Box}>`, 3),

        page(html`<${Fig} name="db-create-order" head=${t('First, second, third', 'الأول والتاني والتالت')} />`, 3),

        page(html`
          ${HD('Two more tables', 'جدولين كمان')}
          <${Code} lines=${C.LOC} />
          <${Code} lines=${C.PRO} />
          <${P} small=${true}>${X('<b>The names may differ:</b> Dnum here, Dnumber there. First brackets: the column of <b>this</b> table. Second brackets: the key of the <b>other</b> table.', '<b>الاسمين ممكن يختلفوا:</b> القوس الأول فيه عمود <b>الجدول ده</b>، والقوس التاني فيه مفتاح <b>الجدول التاني</b>.')}</${P}>`, 4),

        page(html`
          ${HD('And the last two', 'وآخر اتنين')}
          <${Code} lines=${C.WOR} />
          <${Code} lines=${C.DPT} />`, 4),

        page(html`
          ${HD('Keys made of two columns', 'مفتاح من عمودين')}
          <${P} small=${true}>${X('Three tables have a <b>composite primary key</b>: DEPT_LOCATIONS, WORKS_ON and DEPENDENT. It <b>must</b> be written on its own line:', 'تلات جداول مفتاحهم <b>composite</b>: الأماكن والشغل والتابعين. و<b>لازم</b> يتكتب في سطر لوحده:')}</${P}>
          <${Code} lines=${['PRIMARY KEY (Essn, Pno)']} />
          <${UL} items=${A ? ['جدول WORKS_ON فيه <b>اتنين foreign keys</b>، واحد لكل طرف في علاقة الـ M:N.', 'مينفعش PRIMARY KEY جنب كل عمود: الجدول ليه primary key <b>واحد</b> بس.', 'العمود <b>Hours DECIMAL(3,1)‎</b>: تلات أرقام، واحد منهم بعد العلامة. أكبر قيمة <bdi dir="ltr">99.9</bdi>.'] : ['<b>WORKS_ON has two foreign keys</b>, one for each side of the many-to-many relationship.', 'Not PRIMARY KEY beside each column: a table has only <b>one</b> primary key.', '<b>Hours DECIMAL(3,1)</b>: three digits, one after the point. Up to 99.9.']} />
          <${Box} kind="watch">${S('Two slides disagree ‡. Here Hours is <b>NOT NULL</b>, but in the state of Lecture 3 employee 888665555 has Hours = <b>NULL</b> on project 20. This statement would reject that row. To store it, remove NOT NULL.', 'فيه سلايدين مش متفقين ‡. هنا Hours متعرف <b>NOT NULL</b>، وفي بيانات المحاضرة 3 الموظف 888665555 ساعاته <b>NULL</b> في المشروع 20. الأمر ده كان هيرفض الصف. لو عايز تخزنه شيل NOT NULL.')}</${Box}>`, 4),

        page(html`
          ${HD('Numbers and text', 'أرقام ونصوص')}
          <${P} small=${true}>${X('Every column needs a <b>data type</b>. The type gives the domain of its values.', 'كل عمود لازم ليه <b>نوع بيانات</b>، والنوع هو اللي بيحدد القيم المسموحة.')}</${P}>
          <${TB} cols="1fr 1.35fr" rows=${A ? [['المجموعة', 'الأنواع'], ['أرقام صحيحة', '<bdi dir="ltr">INTEGER, INT, SMALLINT</bdi>'], ['أرقام بكسور (floating-point)', '<bdi dir="ltr">FLOAT or REAL, DOUBLE PRECISION</bdi>'], ['أرقام متنسقة (formatted)', '<bdi dir="ltr">DECIMAL(i,j), DEC(i,j), NUMERIC(i,j)</bdi>'], ['نص طوله ثابت', '<bdi dir="ltr">CHAR(n), CHARACTER(n)</bdi>'], ['نص طوله متغير', '<bdi dir="ltr">VARCHAR(n), CHAR VARYING(n), CHARACTER VARYING(n)</bdi>']] : [['Group', 'Types'], ['Integer numbers', 'INTEGER, INT, SMALLINT'], ['Floating-point (real) numbers', 'FLOAT or REAL, DOUBLE PRECISION'], ['Formatted numbers', 'DECIMAL(i,j), DEC(i,j), NUMERIC(i,j)'], ['Character string, fixed length', 'CHAR(n), CHARACTER(n)'], ['Character string, varying length', 'VARCHAR(n), CHAR VARYING(n), CHARACTER VARYING(n)']]} />
          <${P} small=${true}>${X('<b>DECIMAL(i, j)</b> (course book): i, the <b>precision</b>, is the total number of digits; j, the <b>scale</b>, is the number of digits after the point.', 'في <b>الـ DECIMAL</b> (من الكتاب): الرقم الأول هو الـ <b>precision</b> يعني عدد الأرقام كلها، والتاني هو الـ <b>scale</b> يعني اللي بعد العلامة.')}</${P}>`, 5),

        page(html`
          ${HD('CHAR or VARCHAR?', 'الـ CHAR ولا الـ VARCHAR؟')}
          <${Two} a=${A ? ['الـ CHAR(n)‎', '<b>طوله ثابت</b>. النص الأقصر بيتكمل بمسافات على اليمين لحد n. للأكواد زي Ssn و Sex.'] : ['CHAR(n)', '<b>Fixed length</b>: a shorter string is padded with blanks on the right up to n. For codes: Ssn, Sex.']} b=${A ? ['الـ VARCHAR(n)‎', '<b>طوله متغير</b> لحد n. للأسامي والعناوين.'] : ['VARCHAR(n)', '<b>Varying length</b>, up to n. For names and addresses.']} />
          <${P} small=${true}>${X('CHAR without a number means <b>one character</b>: the default for n is 1. That is why the slides write <code>Sex CHAR</code>.', 'كلمة CHAR من غير رقم معناها <b>حرف واحد</b>، لأن الافتراضي بـ 1. عشان كده السلايد كاتبة <code>Sex CHAR</code>.')}</${P}>
          <${P} small=${true}>${X('Text values go between <b>single quotes</b> and are case sensitive: <code>\'Cairo\'</code>. Numbers have no quotes.', 'القيم النصية بين علامتين تنصيص <b>مفردة</b>، والحرف الكبير غير الصغير: <code>\'Cairo\'</code>. والأرقام من غير علامات.')}</${P}>
          <${Talk} who="lens">${t('"cairo" and "Cairo" are two different values for me.', 'بالنسبالي الـ C الكبيرة والـ c الصغيرة قيمتين مختلفتين.')}</${Talk}>`, 5),

        page(html`<${Fig} name="db-type-boxes" head=${t('Look inside the cell', 'بص جوه الخانة')} />`, 5),

        page(html`
          ${HD('Bits, Boolean and big things', 'الـ bits والـ Boolean والحاجات الكبيرة')}
          <${TB} cols="1fr 1.35fr" rows=${A ? [['المجموعة', 'الأنواع'], ['الـ bit string، طول ثابت', '<bdi dir="ltr">BIT(n)</bdi>'], ['الـ bit string، طول متغير', '<bdi dir="ltr">BIT VARYING(n)</bdi>'], ['الـ Boolean', '<bdi dir="ltr">BOOLEAN: TRUE, FALSE or NULL</bdi>'], ['نص كبير (من الكتاب)', 'النوع CLOB، زي المستندات'], ['ملفات كبيرة (من الكتاب)', 'النوع BLOB، زي الصور']] : [['Group', 'Types'], ['Bit string, fixed length', 'BIT(n)'], ['Bit string, varying length', 'BIT VARYING(n)'], ['Boolean', 'BOOLEAN: TRUE, FALSE or NULL'], ['Large text (course book)', 'CLOB, for example documents'], ['Large binary (course book)', 'BLOB, for example images']]} />
          <${UL} items=${A ? ['قبل الـ bit string بنكتب حرف B ‡: <code>B\'10101\'</code>', 'الـ Boolean في السلايد ليه TRUE أو FALSE أو <b>NULL</b>. الكتاب بيسمي التالتة <b>UNKNOWN</b>، وبتيجي من المقارنة بـ NULL.'] : ['A bit string is preceded by the letter B ‡: <code>B\'10101\'</code>', 'The slide gives Boolean the values TRUE, FALSE or <b>NULL</b>. The course book calls the third one <b>UNKNOWN</b>: it comes from comparisons with NULL.']} />`, 5),

        page(html`
          ${HD('Pick the type', 'اختار النوع')}
          <${Match} id="mt-type" left=${['CHAR(9)', 'VARCHAR(30)', 'DECIMAL(10,2)', 'INT', 'DATE', 'CHAR']} right=${A ? ['رقم القسم', 'المرتب', 'النوع: M أو F', 'رقم قومي 9 خانات', 'تاريخ الميلاد', 'عنوان'] : ['department number', 'salary', 'sex: M or F', 'Ssn, 9 digits', 'birth date', 'address']} answer=${[3, 5, 1, 0, 4, 2]} />
          <${Hand}>${t('phone numbers? Text: a number loses the first 0', 'أرقام التليفون؟ نص، لأن الرقم بيضيع الصفر اللي في الأول')}</${Hand}>`, 5),

        page(html`
          ${HD('Date and time', 'التاريخ والوقت')}
          <${TB} cols="98px 1fr" rows=${A ? [['النوع', 'إيه هو'], ['DATE', '<b>10 خانات</b>: YEAR و MONTH و DAY بالشكل <bdi dir="ltr">YYYY-MM-DD</bdi>'], ['TIME', 'من الكتاب: 8 خانات على الأقل، ساعة ودقيقة وثانية بالشكل <bdi dir="ltr">HH:MM:SS</bdi>'], ['TIMESTAMP', 'تاريخ ووقت، وزيادة <b>6 خانات</b> على الأقل لكسور الثانية'], ['INTERVAL', '<b>مدة</b> بنزودها أو ننقصها من تاريخ أو وقت أو timestamp']] : [['Type', 'What it is'], ['DATE', '<b>ten positions</b>: YEAR, MONTH, DAY in the form YYYY-MM-DD'], ['TIME', 'course book: at least eight positions, HOUR, MINUTE, SECOND: HH:MM:SS'], ['TIMESTAMP', 'DATE and TIME fields, plus at least <b>six positions</b> for decimal fractions of seconds'], ['INTERVAL', 'a <b>relative value</b> to <b>increment or decrement</b> a date, time or timestamp']]} />
          <${Code} lines=${["'1980-12-04'      4 December 1980", "'2008-09-27 09:12:47.648302'", "DATE '2026-01-01'", "  + INTERVAL '7' DAY"]} />
          <${P} small=${true}>${X('The INTERVAL example is ours ‡: it gives 8 January 2026.', 'مثال الـ INTERVAL من عندنا ‡، والناتج 8 يناير 2026.')}</${P}>
          <${Hand}>${t('an exam printed 4-12-1980: turn it around!', 'فيه امتحان كاتب التاريخ بالعكس. اقلبه!')}</${Hand}>`, 6),

        page(html`
          ${HD('Give the type a nickname', 'ادي النوع اسم')}
          <${Def}>${X('<b>Domain:</b> a <b>name used with the attribute specification</b> in place of a data type.', 'الـ <b>domain</b> في الـ SQL: <b>اسم</b> بنستخدمه مع العمود مكان نوع البيانات.')}</${Def}>
          <${Code} lines=${['CREATE DOMAIN SSN_TYPE AS CHAR(9);']} />
          <${OL} items=${A ? ['بيسهّل <b>تغيير نوع البيانات</b> لو الـ domain مستخدم في attributes كتير.', 'بيخلي الـ schema <b>أسهل في القراية</b> (readability).'] : ['Makes it <b>easier to change the data type</b> for a domain that is used by numerous attributes.', 'Improves <b>schema readability</b>.']} />
          <${P} small=${true}>${X('SSN_TYPE fits five columns: Ssn and Super_ssn of EMPLOYEE, Mgr_ssn of DEPARTMENT, Essn of WORKS_ON, Essn of DEPENDENT.', 'ينفع في خمس أعمدة: <span class="ltr">EMPLOYEE.Ssn, EMPLOYEE.Super_ssn, DEPARTMENT.Mgr_ssn, WORKS_ON.Essn, DEPENDENT.Essn</span>')}</${P}>
          <${P} small=${true}>${X('<b>A domain with a rule</b> (course book), department numbers from 1 to 20:', '<b>وممكن معاه شرط</b> (من الكتاب)، أرقام الأقسام من 1 لـ 20:')}</${P}>
          <${Code} lines=${['CREATE DOMAIN D_NUM AS INTEGER', '  CHECK (D_NUM > 0', '         AND D_NUM < 21);']} />
          <${P} small=${true}>${X('Standard SQL writes the word VALUE inside this CHECK ‡.', 'المعيار بيكتب كلمة VALUE جوه الشرط مكان اسم الـ domain ‡.')}</${P}>`, 6),

        page(html`
          ${HD('The seven of Lab 2', 'السبعة بتوع اللاب')}
          <${TB} cols="108px 1fr" rows=${A ? [['الـ constraint', 'بيعمل إيه'], ['NOT NULL', 'العمود ممنوع يبقى NULL'], ['UNIQUE', 'كل القيم في العمود مختلفة'], ['PRIMARY KEY', 'هو NOT NULL ومعاه UNIQUE، وبيميز كل صف'], ['FOREIGN KEY', 'بيشاور على صف في جدول تاني عن طريق الـ primary key بتاعه'], ['CHECK', 'كل القيم لازم تحقق شرط معين'], ['DEFAULT', 'قيمة بتتحط لو ماكتبناش قيمة'], ['INDEX', 'عشان البيانات تتجاب بسرعة (ده للسرعة، مش قاعدة على البيانات ‡)']] : [['Constraint', 'What it does'], ['NOT NULL', 'a column cannot have a NULL value'], ['UNIQUE', 'all values in a column are different'], ['PRIMARY KEY', 'NOT NULL and UNIQUE together; uniquely identifies each row'], ['FOREIGN KEY', 'refers to a row in another table through its primary key'], ['CHECK', 'all values in a column satisfy a specific condition'], ['DEFAULT', 'a default value when no value is specified'], ['INDEX', 'to retrieve data very quickly (for speed, not really a rule ‡)']]} />
          <${P} small=${true}>${X('They limit the data that can go into a table, for its <b>accuracy and reliability</b>. On a violation the action is <b>aborted</b>.', 'بيحددوا إيه اللي يدخل الجدول عشان البيانات تبقى <b>دقيقة وموثوقة</b>. ولو حصلت مخالفة الأمر <b>بيتلغي</b>.')}</${P}>`, 7),

        page(html`
          ${HD('NOT NULL and DEFAULT', 'الـ NOT NULL والـ DEFAULT')}
          <${P} small=${true}>${X('The slides sort the basic constraints into <b>three groups</b>:', 'السلايدز مقسمة الـ constraints الأساسية <b>3 مجموعات</b>:')}</${P}>
          <${OL} items=${A ? ['الـ key والـ referential integrity constraints.', 'قيود على الـ domains بتاعة الأعمدة وعلى الـ NULL.', 'قيود على الصف الواحد جوه الـ relation.'] : ['Key and referential integrity constraints.', 'Restrictions on attribute domains and NULLs.', 'Constraints on individual tuples within a relation.']} />
          <${P} small=${true}>${X('They can be <b>column level</b> (one column) or <b>table level</b> (the whole table).', 'وممكن تبقى <b>column level</b> (لعمود واحد) أو <b>table level</b> (للجدول كله).')}</${P}>
          <${Code} lines=${['Dno INT NOT NULL DEFAULT 1,']} />
          <${UL} items=${A ? ['الـ <b>NOT NULL</b>: ممنوع NULL. وأعمدة الـ primary key كده لوحدها.', 'الـ <b>DEFAULT</b>: القيمة اللي بتتحط لو ماكتبناش قيمة في الصف الجديد. من غيره بيتحط NULL لو مسموح.'] : ['<b>NOT NULL:</b> NULL is not permitted. For the attributes of the primary key it is always implied.', '<b>DEFAULT:</b> used for a new row when no value is given. With no DEFAULT clause the column gets NULL, if NULL is permitted.']} />`, 7),

        page(html`
          ${HD('CHECK this!', 'الـ CHECK: شرط على القيمة')}
          <${Code} lines=${['Dnumber INT NOT NULL', '  CHECK (Dnumber > 0', '         AND Dnumber < 21)']} />
          <${P} small=${true}>${X('1 and 20 are accepted; 0 and 21 are rejected.', 'رقم 1 و 20 مقبولين، والصفر و 21 مرفوضين.')}</${P}>
          <${P} small=${true}>${X('<b>CHECK on tuples</b> compares columns of the <b>same row</b>. It is written at the end of CREATE TABLE. If DEPARTMENT had a column Dept_create_date:', '<b>الـ CHECK على الصف</b> بيقارن عمودين في <b>نفس الصف</b>، وبيتكتب في آخر الـ CREATE TABLE. لو الأقسام فيها عمود Dept_create_date:')}</${P}>
          <${Code} lines=${['CHECK (Dept_create_date', '       <= Mgr_start_date)']} />
          <${P} small=${true}>${X('The manager starts after the department is created. As written, the same day is also accepted ‡. It is checked for each row, <b>whenever a row is inserted or modified</b>.', 'المدير يبدأ بعد إنشاء القسم، ونفس اليوم مقبول كمان ‡. وبيتراجع لكل صف <b>مع كل إضافة أو تعديل</b>.')}</${P}>
          <${Box} kind="watch">${S('If the column is <b>NULL</b>, the result is unknown and the row is <b>accepted</b>. To forbid that, add NOT NULL ‡.', 'لو القيمة <b>NULL</b> النتيجة unknown والصف <b>بيتقبل</b>. عشان تمنع ده زود NOT NULL ‡.')}</${Box}>`, 7),

        page(html`<${Box} kind="pencil" title=${PQ}>${pq('p-check', /^After Dnumber INT NOT NULL CHECK/)}</${Box}>
          <${Dumb} qa=${A ? [['السلايد حاطة semicolon بعد أجزاء زي UNIQUE. أعمل زيها؟', 'لأ. دي نهاية المثال بس. جوه الـ CREATE TABLE كل جزء بينتهي بـ comma، وآخر واحد من غير حاجة ‡.']] : [['The slides put a semicolon after pieces such as Dname VARCHAR(15) UNIQUE; Should I?', 'No, that is only the end of the example. Inside CREATE TABLE each piece ends with a comma, and the last one with nothing ‡.']]} />`, 7),

        page(html`
          ${HD('Three clauses for the keys', 'تلات أجزاء للمفاتيح')}
          <${UL} items=${A ? ['الـ <b>PRIMARY KEY</b>: عمود <b>أو أكتر</b> بيكونوا الـ primary key. لو عمود واحد ينفع نكتبها جنبه. وواحد بس في الجدول.', 'الـ <b>UNIQUE</b>: للـ <b>alternate (secondary) keys</b>. ممكن يبقى فيه أكتر من واحد.', 'الـ <b>FOREIGN KEY</b>: للـ referential integrity. والافتراضي عند المخالفة: <b>ارفض التعديل</b> (اختيار RESTRICT).'] : ['<b>PRIMARY KEY:</b> one <b>or more</b> attributes that make up the primary key. For a single attribute it may follow the attribute directly. Only one in a table.', '<b>UNIQUE:</b> specifies <b>alternate (secondary) keys</b>. A table may have several.', '<b>FOREIGN KEY:</b> referential integrity. Default operation: <b>reject the update on violation</b> (the RESTRICT option).']} />
          <${Code} lines=${['Dnumber INT PRIMARY KEY,', 'Dname VARCHAR(15) UNIQUE,']} />
          <${P} small=${true}>${X('<b>You can name a constraint.</b> The name is optional and unique in the schema. You need it if you want to <b>drop</b> the constraint later.', '<b>وممكن تدي الـ constraint اسم.</b> مش إجباري، ومايتكررش في الـ schema. وهتحتاجه لو حبيت <b>تشيله</b> بعدين.')}</${P}>
          <${Code} lines=${['CONSTRAINT DEPTSK UNIQUE (Dname)']} />`, 8),

        page(html`
          ${HD('Not only "no"', 'فيه حلول غير الرفض')}
          <${P} small=${true}>${X('Attach a <b>referential triggered action</b> clause to the foreign key: SET NULL, CASCADE or SET DEFAULT, each with <b>ON DELETE</b> or <b>ON UPDATE</b>.', 'نقدر نزود على الـ foreign key جزء اسمه <b>referential triggered action</b>: واحد من SET NULL و CASCADE و SET DEFAULT، ومعاه <b>ON DELETE</b> أو <b>ON UPDATE</b>.')}</${P}>
          <${TB} cols="98px 1fr 1fr" rows=${A ? [['الاختيار', 'ON DELETE', 'ON UPDATE'], ['SET NULL', 'الـ FK يبقى NULL', 'نفس الحاجة'], ['SET DEFAULT', 'الـ FK ياخد الافتراضي', 'نفس الحاجة'], ['CASCADE', '<b>يمسح</b> الصفوف اللي بتشاور', '<b>يغير</b> الـ FK للقيمة الجديدة']] : [['Option', 'ON DELETE', 'ON UPDATE'], ['SET NULL', 'the FK becomes NULL', 'the same'], ['SET DEFAULT', 'the FK takes the default value', 'the same'], ['CASCADE', '<b>deletes</b> the referencing rows', '<b>changes</b> their FK to the new key value']]} />
          <${P} small=${true}>${X('<b>CASCADE is suitable for "relationship" relations</b> such as WORKS_ON. The book adds multivalued attributes (DEPT_LOCATIONS) and weak entities (DEPENDENT).', '<b>الـ CASCADE مناسب لجداول العلاقات</b> زي WORKS_ON. والكتاب زود جداول الـ multivalued (زي DEPT_LOCATIONS) والـ weak entities (زي DEPENDENT).')}</${P}>
          <${Hand}>${t('only CASCADE changes its behaviour', 'الـ CASCADE بس هو اللي بيختلف بين الاتنين')}</${Hand}>`, 8),

        page(html`<${Fig} name="db-fk-actions" />`, 8),

        page(html`
          ${HD('EMPLOYEE, with its actions', 'جدول EMPLOYEE بالـ actions')}
          <${Code} lines=${['CREATE TABLE EMPLOYEE (', '  ...,', '  Dno INT NOT NULL DEFAULT 1,', '  CONSTRAINT EMPPK', '    PRIMARY KEY (Ssn),', '  CONSTRAINT EMPSUPERFK', '    FOREIGN KEY (Super_ssn)', '    REFERENCES EMPLOYEE(Ssn)', '    ON DELETE SET NULL', '    ON UPDATE CASCADE,', '  CONSTRAINT EMPDEPTFK', '    FOREIGN KEY (Dno)', '    REFERENCES DEPARTMENT(Dnumber)', '    ON DELETE SET DEFAULT', '    ON UPDATE CASCADE', ');']} />
          <${P} small=${true}>${X('A supervisor is deleted: his people have no supervisor (NULL). A department is deleted: its people move to department 1.', 'المدير اتمسح: موظفينه بقوا من غير مدير (NULL). القسم اتمسح: موظفينه اتنقلوا للقسم 1.')}</${P}>`, 8),

        page(html`
          ${HD('DEPARTMENT and its places', 'الأقسام وأماكنها')}
          <${Code} lines=${['CREATE TABLE DEPARTMENT (', '  ...,', '  Mgr_ssn CHAR(9) NOT NULL', "    DEFAULT '888665555',", '  ...,', '  CONSTRAINT DEPTPK', '    PRIMARY KEY (Dnumber),', '  CONSTRAINT DEPTSK', '    UNIQUE (Dname),', '  CONSTRAINT DEPTMGRFK', '    FOREIGN KEY (Mgr_ssn)', '    REFERENCES EMPLOYEE(Ssn)', '    ON DELETE SET DEFAULT', '    ON UPDATE CASCADE', ');']} />
          <${P} small=${true}>${X('And in DEPT_LOCATIONS:', 'وفي جدول DEPT_LOCATIONS:')}</${P}>
          <${Code} lines=${['FOREIGN KEY (Dnumber)', '  REFERENCES DEPARTMENT(Dnumber)', '  ON DELETE CASCADE', '  ON UPDATE CASCADE']} />`, 8),

        page(html`
          ${HD('Three events, played out', 'تلات أحداث، إيه اللي هيحصل؟')}
          <${P} small=${true}>${X('With the code of the last two pages, and departments 1, 4 and 5 (Figure 4.2 of the book). Decide first.', 'بالكود اللي في الصفحتين اللي فاتوا، والأقسام 1 و 4 و 5 (رسمة 4.2 في الكتاب). قرر إنت الأول.')}</${P}>
          <${OL} items=${A ? ['امسح الموظف 333445555.', 'أو غيّر رقمه وخليه 333000333.', 'امسح القسم 5.'] : ['Delete employee 333445555.', 'Or change his Ssn to 333000333.', 'Delete department 5.']} />
          <${Reveal} id="r-three"><${TB} cols="1fr 1.6fr" rows=${A ? [['الحدث', 'النتيجة'], ['مسح الموظف', 'عمود Super_ssn عند اللي كان مديرهم بقى <b>NULL</b>'], ['تغيير رقمه', 'الـ Super_ssn عندهم بقى <b>333000333</b>'], ['مسح القسم 5', 'موظفينه اتنقلوا للقسم <b>1</b>، وصفوفه التلاتة في DEPT_LOCATIONS <b>اتمسحت</b>']] : [['Event', 'Result'], ['he is deleted', 'the Super_ssn of the employees he supervised becomes <b>NULL</b>'], ['his Ssn changes', 'their Super_ssn becomes <b>333000333</b>'], ['department 5 is deleted', 'its employees move to Dno = <b>1</b>; its three rows in DEPT_LOCATIONS are <b>deleted</b>']]} /></${Reveal}>
          <${Hand}>${t('read it as: ON [event] [action]', 'اقراها كده: لما يحصل كذا، اعمل كذا')}</${Hand}>`, 8),

        page(html`
          ${HD('DDL builds, DML fills', 'الـ DDL بيبني والـ DML بيملا')}
          <${TB} cols="94px 1fr 1fr" rows=${A ? [['المقارنة', 'DDL', 'DML'], ['الاسم الكامل', 'Data Definition Language', 'Data Manipulation Language'], ['الأساس', 'بيعمل الـ database schema', 'بيملا الداتابيز وبيتعامل مع بياناتها'], ['التقسيم', 'مالوش أنواع', 'نوعين: procedural و non-procedural'], ['الأوامر', '<bdi dir="ltr">CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME</bdi>', '<bdi dir="ltr">SELECT, INSERT, UPDATE, DELETE, MERGE, CALL</bdi>']] : [['Basis', 'DDL', 'DML'], ['Full form', 'Data Definition Language', 'Data Manipulation Language'], ['Basic', 'create the database schema', 'populate and manipulate the database'], ['Classified?', 'not classified further', 'procedural and non-procedural DMLs'], ['Commands', 'CREATE, ALTER, DROP, TRUNCATE, COMMENT, RENAME', 'SELECT, INSERT, UPDATE, DELETE, MERGE, CALL']]} />
          <${P} small=${true}>${X('<b>DDL</b> specifies the <b>structure</b>. <b>DML</b> is used to <b>access, modify or retrieve the data</b>. Lab 2 first lists Create, Alter, Drop, Rename and Select, Insert, Update, Delete; its table adds the rest.', '<b>الـ DDL</b> بيحدد <b>الهيكل</b>، و<b>الـ DML</b> بيوصل <b>للبيانات</b> ويعدلها ويقراها. اللاب ذكر أول 4 أوامر من كل نوع (وفي الـ DDL الـ Rename)، والجدول بتاعه زود الباقي.')}</${P}>
          <${Hand}>${t('DDL says TABLE: CREATE TABLE T, but DELETE FROM T', 'الـ DDL بيقول TABLE، والـ DML بيكتب اسم الجدول على طول')}</${Hand}>`, 9),

        page(html`
          ${HD('Which command?', 'أنهي أمر؟')}
          <${Match} id="mt-cmd" left=${['ALTER ... ADD', 'INSERT', 'ALTER ... DROP', 'DELETE', 'UPDATE', 'SELECT']} right=${A ? ['امسح صف', 'اقرا بيانات (retrieve)', 'ضيف عمود', 'غيّر قيمة في عمود', 'ضيف قيم', 'امسح عمود'] : ['delete a row', 'retrieve', 'add a column (attribute)', 'set a column to a new value', 'add values', 'delete a column']} answer=${[2, 4, 5, 0, 3, 1]} />
          <${Box} kind="watch">${S('<b>DROP TABLE</b> removes the table itself; <b>DELETE</b> removes rows and keeps the table. <b>ALTER</b> changes the columns; <b>UPDATE</b> changes the values.', '<b>الـ DROP TABLE</b> بيشيل الجدول نفسه، و<b>الـ DELETE</b> بيمسح صفوف والجدول موجود. و<b>الـ ALTER</b> بيغير الأعمدة، و<b>الـ UPDATE</b> بيغير القيم.')}</${Box}>`, 9),

        page(html`<${Fig} name="db-ddl-or-dml" head=${t('Structure or rows?', 'هيكل ولا صفوف؟')} />`, 9),

        page(html`
          ${HD('Create a database, drop a database', 'اعمل داتابيز، وشيلها')}
          <${Code} lines=${['CREATE DATABASE databasename;', '', 'CREATE TABLE students (', '  id         int,', '  Last_name  nvarchar(20),', '  username   nvarchar(20)', ');', '', 'DROP TABLE students;', 'DROP DATABASE databasename;']} />
          <${P} small=${true}>${X('The table is the Lab 2 example. The lab slide has an extra comma after the last column: remove it ‡. nvarchar is the SQL Server type for text in any language, Arabic included ‡.', 'الجدول ده مثال اللاب. السلايد فيها comma زيادة بعد آخر عمود، شيلها ‡. والـ nvarchar نوع في SQL Server بيخزن أي لغة حتى العربي ‡.')}</${P}>
          <${Box} kind="watch">${S('<b>DROP TABLE</b> deletes all the records <b>and</b> removes the table definition from the <b>catalog</b>. To keep the table for future use, use <b>DELETE</b>.', '<b>الـ DROP TABLE</b> بيمسح كل الصفوف <b>وكمان</b> تعريف الجدول من الـ <b>catalog</b>. لو عايز الجدول يفضل موجود استخدم <b>DELETE</b>.')}</${Box}>`, 10),

        page(html`
          ${HD('Polite drop, rude drop', 'شيل بأدب، وشيل بالعافية')}
          <${P} small=${true}>${X('The course book gives two <b>drop behavior options</b>:', 'كتاب المادة فيه اختيارين للـ DROP:')}</${P}>
          <${Two} a=${A ? ['الـ RESTRICT', 'يشيل بس لو <b>محدش بيشاور عليه</b>. والـ schema لازم تبقى فاضية.'] : ['RESTRICT', 'Drops the element only if <b>nothing refers to it</b>. A schema only if it has no elements.']} b=${A ? ['الـ CASCADE', 'يشيل ومعاه <b>كل حاجة بتشاور عليه</b>.'] : ['CASCADE', 'Also drops <b>everything that refers to it</b>.']} />
          <${Code} lines=${['DROP SCHEMA COMPANY CASCADE;', 'DROP TABLE DEPENDENT CASCADE;']} />
          <${Box} kind="brain">${S('DROP TABLE DEPARTMENT CASCADE; Is EMPLOYEE gone too?', 'لو كتبنا الأمر ده، جدول EMPLOYEE هيروح كمان؟ <span class="ltr"><code>DROP TABLE DEPARTMENT CASCADE;</code></span>')}</${Box}>
          <${Reveal} id="r-casc">${S('<b>No.</b> CASCADE drops <b>constraints</b>, not the other tables. EMPLOYEE still exists, but its foreign key to DEPARTMENT is gone ‡.', '<b>لأ.</b> الـ CASCADE بيشيل <b>الـ constraints</b> مش الجداول التانية. جدول EMPLOYEE لسه موجود، بس الـ foreign key بتاعه للأقسام راح ‡.')}</${Reveal}>`, 10),

        page(html`
          ${HD('Change a table that is already there', 'غيّر جدول موجود')}
          <${Def}>${X('<b>ALTER TABLE</b> changes the <b>definition</b> of an existing table: add or drop a column, change a column definition, add or drop table constraints.', 'الـ <b>ALTER TABLE</b> بيغير <b>تعريف</b> جدول موجود: يضيف عمود أو يشيله، يغير تعريف عمود، يضيف constraint أو يشيله.')}</${Def}>
          <${P} small=${true}>${X('Learn this one by heart:', 'دي احفظها:')}</${P}>
          <${Code} lines=${['ALTER TABLE table_name', 'ADD column_name datatype;', '', 'ALTER TABLE students', 'ADD email nvarchar(20);']} />
          <${UL} items=${A ? ['الكتاب (الـ standard) كاتب <b>ADD COLUMN</b>. الـ SQL Server بيقبل <b>ADD بس</b> ‡. اكتبها زي اللاب.', 'مش موجودة في سلايدات المحاضرة، بس جت في <b>الفاينالين بتوع 2022/2023</b>. مصدرها اللاب والكتاب (5.4.2).'] : ['The book (standard SQL) writes <b>ADD COLUMN</b>. SQL Server accepts <b>only ADD</b> ‡. Write ADD, as in the lab.', 'Not on the lecture slides, but <b>both finals of 2022/2023</b> ask it. It comes from Lab 2 and book section 5.4.2.']} />
          <${Hand} red=${true}>${t('do not forget the data type!', 'أوعى تنسى نوع البيانات!')}</${Hand}>`, 11),

        page(html`<${Fig} name="db-alter-before-after" head=${t('Before and after', 'قبل وبعد')} />`, 11),

        page(html`
          ${HD('The old rows, and saying goodbye', 'الصفوف القديمة، وحذف العمود')}
          <${P} small=${true}>${X('Without a DEFAULT the new column is <b>NULL in all the existing rows</b>. So <b>NOT NULL is not allowed without a DEFAULT</b> when the table has rows. Fill the values later with UPDATE.', 'من غير DEFAULT العمود الجديد بيبقى <b>NULL في كل الصفوف القديمة</b>. عشان كده <b>NOT NULL ممنوع من غير DEFAULT</b> لو الجدول فيه صفوف. وبعدها املا القيم بـ UPDATE.')}</${P}>
          <${Code} lines=${['ALTER TABLE students', 'DROP COLUMN email;']} />
          <${P} small=${true}>${X('Here the word <b>COLUMN is written</b>. In the book you may add CASCADE (also drops the constraints and views that reference the column) or RESTRICT (succeeds only if none reference it).', 'هنا كلمة <b>COLUMN لازم تتكتب</b>. وفي الكتاب ممكن تزود CASCADE (يشيل كمان الـ constraints والـ views اللي بتشاور على العمود) أو RESTRICT (ينجح بس لو مفيش حد بيشاور عليه).')}</${P}>
          <${P} small=${true}>${X('<b>Change the default</b> of a column (course book):', '<b>تغيير القيمة الافتراضية</b> لعمود (من الكتاب):')}</${P}>
          <${Code} lines=${['ALTER TABLE COMPANY.DEPARTMENT', 'ALTER COLUMN Mgr_ssn', 'DROP DEFAULT;', '', 'ALTER TABLE COMPANY.DEPARTMENT', 'ALTER COLUMN Mgr_ssn', "SET DEFAULT '333445555';"]} />`, 11),

        page(html`
          ${HD('Persons and Orders', 'جدولين اللاب: Persons و Orders')}
          <${Code} lines=${C.PER} />
          <${Code} lines=${C.ORD} />
          <${P} small=${true}>${X('PRIMARY KEY, CHECK and DEFAULT may follow their column. The lab also writes <code>PersonID int FOREIGN KEY REFERENCES Persons(PersonID)</code>: that one-line form is SQL Server only. The form on its own line works everywhere ‡.', 'الـ PRIMARY KEY والـ CHECK والـ DEFAULT ممكن يتكتبوا جنب العمود. اللاب كاتب الـ foreign key كمان جنب العمود، ودي طريقة SQL Server بس. اكتبه في سطر لوحده وهيشتغل في أي مكان ‡.')}</${P}>`, 12),

        page(html`<${Fig} name="db-row-tester" />`, 12),

        page(html`
          ${HD('Add a rule later', 'ضيف القاعدة بعدين')}
          <${P} small=${true}>${X('Write <b>ADD</b>, then the same text that you would write inside CREATE TABLE.', 'اكتب <b>ADD</b> وبعدها نفس الكلام اللي كنت هتكتبه جوه الـ CREATE TABLE.')}</${P}>
          <${Code} lines=${['ALTER TABLE Persons', 'ADD UNIQUE (ID);', '', 'ALTER TABLE Orders', 'ADD FOREIGN KEY (PersonID)', '  REFERENCES Persons(PersonID);', '', 'ALTER TABLE Persons', 'ADD CHECK (Age >= 18);']} />
          <${P} small=${true}>${X('<b>Drop a constraint</b> (course book). It must have been given a <b>name</b>. After that a replacement can be added.', '<b>حذف constraint</b> (من الكتاب): لازم يكون ليه <b>اسم</b>. وبعدها تقدر تضيف واحد بداله.')}</${P}>
          <${Code} lines=${['ALTER TABLE COMPANY.EMPLOYEE', 'DROP CONSTRAINT EMPSUPERFK CASCADE;']} />
          <${Hand}>${t('no name, no easy goodbye', 'من غير اسم مش هتعرف تشاور عليه')}</${Hand}>`, 12),

        page(html`
          ${HD('Add a DEFAULT, the SQL Server way', 'إضافة DEFAULT بطريقة SQL Server')}
          <${Code} lines=${['ALTER TABLE Orders', "ADD DEFAULT 'giza' FOR City;", '', 'ALTER TABLE Orders', 'ADD CONSTRAINT df_City', "DEFAULT 'Sandnes' FOR City;"]} />
          <${P} small=${true}>${X('Without a name, or with the name df_City. Two slips in the lab ‡: the slide writes \'gize\', and its Orders table has no City column. The column must exist first.', 'مرة من غير اسم ومرة باسم. وفي اللاب غلطتين ‡: السلايد كاتبة giza غلط، وجدول الطلبات مفيهوش عمود City أصلًا، فلازم العمود يبقى موجود الأول.')}</${P}>
          <${Box} kind="watch">${S('<b>FOR City</b> comes at the end, and there is no word COLUMN. On paper the book form <code>ALTER COLUMN City SET DEFAULT</code> and this form are both readable. In the lab <b>only the SQL Server form runs</b> ‡.', 'كلمة <b>FOR City</b> بتيجي في الآخر، ومفيش كلمة COLUMN. على الورق طريقة الكتاب والطريقة دي الاتنين مفهومين، لكن في اللاب <b>طريقة SQL Server بس هي اللي بتشتغل</b> ‡.')}</${Box}>`, 12),

        page(html`
          ${HD('The program: SSMS', 'البرنامج: SQL Server')}
          <${P} small=${true}>${X('The connection window of SQL Server Management Studio offers four <b>server types</b>:', 'شاشة الاتصال في SQL Server Management Studio فيها أربع <b>server types</b>:')}</${P}>
          <${TB} cols="104px 1fr" rows=${A ? [['النوع', 'وظيفته'], ['Database Engine', 'الأساس: <b>تخزين ومعالجة وتأمين البيانات</b>. الجداول والـ indexes والـ views والـ stored procedures، والـ CRUD'], ['Analysis Services', 'للتحليل ودعم القرار، وبيغذي Power BI و Excel'], ['Reporting Services', '<b>تقارير</b> فيها جداول ورسومات وصور، على سيرفر'], ['Integration Services', 'الـ SSIS: نقل البيانات، والـ <b>ETL</b> (extract و transform و load) للـ data warehouse']] : [['Type', 'Its job'], ['Database Engine', 'the core service for <b>storing, processing, and securing data</b>: controlled access, rapid transactions, tables, indexes, views, stored procedures, CRUD'], ['Analysis Services', 'decision support and business analytics; feeds Power BI and Excel'], ['Reporting Services', 'formatted <b>reports</b> with tables, graphs, images and charts, hosted on a server'], ['Integration Services', 'SSIS: data migration; extract, transform, load (<b>ETL</b>) for data warehousing']]} />
          <${Hand}>${t('we choose Database Engine', 'إحنا بنختار Database Engine')}</${Hand}>`, 13),

        page(html`
          ${HD('With the mouse', 'بالماوس')}
          <${OL} items=${A ? ['<b>داتابيز جديدة:</b> كليك يمين على Databases وبعدها New Database.', '<b>تكتب SQL:</b> كليك يمين على الداتابيز بتاعتك وبعدها New Query.', '<b>ترسم الـ schema:</b> افتح الداتابيز، كليك يمين على Database Diagrams وبعدها New Database Diagram.'] : ['<b>New database:</b> right-click Databases, then New Database.', '<b>Write SQL:</b> right-click your database, then New Query.', '<b>Draw the schema:</b> open the database, right-click Database Diagrams, then New Database Diagram.']} />
          <${H3}>${t('The lab diagram', 'رسمة اللاب')}</${H3}>
          <div className="hf-db5-two hf-in" dir="ltr"><div><b className="t">student</b><b className="t">course</b><b className="t">Doctor</b><p>${t('a key icon on the primary key', 'صورة مفتاح جنب الـ primary key')}</p></div><div><b className="t">student_course</b><p>${t('joins student and course (many to many)', 'بيربط الطلبة بالمواد (many to many)')}</p></div></div>
          <${P} small=${true}>${X('A line joins each foreign key to its table. student_course is drawn without a key; its key should be course_id and student_id <b>together</b> ‡.', 'فيه خط بين كل foreign key وجدوله. وجدول student_course مرسوم من غير مفتاح، والمفروض مفتاحه الـ course_id والـ student_id <b>مع بعض</b> ‡.')}</${P}>`, 13),

        page(html`
          ${HD('Paper SQL, lab SQL', 'الـ SQL على الورق وفي اللاب')}
          <${TB} cols="1.05fr 1.1fr 1.15fr" rows=${[[t('Topic', 'الموضوع'), t('Slides and book', 'السلايدز والكتاب'), t('SQL Server ‡', 'الـ SQL Server ‡')], [t('Add a column', 'إضافة عمود'), 'ADD COLUMN Job ...', 'ADD Job ...'], [t('Boolean', 'الـ Boolean'), 'BOOLEAN', t('BIT: 0 and 1', 'النوع BIT: صفر و 1')], [t('Date with time', 'تاريخ ووقت'), 'TIMESTAMP', 'DATETIME2'], [t('Interval', 'الـ interval'), 'INTERVAL', t('the function DATEADD', 'بالـ function اسمها DATEADD')], [t('Domain', 'الـ domain'), 'CREATE DOMAIN', t('nearest: CREATE TYPE', 'أقرب حاجة CREATE TYPE')], [t('Default later', 'الـ default بعدين'), "ALTER COLUMN City SET DEFAULT 'giza'", "ADD DEFAULT 'giza' FOR City"], [t('Refuse a delete', 'رفض المسح'), 'RESTRICT', 'NO ACTION'], [t('Drop a table others refer to', 'شيل جدول متشاور عليه'), 'DROP TABLE T CASCADE', t('drop the foreign keys first', 'شيل الـ foreign keys الأول')]]} />`, 13),

        page(html`
          ${HD('Exam corner: the bank', 'ركن الامتحان: البنك')}
          ${Src('Final 2024/2025 and Final 2021/2022')}
          ${Q('Create the bank and customer tables. (2 marks)')}
          <${Reveal} id="e-bank"><${Code} lines=${C.xBANK} /><${Gap} h=${6} /><${Code} lines=${C.xCUST} /></${Reveal}>
          <${P} small=${true}>${X('The same questions also ask SELECT and INSERT: that is Lecture 6.', 'نفس السؤال فيه كمان SELECT و INSERT، ودول في المحاضرة 6.')}</${P}>`, 13),

        page(html`
          ${HD('Exam corner: the market', 'ركن الامتحان: الماركت')}
          ${Src('Final 2023/2024 and Midterm 2022/2023')}
          ${Q('Create the employee table (market database). (2 marks)')}
          <${Reveal} id="e-mark"><${Code} lines=${C.xMARK} />${S('The doctors\' model answer declares sex as boolean. CHAR(1) with \'M\' or \'F\' is the type in the COMPANY tables of the slides; SQL Server has no boolean column type.', 'إجابة الدكاترة عاملة النوع boolean. لكن CHAR(1)‎ بقيمة M أو F هو اللي في جداول السلايدز، والـ SQL Server مفيهوش نوع boolean للأعمدة.')}</${Reveal}>`, 13),

        page(html`
          ${HD('Exam corner: the company', 'ركن الامتحان: الشركة')}
          ${Src('Final 2022/2023, first term')}
          ${Q('1. Create the Employee table. 3. Add a new attribute "EMail" to Employee table. (2 marks each)')}
          <${Reveal} id="e-comp"><${Code} lines=${C.xCOMP} /><${Gap} h=${6} /><${Code} lines=${C.xMAIL} /></${Reveal}>`, 13),

        page(html`
          ${HD('Exam corner: the library', 'ركن الامتحان: المكتبة')}
          ${Src('Midterm 2021/2022')}
          ${Q('Create the Book Table. (2 marks)')}
          <${Reveal} id="e-book"><${Code} lines=${C.xBOOK} />${S('Page-Count became Page_Count: no hyphen in a name. ISBN is text: a 13-digit number does not fit in INT ‡. The model answer declares ISBN as int.', 'الاسم بقى Page_Count لأن الشرطة ممنوعة. والـ ISBN نص لأن رقم من 13 خانة مش بيدخل في INT ‡. إجابة الدكاترة عاملاه int.')}</${Reveal}>`, 13),

        page(html`
          ${HD('Exam corner: two short ones', 'ركن الامتحان: اتنين قصيرين')}
          ${Src('Midterm 2020/2021')}
          ${Q('Create the projects table (Code, Name, Location).')}
          <${Reveal} id="e-proj"><${Code} lines=${C.xPROJ} /></${Reveal}>
          ${Src('Midterm 2021/2022, college database')}
          ${Q('Create the Department Table.')}
          <${Reveal} id="e-depc"><${Code} lines=${C.xDEPC} /></${Reveal}>`, 13),

        page(html`
          ${HD('Exam corner: a department', 'ركن الامتحان: القسم')}
          ${Src('Midterm 2022/2023, company database')}
          ${Q('Create table for the "department".')}
          <${Reveal} id="e-depm"><${Code} lines=${C.xDEPM} /></${Reveal}>
          <${Hand}>${t('Manager refers to an employee: one arrow', 'المدير موظف: يبقى سهم واحد')}</${Hand}>`, 13),

        page(html`
          ${HD('Exam corner: the employee', 'ركن الامتحان: الموظف')}
          ${Src('Midterm 2020/2021')}
          ${Q('Create the Employee table (Ssn, Fname, Lname, Address, Dno).')}
          <${Reveal} id="e-emp2"><${Code} lines=${C.xEMP2} />${S('In this paper the key of the Department table is called Code. The model answer refers to DEPARTMENT(Dnumber), a name that its own table does not have. DEPARTMENT must exist first.', 'في الورقة دي مفتاح جدول الأقسام اسمه Code. إجابة الدكاترة بتشاور على Dnumber، وده اسم مش موجود في جدولها. ولازم جدول الأقسام يتعمل الأول.')}</${Reveal}>`, 13),

        page(html`
          <${Bullets} items=${A ? ['الأمر CREATE TABLE: اسم، وأعمدة بأنواعها، وبعدهم الـ constraints، ويقفل بالـ semicolon.', 'الفاصل comma بين الأجزاء، ومفيش comma بعد آخر واحد.', 'الـ CHAR طوله ثابت، والـ VARCHAR متغير.', 'التاريخ بالشكل <bdi dir="ltr">\'YYYY-MM-DD\'</bdi>.', 'الـ PRIMARY KEY هو NOT NULL ومعاه UNIQUE، والمركب في سطر لوحده.', 'لما foreign key يتكسر الافتراضي هو الرفض. غيره: SET NULL و SET DEFAULT و CASCADE.', 'الـ ALTER للأعمدة، والـ UPDATE للقيم.', 'الـ DROP بيشيل الجدول، والـ DELETE بيمسح صفوف.', 'إضافة عمود: ALTER TABLE وبعدها ADD والاسم والنوع.'] : ['CREATE TABLE: name, columns with types, then constraints, then );', 'A comma between the pieces, none after the last.', 'CHAR is fixed length, VARCHAR is varying length.', 'Dates are written \'YYYY-MM-DD\'.', 'PRIMARY KEY = NOT NULL and UNIQUE. A composite key gets its own line.', 'A broken foreign key is rejected by default. Else: SET NULL, SET DEFAULT, CASCADE.', 'ALTER changes columns, UPDATE changes values.', 'DROP removes the table, DELETE removes rows.', 'Add a column: ALTER TABLE T ADD name type;']} />
          <${Hand}>${t('write one CREATE TABLE from memory now', 'اكتب دلوقتي CREATE TABLE واحد من دماغك')}</${Hand}>`, 13),

        page(html`
          ${HD('Your turn', 'دورك')}
          ${Src('Sheet (SQL hints)')}
          ${Q('Create the table Publisher.')}
          <${Reveal} id="e-pub"><${Code} lines=${PUB} /></${Reveal}>
          <${P} small=${true}>${X('Book exercise 4.6.1, five tables from the STUDENT and COURSE database, is solved in the notes\' Q&A.', 'تمرين 4.6.1 في الكتاب (خمس جداول) محلول في الـ Q&A.')}</${P}>
          <div className="hf-row"><${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the quiz', 'حل الكويز')}</${Go}><${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Cards', 'الكروت')}</${Go}><${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Notes', 'الملخص')}</${Go}></div>`, 13)
      ];
    }
  };
})();
