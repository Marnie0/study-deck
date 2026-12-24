// Head First chapter for Database Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Java and JDBC: the four components, the steps and the code of the exam question, the url, ExecuteStatement, forms, credit_db, reading with a ResultSet,
// PreparedStatement, moving the cursor, exceptions and warnings, the book's extras. The code shown is taken from the lecture's notes, which were compiled.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const un = s => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

  if (!document.getElementById('hf-css-db8')) {
    const s = document.createElement('style'); s.id = 'hf-css-db8';
    s.textContent = `
.hfb .hf-db8-c .hf-code, .hfb .hf-db8-tb, .hfb .hf-db8-g, .hfb .hf-mcq code{ font-variant-ligatures:none; }
.hfb .hf-db8-c .hf-code{ font-size:13px; line-height:1.4; padding:6px 5px 6px 8px; } .hfb .hf-db8-c .hf-code > div{ min-height:1.4em; }
.hfb .hf-db8-c .hf-code .hf-db8-hl{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-db8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db8-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-db8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-db8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db8-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-db8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-db8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-db8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db8-two p{ line-height:1.52; }
.hfb .hf-db8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-db8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-db8-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-db8-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db8-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-db8-ol code, .hfb .hf-db8-two code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-db8-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-db8-g{ direction:ltr; text-align:left; }
.hfb .hf-db8-ch{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 7px; } .hfb .hf-db8-ch button{ flex:1 1 auto; font:700 13px/1.1 var(--body); min-height:34px; padding:4px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-db8-ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-db8-or{ display:grid; gap:5px; } .hfb .hf-db8-or button{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:8px; align-items:center; text-align:left; font:500 13.5px/1.25 var(--body); min-height:36px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hf-ar .hf-db8-or button{ text-align:right; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.4; } .hfb .hf-db8-or i{ font:800 13px/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--hf-grey2); }
.hfb .hf-db8-or button.ok{ border-color:var(--ok); } .hfb .hf-db8-or button.ok i{ background:var(--ok); color:var(--paper); } .hfb .hf-db8-or button.no{ border-color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // put the steps in order: tap the next step; a wrong tap turns red
  function Order({ id, items, show }) {
    const ar = useAr(), [done, setDone] = H.K.useSlot(id, []), [bad, setBad] = H.K.useSlot(id + ':b', -1);
    const tap = j => { if (done.includes(j)) return; if (j === done.length) { setDone(done.concat(j)); setBad(-1); } else setBad(j); };
    return html`<div className="hf-in"><div className="hf-db8-or">${show.map(j => html`<button key=${j} className=${done.includes(j) ? 'ok' : bad === j ? 'no' : ''} aria-pressed=${String(done.includes(j))} onClick=${() => tap(j)}><i>${done.includes(j) ? j + 1 : '?'}</i>${H.K.T(items[j])}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn" onClick=${() => { setDone(items.map((x, j) => j)); setBad(-1); }}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" onClick=${() => { setDone([]); setBad(-1); }}>${ar ? 'من الأول' : 'Start again'}</button>${done.length === items.length && html`<span className="hf-score">${ar ? 'مظبوط!' : 'Right!'}</span>`}</div></div>`;
  }

  // the five finals: the same code, three other values. [paper, database, username, password]
  const FINALS = [['2024/25', 'CS', 'modern', 'academy'], ['2023/24', 'Future', 'test', 'password1'], ['2022/23 (2)', 'Company', 'test1', 'test2'], ['2022/23 (1)', 'Market', 'Modern', 'modern22'], ['2021/22', 'University', 'Modern', 'Academy']];
  function ExamCode({ lines }) {
    const [k, setK] = H.K.useSlot('fin', 0), F = FINALS[k], ch = l => /Company|"ahmed"|"abas"/.test(l);
    return html`<div className="hf-in hf-db8-g"><div className="hf-db8-ch">${FINALS.map((x, j) => html`<button key=${j} aria-pressed=${String(k === j)} onClick=${() => setK(j)}>${x[0]}</button>`)}</div>
      <div className="hf-db8-c"><${H.K.Code} lines=${lines.map(l => ch(l) ? html`<span className="hf-db8-hl">${l.replace('Company', F[1]).replace('"ahmed"', '"' + F[2] + '"').replace('"abas"', '"' + F[3] + '"')}</span>` : l)} /></div></div>`;
  }

  H.chapters.db[8] = {
    title: 'Java and JDBC: connecting to SQL Server', kicker: 'Chapter 8', run: 'Java and JDBC',
    ar: { title: 'الـ Java والـ JDBC: الاتصال بـ SQL Server', kicker: 'الفصل 8', run: 'الـ Java والـ JDBC' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[8]) || {};
      const strip = s => un(String(s));
      // the doctors' questions (with src), and our practice questions (without) from the quiz and the extra list
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${(arL.quiz || [])[i]} />`; };
      const pq = (id, re) => { let i = lec.quiz.findIndex(x => !x.src && re.test(strip(x.q))); if (i >= 0) return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${(arL.quiz || [])[i]} />`; i = lec.extra.findIndex(x => re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.extra[i]} why=${(arL.extra || [])[i]} />`; };
      const PQ = t('Practice question', 'سؤال تدريب');
      // code comes straight from the lecture's notes: code(section) or pre(section, point, which)
      const code = s => lec.notes[s].code.split('\n'), pre = (s, p, k = 0) => un(lec.notes[s].pts[p].match(/<pre>[\s\S]*?<\/pre>/g)[k]).split('\n');
      const SEC = lec.notes.map((s, i) => A && arL.notes && arL.notes[i] ? strip(arL.notes[i].h) : strip(s.h));
      let secWas = -1;
      const page = (el, sec) => { const go = sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: go ? SEC[sec] : undefined }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-db8-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-db8-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-db8-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, on = [] }) => html`<div className="hf-db8-c"><${K.Code} lines=${lines.map((l, j) => on.includes(j) ? html`<span className="hf-db8-hl">${l}</span>` : l)} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-db8-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      // the notes' longest line is too wide for a page: break it after the bracket
      const wrap = lines => lines.flatMap(l => /main\(String\[\] args\) \{/.test(l) ? [l.replace('String[] args) {', ''), l.match(/^ */)[0] + '    String[] args) {'] : [l]);
      // [paper, database, username, password]
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You know SQL. Your uncle has a shop and wants the computer to add a customer. Will you teach him <code>insert into</code>, or give him a <b>window with a button</b>?', 'إنت عارف SQL. وعمك عنده محل وعايز يضيف زبون على الكمبيوتر. هتعلّمه <code>insert into</code>، ولا تديله <b>شاشة فيها زرار</b>؟')}</${Box}>
          <${P} small=${true}>${X('This chapter is the wire behind that button: how a <b>Java</b> program reaches SQL Server, sends a statement, and reads the answer.', 'الفصل ده هو السلك اللي ورا الزرار: برنامج <b>Java</b> بيوصل للـ SQL Server إزاي، ويبعت statement، ويقرا الرد.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.exam}</span><span>${X('One question came in <b>all five finals</b> we have: write the steps and the code to connect. Pages with this sign matter most.', 'فيه سؤال جه في <b>الخمس finals كلهم</b>: اكتب الخطوات والكود عشان توصل. الصفحات اللي عليها العلامة دي أهم حاجة.')}</span></div>
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Write the connection code <b>by hand</b> at least twice.', 'اكتب كود الاتصال <b>بإيدك</b> مرتين على الأقل.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">8</span><span className="t">${t('Java, JDBC and SQL Server', 'الـ Java والـ JDBC والـ SQL Server')}</span></div></div>
          <${H1}>${t('Behind every button there is a connection', 'ورا كل زرار فيه connection')}</${H1}>
          <${Talk} who="cust">${t('I press Insert and my name is saved. Magic?', 'بدوس Insert والاسم بيتسجل. ده سحر؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${t('No magic. The program opened a connection and sent SQL text for you.', 'مفيش سحر. البرنامج فتح connection وبعت نص SQL بدالك.')}</${Talk}>
          <${Def}>${X('The application runs as a <b>separate process</b> that <b>connects</b> to the database. Once the connection is established, SQL commands can <b>insert, delete, modify and retrieve</b> data.', 'البرنامج بيشتغل كـ <b>process لوحده</b> وبيعمل <b>connection</b> مع الـ database. وبعدها أوامر الـ SQL تقدر <b>تضيف وتمسح وتعدل وتجيب</b> داتا.')}</${Def}>`, 0),

        page(html`
          <${H2}>${t('Why not just write SQL?', 'ليه ما نكتبش SQL وخلاص؟')}</${H2}>
          <${P} small=${true}>${X('Users <b>can</b> write SQL directly. But we often need the flexibility of a <b>general-purpose programming language</b> too:', 'ممكن <b>نكتب</b> SQL على طول. بس كتير بنحتاج مرونة <b>لغة برمجة عادية</b> معاه:')}</${P}>
          <${UL} items=${A ? ['عشان نعمل <b>GUI</b> (شاشات وزراير) للـ database.', 'عشان <b>نربطها ببرامج تانية</b>.'] : ['to give the database application a <b>graphical user interface (GUI)</b>;', 'to <b>integrate</b> it with other applications.']} />
          <${TB} cols="70px 1fr" rows=${A ? [['الاسم', 'معناه'], ['ODBC', 'Open DataBase Connectivity'], ['JDBC', 'Java DataBase Connectivity'], ['API', 'Application Programming Interface']] : [['Letters', 'Stand for'], ['ODBC', 'Open DataBase Connectivity'], ['JDBC', 'Java DataBase Connectivity'], ['API', 'Application Programming Interface']]} />
          ${S('ODBC and JDBC both let a program use the database in a <b>standardized way</b> through an API.', 'الـ ODBC والـ JDBC الاتنين بيخلوا البرنامج يستخدم الـ database <b>بطريقة موحدة</b> عن طريق API.')}
          <${Def}>${X('<b>JDBC</b> is a collection of Java <b>classes and interfaces</b> that enables database access from programs written in Java. Package: <code>java.sql</code>.', 'الـ <b>JDBC</b> مجموعة <b>classes و interfaces</b> في Java بتخلي برامج الـ Java توصل للـ database. موجودة في <code>java.sql</code>.')}</${Def}>`, 0),

        page(html`
          <${H2}>${t('The driver is a translator', 'الـ driver مترجم')}</${H2}>
          <${Talk} who="cpu">${t('I speak Java. SQL Server speaks its own language. Who translates?', 'أنا بتكلم Java، والـ SQL Server له لغته. مين يترجم؟')}</${Talk}>
          <${Def}>${X('<b>Driver:</b> a software program that translates the ODBC or JDBC calls into <b>DBMS-specific calls</b>.', 'الـ <b>driver</b>: برنامج بيترجم أوامر ODBC أو JDBC لأوامر <b>الـ DBMS المعين</b> بيفهمها.')}</${Def}>
          <${P} small=${true}>${X('So one compiled program can access different DBMSs <b>without recompilation</b>. You change only the driver.', 'عشان كده نفس البرنامج بعد الـ compile يشتغل مع أكتر من DBMS <b>من غير recompile</b>. بتغير الـ driver بس.')}</${P}>
          <${Hand} arrow="right">${t('Our picture: same traveller, another interpreter', 'تشبيه من عندنا: نفس المسافر، ومترجم تاني')}</${Hand}>
          <${Dumb} qa=${A ? [['يعني إيه driver في مشروعنا بالظبط؟', 'ملف واحد اسمه <code>sqljdbc4.jar</code> بنضيفه للمشروع. من غيره البرنامج مش هيعرف يتصل.']] : [['What is the driver in our project, exactly?', 'One file, <code>sqljdbc4.jar</code>, that we add to the project. Without it the program cannot connect.']]} />`, 0),

        page(html`
          <${H2}>${t('Four parts, four jobs', 'أربع مكونات، أربع شغلانات')}</${H2}>
          ${S('The JDBC architecture has <b>four architectural components</b>. On the slides the driver manager has one job only: loading the driver.', 'الـ JDBC architecture فيها <b>أربع مكونات</b>. والسلايدز بتدي الـ driver manager شغلانة واحدة: يحمّل الـ driver.')}
          <${TB} cols="104px 1fr" rows=${A ? [['المكون', 'بيعمل إيه'], ['Application', 'بيفتح ويقفل الـ connection، وبيبعت الـ SQL statements'], ['Driver manager', 'بيحمّل الـ JDBC driver، ويوصل الطلب للـ driver الصح'], ['Driver', 'بيوصل للـ data source، ويبعت الطلبات، ويرجّع ويترجم النتايج وأكواد الأخطاء'], ['Data source', 'بينفذ الـ SQL statements (عندنا SQL Server)']] : [['Component', 'What it does'], ['Application', 'Initiates and terminates connections; submits SQL statements'], ['Driver manager', 'Loads the JDBC driver, and passes the calls to the correct one'], ['Driver', 'Connects to the data source; transmits requests; returns/translates results and error codes'], ['Data source', 'Processes SQL statements (here SQL Server)']]} />
          <${Hand}>${t('Only the last one runs the SQL', 'اللي بينفذ الـ SQL هو الأخير بس')}</${Hand}>`, 1),

        page(html`<${Fig} name="db-jdbcpath" head=${t('Follow one call, there and back', 'امشي مع الطلب رايح جاي')} />`, 1),

        page(html`
          <${H2}>${t('Three steps to send a query', 'تلات خطوات عشان تبعت query')}</${H2}>
          <${OL} items=${A ? ['<b>حمّل الـ JDBC driver.</b>', '<b>اتصل بالـ data source.</b>', '<b>نفّذ الـ SQL statements.</b>'] : ['<b>Load</b> the JDBC driver.', '<b>Connect</b> to the data source.', '<b>Execute</b> SQL statements.']} />
          ${S('<b>Step 1.</b> All drivers are managed by the <code>DriverManager</code> class. The book loads one by the name of its class:', 'الخطوة <b>1</b>: كل الـ drivers بيديرها class اسمه <code>DriverManager</code>. والكتاب بيحمّل الـ driver باسم الـ class بتاعه:')}
          <${Code} lines=${['Class.forName("...");']} />
          ${S('<b>Step 2</b> returns a <code>Connection</code> object. <b>Step 3</b> makes a <code>Statement</code> from it and executes the SQL text. At the end, close the connection.', 'الخطوة <b>2</b> بترجع object نوعه <code>Connection</code>. والخطوة <b>3</b> بتعمل منه <code>Statement</code> وتنفذ نص الـ SQL. وفي الآخر اقفل الـ connection.')}
          <${Code} lines=${['DriverManager.getConnection(', '  url, username, password);']} />
          <${Box} kind="relax">${S('The slides have no <code>Class.forName</code>, and they are right: with JDBC 4 drivers such as sqljdbc4.jar, DriverManager finds the driver by itself when the jar is in the project ‡', 'السلايدز مفيهاش <code>Class.forName</code> وده صح: الـ DriverManager بيلاقي <code>sqljdbc4.jar</code> (JDBC 4) لوحده طالما مضاف ‡')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('First, SQL Server', 'الأول: الـ SQL Server')}</${H2}>
          <${OL} items=${A ? ['افتح <b>SQL Server Management Studio</b> وادخل بـ <b>SQL Server Authentication</b>: يوزر وباسورد (في المثال Ahmed و abas).', 'اعمل الـ <b>database</b>: كليك يمين على Databases، وبعدين New Database، واكتب الاسم (مثلًا <code>credit_db</code>) واضغط OK.', 'اعمل <b>الجداول</b> بواحدة من الطريقتين اللي تحت.'] : ['Open <b>SQL Server Management Studio</b> and connect by <b>SQL Server Authentication</b>: a login name and a password (in the example Ahmed and abas).', 'Create the <b>database</b>: right-click Databases, New Database, enter the name (example: <code>credit_db</code>), OK.', 'Create the <b>tables</b>, in one of the two ways below.']} />
          <${Two} a=${A ? ['من الشاشة', 'كليك يمين على <b>Tables</b> وبعدين <b>New Table</b>، واكتب الأعمدة.'] : ['By form', 'Right-click <b>Tables</b>, select <b>New Table</b>, write the structure.']} b=${A ? ['بالكود', 'كليك يمين على <b>اسم الـ database</b> وبعدين <b>New Query</b>، واكتب CREATE TABLE واضغط <b>Execute</b>.'] : ['By code', 'Right-click the <b>database name</b>, <b>New Query</b>, write CREATE TABLE, press <b>Execute</b>.']} />
          ${S('The table of the lecture example:', 'جدول مثال المحاضرة:')}
          <${Code} lines=${pre(3, 3)} />`, 3),

        page(html`
          <${H2}>${t('Three more tables to practise', 'تلات جداول كمان للتدريب')}</${H2}>
          ${S('They are on the last page of the document, and they run as written.', 'موجودين في آخر صفحة في الملف، وبيشتغلوا زي ما هم.')}
          <${Code} lines=${pre(3, 4).slice(0, 12)} />
          <${Hand}>${t('No foreign key in these two: create them first', 'مفيش foreign key في الاتنين دول: اعملهم الأول')}</${Hand}>`, 3),

        page(html`
          <${H3}>${t('WORKS_ON is created last. Why?', 'جدول WORKS_ON بيتعمل الآخر. ليه؟')}</${H3}>
          <${Code} lines=${pre(3, 4).slice(12)} />
          ${S('Its two <b>foreign keys</b> refer to EMPLOYEE and PROJECT, so those tables must exist already.', 'عشان الـ <b>foreign keys</b> بتاعته بتشاور على EMPLOYEE و PROJECT، فلازم يكونوا موجودين الأول.')}
          <${Box} kind="brain">${S('Its primary key is <code>(Essn, Pno)</code>, two columns. Can one employee appear twice?', 'الـ primary key بتاعه عمودين: <code>(Essn, Pno)</code>. ينفع نفس الموظف ييجي مرتين؟')}
            <${Reveal} id="r-pk">${S('Yes, with two <b>different projects</b>. The same pair twice is refused.', 'أيوه، مع <b>مشروعين مختلفين</b>. إنما نفس الزوج مرتين مرفوض.')}</${Reveal}></${Box}>`, 3),

        page(html`
          <${H2}>${t('Then, NetBeans', 'وبعدين: NetBeans')}</${H2}>
          <${OL} from=${4} items=${A ? ['من <b>File</b> اختار New Project، وبعدين Java، وبعدين Next. اكتب الاسم (Company أو credit_proj) واختار المكان واضغط Finish.', 'كليك يمين على <b>Libraries</b> وبعدين <b>Add JAR/Folder</b>، وهات <b>sqljdbc4.jar</b> (بينزل من الإنترنت).', 'كليك يمين على المشروع، وبعدين New، وبعدين <b>Java Class</b>. سميه Sql أو NewSqlClass واضغط Finish.', 'هيطلع class فاضي: <b>اكتب الـ functions</b> (الاتصال والباقي) وبعدين Run.'] : ['<b>File</b>, New Project, Java, Next. Write the name (Company, or credit_proj), choose the path, Finish.', 'Right-click <b>Libraries</b>, <b>Add JAR/Folder</b>, choose <b>sqljdbc4.jar</b> (downloaded from the internet).', 'Right-click the project, New, <b>Java Class</b>. Name it Sql (or NewSqlClass), Finish.', 'We get an empty class. <b>Write the functions</b> in it (connect and the others), then run.']} />
          <${Box} kind="watch">${S('The jar <b>is</b> the JDBC driver. Students write perfect code and forget this step: the program compiles, runs, and prints ERROR Connection.', 'ملف الـ jar <b>هو</b> الـ JDBC driver. ناس بتكتب كود مظبوط وتنسى الخطوة دي: البرنامج بيعمل compile ويشتغل ويطبع ERROR Connection.')}</${Box}>`, 3),

        page(html`
          <${Box} kind="pencil" title=${t('Put the seven steps in order', 'رتّب السبع خطوات')}>
            <${Order} id="o-steps" show=${[4, 1, 6, 0, 3, 5, 2]} items=${A ? ['ادخل على SQL Server بـ SQL Server Authentication', 'اعمل الـ database', 'اعمل الجداول', 'اعمل Java project في NetBeans', 'ضيف <code>sqljdbc4.jar</code> في Libraries', 'اعمل Java Class جديد (Sql)', 'اكتب الكود وشغّله'] : ['Connect in Management Studio by SQL Server Authentication', 'Create the database', 'Create the tables', 'Create a Java project in NetBeans', 'Add sqljdbc4.jar to Libraries', 'Add a new Java Class (Sql)', 'Write the code and run it']} /></${Box}>
          <${Hand}>${t('Three in SQL Server, four in NetBeans', 'تلاتة في SQL Server، وأربعة في NetBeans')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('The code to know by heart (1)', 'الكود اللي لازم تحفظه (1)')}</${H2}>
          <${Code} lines=${code(4).slice(0, 13)} on=${[10, 11, 12]} />
          <${UL} items=${A ? ['الـ <b>imports</b> اتنين. ولو هتنفذ statements زود <code>java.sql.Statement</code> و <code>java.sql.SQLException</code>.', 'الـ <code>con</code> متعرف <b>بره الدالة</b>، عشان باقي الدوال والشاشات تستخدم نفس الـ connection.', 'السطور الملونة فيها <b>التلات قيم اللي بتتغير</b> من امتحان لامتحان.'] : ['<b>Two imports.</b> If you also run statements, add <code>java.sql.Statement</code> and <code>java.sql.SQLException</code>.', '<code>con</code> is declared <b>outside</b> the function, so other functions and forms can use the same connection.', 'The coloured lines hold the <b>three values that change</b> from exam to exam.']} />`, 4),

        page(html`
          <${H2}>${t('The code to know by heart (2)', 'الكود اللي لازم تحفظه (2)')}</${H2}>
          <${Code} lines=${code(4).slice(13)} on=${[0, 1]} />
          ${S('<b>try / catch:</b> getConnection throws an exception if it fails (wrong password, server stopped, driver not added). Then we print ERROR Connection. If it succeeds, CONNECTED.', 'الـ <b>try / catch</b>: الـ getConnection بتعمل exception لو فشلت (باسورد غلط، أو السيرفر واقف، أو الـ driver مش مضاف)، فبنطبع ERROR Connection. ولو نجحت: CONNECTED.')}
          ${S('The <code>main</code> is added so that the program runs alone. We ran it without the jar: ERROR Connection, and the exception says "No suitable driver found" ‡.', 'الـ <code>main</code> زودناه عشان البرنامج يشتغل لوحده. جربناه من غير الـ jar: طبع ERROR Connection، والسبب ‡:<br><code>No suitable driver found</code>')}`, 4),

        page(html`<${Fig} name="db-fixconn" head=${t('Five wrong lines. Can you find them?', 'خمس سطور غلط. تعرف تطلعهم؟')} />`, 4),

        page(html`
          <${H3}>${t('Five finals, one code', 'خمس finals، وكود واحد')}</${H3}>
          <${ExamCode} lines=${code(4).slice(8, 15)} />
          <${Hand}>${t('Tap another paper: only three words move', 'اضغط على امتحان تاني: تلات كلمات بس بتتغير')}</${Hand}>
          <${Box} kind="watch">${S('Copy the values <b>exactly</b>. Java strings are case sensitive: Modern and modern are two different usernames for Java.', 'انقل القيم <b>بالحرف</b>. الـ strings في Java بتفرّق بين الكبير والصغير: كلمة Modern غير modern.')}</${Box}>`, 4),

        page(html`
          <${Box} kind="exam" title=${t('Final 2024/2025, question 4', 'فاينل 2024/2025، سؤال 4')}>${Q('Write code using java to connect to SQL Database where (databaseName="CS", username ="modern", password ="academy").')}
            ${S('The older finals say "write <b>the steps and the codes</b>". Write both to be safe.', 'الامتحانات الأقدم طالبة <b>الخطوات والكود</b>. اكتب الاتنين عشان تضمن.')}</${Box}>
          <${Reveal} id="r-ex1"><${OL} items=${A ? ['من Management Studio: ادخل بـ SQL Server Authentication واعمل الـ database <code>CS</code> وجداولها.', 'من NetBeans: اعمل Java project.', 'من Libraries: ضيف <code>sqljdbc4.jar</code>.', 'اعمل Java Class اسمه <code>Sql</code>.', 'اكتب دالة الاتصال: الـ url واليوزر والباسورد وبعدها getConnection.', 'نادي الدالة من <code>main</code> وشغّل. هيطبع CONNECTED لو نجح.'] : ['Management Studio: connect with SQL Server Authentication, create the database <code>CS</code> and its tables.', 'NetBeans: create a new Java project.', 'Libraries, Add JAR/Folder: <code>sqljdbc4.jar</code>.', 'New, Java Class, named <code>Sql</code>.', 'Write the connection function: url, username, password, then getConnection.', 'Call it from <code>main</code> and run. It prints CONNECTED if it succeeds.']} />
            ${S('Then the full code, with CS, modern and academy: the paper 2024/25 on the page before.', 'وبعد كده الكود كامل بقيم الامتحان ده، زي 2024/25 في الصفحة اللي فاتت.')}</${Reveal}>`, 4),

        page(html`
          <${H2}>${t('The URL, piece by piece', 'الـ URL حتة حتة')}</${H2}>
          ${S('General form of a JDBC URL, and an Oracle example from the slides:', 'الشكل العام للـ URL في JDBC، وتحته مثال Oracle من السلايدات:')}
          <${Code} lines=${['jdbc:<subprotocol>:<otherParameters>', 'jdbc:oracle:www.bookstore.com:3083']} />
          <${TB} cols="150px 1fr" rows=${A ? [['الجزء', 'معناه'], ['<bdi dir="ltr">jdbc:sqlserver://</bdi>', 'الـ protocol المسؤول عن التواصل مع SQL Server'], ['localhost', 'الـ SQL Server على نفس الجهاز'], ['1433', 'الـ port number بتاع SQL Server'], ['<bdi dir="ltr">databaseName= moderndb</bdi>', 'الـ database اللي هنشتغل عليها'], ['<bdi dir="ltr">integratedSecurity= false</bdi>', 'لازم يوزر وباسورد']] : [['Part (Lab 4)', 'Meaning'], ['jdbc:sqlserver://', 'Protocol responsible for communicating with SQL Server'], ['localhost', 'The SQL Server is on this same computer'], ['1433', 'Port number of SQL Server'], ['databaseName= moderndb', 'The database we want to use'], ['integratedSecurity= false', 'Username and password are needed']]} />
          ${S('In the program the whole URL is <b>one line</b>, with no spaces.', 'الـ URL كله في البرنامج <b>سطر واحد</b> من غير مسافات.')}`, 5),

        page(html`<${Fig} name="db-url" head=${t('Tap a part of the address', 'اضغط على أي جزء من العنوان')} />`, 5),

        page(html`
          <${H3}>${t('Two parts that need a closer look', 'جزئين محتاجين تركيز')}</${H3}>
          <${Def}>${X('A <b>port number</b> is the logical address of each application or process that uses a network or the Internet to communicate. It identifies the process to which a message is forwarded when it arrives at a server.', 'الـ <b>port number</b> عنوان منطقي لكل application أو process بيتواصل على شبكة أو على الإنترنت. وبيحدد الرسالة اللي وصلت للسيرفر تروح لأنهي process.')}</${Def}>
          <${Two} a=${['false', t('Needs an SQL Server authentication <b>username and password</b>.', 'لازم <b>يوزر وباسورد</b> بتوع SQL Server.')]} b=${['true', t('Connects directly without them, with the <b>Windows user</b>. Needs the file sqljdbc_auth.dll ‡.', 'بيتصل على طول من غيرهم، <b>بيوزر الـ Windows</b>. ومحتاج ملف sqljdbc_auth.dll ‡.')]} />
          <${Hand}>${t('localhost = the building, 1433 = the flat (our picture)', 'الـ localhost هو العمارة، و 1433 الشقة (تشبيه من عندنا)')}</${Hand}>
          <${Box} kind="watch">${S('The lab slide writes "integritySecurity". The real property is <b>integratedSecurity</b> ‡.', 'سلايد المعمل كاتبة integritySecurity، والاسم الصح <b>integratedSecurity</b> ‡.')}</${Box}>`, 5),

        page(html`
          <${H3}>${t('Before Lab 4: prepare the computer', 'قبل Lab 4: جهّز الجهاز')}</${H3}>
          <${OL} items=${A ? ['نزّل الـ package اللي اسمها <b>sqljdbc</b> من Microsoft.', 'شوف الـ Windows عندك <b>32 ولا 64 bit</b>.', 'انسخ <code>sqljdbc_auth.dll</code> من فولدر <code>enu\\auth\\x64</code> أو <code>enu\\auth\\x86</code>.', 'حطه في فولدر <code>jre\\bin</code> جوه الـ JDK.', 'ضيف <code>sqljdbc42.jar</code> للمشروع.'] : ['Download the <b>sqljdbc</b> package from Microsoft.', 'Check whether Windows is <b>32 or 64 bit</b>.', 'Copy <code>sqljdbc_auth.dll</code> from <code>enu\\auth\\x64</code> or <code>enu\\auth\\x86</code>.', 'Paste it in the <code>jre\\bin</code> folder of the JDK.', 'Add <code>sqljdbc42.jar</code> to the project.']} />
          <${Hand}>${t('The dll is for the Windows login, the jar is the driver', 'الـ dll للدخول بالـ Windows، والـ jar هو الـ driver')}</${Hand}>
          <${Box} kind="brain">${S('Lab 4 adds sqljdbc42.jar, the lecture sqljdbc4.jar. Do you need both?', 'الـ Lab بيضيف sqljdbc42.jar والمحاضرة sqljdbc4.jar. محتاج الاتنين؟')}<${Reveal} id="r-jar">${S('No ‡. Each one is a JDBC driver for SQL Server: one of them in Libraries is enough.', 'لأ ‡. كل واحد فيهم JDBC driver للـ SQL Server، وواحد بس في Libraries كفاية.')}</${Reveal}></${Box}>`, 5),

        page(html`
          <${H2}>${t('One function runs them all', 'دالة واحدة بتنفذهم كلهم')}</${H2}>
          <${Code} lines=${code(6)} on=${[4, 5, 6]} />
          ${S('It takes the SQL text as a String. <code>createStatement()</code> makes the object that <b>carries</b> the SQL; <code>execute</code> <b>sends</b> it. It returns <b>true</b> if it worked, <b>false</b> if an exception happened.', 'بتاخد نص الـ SQL كـ String. الـ <code>createStatement()</code> بتعمل الـ object اللي <b>بيشيل</b> الـ SQL، والـ <code>execute</code> <b>بتبعته</b>. وبترجع <b>true</b> لو نجح، و <b>false</b> لو حصل exception.')}
          <${Hand}>${t('insert, update, delete: all go through here', 'الـ insert والـ update والـ delete كلهم من هنا')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('The slides have two versions', 'السلايدز فيها نسختين')}</${H2}>
          <${Two} a=${A ? ['نسخة 1', 'بتفتح الـ connection وتنفذ وتقفل <b>كل مرة</b>. دي اللي في الصفحة اللي فاتت.'] : ['Version 1', 'Opens the connection, runs, and closes it <b>every time</b>. It is the one on the last page.']} b=${A ? ['نسخة 2', 'من غير <code>ConnectToSQL()</code> ومن غير <code>con.close()</code>. بيتفتح <b>مرة</b> في main ويفضل لحد Exit.'] : ['Version 2', 'No <code>ConnectToSQL()</code>, no <code>con.close()</code>. Opened <b>once</b> in main, open until Exit.']} />
          <${Box} kind="brain">${S('Five statements, one after the other. How many times is a connection opened in each version?', 'خمس statements ورا بعض. الـ connection بيتفتح كام مرة في كل نسخة؟')}
            <${Reveal} id="r-ver">${S('Version 1: <b>5</b>. Version 2: <b>1</b>.', 'النسخة الأولى <b>5</b>، والتانية <b>1</b>.')}</${Reveal}></${Box}>
          <${Box} kind="watch">${S('Do not mix them. Version 2 <b>without</b> calling ConnectToSQL() first: con is null, it prints ERROR Statement and returns false ‡.', 'ما تخلطش بينهم. النسخة التانية <b>من غير</b> ما تنادي ConnectToSQL()‎ الأول: الـ con بـ null، فهتطبع ERROR Statement وترجع false ‡.')}</${Box}>
          ${S('<b>Always close</b> the connection when the work is finished (book): their number is limited, and a forgotten one wastes resources until it times out.', '<b>اقفل</b> الـ connection لما تخلص (من الكتاب): عددهم محدود، واللي بتنساه بيضيع موارد لحد ما وقته يخلص.')}`, 6),

        page(html`
          <${H2}>${t('Now the windows: main first', 'دلوقتي الشاشات: الـ main الأول')}</${H2}>
          <${Code} lines=${wrap(code(7))} on=${[3]} />
          <${UL} items=${A ? ['البرنامج <b>بيتصل الأول</b>، وبعدين يعمل الـ main form ويظهره.', 'الـ form هو <code>JFrame</code>، ومش بيظهر غير بعد <code>setVisible(true)</code>.', 'كل زرار له دالة اسمها <b>اسم الزرار وبعده ActionPerformed</b>. الـ NetBeans بيعملها، وبتشتغل لما تدوس.'] : ['The program <b>connects first</b>, then creates the main form and shows it.', 'A form is a <code>JFrame</code>. It appears only after <code>setVisible(true)</code>.', 'Every button has a function named <b>button name + ActionPerformed</b>. NetBeans creates it; it runs when the button is pressed.']} />
          <${Box} kind="brain">${S('Button name: Exit. What is its function called?', 'زرار اسمه Exit. الدالة بتاعته اسمها إيه؟')}<${Reveal} id="r-ap">${S('<code>ExitActionPerformed</code>', 'اسمها <code>ExitActionPerformed</code>')}</${Reveal}></${Box}>`, 7),

        page(html`
          <${H2}>${t('The Exit button', 'زرار Exit')}</${H2}>
          <${Code} lines=${pre(7, 2)} on=${[3, 9]} />
          ${S('First <b>close the connection</b>, then <b>end the program</b> with <code>System.exit(0)</code>. close() can throw an SQLException, so it sits inside try / catch.', 'الأول <b>اقفل الـ connection</b>، وبعدين <b>انهي البرنامج</b> بـ <code>System.exit(0)</code>. الـ close()‎ ممكن تعمل SQLException، عشان كده جوه try / catch.')}
          <${Hand}>${t('Hang up the phone, then leave the room', 'اقفل السكة، وبعدين امشي')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('Going from form to form', 'التنقل بين الشاشات')}</${H2}>
          <${Code} lines=${pre(7, 3)} on=${[2]} />
          ${S('<code>this.dispose()</code> closes the <b>current form</b>. Then the new one is created and shown. <b>Back</b> is the same idea in the other direction:', 'الـ <code>this.dispose()</code> بتقفل <b>الشاشة الحالية</b>. وبعدها نعمل الجديدة ونظهرها. وزرار <b>Back</b> نفس الفكرة بالعكس:')}
          <${Code} lines=${pre(7, 4)} />
          <${Hand} red=${true}>${t('dispose closes a form, not the connection', 'الـ dispose بتقفل الشاشة، مش الـ connection')}</${Hand}>`, 7),

        page(html`
          <${H3}>${t('Text fields, and a warning about names', 'خانات الكتابة، وتحذير من الأسماء')}</${H3}>
          <${UL} items=${A ? ['الـ <code>getText()</code> <b>بتقرا</b> الكلام اللي في الخانة.', 'الـ <code>setText(...)</code> <b>بتكتب</b> فيها.'] : ['<code>getText()</code> <b>reads</b> the text of the field.', '<code>setText(...)</code> <b>writes</b> it.']} />
          ${S('This line of the slides copies field 2 into field 1:', 'السطر ده من السلايدز بينسخ الخانة 2 في الخانة 1:')}
          <${Code} lines=${['jTextField1.setText(', '  jTextField2.getText());']} />
          <${Box} kind="watch">${S('The slides call the same class <b>Sql</b> in one place and <b>NewClass</b> in another, and the same form <b>MainForm</b> and <b>MAIN</b>. Use one name everywhere, or it does not compile ‡.', 'السلايدز مسمية نفس الـ class مرة <b>Sql</b> ومرة <b>NewClass</b>، ونفس الشاشة مرة <b>MainForm</b> ومرة <b>MAIN</b>. استخدم اسم واحد وإلا مش هيعمل compile ‡.')}</${Box}>`, 7),

        page(html`
          <${H2}>${t('A full small program: credit_db', 'برنامج صغير كامل: credit_db')}</${H2}>
          <${TB} cols="92px 1fr" rows=${A ? [['الحاجة', 'اسمها'], ['Database', '<code>credit_db</code>'], ['Project', '<code>credit_proj</code>'], ['Table', '<code>Employee(id, name, salary)</code>'], ['Class', '<code>NewSqlClass</code>'], ['Form', '<code>Employee</code>']] : [['Thing', 'Its name'], ['Database', '<code>credit_db</code>'], ['Project', '<code>credit_proj</code>'], ['Table', '<code>Employee(id, name, salary)</code>'], ['Class', '<code>NewSqlClass</code>'], ['Form', '<code>Employee</code>']]} />
          ${S('It comes from the document "How to create a java application to connect to SQL". The class has <b>three functions</b>:', 'من ملف المحاضرة اللي بيشرح إزاي تعمل Java application يتصل بالـ SQL. والـ class فيه <b>تلات دوال</b>:')}
          <${OL} items=${A ? ['الـ <code>ConnectToSQL()</code> بتفتح الـ connection.', 'الـ <code>Close()</code> بتقفله.', 'الـ <code>executeNonquary(sql)</code> بتنفذ update أو delete أو insert (الاسم مكتوب كده في الملف).'] : ['<code>ConnectToSQL()</code> opens the connection.', '<code>Close()</code> closes it.', '<code>executeNonquary(sql)</code> runs an update, delete or insert (the spelling is the one of the document).']} />
          ${S('The <b>connect</b> button opens and the <b>disconnect</b> button closes, so executeNonquary does neither.', 'زرار <b>connect</b> بيفتح، وزرار <b>disconnect</b> بيقفل، عشان كده الـ executeNonquary لا بتفتح ولا بتقفل.')}`, 8),

        page(html`
          <${H3}>${t('NewSqlClass: connect', 'الـ NewSqlClass: الاتصال')}</${H3}>
          <${Code} lines=${code(8).slice(6, 24)} on=${[11, 12, 13]} />
          ${S('New here: <code>Logger ... log(Level.SEVERE, null, ex)</code> writes the <b>details of the error</b> in the output window. It tells you why the connection failed. Imports: <code>java.sql.*</code> and <code>java.util.logging.*</code>.', 'الجديد هنا: سطر الـ <code>Logger</code> بيكتب <b>تفاصيل الخطأ</b> في الـ output، فتعرف الاتصال فشل ليه. والـ imports هنا <code>java.sql.*</code> و <code>java.util.logging.*</code>.')}`, 8),

        page(html`
          <${H3}>${t('NewSqlClass: close and execute', 'الـ NewSqlClass: القفل والتنفيذ')}</${H3}>
          <${Code} lines=${code(8).slice(26, 34).concat(code(8).slice(36, 48))} on=${[2, 13]} />
          ${S('This time the catch prints <code>e</code> itself, so you read the real error.', 'المرة دي الـ catch بتطبع <code>e</code> نفسه، فبتقرا الخطأ الحقيقي.')}`, 8),

        page(html`
          <${H3}>${t('The form Employee', 'الشاشة اللي اسمها Employee')}</${H3}>
          ${S('Right-click the project, New, <b>JFrame Form</b>, name it Employee, Finish. Put on it:', 'كليك يمين على المشروع، وبعدين New، وبعدين <b>JFrame Form</b>، وسميها Employee، وبعدين Finish. وحط عليها:')}
          <${Two} a=${A ? ['3 خانات', 'الـ id والـ name والـ salary'] : ['3 text fields', 'id, name, salary']} b=${A ? ['7 زراير', 'الـ connect و disconnect و insert و update و delete و search و Exit'] : ['7 buttons', 'connect, disconnect, insert, update, delete, search, Exit']} />
          ${S('To call the frame, write this:', 'عشان تظهر الشاشة اكتب ده:')}
          <${Code} lines=${wrap(pre(8, 5))} />
          <${Box} kind="relax">${S('The code of the <b>search</b> button is left empty in the document. A search uses executeQuery, a few pages ahead.', 'زرار <b>search</b> كوده فاضي في الملف. البحث بيتعمل بـ executeQuery، بعد كام صفحة.')}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Gluing the insert together', 'تلزيق جملة الـ insert')}</${H2}>
          <${Code} lines=${code(9)} />
          ${S('Fixed text and field values are joined with <b>+</b>. For id 12, name Mona, salary 5000 the button sends:', 'الكلام الثابت وقيم الخانات بيتلزقوا بعلامة <b>+</b>. لو كتبت 12 و Mona و 5000 الزرار بيبعت:')}
          <${Code} lines=${pre(9, 0)} />
          ${S('A <b>text</b> value needs single quotes inside the SQL, a <b>number</b> needs none. <code>Integer.parseInt</code> turns the text of salary into an int, and fails if it is not a number.', 'القيمة <b>النص</b> محتاجة single quotes جوه الـ SQL، و<b>الرقم</b> لأ. والـ <code>Integer.parseInt</code> بتحول نص المرتب لـ int، وبتفشل لو مش رقم.')}`, 9),

        page(html`
          <${H3}>${t('The update and delete buttons', 'زرار update وزرار delete')}</${H3}>
          <${Code} lines=${pre(9, 1, 0)} />
          <${Code} lines=${pre(9, 1, 1)} />
          <${Hand} red=${true}>${t('No where = every row!', 'من غير where: كل الصفوف!')}</${Hand}>`, 9),

        page(html`<${Fig} name="db-sqltext" head=${t('Press a button, then try the bad values', 'اضغط زرار، وبعدين جرّب القيم الغلط')} />`, 9),

        page(html`
          <${Box} kind="exam">${mq('x-ins', /^In the Employee form of credit_db, the user writes 12/)}</${Box}>`, 9),

        page(html`
          <${H2}>${t('Two weak points of the example', 'نقطتين ضعف في المثال')}</${H2}>
          <${Box} kind="watch" title=${t('1. The id has no quotes ‡', 'الـ id من غير quotes ‡')}>${S("id is varchar(5), but the code writes it bare. It works only while ids are digits (they are converted). For id <b>E5</b> the statement fails. Correct:", 'الـ id نوعه varchar(5)‎ والكود كاتبه من غير quotes. بيمشي لو أرقام بس (بتتحول). ومع <b>E5</b> الجملة هتفشل. الصح:')}<${Code} lines=${['\'" + id.getText() + "\'']} /></${Box}>
          <${Box} kind="watch" title=${t('2. It says Deleted anyway ‡', 'بيقول Deleted في كل الأحوال ‡')}>${S('The buttons ignore the returned boolean and print "Inserted", "Updated" or "Deleted" even when the statement failed. Better:', 'الزراير مش بتبص على القيمة اللي رجعت، فبتطبع Inserted أو Updated أو Deleted حتى لو الجملة فشلت. الأحسن:')}<${Code} lines=${['if (NewSqlClass.executeNonquary(sql))', '  System.out.println("Deleted");']} /></${Box}>`, 9),

        page(html`
          <${H3}>${t('Same idea, other form: DEPARTMENT', 'نفس الفكرة، شاشة تانية: DEPARTMENT')}</${H3}>
          <${Code} lines=${pre(9, 5, 0)} />
          <${Code} lines=${pre(9, 5, 1)} />
          ${S('Four columns. The start date is <b>Null</b> at insert, and update fills it later.', 'أربع أعمدة. تاريخ البداية <b>Null</b> وقت الـ insert، والـ update بتكتبه بعدين.')}`, 9),

        page(html`
          <${H2}>${t('Reading: SELECT gives rows back', 'القراية: الـ SELECT بترجع صفوف')}</${H2}>
          ${S('For a <b>SELECT</b> we use <code>stmt.executeQuery(...)</code>. It returns the rows in a <b>ResultSet</b>, which works as a <b>cursor</b>: a pointer to one row.', 'مع الـ <b>SELECT</b> بنستخدم <code>stmt.executeQuery(...)</code>. بترجع الصفوف في <b>ResultSet</b>، وده شغال كـ <b>cursor</b>: بيشاور على صف واحد.')}
          <${UL} items=${A ? ['الـ cursor بيبدأ <b>قبل أول صف</b>.', 'الـ <code>rs.next()</code> بتنقله للصف اللي بعده وترجع <b>true</b>، ولو الصفوف خلصت ترجع <b>false</b>.', 'عشان كده <code>while (rs.next())</code> بتعدي على كل صف مرة واحدة.', 'الـ <code>rs.getInt("ID")</code> والـ <code>rs.getString("FirstName")</code> بيرجعوا قيمة العمود في <b>الصف الحالي</b>.', 'ممكن تدي رقم العمود بدل اسمه، والعد من <b>1</b>.'] : ['The cursor starts <b>before the first row</b>.', '<code>rs.next()</code> moves it to the next row and returns <b>true</b>, or returns <b>false</b> if there are no more rows.', 'So <code>while (rs.next())</code> visits every row once.', '<code>rs.getInt("ID")</code> and <code>rs.getString("FirstName")</code> return that column in the <b>current row</b>.', 'A column can also be given by its number, starting at <b>1</b>.']} />
          <${Hand}>${t('Like a finger moving down a list', 'زي صباعك وهو نازل على كشف')}</${Hand}>`, 10),

        page(html`<${Fig} name="db-cursor" head=${t('Watch the cursor fill the table', 'شوف الـ cursor وهو بيملا الجدول')} />`, 10),

        page(html`
          <${H3}>${t('Lab 4: the doctors in a JTable', 'الـ Lab 4: الدكاترة في JTable')}</${H3}>
          <${Code} lines=${code(10).filter(x => x !== '')} on=${[6, 7, 8]} />
          <${P} small=${true}>${X('Result: a window with ID, FirstName, LastName, Phone and one line for each doctor. (Completed from the lines on the slides; <code>jTable1</code> is the table on the form.)', 'الناتج: شاشة فيها الأعمدة الأربعة وسطر لكل دكتور. (الكود متجمع من سطور السلايدز، و <code>jTable1</code> هو الجدول اللي على الشاشة.)')}</${P}>`, 10),

        page(html`
          <${H3}>${t('Who carries the rows to the window?', 'مين بيوصل الصفوف للشاشة؟')}</${H3}>
          <${UL} items=${A ? ['الـ <b>DefaultTableModel</b> بياخد الداتا من الـ ResultSet بـ <code>addRow</code> ويوديها للجدول اللي على الشاشة، وبيحدد الأعمدة بـ <code>addColumn</code>.', 'الـ <code>addRow</code> بتاخد array من <b>Object</b>. وكل class في Java بيورث من Object، فالـ array تشيل أي نوع (<b>polymorphism</b>).', 'المعمل بينادي دالة الاتصال في الـ <b>constructor</b> بتاع الشاشة، بعد <code>initComponents()</code> اللي بترسم الزراير والخانات والجداول:'] : ['<b>DefaultTableModel</b> receives the data from the ResultSet with <code>addRow</code> and sends it to the table on the form. It also decides the design of the table with <code>addColumn</code>.', '<code>addRow</code> receives an array of <b>Object</b>. Every class in Java extends Object, so the array can hold any data type (<b>polymorphism</b>).', 'The lab calls the connect function in the <b>constructor</b> of the form, after <code>initComponents()</code>, which builds the design of the frame (buttons, text fields, tables):']} />
          <${Code} lines=${pre(10, 6)} />`, 10),

        page(html`
          <${H3}>${t('Which get for which type? (course book)', 'أنهي get مع أنهي نوع؟ (كتاب المادة)')}</${H3}>
          <${TB} cols="1fr 1fr" rows=${[[t('SQL type', 'النوع في SQL'), t('Method', 'الـ method')], ['CHAR, VARCHAR', '<code>getString()</code>'], ['INTEGER', '<code>getInt()</code>'], ['DOUBLE, FLOAT', '<code>getDouble()</code>'], ['REAL', '<code>getFloat()</code>'], ['BIT', '<code>getBoolean()</code>'], ['DATE', '<code>getDate()</code>']]} />
          <${Box} kind="watch">${S('SQL <b>FLOAT</b> goes with get<b>Double</b>. It is <b>REAL</b> that goes with getFloat.', 'الـ <b>FLOAT</b> في SQL معاه getDouble. اللي معاه getFloat هو الـ <b>REAL</b>.')}</${Box}>
          <${Box} kind="brain">${S("Employee: id varchar, name varchar, salary int. Which three methods?", 'الـ id والـ name نوعهم varchar والـ salary نوعه int. أنهي methods؟')}<${Reveal} id="r-get">${S('getString, getString, getInt.', 'الاتنين الأولانيين getString، والتالت getInt.')}</${Reveal}></${Box}>`, 10),

        page(html`
          <${H2}>${t('A connection is a session', 'الـ connection هو session')}</${H2}>
          ${S('We interact with a data source through sessions. <b>Each connection identifies a logical session</b>, and one program can have several open connections.', 'بنتعامل مع الـ data source من خلال sessions. <b>كل connection بيمثل session منطقية</b>، والبرنامج ممكن يفتح أكتر من واحد.')}
          <${TB} cols="1.25fr 1fr" rows=${A ? [['الـ method', 'لإيه'], ['get/set TransactionIsolation', 'مستوى العزل بتاع الـ connection الحالي'], ['get/set ReadOnly', 'هل الـ transactions للقراية بس؟'], ['get/set AutoCommit', 'الـ autocommit شغال ولا مقفول'], ['<bdi dir="ltr">isClosed()</bdi>', 'الاتصال لسه مفتوح؟ (بترجع true لو <b>مقفول</b> ‡)']] : [['Method of Connection', 'About'], ['get/set TransactionIsolation', 'isolation level of the current connection'], ['get/set ReadOnly', 'are the transactions read-only?'], ['get/set AutoCommit', 'autocommit on or off'], ['isClosed()', 'is it still open? (true when it is <b>closed</b> ‡)']]} />
          <${Def}>${X('<b>Autocommit:</b> if it is set, each SQL statement is its own transaction. Otherwise a transaction is committed with <code>commit()</code> or aborted with <code>rollback()</code>.', 'الـ <b>autocommit</b>: لو شغال، كل SQL statement هو transaction لوحده. لو مقفول، بتأكد بـ <code>commit()</code> أو تلغي بـ <code>rollback()</code>.')}</${Def}>`, 11),

        page(html`
          <${H3}>${t('100 pounds must not disappear', 'الـ 100 جنيه ما ينفعش تضيع')}</${H3}>
          <${Code} lines=${pre(11, 2).flatMap(x => / where no = \d/.test(x) ? [x.replace(/ where no.*/, ' "'), '    + ' + '"' + x.match(/where no.*/)[0]] : [x])} on=${[0, 9, 11]} />
          <${Box} kind="brain">${S('The first update worked, the second failed. What does account 1 hold now?', 'أول update نجح، والتاني فشل. حساب 1 فيه كام دلوقتي؟')}<${Reveal} id="r-tx">${S('Its <b>old</b> balance. rollback() cancels the first update too: <b>neither account changed</b>.', 'رصيده <b>القديم</b>. الـ rollback()‎ لغت أول update كمان: <b>ولا حساب اتغير</b>.')}</${Reveal}></${Box}>`, 11),

        page(html`
          <${H2}>${t('Three ways to execute SQL', 'تلات طرق لتنفيذ الـ SQL')}</${H2}>
          <${TB} cols="142px 1fr" rows=${A ? [['الطريقة', 'لإيه'], ['Statement', 'جمل SQL الـ static والـ dynamic'], ['PreparedStatement', 'جمل SQL الـ semi-static'], ['CallableStatement', 'الـ stored procedures']] : [['Class', 'For'], ['Statement', 'both static and dynamic SQL statements'], ['PreparedStatement', 'semi-static SQL statements'], ['CallableStatement', 'stored procedures']]} />
          <${Def}>${X('<b>PreparedStatement:</b> precompiled, parametrized SQL statements. The <b>structure is fixed</b>, and the <b>values of the parameters are determined at run-time</b>.', 'الـ <b>PreparedStatement</b>: جمل SQL متجهزة (precompiled) وليها parameters. <b>شكلها ثابت</b>، و<b>قيم الـ parameters بتتحدد وقت التشغيل</b>.')}</${Def}>
          <${Code} lines=${code(11)} on=${[1, 5, 6, 7, 8]} />`, 11),

        page(html`
          <${H3}>${t('Reading that code', 'نقرا الكود ده')}</${H3}>
          <${UL} items=${A ? ['كل علامة <b>?</b> هي parameter واحد.', 'الـ <code>setInt</code> والـ <code>setString</code> والـ <code>setFloat</code> بيملوهم <b>بالترتيب</b>، والعد من <b>1</b>.', 'الـ <code>clearParameters()</code> بتفضي القيم القديمة الأول.'] : ['Each <b>?</b> is one parameter.', '<code>setInt</code>, <code>setString</code> and <code>setFloat</code> fill them <b>by position</b>, starting at <b>1</b>.', '<code>clearParameters()</code> empties the old values first.']} />
          <${Two} a=${A ? ['<bdi dir="ltr">executeUpdate()</bdi>', 'بترجع <b>عدد الصفوف</b> اللي اتأثرت بس. للـ INSERT والـ UPDATE والـ DELETE.'] : ['executeUpdate()', 'Returns only the <b>number of affected rows</b>. INSERT, UPDATE, DELETE.']} b=${A ? ['<bdi dir="ltr">executeQuery()</bdi>', 'بترجع <b>الداتا</b> في ResultSet. للـ SELECT.'] : ['executeQuery()', 'Returns the <b>data</b> in a ResultSet. SELECT.']} />
          <${Box} kind="brain">${S('A table has 10 rows and the WHERE of an UPDATE matches 4. What does <code>executeUpdate()</code> return?', 'جدول فيه 10 صفوف، والـ WHERE بتاعة UPDATE لقت 4. الـ <code>executeUpdate()</code> هترجع كام؟')}<${Reveal} id="r-upd">${S('<b>4</b>, the affected rows. Not true, not 10.', '<b>4</b>، الصفوف اللي اتأثرت. مش true ومش 10.')}</${Reveal}></${Box}>`, 11),

        page(html`<${Fig} name="db-prepared" head=${t('A dangerous thing to type in a field', 'حاجة خطيرة تتكتب في خانة')} />`, 11),

        page(html`
          <${Fireside} sub=${t('Tonight: Statement and PreparedStatement', 'سهرة الليلة: الـ Statement والـ PreparedStatement')} />
          <${Chat} names=${['Statement', 'Prepared']} lines=${A ? [[0, 'أنا أسهل: الزق الكلام بـ <b>+</b> وابعت.'], [1, 'وتلزق كمان اللي المستخدم كتبه، أيًا كان؟'], [0, 'وإيه المشكلة؟ هيكتب رقم.'], [1, 'كتب <code>1 or 1=1</code> والـ delete مسحت الجدول كله. ده <b>SQL injection</b> ‡.'], [0, 'طب و O\'Neil؟ الـ quote بتاعته بتكسرني.'], [1, 'عندي بتعدي: مجرد قيمة مكان الـ ?.'], [0, 'بس أنا بنفذ <b>أي</b> جملة، حتى اللي شكلها بيتغير.'], [1, 'صح. أنا شكلي <b>ثابت</b>، وقيمي بس اللي بتتغير.']] : [[0, 'I am simpler. Join the text with <b>+</b> and send.'], [1, 'You also join whatever the user typed?'], [0, 'Why not? He will type a number.'], [1, 'He typed <code>1 or 1=1</code>, and delete emptied the table. <b>SQL injection</b> ‡.'], [0, "And O'Neil? His quote breaks me."], [1, 'Not me. It is only a value in place of the ?.'], [0, 'But I can run <b>any</b> text, even when its structure changes.'], [1, 'True. My structure is <b>fixed</b>; only my values change.']]} />`, 11),

        page(html`
          <${H2}>${t('The cursor can do more than next()', 'الـ cursor بيعرف أكتر من next()‎')}</${H2}>
          <${TB} cols="124px 1fr" rows=${A ? [['الـ method', 'بتعمل إيه'], ['next()', 'للصف اللي بعده، و false لو خلصوا'], ['previous()', 'صف واحد لورا'], ['absolute(int num)', 'للصف اللي رقمه num'], ['relative(int num)', 'لقدام num صف، أو لورا لو num سالب'], ['first(), last()', 'أول صف وآخر صف']] : [['Method', 'What it does'], ['next()', 'Moves to the next row; false if there are no more rows'], ['previous()', 'Moves one row back'], ['absolute(int num)', 'Moves to the row with the specified number'], ['relative(int num)', 'Moves forward, or backward if num is negative'], ['first(), last()', 'Move to the first and to the last row']]} />
          <${Box} kind="brain">${S('You are on row 5. Where does <code>relative(-2)</code> go? And <code>absolute(2)</code>? What equals <code>previous()</code>?', 'إنت على الصف 5. الـ <code>relative(-2)</code> تروح فين؟ والـ <code>absolute(2)</code>؟ وإيه اللي زي <code>previous()</code>؟')}<${Reveal} id="r-rel">${S('Row 3. Row 2, from anywhere. <code>relative(-1)</code>.', 'الأولى صف 3. التانية صف 2 من أي مكان. واللي زي previous هي <code>relative(-1)</code>.')}</${Reveal}></${Box}>
          <${Hand} red=${true}>${t('A plain createStatement() only moves forward ‡', 'الـ createStatement()‎ العادية لقدام بس ‡')}</${Hand}>`, 12),

        page(html`<${Fig} name="db-scroll" head=${t('Drive the cursor', 'سوق الـ cursor بنفسك')} />`, 12),

        page(html`
          <${H2}>${t('Exceptions shout, warnings whisper', 'الـ exception بيزعق، والـ warning بيهمس')}</${H2}>
          <${Two} a=${['SQLException', t('Most of java.sql can <b>throw</b> it if an error occurs, so we use try / catch.', 'أغلب java.sql ممكن <b>يرميها</b> لو حصل خطأ، عشان كده try / catch.')]} b=${['SQLWarning', t('A <b>subclass</b> of SQLException, not as severe. <b>Not thrown</b>: you must test for it.', 'نوع <b>منها</b> (subclass) بس أخف. <b>مش بتترمي</b>: لازم تسأل عنها.')]} />
          <${Code} lines=${code(12)} on=${[2, 3, 5, 7]} />
          <${Hand}>${t('getWarnings, getNextWarning, clearWarnings', 'اسأل، وهات اللي بعدها، وامسح')}</${Hand}>`, 12),

        page(html`
          <${Box} kind="watch" title=${t('Mistakes on the slides ‡', 'غلطات في السلايدز ‡')}>
            <${TB} cols="1fr 1.2fr" rows=${[[t('Slide', 'السلايد'), t('Correct', 'الصح')], ['EQLException', 'SQLException'], [t('catch without brackets', 'الـ catch من غير أقواس'), '<code>catch (SQLException e)</code>'], ['While', '<code>while</code>'], [t('SQL text inside executeQuery', 'كتابة الـ SQL جوه executeQuery'), '<code>pstmt.executeQuery()</code>']]} /></${Box}>
          ${S('A PreparedStatement already knows its SQL, so its brackets stay <b>empty</b>.', 'الـ PreparedStatement عارف الـ SQL بتاعه خلاص، فالأقواس بتاعته <b>فاضية</b>.')}
          <${Hand}>${t('We copy the idea, not the typing', 'بناخد الفكرة، مش غلطات الكتابة')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('Only in the book: embedded SQL', 'في الكتاب بس: الـ embedded SQL')}</${H2}>
          ${S('These last pages come from Chapter 6 of the course book. No final we have asks them.', 'الصفحات الجاية من شابتر 6 في كتاب المادة. ومفيش final عندنا سأل فيها.')}
          <${UL} items=${A ? ['الـ <b>embedded SQL</b>: أوامر SQL جوه برنامج بلغة تانية (<b>host language</b>) زي C. كل جملة بتبدأ بـ <code>EXEC SQL</code>.', 'فيه <b>preprocessor</b> بيترجمها قبل الـ compiler. ومتغيرات البرنامج قبلها نقطتين: <code>:c_sid</code>.', 'الـ <b>dynamic SQL</b>: النص بيتكون <b>وقت التشغيل</b> بأمرين <b>PREPARE</b> و <b>EXECUTE</b>. بياخد وقت، فاستخدمه عند الحاجة بس.'] : ['<b>Embedded SQL:</b> SQL commands used within a <b>host language</b> program such as C. Each statement starts with <code>EXEC SQL</code>.', 'A <b>preprocessor</b> translates it before the compiler. Host variables have a colon: <code>:c_sid</code>.', '<b>Dynamic SQL:</b> the text is created at <b>run-time</b>, with <b>PREPARE</b> and <b>EXECUTE</b>. It costs run-time, so use it only when needed.']} />
          <${Two} a=${A ? ['Embedded SQL', 'البرنامج بعد الـ compile بيشتغل مع <b>DBMS واحد</b>.'] : ['Embedded SQL', 'The executable works with <b>one specific</b> DBMS.']} b=${A ? ['JDBC / ODBC', 'نفس البرنامج مع <b>أكتر من DBMS</b> من غير recompile.'] : ['JDBC / ODBC', 'One executable, <b>different DBMSs</b>, no recompilation.']} />
          ${S('Why no preprocessor for JDBC? There the SQL is an ordinary Java <b>String</b>, so the Java compiler accepts it.', 'ليه الـ JDBC مش محتاج preprocessor؟ لأن الـ SQL فيه <b>String</b> عادي، والـ compiler بتاع Java بيقبله.')}`, 13),

        page(html`
          <${H3}>${t('Sets against single rows: the cursor', 'مجموعة صفوف قصاد صف واحد: الـ cursor')}</${H3}>
          <${Def}>${X('<b>Impedance mismatch:</b> SQL works on <b>sets</b> of rows, but languages like C do not support a set of records. The solution is a <b>cursor</b>: it retrieves the rows <b>one at a time</b>.', 'الـ <b>impedance mismatch</b>: الـ SQL بيشتغل على <b>مجموعة</b> صفوف، ولغة زي C ما عندهاش النوع ده. الحل <b>cursor</b> بيجيب <b>صف صف</b>.')}</${Def}>
          <${OL} items=${A ? ['الـ <b>DECLARE</b>: عرّف الـ cursor.', 'الـ <b>OPEN</b>: بيقف قبل أول صف.', 'الـ <b>FETCH</b>: بينقل للصف اللي بعده ويحطه في الـ host variables.', 'الـ <b>CLOSE</b>: اقفله.'] : ['<b>DECLARE</b> the cursor.', '<b>OPEN</b>: positioned just before the first row.', '<b>FETCH</b>: moves to the next row and copies it into the host variables.', '<b>CLOSE</b> it.']} />
          ${S('When no rows are left, SQLSTATE is <b>02000</b> (NO DATA).', 'لما الصفوف تخلص الـ SQLSTATE بيبقى <b>02000</b> يعني NO DATA.')}
          <${UL} items=${A ? ['الـ <b>SCROLL</b>: الـ FETCH تتحرك بحرية.', 'الـ <b>INSENSITIVE</b>: كأنه على نسخة خاصة من النتيجة.', 'الـ <b>FOR READ ONLY</b> أو <b>FOR UPDATE</b>: ينفع تعدل الصف الحالي ولا لأ (<code>WHERE CURRENT of sinfo</code>).'] : ['<b>SCROLL</b>: FETCH moves in flexible ways.', '<b>INSENSITIVE</b>: as if on a private copy of the answer rows.', '<b>FOR READ ONLY</b> or <b>FOR UPDATE</b>: can the current row be changed? (<code>WHERE CURRENT of sinfo</code>)']} />`, 13),

        page(html`
          <${H3}>${t('Four types of JDBC drivers', 'أربع أنواع من الـ JDBC drivers')}</${H3}>
          <${TB} cols="92px 1fr" rows=${A ? [['النوع', 'بيشتغل إزاي'], ['I: Bridge', 'بيترجم لـ API تاني، زي الـ JDBC-ODBC bridge. سهل بس <b>أبطأ</b>.'], ['II: Native API', 'بينادي الـ API بتاع data source معين. أسرع من الـ bridge، بس الـ driver بتاعه لازم يتسطب على كل جهاز.'], ['III: Network bridge', 'بيكلم <b>middleware server</b> على الشبكة، وهو اللي بيترجم. الـ driver عند الـ client صغير ومش مربوط بـ DBMS.'], ['IV: Sockets', 'الـ Java driver بيكلم الـ DBMS على طول بـ Java sockets. مربوط بـ DBMS معين، من غير وسيط، وأداؤه كويس.']] : [['Type', 'How it works'], ['I: Bridge', 'Translates into another API, e.g. a JDBC-ODBC bridge. Easy to add, but <b>slower</b>.'], ['II: Native API', 'Calls the API of one data source. Faster than a bridge; its driver must be installed on each computer.'], ['III: Network bridge', 'Talks over a network to a <b>middleware server</b> that translates. The client driver is small and not DBMS-specific.'], ['IV: Sockets', 'A Java driver talks to the DBMS through Java sockets. DBMS-specific, no intermediate layer, good performance.']]} />`, 13),

        page(html`
          <${H3}>${t('Three last ideas', 'آخر تلات أفكار')}</${H3}>
          <${TB} cols="152px 1fr" rows=${A ? [['من SQLException', 'بتديك إيه'], ['getMessage()', 'رسالة الخطأ'], ['getSQLState()', 'الكود الموحد (standard)'], ['getErrorCode()', 'الكود الخاص بالشركة'], ['getNextException()', 'الـ exception اللي بعده']] : [['On an SQLException', 'Gives'], ['getMessage()', 'the message'], ['getSQLState()', 'the standard code'], ['getErrorCode()', 'the vendor-specific code'], ['getNextException()', 'the next exception']]} />
          <${UL} items=${A ? ['الـ <b>metadata</b>: الـ <code>con.getMetaData()</code> بتدي معلومات عن الـ database system نفسه، زي اسم الـ driver وأسماء الجداول.', 'الـ <b>connection pool</b>: مجموعة connections <b>مفتوحة جاهزة</b>. فتح الاتصال مكلف، فأي طلب جديد بياخد واحد من الـ pool بدل ما يفتح جديد.'] : ['<b>Database metadata:</b> <code>con.getMetaData()</code> gives information about the database system, such as the driver name and the list of tables.', '<b>Connection pool:</b> a set of <b>established</b> connections. Opening one is costly, so a new request takes one from the pool instead of creating a new one.']} />
          <${Hand}>${t('Like taxis waiting at the station (our picture)', 'زي تاكسيات واقفة في الموقف (تشبيه من عندنا)')}</${Hand}>`, 13),

        page(html`
          <${Dumb} qa=${A ? [['ليه الـ con يبقى static؟', 'عشان باقي الـ classes تستخدمه باسم الـ class على طول، زي <code>Sql.con.close()</code>.'], ['لو كتبت الترتيب غلط في getConnection، الـ compiler هينبهني؟', 'لأ. التلاتة String، فبيعمل compile، وبعدين يطبع ERROR Connection.'], ['الـ execute ولا executeUpdate ولا executeQuery؟', 'السلايدز بتستخدم <code>execute</code> مع insert و update و delete. الـ <code>executeUpdate</code> بترجع عدد الصفوف. والـ SELECT بـ <code>executeQuery</code>.'], ['في الامتحان أكتب main؟', 'اكتبه. بيبين إن الدالة بتتنده، وبيخلي البرنامج كامل.']] : [['Why is con static?', 'So other classes can use it through the class name, as in <code>Sql.con.close()</code>.'], ['If I mix the order in getConnection, will the compiler warn me?', 'No. All three are Strings, so it compiles, then prints ERROR Connection.'], ['execute, executeUpdate or executeQuery?', 'The slides use <code>execute</code> for insert, update and delete. <code>executeUpdate</code> returns the number of rows. SELECT uses <code>executeQuery</code>.'], ['Do I write main in the exam?', 'Write it. It shows that the function is called, and the program is complete.']]} />`, 0),

        page(html`
          <${Box} kind="pencil" title=${t('Compiles or not?', 'هيعمل compile ولا لأ؟')}>${S('Each line shows one mistake in the connection program. <b>C</b>: it does not Compile. <b>R</b>: it Runs and prints ERROR Connection.', 'كل سطر فيه غلطة واحدة في برنامج الاتصال. حرف <b>C</b>: مش هيعمل compile. وحرف <b>R</b>: هيشتغل ويطبع ERROR Connection.')}
            <${Sort} id="s-cr" bins=${A ? [['C', 'مش هيعمل compile'], ['R', 'هيطبع ERROR']] : [['C', 'does not compile'], ['R', 'prints ERROR']]} items=${A ? [['الباسورد غلط', 1], ['نسيت <code>import java.sql.DriverManager;</code>', 0], ['الـ jar مش مضاف', 1], ['كتبت <code>catch (e)</code>', 0], ['اليوزر قبل الـ url في getConnection', 1], ["الباسورد مكتوب <code>'abas'</code>", 0], ['السيرفر واقف', 1]] : [['The password is wrong', 1], ['No <code>import java.sql.DriverManager;</code>', 0], ['The jar was not added', 1], ['You wrote <code>catch (e)</code>', 0], ['username before url in getConnection', 1], ["The password is written <code>'abas'</code>", 0], ['The server is stopped', 1]]} /></${Box}>`, 0),

        page(html`
          <${Bullets} items=${A ? ['المكونات: الـ application بيبعت، والـ driver manager بيحمّل، والـ driver بيترجم، والـ data source بينفذ.', 'تلات خطوات: حمّل، اتصل، نفّذ.', 'سؤال الامتحان: <b>سبع خطوات</b> وبعدها الكود. اللي بيتغير اسم الـ database واليوزر والباسورد.', 'ترتيب getConnection: الـ url ثم اليوزر ثم الباسورد.', 'النص بين single quotes جوه الـ SQL، والرقم لأ.', 'الـ executeQuery بترجع ResultSet، والـ executeUpdate بترجع عدد الصفوف.', 'الـ cursor بيبدأ قبل أول صف: 3 صفوف يعني 4 مرات next()‎.', 'الـ PreparedStatement شكله ثابت وقيمه وقت التشغيل.'] : ['Four components: the application submits, the driver manager loads, the driver connects and translates, the data source processes.', 'Three steps: load, connect, execute.', 'The exam question: <b>seven steps</b>, then the code. Only the database name, username and password change.', 'getConnection order: url, username, password.', 'Text goes in single quotes inside the SQL, numbers do not.', 'executeQuery returns a ResultSet; executeUpdate returns the number of rows.', 'The cursor starts before the first row: 3 rows, 4 calls of next().', 'PreparedStatement: fixed structure, values at run-time.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You are connected', 'إنت CONNECTED')}</${H1}>
            <${P}>${t('Close the book and write the connection code from memory. Next chapter: who is allowed to touch this data?', 'اقفل الكتاب واكتب كود الاتصال من دماغك. الفصل الجاي: مين مسموح له يلمس الداتا دي؟')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
