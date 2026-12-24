// Head First chapter for Introduction to Database Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// From the course book (Chapter 5, not in the slides): NULL and three-valued logic, nested and correlated queries, EXISTS, joined tables, aggregate functions, GROUP BY and HAVING, assertions, triggers, views.
// Facts come from the lecture's notes; the result tables were computed by running the statements.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-db7')) {
    const s = document.createElement('style'); s.id = 'hf-css-db7';
    s.textContent = `
.hfb .hf-code, .hfb .hf-db7-tb, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-db7-c .hf-code{ font-size:13px; line-height:1.38; padding:6px 9px; } .hfb .hf-db7-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-db7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db7-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-db7-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-db7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db7-tb code, .hfb .hf-db7-ol code, .hfb .hf-db7-two code, .hfb .hf-def code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-db7-rs{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; text-align:left; background:var(--paper); justify-content:start; }
.hfb .hf-db7-rs > span{ padding:1px 5px; font:500 12.5px/1.45 var(--body); letter-spacing:-.01em; border-top:1px solid var(--hf-grey2); color:var(--ink); white-space:nowrap; font-variant-numeric:tabular-nums; }
.hfb .hf-db7-rs > span.h{ font-weight:800; border-top:0; background:var(--hf-grey); } .hfb .hf-db7-rs > span.n{ font-style:italic; color:var(--graphite); }
.hfb .hf-db7-rs > span.hot{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; }
.hfb .hf-db7-cap{ margin:0 0 2px; font:700 12.5px/1.25 var(--body); color:var(--graphite); } .hf-ar .hf-db7-cap{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-db7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-db7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-db7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db7-two p{ line-height:1.52; }
.hfb .hf-db7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-db7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-db7-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-db7-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db7-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-db7-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-db7-bl{ display:grid; gap:7px; direction:ltr; } .hfb .hf-db7-bl > div{ display:flex; flex-wrap:wrap; gap:5px; align-items:center; } .hfb .hf-db7-bl i{ font:800 13px/1 var(--body); width:18px; font-style:normal; color:var(--hf-k); }
.hfb .hf-db7-bl button{ font:600 13px/1 var(--mono); min-height:32px; padding:0 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-db7-bl button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-db7-bl button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // the queries of this book with their results (computed from the COMPANY tables when the file was made): id: [query lines, column names, rows]
  const Q = {
    dpt: [["SELECT Essn, Dependent_name, Sex, Relationship FROM DEPENDENT"],["Essn","Dependent_name","Sex","Relationship"],[["333445555","Alice","F","Daughter"],["333445555","Theodore","M","Son"],["333445555","Joy","F","Spouse"],["987654321","Abner","M","Spouse"],["123456789","Michael","M","Son"],["123456789","Alice","F","Daughter"],["123456789","Elizabeth","F","Spouse"]]],
    q18: [["SELECT Fname, Lname","FROM EMPLOYEE","WHERE Super_ssn IS NULL;"],["Fname","Lname"],[["James","Borg"]]],
    q4a: [["SELECT DISTINCT Pnumber","FROM PROJECT","WHERE Pnumber IN","  (SELECT Pnumber","   FROM PROJECT, DEPARTMENT, EMPLOYEE","   WHERE Dnum = Dnumber","     AND Mgr_ssn = Ssn","     AND Lname = 'Smith')"," OR Pnumber IN","  (SELECT Pno","   FROM WORKS_ON, EMPLOYEE","   WHERE Essn = Ssn","     AND Lname = 'Smith');"],["Pnumber"],[[1],[2]]],
    q17: [["SELECT DISTINCT Essn","FROM WORKS_ON","WHERE Pno IN (1, 2, 3);"],["Essn"],[["123456789"],["666884444"],["453453453"],["333445555"]]],
    tup: [["SELECT DISTINCT Essn","FROM WORKS_ON","WHERE (Pno, Hours) IN","  (SELECT Pno, Hours","   FROM WORKS_ON","   WHERE Essn = '123456789');"],["Essn"],[["123456789"]]],
    all: [["SELECT Lname, Fname","FROM EMPLOYEE","WHERE Salary > ALL","  (SELECT Salary","   FROM EMPLOYEE","   WHERE Dno = 5);"],["Lname","Fname"],[["Wallace","Jennifer"],["Borg","James"]]],
    q6: [["SELECT Fname, Lname","FROM EMPLOYEE","WHERE NOT EXISTS","  (SELECT *","   FROM DEPENDENT","   WHERE Ssn = Essn);"],["Fname","Lname"],[["Alicia","Zelaya"],["Ramesh","Narayan"],["Joyce","English"],["Ahmad","Jabbar"],["James","Borg"]]],
    q7: [["SELECT Fname, Lname","FROM EMPLOYEE","WHERE EXISTS","  (SELECT * FROM DEPENDENT","   WHERE Ssn = Essn)"," AND EXISTS","  (SELECT * FROM DEPARTMENT","   WHERE Ssn = Mgr_ssn);"],["Fname","Lname"],[["Franklin","Wong"],["Jennifer","Wallace"]]],
    q1a: [["SELECT Fname, Lname, Address","FROM (EMPLOYEE JOIN DEPARTMENT","      ON Dno = Dnumber)","WHERE Dname = 'Research';"],["Fname","Lname","Address"],[["John","Smith","731 Fondren, Houston, TX"],["Franklin","Wong","638 Voss, Houston, TX"],["Ramesh","Narayan","975 Fire Oak, Humble, TX"],["Joyce","English","5631 Rice, Houston, TX"]]],
    q8b: [["SELECT E.Lname AS Employee_name,","       S.Lname AS Supervisor_name","FROM (EMPLOYEE AS E","      LEFT OUTER JOIN EMPLOYEE AS S","      ON E.Super_ssn = S.Ssn);"],["Employee_name","Supervisor_name"],[["Smith","Wong"],["Wong","Borg"],["Zelaya","Wallace"],["Wallace","Borg"],["Narayan","Wong"],["English","Wong"],["Jabbar","Wallace"],["Borg",null]]],
    q2a: [["SELECT Pnumber, Dnum, Lname,","       Address, Bdate","FROM ((PROJECT JOIN DEPARTMENT","       ON Dnum = Dnumber)","       JOIN EMPLOYEE","       ON Mgr_ssn = Ssn)","WHERE Plocation = 'Stafford';"],["Pnumber","Dnum","Lname","Address","Bdate"],[[10,4,"Wallace","291 Berry, Bellaire, TX","1941-06-20"],[30,4,"Wallace","291 Berry, Bellaire, TX","1941-06-20"]]],
    q19: [["SELECT SUM(Salary), MAX(Salary),","       MIN(Salary), AVG(Salary)","FROM EMPLOYEE;"],["SUM(Salary)","MAX(Salary)","MIN(Salary)","AVG(Salary)"],[[281000,55000,25000,35125]]],
    q20: [["SELECT SUM(Salary), MAX(Salary),","       MIN(Salary), AVG(Salary)","FROM (EMPLOYEE JOIN DEPARTMENT","      ON Dno = Dnumber)","WHERE Dname = 'Research';"],["SUM(Salary)","MAX(Salary)","MIN(Salary)","AVG(Salary)"],[[133000,40000,25000,33250]]],
    q5: [["SELECT Lname, Fname","FROM EMPLOYEE","WHERE (SELECT COUNT(*)","       FROM DEPENDENT","       WHERE Ssn = Essn) >= 2;"],["Lname","Fname"],[["Smith","John"],["Wong","Franklin"]]],
    q24: [["SELECT Dno, COUNT(*), AVG(Salary)","FROM EMPLOYEE","GROUP BY Dno;"],["Dno","COUNT(*)","AVG(Salary)"],[[5,4,33250],[4,3,31000],[1,1,55000]]],
    q25: [["SELECT Pnumber, Pname, COUNT(*)","FROM PROJECT, WORKS_ON","WHERE Pnumber = Pno","GROUP BY Pnumber, Pname;"],["Pnumber","Pname","COUNT(*)"],[[1,"ProductX",2],[2,"ProductY",3],[3,"ProductZ",2],[10,"Computerization",3],[20,"Reorganization",3],[30,"Newbenefits",3]]],
    q26: [["SELECT Pnumber, Pname, COUNT(*)","FROM PROJECT, WORKS_ON","WHERE Pnumber = Pno","GROUP BY Pnumber, Pname","HAVING COUNT(*) > 2;"],["Pnumber","Pname","COUNT(*)"],[[2,"ProductY",3],[10,"Computerization",3],[20,"Reorganization",3],[30,"Newbenefits",3]]],
    q27: [["SELECT Pnumber, Pname, COUNT(*)","FROM PROJECT, WORKS_ON, EMPLOYEE","WHERE Pnumber = Pno","  AND Ssn = Essn AND Dno = 5","GROUP BY Pnumber, Pname;"],["Pnumber","Pname","COUNT(*)"],[[1,"ProductX",2],[2,"ProductY",3],[3,"ProductZ",2],[10,"Computerization",1],[20,"Reorganization",1]]],
    six: [["SELECT Dno, COUNT(*)","FROM EMPLOYEE","WHERE Salary > 25000","GROUP BY Dno","HAVING COUNT(*) > 1","ORDER BY Dno;"],["Dno","COUNT(*)"],[[5,3]]],
    v2: [["SELECT Dname AS Dept_name, COUNT(*) AS No_of_emps, SUM(Salary) AS Total_sal FROM DEPARTMENT, EMPLOYEE WHERE Dnumber = Dno GROUP BY Dname ORDER BY Dname"],["Dept_name","No_of_emps","Total_sal"],[["Administration",3,93000],["Headquarters",1,55000],["Research",4,133000]]],
    qv1: [["SELECT Fname, Lname FROM EMPLOYEE, PROJECT, WORKS_ON WHERE Ssn = Essn AND Pno = Pnumber AND Pname = 'ProductX'"],["Fname","Lname"],[["John","Smith"],["Joyce","English"]]]
  };

  const Code = ({ lines }) => html`<div className="hf-db7-c"><${H.K.Code} lines=${lines} /></div>`;
  // a result table; hot(r, c) marks cells
  const Res = ({ id, cols, rows, cap, hot }) => { const c = cols || Q[id][1], r = rows || Q[id][2]; return html`<div className="hf-in">${cap && html`<p className="hf-db7-cap">${cap}</p>`}<div className="hf-db7-rs" style=${{ gridTemplateColumns: `repeat(${c.length - 1}, auto) 1fr` }}>${c.map((x, j) => html`<span key=${'h' + j} className="h">${x}</span>`)}${r.flatMap((w, i) => w.map((v, j) => html`<span key=${i + '-' + j} className=${(v == null ? 'n' : '') + (hot && hot(i, j) ? ' hot' : '')}>${v == null ? 'NULL' : String(v)}</span>`))}</div></div>`; };
  const Run = ({ id, cap, hot }) => { const ar = useAr(); return html`<${Code} lines=${Q[id][0]} /><${Res} id=${id} hot=${hot} cap=${cap || (ar ? 'النتيجة' : 'Result')} />`; };

  // fill the numbered blanks of a statement: one row of choices for each blank
  function Blanks({ id, lines, opts, ans }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), n = Object.keys(p).length, all = n === ans.length, good = ans.filter((a, i) => p[i] === a).length;
    let k = -1; const text = lines.map(l => l.replace(/_\d_/g, () => { k++; return p[k] === ans[k] ? opts[k][ans[k]] : '__' + (k + 1) + '__'; }));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}><${Code} lines=${text} />
      <div className="hf-db7-bl">${opts.map((o, i) => html`<div key=${i}><i>${i + 1}</i>${o.map((x, j) => html`<button key=${j} aria-pressed=${String(p[i] === j)} className=${p[i] === j ? (j === ans[i] ? 'ok' : 'no') : ''} onClick=${() => setP(Object.assign({}, p, { [i]: j }))}>${x}</button>`)}</div>`)}</div>
      ${all && html`<p className=${'hf-hand' + (good === ans.length ? '' : ' red')}>${good === ans.length ? (ar ? 'كده الجملة كاملة وصح' : 'complete, and correct') : (ar ? 'الأحمر لسه غلط، جرب تاني' : 'red is still wrong, try again')}</p>`}</div>`;
  }

  H.chapters.db[7] = {
    title: 'More SQL: questions inside questions', kicker: 'Chapter 7', run: 'NULL, nested queries, groups, views',
    ar: { title: 'باقي الـ SQL: سؤال جوه سؤال', kicker: 'الفصل 7', run: 'الـ NULL والـ nested queries والتجميع والـ views' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arQ = ((window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[7]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // part menu: names of the notes sections
      const SEC = A ? ["المحاضرة دي منين","الـ NULL والمنطق بتلات قيم","الـ nested queries مع IN و ANY و ALL","الـ correlated nested queries","الـ EXISTS و NOT EXISTS و UNIQUE","الـ JOIN بأنواعه","دوال التجميع","التجميع: GROUP BY و HAVING","إمتى WHERE وإمتى HAVING","الـ assertions والـ triggers","الـ views: الفكرة والإنشاء","تنفيذ الـ views وتعديلها"] : ["Where this lecture comes from","NULL and three-valued logic","Nested queries: IN, ANY, ALL","Correlated nested queries","EXISTS, NOT EXISTS, UNIQUE","Joined tables and outer joins","Aggregate functions","GROUP BY and HAVING","WHERE or HAVING, order of clauses","Assertions and triggers","Views: concept and creation","How views are implemented and updated"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const W = (en, ar, ten, tar) => html`<${Box} kind="watch" title=${ten && t(ten, tar)}>${S(en, ar)}</${Box}>`;
      const Qn = s => html`<p className="hf-db7-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-db7-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-db7-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-db7-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      // a written exam question: its paper, its English text, and the answer on demand
      const Ex = ({ id, from, q, lines, en, ar }) => html`<${Box} kind="exam" title=${from}>${Qn(q)}<${Gap} /><${Reveal} id=${id}><${Code} lines=${lines} />${en && html`<${Gap} />${S(en, ar)}`}</${Reveal}></${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Somebody asks you: "Who earns more than <b>everybody</b> in department 5?" You have only the list of employees. How many questions do you really answer?', 'حد سألك: "مين مرتبه أعلى من <b>كل</b> الناس اللي في قسم 5؟" ومعاك قايمة الموظفين بس. إنت فعلًا بتجاوب كام سؤال؟')}
            <${Reveal} id="r-warm">${S('<b>Two.</b> First: what are the salaries of department 5? Then: who is above all of them? A question inside a question. SQL writes it exactly like that.', '<b>سؤالين.</b> الأول: مرتبات قسم 5 كام؟ وبعده: مين فوقهم كلهم؟ سؤال جوه سؤال، والـ SQL بتكتبه بالظبط كده.')}</${Reveal}></${Box}>
          ${S('The sign ‡ marks a remark that is not in the book, or a place where the book has a mistake.', 'علامة ‡ معناها ملحوظة مش في الكتاب، أو مكان الكتاب فيه غلطة.')}
          <${Hand}>${t('paper and pencil: write each query before you open it', 'ورقة وقلم: اكتب كل query قبل ما تفتحها')}</${Hand}>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">7</span><span className="t">${t('Nested queries, groups, views', 'الـ nested queries والتجميع والـ views')}</span></div></div>
          <${H1}>${t('A question inside a question', 'سؤال جوه سؤال')}</${H1}>
          <${Talk} who="dev">${t('I can already SELECT, join and sort. What is left?', 'أنا بعرف أعمل SELECT و join وترتيب. فاضل إيه؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('How many, for each, all of them, nobody, and "I do not know".', 'فاضل: كام واحد، ولكل قسم، وكلهم، ومفيش حد، و"مش عارف".')}</${Talk}>
          <${Box} kind="exam" title=${t('How much time to give it', 'تديله وقت قد إيه')}>${S('This chapter comes from <b>the course book</b> (Chapter 5), not the slides, and no past paper we have asks it. Study Lectures <b>5 and 6</b> first.', 'الفصل ده من <b>كتاب المادة</b> (شابتر 5) ومش في السلايدز، ومفيش امتحان معانا سأل فيه. ذاكر محاضرة <b>5 و 6</b> الأول.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('One more table: DEPENDENT', 'جدول كمان: DEPENDENT')}</${H2}>
          ${S('We keep the COMPANY state of Lecture 6 and add the family members (Bdate is not shown here):', 'هنكمل على بيانات COMPANY بتاعة محاضرة 6، ونزود المعالين (عمود Bdate مش معروض هنا):')}
          <${Res} id="dpt" />
          ${S('<b>Essn</b> is the Ssn of the employee: 333445555 is Wong, 987654321 is Wallace, 123456789 is Smith.', 'الـ <b>Essn</b> هو رقم الموظف. مين هما:<span class="ltr">333445555 Wong</span><span class="ltr">987654321 Wallace</span><span class="ltr">123456789 Smith</span>')}
          <${Hand}>${t('3 for Wong, 3 for Smith, 1 for Wallace, 0 for the rest', 'مع Wong تلاتة، ومع Smith تلاتة، ومع Wallace واحد')}</${Hand}>
          ${S('Not every DBMS has every form below. DROP and ALTER are in Lecture 5.', 'مش كل DBMS بيدعم كل الأشكال اللي جاية. والـ DROP والـ ALTER في محاضرة 5.')}`, 0),

        page(html`
          <${H2}>${t('NULL: the value is missing', 'الـ NULL: القيمة ناقصة')}</${H2}>
          <${Def}>${X('<b>NULL represents a missing value.</b> It has three interpretations, and SQL does not distinguish between them.', 'الـ <b>NULL معناه قيمة ناقصة</b>. وليه 3 معاني، والـ SQL مش بيفرق بينهم.')}</${Def}>
          <${OL} items=${A ? ['قيمة <b>unknown</b>: مش معروفة، زي تاريخ ميلاد محدش عارفه.', 'قيمة <b>unavailable</b> أو <b>withheld</b>: موجودة بس صاحبها مش عايز يقولها، زي تليفون البيت.', 'الـ <b>not applicable</b>: مش منطبقة عليه، زي LastCollegeDegree لواحد مدخلش كلية.'] : ['<b>Unknown value</b>: the date of birth of a person is not known.', '<b>Unavailable or withheld value</b>: a person has a home phone but does not want it listed.', '<b>Not applicable attribute</b>: LastCollegeDegree for a person with no college degree.']} />
          <${Box} kind="brain">${S("Borg's Super_ssn is NULL. Which of the three is it?", 'الـ Super_ssn بتاع Borg قيمته NULL. أنهي معنى من التلاتة؟')}<${Reveal} id="r-null3">${S('<b>Not applicable</b>: he is at the top, he has no supervisor. But the table alone cannot tell you that.', 'المعنى <b>التالت</b>: هو على القمة وملوش مشرف. بس الجدول لوحده مش هيقولك كده.')}</${Reveal}></${Box}>`, 1),

        page(html`
          <${H2}>${t('A third answer: UNKNOWN', 'إجابة تالتة: UNKNOWN')}</${H2}>
          ${S('Each NULL is considered different from every other NULL. So a comparison with NULL is not TRUE and not FALSE: it is <b>UNKNOWN</b>. SQL uses <b>three-valued logic</b>.', 'كل NULL بيتعامل على إنه مختلف عن أي NULL تاني. فالمقارنة معاه لا TRUE ولا FALSE، نتيجتها <b>UNKNOWN</b>. ده اسمه <b>three-valued logic</b>.')}
          <${Res} cols=${['A', 'B', 'A AND B', 'A OR B']} rows=${[['TRUE', 'TRUE', 'TRUE', 'TRUE'], ['TRUE', 'FALSE', 'FALSE', 'TRUE'], ['TRUE', 'UNKNOWN', 'UNKNOWN', 'TRUE'], ['FALSE', 'FALSE', 'FALSE', 'FALSE'], ['FALSE', 'UNKNOWN', 'FALSE', 'UNKNOWN'], ['UNKNOWN', 'UNKNOWN', 'UNKNOWN', 'UNKNOWN']]} hot=${(r, c) => c > 1 && (r === 2 || r > 3)} />
          <${UL} items=${A ? ['في AND: طرف <b>FALSE</b> واحد يخلي الناتج FALSE.', 'في OR: طرف <b>TRUE</b> واحد يخلي الناتج TRUE.', 'غير كده، وجود UNKNOWN يخلي الناتج UNKNOWN.', 'النفي: <b>NOT UNKNOWN</b> بيفضل UNKNOWN.'] : ['AND is FALSE as soon as one side is <b>FALSE</b>.', 'OR is TRUE as soon as one side is <b>TRUE</b>.', 'Otherwise an UNKNOWN side makes it UNKNOWN.', '<b>NOT UNKNOWN = UNKNOWN</b>. (NOT TRUE = FALSE, NOT FALSE = TRUE.)']} />`, 1),

        page(html`<${Fig} name="db-null-logic" head=${t('Try every pair', 'جرّب كل الاحتمالات')} />`, 1),

        page(html`
          <${H2}>${t('Only TRUE gets in', 'اللي بيدخل TRUE بس')}</${H2}>
          ${S('<b>Only tuples for which the WHERE condition is TRUE are selected.</b> FALSE and UNKNOWN stay out (outer joins are an exception).', 'الصف بيطلع <b>لو الشرط TRUE بس</b>. والـ FALSE والـ UNKNOWN بره (الـ outer joins استثناء).')}
          <${Box} kind="exam">${mq('x-and', /value of \(FALSE AND UNKNOWN\)/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Ask with IS, not with =', 'اسأل بـ IS مش بعلامة يساوي')}</${H2}>
          ${Qn('Query 18. Retrieve the names of all employees who do not have supervisors.')}
          <${Run} id="q18" />
          ${W('<code>Super_ssn = NULL</code> returns <b>no rows</b>: the comparison is UNKNOWN for every tuple. Use <b>IS NULL</b> or <b>IS NOT NULL</b>.', 'لو كتبت <code>Super_ssn = NULL</code> مش هيرجع <b>ولا صف</b>، لأن المقارنة UNKNOWN مع كل الصفوف. استخدم <b>IS NULL</b> أو <b>IS NOT NULL</b>.')}`, 1),

        page(html`<${Box} kind="exam">${mq('x-sup', /employees who do not have supervisors/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Nested queries', 'الـ nested queries')}</${H2}>
          <${Def}>${X('A <b>nested query</b> is a complete select-from-where block <b>within the WHERE clause</b> of another query, the <b>outer query</b>.', 'الـ <b>nested query</b> هي SELECT كاملة <b>جوه WHERE</b> بتاعة query تانية اسمها <b>outer query</b>.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>IN</b> بتقارن قيمة v بمجموعة V، وناتجها TRUE لو v واحد من العناصر.', 'لو اللي جوه بيرجع <b>عمود واحد وصف واحد</b>، تبقى قيمة واحدة (scalar) وينفع معاها يساوي. في العادي بيرجع جدول، فاستخدم IN.'] : ['<b>IN</b> compares a value v with a set (or multiset) V: TRUE if v is one of the elements in V.', 'If it returns <b>one attribute and one tuple</b>, it is one (scalar) value and <code>=</code> may be used. In general it returns a table: use IN.']} />
          <${Hand}>${t('the inside answers first, the outside uses the answer', 'اللي جوه بيجاوب الأول، واللي بره بيستخدم الإجابة')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('A list written by hand', 'قايمة مكتوبة بإيدك')}</${H2}>
          ${S('An <b>explicit set</b> may replace the nested query.', 'ممكن تكتب <b>القيم بإيدك</b> بين قوسين بدل الـ nested query.')}
          ${Qn('Query 17. Retrieve the Ssn of all employees who work on project numbers 1, 2, or 3.')}
          <${Run} id="q17" />`, 2),

        page(html`
          <${H2}>${t('UNION, without UNION', 'الـ UNION من غير UNION')}</${H2}>
          ${S('<b>Q4A</b> is Query 4 of Lecture 6: the projects that involve Smith.', 'الـ <b>Q4A</b> هي Query 4 بتاعة محاضرة 6: المشاريع اللي ليها علاقة بـ Smith.')}
          <${Code} lines=${Q.q4a[0]} />
          <${OL} items=${A ? ['اللي فوق: المشاريع اللي Smith <b>مدير</b> قسمها. مفيش.', 'اللي تحت: المشاريع اللي <b>شغال</b> فيها: 1 و 2.'] : ['The first finds projects where Smith is the <b>manager</b>: none.', 'The second finds those where he is a <b>worker</b>: 1 and 2.']} />
          <${Hand}>${t('result: Pnumber 1 and 2', 'النتيجة: 1 و 2')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('Compare two columns together', 'قارن عمودين مع بعض')}</${H2}>
          ${Qn('All employees who work the same (project, hours) combination on some project that John Smith works on.')}
          <${Run} id="tup" />
          ${S('Values in parentheses make a <b>tuple</b>. Only Smith himself: nobody else has the same project <b>and</b> the same hours. (Not in SQL Server. ‡)', 'القيم بين قوسين <b>tuple</b>. والنتيجة Smith بس، مفيش حد غيره عنده نفس المشروع <b>ونفس</b> الساعات. (مش في SQL Server. ‡)')}
          <${Box} kind="brain">${S('Smith has (1, 32.5) and (2, 7.5). English has (1, 20) and (2, 20). Why is she out?', 'عند Smith الصفين <bdi dir="ltr">(1, 32.5)</bdi> و <bdi dir="ltr">(2, 7.5)</bdi>، وعند English <bdi dir="ltr">(1, 20)</bdi> و <bdi dir="ltr">(2, 20)</bdi>. ليه مش في النتيجة؟')}<${Reveal} id="r-tup">${S('The same projects, but <b>different hours</b>. Both parts must match.', 'نفس المشاريع بس <b>ساعات مختلفة</b>.')}</${Reveal}></${Box}>`, 2),

        page(html`
          <${H2}>${t('ANY, SOME, ALL', 'الـ ANY والـ SOME والـ ALL')}</${H2}>
          <${TB} cols="92px 1fr" rows=${[[t('Form', 'الشكل'), t('TRUE when', 'ناتجها TRUE لما')], ['<code>= ANY</code>', t('v equals <b>some</b> value in V. The same as <b>IN</b>, and as <code>= SOME</code>.', 'القيمة بتساوي <b>واحدة</b> من V. زي <b>IN</b> وزي <code>= SOME</code>.')], ['<code>&gt; ANY</code>', t('v is greater than some value in V. Also with &gt;=, &lt;, &lt;=, &lt;&gt;.', 'القيمة أكبر من واحدة على الأقل. وينفع مع باقي علامات المقارنة.')], ['<code>&gt; ALL</code>', t('v is greater than <b>all</b> the values in V.', 'القيمة أكبر من <b>كل</b> اللي في V.')]]} />
          ${Qn('Names of employees whose salary is greater than the salary of all the employees in department 5.')}
          <${Run} id="all" />
          <${Hand}>${t('same as: Salary > (SELECT MAX(Salary) ...)', 'زي ما تقارن بـ MAX، وهو هنا 40000')}</${Hand}>`, 2),

        page(html`<${Fig} name="db-any-all" head=${t('One value against a set', 'قيمة قدام مجموعة')} />`, 2),

        page(html`<${Box} kind="exam">${mq('x-all', /salary greater than the salary of all the employees in department 5/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Whose column is it?', 'العمود ده بتاع مين؟')}</${H2}>
          <${Def}>${X('<b>Scope rule:</b> an unqualified attribute refers to the relation declared in the <b>innermost</b> nested query.', 'الـ <b>scope rule</b>: العمود المكتوب من غير جدول بيتبع <b>أقرب</b> nested query جوه.')}</${Def}>
          ${S('It is like the scope of variables in nested functions. To mean the outer relation, use its <b>alias</b>. Aliases for all tables avoid errors.', 'زي الـ scope بتاع المتغيرات في functions جوه بعض. عايز اللي بره؟ اكتب الـ <b>alias</b> بتاعه. والأحسن تعمل alias لكل الجداول.')}
          <${Def}>${X('<b>Correlated:</b> a condition in the WHERE of the nested query references an attribute of a relation declared in the <b>outer</b> query.', 'الـ <b>correlated</b>: شرط جوه الـ nested query بيستخدم عمود من جدول معرّف في الـ query <b>اللي بره</b>.')}</${Def}>
          <${Hand}>${t('then it is evaluated once for each outer tuple', 'فبتتنفذ مرة لكل صف من بره')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('Query 16: correlated', 'سؤال Query 16: correlated')}</${H2}>
          ${Qn('Retrieve the name of each employee who has a dependent with the same first name and the same sex as the employee.')}
          <${Code} lines=${['SELECT E.Fname, E.Lname', 'FROM EMPLOYEE AS E', 'WHERE E.Ssn IN', '  (SELECT Essn', '   FROM DEPENDENT AS D', '   WHERE E.Fname = D.Dependent_name', '     AND E.Sex = D.Sex);']} />
          ${S('<b>E.Sex must be qualified</b>: DEPENDENT also has Sex, and the innermost one wins. In our state the result is <b>empty</b>: no dependent has the first name of his or her employee.', 'لازم تكتب <b>E.Sex</b>، لأن DEPENDENT كمان فيه Sex والأقرب بيكسب. والنتيجة في بياناتنا <b>فاضية</b>: مفيش معال على اسم الموظف بتاعه.')}
          <${Box} kind="brain">${S('What would plain <code>Sex = Sex</code> test?', 'لو كتبت <code>Sex = Sex</code> بس، هتقارن إيه بإيه؟')}<${Reveal} id="r-sex">${S("D.Sex with <b>itself</b>. The employee's sex would never be checked.", 'هتقارن D.Sex <b>بنفسه</b>، ونوع الموظف مش هيتشاف خالص.')}</${Reveal}></${Box}>`, 3),

        page(html`
          <${H2}>${t('The same, in a single block', 'نفس السؤال في query واحدة')}</${H2}>
          ${S('A query with nested blocks and = or IN can <b>always be written as a single block</b>. Q16A:', 'أي query فيها nested مع يساوي أو IN <b>ممكن دايمًا تتكتب query واحدة</b>. دي Q16A:')}
          <${Code} lines=${['SELECT E.Fname, E.Lname', 'FROM EMPLOYEE AS E, DEPENDENT AS D', 'WHERE E.Ssn = D.Essn', '  AND E.Sex = D.Sex', '  AND E.Fname = D.Dependent_name;']} />
          <${Box} kind="exam" title=${PQ}>${pq('p-cor', /^A nested query is called correlated when/)}</${Box}>`, 3),

        page(html`
          <${H2}>${t('EXISTS: is there anything?', 'الـ EXISTS: فيه أي حاجة؟')}</${H2}>
          <${Two} a=${['EXISTS(Q)', t('TRUE if there is <b>at least one tuple</b> in the result of Q.', 'ناتجها TRUE لو Q رجّعت <b>صف واحد على الأقل</b>.')]} b=${['NOT EXISTS(Q)', t('TRUE if there are <b>no tuples</b> in the result of Q.', 'ناتجها TRUE لو Q <b>مرجّعتش ولا صف</b>.')]} />
          ${S('Usually with a correlated nested query. <b>Q16B</b> is Query 16 again:', 'غالبًا مع correlated nested query. دي <b>Q16B</b>، نفس Query 16:')}
          <${Code} lines=${['SELECT E.Fname, E.Lname', 'FROM EMPLOYEE AS E', 'WHERE EXISTS', '  (SELECT *', '   FROM DEPENDENT AS D', '   WHERE E.Ssn = D.Essn', '     AND E.Sex = D.Sex', '     AND E.Fname = D.Dependent_name);']} />
          <${Hand}>${t('it does not care what is inside, only if it is empty', 'مش مهم رجّعت إيه، المهم فاضية ولا لأ')}</${Hand}>`, 4),

        page(html`
          <${H2}>${t('Who has no dependents?', 'مين ملوش معالين؟')}</${H2}>
          ${Qn('Query 6. Retrieve the names of employees who have no dependents.')}
          <${Run} id="q6" />
          <${Hand}>${t('"no", "never", "without" point to NOT EXISTS', 'كلمة no أو without بتشاور على NOT EXISTS')}</${Hand}>`, 4),

        page(html`<${Fig} name="db-correlated" head=${t('Walk through Query 6', 'امشي مع Query 6')} />`, 4),

        page(html`
          <${H2}>${t('Two tests at once', 'شرطين مع بعض')}</${H2}>
          ${Qn('Query 7. List the names of managers who have at least one dependent.')}
          <${Run} id="q7" />
          <${Box} kind="brain">${S('The company has three managers. Who is missing, and which test failed?', 'الشركة فيها 3 مديرين. مين ناقص؟ وأنهي شرط وقع؟')}<${Reveal} id="r-q7">${S('<b>Borg.</b> He manages department 1 but has no dependents: the first EXISTS is FALSE.', 'الناقص <b>Borg</b>. مدير قسم 1 بس ملوش معالين: الـ EXISTS الأولى FALSE.')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${H2}>${t('The hard word: ALL the projects', 'الكلمة الصعبة: كل المشاريع')}</${H2}>
          ${Qn('Query 3. Retrieve the name of each employee who works on all the projects controlled by department number 5.')}
          <${Code} lines=${['SELECT Fname, Lname', 'FROM EMPLOYEE', 'WHERE NOT EXISTS', '  ( (SELECT Pnumber', '     FROM PROJECT', '     WHERE Dnum = 5)', '    EXCEPT', '    (SELECT Pno', '     FROM WORKS_ON', '     WHERE Ssn = Essn) );']} />
          ${S('<b>Q3A:</b> all projects of the department <b>EXCEPT</b> the projects of this employee. If <b>nothing remains</b>, the employee works on all of them.', 'الـ <b>Q3A</b>: كل مشاريع القسم <b>EXCEPT</b> مشاريع الموظف. لو <b>مفضلش حاجة</b> يبقى شغال فيهم كلهم.')}
          <${Hand}>${t('all = nothing is left over', 'كلهم يعني مفيش حاجة فاضلة')}</${Hand}>`, 4),

        page(html`
          <${H3}>${t('Do the subtraction by hand', 'اعمل الطرح بإيدك')}</${H3}>
          <${TB} cols="74px 1fr 1fr" rows=${[[t('Employee', 'الموظف'), t('Department 5: {1, 2, 3} minus his', 'قسم 5: المجموعة <bdi dir="ltr">{1, 2, 3}</bdi> ناقص بتوعه'), t('Department 4: {10, 30} minus his', 'قسم 4: المجموعة <bdi dir="ltr">{10, 30}</bdi> ناقص بتوعه')], ['Smith', '{3}', '{10, 30}'], ['Wong', '{1}', '{30}'], ['Zelaya', '{1, 2, 3}', t('empty: selected', 'فاضية: يطلع')], ['Jabbar', '{1, 2, 3}', t('empty: selected', 'فاضية: يطلع')]]} />
          ${S('Department 5: <b>no rows</b>, nobody works on 1, 2 and 3 together. With <code>Dnum = 4</code> the result is <b>Zelaya and Jabbar</b>.', 'مع قسم 5: <b>ولا صف</b>، مفيش حد شغال في 1 و 2 و 3 مع بعض. ومع <code>Dnum = 4</code> النتيجة <b>Zelaya و Jabbar</b>.')}
          <${H3}>${t('UNIQUE: no twins', 'الـ UNIQUE: مفيش توائم')}</${H3}>
          ${S('<b>UNIQUE(Q)</b> is TRUE if there are <b>no duplicate tuples</b> in the result of Q: a set, not a multiset. (Most systems do not implement it. ‡)', 'الـ <b>UNIQUE(Q)‎</b> ناتجها TRUE لو نتيجة Q <b>مفيهاش صفوف مكررة</b>: يعني set مش multiset. (أغلب الأنظمة مش عاملاها. ‡)')}`, 4),

        page(html`
          <${H2}>${t('The same with two negatives', 'نفس السؤال بنفيين')}</${H2}>
          ${S('<b>Q3B:</b> there does <b>not exist</b> a project of department 5 that the employee does <b>not</b> work on.', 'الـ <b>Q3B</b>: <b>مفيش</b> مشروع لقسم 5 الموظف <b>مش</b> شغال فيه.')}
          <${Code} lines=${['SELECT Lname, Fname', 'FROM EMPLOYEE', 'WHERE NOT EXISTS', ' (SELECT *', '  FROM WORKS_ON B', '  WHERE B.Pno IN', '     (SELECT Pnumber FROM PROJECT', '      WHERE Dnum = 5)', '   AND NOT EXISTS', '     (SELECT * FROM WORKS_ON C', '      WHERE C.Essn = Ssn', '        AND C.Pno = B.Pno) );']} />
          ${W('It looks for the projects in WORKS_ON, so a project on which <b>nobody works</b> is overlooked. Q3A does not have this problem. ‡', 'بتدور على المشاريع جوه WORKS_ON، فالمشروع اللي <b>محدش شغال فيه</b> بيفوتها. والـ Q3A مفيهاش المشكلة دي. ‡')}`, 4),

        page(html`<${Box} kind="exam" title=${PQ}>${pq('p-nex', /^NOT EXISTS\(Q\) returns TRUE/)}</${Box}>
          <${Box} kind="pencil">${Qn('Managers who have no dependents. Add one word to Query 7.')}<${Reveal} id="r-mnd"><${Code} lines=${['SELECT Fname, Lname', 'FROM EMPLOYEE', 'WHERE NOT EXISTS', '  (SELECT * FROM DEPENDENT', '   WHERE Ssn = Essn)', ' AND EXISTS', '  (SELECT * FROM DEPARTMENT', '   WHERE Ssn = Mgr_ssn);']} />${S('Result: James Borg.', 'النتيجة: James Borg.')}</${Reveal}></${Box}>`, 4),

        page(html`
          <${H2}>${t('Join in the FROM clause', 'الـ join جوه FROM')}</${H2}>
          <${Def}>${X('A <b>joined table</b> is a table resulting from a join operation, written in the <b>FROM</b> clause. The join condition goes after <b>ON</b>.', 'الـ <b>joined table</b> جدول ناتج من عملية join ومكتوب في <b>FROM</b>. وشرط الربط بييجي بعد <b>ON</b>.')}</${Def}>
          ${S('<b>Q1A</b> of Chapter 5, Query 1 again:', 'دي <b>Q1A</b> من شابتر 5، نفس Query 1:')}
          <${Run} id="q1a" />
          <${Hand}>${t('ON links the tables, WHERE filters the rows', 'الـ ON للربط، والـ WHERE للفلترة')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('INNER and NATURAL', 'الـ INNER والـ NATURAL')}</${H2}>
          <${UL} items=${A ? ['الـ <b>INNER JOIN</b> هو نفسه JOIN، وهو الأصلي: الصف بيطلع لو له مقابل في الجدول التاني بس.', 'الـ <b>NATURAL JOIN</b>: من غير شرط مكتوب. بيساوي لوحده بين كل عمودين <b>ليهم نفس الاسم</b>، والعمود بيظهر مرة واحدة.'] : ['<b>INNER JOIN</b> is the same as JOIN, the default: a tuple is included only if a matching tuple exists in the other relation.', '<b>NATURAL JOIN</b>: no condition is written. An implicit equality is created for each pair of attributes <b>with the same name</b>, and the pair appears only once.']} />
          ${S('Dno and Dnumber have different names, so <b>Q1B</b> renames first:', 'الـ Dno والـ Dnumber اسمين مختلفين، فـ <b>Q1B</b> بتغير الأسماء الأول:')}
          <${Code} lines=${['SELECT Fname, Lname, Address', 'FROM (EMPLOYEE NATURAL JOIN', '      (DEPARTMENT AS DEPT', '       (Dname, Dno, Mssn, Msdate)))', "WHERE Dname = 'Research';"]} />
          <${Box} kind="brain">${S('Why is Mgr_ssn renamed too?', 'ليه Mgr_ssn اسمه اتغير كمان؟')}<${Reveal} id="r-nat">${S('It does not have to be: no EMPLOYEE column is called Mgr_ssn. But the list must name <b>every</b> column.', 'مش ضروري يتغير: مفيش عمود في EMPLOYEE اسمه Mgr_ssn. بس القايمة لازم تسمي <b>كل</b> الأعمدة.')}</${Reveal}></${Box}>`, 5),

        page(html`
          <${H2}>${t('Keep the lonely rows', 'خلي الصفوف الوحيدة')}</${H2}>
          <${Def}>${X('<b>LEFT OUTER JOIN:</b> every tuple in the <b>left</b> table must appear. With no match it is <b>padded with NULL</b> for the attributes of the right table.', 'الـ <b>LEFT OUTER JOIN</b>: كل صف في الجدول <b>الشمال</b> لازم يظهر. ولو ملوش مقابل بيتكمل <b>بـ NULL</b>.')}</${Def}>
          <${Code} lines=${Q.q8b[0]} />
          <${Res} id="q8b" hot=${(r, c) => r === 7} cap=${t('Q8B: 8 rows. Query 8 of Lecture 6 had 7.', 'النتيجة 8 صفوف، و Query 8 في محاضرة 6 كانت 7')} />`, 5),

        page(html`
          <${H2}>${t('The whole family of joins', 'عيلة الـ join كلها')}</${H2}>
          <${TB} cols="98px 1fr" rows=${[[t('Join', 'النوع'), t('What appears', 'إيه اللي بيظهر')], ['INNER', t('only matching pairs', 'المتطابقين بس')], ['LEFT OUTER', t('every tuple of the left table', 'كل صفوف الشمال')], ['RIGHT OUTER', t('every tuple of the right table, padded with NULL for the left', 'كل صفوف اليمين، والناقص من الشمال NULL')], ['FULL OUTER', t('every tuple of both tables', 'كل صفوف الاتنين')], ['CROSS', t('the Cartesian product: all combinations. Use it only with the utmost care.', 'كل صف مع كل صف. استخدمه بحذر شديد.')]]} />
          <${UL} items=${A ? ['كلمة OUTER ممكن ما تتكتبش.', 'ينفع NATURAL قبلهم: <code>NATURAL LEFT OUTER JOIN</code>.', 'زمان كان الـ outer join علامات في WHERE. الكتاب بيكتبها <code>+=</code> للشمال و <code>=+</code> لليمين و <code>+=+</code> للـ full، وبيقول إنها في Oracle. والعلامة القديمة بتاعة Oracle نفسها <code>(+)</code>. ‡'] : ['The word OUTER may be omitted.', 'NATURAL can come first: <code>NATURAL LEFT OUTER JOIN</code>.', 'Older systems wrote signs in WHERE: the book gives <code>+=</code> (left), <code>=+</code> (right), <code>+=+</code> (full), and says Oracle has them. Oracle\'s own old sign is <code>(+)</code>. ‡']} />`, 5),

        page(html`<${Fig} name="db-outer-join" head=${t('Same tables, four joins', 'نفس الجدولين، أربع أنواع')} />`, 5),

        page(html`
          <${Box} kind="exam">${mq('x-loj', /LEFT OUTER JOIN of employees with their supervisors/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('A join of a join', 'الـ join فوق join')}</${H2}>
          ${S('One of the tables in a join may itself be a joined table: a <b>multiway join</b>. <b>Q2A</b> is Query 2, the projects in Stafford:', 'واحد من الجدولين ممكن يبقى هو نفسه joined table، وده اسمه <b>multiway join</b>. دي <b>Q2A</b>، يعني Query 2 بتاعة مشاريع Stafford:')}
          <${Code} lines=${Q.q2a[0]} />
          <${Res} cols=${['Pnumber', 'Dnum', 'Lname', 'Bdate']} rows=${Q.q2a[2].map(r => [r[0], r[1], r[2], r[4]])} cap=${t('Result (Address is not shown)', 'النتيجة (من غير عمود Address)')} />
          <${Hand}>${t('read it from the inside out', 'اقراها من جوه لبره')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('Many rows, one number', 'صفوف كتير ورقم واحد')}</${H2}>
          <${Def}>${X('<b>Aggregate functions</b> summarize information from multiple tuples into a <b>single-tuple summary</b>.', 'الـ <b>aggregate functions</b> بتلخص بيانات صفوف كتير في <b>صف واحد</b>.')}</${Def}>
          <${TB} cols="72px 1fr" rows=${[[t('Function', 'الدالة'), t('Returns', 'بترجع')], ['COUNT', t('the number of tuples or values', 'عدد الصفوف أو القيم')], ['SUM', t('the sum of numeric values', 'مجموع أرقام')], ['MAX', t('the maximum value', 'أكبر قيمة')], ['MIN', t('the minimum value', 'أصغر قيمة')], ['AVG', t('the average (mean) of numeric values', 'المتوسط')]]} />
          ${S('MAX and MIN also work on non-numeric values that have an order. The place of all five: the <b>SELECT</b> clause or a <b>HAVING</b> clause.', 'الـ MAX والـ MIN بيشتغلوا كمان على قيم مش أرقام بس ليها ترتيب. ومكان الخمسة: <b>SELECT</b> أو <b>HAVING</b>.')}
          <${Box} kind="brain">${S('MAX(Lname) on our 8 employees?', 'الـ <code>MAX(Lname)</code> على الـ 8 موظفين بتطلع مين؟')}<${Reveal} id="r-max">${S('<b>Zelaya</b>: the last one in alphabetical order.', 'بتطلع <b>Zelaya</b>: آخر اسم في الترتيب الأبجدي.')}</${Reveal}></${Box}>`, 6),

        page(html`
          <${H2}>${t('Sum, max, min, average', 'مجموع وأكبر وأصغر ومتوسط')}</${H2}>
          ${Qn('Query 19. Find the sum of the salaries of all employees, the maximum salary, the minimum salary, and the average salary.')}
          <${Code} lines=${Q.q19[0]} />
          <${Res} cols=${['SUM', 'MAX', 'MIN', 'AVG']} rows=${Q.q19[2]} />
          ${Qn("Query 20. The same for the 'Research' department.")}
          <${Code} lines=${Q.q20[0]} />
          <${Res} cols=${['SUM', 'MAX', 'MIN', 'AVG']} rows=${Q.q20[2]} />
          <${Hand}>${t('WHERE cuts the rows first, then the functions work', 'الـ WHERE بتصفي الأول، وبعدها الدوال')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('Three ways to COUNT', 'تلات طرق للعد')}</${H2}>
          <${TB} cols="1.25fr 1fr" rows=${[[t('Function', 'الدالة'), t('Counts', 'بتعد إيه')], ['<code>COUNT(*)</code>', t('rows', 'الصفوف')], ['<code>COUNT(Salary)</code>', t('values that are not NULL, duplicates too', 'القيم اللي مش NULL حتى المكرر')], ['<code>COUNT(DISTINCT Salary)</code>', t('different values', 'القيم المختلفة')]]} />
          <${OL} from=${21} items=${A ? ['عدد الموظفين كلهم: <code>SELECT COUNT(*) FROM EMPLOYEE;</code> بيطلع <b>8</b>.', 'عدد موظفين Research: نفسها مع شرط الربط واسم القسم، بتطلع <b>4</b>.', 'عدد المرتبات المختلفة: <code>COUNT(DISTINCT Salary)</code> بتطلع <b>6</b>. ومن غير DISTINCT بتطلع 8.'] : ['All employees: <code>SELECT COUNT(*) FROM EMPLOYEE;</code> gives <b>8</b>.', "Employees in Research: <code>WHERE Dno = Dnumber AND Dname = 'Research'</code>, <b>4</b>.", 'Distinct salary values: <code>COUNT(DISTINCT Salary)</code> gives <b>6</b>. <code>COUNT(Salary)</code> gives 8.']} />
          <${Box} kind="brain">${S('Which salary makes 8 become 6?', 'أنهي مرتب خلّى الـ 8 تبقى 6؟')}<${Reveal} id="r-6">${S('<b>25000</b>: Zelaya, English and Jabbar. Three rows, one value.', 'مرتب <b>25000</b>: بتاع Zelaya و English و Jabbar. تلات صفوف بقيمة واحدة.')}</${Reveal}></${Box}>`, 6),

        page(html`
          <${H2}>${t('Functions throw NULL away', 'الدوال بترمي الـ NULL')}</${H2}>
          ${S("<b>NULL values are discarded</b> when a function is applied to a particular column. Remember: Borg's Hours is NULL.", 'أي دالة على عمود معين <b>بتتجاهل الـ NULL</b>. فاكر؟ ساعات Borg قيمتها NULL.')}
          <${Box} kind="exam" title=${PQ}>${pq('p-hrs', /one of them has Hours = NULL/)}</${Box}>`, 6),

        page(html`
          <${H2}>${t('A count inside a condition', 'عدّ جوه شرط')}</${H2}>
          ${Qn('Query 5. Retrieve the names of all employees who have two or more dependents.')}
          <${Run} id="q5" />
          ${S('The nested query is <b>correlated</b> and returns one number, so it can be compared with 2. Smith 3, Wong 3, Wallace 1, the others 0.', 'الـ query اللي جوه <b>correlated</b> وبترجع رقم واحد، فينفع نقارنه بـ 2. عند Smith تلاتة، و Wong تلاتة، و Wallace واحد، والباقي صفر.')}`, 6),

        page(html`
          <${H2}>${t('For each: GROUP BY', 'كلمة for each: GROUP BY')}</${H2}>
          <${Def}>${X('<b>GROUP BY</b> partitions the relation into nonoverlapping groups; each has the same value of the <b>grouping attribute(s)</b>. The function is applied to each group independently.', 'الـ <b>GROUP BY</b> بتقسم الصفوف مجموعات مش متداخلة، كل واحدة ليها نفس قيمة الـ <b>grouping attribute</b>. والدالة بتتحسب لكل مجموعة لوحدها.')}</${Def}>
          ${Qn('Query 24. For each department, retrieve the department number, the number of employees in the department, and their average salary.')}
          <${Run} id="q24" />
          <${Hand}>${t('"for each X" in the question = GROUP BY X', 'لو السؤال فيه for each يبقى GROUP BY')}</${Hand}>`, 7),

        page(html`<${Fig} name="db-group-piles" head=${t('Sort the rows into piles', 'وزّع الصفوف كومات')} />`, 7),

        page(html`
          <${H2}>${t('What may stand in SELECT?', 'إيه اللي ينفع في SELECT؟')}</${H2}>
          ${S('One row comes out of each group. So the SELECT clause includes <b>only grouping attributes and aggregate functions</b>. The grouping attributes should also appear in it.', 'كل مجموعة بيطلع منها صف واحد. فالـ SELECT فيها <b>أعمدة التجميع والدوال بس</b>. وأعمدة التجميع المفروض تتكتب فيها.')}
          <${Box} kind="brain" title=${t('Find the mistake', 'طلّع الغلطة')}><${Code} lines=${['SELECT Dno, Lname, COUNT(*)', 'FROM EMPLOYEE', 'GROUP BY Dno;']} /><${Reveal} id="r-ln">${S('<b>Lname</b> has no single value for a group: department 5 has four names and one row.', 'الـ <b>Lname</b> مالوش قيمة واحدة للمجموعة: قسم 5 فيه 4 أسماء وصف واحد.')}</${Reveal}></${Box}>
          <${Dumb} qa=${A ? [['والصفوف اللي عمود التجميع بتاعها NULL؟', 'بيتعمل لها مجموعة لوحدها. لو جمّعت بـ Super_ssn هتلاقي Borg لوحده.']] : [['And rows whose grouping attribute is NULL?', 'A separate group is created for them. Group by Super_ssn and Borg is alone in it.']]} />`, 7),

        page(html`
          <${H2}>${t('First join, then group', 'اربط الأول وبعدها جمّع')}</${H2}>
          ${Qn('Query 25. For each project, retrieve the project number, the project name, and the number of employees who work on that project.')}
          <${Run} id="q25" />
          ${S('The grouping happens <b>after</b> joining. Pname is in GROUP BY because we want to print it.', 'التجميع بيحصل <b>بعد</b> الربط. والـ Pname في GROUP BY عشان عايزين نطبعه.')}`, 7),

        page(html`
          <${H2}>${t('HAVING: choose the groups', 'الـ HAVING: اختار المجموعات')}</${H2}>
          ${S('<b>HAVING</b> gives a condition on the groups: only the groups that satisfy it are retrieved.', 'الـ <b>HAVING</b> شرط على المجموعات: اللي بيحققه بس هو اللي بيطلع.')}
          ${Qn('Query 26. For each project on which more than two employees work, retrieve the project number, the project name, and the number of employees.')}
          <${Run} id="q26" />
          <${Hand}>${t('ProductX and ProductZ have 2: out', 'مشروع ProductX و ProductZ فيهم 2: بره')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('A condition on the person', 'شرط على الشخص نفسه')}</${H2}>
          ${Qn('Query 27. For each project, retrieve the project number, the project name, and the number of employees from department 5 who work on the project.')}
          <${Run} id="q27" />
          ${S('Newbenefits has no employee of department 5, so it has <b>no group</b>: it is not there with 0, it is not there at all.', 'مشروع Newbenefits مفيهوش حد من قسم 5، فـ <b>ملوش مجموعة</b>: مش بيظهر بصفر، مش بيظهر خالص.')}`, 7),

        page(html`
          <${Fireside} sub=${t('Tonight: WHERE and HAVING on who is the real filter', 'الليلة: WHERE و HAVING ومين الفلتر الحقيقي')} />
          <${Chat} names=${['WHERE', 'HAVING']} lines=${A ? [[0, 'أنا بشتغل الأول. بختار صفوف واحد واحد.'], [1, 'وأنا بعدك. بختار مجموعات كاملة بعد GROUP BY.'], [0, 'يعني لو شلت صف مش هتشوفه أصلًا.'], [1, 'بالظبط، وده بيبوظ العد بتاعي لو شلت زيادة.'], [0, 'طب قول "أكتر من 2 موظفين".'], [1, 'دي بتاعتي. إنت مبتشوفش مجموعات.'], [0, 'و"من قسم 5"؟ دي بتاعتي.']] : [[0, 'I am executed first. I select individual tuples.'], [1, 'I am applied later. I select whole groups, after GROUP BY.'], [0, 'So a row I remove, you never see.'], [1, 'Exactly. And that ruins my count when you remove too many.'], [0, 'Say "more than two employees".'], [1, 'Mine. You cannot see groups.'], [0, 'And "from department 5"? Mine.']]} />
          <${Hand}>${t('about one row: WHERE. About a pile: HAVING', 'شرط على صف: WHERE. وعلى كومة: HAVING')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('The classic mistake', 'الغلطة المشهورة')}</${H2}>
          ${Qn('Wanted: the number of employees who earn more than $40,000 in each department, but only for departments with more than five employees.')}
          <${Code} lines=${['SELECT Dname, COUNT(*)', 'FROM DEPARTMENT, EMPLOYEE', 'WHERE Dnumber = Dno', '  AND Salary > 40000', 'GROUP BY Dname', 'HAVING COUNT(*) > 5;']} />
          <${Hand} red=${true}>${t('incorrect!', 'غلط!')}</${Hand}>
          <${Box} kind="brain">${S('Which question does this query really answer?', 'الـ query دي فعلًا بتجاوب على أنهي سؤال؟')}<${Reveal} id="r-28">${S('WHERE has already removed everybody who earns 40000 or less. So HAVING finds departments with more than five employees <b>who each earn more than $40,000</b>.', 'الـ WHERE شالت كل اللي مرتبه 40000 أو أقل. فالـ HAVING بتدور على أقسام فيها أكتر من 5 موظفين <b>كل واحد فيهم فوق 40000</b>.')}</${Reveal}></${Box}>`, 8),

        page(html`
          <${H2}>${t('Query 28, correct', 'الحل الصح: Query 28')}</${H2}>
          ${S('Count the size of the department <b>in a nested query</b>, where the salary condition cannot touch it:', 'احسب حجم القسم <b>في nested query لوحدها</b>، بعيد عن شرط المرتب:')}
          <${Code} lines=${['SELECT Dnumber, COUNT(*)', 'FROM DEPARTMENT, EMPLOYEE', 'WHERE Dnumber = Dno', '  AND Salary > 40000', '  AND Dno IN', '    (SELECT Dno', '     FROM EMPLOYEE', '     GROUP BY Dno', '     HAVING COUNT(*) > 5)', 'GROUP BY Dnumber;']} />
          ${W('The book prints it without <code>Dno IN</code> and without the last <code>GROUP BY</code>. Both are needed. ‡', 'الكتاب كاتبها من غير <code>Dno IN</code> ومن غير آخر <code>GROUP BY</code>. والاتنين لازمين. ‡')}
          ${S('On our state with "more than <b>two</b>": the correct one gives department 4 with 1 employee (Wallace, 43000); the incorrect one gives no rows.', 'على بياناتنا مع "أكتر من <b>2</b>": الصح بيطلع قسم 4 وفيه واحدة (Wallace)، والغلط مش بيطلع حاجة.')}`, 8),

        page(html`<${Fig} name="db-clause-order" head=${t('Watch the rows disappear', 'شوف الصفوف وهي بتختفي')} />`, 8),

        page(html`
          <${H2}>${t('The order of writing', 'ترتيب الكتابة')}</${H2}>
          <${Code} lines=${['SELECT   <attribute, function list>', 'FROM     <table list>', 'WHERE    <condition>', 'GROUP BY <grouping attributes>', 'HAVING   <group condition>', 'ORDER BY <attribute list>;']} />
          ${S('SELECT and FROM are always there; the rest are optional. ‡ All six together:', 'الـ SELECT والـ FROM لازم، والباقي حسب السؤال. ‡ مثال فيه الستة:')}
          <${Run} id="six" />
          ${S('WHERE leaves 5 employees; the groups are 5 (3 rows), 4 (1) and 1 (1); HAVING keeps only the first.', 'الـ WHERE سابت 5 موظفين، واتقسموا: قسم 5 فيه 3، وقسم 4 فيه 1، وقسم 1 فيه 1. والـ HAVING سابت قسم 5 بس.')}`, 8),

        page(html`
          <${Box} kind="pencil" title=${t('Fill the blanks', 'كمّل الفراغات')}>${Qn('For each department whose average salary is above 32000, show the name and the number of employees, sorted by name.')}</${Box}>
          <${Blanks} id="b-grp" lines=${['SELECT Dname, _1_', 'FROM DEPARTMENT, EMPLOYEE', 'WHERE _2_', '_3_ Dname', '_4_ AVG(Salary) > 32000', 'ORDER BY Dname;']} opts=${[['SUM(Dno)', 'COUNT(*)', 'Lname'], ['Dnumber = Dno', 'AVG(Salary) > 0'], ['GROUP BY', 'ORDER BY'], ['WHERE', 'AND', 'HAVING']]} ans=${[1, 0, 0, 2]} />
          <${Reveal} id="r-grp">${S('Headquarters 1, Research 4. Administration is out: its average is 31000.', 'النتيجة: Headquarters 1 و Research 4. وخرج Administration لأن متوسطه 31000.')}</${Reveal}>`, 8),

        page(html`
          <${H2}>${t('A rule for the whole database', 'قاعدة على الـ database كلها')}</${H2}>
          <${Def}>${X('<b>CREATE ASSERTION</b> specifies a <b>general constraint</b> that does not fit the built-in ones: a name, the keyword CHECK, and a condition that must hold true on <b>every database state</b>.', 'الـ <b>CREATE ASSERTION</b> بتعمل <b>قيد عام</b> مش من القيود الجاهزة: اسم، وكلمة CHECK، وشرط لازم يفضل صح في <b>كل حالة للـ database</b>.')}</${Def}>
          ${Qn('The salary of an employee must not be greater than the salary of the manager of the department that the employee works for.')}
          <${Code} lines=${['CREATE ASSERTION SALARY_CONSTRAINT', 'CHECK ( NOT EXISTS', '  (SELECT *', '   FROM EMPLOYEE E, EMPLOYEE M,', '        DEPARTMENT D', '   WHERE E.Salary > M.Salary', '     AND E.Dno = D.Dnumber', '     AND D.Mgr_ssn = M.Ssn) );']} />
          ${S('Built in already: primary and unique keys, entity integrity, referential integrity.', 'القيود الجاهزة: <span class="ltr">primary and unique keys, entity integrity, referential integrity</span>')}`, 9),

        page(html`
          <${H2}>${t('Look for the guilty ones', 'دوّر على المخالفين')}</${H2}>
          <${OL} items=${A ? ['اكتب query بتجيب الصفوف اللي <b>بتخالف</b> الشرط.', 'حطها جوه <b>NOT EXISTS</b>.', 'لو نتيجتها مش فاضية، الـ assertion <b>اتكسرت</b>.'] : ['Write a query that selects the tuples that <b>violate</b> the condition.', 'Put it inside <b>NOT EXISTS</b>.', 'If its result is not empty, the assertion is <b>violated</b>.']} />
          ${S('In our state the inner query returns no rows: the constraint is satisfied.', 'في بياناتنا الـ query اللي جوه مش بترجع صفوف، يبقى القيد متحقق.')}
          <${Two} a=${['CHECK', t('Checked only when tuples are inserted or updated, so it is <b>more efficient</b>.', 'بيتراجع وقت الإضافة أو التعديل بس، فهو <b>أسرع</b>.')]} b=${['ASSERTION', t('Only where CHECK on attributes, domains and tuples is <b>not possible</b>.', 'لما الـ CHECK على الأعمدة والـ domains والصفوف <b>مش ينفع</b>.')]} />
          ${S('(SQL Server and MySQL do not support CREATE ASSERTION. ‡)', '(الـ SQL Server والـ MySQL مش بيدعموا CREATE ASSERTION. ‡)')}
          <${Box} kind="brain">${S('"Salary is greater than 0": CHECK or ASSERTION?', 'القاعدة "المرتب أكبر من صفر": CHECK ولا ASSERTION؟')}<${Reveal} id="r-chk">${S('<b>CHECK</b>: one attribute of one tuple is enough to decide.', 'الإجابة <b>CHECK</b>: عمود واحد في صف واحد يكفي للحكم.')}</${Reveal}></${Box}>`, 9),

        page(html`
          <${H2}>${t('When this happens, do that', 'لما ده يحصل، اعمل ده')}</${H2}>
          <${Def}>${X('<b>CREATE TRIGGER</b> specifies an <b>action the DBMS performs automatically</b> when certain events occur and certain conditions are satisfied.', 'الـ <b>CREATE TRIGGER</b> بتحدد <b>فعل الـ DBMS بيعمله لوحده</b> لما حدث معين يحصل وشرط معين يتحقق.')}</${Def}>
          <${Code} lines=${['CREATE TRIGGER SALARY_VIOLATION', 'BEFORE INSERT OR UPDATE OF', '  Salary, Supervisor_ssn', '  ON EMPLOYEE', 'FOR EACH ROW', 'WHEN ( NEW.Salary >', '  (SELECT Salary FROM EMPLOYEE', '   WHERE Ssn = NEW.Supervisor_ssn) )', '  INFORM_SUPERVISOR(', '    NEW.Supervisor_ssn, NEW.Ssn);']} />
          ${S("R5 (Oracle syntax): inform the supervisor when an employee's salary is greater than the supervisor's. Databases with such rules are <b>active databases</b>. (The column is Super_ssn in our tables; this example was not run. ‡)", 'المثال R5 بشكل Oracle: بلّغ المشرف لو مرتب الموظف بقى أعلى منه. والـ databases اللي فيها قواعد كده اسمها <b>active databases</b>. (العمود عندنا اسمه Super_ssn، والمثال ده متشغّلش. ‡)')}`, 9),

        page(html`
          <${H2}>${t('Event, condition, action', 'حدث وشرط وفعل')}</${H2}>
          <${TB} cols="84px 1fr" rows=${[[t('Part', 'الجزء'), t('What it is, and here', 'هو إيه، وهنا إيه')], [t('1 Event(s)', '1 الحدث'), t('Usually database updates: inserting an employee, changing a salary or a supervisor. <b>BEFORE</b> the operation or <b>AFTER</b> it.', 'غالبًا تعديل في الـ database: إضافة موظف، أو تغيير مرتب أو مشرف. <b>BEFORE</b> العملية أو <b>AFTER</b>.')], [t('2 Condition', '2 الشرط'), t('The <b>WHEN</b> clause, optional. With no condition the action is always executed.', 'جزء <b>WHEN</b> وهو اختياري. من غيره الفعل بيتنفذ دايمًا.')], [t('3 Action', '3 الفعل'), t('Usually SQL statements; also a transaction or an external program. Here the stored procedure INFORM_SUPERVISOR.', 'غالبًا جمل SQL، أو transaction، أو برنامج خارجي. وهنا الـ stored procedure اللي اسمها INFORM_SUPERVISOR.')]]} />
          <${Hand}>${t('event, condition, action', 'التلاتة بالترتيب: حدث، شرط، فعل')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('A table that is not there', 'جدول مش موجود')}</${H2}>
          <${Def}>${X('<b>A view is a single table that is derived from other tables</b>: base tables or previously defined views. It is a <b>virtual table</b>: it does not necessarily exist in physical form.', 'الـ <b>view جدول واحد طالع من جداول تانية</b>: base tables أو views قبله. وهو <b>virtual table</b>: مش لازم يبقى متخزن فعلًا.')}</${Def}>
          ${S('The tuples of <b>base tables</b> are always physically stored. <b>V1:</b>', 'صفوف الـ <b>base tables</b> دايمًا متخزنة. ودي <b>V1</b>:')}
          <${Code} lines=${['CREATE VIEW WORKS_ON1', 'AS SELECT Fname, Lname, Pname, Hours', '   FROM EMPLOYEE, PROJECT, WORKS_ON', '   WHERE Ssn = Essn', '     AND Pno = Pnumber;']} />
          <${UL} items=${A ? ['المطلوب: اسم الـ view، وأسماء أعمدة لو عايز، و query.', 'الجداول اللي في الـ query اسمها <b>defining tables</b>.', 'هنا مفيش أسماء مكتوبة، فالأعمدة بتاخد أسماءها من الجداول.'] : ['It needs a view name, an optional list of attribute names, and a query.', 'The tables in the query are the <b>defining tables</b>.', 'No names are given here, so the view takes them from the defining tables.']} />`, 10),

        page(html`
          <${H2}>${t('Give the columns names', 'سمّي الأعمدة')}</${H2}>
          <${Code} lines=${['CREATE VIEW DEPT_INFO', '  (Dept_name, No_of_emps, Total_sal)', 'AS SELECT Dname, COUNT(*),', '          SUM(Salary)', '   FROM DEPARTMENT, EMPLOYEE', '   WHERE Dnumber = Dno', '   GROUP BY Dname;']} />
          <${Res} id="v2" cap=${t('V2: DEPT_INFO now', 'محتوى DEPT_INFO دلوقتي')} />
          ${S('One name for each item of the SELECT clause. They are needed because COUNT and SUM are functions, not columns with names.', 'اسم لكل عنصر في SELECT. ومحتاجينهم لأن COUNT و SUM دوال، مش أعمدة ليها أسماء.')}`, 10),

        page(html`
          <${H2}>${t('Ask it like any table', 'اسأله زي أي جدول')}</${H2}>
          ${Qn('QV1. Retrieve the first and last names of all employees who work on ProductX.')}
          <${Code} lines=${['SELECT Fname, Lname', 'FROM WORKS_ON1', "WHERE Pname = 'ProductX';"]} />
          <${Res} id="qv1" />
          <${H3}>${t('Two advantages', 'فايدتين')}</${H3}>
          <${OL} items=${A ? ['<b>بيسهّل</b> كتابة queries معينة: هنا وفّر 2 join.', 'وسيلة <b>security and authorization</b>: المستخدم بيشوف الـ view بس (محاضرة 9).'] : ['It <b>simplifies</b> the specification of certain queries: here it saved two joins.', 'It is a <b>security and authorization mechanism</b>: a user sees only the view (Lecture 9).']} />
          <${Code} lines=${['DROP VIEW WORKS_ON1;']} />
          ${S('This removes the view. The base tables are not affected.', 'كده الـ view اتشال، والجداول الأصلية ما حصلهاش حاجة.')}`, 10),

        page(html`<${Fig} name="db-view-window" head=${t('A window or a photo?', 'شباك ولا صورة؟')} />`, 10),

        page(html`
          <${H3}>${t('Always up to date', 'محدّث دايمًا')}</${H3}>
          ${S('If the base tables change, the view must reflect it. That is the job of <b>the DBMS, not the user</b>. After a 10 percent raise in department 5, Research shows <b>146300</b> by itself.', 'لو الجداول اتغيرت الـ view لازم يبيّن ده، ودي مسؤولية <b>الـ DBMS مش المستخدم</b>. بعد زيادة 10% لقسم 5، مجموع Research بيبقى <b>146300</b> لوحده.')}
          <${Box} kind="exam" title=${PQ}>${pq('p-view', /^What is a view\?/)}</${Box}>`, 10),

        page(html`
          <${H2}>${t('Behind the window', 'ورا الشباك')}</${H2}>
          <${H3}>${t('1. Query modification', 'الطريقة الأولى: query modification')}</${H3}>
          ${S('The DBMS transforms the query on the view into a query on the base tables. QV1 becomes:', 'الـ DBMS بيحول السؤال على الـ view لسؤال على الجداول الأصلية. يعني QV1 بتبقى:')}
          <${Code} lines=${['SELECT Fname, Lname', 'FROM EMPLOYEE, PROJECT, WORKS_ON', 'WHERE Ssn = Essn AND Pno = Pnumber', "  AND Pname = 'ProductX';"]} />
          ${S('Disadvantage: <b>inefficient</b> for complex, time-consuming views, above all with several queries in a short time.', 'عيبها: <b>بطيئة</b> لو الـ view معقد، خصوصًا لو اتسأل كذا مرة في وقت قصير.')}
          <${H3}>${t('2. View materialization', 'الطريقة التانية: view materialization')}</${H3}>
          ${S('Physically create a temporary view table when the view is first queried, and keep it. <b>Incremental update</b> keeps it up to date. If nobody queries it for some time, it may be removed and recomputed later.', 'يعمل جدول مؤقت بنتيجة الـ view أول ما يتسأل ويحتفظ بيه. والـ <b>incremental update</b> بيحدّث المتغير بس. ولو محدش سأله فترة ممكن يتمسح ويتحسب تاني بعدين.')}`, 11),

        page(html`
          <${H2}>${t('Can I UPDATE a view?', 'ينفع أعمل UPDATE على view؟')}</${H2}>
          ${S('<b>Querying a view has no limitations; updating it does.</b> On a <b>single table without aggregate functions</b> it can be mapped to the base table, under certain conditions. With joins it can be ambiguous. <b>UV1:</b>', 'خد بالك: <b>السؤال على الـ view ملوش حدود، والتعديل ليه.</b> لو على <b>جدول واحد ومن غير دوال</b> ممكن يتحول للجدول الأصلي بشروط. ومع الـ joins ممكن يبقى محير. دي <b>UV1</b>:')}
          <${Code} lines=${['UPDATE WORKS_ON1', "SET Pname = 'ProductY'", "WHERE Lname = 'Smith'", "  AND Fname = 'John'", "  AND Pname = 'ProductX';"]} />
          <${Two} a=${[t('(a) Move Smith', 'الحل (a): انقل Smith'), t('Change his Pno in <b>WORKS_ON</b> to the number of ProductY. The most likely intention.', 'غيّر الـ Pno بتاعه في <b>WORKS_ON</b> لرقم ProductY. وده غالبًا المقصود.')]} b=${[t('(b) Rename', 'الحل (b): غيّر الاسم'), t('Change Pname in <b>PROJECT</b>. Side effect: English is affected too.', 'غيّر الـ Pname في <b>PROJECT</b>. وده side effect: حتى English اتأثرت.')]} />`, 11),

        page(html`
          <${H3}>${t('The two updates in SQL', 'الحلين بالـ SQL')}</${H3}>
          <${Code} lines=${['UPDATE WORKS_ON', 'SET Pno =', '      (SELECT Pnumber FROM PROJECT', "       WHERE Pname = 'ProductY')", 'WHERE Essn IN', '      (SELECT Ssn FROM EMPLOYEE', "       WHERE Lname = 'Smith'", "         AND Fname = 'John')", '  AND Pno =', '      (SELECT Pnumber FROM PROJECT', "       WHERE Pname = 'ProductX');"]} />
          <${Code} lines=${['UPDATE PROJECT', "SET Pname = 'ProductY'", "WHERE Pname = 'ProductX';"]} />
          ${W('On our state <b>both would be refused</b>: Smith already has a row for ProductY, and (Essn, Pno) is the key; and Pname is UNIQUE. The example only shows the idea. ‡', 'على بياناتنا <b>الاتنين هيترفضوا</b>: Smith عنده صف في ProductY أصلًا والـ key هو <bdi dir="ltr">(Essn, Pno)</bdi>، والـ Pname قيمته UNIQUE. المثال للفكرة بس. ‡')}`, 11),

        page(html`
          <${H2}>${t('An update with no meaning', 'تعديل مالوش معنى')}</${H2}>
          <${Code} lines=${['UPDATE DEPT_INFO', 'SET Total_sal = 100000', "WHERE Dept_name = 'Research';"]} />
          <${Box} kind="brain">${S('<b>UV2.</b> Research has four salaries with the sum 133000. Which ones should the DBMS change?', 'دي <b>UV2</b>. قسم Research فيه 4 مرتبات مجموعهم 133000. الـ DBMS يغير أنهي فيهم؟')}<${Reveal} id="r-uv2">${S('Nobody can say: <b>many different changes</b> of the salaries give 100000. Total_sal is a SUM, not a stored value.', 'محدش يعرف: فيه <b>طرق كتير</b> توصل لـ 100000. والـ Total_sal مجموع محسوب، مش قيمة متخزنة.')}</${Reveal}></${Box}>
          ${S('(The book writes <code>WHERE Dname</code>; the column of the view is Dept_name. ‡)', '(الكتاب كاتب <code>WHERE Dname</code>، بس العمود في الـ view اسمه Dept_name. ‡)')}
          <${Def}>${X('<b>Rule:</b> a view update is feasible when <b>only one possible update on the base relations</b> can accomplish the desired effect on the view.', 'الـ <b>قاعدة</b>: التعديل على view ينفع لما يكون فيه <b>طريقة واحدة ممكنة على الجداول الأصلية</b> توصل للنتيجة المطلوبة.')}</${Def}>`, 11),

        page(html`
          <${H2}>${t('Book exercise 5.6', 'تمرين الكتاب 5.6')}</${H2}>
          <${Code} lines=${['Student(snum, sname, major,', '        level, age)', 'Class(name, meets_at, room, fid)', 'Enrolled(snum, cname)', 'Faculty(fid, fname, deptid)']} />
          <${Box} kind="pencil">${Qn('(3) Names of all classes that either meet in room R128 or have five or more students enrolled.')}<${Reveal} id="r-563"><${Code} lines=${['SELECT C.name', 'FROM Class C', "WHERE C.room = 'R128'", '   OR C.name IN', '     (SELECT E.cname', '      FROM Enrolled E', '      GROUP BY E.cname', '      HAVING COUNT(*) >= 5);']} /></${Reveal}></${Box}>`, 11),

        page(html`
          <${Box} kind="pencil" title=${t('Book exercise 5.6', 'تمرين الكتاب 5.6')}>${Qn('(11) Names of students not enrolled in any class.')}<${Reveal} id="r-5611"><${Code} lines=${['SELECT DISTINCT S.sname', 'FROM Student S', 'WHERE S.snum NOT IN', '  (SELECT E.snum FROM Enrolled E);']} /></${Reveal}><${Gap} />${Qn('(6) Names of faculty members who teach in every room in which some class is taught.')}<${Reveal} id="r-566"><${Code} lines=${['SELECT DISTINCT F.fname', 'FROM Faculty F', 'WHERE NOT EXISTS', '  (SELECT C.room FROM Class C', '   EXCEPT', '   SELECT C1.room FROM Class C1', '   WHERE C1.fid = F.fid);']} /></${Reveal}></${Box}>
          ${S('The other parts of the exercise are solved in the Q&A of this lecture.', 'باقي أجزاء التمرين محلولة في أسئلة المحاضرة دي.')}`, 11),

        page(html`
          <${H2}>${t('Which word calls which tool?', 'أنهي كلمة بتنادي أنهي أداة؟')}</${H2}>
          <${Match} id="m-w" left=${['for each', 'no, without', 'all the projects', 'how many', 'even those with none', 'missing value']} right=${['LEFT OUTER JOIN', 'NOT EXISTS', 'GROUP BY', 'IS NULL', 'NOT EXISTS + EXCEPT', 'COUNT']} answer=${[2, 1, 4, 5, 0, 3]} />`, 11),

        page(html`
          <${Bullets} items=${A ? ['المقارنة مع NULL ناتجها UNKNOWN، فاستخدم IS NULL.', 'الـ IN موجود في النتيجة، والـ ALL مع الكل، والـ ANY مع واحد.', 'الـ correlated بتتنفذ مرة لكل صف من بره.', 'الـ EXISTS: فيه صف. والـ NOT EXISTS: مفيش.', 'الـ outer join بيسيب الصف الوحيد ويكمله بـ NULL.', 'الدوال بتتجاهل NULL، والـ <code>COUNT(*)</code> بتعد الصفوف.', 'الـ WHERE للصفوف الأول، والـ HAVING للمجموعات بعدها.', 'الـ trigger: حدث وشرط وفعل.', 'الـ view جدول وهمي محدّث دايمًا، وتعديله ينفع لو له طريقة واحدة.'] : ['A comparison with NULL is UNKNOWN: use IS NULL.', 'IN: one of the results. ALL: every value. ANY: at least one.', 'A correlated query is evaluated once for each outer tuple.', 'EXISTS: at least one tuple. NOT EXISTS: none.', 'An outer join keeps the row with no match and pads it with NULL.', 'Functions discard NULL; <code>COUNT(*)</code> counts rows.', 'WHERE selects tuples first, HAVING selects groups later.', 'A trigger: event, condition, action.', 'A view is virtual and always up to date; it can be updated when only one base update fits.']} />
          <${Hand}>${t('if they ask: a view, GROUP BY with HAVING, trigger parts', 'لو سألوا: view، و GROUP BY مع HAVING، وأجزاء الـ trigger')}</${Hand}>`, 11),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You can ask anything now', 'تقدر تسأل أي حاجة دلوقتي')}</${H1}>
            <${P}>${t('Next chapter: a program asks the database for you.', 'الفصل الجاي: برنامج بيسأل الـ database بدالك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)

      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
