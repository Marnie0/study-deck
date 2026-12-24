// Head First chapter for Introduction to Database Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// SELECT from one and from several tables, aliases, cross product, DISTINCT and set operations, LIKE, arithmetic, BETWEEN, ORDER BY, the lab's doctor table, INSERT, DELETE, UPDATE,
// and every SQL writing question of the past papers. Facts come from the lecture's notes; the result tables were computed by running the statements.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-db6')) {
    const s = document.createElement('style'); s.id = 'hf-css-db6';
    s.textContent = `
.hfb .hf-code, .hfb .hf-db6-tb, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-db6-c .hf-code{ font-size:13px; line-height:1.38; padding:6px 9px; } .hfb .hf-db6-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-db6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db6-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-db6-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-db6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db6-tb code, .hfb .hf-db6-ol code, .hfb .hf-db6-two code, .hfb .hf-def code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-db6-rs{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; direction:ltr; text-align:left; background:var(--paper); justify-content:start; }
.hfb .hf-db6-rs > span{ padding:1px 7px; font:500 13px/1.42 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); white-space:nowrap; font-variant-numeric:tabular-nums; }
.hfb .hf-db6-rs > span.h{ font-weight:800; border-top:0; background:var(--hf-grey); } .hfb .hf-db6-rs > span.n{ font-style:italic; color:var(--graphite); }
.hfb .hf-db6-rs > span.hot{ background:color-mix(in srgb, var(--hf-k) 20%, var(--paper)); font-weight:700; }
.hfb .hf-db6-cap{ margin:0 0 2px; font:700 12.5px/1.25 var(--body); color:var(--graphite); } .hf-ar .hf-db6-cap{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-db6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-db6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-db6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db6-two p{ line-height:1.52; }
.hfb .hf-db6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-db6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-db6-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-db6-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db6-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-db6-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-db6-bl{ display:grid; gap:7px; direction:ltr; } .hfb .hf-db6-bl > div{ display:flex; flex-wrap:wrap; gap:5px; align-items:center; } .hfb .hf-db6-bl i{ font:800 13px/1 var(--body); width:18px; font-style:normal; color:var(--hf-k); }
.hfb .hf-db6-bl button{ font:600 13px/1 var(--mono); min-height:32px; padding:0 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-db6-bl button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-db6-bl button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // the queries of this book with their results (computed from the COMPANY tables when the file was made): id: [query lines, column names, rows]
  const Q = {
    emp: [["SELECT Lname, Ssn, Salary, Super_ssn, Dno FROM EMPLOYEE"],["Lname","Ssn","Salary","Super_ssn","Dno"],[["Smith","123456789",30000,"333445555",5],["Wong","333445555",40000,"888665555",5],["Zelaya","999887777",25000,"987654321",4],["Wallace","987654321",43000,"888665555",4],["Narayan","666884444",38000,"333445555",5],["English","453453453",25000,"333445555",5],["Jabbar","987987987",25000,"987654321",4],["Borg","888665555",55000,null,1]]],
    dep: [["SELECT Dname, Dnumber, Mgr_ssn FROM DEPARTMENT"],["Dname","Dnumber","Mgr_ssn"],[["Research",5,"333445555"],["Administration",4,"987654321"],["Headquarters",1,"888665555"]]],
    prj: [["SELECT * FROM PROJECT"],["Pname","Pnumber","Plocation","Dnum"],[["ProductX",1,"Bellaire",5],["ProductY",2,"Sugarland",5],["ProductZ",3,"Houston",5],["Computerization",10,"Stafford",4],["Reorganization",20,"Houston",1],["Newbenefits",30,"Stafford",4]]],
    won: [["SELECT * FROM WORKS_ON"],["Essn","Pno","Hours"],[["123456789",1,32.5],["123456789",2,7.5],["666884444",3,40],["453453453",1,20],["453453453",2,20],["333445555",2,10],["333445555",3,10],["333445555",10,10],["333445555",20,10],["999887777",30,30],["999887777",10,10],["987987987",10,35],["987987987",30,5],["987654321",30,20],["987654321",20,15],["888665555",20,null]]],
    doc: [["SELECT id, name, phone, city, salary FROM doctor"],["id","name","phone","city","salary"],[[1,"ahmed","010","alex",5000],[2,"mahmoud","012","benha",4000],[3,"ali","010","giza",3000],[4,"mohamed","015","suez",6000],[5,"ibrahim","016","sinai",7000],[6,"sayed","014","giza",4000]]],
    q0: [["SELECT Bdate, Address","FROM EMPLOYEE","WHERE Fname = 'John'","  AND Minit = 'B'","  AND Lname = 'Smith';"],["Bdate","Address"],[["1965-01-09","731 Fondren, Houston, TX"]]],
    q1: [["SELECT Fname, Lname, Address","FROM EMPLOYEE, DEPARTMENT","WHERE Dname = 'Research'","  AND Dnumber = Dno;"],["Fname","Lname","Address"],[["John","Smith","731 Fondren, Houston, TX"],["Franklin","Wong","638 Voss, Houston, TX"],["Ramesh","Narayan","975 Fire Oak, Humble, TX"],["Joyce","English","5631 Rice, Houston, TX"]]],
    q2: [["SELECT Pnumber, Dnum, Lname,","       Address, Bdate","FROM PROJECT, DEPARTMENT, EMPLOYEE","WHERE Dnum = Dnumber","  AND Mgr_ssn = Ssn","  AND Plocation = 'Stafford';"],["Pnumber","Dnum","Lname","Address","Bdate"],[[10,4,"Wallace","291 Berry, Bellaire, TX","1941-06-20"],[30,4,"Wallace","291 Berry, Bellaire, TX","1941-06-20"]]],
    q1b: [["SELECT E.Fname, E.Lname, E.Address","FROM EMPLOYEE E, DEPARTMENT D","WHERE D.Dname = 'Research'","  AND D.Dnumber = E.Dno;"],["Fname","Lname","Address"],[["John","Smith","731 Fondren, Houston, TX"],["Franklin","Wong","638 Voss, Houston, TX"],["Ramesh","Narayan","975 Fire Oak, Humble, TX"],["Joyce","English","5631 Rice, Houston, TX"]]],
    q8: [["SELECT E.Fname, E.Lname,","       S.Fname, S.Lname","FROM EMPLOYEE AS E, EMPLOYEE AS S","WHERE E.Super_ssn = S.Ssn;"],["Fname","Lname","Fname","Lname"],[["John","Smith","Franklin","Wong"],["Franklin","Wong","James","Borg"],["Alicia","Zelaya","Jennifer","Wallace"],["Jennifer","Wallace","James","Borg"],["Ramesh","Narayan","Franklin","Wong"],["Joyce","English","Franklin","Wong"],["Ahmad","Jabbar","Jennifer","Wallace"]]],
    q9: [["SELECT Ssn","FROM EMPLOYEE;"],["Ssn"],[["123456789"],["333445555"],["999887777"],["987654321"],["666884444"],["453453453"],["987987987"],["888665555"]]],
    q10: [["SELECT Ssn, Dname","FROM EMPLOYEE, DEPARTMENT;"],["Ssn","Dname"],[["123456789","Research"],["123456789","Administration"],["123456789","Headquarters"],["333445555","Research"],["333445555","Administration"],["333445555","Headquarters"],["999887777","Research"],["999887777","Administration"],["999887777","Headquarters"],["987654321","Research"],["987654321","Administration"],["987654321","Headquarters"],["666884444","Research"],["666884444","Administration"],["666884444","Headquarters"],["453453453","Research"],["453453453","Administration"],["453453453","Headquarters"],["987987987","Research"],["987987987","Administration"],["987987987","Headquarters"],["888665555","Research"],["888665555","Administration"],["888665555","Headquarters"]]],
    q1c: [["SELECT *","FROM EMPLOYEE","WHERE Dno = 5;"],["Fname","Minit","Lname","Ssn","Bdate","Address","Sex","Salary","Super_ssn","Dno"],[["John","B","Smith","123456789","1965-01-09","731 Fondren, Houston, TX","M",30000,"333445555",5],["Franklin","T","Wong","333445555","1955-12-08","638 Voss, Houston, TX","M",40000,"888665555",5],["Ramesh","K","Narayan","666884444","1962-09-15","975 Fire Oak, Humble, TX","M",38000,"333445555",5],["Joyce","A","English","453453453","1972-07-31","5631 Rice, Houston, TX","F",25000,"333445555",5]]],
    q1d: [["SELECT *","FROM EMPLOYEE, DEPARTMENT","WHERE Dname = 'Research'","  AND Dno = Dnumber;"],["Fname","Minit","Lname","Ssn","Bdate","Address","Sex","Salary","Super_ssn","Dno","Dname","Dnumber","Mgr_ssn","Mgr_start_date"],[["John","B","Smith","123456789","1965-01-09","731 Fondren, Houston, TX","M",30000,"333445555",5,"Research",5,"333445555","1988-05-22"],["Franklin","T","Wong","333445555","1955-12-08","638 Voss, Houston, TX","M",40000,"888665555",5,"Research",5,"333445555","1988-05-22"],["Ramesh","K","Narayan","666884444","1962-09-15","975 Fire Oak, Humble, TX","M",38000,"333445555",5,"Research",5,"333445555","1988-05-22"],["Joyce","A","English","453453453","1972-07-31","5631 Rice, Houston, TX","F",25000,"333445555",5,"Research",5,"333445555","1988-05-22"]]],
    q10a: [["SELECT *","FROM EMPLOYEE, DEPARTMENT;"],["Fname","Minit","Lname","Ssn","Bdate","Address","Sex","Salary","Super_ssn","Dno","Dname","Dnumber","Mgr_ssn","Mgr_start_date"],[["John","B","Smith","123456789","1965-01-09","731 Fondren, Houston, TX","M",30000,"333445555",5,"Research",5,"333445555","1988-05-22"],["John","B","Smith","123456789","1965-01-09","731 Fondren, Houston, TX","M",30000,"333445555",5,"Administration",4,"987654321","1995-01-01"],["John","B","Smith","123456789","1965-01-09","731 Fondren, Houston, TX","M",30000,"333445555",5,"Headquarters",1,"888665555","1981-06-19"],["Franklin","T","Wong","333445555","1955-12-08","638 Voss, Houston, TX","M",40000,"888665555",5,"Research",5,"333445555","1988-05-22"],["Franklin","T","Wong","333445555","1955-12-08","638 Voss, Houston, TX","M",40000,"888665555",5,"Administration",4,"987654321","1995-01-01"],["Franklin","T","Wong","333445555","1955-12-08","638 Voss, Houston, TX","M",40000,"888665555",5,"Headquarters",1,"888665555","1981-06-19"],["Alicia","J","Zelaya","999887777","1968-01-19","3321 Castle, Spring, TX","F",25000,"987654321",4,"Research",5,"333445555","1988-05-22"],["Alicia","J","Zelaya","999887777","1968-01-19","3321 Castle, Spring, TX","F",25000,"987654321",4,"Administration",4,"987654321","1995-01-01"],["Alicia","J","Zelaya","999887777","1968-01-19","3321 Castle, Spring, TX","F",25000,"987654321",4,"Headquarters",1,"888665555","1981-06-19"],["Jennifer","S","Wallace","987654321","1941-06-20","291 Berry, Bellaire, TX","F",43000,"888665555",4,"Research",5,"333445555","1988-05-22"],["Jennifer","S","Wallace","987654321","1941-06-20","291 Berry, Bellaire, TX","F",43000,"888665555",4,"Administration",4,"987654321","1995-01-01"],["Jennifer","S","Wallace","987654321","1941-06-20","291 Berry, Bellaire, TX","F",43000,"888665555",4,"Headquarters",1,"888665555","1981-06-19"],["Ramesh","K","Narayan","666884444","1962-09-15","975 Fire Oak, Humble, TX","M",38000,"333445555",5,"Research",5,"333445555","1988-05-22"],["Ramesh","K","Narayan","666884444","1962-09-15","975 Fire Oak, Humble, TX","M",38000,"333445555",5,"Administration",4,"987654321","1995-01-01"],["Ramesh","K","Narayan","666884444","1962-09-15","975 Fire Oak, Humble, TX","M",38000,"333445555",5,"Headquarters",1,"888665555","1981-06-19"],["Joyce","A","English","453453453","1972-07-31","5631 Rice, Houston, TX","F",25000,"333445555",5,"Research",5,"333445555","1988-05-22"],["Joyce","A","English","453453453","1972-07-31","5631 Rice, Houston, TX","F",25000,"333445555",5,"Administration",4,"987654321","1995-01-01"],["Joyce","A","English","453453453","1972-07-31","5631 Rice, Houston, TX","F",25000,"333445555",5,"Headquarters",1,"888665555","1981-06-19"],["Ahmad","V","Jabbar","987987987","1969-03-29","980 Dallas, Houston, TX","M",25000,"987654321",4,"Research",5,"333445555","1988-05-22"],["Ahmad","V","Jabbar","987987987","1969-03-29","980 Dallas, Houston, TX","M",25000,"987654321",4,"Administration",4,"987654321","1995-01-01"],["Ahmad","V","Jabbar","987987987","1969-03-29","980 Dallas, Houston, TX","M",25000,"987654321",4,"Headquarters",1,"888665555","1981-06-19"],["James","E","Borg","888665555","1937-11-10","450 Stone, Houston, TX","M",55000,null,1,"Research",5,"333445555","1988-05-22"],["James","E","Borg","888665555","1937-11-10","450 Stone, Houston, TX","M",55000,null,1,"Administration",4,"987654321","1995-01-01"],["James","E","Borg","888665555","1937-11-10","450 Stone, Houston, TX","M",55000,null,1,"Headquarters",1,"888665555","1981-06-19"]]],
    q11: [["SELECT ALL Salary","FROM EMPLOYEE;"],["Salary"],[[30000],[40000],[25000],[43000],[38000],[25000],[25000],[55000]]],
    q11a: [["SELECT DISTINCT Salary","FROM EMPLOYEE;"],["Salary"],[[30000],[40000],[25000],[43000],[38000],[55000]]],
    q4a: [["( SELECT DISTINCT Pnumber","  FROM PROJECT, DEPARTMENT, EMPLOYEE","  WHERE Dnum = Dnumber","    AND Mgr_ssn = Ssn","    AND Lname = 'Smith' )","UNION","( SELECT DISTINCT Pnumber","  FROM PROJECT, WORKS_ON, EMPLOYEE","  WHERE Pnumber = Pno","    AND Essn = Ssn","    AND Lname = 'Smith' );"],["Pnumber"],[[1],[2]]],
    hou: [["SELECT Fname, Lname","FROM EMPLOYEE","WHERE Address LIKE '%Houston, TX%';"],["Fname","Lname"],[["John","Smith"],["Franklin","Wong"],["Joyce","English"],["Ahmad","Jabbar"],["James","Borg"]]],
    nas: [["SELECT Fname, Lname","FROM EMPLOYEE","WHERE Address LIKE '% Nasr_City';"],["Fname","Lname"],[]],
    y50: [["SELECT Fname, Lname","FROM EMPLOYEE","WHERE Bdate LIKE '__5_______';"],["Fname","Lname"],[["Franklin","Wong"]]],
    q13: [["SELECT E.Fname, E.Lname,","   1.1 * E.Salary AS Increased_sal","FROM EMPLOYEE AS E, WORKS_ON AS W,","     PROJECT AS P","WHERE E.Ssn = W.Essn","  AND W.Pno = P.Pnumber","  AND P.Pname = 'ProductX';"],["Fname","Lname","Increased_sal"],[["John","Smith",33000],["Joyce","English",27500]]],
    q14: [["SELECT Fname, Lname, Salary","FROM EMPLOYEE","WHERE (Salary BETWEEN 30000","               AND 40000)","  AND Dno = 5;"],["Fname","Lname","Salary"],[["John","Smith",30000],["Franklin","Wong",40000],["Ramesh","Narayan",38000]]],
    ord: [["SELECT Dno, Lname, Salary","FROM EMPLOYEE","ORDER BY Dno DESC, Lname ASC;"],["Dno","Lname","Salary"],[[5,"English",25000],[5,"Narayan",38000],[5,"Smith",30000],[5,"Wong",40000],[4,"Jabbar",25000],[4,"Wallace",43000],[4,"Zelaya",25000],[1,"Borg",55000]]],
    q15: [["SELECT D.Dname, E.Lname, E.Fname,","       P.Pname","FROM DEPARTMENT D, EMPLOYEE E,","     WORKS_ON W, PROJECT P","WHERE D.Dnumber = E.Dno","  AND E.Ssn = W.Essn","  AND W.Pno = P.Pnumber","ORDER BY D.Dname, E.Lname, E.Fname;"],["Dname","Lname","Fname","Pname"],[["Administration","Jabbar","Ahmad","Computerization"],["Administration","Jabbar","Ahmad","Newbenefits"],["Administration","Wallace","Jennifer","Newbenefits"],["Administration","Wallace","Jennifer","Reorganization"],["Administration","Zelaya","Alicia","Newbenefits"],["Administration","Zelaya","Alicia","Computerization"],["Headquarters","Borg","James","Reorganization"],["Research","English","Joyce","ProductX"],["Research","English","Joyce","ProductY"],["Research","Narayan","Ramesh","ProductZ"],["Research","Smith","John","ProductX"],["Research","Smith","John","ProductY"],["Research","Wong","Franklin","ProductY"],["Research","Wong","Franklin","ProductZ"],["Research","Wong","Franklin","Computerization"],["Research","Wong","Franklin","Reorganization"]]],
    giz: [["select id, name, city","from doctor","where city = 'giza';"],["id","name","city"],[[3,"ali","giza"],[6,"sayed","giza"]]],
    bad: [["SELECT Lname","FROM EMPLOYEE, DEPARTMENT","WHERE Dname = 'Research';"],["Lname"],[["Smith"],["Wong"],["Zelaya"],["Wallace"],["Narayan"],["English"],["Jabbar"],["Borg"]]],
    mix: [["SELECT Lname FROM EMPLOYEE WHERE Dno = 4 OR Dno = 5 AND Salary > 30000"],["Lname"],[["Wong"],["Zelaya"],["Wallace"],["Narayan"],["Jabbar"]]],
    cmp: [["SELECT Lname","FROM EMPLOYEE, WORKS_ON, PROJECT","WHERE Ssn = Essn","  AND Pno = Pnumber","  AND Pname = 'Computerization'","  AND Hours > 10;"],["Lname"],[["Jabbar"]]],
    hst: [["SELECT Pname, Dname","FROM PROJECT, DEPARTMENT","WHERE Dnum = Dnumber","  AND Plocation = 'Houston';"],["Pname","Dname"],[["ProductZ","Research"],["Reorganization","Headquarters"]]]
  };

  const Code = ({ lines }) => html`<div className="hf-db6-c"><${H.K.Code} lines=${lines} /></div>`;
  // a result table; hot(r, c) marks cells
  const Res = ({ id, cols, rows, cap, hot }) => { const c = cols || Q[id][1], r = rows || Q[id][2]; return html`<div className="hf-in">${cap && html`<p className="hf-db6-cap">${cap}</p>`}<div className="hf-db6-rs" style=${{ gridTemplateColumns: `repeat(${c.length - 1}, auto) 1fr` }}>${c.map((x, j) => html`<span key=${'h' + j} className="h">${x}</span>`)}${r.flatMap((w, i) => w.map((v, j) => html`<span key=${i + '-' + j} className=${(v == null ? 'n' : '') + (hot && hot(i, j) ? ' hot' : '')}>${v == null ? 'NULL' : String(v)}</span>`))}</div></div>`; };
  const Run = ({ id, cap, hot }) => { const ar = useAr(); return html`<${Code} lines=${Q[id][0]} /><${Res} id=${id} hot=${hot} cap=${cap || (ar ? 'النتيجة' : 'Result')} />`; };

  // fill the numbered blanks of a statement: one row of choices for each blank
  function Blanks({ id, lines, opts, ans }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, {}), n = Object.keys(p).length, all = n === ans.length, good = ans.filter((a, i) => p[i] === a).length;
    let k = -1; const text = lines.map(l => l.replace(/_\d_/g, () => { k++; return p[k] === ans[k] ? opts[k][ans[k]] : '__' + (k + 1) + '__'; }));
    return html`<div className="hf-in" style=${{ display: 'grid', gap: '9px' }}><${Code} lines=${text} />
      <div className="hf-db6-bl">${opts.map((o, i) => html`<div key=${i}><i>${i + 1}</i>${o.map((x, j) => html`<button key=${j} aria-pressed=${String(p[i] === j)} className=${p[i] === j ? (j === ans[i] ? 'ok' : 'no') : ''} onClick=${() => setP(Object.assign({}, p, { [i]: j }))}>${x}</button>`)}</div>`)}</div>
      ${all && html`<p className=${'hf-hand' + (good === ans.length ? '' : ' red')}>${good === ans.length ? (ar ? 'كده الجملة كاملة وصح' : 'complete, and correct') : (ar ? 'الأحمر لسه غلط، جرب تاني' : 'red is still wrong, try again')}</p>`}</div>`;
  }

  H.chapters.db[6] = {
    title: 'SQL: ask, add, delete, change', kicker: 'Chapter 6', run: 'select, insert, delete, update',
    ar: { title: 'الـ SQL: اسأل وضيف وامسح وعدّل', kicker: 'الفصل 6', run: 'الـ SELECT والـ INSERT والـ DELETE والـ UPDATE' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arQ = ((window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[6]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice questions', 'أسئلة تدريب');
      // part menu: names of the notes sections
      const SEC = A ? ["الـ database اللي هنشتغل عليها: COMPANY","جملة SELECT وأجزاءها التلاتة","استعلام على جدول واحد: Query 0","استعلام على أكتر من جدول: الـ join","الأسماء المتكررة والـ aliases","من غير WHERE، والـ cross product، والنجمة","الـ DISTINCT وعمليات المجموعات","البحث بـ LIKE والحسابات و BETWEEN","ترتيب النتيجة: ORDER BY","معمل 3: الـ SELECT على جدول doctor","أمر INSERT: إضافة صف","أمر DELETE: مسح صفوف","أمر UPDATE: تعديل قيم","أنهي أمر؟ من كلام السؤال للـ SQL"] : ["The sample database: COMPANY","The SELECT statement: SELECT, FROM, WHERE","Queries on one table: Query 0","Queries on several tables: the join condition","Ambiguous names, aliases, renaming","No WHERE clause, cross product, asterisk","DISTINCT, ALL, UNION, EXCEPT, INTERSECT","LIKE, arithmetic, BETWEEN","Ordering of query results: ORDER BY","Lab 3: SELECT on the table doctor","The INSERT command","The DELETE command","The UPDATE command","Which command? From words to SQL"];
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas && (sec > 0 || secWas < 0); if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? SEC[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const W = (en, ar, ten, tar) => html`<${Box} kind="watch" title=${ten && t(ten, tar)}>${S(en, ar)}</${Box}>`;
      const Qn = s => html`<p className="hf-db6-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-db6-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-db6-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-db6-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      // a written exam question: its paper, its English text, and the answer on demand
      const Ex = ({ id, from, q, lines, en, ar }) => html`<${Box} kind="exam" title=${from}>${Qn(q)}<${Gap} /><${Reveal} id=${id}><${Code} lines=${lines} />${en && html`<${Gap} />${S(en, ar)}`}</${Reveal}></${Box}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your boss sends you a list of 8 employees and asks: "Who works in department 5?" What do you do with your finger on the paper? Write the steps.', 'المدير بعتلك ورقة فيها 8 موظفين وسألك: "مين شغال في قسم 5؟" إيدك بتعمل إيه على الورقة؟ اكتب الخطوات.')}
            <${Reveal} id="r-warm">${S('You <b>take the list</b>, go down it <b>row by row</b> and check the department, then read out <b>only the names</b>. That is FROM, WHERE, SELECT.', 'هتمسك <b>الورقة</b>، وتنزل <b>صف صف</b> تبص على رقم القسم، وتقول <b>الأسماء بس</b>. هي دي FROM و WHERE و SELECT.')}</${Reveal}></${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Write the SQL on paper</b> before you open an answer.', '<b>اكتب الـ SQL على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('Every result table in this chapter came from really running the statement.', 'كل جدول نتيجة في الفصل ده طالع من تشغيل الجملة فعلًا.')}`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">6</span><span className="t">${t('SELECT, INSERT, DELETE, UPDATE', 'الـ SELECT والـ INSERT والـ DELETE والـ UPDATE')}</span></div></div>
          <${H1}>${t('Say what you want, not how', 'قول عايز إيه، مش إزاي')}</${H1}>
          <${Talk} who="dev">${t('So I write a loop over the employees and an if inside it?', 'يعني أكتب loop على الموظفين وجواها if؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('No loop. Tell me which columns, which tables, and which condition. I do the walking.', 'مفيش loop. قولّي أنهي أعمدة وأنهي جداول وأنهي شرط. واللف عليّ أنا.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Every past paper we have asks you to <b>write SQL</b>: retrieve something, add values. In the final of 2022/23 (second term) the SQL question was worth <b>12 marks</b>.', 'كل امتحان معانا فيه سؤال <b>اكتب SQL</b>: هات كذا، وضيف كذا. وفي فاينل <bdi dir="ltr">2022/23</bdi> الترم التاني السؤال ده كان عليه <b>12 درجة</b>.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Meet the COMPANY', 'اتعرف على COMPANY')}</${H2}>
          ${S('All the examples run on this database state. <b>EMPLOYEE</b>, 8 rows (5 of its 10 columns):', 'كل الأمثلة شغالة على البيانات دي. جدول <b>EMPLOYEE</b> فيه 8 صفوف (دي 5 أعمدة من العشرة):')}
          <${Res} id="emp" />
          ${S('The other columns are Fname, Minit, Bdate, Address and Sex. The full table is in the notes.', 'باقي الأعمدة: <span class="ltr">Fname, Minit, Bdate, Address, Sex</span>والجدول الكامل في الشرح.')}
          <${Hand}>${t('Super_ssn = the Ssn of the boss. Borg has no boss: NULL', 'الـ Super_ssn هو رقم المشرف، و Borg ملوش مشرف')}</${Hand}>`, 0),

        page(html`
          <${H3}>DEPARTMENT</${H3}><${Res} id="dep" />
          ${S('Mgr_ssn = the manager (and there is Mgr_start_date). Dnum = the <b>controlling</b> department.', 'الـ Mgr_ssn رقم المدير، وفيه كمان Mgr_start_date. والـ Dnum القسم <b>المسؤول</b> عن المشروع.')}
          <${H3}>PROJECT</${H3}><${Res} id="prj" />
          <${Hand}>${t('Wong manages 5, Wallace 4, Borg 1', 'مدير قسم 5 هو Wong، وقسم 4 مديرته Wallace، وقسم 1 مديره Borg')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('WORKS_ON: who works on what', 'جدول WORKS_ON: مين شغال في إيه')}</${H2}>
          ${S('16 rows: the employee, the project, and the hours. The last Hours (Borg) is NULL: not known.', 'فيه 16 صف: الموظف والمشروع والساعات. وآخر صف (Borg) ساعاته NULL يعني مش معروفة.')}
          <${Res} id="won" />`, 0),

        page(html`
          <${H2}>${t('The links between the tables', 'الوصلات بين الجداول')}</${H2}>
          ${S('Each link is a <b>foreign key</b> and the key it refers to. You will write them again and again:', 'كل وصلة عبارة عن <b>foreign key</b> والـ key اللي بيشاور عليه. هتكتبهم كتير:')}
          <${TB} cols="1.05fr 1.6fr" rows=${[[t('Who with what', 'مين مع إيه'), t('Join condition', 'شرط الربط')], [t('employee, department', 'الموظف وقسمه'), '<code>Dno = Dnumber</code>'], [t('department, manager', 'القسم ومديره'), '<code>Mgr_ssn = Ssn</code>'], [t('project, department', 'المشروع وقسمه'), '<code>Dnum = Dnumber</code>'], [t('work, employee', 'الشغل والموظف'), '<code>Essn = Ssn</code>'], [t('work, project', 'الشغل والمشروع'), '<code>Pno = Pnumber</code>'], [t('employee, supervisor', 'الموظف ومشرفه'), '<code>E.Super_ssn = S.Ssn</code>']]} />
          <${Box} kind="brain">${S('Which two links do you need to know <b>who manages the department of ProductX</b>?', 'محتاج أنهي وصلتين عشان تعرف <b>مين مدير القسم اللي ماسك ProductX</b>؟')}<${Reveal} id="r-link">${S('<code>Dnum = Dnumber</code> (project to department), then <code>Mgr_ssn = Ssn</code> (department to manager). It is Wong.', 'الأولى <code>Dnum = Dnumber</code> من المشروع للقسم، والتانية <code>Mgr_ssn = Ssn</code> من القسم للمدير. وهو Wong.')}</${Reveal}></${Box}>`, 0),

        page(html`
          <${H2}>${t('SELECT, FROM, WHERE', 'الـ SELECT والـ FROM والـ WHERE')}</${H2}>
          <${Def}>${X('<b>SELECT</b> is the one basic statement for <b>retrieving information from a database</b>. The data returned is stored in a result table, the <b>result-set</b>.', 'الـ <b>SELECT</b> هي الجملة الأساسية الوحيدة اللي <b>بنجيب بيها بيانات من الـ database</b>. واللي بيرجع بيتحط في جدول اسمه <b>result-set</b>.')}</${Def}>
          <${Code} lines=${['SELECT <attribute list>', 'FROM   <table list>', 'WHERE  <condition>;']} />
          <${UL} items=${A ? ['الـ <b>attribute list</b>: أسماء الأعمدة اللي عايز قيمها.', 'الـ <b>table list</b>: أسماء كل الجداول المحتاجها السؤال.', 'الـ <b>condition</b>: تعبير Boolean بيحدد أنهي tuples هتطلع.'] : ['<b>Attribute list</b>: the attribute names whose values are to be retrieved.', '<b>Table list</b>: the relation names required to process the query.', '<b>Condition</b>: a conditional (Boolean) expression that identifies the tuples to be retrieved.']} />
          ${S('This form is also called a <b>mapping</b>, or a <b>select-from-where block</b>. It is not the SELECT operation of relational algebra.', 'الشكل ده اسمه كمان <b>mapping</b> أو <b>select-from-where block</b>. وهو غير عملية SELECT بتاعة الـ relational algebra.')}`, 1),

        page(html`
          <${H2}>${t('Two names and six signs', 'اسمين وست علامات')}</${H2}>
          <${Two} a=${[t('Projection attributes', 'الـ projection attributes'), t('The attributes whose values are to be retrieved: the <b>SELECT</b> clause. It cuts <b>columns</b>.', 'الأعمدة اللي هنجيب قيمها، مكانها <b>SELECT</b>. بتقلل <b>الأعمدة</b>.')]} b=${[t('Selection condition', 'الـ selection condition'), t('The Boolean condition that must be true for any retrieved tuple: the <b>WHERE</b> clause. It cuts <b>rows</b>.', 'الشرط اللي لازم يبقى صح لأي صف يطلع، مكانه <b>WHERE</b>. بيقلل <b>الصفوف</b>.')]} />
          <${Code} lines=${['=   <   <=   >   >=   <>']} />
          ${S('Like C++, with two differences: equality is a <b>single =</b>, and "not equal" is <b>&lt;&gt;</b> where C++ writes <code>!=</code>.', 'العلامات زي <bdi dir="ltr">C++</bdi> مع فرقين: المساواة <b>علامة واحدة</b>، و"لا يساوي" بتتكتب <code>&lt;&gt;</code> بدل <code>!=</code>.')}
          ${W("Text and dates go between <b>single quotes</b>: <code>'Research'</code>, <code>'1965-01-09'</code>. Numbers have no quotes: <code>Dno = 5</code>. End with a semicolon.", "النص والتاريخ بين <b>علامتين تنصيص مفردة</b>: <code>'Research'</code> و <code>'1965-01-09'</code>. والرقم من غير تنصيص: <code>Dno = 5</code>. وفي الآخر semicolon.")}`, 1),

        page(html`
          <${Fireside} sub=${t("Tonight: a relation and an SQL table argue about twins", 'الليلة: الـ relation والجدول بتاع SQL بيتخانقوا على التوائم')} />
          <${Chat} names=${[t('Relation', 'الـ relation'), t('SQL table', 'جدول SQL')]} lines=${A ? [[0, 'أنا set. مفيش عندي صفين زي بعض أبدًا.'], [1, 'أنا <b>multiset</b> أو <b>bag</b>. عندي عادي صفين متطابقين في كل القيم.'], [0, 'دي فوضى!'], [1, 'لو فيّا <b>key</b> هبقى set غصب عني.'], [0, 'والنتيجة اللي فيها تكرار؟'], [1, 'اكتب <b>DISTINCT</b> وهتبقى set هي كمان.']] : [[0, 'I am a set. No two of my tuples are the same.'], [1, 'I am a <b>multiset</b>, or <b>bag</b>. I may hold two tuples that are identical in all their attribute values.'], [0, 'That is chaos!'], [1, 'Give me a <b>key</b> and I am forced to be a set.'], [0, 'And a result with repeated rows?'], [1, 'Write <b>DISTINCT</b> and it is a set too.']]} />
          <${Box} kind="exam" title=${PQ}>${pq('p-bag', /^SQL allows a table without a key/)}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Query 0', 'أول query')}</${H2}>
          ${Qn("Retrieve the birth date and address of the employee(s) whose name is 'John B. Smith'.")}
          <${Run} id="q0" />
          <${H3}>${t('How it is executed', 'بتتنفذ إزاي؟')}</${H3}>
          ${S('Think of an implicit <b>tuple variable</b> (iterator) that loops over each EMPLOYEE tuple and evaluates the WHERE condition. Only tuples whose condition is <b>TRUE</b> are selected; then the result is projected on Bdate and Address.', 'تخيل <b>tuple variable</b> (iterator) بيلف على صفوف الموظفين واحد واحد ويحسب شرط الـ WHERE. الصف اللي شرطه <b>TRUE</b> بس بيتختار، وبعدها ناخد منه العمودين المطلوبين.')}
          <${Hand}>${t('the name is three columns here: three tests with AND', 'الاسم هنا 3 أعمدة: يبقى 3 شروط بينهم AND')}</${Hand}>`, 2),

        page(html`<${Fig} name="db-select-run" head=${t('Run a query step by step', 'شغّل query خطوة خطوة')} />`, 2),

        page(html`
          <${H2}>${t('The exam recipe', 'وصفة الامتحان')}</${H2}>
          <${OL} items=${A ? ['حط خط تحت <b>المطلوب</b>: ده يروح بعد SELECT.', 'هات <b>الجدول</b> اللي فيه الأعمدة دي: ده بعد FROM.', 'حط خط تحت <b>القيد</b> (اللي اسمه كذا، اللي في كذا): ده بعد WHERE.', 'لو قال <b>all</b> من غير قيد، يبقى مفيش WHERE.'] : ['Underline <b>what is asked</b>: it goes after SELECT.', 'Find the <b>table</b> that holds these columns: FROM.', 'Underline the <b>restriction</b> (whose name is, at location): WHERE.', 'If it says <b>"all"</b> with no restriction, there is no WHERE.']} />
          <${H3}>${t('Try it', 'جربها')}</${H3}>
          <${Ex} id="w-cairo" from=${t('Midterm 2020/2021, Model A', 'ميدتيرم 2020/2021 نموذج A')} q="List all the names and codes of the projects which at location cairo." lines=${['SELECT Name, Code', 'FROM PROJECTS', "WHERE Location = 'cairo';"]} />
          <${Hand}>${t('"the name" may be two columns: Fname, Lname', 'كلمة name ممكن تبقى عمودين: Fname و Lname')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('No restriction, no WHERE', 'مفيش قيد، مفيش WHERE')}</${H2}>
          ${S('Cover the answers with your hand. Seven past papers asked one of these:', 'غطّي الإجابات بإيدك. سبع امتحانات جابوا واحد من دول:')}
          <${TB} cols="1.05fr 1fr" rows=${[[t('The paper asks', 'السؤال'), t('Answer', 'الإجابة')], ['Title and price of all books. <i>(Midterm 2021/22 A)</i>', '<code>SELECT Title, Price FROM BOOK;</code>'], ['Name and address of all customers. <i>(Final 2024/25)</i>', '<code>SELECT Name, Address FROM CUSTOMER;</code>'], ['Name and address of all branches. <i>(Final 2021/22)</i>', '<code>SELECT Branch_Name, Address FROM BANK_BRANCH;</code>'], ["The employee's names and addresses. <i>(Final 2023/24, Midterms 2022/23)</i>", '<code>SELECT Fname, Lname, Address FROM EMPLOYEE;</code>'], ['All the names of the departments. <i>(Midterm 2022/23 B)</i>', '<code>SELECT Name FROM DEPARTMENT;</code>']]} />
          ${S('Midterm 2021/22 B prints the "books" question under a <b>college</b> database. Its official answer: <code>SELECT D_Name, Location FROM DEPARTMENT;</code>', 'ميدتيرم <bdi dir="ltr">2021/22 B</bdi> كاتب سؤال الكتب مع database <b>كلية</b>، والإجابة الرسمية: <code>SELECT D_Name, Location FROM DEPARTMENT;</code>')}`, 2),

        page(html`
          <${H2}>${t('With a restriction', 'لما يكون فيه قيد')}</${H2}>
          <${Ex} id="w-john" from=${t('Final 2022/2023, first term', 'فاينل 2022/2023 ترم أول')} q="Retrieve the birth date and address of the employee(s) whose name is 'John Smith'." lines=${['SELECT Bdate, Address', 'FROM EMPLOYEE', "WHERE Fname = 'John'", "  AND Lname = 'Smith';"]} en="Query 0 of the lecture without the middle initial." ar="هي Query 0 بتاعة المحاضرة من غير حرف الوسط." />
          <${Ex} id="w-aly" from=${t('Midterm 2020/2021, Model B', 'ميدتيرم 2020/2021 نموذج B')} q="List all the addresses of the employees whose first name is aly." lines=${['SELECT Address', 'FROM EMPLOYEE', "WHERE Fname = 'aly';"]} />`, 2),

        page(html`
          <${H2}>${t('The answer lives in two tables', 'الإجابة في جدولين')}</${H2}>
          <${Talk} who="dev">${t('Names are in EMPLOYEE. The word Research is in DEPARTMENT. Now what?', 'الأسماء في EMPLOYEE، وكلمة Research في DEPARTMENT. أعمل إيه؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('Name both after FROM, and tell me how a row of one meets its row in the other.', 'اكتب الاتنين بعد FROM، وقولّي صف من هنا يقابل صفه هناك إزاي.')}</${Talk}>
          ${Qn("Query 1. Retrieve the name and address of all employees who work for the 'Research' department.")}
          <${Run} id="q1" />`, 3),

        page(html`
          <${H2}>${t('Two kinds of condition', 'نوعين من الشروط')}</${H2}>
          <${Two} a=${[t('Selection condition', 'الـ selection condition'), t("<code>Dname = 'Research'</code><br>chooses the wanted tuple of <b>one</b> table.", "الشرط ده: <code>Dname = 'Research'</code> بيختار الصف المطلوب من <b>جدول واحد</b>.")]} b=${[t('Join condition', 'الـ join condition'), t('<code>Dnumber = Dno</code><br>combines tuples of <b>two</b> tables when the two values are equal.', 'الشرط ده: <code>Dnumber = Dno</code> بيربط صفوف <b>جدولين</b> لما القيمتين يتساووا.')]} />
          ${S('Use as many as you need. A query with only these and projection attributes is a <b>select-project-join query</b>.', 'حط أي عدد منهم. والـ query اللي فيها selection و join و projection بس اسمها <b>select-project-join query</b>.')}
          <${Box} kind="exam">${mq('x-join', /which part is the join condition/)}</${Box}>`, 3),

        page(html`<${Fig} name="db-join-pairs" head=${t('Watch the pairs being chosen', 'شوف الأزواج وهي بتتختار')} />`, 3),

        page(html`
          <${H2}>${t('Three tables: Query 2', 'تلات جداول: Query 2')}</${H2}>
          ${Qn("For every project located in 'Stafford', list the project number, the controlling department number, and the department manager's last name, address, and birth date.")}
          <${Code} lines=${Q.q2[0]} />
          <${Res} cols=${Q.q2[1].slice(0, 3)} rows=${Q.q2[2].map(r => r.slice(0, 3))} cap=${t('Result (first three columns)', 'النتيجة (أول 3 أعمدة)')} />
          ${S('Address 291 Berry, Bellaire, TX and birth date 1941-06-20 complete both rows.', 'وبيكمل الصفين العنوان وتاريخ الميلاد:<span class="ltr">291 Berry, Bellaire, TX, 1941-06-20</span>')}
          <${Hand}>${t('project → its department → its manager', 'من المشروع لقسمه، ومن القسم لمديره')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('How many join conditions?', 'كام join condition؟')}</${H2}>
          <${Def}>${X('<b>n tables need at least n - 1 join conditions.</b> ‡', '<b>عدد الجداول ناقص واحد</b>: ده أقل عدد join conditions محتاجه ‡.')}</${Def}>
          ${S('Q2: 3 tables, 2 join conditions, <code>Dnum = Dnumber</code> and <code>Mgr_ssn = Ssn</code>. The location is a selection condition.', 'في Q2 تلات جداول وشرطين ربط: <code>Dnum = Dnumber</code> و <code>Mgr_ssn = Ssn</code>. أما المكان فهو selection condition.')}
          <${Box} kind="pencil">${Qn('The last names of the employees who work more than 10 hours on the project Computerization.')}<${Gap} />
            <${Reveal} id="w-comp"><${Run} id="cmp" /></${Reveal}></${Box}>`, 3),

        page(html`
          <${H2}>${t('The 3-mark join of a final', 'سؤال join في فاينل بـ 3 درجات')}</${H2}>
          <${Ex} id="w-inst" from=${t('Final 2022/2023, second term (college)', 'فاينل 2022/2023 ترم تاني (الكلية)')} q='Retrieve the name and phone of all instructors who taught "database" course.' lines=${['SELECT Fname, Lname, Phone', 'FROM INSTRUCTOR, TEACHES, COURSE', 'WHERE INSTRUCTOR.ID =', '      TEACHES.Inst_ID', '  AND TEACHES.Course_ID =', '      COURSE.ID', "  AND COURSE.Name = 'database';"]} en="Instructor and course are <b>M:N</b>, so the table TEACHES stands between them: 3 tables, 2 join conditions, 1 selection condition." ar="العلاقة بين المدرس والمادة <b><bdi dir='ltr'>M:N</bdi></b>، فجدول TEACHES واقف في النص: 3 جداول، وشرطين ربط، وشرط اختيار واحد." />
          <${Hand}>${t('M:N in the ER diagram = a third table in FROM', 'أي M:N في الـ ER يعني جدول تالت في الـ FROM')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('A phone list needs a join too', 'والتليفونات كمان محتاجة join')}</${H2}>
          <${Ex} id="w-phon" from=${t('Midterm 2022/2023 CS206, Model A', 'ميدتيرم 2022/2023 نموذج A')} q="Retrieve the student's names and phones." lines=${['SELECT Fname, Lname, Phone', 'FROM STUDENTS, STUDENT_PHONE', 'WHERE Code = Student_code;']} en="Phone is <b>multivalued</b>, so it has its own table. A student with two phones appears in <b>two rows</b>." ar="التليفون <b>multivalued</b>، فله جدول لوحده. والطالب اللي ليه رقمين هيظهر في <b>صفين</b>." />
          ${W('The model answer writes "from student <b>and</b> Phones". Between tables SQL wants a <b>comma</b>. AND belongs between conditions.', 'الإجابة النموذجية كاتبة and بين الجدولين. بين الجداول الـ SQL عايز <b>فاصلة</b>، والـ AND مكانها بين الشروط.')}`, 3),

        page(html`
          <${H2}>${t('Two columns, one name', 'عمودين بنفس الاسم')}</${H2}>
          ${S('The same name can be used for two attributes <b>as long as they are in different relations</b>. A query that uses both must <b>qualify</b> the attribute with the relation name: <code>relation.attribute</code>.', 'ينفع عمودين يبقى ليهم نفس الاسم <b>طالما في جدولين مختلفين</b>. والـ query اللي بتستخدم الاتنين لازم تكتب اسم الجدول قبل العمود: <code>relation.attribute</code>.')}
          ${S('<b>Q1A</b>: suppose Lname and Dno were called Name and Dnumber, and Dname was also called Name:', 'مثال <b>Q1A</b>: افترض إن Lname و Dno اتسموا Name و Dnumber، و Dname كمان بقى اسمه Name:')}
          <${Code} lines=${['SELECT Fname, EMPLOYEE.Name, Address', 'FROM EMPLOYEE, DEPARTMENT', "WHERE DEPARTMENT.Name = 'Research'", '  AND DEPARTMENT.Dnumber =', '      EMPLOYEE.Dnumber;']} />
          ${W('Just <code>Name</code> here is an <b>error</b>: the name is ambiguous.', 'لو كتبت <code>Name</code> لوحدها هنا هيطلع <b>error</b>: الاسم ambiguous.')}
          ${S('You may qualify for clarity even without ambiguity: <code>EMPLOYEE.Fname</code>.', 'وينفع تكتب اسم الجدول للتوضيح حتى لو مفيش لخبطة: <code>EMPLOYEE.Fname</code>.')}`, 4),

        page(html`
          <${H2}>${t('Short names: aliases', 'أسماء قصيرة: الـ aliases')}</${H2}>
          ${S('An <b>alias</b> (tuple variable) is an alternative name for a relation inside a query, after <code>AS</code> or directly after the name.', 'الـ <b>alias</b> (أو tuple variable) اسم تاني للجدول جوه الـ query، بعد <code>AS</code> أو بعد الاسم على طول.')}
          <${Code} lines=${Q.q1b[0]} />
          ${S('This is <b>Q1B</b>: Query 1, easier to read, the same 4 rows.', 'دي <b>Q1B</b>: هي Query 1 بس أسهل في القراية، ونفس الـ 4 صفوف.')}
          <${H3}>${t('Renaming columns', 'تغيير أسماء الأعمدة')}</${H3}>
          ${S('All at once, with the relation (Fn is an alias for Fname, and so on), or one column of the result:', 'كلهم مرة واحدة مع الجدول (Fn بقى alias للعمود Fname وهكذا)، أو عمود واحد في النتيجة:')}
          <${Code} lines=${['EMPLOYEE AS E(Fn, Mi, Ln, Ssn, Bd,', '     Addr, Sex, Sal, Sssn, Dno)']} />
          <${Code} lines=${['SELECT Lname AS Family_name', 'FROM EMPLOYEE;']} />`, 4),

        page(html`
          <${H2}>${t('Who is your boss? Query 8', 'مين مشرفك؟ Query 8')}</${H2}>
          ${Qn('For each employee, retrieve the first and last name and the first and last name of his or her immediate supervisor.')}
          <${Run} id="q8" />
          ${S('EMPLOYEE is used <b>twice</b>, so the aliases are <b>required</b>. Think of two copies: E in the role of supervisees, S in the role of supervisors.', 'جدول الموظفين مستخدم <b>مرتين</b>، فالـ aliases <b>إجبارية</b>. تخيل نسختين: E للموظفين و S للمشرفين.')}`, 4),

        page(html`
          <${Box} kind="brain">${S('8 employees, but the result of Query 8 has <b>7 rows</b>. Who is missing, and why?', 'عندنا 8 موظفين ونتيجة Query 8 فيها <b>7 صفوف</b>. مين ناقص؟ وليه؟')}
            <${Reveal} id="r-borg">${S('James Borg. His Super_ssn is <b>NULL</b>, so no tuple of S matches him.', 'الناقص James Borg. الـ Super_ssn بتاعه <b>NULL</b>، فمفيش صف في S يطابقه.')}</${Reveal}></${Box}>
          <${Box} kind="exam" title=${PQ}>${pq('p-amb', /^Both EMPLOYEE and DEPARTMENT have an attribute called Name/)}</${Box}>`, 4),

        page(html`
          <${H2}>${t('What if you leave out WHERE?', 'ولو شلنا الـ WHERE؟')}</${H2}>
          <${Def}>${X('A <b>missing WHERE clause</b> indicates no condition on tuple selection: <b>all tuples</b> are selected.', 'لو <b>مفيش WHERE</b> يبقى مفيش شرط على اختيار الصفوف: <b>كلها</b> بتطلع.')}</${Def}>
          <${Two} a=${[t('Q9: one table', 'جدول واحد: Q9'), t('<code>SELECT Ssn FROM EMPLOYEE;</code><br>8 rows, one for each employee.', 'النتيجة 8 صفوف، صف لكل موظف:<br><code>SELECT Ssn FROM EMPLOYEE;</code>')]} b=${[t('Q10: two tables', 'جدولين: Q10'), t('<code>SELECT Ssn, Dname FROM EMPLOYEE, DEPARTMENT;</code><br>8 × 3 = <b>24 rows</b>.', 'النتيجة <b>24 صف</b>:<br><code>SELECT Ssn, Dname FROM EMPLOYEE, DEPARTMENT;</code>')]} />
          ${S('Two tables and no WHERE give the <b>CROSS PRODUCT: all possible tuple combinations</b>, whether the employee works for the department or not.', 'جدولين من غير WHERE يعني <b>CROSS PRODUCT: كل التركيبات الممكنة</b>، سواء الموظف شغال في القسم ده أو لأ.')}
          <${Box} kind="brain">${S('EMPLOYEE (8 rows) and PROJECT (6 rows) with no WHERE: how many?', 'لو EMPLOYEE فيه 8 صفوف و PROJECT فيه 6، ومفيش WHERE: كام صف؟')}<${Reveal} id="r-48">${S('8 × 6 = <b>48</b>.', 'النتيجة <b>48</b> صف: 8 في 6.')}</${Reveal}></${Box}>`, 5),

        page(html`
          <${H2}>${t('The forgotten condition', 'الشرط المنسي')}</${H2}>
          ${S('A student wants the 4 employees of Research and writes:', 'طالب عايز الـ 4 موظفين بتوع Research وكتب:')}
          <${Code} lines=${Q.bad[0]} />
          <${Box} kind="brain">${S('How many rows come back?', 'هيرجع كام صف؟')}
            <${Reveal} id="r-bad">${S('<b>8.</b> WHERE keeps 1 department, and it is combined with <b>every</b> employee. It looks as if everybody works in Research.', 'الإجابة <b>8</b>. الـ WHERE سابت قسم واحد، واتجمع مع <b>كل</b> موظف. فشكلها إن كل الناس شغالة في Research.')}</${Reveal}></${Box}>
          ${W('It is <b>extremely important</b> to specify every selection and join condition. If one is overlooked, <b>incorrect and very large relations</b> may result.', 'مهم <b>جدًا</b> تكتب كل شروط الاختيار والربط. لو نسيت واحد هتطلع <b>نتيجة غلط وكبيرة جدًا</b>.')}
          <${Hand} red=${true}>${t('SQL gives no error: only wrong rows', 'مفيش error هيطلع، بس الصفوف غلط')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('The asterisk *', 'النجمة *')}</${H2}>
          ${S('It retrieves <b>all the attribute values</b> of the selected tuples, without listing the names.', 'بتجيب <b>كل قيم الأعمدة</b> للصفوف المختارة، من غير ما تكتب الأسماء.')}
          <${Code} lines=${Q.q1c[0]} />
          ${S('<b>Q1C</b>: all 10 columns of Smith, Wong, Narayan and English.', 'دي <b>Q1C</b>: الـ 10 أعمدة كلهم لـ 4 موظفين: <bdi dir="ltr">Smith, Wong, Narayan, English</bdi>.')}
          <${TB} cols="50px 1.7fr .7fr .8fr" rows=${[['', t('SELECT * from both tables', 'النجمة مع الجدولين'), t('Rows', 'صفوف'), t('Columns', 'أعمدة')], ['Q1D', t("<code>Dname = 'Research' AND Dno = Dnumber</code>", "<code>Dname = 'Research' AND Dno = Dnumber</code>"), '4', '10 + 4 = 14'], ['Q10A', t('no WHERE', 'من غير WHERE'), '24', '14']]} />
          ${W('The column list cuts <b>columns</b>; WHERE cuts <b>rows</b>. The asterisk does not remove any condition.', 'قايمة الأعمدة بتقلل <b>الأعمدة</b>، والـ WHERE بتقلل <b>الصفوف</b>. النجمة مش بتلغي أي شرط.')}`, 5),

        page(html`
          <${H2}>${t('Duplicates stay, unless you ask', 'التكرار بيفضل، إلا لو طلبت')}</${H2}>
          ${S('<b>SQL does not automatically eliminate duplicate tuples</b> in query results. Three reasons:', 'الـ <b>SQL مش بيشيل الصفوف المتكررة لوحده</b> من النتيجة. لتلات أسباب:')}
          <${OL} items=${A ? ['شيل التكرار <b>عملية مكلفة</b>: ترتيب وبعده حذف.', 'المستخدم ممكن <b>يكون عايز يشوفه</b>.', 'مع الـ <b>aggregate functions</b> غالبًا مش عايزين نشيله.'] : ['Duplicate elimination is an <b>expensive</b> operation: sort, then remove.', 'The user <b>may want to see</b> the duplicates.', 'When an <b>aggregate function</b> is applied, we usually do not want to eliminate them.']} />
          <${TB} cols="1.35fr 58px 1.2fr" rows=${[['Query 11', t('Rows', 'صفوف'), t('Salaries', 'المرتبات')], ['<code>SELECT ALL Salary FROM EMPLOYEE;</code>', String(Q.q11[2].length), Q.q11[2].join(', ')], ['<code>SELECT DISTINCT Salary FROM EMPLOYEE;</code>', String(Q.q11a[2].length), Q.q11a[2].join(', ')]]} />
          ${S('With neither word it is the same as <b>ALL</b>. The slide calls both "Q11"; the second is Q11A ‡.', 'لو ما كتبتش ولا كلمة يبقى كأنها <b>ALL</b>. السلايد مسمية الاتنين Q11، والتانية هي Q11A ‡.')}`, 6),

        page(html`
          <${Box} kind="exam">${mq('x-dist', /retains only one copy of identical tuples/)}</${Box}>
          <${Box} kind="brain">${S('On COMPANY: <code>SELECT DISTINCT Dno FROM EMPLOYEE;</code> How many rows?', 'على COMPANY، الجملة دي بترجع كام صف؟<br><code>SELECT DISTINCT Dno FROM EMPLOYEE;</code>')}<${Reveal} id="r-dno">${S('<b>3</b>: the values 5, 4 and 1, once each.', 'الإجابة <b>3</b>: القيم 5 و 4 و 1، كل واحدة مرة.')}</${Reveal}></${Box}>`, 6),

        page(html`
          <${H2}>${t('Two results in one: set operations', 'نتيجتين في واحدة')}</${H2}>
          <${UL} items=${A ? ['الـ <b>UNION</b>: اللي في الأولى أو التانية.', 'الـ <b>EXCEPT</b>: الفرق، اللي في الأولى ومش في التانية.', 'الـ <b>INTERSECT</b>: اللي في الاتنين.'] : ['<b>UNION</b>: what is in the first or in the second.', '<b>EXCEPT</b>: the difference, in the first and not in the second.', '<b>INTERSECT</b>: what is in both.']} />
          ${S('The results are <b>sets</b>: duplicates are eliminated. The two queries must be <b>union compatible</b>: the same attributes in the same order.', 'النتيجة <b>set</b> يعني من غير تكرار. ولازم الاتنين يبقوا <b>union compatible</b>: نفس الأعمدة بنفس الترتيب.')}
          ${S('With <b>ALL</b> (UNION ALL, EXCEPT ALL, INTERSECT ALL) they are <b>multiset operations</b>: duplicates are kept.', 'مع كلمة <b>ALL</b> بعد أي واحدة بتبقى <b>multiset operation</b>، يعني التكرار بيفضل.')}
          <${TB} cols="1fr 1.35fr 1fr" rows=${[['R, S', t('with ALL', 'مع ALL'), t('without', 'من غيرها')], ['UNION', 'a1, a1, a2, a2, a2, a3, a4, a5', 'a1, a2, a3, a4, a5'], ['EXCEPT', 'a2, a3', 'a3'], ['INTERSECT', 'a1, a2', 'a1, a2']]} />
          ${S('R = (a1, a2, a2, a3) and S = (a1, a2, a4, a5): Figure 4.5 of the book.', 'المثال من رسمة 4.5 في الكتاب:<span class="ltr">R = (a1, a2, a2, a3), S = (a1, a2, a4, a5)</span>')}`, 6),

        page(html`<${Fig} name="db-set-ops" head=${t('Try the six operations', 'جرّب الست عمليات')} />`, 6),

        page(html`
          <${H2}>${t('Query 4: worker OR manager', 'سؤال 4: شغال أو مدير')}</${H2}>
          ${Qn("Make a list of all project numbers for projects that involve an employee whose last name is 'Smith', either as a worker or as a manager of the department that controls the project.")}
          <${Code} lines=${Q.q4a[0]} />
          ${S('<b>Q4A</b> gives <b>1 and 2</b>. First part: where Smith is the manager (none). Second part: where Smith works (1, 2). For <b>Wong</b> they give 1, 2, 3 and 2, 3, 10, 20; the UNION is 1, 2, 3, 10, 20: the shared 2 and 3 appear once.', 'النتيجة <b>1 و 2</b>. الجزء الأول: المشاريع اللي Smith مدير قسمها (مفيش). والتاني: اللي شغال فيها (1 و 2). ومع <b>Wong</b> بيبقوا 1 و 2 و 3، وبعدها 2 و 3 و 10 و 20، والاتحاد خمسة أرقام: 2 و 3 المشتركين ظهروا مرة واحدة.')}`, 6),

        page(html`
          <${H2}>${t('LIKE: part of a text', 'الـ LIKE: حتة من النص')}</${H2}>
          <${Two} a=${['%', t('replaces an arbitrary number of <b>zero or more</b> characters', 'مكان أي عدد حروف، <b>صفر أو أكتر</b>')]} b=${['_', t('the underscore replaces <b>a single</b> character', 'الـ underscore مكان <b>حرف واحد</b> بالظبط')]} />
          ${Qn('Query 12. Retrieve all employees whose address is in Nasr_City.')}
          <${Code} lines=${Q.nas[0]} />
          ${S('It finds addresses that <b>end</b> with a space and Nasr_City. In our data nobody lives there: 0 rows.', 'بتدور على عنوان <b>آخره</b> مسافة وبعدها Nasr_City. في بياناتنا محدش ساكن هناك: صفر صفوف.')}
          ${W("The _ in Nasr_City is itself a wildcard, so \"Nasr City\" matches too ‡. For a real underscore write an escape character and name it: <code>LIKE '% Nasr\\_City' ESCAPE '\\'</code>", "الـ _ اللي جوه Nasr_City هي نفسها wildcard، فـ \"Nasr City\" هتطابق كمان ‡. لو عايز underscore حقيقية حط قبلها escape character وعرّفه: <code>LIKE '% Nasr\\_City' ESCAPE '\\'</code>")}
          ${S("The book's example: <code>'AB\\_CD\\%EF' ESCAPE '\\'</code> stands for AB_CD%EF.", "مثال الكتاب: <code>'AB\\_CD\\%EF' ESCAPE '\\'</code> معناها النص <code>AB_CD%EF</code>.")}`, 7),

        page(html`
          <${H2}>${t('Every space counts', 'كل مسافة بتفرق')}</${H2}>
          <${Run} id="hou" />
          ${S("The addresses are stored with a space after the comma. The book prints <code>'%Houston,TX%'</code> without it, and that matches <b>nothing</b> here ‡.", "العناوين متخزنة بمسافة بعد الفاصلة. الكتاب كاتبها من غير مسافة <code>'%Houston,TX%'</code> ودي <b>مش بتطابق حاجة</b> هنا ‡.")}
          <${H3}>${t('Two more text tricks', 'حاجتين كمان في النصوص')}</${H3}>
          <${UL} items=${A ? ["لو النص فيه apostrophe اكتبها <b>مرتين</b>: <code>'O''Brien'</code>", 'العلامة <code>||</code> بتلزق نصين في بعض.'] : ["An apostrophe inside a string is written as <b>two</b> consecutive apostrophes: <code>'O''Brien'</code>", 'The operator <code>||</code> joins two strings.']} />`, 7),

        page(html`
          <${H2}>${t('Born during the 1950s', 'اتولدوا في الخمسينات')}</${H2}>
          ${S('A date is written YYYY-MM-DD: 10 characters. For 195x the <b>third</b> character must be 5.', 'التاريخ مكتوب <bdi dir="ltr">YYYY-MM-DD</bdi>، يعني 10 حروف. وعشان يبقى في الخمسينات الحرف <b>التالت</b> لازم 5.')}
          <${Run} id="y50" />
          <${Hand}>${t('2 underscores + 5 + 7 underscores = 10', 'اتنين _ وبعدهم 5 وبعدهم سبعة _ يبقوا 10')}</${Hand}>
          ${W('The slide prints spaces between the underscores to make them countable. The real pattern has <b>no spaces</b> ‡.', 'السلايد حاطة مسافات بين الـ underscores عشان تتعد. الـ pattern الحقيقي <b>من غير مسافات</b> ‡.')}`, 7),

        page(html`
          <${Box} kind="exam">${mq('x-50s', /born during the 1950s/)}</${Box}>
          <${Box} kind="brain">${S("Which first names satisfy <code>Fname LIKE 'J____'</code>, J and four underscores?", "أنهي أسماء بتحقق الشرط ده؟ J وبعدها 4 underscores:<br><code>Fname LIKE 'J____'</code>")}<${Reveal} id="r-j4">${S('<b>Joyce</b> and <b>James</b>: J and exactly four more characters. John is too short, Jennifer too long.', 'الاسمين <b>Joyce</b> و <b>James</b>: حرف J وبعده 4 بالظبط. أما John قصير و Jennifer طويل.')}</${Reveal}></${Box}>`, 7),

        page(html`<${Fig} name="db-like-test" head=${t('Write your own pattern', 'اكتب pattern بنفسك')} />`, 7),

        page(html`
          <${H2}>${t('Arithmetic in SELECT: Query 13', 'حسابات جوه الـ SELECT')}</${H2}>
          ${Qn("Show the resulting salaries if every employee working on the 'ProductX' project is given a 10 percent raise.")}
          <${Run} id="q13" />
          ${S('<code>+ - * /</code> work on numeric values and attributes. <code>AS</code> names the computed column.', 'العمليات <code>+ - * /</code> بتشتغل على القيم والأعمدة الرقمية. والـ <code>AS</code> بتسمي العمود المحسوب.')}
          ${W('This only <b>shows</b> new salaries. The table does not change: that is the job of UPDATE.', 'دي <b>بتعرض</b> المرتبات الجديدة بس، والجدول زي ما هو. اللي بيغيره هو UPDATE.')}`, 7),

        page(html`
          <${H2}>${t('BETWEEN includes both ends', 'الـ BETWEEN بتشمل الطرفين')}</${H2}>
          ${Qn('Query 14. Retrieve all employees in department 5 whose salary is between $30,000 and $40,000.')}
          <${Run} id="q14" />
          ${S('The book writes <code>SELECT *</code>. The condition is the same as', 'الكتاب كاتبها <code>SELECT *</code>. والشرط ده هو نفسه:')}
          <${Code} lines=${['(Salary >= 30000) AND', '(Salary <= 40000)']} />`, 7),

        page(html`
          <${H2}>${t('ORDER BY: the last clause', 'الـ ORDER BY: آخر حاجة')}</${H2}>
          ${S('It orders the tuples in the result by one or more attributes. <b>DESC</b> = descending, <b>ASC</b> = ascending. <b>The default is ascending.</b>', 'بترتب صفوف النتيجة بعمود أو أكتر. <b>DESC</b> يعني تنازلي و <b>ASC</b> تصاعدي، و<b>الأصلي تصاعدي</b>.')}
          <${Run} id="ord" hot=${(r, c) => c === 1} />
          ${S('First by Dno, largest first. Lname orders only the rows with the <b>same</b> Dno. In <code>ORDER BY Dno DESC, Lname</code> only Dno is descending.', 'الأول برقم القسم من الكبير. والاسم بيرتب بس الصفوف اللي ليها <b>نفس</b> القسم. ولو كتبت <code>ORDER BY Dno DESC, Lname</code> يبقى Dno بس اللي تنازلي.')}`, 8),

        page(html`<${Fig} name="db-order-play" head=${t('Change the keys and the direction', 'غيّر الأعمدة والاتجاه')} />`, 8),

        page(html`
          <${H2}>${t('Query 15: four tables, ordered', 'سؤال 15: أربع جداول بترتيب')}</${H2}>
          ${Qn('A list of employees and the projects they are working on, ordered by department and, within each department, alphabetically by last name, then first name.')}
          <${Code} lines=${Q.q15[0]} />
          ${S(`<b>${Q.q15[2].length} rows</b>: Administration first (Jabbar, Wallace, Zelaya, two projects each), then Headquarters (Borg), then Research (English, Narayan, Smith, Wong).`, `النتيجة <b>${Q.q15[2].length} صف</b>: الأول Administration، وبعده Headquarters، وبعده Research، وجوه كل قسم الأسماء من A لـ Z.`)}
          ${S('The slide writes <code>D.Dname DESC, E.Lname ASC, E.Fname ASC</code>: Research first, names still A to Z.', 'السلايد كاتبة <code>D.Dname DESC, E.Lname ASC, E.Fname ASC</code> فبييجي Research الأول، والأسماء برضه من A لـ Z.')}`, 8),

        page(html`
          <${H2}>${t('Lab 3: the table doctor', 'معمل 3: جدول doctor')}</${H2}>
          <${Res} id="doc" cap=${t('email (aa@a for all) is not shown', 'عمود الـ email مش ظاهر، وقيمته aa@a للكل')} />
          ${S('<code>select * from doctor</code> shows it all. <code>select city from doctor</code> gives giza <b>twice</b>: there is no DISTINCT.', 'كلمة <code>select city</code> بتجيب giza <b>مرتين</b> لأن مفيش DISTINCT.')}
          <${H3}>${t('WHERE filters records', 'الـ WHERE فلتر')}</${H3}>
          ${S('It extracts only the records that fulfil a specified condition. (The lab writes <code>select *</code>.)', 'بتطلع السجلات اللي بتحقق الشرط بس. والمعمل كاتب <code>select *</code> بدلها.')}
          <${Run} id="giz" />
`, 9),

        page(html`
          <${H2}>${t('AND, OR, IN, NOT, <>', 'الشروط: AND و OR و IN و NOT')}</${H2}>
          <${TB} cols="1.75fr .75fr" rows=${[['where ...', t('ids', 'الأرقام')], ["<code>city = 'giza' and salary = 3000</code>", '3'], ["<code>city = 'giza' or city = 'alex'</code>", '1, 3, 6'], ["<code>city in ('giza', 'benha')</code>", '2, 3, 6'], ["<code>not city = 'giza'</code>", '1, 2, 4, 5'], ['<code>id &lt;&gt; 1</code>', '2, 3, 4, 5, 6']]} />
          ${S('<b>AND</b>: both true. <b>OR</b>: at least one true. <b>IN</b>: one of a list, a short way to write several ORs on one column. <b>NOT</b> reverses the condition.', 'الـ <b>AND</b>: الاتنين صح. الـ <b>OR</b>: واحد على الأقل صح. الـ <b>IN</b>: واحدة من قايمة، وهي اختصار لكذا OR على نفس العمود. والـ <b>NOT</b> بتعكس الشرط.')}
          ${W("<code>city = 'giza' or 'alex'</code> is <b>wrong</b>: repeat the column name. When AND and OR are mixed, AND is evaluated <b>first</b>, so use parentheses ‡.", "الشكل ده <b>غلط</b>: <code>city = 'giza' or 'alex'</code> لازم تكرر اسم العمود. ولو خلطت AND و OR، الـ AND بتتحسب <b>الأول</b>، فحط أقواس ‡.")}`, 9),

        page(html`
          <${Box} kind="exam">${mq('x-not', /where not city='giza'/)}</${Box}>
          <${Box} kind="brain">${S('COMPANY: <code>Dno = 4 OR Dno = 5 AND Salary &gt; 30000</code>. How many employees?', 'على COMPANY، كام موظف يحقق الشرط ده؟<br><code>Dno = 4 OR Dno = 5 AND Salary &gt; 30000</code>')}<${Reveal} id="r-mix">${S('<b>5</b>: all three of department 4, plus Wong and Narayan.', 'الإجابة <b>5</b>: التلاتة بتوع قسم 4 كلهم، ومعاهم Wong و Narayan.')}</${Reveal}></${Box}>`, 9),

        page(html`
          <${Box} kind="exam">${mq('x-in', /where city in\(/)}</${Box}>
          <${Hand}>${t('IN = several ORs on the same column', 'الـ IN يعني كذا OR على نفس العمود')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('Sort it, or take the first three', 'رتّبها، أو خد أول تلاتة')}</${H2}>
          <${TB} cols="1.15fr 1fr" rows=${[[t('Statement', 'الجملة'), t('Cities', 'المدن بالترتيب')], ['<code>select * from doctor order by city</code>', 'alex, benha, giza, giza, sinai, suez'], ['<code>select * from doctor order by city desc</code>', 'suez, sinai, giza, giza, benha, alex']]} />
          <${H3}>TOP</${H3}>
          <${Code} lines=${['select top 3 * from doctor']} />
          ${S('Only the first 3 rows: ids 1, 2, 3.', 'أول 3 صفوف بس: 1 و 2 و 3.')}
          ${W('TOP is <b>SQL Server</b> syntax. MySQL writes <code>select * from doctor limit 3</code> ‡.', 'الـ TOP بتاعة <b>SQL Server</b>. في MySQL بنكتب <code>select * from doctor limit 3</code> ‡.')}`, 9),

        page(html`
          <${H2}>${t('Changing the data: INSERT', 'نغيّر البيانات: INSERT')}</${H2}>
          ${S('Three commands modify the database: <b>INSERT, DELETE and UPDATE</b>.', 'تلات أوامر بتغير البيانات:<span class="ltr"><b>INSERT, DELETE, UPDATE</b></span>')}
          <${Def}>${X('<b>INSERT</b> in its simplest form <b>adds a single tuple to a relation</b>: specify the relation name and a list of values for the tuple.', 'الـ <b>INSERT</b> في أبسط شكل <b>بيضيف tuple واحد للجدول</b>: اسم الجدول وبعده قايمة القيم.')}</${Def}>
          <${H3}>${t('Way 1: all columns, no names', 'الطريقة الأولى: كل الأعمدة من غير أسماء')}</${H3}>
          <${Code} lines=${['INSERT INTO EMPLOYEE', "VALUES ('Richard', 'K', 'Marini',", "        '653298653', '1962-12-30',", "        '98 Oak Forest, Katy, TX',", "        'M', 37000, '653298653', 4);"]} />
          ${W('One value for <b>each</b> column, in the <b>same order as in CREATE TABLE</b>.', 'قيمة <b>لكل</b> عمود، وبنفس <b>ترتيب CREATE TABLE</b>.')}
          <${Hand}>${t('this is U1 of the slides: 10 columns, 10 values', 'دي U1 في السلايد: 10 أعمدة و 10 قيم')}</${Hand}>`, 10),

        page(html`
          <${H3}>${t('Way 2: name the columns you know', 'الطريقة التانية: اكتب الأعمدة اللي تعرفها')}</${H3}>
          <${Code} lines=${['INSERT INTO EMPLOYEE', '  (Fname, Lname, Dno, Ssn)', "VALUES ('Richard', 'Marini',", "        4, '653298653');"]} />
          ${S('<b>U1A</b>. The values follow the order of the names <b>you</b> wrote. Useful when only a few values are known.', 'دي <b>U1A</b>. القيم بترتيب الأسماء اللي <b>إنت</b> كتبتها. مفيدة لما تعرف كام قيمة بس.')}
          <${Box} kind="brain">${S('What is in the other six columns of Richard?', 'طب الست أعمدة التانية فيها إيه؟')}<${Reveal} id="r-nul">${S('Their <b>DEFAULT</b>, or <b>NULL</b>. Here NULL in Minit, Bdate, Address, Sex, Salary and Super_ssn. So a NOT NULL attribute with no default <b>must</b> be given a value.', 'فيها الـ <b>DEFAULT</b> أو <b>NULL</b>. هنا NULL في الستة كلهم. عشان كده أي عمود NOT NULL ومالوش default <b>لازم</b> تديله قيمة.')}</${Reveal}></${Box}>
          <${Dumb} qa=${A ? [['أكتب أنهي طريقة في الامتحان؟', 'لو القيم على قد الأعمدة وبالترتيب، الأولى. لو أقل، اكتب أسماء الأعمدة.']] : [['Which way in the exam?', 'As many values as columns, in order: way 1. Fewer values: write the column list.']]} />`, 10),

        page(html`
          <${H2}>${t('The DBMS can say no', 'الـ DBMS ممكن يرفض')}</${H2}>
          ${S('It rejects an INSERT that <b>breaks a constraint</b> (book):', 'أي INSERT <b>بيكسر constraint</b> بيترفض (من الكتاب):')}
          <${TB} cols="44px 1.5fr 1.3fr" rows=${[['', t('Columns and values', 'الأعمدة والقيم'), t('Why not', 'اترفض ليه')], ['U2', "<code>(Fname, Lname, Ssn, Dno)</code> <code>('Robert', 'Hatcher', '980760540', 2)</code>", t('No department has Dnumber 2: <b>referential integrity</b>.', 'مفيش قسم رقم 2: <b>referential integrity</b>.')], ['U2A', "<code>(Fname, Lname, Dno)</code> <code>('Robert', 'Hatcher', 5)</code>", t('No Ssn, and the <b>primary key</b> cannot be NULL.', 'مفيش Ssn، والـ <b>primary key</b> ما ينفعش NULL.')]]} />
          ${S('The book prints the label of U2 as U3 by mistake ‡.', 'الكتاب كاتب اسم U2 غلط: U3 ‡.')}
          <${Hand}>${t('foreign key: the value must exist. Primary key: never NULL', 'الـ foreign key قيمته لازم موجودة، والـ primary key عمره ما يبقى NULL')}</${Hand}>`, 10),

        page(html`
          <${H2}>${t('Many rows at once', 'صفوف كتير مرة واحدة')}</${H2}>
          <${Code} lines=${['INSERT INTO DEPT_LOCATIONS', "VALUES (1, 'Cairo'), (4, 'Giza');"]} />
          ${S('Each tuple in its own parentheses, commas between them. Or insert <b>the result of a query</b>. U3A creates WORKS_ON_INFO(Emp_name, Proj_name, Hours_per_week); U3B loads it with a SELECT in place of VALUES:', 'كل صف بين قوسين وبينهم فاصلة. أو ضيف <b>نتيجة query</b>: الأول U3A بتعمل جدول WORKS_ON_INFO بتلات أعمدة، وبعدها U3B بتملاه بـ SELECT بدل VALUES:')}
          <${Code} lines=${['INSERT INTO WORKS_ON_INFO', '  (Emp_name, Proj_name,', '   Hours_per_week)', 'SELECT E.Lname, P.Pname, W.Hours', 'FROM PROJECT P, WORKS_ON W,', '     EMPLOYEE E', 'WHERE P.Pnumber = W.Pno', '  AND W.Essn = E.Ssn;']} />
          ${W('16 rows go in, but it is a <b>copy</b>: later changes in EMPLOYEE do not reach it. A view (Chapter 7) stays up to date.', 'هيدخل 16 صف، بس دي <b>نسخة</b>: لو EMPLOYEE اتغير بعدها هي مش هتتغير. الـ view (الفصل 7) بتفضل محدثة.')}`, 10),

        page(html`
          <${H2}>${t('Lab 3 adds two rows', 'المعمل بيضيف صفين')}</${H2}>
          <${Code} lines=${['insert into doctor', "values (7, 'abdulrhman', '010',", "        'a@sabra', 'giza', 5000);", '', 'insert into doctor (id, name, city)', "values (8, 'mona', 'giza');"]} />
          ${S('Row 8 has NULL in phone, email and salary. The lab slide forgets the table name after <code>insert into</code> ‡.', 'الصف 8 فيه NULL في التليفون والإيميل والمرتب. وسلايد المعمل ناسية اسم الجدول بعد <code>insert into</code> ‡.')}
          <${H3}>${t('Exam habits', 'عادات للامتحان')}</${H3}>
          <${UL} items=${A ? ['النص بين علامات تنصيص <b>مفردة</b>.', "التليفون والـ SSN <b>نص</b>، عشان الصفر الأول ما يضيعش: <code>'01033344455'</code>", 'القيم أقل من الأعمدة؟ اكتب <b>أسماء الأعمدة</b>.', 'الـ INSERT <b>عمره ما بيضيف عمود</b>. دي ALTER TABLE.'] : ['Text in <b>single</b> quotes.', "Phone and SSN as <b>text</b>, so a leading zero is not lost: <code>'01033344455'</code>", 'Fewer values than columns? Write the <b>column list</b>.', 'INSERT <b>never adds a column</b>: that is ALTER TABLE ... ADD.']} />`, 10),

        page(html`
          <${H2}>${t('INSERT in the midterms', 'الـ INSERT في الميدتيرم')}</${H2}>
          <${Ex} id="w-test" from=${t('Midterm 2020/2021, Model A', 'ميدتيرم 2020/2021 نموذج A')} q="Insert new project which its name is test, location is cairo, and code is 7." lines=${['INSERT INTO PROJECTS', "VALUES ('7', 'test', 'cairo');"]} en="The columns are Code, Name, Location, so the <b>order</b> is not the order of the question. The model answer uses double quotes; standard SQL and SQL Server use single quotes." ar="الأعمدة بالترتيب:<span class='ltr'>Code, Name, Location</span>فالقيم <b>مش</b> بترتيب السؤال. والتنصيص الصح <b>مفرد</b>، مش مزدوج زي الإجابة النموذجية." />
          <${Ex} id="w-kordy" from=${t('Midterm 2020/2021, Model B', 'ميدتيرم 2020/2021 نموذج B')} q='Insert new employee where his first name is "aly", address is "4 Kordy st.", department code is 2, and ssn is 15.' lines=${['INSERT INTO EMPLOYEE', "VALUES ('15', 'aly', NULL,", "        '4 Kordy st.', '2');"]} en="The last name is not given: write NULL in its place to keep the order." ar="مفيش اسم أخير: اكتب NULL مكانه." />`, 10),

        page(html`
          <${H2}>${t('Who is 305?', 'مين 305؟')}</${H2}>
          <${Ex} id="w-305a" from=${t('Final 2024/2025 (Bank)', 'فاينل 2024/2025 (البنك)')} q="Add the values (305, nasr-city, r abas street, 1) to customer table." lines=${['INSERT INTO CUSTOMER', '  (SSN, Name, Address, Phone)', "VALUES ('305', 'nasr-city',", "        'r abas street', '1');"]} en="The paper does not say which value belongs to which column, so write the column list." ar="الورقة ما قالتش أنهي قيمة لأنهي عمود، فاكتب أسماء الأعمدة." />
          <${Ex} id="w-305b" from=${t('Final 2021/2022 (Bank)', 'فاينل 2021/2022 (البنك)')} q="Add the values (305, nasr-city, 4 abas street) to customer table." lines=${['INSERT INTO CUSTOMER', '  (SSN, Name, Address)', "VALUES ('305', 'nasr-city',", "        '4 abas street');"]} en="4 columns, 3 values: the column list is <b>necessary</b>, and Phone becomes NULL." ar="هنا 4 أعمدة و 3 قيم: أسماء الأعمدة <b>إجبارية</b>، والتليفون هيبقى NULL." />`, 10),

        page(html`
          <${Ex} id="w-305c" from=${t('Final 2022/2023, second term (college)', 'فاينل 2022/2023 ترم تاني (الكلية)')} q="Add the values (305, Mohamed, Samy, 01033344455) to student table." lines=${['INSERT INTO STUDENT', "VALUES (305, 'Mohamed', 'Samy',", "        '01033344455');"]} en="Four columns, four values, same order. The phone is a string." ar="أربع أعمدة وأربع قيم بنفس الترتيب. والتليفون نص." />
          <${Ex} id="w-pub" from=${t('SQL hints page (library)', 'ورقة الـ SQL hints (المكتبة)')} q="Add the values (305, Pub-Company, Cairo, 01033344455) to the Publisher table." lines=${['INSERT INTO PUBLISHER', "VALUES (305, 'Pub-Company',", "        'Cairo', '01033344455');"]} en="The columns are ID, Name, Address, Phone." ar="الأعمدة بالترتيب:<span class='ltr'>ID, Name, Address, Phone</span>" />`, 10),

        page(html`
          <${Ex} id="w-abas" from=${t('Final 2023/2024 (market)', 'فاينل 2023/2024 (الماركت)')} q='Add a new record for an employee whose name="ahmed abas", address ="4 maadi street", male, id="12345", and birth date="4-12-1980".' lines=${['INSERT INTO EMPLOYEE', '  (SSN, Fname, Lname,', '   Address, Sex, BDate)', "VALUES ('12345', 'ahmed', 'abas',", "        '4 maadi street', 'M',", "        '1980-12-04');"]} en="The full name is split over Fname and Lname. The date is read as 4 December 1980 and written YYYY-MM-DD." ar="الاسم الكامل اتقسم على Fname و Lname. والتاريخ مقري 4 ديسمبر 1980 ومكتوب بشكل SQL." />
          <${Box} kind="pencil">${Qn('Book exercise 4.6.2 (a): insert the new student &lt;"Johnson", 25, 1, "MATH"&gt; into STUDENT.')}
            <${Reveal} id="w-462"><${Code} lines=${['INSERT INTO STUDENT', "VALUES ('Johnson', 25, 1, 'MATH');"]} /></${Reveal}></${Box}>`, 10),

        page(html`
          <${Ex} id="w-cs" from=${t('Midterm 2022/2023 CS123, Model B', 'ميدتيرم 2022/2023 نموذج B')} q='Insert a new department its name is "CS", location is "cairo", and its number is 4.' lines=${['INSERT INTO DEPARTMENT', '  (D_Number, Name)', "VALUES (4, 'CS');", '', 'INSERT INTO DEP_LOCATION', "VALUES (4, 'cairo');"]} en="A department has several locations, so the location is in its <b>own table</b>: two statements." ar="القسم ليه أكتر من مكان، فالمكان في <b>جدول لوحده</b>: يبقى جملتين." />
          <${Ex} id="w-samy" from=${t('Midterm 2022/2023 CS123, Model A', 'ميدتيرم 2022/2023 نموذج A')} q='Add new employee where his name is "samy", address is "4 abas st.", and No. is 415.' lines=${['INSERT INTO EMPLOYEE', '  (Ssn, Fname, Address)', "VALUES ('415', 'samy',", "        '4 abas st.');"]} en="Only three values are known, so the columns are named." ar="معروف 3 قيم بس، فكتبنا أسماء الأعمدة." />`, 10),

        page(html`
          <${H2}>${t('DELETE: whole rows go', 'الـ DELETE: صفوف كاملة بتروح')}</${H2}>
          <${Def}>${X('<b>DELETE removes tuples from a relation.</b> Its WHERE clause <b>selects the tuples to be deleted</b>.', 'الـ <b>DELETE بيمسح tuples من جدول</b>. والـ WHERE <b>بتحدد أنهي tuples</b>.')}</${Def}>
          <${Code} lines=${['DELETE FROM table_name', 'WHERE  condition;']} />
          <${TB} cols="44px 1.7fr 60px" rows=${[['', 'DELETE FROM EMPLOYEE ...', t('Tuples', 'صفوف')], ['U4A', "<code>WHERE Lname = 'Brown';</code>", '0'], ['U4B', "<code>WHERE Ssn = '123456789';</code>", '1'], ['U4C', '<code>WHERE Dno = 5;</code>', '4'], ['U4D', t('no WHERE', 'من غير WHERE'), t('all 8', 'كلهم: 8')]]} />
          ${S('Each one applied alone to our COMPANY state. Zero tuples is <b>not an error</b>.', 'كل واحدة لوحدها على بيانات COMPANY. وصفر صفوف <b>مش error</b>.')}
          ${W('A missing WHERE deletes <b>all tuples</b>, and the table remains as an <b>empty table</b>. To remove the definition too: <code>DROP TABLE</code>.', 'لو نسيت WHERE هتمسح <b>كل الصفوف</b>، والجدول هيفضل موجود <b>فاضي</b>. عشان تشيل الجدول نفسه: <code>DROP TABLE</code>.')}`, 11),

        page(html`
          <${H2}>${t('Four rules of DELETE', 'أربع قواعد للـ DELETE')}</${H2}>
          <${OL} items=${A ? ['المسح من <b>جدول واحد بس</b> في المرة.', 'المسح ممكن <b>ينتشر</b> لجداول تانية لو فيه referential triggered action زي ON DELETE CASCADE.', 'من غير action الـ DBMS بيرفض U4B، لأن WORKS_ON فيه صفوف للموظف ده ‡.', '<b>مفيش قايمة أعمدة</b> بعد DELETE. عايز تفضي قيمة؟ <code>UPDATE ... SET col = NULL</code>. عايز تشيل عمود؟ <code>ALTER TABLE ... DROP COLUMN</code>.'] : ['Tuples are deleted from <b>only one table</b> at a time.', 'The deletion may <b>propagate</b> to other relations if a referential triggered action (such as ON DELETE CASCADE) is specified.', 'Without such an action the DBMS refuses U4B, because WORKS_ON still has rows of that employee ‡.', '<b>No column list</b> after DELETE. To empty one value: <code>UPDATE ... SET col = NULL</code>. To remove a column: <code>ALTER TABLE ... DROP COLUMN</code>.']} />
          <${H3}>${t('Lab 3', 'معمل 3')}</${H3}>
          ${S('<code>delete from doctor</code> deletes all records. Another slide shows the table without rows 7 and 8 but not the statement; one that does it: <code>delete from doctor where id in (7, 8)</code> ‡.', 'الجملة <code>delete from doctor</code> بتمسح كل السجلات. وفيه سلايد بتوري الجدول من غير 7 و 8 ومش كاتبة الأمر، وده أمر يعملها ‡:<br><code>delete from doctor where id in (7, 8)</code>')}`, 11),

        page(html`
          <${Box} kind="exam">${mq('x-del', /^Delete the record for the student/)}</${Box}>`, 11),

        page(html`
          <${Fireside} sub=${t('Tonight: DELETE and DROP on who is more dangerous', 'الليلة: مين الأخطر، DELETE ولا DROP؟')} />
          <${Chat} names=${['DELETE', 'DROP']} lines=${A ? [[0, 'أنا بشيل صفوف. ومعايا WHERE فبختار.'], [1, 'أنا بشيل الجدول كله، بالتعريف بتاعه.'], [0, 'حتى لو نسيوا WHERE معايا، الجدول بيفضل فاضي، وتقدر تعمل INSERT فيه.'], [1, 'بعدي أنا محتاج CREATE TABLE من الأول.'], [0, 'أنا DML، بشتغل على البيانات.'], [1, 'وأنا DDL، بشتغل على الهيكل.']] : [[0, 'I remove rows. And with WHERE I choose which.'], [1, 'I remove the whole table, definition included.'], [0, 'Even when they forget my WHERE, an empty table stays, ready for INSERT.'], [1, 'After me you start again with CREATE TABLE.'], [0, 'I am DML: I work on the data.'], [1, 'And I am DDL: I work on the structure.']]} />
          <${Box} kind="brain">${S('What is left after <code>DELETE FROM EMPLOYEE;</code> succeeds? And after <code>DROP TABLE EMPLOYEE;</code>?', 'إيه اللي بيفضل بعد <code>DELETE FROM EMPLOYEE;</code>؟ وبعد <code>DROP TABLE EMPLOYEE;</code>؟')}<${Reveal} id="r-left">${S('An <b>empty table</b>: no rows, but the definition is still there. After DROP: <b>nothing</b>, the definition is gone too.', 'بعد الأول <b>جدول فاضي</b> وتعريفه موجود. وبعد DROP <b>مفيش حاجة</b>، حتى التعريف راح.')}</${Reveal}></${Box}>
          <${Hand}>${t('DELETE empties the table, DROP removes it', 'الـ DELETE بتفضي الجدول، والـ DROP بتشيله')}</${Hand}>`, 11),

        page(html`
          <${H2}>${t('UPDATE: same row, new values', 'الـ UPDATE: نفس الصف بقيم جديدة')}</${H2}>
          <${Def}>${X('<b>UPDATE modifies attribute values of one or more selected tuples.</b> WHERE selects the tuples; <b>SET</b> specifies the attributes to be modified and their new values.', 'الـ <b>UPDATE بيعدل قيم أعمدة في tuple واحد أو أكتر</b>. الـ WHERE بتختار الصفوف، والـ <b>SET</b> بتحدد الأعمدة وقيمها الجديدة.')}</${Def}>
          ${Qn("U5. Change the location and controlling department number of project number 10 to 'Bellaire' and 5.")}
          <${Code} lines=${['UPDATE PROJECT', "SET Plocation = 'Bellaire', Dnum = 5", 'WHERE Pnumber = 10;']} />
          <${Res} cols=${[t('Project 10', 'مشروع 10'), 'Pnumber', 'Plocation', 'Dnum']} rows=${[[t('before', 'قبل'), 10, 'Stafford', 4], [t('after', 'بعد'), 10, 'Bellaire', 5]]} hot=${(r, c) => r === 1 && c > 1} />
          ${W('Two columns in one SET are separated by a <b>comma, not AND</b>.', 'بين العمودين في SET <b>فاصلة، مش AND</b>.')}`, 12),

        page(html`
          <${H2}>${t('Old value on the right', 'القيمة القديمة على اليمين')}</${H2}>
          ${Qn("U6. Give all employees in the 'Research' department (number 5) a 10 percent raise.")}
          <${Code} lines=${['UPDATE EMPLOYEE', 'SET Salary = Salary * 1.1', 'WHERE Dno = 5;']} />
          <${Res} cols=${['Lname', t('before', 'قبل'), t('after', 'بعد')]} rows=${Q.emp[2].filter(r => r[4] === 5).map(r => [r[0], r[2], Math.round(r[2] * 1.1)])} hot=${(r, c) => c === 2} />
          ${S('The Salary on the <b>right</b> of = is the old value; the one on the <b>left</b> is the new value.', 'الـ Salary اللي على <b>يمين</b> علامة = هو القديم، واللي على <b>شمالها</b> هو الجديد.')}
          <${Hand}>${t('compare Query 13: SELECT showed it, UPDATE stores it', 'قارن بـ Query 13: الـ SELECT عرضت، والـ UPDATE بتخزّن')}</${Hand}>`, 12),

        page(html`
          <${H2}>${t('More about UPDATE', 'كمان عن الـ UPDATE')}</${H2}>
          <${UL} items=${A ? ['من غير WHERE <b>كل</b> الصفوف بتتعدل ‡.', 'ينفع القيمة الجديدة تبقى <code>NULL</code> أو <code>DEFAULT</code>.', 'كل UPDATE <b>لجدول واحد</b>. عايز كذا جدول؟ اكتب كذا أمر.', 'تعديل primary key ممكن ينتشر للـ foreign keys لو محدد ON UPDATE CASCADE.'] : ['A missing WHERE updates <b>every</b> tuple of the table ‡.', 'The new value may be <code>NULL</code> or <code>DEFAULT</code>.', 'Each UPDATE refers to <b>a single relation only</b>. Several relations: several commands.', 'Updating a primary key may propagate to the foreign keys that refer to it, if ON UPDATE CASCADE is specified.']} />
          <${H3}>${t('Lab 3', 'معمل 3')}</${H3}>
          <${Code} lines=${['update doctor', "set city = 'cairo', salary = 5000", "where id = 8 and name = 'mona';"]} />
          ${S('Its phone and email are still NULL.', 'والتليفون والإيميل لسه NULL.')}
          <${Box} kind="brain">${S('The phone of doctor 3 was cancelled, but the row must stay. Which command?', 'تليفون دكتور 3 اتلغى، بس الصف لازم يفضل. أنهي أمر؟')}<${Reveal} id="r-ph3"><${Code} lines=${['UPDATE doctor', 'SET phone = NULL', 'WHERE id = 3;']} /></${Reveal}></${Box}>`, 12),

        page(html`
          <${Box} kind="exam">${mq('x-upd', /^Change the class of student/)}</${Box}>`, 12),

        page(html`<${Fig} name="db-live-table" head=${t('Guess first, then run', 'خمّن الأول وبعدين شغّل')} />`, 12),

        page(html`
          <${H2}>${t('Which command?', 'أنهي أمر؟')}</${H2}>
          <${TB} cols="1.1fr 84px 1.5fr" rows=${[[t('The question says', 'السؤال بيقول'), t('Command', 'الأمر'), t('Form', 'الشكل')], [t('Retrieve / list', 'كلمة Retrieve أو List'), 'SELECT', '<code>SELECT ... FROM ... WHERE ...</code>'], [t('Add values, a record, a new row', 'بيضيف قيم أو سجل أو صف'), 'INSERT', '<code>INSERT INTO t VALUES (...)</code>'], [t('Add a column, an attribute', 'بيضيف عمود أو attribute'), 'ALTER', '<code>ALTER TABLE t ADD col type</code>'], [t('Delete a row, a record', 'بيمسح صف أو سجل'), 'DELETE', '<code>DELETE FROM t WHERE ...</code>'], [t('Delete a column', 'بيمسح عمود'), 'ALTER', '<code>ALTER TABLE t DROP COLUMN col</code>'], [t('Change a value', 'بيغير قيمة'), 'UPDATE', '<code>UPDATE t SET col = v WHERE ...</code>'], [t('Delete the whole table', 'بيمسح الجدول كله'), 'DROP', '<code>DROP TABLE t</code>']]} />
          ${W('<b>"Add" is the trap word.</b> Values or a record: INSERT. An attribute or column: ALTER TABLE ... ADD (Chapter 5).', '<b>كلمة Add هي الفخ.</b> بيضيف قيم أو سجل: INSERT. بيضيف attribute أو عمود: ALTER TABLE (الفصل 5).')}`, 13),

        page(html`
          <${H2}>${t('Sort the requests', 'وزّع الطلبات')}</${H2}>
          <${Sort} id="s-cmd" bins=${[['INS', 'INSERT'], ['UPD', 'UPDATE'], ['DEL', 'DELETE'], ['ALT', 'ALTER TABLE']]} items=${[[t('Add new employee samy', 'ضيف موظف جديد اسمه samy'), 0], [t('Add a new attribute "EMail"', 'ضيف attribute جديد اسمه EMail'), 3], [t('Change the class of Smith to 2', 'خلّي الـ class بتاع Smith بـ 2'), 1], [t('Remove the record of student 17', 'امسح سجل الطالب رقم 17'), 2], [t('Remove the column Phone', 'شيل العمود Phone'), 3], [t('Empty the phone of doctor 3', 'فضّي تليفون دكتور 3'), 1]]} />
          <${H3}>${t('DDL or DML?', 'هل هو DDL ولا DML؟')}</${H3}>
          ${S('<b>DDL</b> (CREATE, ALTER, DROP) works on the structure: the word <b>TABLE</b> comes before the name, <code>ALTER TABLE EMPLOYEE</code>. <b>DML</b> (SELECT, INSERT, UPDATE, DELETE) works on the rows: the name comes directly, <code>DELETE FROM EMPLOYEE</code>.', 'الـ <b>DDL</b> (وهم CREATE و ALTER و DROP) شغال على الهيكل، فكلمة <b>TABLE</b> بتيجي قبل الاسم: <code>ALTER TABLE EMPLOYEE</code>. والـ <b>DML</b> (وهم SELECT و INSERT و UPDATE و DELETE) شغال على الصفوف، فالاسم على طول: <code>DELETE FROM EMPLOYEE</code>.')}`, 13),

        page(html`
          <${H2}>${t('The "add an attribute" pair', 'سؤالين "ضيف attribute"')}</${H2}>
          <${Ex} id="w-addr" from=${t('Final 2022/2023, second term', 'فاينل 2022/2023 ترم تاني')} q='Add a new attribute "address" to the instructor table.' lines=${['ALTER TABLE INSTRUCTOR', 'ADD Address VARCHAR(30);']} en="An attribute is a column: ALTER, not INSERT." ar="الـ attribute يعني عمود: ALTER، مش INSERT." />
          <${Ex} id="w-mail" from=${t('Final 2022/2023, first term', 'فاينل 2022/2023 ترم أول')} q='Add a new attribute "EMail" to Employee table.' lines=${['ALTER TABLE EMPLOYEE', 'ADD EMail VARCHAR(30);']} />`, 13),

        page(html`<${Fig} name="db-word-sql" head=${t('From the sentence to the statement', 'من الجملة للـ SQL')} />`, 13),

        page(html`
          <${Box} kind="pencil" title=${t('Fill the blanks', 'كمّل الفراغات')}>${Qn('Project names and department names of the projects located in Houston, ordered by project name.')}</${Box}>
          <${Blanks} id="b-hou" lines=${['SELECT Pname, _1_', 'FROM PROJECT, _2_', 'WHERE _3_', "  AND Plocation = 'Houston'", '_4_ Pname;']} opts=${[['Dname', 'Dnum', '*'], ['EMPLOYEE', 'DEPARTMENT'], ['Dno = Dnumber', 'Dnum = Dnumber'], ['GROUP BY', 'ORDER BY', 'SET']]} ans=${[0, 1, 1, 1]} />`, 13),

        page(html`<${Fig} name="db-write-sql" head=${t('Write it yourself', 'اكتبها بنفسك')} />`, 13),

        page(html`
          <${Box} kind="pencil" title=${t('Find the mistake', 'طلّع الغلطة')}>
            <${UL} items=${["<code>SELECT Lname FROM EMPLOYEE WHERE city = 'giza' OR 'alex';</code>", "<code>UPDATE PROJECT SET Plocation = 'Bellaire' AND Dnum = 5 WHERE Pnumber = 10;</code>", "<code>DELETE Name FROM STUDENT WHERE Student_number = 17;</code>", "<code>INSERT INTO CUSTOMER VALUES ('77', 'mona', 'giza');</code>" + t(' (CUSTOMER has 4 columns)', ' <br>(الجدول فيه 4 أعمدة)')]} /></${Box}>
          <${Reveal} id="r-err"><${OL} items=${A ? ['كرر اسم العمود: <code>OR city = \'alex\'</code>', 'بين الأعمدة في SET <b>فاصلة</b>.', 'مفيش أعمدة بعد DELETE: <code>DELETE FROM STUDENT</code>', 'القيم 3 بس: اكتب <code>(SSN, Name, Address)</code> قبل VALUES.'] : ["Repeat the column: <code>OR city = 'alex'</code>", 'In SET the columns are separated by a <b>comma</b>.', 'No column after DELETE: <code>DELETE FROM STUDENT</code>', 'Only 3 values: write <code>(SSN, Name, Address)</code> before VALUES.']} /></${Reveal}>`, 13),

        page(html`
          <${H2}>${t('Revision sheet question', 'سؤال ورقة المراجعة')}</${H2}>
          ${Qn('Describe the SQL commands Insert, Update, Delete and Select, with the syntax and an example of each.')}
          <${TB} cols="84px 1fr" rows=${[[t('Command', 'الأمر'), t('What it does, and its form', 'بيعمل إيه وشكله')], ['SELECT', t('retrieves information', 'بيجيب بيانات') + '<br><code>SELECT cols FROM tables WHERE cond;</code>'], ['INSERT', t('adds a tuple to a relation', 'بيضيف tuple للجدول') + '<br><code>INSERT INTO t VALUES (v1, v2, ...);</code>'], ['UPDATE', t('modifies values of selected tuples', 'بيعدل قيم في tuples مختارة') + '<br><code>UPDATE t SET c = v WHERE cond;</code>'], ['DELETE', t('removes tuples from a relation', 'بيمسح tuples من الجدول') + '<br><code>DELETE FROM t WHERE cond;</code>']]} />
          <${P} small=${true}>${t('Give one COMPANY example for each.', 'واكتب مثال من COMPANY لكل واحد.')}</${P}>
          <${Dumb} qa=${A ? [['لو نسيت WHERE؟', 'الـ SELECT يجيب كل الصفوف، والـ DELETE يفضّي الجدول، والـ UPDATE يغيّر كله.']] : [['And if I forget WHERE?', 'SELECT: all tuples, and with two tables the cross product. DELETE: an empty table. UPDATE: every tuple changes.']]} />`, 13),

        page(html`
          <${Bullets} items=${A ? ['المطلوب بعد SELECT، والجداول بعد FROM، والقيد بعد WHERE.', 'عدد الجداول ناقص واحد: أقل عدد join conditions.', 'نفس الجدول مرتين يعني aliases.', 'الـ DISTINCT بتشيل التكرار، والـ UNION بتشيله لوحدها.', 'الـ <code>%</code> أي عدد، والـ <code>_</code> حرف واحد. والـ BETWEEN بتشمل الطرفين.', 'الـ ORDER BY في الآخر، والأصلي تصاعدي.', 'الـ INSERT لصف، والـ ALTER لعمود.', 'الـ DELETE من غير WHERE بيسيب جدول فاضي.', 'في SET فاصلة، والقديم على اليمين.'] : ['What is asked goes after SELECT, tables after FROM, the restriction after WHERE.', 'n tables: at least n - 1 join conditions.', 'The same table twice needs aliases.', 'DISTINCT removes duplicates; UNION does it by itself.', '<code>%</code> any number, <code>_</code> exactly one. BETWEEN includes both ends.', 'ORDER BY comes last; the default is ascending.', 'INSERT is for a row, ALTER for a column.', 'DELETE without WHERE leaves an empty table.', 'SET uses commas; the old value is on the right.']} />
          ${S('Chapter 4 of the book covered commands for creating tables and specifying constraints, simple retrieval queries, and update commands. SQL also has view definition: next chapter.', 'شابتر 4 في الكتاب فيه أوامر إنشاء الجداول والـ constraints، والاستعلامات البسيطة، وأوامر التعديل. والـ SQL فيه كمان تعريف الـ views: الفصل الجاي.')}`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You speak SQL now', 'بقيت بتتكلم SQL')}</${H1}>
            <${P}>${t('Next chapter: NULL, nested queries, groups and views.', 'الفصل الجاي: الـ NULL والـ nested queries والـ GROUP BY والـ views.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)

      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
