// Visuals for the Introduction to Database notes (names 'db-…'), built on figs.js (window.FIGKIT).
// Every label and caption comes from the course material and the site's notes. build.mjs copies this file to data/; app.js loads it on demand.
(function(){ if (!document.getElementById('fdb-accent')) { const s = document.createElement('style'); s.id = 'fdb-accent'; s.textContent = '[data-fig^="db-"]{ --fig-k: var(--k-compiler); --fig-s: var(--s-compiler); }'; document.head.appendChild(s); } })();
/* ── part L1 ── */
/* ── part L1 ── */
// Introduction to Database visuals, Lecture 1. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.dbv1-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.dbv1-w p{ margin:0; }
.dbv1-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.dbv1-tabs button, .dbv1-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv1-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv1-act{ padding:4px 10px; border-color:var(--fig-k); } .dbv1-act:disabled{ opacity:.5; cursor:default; }
.dbv1-g{ display:grid; gap:6px; align-items:stretch; }
.dbv1-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.dbv1-bx b{ display:block; } .dbv1-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.dbv1-bx.dbv1-l{ text-align:left; }
.dbv1-bx.dbv1-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.dbv1-bx.dbv1-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.dbv1-bx.dbv1-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.dbv1-bx.dbv1-dash{ border-style:dashed; color:var(--graphite); }
.dbv1-dn{ text-align:center; line-height:1; padding:2px 0; font-size:.8rem; color:var(--graphite); } .dbv1-dn.dbv1-on{ color:var(--fig-k); font-weight:800; }
.dbv1-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.dbv1-t > p{ background:var(--paper-2); font-weight:700; font-size:.78rem; padding:3px 8px; border-bottom:1px solid var(--line); }
.dbv1-r{ display:grid; } .dbv1-r > span{ padding:2px 6px; font-size:.78rem; line-height:1.4; border-top:1px solid var(--line); min-width:0; white-space:nowrap; }
.dbv1-r.dbv1-h > span{ font-weight:700; color:var(--graphite); border-top:0; }
.dbv1-r.dbv1-on > span{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); font-weight:700; }
.dbv1-r.dbv1-bad > span{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:700; }
.dbv1-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.dbv1-say.dbv1-k{ color:var(--fig-k); } .dbv1-say.dbv1-bad{ color:var(--pen); } .dbv1-say.dbv1-ok{ color:var(--ok); }
.dbv1-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; } .dbv1-svg text{ fill:var(--ink); font:700 15px var(--body); }
@media (prefers-reduced-motion: reduce){ .dbv1-bx{ transition:none; } }
`;
  if (!document.getElementById('dbv1-css')) { const s = document.createElement('style'); s.id = 'dbv1-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, l, children, span }) => html`<div className=${'dbv1-bx' + (s ? ' dbv1-' + s : '') + (l ? ' dbv1-l' : '')} style=${span ? { gridColumn: '1 / -1' } : null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="dbv1-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${'dbv1-dn' + (on ? ' dbv1-on' : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'dbv1-say' + (s ? ' dbv1-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, two }) => html`<div className="dbv1-tabs" style=${{ gridTemplateColumns: `repeat(${two ? 2 : items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Tb = ({ name, cols, head, rows, hi, bad }) => html`<div className="dbv1-t"><p>${name}</p><div className="dbv1-r dbv1-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className=${'dbv1-r' + (hi && hi(r) ? ' dbv1-on' : '') + (bad && bad(r) ? ' dbv1-bad' : '')} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="dbv1-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  // the sample data of UNIVERSITY (course book, Figure 1.2): every answer below is computed from these rows
  const ST = [['Smith', 17, 1, 'CS'], ['Brown', 8, 2, 'CS']];
  const CO = [['Intro to Computer Science', 'CS1310'], ['Data Structures', 'CS3320'], ['Discrete Mathematics', 'MATH2410'], ['Database', 'CS3380']];
  const SE = [[85, 'MATH2410', 'Fall', '07'], [92, 'CS1310', 'Fall', '07'], [102, 'CS3320', 'Spring', '08'], [112, 'MATH2410', 'Fall', '08'], [119, 'CS1310', 'Fall', '08'], [135, 'CS3380', 'Fall', '08']];
  const GR = [[17, 112, 'B'], [17, 119, 'C'], [8, 85, 'A'], [8, 92, 'A'], [8, 102, 'B'], [8, 135, 'A']];
  const PR = [['CS3380', 'CS3320'], ['CS3380', 'MATH2410'], ['CS3320', 'CS1310']];
  const Lt = s => '<bdi dir="ltr">' + s + '</bdi>';

  /* ── section 2: Figure 1.1 as the journey of one query ── */
  function Fig11({ ar }) {
    const got = GR.filter(r => r[0] === 17).map(r => r[2]).join(', ');
    const steps = [
      { en: 'Figure 1.1 (slide 9). A <b>user</b> wants the grades of student 17. He uses an <b>application program</b>.', ar: 'رسمة Figure 1.1 (سلايد 9). <b>المستخدم</b> عايز درجات الطالب 17، وبيستخدم <b>application program</b>.' },
      { en: 'The program does not open any file. It <b>sends a query to the DBMS</b>.', ar: 'البرنامج مش بيفتح ملفات بنفسه. هو <b>بيبعت query للـ DBMS</b>.' },
      { en: 'The first part of the DBMS <b>processes the query</b>. It checks the <b>meta-data</b>: is there a GRADE_REPORT, and what are its fields?', ar: 'أول جزء في الـ DBMS <b>بيعالج الـ query</b>، وبيراجع الـ <b>meta-data</b>: فيه ملف GRADE_REPORT؟ وإيه الـ fields بتاعته؟' },
      { en: 'The second part <b>accesses the stored data</b> and reads the two records of student 17.', ar: 'تاني جزء <b>بيوصل للبيانات المتخزنة</b> ويقرا الاتنين records بتوع الطالب 17.' },
      { en: 'The answer goes back up: <b>' + got + '</b>. <b>Database + DBMS software = database system.</b>', ar: 'الإجابة بترجع لفوق: ' + Lt(got) + '. و<b>الـ database مع برنامج الـ DBMS</b> اسمهم database system.' }];
    const [i, ctl] = useSteps(5, 4200), s = a => a.includes(i) ? 'on' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} s=${i === 4 ? 'ok' : s([0])}><b style=${{ display: 'inline' }}>Users / programmers: </b>${i === 4 ? got : 'grades of 17?'}</${Bx}>
      <${Dn} on=${i === 0 || i === 4}>${i === 4 ? '↑' : '↓'}</${Dn}>
      <${Bx} s=${s([0, 1, 4])}><b>Application programs / queries</b></${Bx}>
      <${Dn} on=${i === 1 || i === 4}>${i === 4 ? '↑' : '↓'}</${Dn}>
      <${Bx}><b>DBMS software</b><div style=${{ marginTop: '4px' }}><${G} c="1fr 1fr"><${Bx} s=${s([1, 2])}>process queries / programs</${Bx}><${Bx} s=${s([3, 4])}>access stored data</${Bx}></${G}></div></${Bx}>
      <${G} c="1fr 1fr" gap="0 6px"><${Dn} on=${i === 2}>↕</${Dn}><${Dn} on=${i === 3 || i === 4}>↕</${Dn}>
        <${Bx} s=${s([2])}><b>Meta-data</b><small>stored database definition</small></${Bx}><${Bx} s=${s([3])}><b>Stored database</b><small>the data itself</small></${Bx}></${G}>
    </${Fg}>`;
  }

  /* ── section 5: the three queries of the lecture, followed from file to file ── */
  const FILES = { S: ['STUDENT', '1fr 1fr 1fr', ['Name', 'Number', 'Class'], ST.map(r => r.slice(0, 3))], C: ['COURSE', '1fr 84px', ['Course_name', 'Number'], CO], N: ['SECTION', '52px 1fr 60px 44px', ['Sec_id', 'Course', 'Sem.', 'Year'], SE], G: ['GRADE_REPORT', '1fr 1fr 1fr', ['Student', 'Section', 'Grade'], GR], P: ['PREREQUISITE', '1fr 1fr', ['Course', 'Prerequisite'], PR] };
  function traces() {
    const sm = ST.find(r => r[0] === 'Smith')[1], g = GR.filter(r => r[0] === sm), sec = g.map(r => SE.find(x => x[0] === r[1]));
    const db = CO.find(r => r[0] === 'Database')[1], s8 = SE.find(r => r[1] === db && r[2] === 'Fall' && r[3] === '08')[0], gg = GR.find(r => r[1] === s8), who = ST.find(r => r[1] === gg[0])[0];
    const pre = PR.filter(r => r[0] === db).map(r => r[1]), nm = pre.map(c => CO.find(r => r[1] === c)[0]);
    return [
      [['S', r => r[1] === sm, 'Smith → ' + sm, 'Start with the name. In STUDENT, Smith is number <b>' + sm + '</b>.', 'ابدأ بالاسم. في ملف STUDENT رقم Smith هو <b>' + sm + '</b>.'],
        ['G', r => r[0] === sm, g.map(r => r[1] + ': ' + r[2]).join('   '), 'Take ' + sm + ' to GRADE_REPORT. It has <b>two</b> records: sections ' + g.map(r => r[1]).join(' and ') + '.', 'خد الرقم وروح لـ GRADE_REPORT. فيه <b>اتنين</b> records، سكشن ' + g[0][1] + ' وسكشن ' + g[1][1] + '.'],
        ['N', r => g.some(x => x[1] === r[0]), sec.map((x, j) => x[1] + ' ' + g[j][2]).join('   '), 'SECTION tells the course of each one. The <b>transcript</b> of Smith is ready.', 'ملف SECTION بيقول كل سكشن تبع أنهي مادة. وكده الـ <b>transcript</b> بتاع Smith جاهز.']],
      [['C', r => r[1] === db, 'Database → ' + db, 'Who took the Database section of fall 2008? First, COURSE: Database is <b>' + db + '</b>.', 'مين أخد سكشن الـ Database في fall 2008؟ أول حاجة ملف COURSE: رقم المادة <b>' + db + '</b>.'],
        ['N', r => r[0] === s8, db + ' + Fall 08 → ' + s8, 'SECTION: the fall 08 section of this course is <b>' + s8 + '</b>.', 'ملف SECTION: سكشن المادة دي في fall 08 رقمه <b>' + s8 + '</b>.'],
        ['G', r => r[1] === s8, s8 + ' → ' + gg[0] + ', ' + gg[2], 'GRADE_REPORT: section ' + s8 + ' has student <b>' + gg[0] + '</b> with grade <b>' + gg[2] + '</b>.', 'ملف GRADE_REPORT: السكشن ده فيه الطالب رقم <b>' + gg[0] + '</b> ودرجته <b>' + gg[2] + '</b>.'],
        ['S', r => r[1] === gg[0], who + ', ' + gg[2], 'STUDENT: number ' + gg[0] + ' is <b>' + who + '</b>. Four files, one answer.', 'ملف STUDENT: رقم ' + gg[0] + ' هو <b>' + who + '</b>. أربع ملفات وإجابة واحدة.']],
      [['C', r => r[1] === db, 'Database → ' + db, 'Prerequisites of the Database course? COURSE gives its number: <b>' + db + '</b>.', 'إيه متطلبات مادة الـ Database؟ ملف COURSE بيدينا رقمها <b>' + db + '</b>.'],
        ['P', r => r[0] === db, pre.join('   '), 'PREREQUISITE has this number <b>twice</b>, so there are two prerequisites.', 'الرقم ده مكتوب <b>مرتين</b> في PREREQUISITE، يبقى فيه متطلبين.'],
        ['C', r => pre.includes(r[1]), nm.join(' + '), 'Back to COURSE for the names. Done.', 'ارجع لملف COURSE عشان الأسامي. خلصنا.']]];
  }
  function Trace({ ar, q, k, tabs }) {
    const steps = q.map(x => ({ en: x[3], ar: x[4] })), [i, ctl] = useSteps(q.length, 4200), [f, hi, out] = q[i], F = FILES[f];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <div style=${{ minHeight: '182px' }}><${Tb} name=${F[0]} cols=${F[1]} head=${F[2]} rows=${F[3]} hi=${hi} /></div>
      <${Say} s=${i === q.length - 1 ? 'ok' : 'k'}>${out}</${Say}></${Fg}>`;
  }
  function QueryTrace({ ar }) {
    const [k, setK] = useState(1), T3 = traces();
    return html`<${Trace} key=${k} ar=${ar} q=${T3[k]} tabs=${html`<${Tabs} items=${['Transcript', 'Who took it?', 'Prereqs']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 6: the same small wish going through the four phases ── */
  function Phases({ ar }) {
    const steps = [
      { en: '<b>Requirements specification and analysis:</b> what do the users need? Write it down in detail (our example).', ar: 'المرحلة الأولى <b>requirements</b>: المستخدمين محتاجين إيه؟ واكتبه بالتفصيل (المثال من عندنا).' },
      { en: '<b>Conceptual design:</b> the important <b>entities and relationships</b>. What, not how. Result: <b>ER diagram</b>.', ar: 'المرحلة التانية <b>conceptual</b>: الـ <b>entities والـ relationships</b> المهمة. يعني إيه، مش إزاي. والناتج <b>ER diagram</b>.' },
      { en: '<b>Logical design:</b> translate the picture to <b>relations</b> (tables). Result: <b>schema</b>.', ar: 'المرحلة التالتة <b>logical</b>: نترجم الرسمة لـ <b>relations</b> يعني جداول. والناتج <b>schema</b>.' },
      { en: '<b>Physical design:</b> <b>how</b> it is implemented on the target DBMS: storage and access.', ar: 'المرحلة الرابعة <b>physical</b>: <b>إزاي</b> هيتنفذ على الـ DBMS اللي هنستخدمه، يعني التخزين والوصول.' }];
    const [i, ctl] = useSteps(4, 4600);
    const body = [
      html`<${Bx} l=${true}><b>The registrar says:</b>"I need to know which student takes which section, and the grade."</${Bx}>`,
      html`<svg className="dbv1-svg" viewBox="0 0 300 104" role="img" aria-label="ER diagram: STUDENT, takes, SECTION; Grade belongs to takes"><g fill="var(--paper)" stroke="var(--fig-k)" strokeWidth="2"><path d="M86 34H214M150 56V76" /><rect x="4" y="16" width="82" height="36" /><rect x="214" y="16" width="82" height="36" /><path d="M150 8L192 34L150 60L108 34Z" /><ellipse cx="150" cy="87" rx="36" ry="14" /></g>
        <text x="45" y="39" textAnchor="middle">STUDENT</text><text x="255" y="39" textAnchor="middle">SECTION</text><text x="150" y="39" textAnchor="middle">takes</text><text x="150" y="92" textAnchor="middle">Grade</text></svg>`,
      html`<${G} c="1fr" gap="4px">${[['STUDENT', 'Student_number, Name, …'], ['SECTION', 'Section_identifier, …'], ['GRADE_REPORT', 'Student_number, Section_identifier, Grade']].map(r => html`<${Bx} key=${r[0]} l=${true}><b>${r[0]}</b><small>${r[1]}</small></${Bx}>`)}</${G}>`,
      html`<${G} c="1fr" gap="5px"><${Bx} l=${true}><b>Storage</b>in which files are the records kept?</${Bx}><${Bx} l=${true}><b>Access</b>an index on Student_number, to find a student fast</${Bx}></${G}>`][i];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr" gap="5px">${['1 Requirements', '2 Conceptual', '3 Logical', '4 Physical'].map((x, j) => html`<${Bx} key=${x} s=${j === i ? 'on' : j < i ? 'ok' : ''}><b>${x}</b></${Bx}>`)}</${G}>
      <div style=${{ minHeight: '142px', display: 'grid', alignContent: 'center', marginTop: '7px' }}>${body}</div></${Fg}>`;
  }

  /* ── section 7: every office with its own file, against one database ── */
  function Chaos({ ar }) {
    const steps = [
      { en: '<b>File processing</b> (offices are our example): each group has its own program and its own file. Smith is stored <b>three times</b>.', ar: 'طريقة الـ <b>file processing</b> (المكاتب مثال من عندنا): كل مكتب له برنامجه وملفه. وبيانات Smith متخزنة <b>تلات مرات</b>.' },
      { en: 'Smith moves from class 1 to class 2. Only the Registrar changes <b>his</b> file.', ar: 'الطالب Smith اتنقل من سنة 1 لسنة 2. مكتب التسجيل غيّر <b>ملفه هو</b> بس.' },
      { en: 'Ask three offices, get two different answers. The data is <b>inconsistent</b>, and space and effort are wasted.', ar: 'اسأل التلات مكاتب هتلاقي إجابتين مختلفتين. البيانات بقت <b>متناقضة</b>، غير المساحة والمجهود اللي ضاعوا.' },
      { en: '<b>Database approach:</b> one repository. The data is defined <b>once</b>; all programs go through the DBMS.', ar: 'طريقة الـ <b>database</b>: مكان واحد، والبيانات بتتعرّف <b>مرة واحدة</b>، وكل البرامج بتعدي على الـ DBMS.' },
      { en: '<b>One update</b>, and every office reads the new value.', ar: 'بنعمل <b>تعديل واحد</b>، وكل المكاتب بتقرا القيمة الجديدة.' }];
    const [i, ctl] = useSteps(5, 4400), O = ['Registrar', 'Grades', 'Advising'], db = i > 2;
    const cls = j => i === 0 || i === 3 ? 1 : i === 4 ? 2 : j === 0 ? 2 : 1;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="repeat(3, minmax(0,1fr))" gap="0 6px">
        ${O.map((o, j) => html`<${Bx} key=${o} s=${i === 1 && j === 0 ? 'on' : i === 4 ? 'ok' : ''}><b>${o}</b><small>program</small>${i === 2 || i === 4 ? html`<b>says ${cls(j)}</b>` : html`<b>${' '}</b>`}</${Bx}>`)}
        ${O.map((o, j) => html`<${Dn} key=${'d' + j} on=${i === 1 && j === 0 || i === 4} />`)}
        ${!db && O.map((o, j) => html`<${Bx} key=${'f' + j} s=${i === 0 ? '' : j === 0 ? 'ok' : i === 2 ? 'bad' : ''}><small>own file</small><b>17 Smith</b>class ${cls(j)}</${Bx}>`)}
      </${G}>
      ${db && html`<div><${Bx} s="on"><b>DBMS</b></${Bx}><${Dn} on=${true}>↕</${Dn}><${Bx} s=${i === 4 ? 'ok' : ''}><small>one STUDENT file</small><b>17 Smith, class ${cls(0)}</b></${Bx}></div>`}
      <${Say} s=${i === 2 ? 'bad' : i === 4 ? 'ok' : 'k'}>${['3 copies of one fact', '1 copy changed, 2 are old', 'Class 2 or class 1?', '1 copy of one fact', 'Everybody says 2'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 8: a view is computed from the stored files each time ── */
  function Views({ ar }) {
    const [k, setK] = useState(0), [g, setG] = useState('C');
    const gr = [[17, 112, 'B'], [17, 119, g]], rows = gr.map(r => { const s = SE.find(x => x[0] === r[1]); return [ST.find(x => x[1] === r[0])[0], s[1], r[2], s[2], s[3], s[0]]; });
    const pv = [...new Set(PR.map(r => r[0]))].map(c => [CO.find(x => x[1] === c)[0], PR.filter(r => r[0] === c).map(r => r[1]).join(', ')]);
    const en = k ? 'The registration office sees <b>COURSE_PREREQUISITES</b>. It is derived from COURSE and PREREQUISITE. The same database, <b>another view</b>.' : g === 'C' ? 'The <b>TRANSCRIPT</b> view (Smith only here) is derived from STUDENT, GRADE_REPORT and SECTION. Change the <b>stored</b> grade and watch.' : 'You changed one stored record, and the view shows it <b>at once</b>. The view is <b>virtual data</b>: derived, not explicitly stored.';
    const a = k ? 'مكتب التسجيل بيشوف <b>COURSE_PREREQUISITES</b>، ودي طالعة من COURSE و PREREQUISITE. نفس الـ database بس <b>view تانية</b>.' : g === 'C' ? 'الـ view اسمها <b>TRANSCRIPT</b> (هنا Smith بس)، وطالعة من STUDENT و GRADE_REPORT و SECTION. غيّر الدرجة <b>المتخزنة</b> وشوف.' : 'غيّرت record واحد متخزن، والـ view اتغيرت <b>على طول</b>. لأنها <b>virtual data</b>: بتطلع من الملفات ومش متخزنة بنفسها.';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv1-w" dir="ltr">
      <${Tabs} items=${['TRANSCRIPT', 'PREREQUISITES']} v=${k} set=${setK} />
      ${k ? html`<${Tb} name="Stored: PREREQUISITE" cols="1fr 1fr" head=${['Course', 'Prerequisite']} rows=${PR} />` : html`<${Tb} name="Stored: GRADE_REPORT (student 17)" cols="1fr 1fr 1fr" head=${['Student', 'Section', 'Grade']} rows=${gr} hi=${r => r[1] === 119 && g !== 'C'} />`}
      <${Dn} on=${true}>↓ derived ↓</${Dn}>
      ${k ? html`<${Tb} name="View: COURSE_PREREQUISITES" cols="112px 1fr" head=${['Course_name', 'Prerequisites']} rows=${pv} />` : html`<${Tb} name="View: TRANSCRIPT" cols="46px 1fr 30px 42px 30px 38px" head=${['Name', 'Course', 'Gr.', 'Sem.', 'Yr', 'Sec']} rows=${rows} hi=${r => r[5] === 119 && g !== 'C'} />`}
      </div></div><${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><button className="dbv1-act" disabled=${k === 1} onClick=${() => setG(g === 'C' ? 'A' : 'C')}>${g === 'C' ? 'Stored grade: C → A' : 'Put C back'}</button><span className="grow"></span></div></figure>`;
  }

  /* ── section 9: two agents and the last seat, with and without concurrency control ── */
  const RACE = [
    { seat: ['free', 'free', 'free', 'Agent 1\'s passenger', 'Agent 2\'s passenger'], a: ['wants 14A', 'reads: free', 'reads: free', 'writes: SOLD', 'told: "sold!"'], b: ['wants 14A', 'wants 14A', 'reads: free', 'saw: free', 'writes: SOLD'], st: ['', '', '', '', 'bad'],
      en: ['Nobody controls the two transactions. Seat 14A is the <b>last seat</b> (our numbers).', 'Agent 1 reads the seat: free.', 'Agent 2 reads it too, before Agent 1 has written. Also free!', 'Agent 1 sells it to his passenger.', 'Agent 2 still believes it is free and writes over it. <b>One seat, two passengers.</b>'],
      ar: ['محدش بينظم الاتنين. الكرسي 14A هو <b>آخر كرسي</b> (الأرقام من عندنا).', 'الموظف الأول قرا حالة الكرسي: فاضي.', 'الموظف التاني قراها هو كمان قبل ما الأول يكتب. فاضي برضه!', 'الموظف الأول باعه للراكب بتاعه.', 'الموظف التاني لسه فاكره فاضي فكتب فوقه. <b>كرسي واحد وراكبين.</b>'] },
    { seat: ['free', 'held by Agent 1', 'held by Agent 1', 'Agent 1\'s passenger', 'Agent 1\'s passenger'], a: ['wants 14A', 'reads: free', 'working', 'writes: SOLD', 'done'], b: ['wants 14A', 'wants 14A', 'must wait', 'must wait', 'reads: SOLD'], st: ['', '', '', '', 'ok'],
      en: ['Same two agents. Now the <b>concurrency control software</b> is on.', 'Agent 1 comes first. The seat can be accessed by <b>only one agent at a time</b>.', 'Agent 2 has to <b>wait</b>. He does not read an old value.', 'Agent 1 finishes his transaction.', 'Now Agent 2 reads the true value: sold. The result is as if one finished before the other started: <b>isolation</b>.'],
      ar: ['نفس الموظفين، بس المرة دي الـ <b>concurrency control</b> شغال.', 'الموظف الأول وصل الأول. والكرسي <b>موظف واحد بس</b> يمسكه في اللحظة.', 'الموظف التاني لازم <b>يستنى</b>، ومش هيقرا قيمة قديمة.', 'الموظف الأول خلّص الـ transaction بتاعته.', 'دلوقتي التاني قرا القيمة الصح: مباع. النتيجة كأن واحد خلص قبل ما التاني يبدأ، وده الـ <b>isolation</b>.'] }];
  function RaceRun({ ar, r, tabs }) {
    const steps = r.en.map((e, j) => ({ en: e, ar: r.ar[j] })), [i, ctl] = useSteps(5, 3800);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} s=${r.st[i] || 'on'}><small>stored record of seat 14A</small><b>${r.seat[i]}</b></${Bx}><${Dn}>↕</${Dn}>
      <${G} c="1fr 1fr">${[['Agent 1', r.a], ['Agent 2', r.b]].map(([n, l], j) => html`<${Bx} key=${n} s=${l[i] === 'must wait' ? 'dash' : i > 0 && (i === 1 || i === 3 ? j === 0 : j === 1) ? 'on' : ''}><b>${n}</b>${l[i]}</${Bx}>`)}</${G}>
      <${Say} s=${r.st[i] || 'k'}>${i < 4 ? 'time ' + (i + 1) + ' of 5' : r.st[4] === 'bad' ? 'Sold twice ✗' : 'Sold once ✓'}</${Say}></${Fg}>`;
  }
  function SeatRace({ ar }) {
    const [k, setK] = useState(0);
    return html`<${RaceRun} key=${k} ar=${ar} r=${RACE[k]} tabs=${html`<${Tabs} items=${['No control', 'Concurrency control']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 9: transfer 100 from A to B, and a crash in the middle ── */
  const A0 = 500, B0 = 200, M = 100;
  const RUNS = [
    [[A0, B0], [A0 - M, B0], [A0 - M, B0 + M]], [[A0, B0], [A0 - M, B0], [A0 - M, B0]], [[A0, B0], [A0 - M, B0], [A0, B0]]];
  function AtomRun({ ar, k, tabs }) {
    const steps = [
      { en: 'Transfer <b>' + M + '</b> from A to B. One transaction, <b>two operations</b>: take, then add.', ar: 'تحويل <b>' + M + '</b> من A لـ B. دي transaction واحدة فيها <b>عمليتين</b>: نشيل من هنا ونحط هنا.' },
      { en: 'First operation: ' + A0 + ' − ' + M + ' = <b>' + (A0 - M) + '</b>.' + (k ? ' Then the system <b>crashes</b>.' : ' For a moment the money is in neither account.'), ar: 'أول عملية: ' + Lt(A0 + ' − ' + M + ' = ' + (A0 - M)) + '. ' + (k ? 'وبعدها السيستم <b>وقع</b>.' : 'لحظة كده والفلوس مش في أي حساب فيهم.') },
      [{ en: 'Second operation: ' + B0 + ' + ' + M + ' = <b>' + (B0 + M) + '</b>. <b>All</b> operations were executed.', ar: 'تاني عملية: ' + Lt(B0 + ' + ' + M + ' = ' + (B0 + M)) + '. <b>كل</b> العمليات اتنفذت.' },
        { en: 'Nobody repairs it: ' + (A0 - M) + ' and ' + B0 + '. <b>' + M + ' disappeared.</b> Atomicity never allows this.', ar: 'محدش صلّح حاجة، فبقوا ' + Lt((A0 - M) + ' / ' + B0) + ' و<b>فيه ' + M + ' اختفوا</b>. الـ atomicity عمرها ما تسمح بكده.' },
        { en: '<b>Atomicity:</b> the first step is <b>undone</b>. ' + A0 + ' and ' + B0 + ' again: <b>none</b> of the operations remains.', ar: 'الـ <b>atomicity</b>: أول خطوة <b>اترجعت</b>، وبقينا ' + Lt(A0 + ' / ' + B0) + ' تاني. يعني <b>ولا عملية</b> فضلت.' }][k]];
    const [i, ctl] = useSteps(3, 4200), [x, y] = RUNS[k][i], end = i === 2 ? (x + y === A0 + B0 ? 'ok' : 'bad') : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr 34px 1fr"><${Bx} s=${i === 1 ? 'on' : end}><small>Account A</small><b style=${{ fontSize: '1.25rem' }}>${x}</b></${Bx}><div style=${{ display: 'grid', placeItems: 'center', fontWeight: 800 }}>${i === 1 && k ? '✗' : '→'}</div><${Bx} s=${i === 2 && k === 0 ? 'ok' : end}><small>Account B</small><b style=${{ fontSize: '1.25rem' }}>${y}</b></${Bx}></${G}>
      <${Say} s=${end || 'k'}>${'A + B = ' + (x + y) + (i === 1 && k ? '   CRASH!' : end === 'bad' ? '   (' + (A0 + B0 - x - y) + ' lost)' : end ? '   ✓' : '')}</${Say}></${Fg}>`;
  }
  function Atom({ ar }) {
    const [k, setK] = useState(2);
    return html`<${AtomRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['No crash', 'Crash, no repair', 'Crash + atomicity']} v=${k} set=${setK} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-figure11': Fig11, 'db-query-trace': QueryTrace, 'db-design-phases': Phases, 'db-file-chaos': Chaos, 'db-views': Views, 'db-seat-race': SeatRace, 'db-atomic': Atom });
})();

/* ── part L2 ── */
/* ── part L2 ── */
// Introduction to Database visuals, Lecture 2. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.dbv2-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.dbv2-w p{ margin:0; }
.dbv2-tabs{ display:grid; gap:5px; margin-bottom:8px; }
.dbv2-tabs button, .dbv2-act{ font:700 .8rem/1.2 var(--body); min-height:34px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv2-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv2-act{ padding:4px 10px; border-color:var(--fig-k); } .dbv2-act:disabled{ opacity:.5; cursor:default; }
.dbv2-g{ display:grid; gap:6px; align-items:stretch; }
.dbv2-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .35s, border-color .35s; }
.dbv2-bx b{ display:block; } .dbv2-bx small{ display:block; font-size:.76rem; line-height:1.3; color:var(--graphite); }
.dbv2-bx.dbv2-l{ text-align:left; }
.dbv2-bx.dbv2-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.dbv2-bx.dbv2-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.dbv2-bx.dbv2-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.dbv2-bx.dbv2-dash{ border-style:dashed; color:var(--graphite); }
.dbv2-dn{ text-align:center; line-height:1; padding:2px 0; font-size:.8rem; color:var(--graphite); } .dbv2-dn.dbv2-on{ color:var(--fig-k); font-weight:800; }
.dbv2-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); }
.dbv2-t > p{ background:var(--paper-2); font-weight:700; font-size:.78rem; padding:3px 8px; border-bottom:1px solid var(--line); }
.dbv2-r{ display:grid; } .dbv2-r > span{ padding:2px 6px; font-size:.78rem; line-height:1.4; border-top:1px solid var(--line); min-width:0; white-space:nowrap; }
.dbv2-r.dbv2-h > span{ font-weight:700; color:var(--graphite); border-top:0; }
.dbv2-r.dbv2-on > span{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); font-weight:700; }
.dbv2-r.dbv2-bad > span{ background:color-mix(in srgb, var(--pen) 14%, var(--paper)); font-weight:700; }
.dbv2-say{ min-height:34px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:7px !important; }
.dbv2-say.dbv2-k{ color:var(--fig-k); } .dbv2-say.dbv2-bad{ color:var(--pen); } .dbv2-say.dbv2-ok{ color:var(--ok); }
.dbv2-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; } .dbv2-svg text{ fill:var(--ink); font:700 15px var(--body); }
@media (prefers-reduced-motion: reduce){ .dbv2-bx{ transition:none; } }
`;
  if (!document.getElementById('dbv2-css')) { const s = document.createElement('style'); s.id = 'dbv2-css'; s.textContent = CSS; document.head.appendChild(s); }
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there yet
  const Bx = ({ s, l, children, span }) => html`<div className=${'dbv2-bx' + (s ? ' dbv2-' + s : '') + (l ? ' dbv2-l' : '')} style=${span ? { gridColumn: '1 / -1' } : null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="dbv2-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Dn = ({ on, children }) => html`<div className=${'dbv2-dn' + (on ? ' dbv2-on' : '')}>${children || '↓'}</div>`;
  const Say = ({ s, children }) => html`<p className=${'dbv2-say' + (s ? ' dbv2-' + s : '')}>${children}</p>`;
  const Tabs = ({ items, v, set, two }) => html`<div className="dbv2-tabs" style=${{ gridTemplateColumns: `repeat(${two ? 2 : items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Tb = ({ name, cols, head, rows, hi, bad }) => html`<div className="dbv2-t"><p>${name}</p><div className="dbv2-r dbv2-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className=${'dbv2-r' + (hi && hi(r) ? ' dbv2-on' : '') + (bad && bad(r) ? ' dbv2-bad' : '')} style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j}>${c}</span>`)}</div>`)}</div>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<figure className="fig"><div className="fig-stage"><div className="dbv2-w" dir="ltr">${children}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;

  /* ── section 3: the schema is the form, the state is what is written in it now ── */
  function SchemaState({ ar }) {
    const steps = [
      { en: '<b>Define</b> a new database: we give the DBMS only the <b>schema</b>. The state is the <b>empty state</b>.', ar: 'بنعمل <b>define</b>: بندي الـ DBMS الـ <b>schema</b> بس. والـ state لسه <b>فاضية</b> (empty state).' },
      { en: 'The database is <b>loaded</b> with the first data: the <b>initial state</b>.', ar: 'بنحمّل أول بيانات، ودي الـ <b>initial state</b>.' },
      { en: 'Insert a third student (ours). <b>New state, same schema.</b>', ar: 'ضفنا طالب تالت (من عندنا). <b>الـ state جديدة والـ schema زي ما هي</b>.' },
      { en: 'Add the field Date_of_birth. Now the <b>schema itself</b> changed: <b>schema evolution</b>.', ar: 'ضفنا field اسمه Date_of_birth. كده <b>الـ schema نفسها</b> اتغيرت، وده <b>schema evolution</b>.' },
      { en: 'Somebody writes Class = 9. The schema says 1 to 5, so this would <b>not be a valid state</b>.', ar: 'حد كتب الـ Class بـ 9، والـ schema بتقول من 1 لـ 5. يبقى دي <b>مش valid state</b>.' }];
    const [i, ctl] = useSteps(5, 4400);
    const all = [['Smith', 17, 1], ['Brown', 8, 2], ['Omar', 21, i === 4 ? 9 : 1]], rows = all.slice(0, [0, 2, 3, 3, 3][i]), dob = i > 2, ok = r => r[2] >= 1 && r[2] <= 5, bad = rows.filter(r => !ok(r)).length;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Bx} l=${true} s=${i === 0 || i === 3 ? 'on' : ''}><b>Schema (the form)</b>STUDENT: Name, Number, Class (1 to 5)${dob ? html`<b style=${{ color: 'var(--fig-k)' }}>+ Date_of_birth</b>` : ''}</${Bx}>
      <div style=${{ minHeight: '118px', marginTop: '7px' }}><${Tb} name="State (what is written now)" cols=${dob ? '1fr 1fr 1fr 1fr' : '1fr 1fr 1fr'} head=${['Name', 'Number', 'Class'].concat(dob ? ['Birth'] : [])} rows=${rows.length ? rows.map(r => r.concat(dob ? ['...'] : [])) : [['(empty)', '', '']]} hi=${r => i === 2 && r[0] === 'Omar'} bad=${r => rows.length > 0 && !ok(r)} /></div>
      <${Say} s=${bad ? 'bad' : 'k'}>${bad ? 'Not valid: Class = 9' : ['Empty state', 'Initial state', 'New state, same schema', 'Schema evolution'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 4: one request goes down through the mappings and the result comes back ── */
  function ThreeSchema({ ar }) {
    const steps = [
      { en: 'Three levels, slide 11. <b>Many</b> external views, but <b>one</b> conceptual schema and <b>one</b> internal schema.', ar: 'تلات مستويات في سلايد 11. الـ views <b>كتير</b>، بس الـ conceptual <b>واحدة</b> والـ internal <b>واحدة</b>.' },
      { en: 'A user of one office asks <b>his view</b>. He knows nothing about files or disks.', ar: 'موظف في مكتب بيسأل <b>الـ view بتاعته</b>، وميعرفش حاجة عن الملفات ولا الـ disk.' },
      { en: 'The <b>external/conceptual mapping</b> transforms the request into the terms of the whole database.', ar: 'الـ <b>external/conceptual mapping</b> بيحوّل الطلب لكلام الـ database كلها.' },
      { en: 'The <b>conceptual/internal mapping</b> transforms it again, into files, records and indexes.', ar: 'الـ <b>conceptual/internal mapping</b> بيحوّله تاني لملفات و records و indexes.' },
      { en: 'Only here is <b>real data</b>. The three schemas are just <b>descriptions</b>.', ar: '<b>البيانات الحقيقية</b> هنا بس. والتلات schemas مجرد <b>وصف</b>.' },
      { en: 'The result goes up through the <b>same two mappings</b> and arrives in the shape of the view.', ar: 'النتيجة بتطلع من <b>نفس الـ mappings</b> وتوصل بشكل الـ view.' }];
    const [i, ctl] = useSteps(6, 4200), up = i === 5, on = k => i === k || up ? 'on' : '';
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${G} c="1fr 1fr"><${Bx} s=${on(1)}><small>external view 1</small><b>TRANSCRIPT</b></${Bx}><${Bx}><small>external view 2</small><b>PREREQUISITES</b></${Bx}></${G}>
      <${Dn} on=${i === 2 || up}>${up ? '↑' : '↓'} external/conceptual mapping</${Dn}>
      <${Bx} s=${on(2)}><small>conceptual schema</small><b>the five files of UNIVERSITY</b></${Bx}>
      <${Dn} on=${i === 3 || up}>${up ? '↑' : '↓'} conceptual/internal mapping</${Dn}>
      <${Bx} s=${on(3)}><small>internal schema</small><b>record lengths, index on number</b></${Bx}>
      <${Dn} on=${i === 4 || up}>${up ? '↑' : '↓'}</${Dn}><${Bx} s=${i === 4 ? 'ok' : up ? 'on' : ''}><b>Stored database</b></${Bx}></${Fg}>`;
  }

  /* ── section 5: a change that does not travel up ── */
  const CH = [
    { top: [0, 1, 2], lv: 3, map: 2, what: '+ a new field in GRADE_REPORT',
      en: ['<b>Logical:</b> we change the <b>conceptual schema</b>: a new field in GRADE_REPORT.', 'Only the <b>mapping</b> above it is changed (it is kept in the catalog).', 'The TRANSCRIPT view and its programs stay <b>the same</b>. This is <b>logical data independence</b>, the harder one.'],
      ar: ['النوع الـ <b>logical</b>: غيّرنا الـ <b>conceptual schema</b>، field جديد في GRADE_REPORT.', 'الـ <b>mapping</b> اللي فوقه بس هو اللي اتغير (وهو متخزن في الـ catalog).', 'الـ TRANSCRIPT view وبرامجها <b>زي ما هم</b>. وده الـ <b>logical data independence</b>، وهو الأصعب.'] },
    { top: [0, 1, 2, 3, 4], lv: 5, map: 4, what: '+ an index on Semester and Year',
      en: ['<b>Physical:</b> we change the <b>internal schema</b>: an index to find sections faster.', 'Only the <b>conceptual/internal mapping</b> is changed.', 'The conceptual schema and everything above stay <b>the same</b>: "list all sections of fall 2008" is not rewritten. <b>Physical data independence.</b>'],
      ar: ['النوع الـ <b>physical</b>: غيّرنا الـ <b>internal schema</b>، عملنا index عشان نلاقي السكاشن أسرع.', 'الـ <b>conceptual/internal mapping</b> بس هو اللي اتغير.', 'الـ conceptual وكل اللي فوقه <b>زي ما هم</b>، والـ query بتاعة سكاشن fall 2008 متتكتبش من جديد. ده <b>physical data independence</b>.'] }];
  const LV = ['Programs', 'External schemas', 'mapping', 'Conceptual schema', 'mapping', 'Internal schema'];
  function IndRun({ ar, c, tabs }) {
    const steps = c.en.map((e, j) => ({ en: e, ar: c.ar[j] })), [i, ctl] = useSteps(3, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${G} c="1fr" gap="4px">${LV.map((l, j) => { const chg = j === c.lv, mp = j === c.map && i > 0, same = i === 2 && c.top.includes(j) && j !== c.map;
        return html`<${Bx} key=${j} s=${chg ? 'bad' : mp ? 'on' : same ? 'ok' : j > c.lv || l === 'mapping' ? 'dash' : ''}><div style=${{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}><span style=${{ fontWeight: l === 'mapping' ? 500 : 700 }}>${l}</span><span>${chg ? 'CHANGED' : mp ? 'adjusted' : same ? 'same ✓' : ''}</span></div>${chg && html`<small style=${{ textAlign: 'left' }}>${c.what}</small>`}</${Bx}>`; })}</${G}></${Fg}>`;
  }
  function Independence({ ar }) {
    const [k, setK] = useState(0);
    return html`<${IndRun} key=${k} ar=${ar} c=${CH[k]} tabs=${html`<${Tabs} items=${['Logical', 'Physical']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 6: set-at-a-time against record-at-a-time ── */
  const PPL = [['Smith', 'CS'], ['Brown', 'CS'], ['Mona', 'MATH']];
  function DmlRun({ ar, k, tabs }) {
    const cs = PPL.filter(r => r[1] === 'CS').map(r => r[0]);
    const steps = k ? PPL.map((r, j) => ({ en: 'Turn ' + (j + 1) + ' of the loop: get <b>one</b> record, look at Major. ' + (r[1] === 'CS' ? 'It is CS, so keep ' + r[0] + '.' : 'It is ' + r[1] + ', so skip ' + r[0] + '.') + (j === PPL.length - 1 ? ' The programmer wrote <b>how</b>, inside a host language.' : ''), ar: 'اللفة رقم ' + (j + 1) + ': هات record <b>واحد</b> وبص على الـ Major. ' + (r[1] === 'CS' ? 'طلع CS فناخده.' : 'طلع حاجة تانية فنسيبه.') + (j === PPL.length - 1 ? ' المبرمج هو اللي كتب <b>إزاي</b>، جوه لغة برمجة.' : '') }))
      : [{ en: '<b>High-level DML</b> (SQL): one statement says <b>what</b> we want: the names of the CS students.', ar: 'الـ <b>high-level DML</b> زي SQL: جملة واحدة بتقول <b>عايزين إيه</b>، أسامي طلبة الـ CS.' }, { en: 'The DBMS returns the <b>whole set at once</b>. No loop. That is <b>set-at-a-time</b>.', ar: 'الـ DBMS رجّع <b>المجموعة كلها مرة واحدة</b> من غير loop. وده معنى <b>set-at-a-time</b>.' }];
    const [i, ctl] = useSteps(steps.length, 3800), out = k ? PPL.slice(0, i + 1).filter(r => r[1] === 'CS').map(r => r[0]) : i ? cs : [];
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <${Bx} l=${true} s="on"><div style=${{ fontFamily: 'var(--mono)', fontSize: '.78rem', whiteSpace: 'pre', minHeight: '66px' }}>${k ? 'for each STUDENT record:\n  get the next record\n  if Major = CS:\n    print Name' : 'SELECT Name\nFROM   STUDENT\nWHERE  Major = \'CS\';'}</div></${Bx}>
      <div style=${{ height: '7px' }}></div><${Tb} name="STUDENT (part; Mona is ours)" cols="1fr 1fr" head=${['Name', 'Major']} rows=${PPL} hi=${r => k ? r === PPL[i] : i === 1 && r[1] === 'CS'} />
      <${Say} s="k">${out.length ? 'Result: ' + out.join(', ') : 'Result: (nothing yet)'}</${Say}></${Fg}>`;
  }
  function DmlSets({ ar }) {
    const [k, setK] = useState(0);
    return html`<${DmlRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['Set-at-a-time', 'Record-at-a-time']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 8: four kinds of users, four roads through the modules ── */
  const ROADS = [
    ['Casual', [['Interactive query', 'A casual user writes an <b>interactive query</b>.', 'الـ casual user بيكتب <b>interactive query</b>.'], ['Query compiler', 'The <b>query compiler</b> parses and validates it.', 'الـ <b>query compiler</b> بيحللها ويتأكد إنها صح.'], ['Query optimizer', 'The <b>optimizer</b> rearranges and reorders the operations.', 'الـ <b>query optimizer</b> بيعيد ترتيب العمليات.'], ['Runtime database processor', 'The <b>runtime database processor</b> executes the query plan.', 'الـ <b>runtime database processor</b> بينفذ خطة الـ query.'], ['Stored data manager', 'The <b>stored data manager</b> moves data between disk and main memory, with the help of the operating system.', 'الـ <b>stored data manager</b> بينقل البيانات بين الـ disk والـ memory بمساعدة الـ operating system.']]],
    ['Programmer', [['Application program', 'The programmer writes a program in a <b>host language</b> such as Java, with DML inside.', 'المبرمج بيكتب برنامج بـ <b>host language</b> زي Java، وجواه أوامر DML.'], ['Precompiler', 'The <b>precompiler</b> takes the DML commands out.', 'الـ <b>precompiler</b> بيطلّع أوامر الـ DML من البرنامج.'], ['DML compiler + host compiler', 'The DML goes to the <b>DML compiler</b>, the rest to the host language compiler.', 'أوامر الـ DML بتروح للـ <b>DML compiler</b>، والباقي للـ compiler بتاع اللغة.'], ['Compiled transactions', 'The result: <b>compiled (canned) transactions</b>, ready for others to run.', 'والناتج <b>compiled (canned) transactions</b> جاهزة لغيره يشغّلها.']]],
    ['Parametric', [['Parameters', 'The bank teller types only the <b>parameters</b>: account number and amount.', 'موظف البنك بيكتب الـ <b>parameters</b> بس: رقم الحساب والمبلغ.'], ['Compiled transactions', 'They go into a transaction that is <b>already compiled</b>. Each execution is a <b>separate transaction</b>.', 'بيدخلوا في transaction <b>متجهزة قبل كده</b>. وكل تنفيذ <b>transaction لوحدها</b>.'], ['Runtime database processor', 'The <b>runtime database processor</b> executes it, with concurrency control and recovery.', 'الـ <b>runtime database processor</b> بينفذها، ومعاه الـ concurrency control والـ recovery.'], ['Stored data manager', 'The <b>stored data manager</b> reads and writes on the disk.', 'الـ <b>stored data manager</b> بيقرا ويكتب على الـ disk.']]],
    ['DBA', [['DDL statements', 'The <b>DBA staff</b> define the database with the <b>DDL</b>, and tune it with privileged commands.', 'الـ <b>DBA staff</b> بيعرّفوا الـ database بالـ <b>DDL</b>، ويظبطوها بأوامر خاصة.'], ['DDL compiler', 'The <b>DDL compiler</b> processes the schema definitions.', 'الـ <b>DDL compiler</b> بيعالج تعريفات الـ schema.'], ['System catalog', 'The descriptions are stored in the <b>catalog</b>: file names and sizes, data types, mappings, constraints.', 'الوصف بيتخزن في الـ <b>catalog</b>: أسامي وأحجام الملفات، وأنواع البيانات، والـ mapping، والقيود.']]]];
  function RoadRun({ ar, r, tabs }) {
    const steps = r[1].map(x => ({ en: x[1], ar: x[2] })), [i, ctl] = useSteps(steps.length, 3800);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      <div style=${{ minHeight: '196px' }}>${r[1].map((x, j) => html`<div key=${j}>${j > 0 && html`<${Dn} on=${j <= i} />`}<${Bx} s=${j === i ? 'on' : j < i ? 'ok' : ''}><b>${x[0]}</b></${Bx}></div>`)}</div></${Fg}>`;
  }
  function Modules({ ar }) {
    const [k, setK] = useState(0);
    return html`<${RoadRun} key=${k} ar=${ar} r=${ROADS[k]} tabs=${html`<${Tabs} two=${true} items=${ROADS.map(r => r[0])} v=${k} set=${setK} />`} />`;
  }

  /* ── section 12: where does the work happen? one machine, or client and server ── */
  const WORK = [
    [['Terminal: display only', 'The user types on a <b>terminal</b>. It only displays; it does not run the program.', 'المستخدم بيكتب على <b>terminal</b>. دي بتعرض بس ومش بتشغّل البرنامج.'], ['User interface', 'Even the <b>user interface processing</b> is done on the central machine.', 'حتى <b>الـ user interface</b> بيتعالج على الجهاز المركزي.'], ['Application programs', 'The <b>application program</b> runs there too.', 'والـ <b>application program</b> شغال هناك برضه.'], ['DBMS + database', 'And the <b>DBMS</b>. All on <b>one machine</b>: centralized.', 'والـ <b>DBMS</b> كمان. كله على <b>جهاز واحد</b>، يعني centralized.']],
    [['User interface', 'The <b>client</b> handles the <b>user interface programs</b>.', 'الـ <b>client</b> عليه <b>برامج الـ user interface</b>.'], ['Application programs', 'And the <b>application programs</b>, on the user\'s own machine.', 'وعليه كمان الـ <b>application programs</b>، على جهاز المستخدم نفسه.'], ['ODBC / JDBC', 'Through <b>ODBC</b> (an API) or <b>JDBC</b> (for Java) the client program <b>calls the DBMS</b>.', 'عن طريق <b>ODBC</b> (وهي API) أو <b>JDBC</b> بتاعة Java برنامج الـ client <b>بينادي الـ DBMS</b>.'], ['DBMS + database', 'The <b>server</b> handles <b>query and transaction functionality related to SQL</b>, and answers.', 'الـ <b>server</b> عليه <b>الـ queries والـ transactions بتاعة الـ SQL</b>، وبيرد.']]];
  function TwoRun({ ar, k, tabs }) {
    const w = WORK[k], steps = w.map(x => ({ en: x[1], ar: x[2] })), [i, ctl] = useSteps(4, 4200), B = j => html`<${Bx} s=${i === j ? 'on' : i > j ? 'ok' : ''}><b>${w[j][0]}</b></${Bx}>`;
    const M = (name, kids) => html`<div className="dbv2-bx" style=${{ borderColor: 'var(--graphite)', borderWidth: '2px' }}><small style=${{ fontWeight: 700, marginBottom: '4px' }}>${name}</small><${G} c="1fr" gap="4px">${kids}</${G}></div>`;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}<div style=${{ minHeight: '206px' }}>
      ${k ? html`<div>${M('CLIENT machine', html`<${React.Fragment}>${B(0)}${B(1)}</${React.Fragment}>`)}<${Dn} on=${i === 2}>↕ network: ODBC / JDBC ↕</${Dn}>${M('SERVER machine', B(3))}</div>`
        : html`<div>${B(0)}<${Dn} on=${i > 0}>↕ network ↕</${Dn}>${M('ONE machine (mainframe)', html`<${React.Fragment}>${B(1)}${B(2)}${B(3)}</${React.Fragment}>`)}</div>`}</div></${Fg}>`;
  }
  function TwoTier({ ar }) {
    const [k, setK] = useState(1);
    return html`<${TwoRun} key=${k} ar=${ar} k=${k} tabs=${html`<${Tabs} items=${['Centralized', 'Two-tier']} v=${k} set=${setK} />`} />`;
  }

  /* ── section 13: a student opens the results page ── */
  const ASK = [
    { at: [0, 1, 2, 1, 0], msg: ['student number', 'allowed ✓, prepares the query', 'runs it: the grades', 'grades → Web page', 'shows the page'],
      en: ['<b>Presentation layer:</b> the browser shows the page and takes the student number.', '<b>Business logic layer:</b> the Web server checks that he may see this result, and prepares the query.', '<b>Database services layer:</b> the database server runs the query and returns the grades.', 'The Web server <b>formats the grades into a dynamic Web page</b>.', 'The browser displays it. Down three tiers and up again.'],
      ar: ['طبقة الـ <b>presentation</b>: الـ browser بيعرض الصفحة وبياخد رقم الطالب.', 'طبقة الـ <b>business logic</b>: الـ web server بيتأكد إن من حقه يشوف النتيجة ويجهز الـ query.', 'طبقة الـ <b>database services</b>: الـ database server بينفذ الـ query ويرجّع الدرجات.', 'الـ web server <b>بيعمل الدرجات صفحة ويب ديناميكية</b>.', 'والـ browser بيعرضها. نزلنا تلات طبقات وطلعنا تاني.'] },
    { at: [0, 1, 0], msg: ['number of a colleague', 'not allowed ✗', 'shows: not allowed'],
      en: ['Now he types the number of a <b>colleague</b> (our example).', 'The <b>rule is checked in the middle</b>, before anything is passed down to the DBMS.', 'The answer is no, and the <b>database server was never asked</b>.'],
      ar: ['المرة دي كتب رقم <b>زميله</b> (مثال من عندنا).', '<b>القاعدة بتتراجع في النص</b>، قبل ما أي حاجة تنزل للـ DBMS.', 'الرد لأ، والـ <b>database server محدش سأله أصلًا</b>.'] }];
  const TIER = [['Client', 'presentation layer'], ['Application / Web server', 'business logic layer'], ['Database server', 'database services layer']];
  function ThreeRun({ ar, a, tabs }) {
    const steps = a.en.map((e, j) => ({ en: e, ar: a.ar[j] })), [i, ctl] = useSteps(steps.length, 4000), at = a.at[i], no = /✗/.test(a.msg[i]);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>${tabs}
      ${TIER.map(([n, l], j) => { return html`<div key=${j}>${j > 0 && html`<${Dn} on=${i > 0 && Math.max(at, a.at[i - 1]) === j}>${i > 0 && a.at[i - 1] > at && a.at[i - 1] === j ? '↑' : '↓'}</${Dn}>`}<${Bx} s=${j === at ? (no ? 'bad' : 'on') : ''}><b>${n}</b><small>${l}</small><div style=${{ minHeight: '1.35em', fontWeight: 600 }}>${j === at ? a.msg[i] : j === 2 && a.at.length === 3 && i === 2 ? 'never asked' : ''}</div></${Bx}></div>`; })}</${Fg}>`;
  }
  function ThreeTier({ ar }) {
    const [k, setK] = useState(0);
    return html`<${ThreeRun} key=${k} ar=${ar} a=${ASK[k]} tabs=${html`<${Tabs} items=${['My result', 'A colleague\'s result']} v=${k} set=${setK} />`} />`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-schema-state': SchemaState, 'db-three-schema': ThreeSchema, 'db-independence': Independence, 'db-dml-sets': DmlSets, 'db-modules': Modules, 'db-two-tier': TwoTier, 'db-three-tier': ThreeTier });
})();

/* ── part L3 ── */
/* ── part L3 ── */
// Introduction to Database visuals, Lecture 3. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.dbv3-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.dbv3-w p{ margin:0; }
.dbv3-row{ display:grid; gap:5px; margin-bottom:7px; }
.dbv3-row button{ font:700 .76rem/1.2 var(--body); min-height:34px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; overflow-wrap:anywhere; }
.dbv3-row button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv3-lab{ font:700 .74rem/1.3 var(--body); color:var(--graphite); margin:0 0 3px !important; }
.dbv3-g{ display:grid; gap:6px; align-items:stretch; }
.dbv3-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .3s, border-color .3s; }
.dbv3-bx b{ display:block; } .dbv3-bx small{ display:block; font-size:.75rem; line-height:1.3; color:var(--graphite); }
.dbv3-bx.dbv3-l{ text-align:left; }
.dbv3-bx.dbv3-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.dbv3-bx.dbv3-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.dbv3-bx.dbv3-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.dbv3-bx.dbv3-dash{ border-style:dashed; color:var(--graphite); }
.dbv3-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); margin-bottom:6px; }
.dbv3-t > p{ background:var(--paper-2); font-weight:700; font-size:.78rem; padding:3px 8px; border-bottom:1px solid var(--line); }
.dbv3-t > p.dbv3-on{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); }
.dbv3-r{ display:grid; } .dbv3-r > span, .dbv3-r > button{ padding:3px 4px; font-size:.74rem; line-height:1.28; border:0; border-top:1px solid var(--line); min-width:0; overflow-wrap:break-word; text-align:left; background:none; color:var(--ink); }
.dbv3-r.dbv3-h > span, .dbv3-r.dbv3-h > button{ font-weight:700; color:var(--graphite); border-top:0; }
.dbv3-r > .dbv3-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)) !important; font-weight:700; color:var(--ink) !important; }
.dbv3-r > .dbv3-ok{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)) !important; font-weight:700; }
.dbv3-r > .dbv3-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)) !important; font-weight:700; }
.dbv3-r > .dbv3-off{ opacity:.38; text-decoration:line-through; }
.dbv3-r > .dbv3-pk{ text-decoration:underline; }
.dbv3-car .dbv3-r > *{ font-size:.72rem; line-height:1.2; padding:2px 2px; letter-spacing:-.02em; overflow-wrap:normal; }
.dbv3-ul{ text-decoration:underline; }
.dbv3-say{ min-height:32px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; }
.dbv3-say.dbv3-k{ color:var(--fig-k); } .dbv3-say.dbv3-bad{ color:var(--pen); } .dbv3-say.dbv3-ok{ color:var(--ok); }
.dbv3-code{ font:600 .74rem/1.55 var(--mono); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 7px; margin:0 0 6px; font-variant-ligatures:none; overflow:hidden; }
.dbv3-code > div{ white-space:pre; min-height:1.55em; padding:0 3px; border-radius:4px; } .dbv3-code > .dbv3-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); } .dbv3-code > .dbv3-off{ opacity:.28; } .dbv3-code > .dbv3-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); }
.dbv3-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; } .dbv3-svg text{ fill:var(--ink); font:600 14px var(--body); }
@media (prefers-reduced-motion: reduce){ .dbv3-bx{ transition:none; } }
`;
  if (!document.getElementById('dbv3-css')) { const s = document.createElement('style'); s.id = 'dbv3-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).map(x => 'dbv3-' + x).join(' ');
  const Lt = s => '<bdi dir="ltr">' + s + '</bdi>';
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there
  const Bx = ({ s, l, children, span }) => html`<div className=${cx('bx', s, l && 'l')} style=${span ? { gridColumn: '1 / -1' } : null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="dbv3-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Say = ({ s, children }) => html`<p className=${cx('say', s)}>${children}</p>`;
  const Pick = ({ items, v, set, cols, lab }) => html`<div>${lab && html`<p className="dbv3-lab">${lab}</p>`}<div className="dbv3-row" style=${{ gridTemplateColumns: cols || `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div></div>`;
  // table: rows of plain cells; mark(rowIndex, colIndex) gives a cell state, col(colIndex) a header state
  const Tb = ({ name, nameOn, cols, head, rows, mark, col }) => html`<div className="dbv3-t">${name && html`<p className=${nameOn ? 'dbv3-on' : ''}>${name}</p>`}<div className="dbv3-r dbv3-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j} className=${cx(col && col(j))}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className="dbv3-r" style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j} className=${cx(mark && mark(i, j))}>${c}</span>`)}</div>`)}</div>`;
  const Shell = ({ ar, cap, children, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="dbv3-w" dir="ltr">${children}</div></div><${Cap} ...${cap} showAr=${ar} />${bar}</figure>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<${Shell} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${children}</${Shell}>`;

  // the figures of the lecture: STUDENT, CAR and the COMPANY state. Every answer below is computed from these rows.
  const STU = [['Benjamin Bayer', '305-61-2435', '19', '3.21'], ['Chung-cha Kim', '381-62-1245', '18', '2.89'], ['Dick Davidson', '422-11-2320', '25', '3.53'], ['Rohan Panchal', '489-22-1100', '28', '3.93'], ['Barbara Benson', '533-69-1238', '19', '3.25']];
  const CARH = ['License_number', 'Engine_serial_number', 'Make', 'Model', 'Year'];
  const CAR = [['Texas ABC-739', 'A69352', 'Ford', 'Mustang', '02'], ['Florida TVP-347', 'B43696', 'Oldsmobile', 'Cutlass', '05'], ['New York MPO-22', 'X83554', 'Oldsmobile', 'Delta', '01'], ['California 432-TFY', 'C43742', 'Mercedes', '190-D', '99'], ['California RSK-629', 'Y82935', 'Toyota', 'Camry', '04'], ['Texas RSK-629', 'U028365', 'Jaguar', 'XJS', '04']];
  const DB = {
    EMPLOYEE: { h: ['Fname', 'Lname', 'Ssn', 'Salary', 'Super_ssn', 'Dno'], pk: ['Ssn'], r: [['John', 'Smith', '123456789', '30000', '333445555', '5'], ['Franklin', 'Wong', '333445555', '40000', '888665555', '5'], ['Alicia', 'Zelaya', '999887777', '25000', '987654321', '4'], ['Jennifer', 'Wallace', '987654321', '43000', '888665555', '4'], ['Ramesh', 'Narayan', '666884444', '38000', '333445555', '5'], ['Joyce', 'English', '453453453', '25000', '333445555', '5'], ['Ahmad', 'Jabbar', '987987987', '25000', '987654321', '4'], ['James', 'Borg', '888665555', '55000', 'NULL', '1']] },
    DEPARTMENT: { h: ['Dname', 'Dnumber', 'Mgr_ssn'], pk: ['Dnumber'], r: [['Research', '5', '333445555'], ['Administration', '4', '987654321'], ['Headquarters', '1', '888665555']] },
    DEPT_LOCATIONS: { h: ['Dnumber', 'Dlocation'], pk: ['Dnumber', 'Dlocation'], r: [['1', 'Houston'], ['4', 'Stafford'], ['5', 'Bellaire'], ['5', 'Sugarland'], ['5', 'Houston']] },
    PROJECT: { h: ['Pname', 'Pnumber', 'Plocation', 'Dnum'], pk: ['Pnumber'], r: [['ProductX', '1', 'Bellaire', '5'], ['ProductY', '2', 'Sugarland', '5'], ['ProductZ', '3', 'Houston', '5'], ['Computerization', '10', 'Stafford', '4'], ['Reorganization', '20', 'Houston', '1'], ['Newbenefits', '30', 'Stafford', '4']] },
    WORKS_ON: { h: ['Essn', 'Pno', 'Hours'], pk: ['Essn', 'Pno'], r: [['123456789', '1', '32.5'], ['123456789', '2', '7.5'], ['666884444', '3', '40.0'], ['453453453', '1', '20.0'], ['453453453', '2', '20.0'], ['333445555', '2', '10.0'], ['333445555', '3', '10.0'], ['333445555', '10', '10.0'], ['333445555', '20', '10.0'], ['999887777', '30', '30.0'], ['999887777', '10', '10.0'], ['987987987', '10', '35.0'], ['987987987', '30', '5.0'], ['987654321', '30', '20.0'], ['987654321', '20', '15.0'], ['888665555', '20', 'NULL']] },
    DEPENDENT: { h: ['Essn', 'Dependent_name', 'Relationship'], pk: ['Essn', 'Dependent_name'], r: [['333445555', 'Alice', 'Daughter'], ['333445555', 'Theodore', 'Son'], ['333445555', 'Joy', 'Spouse'], ['987654321', 'Abner', 'Spouse'], ['123456789', 'Michael', 'Son'], ['123456789', 'Alice', 'Daughter'], ['123456789', 'Elizabeth', 'Spouse']] }
  };
  // the 8 foreign keys of COMPANY: [from relation, attribute, to relation, attribute]
  const FKS = [['EMPLOYEE', 'Super_ssn', 'EMPLOYEE', 'Ssn'], ['EMPLOYEE', 'Dno', 'DEPARTMENT', 'Dnumber'], ['DEPARTMENT', 'Mgr_ssn', 'EMPLOYEE', 'Ssn'], ['DEPT_LOCATIONS', 'Dnumber', 'DEPARTMENT', 'Dnumber'], ['PROJECT', 'Dnum', 'DEPARTMENT', 'Dnumber'], ['WORKS_ON', 'Essn', 'EMPLOYEE', 'Ssn'], ['WORKS_ON', 'Pno', 'PROJECT', 'Pnumber'], ['DEPENDENT', 'Essn', 'EMPLOYEE', 'Ssn']];
  const at = (R, row, a) => row[DB[R].h.indexOf(a)];
  const where = (R, a, v) => DB[R].r.filter(r => at(R, r, a) === v);

  /* ── section 1: the parts of a relation, one name at a time ── */
  function Parts({ ar }) {
    const steps = [
      { en: 'The <b>relation name</b> is STUDENT. In everyday words: the table.', ar: 'اسم الـ <b>relation</b> هو STUDENT، يعني الجدول بالكلام العادي.' },
      { en: 'The column headers are the <b>attributes</b>. The figure has 7, so the <b>degree is 7</b>. Four are drawn here.', ar: 'عناوين الأعمدة هي الـ <b>attributes</b>. الرسمة فيها 7، يبقى الـ <b>degree بـ 7</b>. راسمين هنا 4 منهم بس.' },
      { en: 'One row is one <b>tuple</b>: a fact about one student. This one is Dick Davidson.', ar: 'الصف الواحد اسمه <b>tuple</b>: حقيقة عن طالب واحد. وده صف Dick Davidson.' },
      { en: 'All the rows of now are the <b>relation state</b> r. Here m = <b>' + STU.length + '</b> tuples. The state changes; the schema rarely does.', ar: 'كل الصفوف الموجودة دلوقتي هي الـ <b>relation state</b>. عندنا <b>' + STU.length + '</b> صفوف. الـ state بتتغير، والـ schema نادر لما يتغير.' },
      { en: 'The allowed values of a column are its <b>domain</b>. dom(Age) = integers from 15 to 80. All five ages are inside it.', ar: 'القيم المسموح بيها في العمود هي الـ <b>domain</b> بتاعه. العمر رقم صحيح من 15 لـ 80، والخمسة كلهم جوه المدى.' },
      { en: 'One cell: <b>t[Age] = 25</b>, also written <b>t.Age</b>. The value is <b>atomic</b>: never split.', ar: 'خانة واحدة: ' + Lt('<b>t[Age] = 25</b>') + ' وممكن تتكتب ' + Lt('<b>t.Age</b>') + '. والقيمة <b>atomic</b>، يعني مش بتتقسم.' }];
    const [i, ctl] = useSteps(steps.length, 4200);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Tb} name="STUDENT" nameOn=${i === 0} cols="1.35fr 1.15fr .5fr .55fr" head=${['Name', 'Ssn', 'Age', 'Gpa']} rows=${STU}
        col=${() => i === 1 ? 'on' : ''} mark=${(r, c) => (i === 2 && r === 2) || i === 3 || (i === 4 && c === 2) || (i === 5 && r === 2 && c === 2) ? 'on' : ''} />
      <p className="dbv3-lab">Not drawn here: Home_phone, Address, Office_phone</p>
      <${Say} s="k">${['relation = table', 'attribute = column', 'tuple = row', 'state = the rows of now', 'domain = the valid values', 'value = one cell'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 5: superkey, key, or nothing? on the CAR rows ── */
  const KEYS = [[0], [1]];   // the candidate keys of CAR (rules of the miniworld)
  const inc = (big, small) => small.every(x => big.includes(x));
  function carTest(sel) {
    const seen = {}, dup = [];
    CAR.forEach((r, i) => { const k = sel.map(c => r[c]).join('|'); (seen[k] = seen[k] || []).push(i); });
    Object.values(seen).forEach(g => { if (g.length > 1) dup.push(...g); });
    const sup = KEYS.some(k => inc(sel, k)), min = sup && !sel.some(x => { const rest = sel.filter(y => y !== x); return rest.length && KEYS.some(k => inc(rest, k)); });
    return { dup, sup, min };
  }
  function KeyFinder({ ar }) {
    const [sel, setSel] = useState([0]);
    const { dup, sup, min } = carTest(sel), n = '{' + sel.map(c => CARH[c]).join(', ') + '}';
    const flip = c => setSel(sel.includes(c) ? sel.filter(x => x !== c) : sel.concat(c).sort());
    const extra = sup && !min ? sel.filter(x => KEYS.some(k => inc(sel.filter(y => y !== x), k))).map(c => CARH[c]) : [];
    let s, v, cap;
    if (!sel.length) { s = ''; v = 'Tap a column name'; cap = { en: 'Tap one or more column names. Together they form a set of attributes.', ar: 'دوس على اسم عمود أو أكتر. الأعمدة اللي اخترتها مع بعض هي المجموعة اللي بنختبرها.' }; }
    else if (dup.length) { s = 'bad'; v = 'Not a superkey ✗'; cap = { en: 'Rows ' + dup.map(x => x + 1).join(', ') + ' repeat a value for this set. So: <b>not a superkey</b>.', ar: 'الصفوف ' + Lt(dup.map(x => x + 1).join(', ')) + ' فيها قيمة متكررة للمجموعة دي. طالما اتكررت يبقى <b>مش superkey</b>.' }; }
    else if (!sup) { s = 'bad'; v = 'Unique today only ✗'; cap = { en: 'No repetition in these 6 rows, but it must hold in <b>every</b> state. Tomorrow another car may repeat it.', ar: 'مفيش تكرار دلوقتي، بس لازم يصح في <b>كل</b> الـ states. بكرة عربية تانية ممكن تكرره.' }; }
    else if (min) { s = 'ok'; v = sel[0] === 0 ? 'Candidate key, and the primary key ✓' : 'Candidate key ✓'; cap = { en: 'Always unique and <b>minimal</b>: a <b>key</b>, one of the two candidates. ' + (sel[0] === 0 ? 'Underlined, so it is the <b>primary key</b>.' : 'It was not chosen as the primary key.'), ar: 'دايمًا unique و<b>minimal</b>، يبقى <b>key</b>، وهو واحد من اتنين candidates. ' + (sel[0] === 0 ? 'وتحته خط، يعني هو الـ <b>primary key</b>.' : 'بس مش هو اللي اخترناه primary.') }; }
    else { s = 'on'; v = 'Superkey, but not a key'; cap = { en: 'Unique, but <b>not minimal</b>: remove ' + extra.join(' or ') + ' and it stays unique.', ar: 'مش بيتكرر، بس <b>مش minimal</b>: نقدر نشيل منه حاجة ويفضل unique.' }; }
    const W = '1.02fr .92fr 1.12fr .86fr .55fr';
    return html`<${Shell} ar=${ar} cap=${cap}>
      <div className="dbv3-t dbv3-car"><p>CAR: tap the column names</p><div className="dbv3-r dbv3-h" style=${{ gridTemplateColumns: W }}>${['License_|number', 'Engine_|serial_|number', 'Make', 'Model', 'Year'].map((h, c) => html`<button key=${c} aria-pressed=${String(sel.includes(c))} aria-label=${CARH[c]} className=${cx(sel.includes(c) && 'on', c === 0 && 'pk')} onClick=${() => flip(c)}>${h.split('|').map((x, k) => html`<span key=${k}>${x}<wbr /></span>`)}</button>`)}</div>
        ${CAR.map((r, i) => html`<div key=${i} className="dbv3-r" style=${{ gridTemplateColumns: W }}>${r.map((x, c) => html`<span key=${c} className=${cx(sel.includes(c) && (dup.includes(i) ? 'bad' : 'on'))}>${x}</span>`)}</div>`)}</div>
      <${Bx} s=${s}><small>${sel.length ? n : 'empty set'}</small><b>${v}</b></${Bx}></${Shell}>`;
  }

  /* ── section 8: one new salary, three rules, three ways to look ── */
  function SalaryRules({ ar }) {
    const V = [28000, 24000, 45000, -5], [k, setK] = useState(0), old = +at('EMPLOYEE', where('EMPLOYEE', 'Ssn', '999887777')[0], 'Salary'), boss = +at('EMPLOYEE', where('EMPLOYEE', 'Ssn', '987654321')[0], 'Salary'), x = V[k];
    const R = [
      ['State constraint', 'Salary > 0', 'looks at: the new state', x > 0],
      ['Semantic (business rule)', 'Salary ≤ supervisor (' + boss + ')', 'looks at: two employees', x <= boss],
      ['Transition constraint', 'Salary can only increase', 'looks at: old and new (' + old + ' → ' + x + ')', x > old]];
    const bad = R.filter(r => !r[3]);
    const cap = !bad.length ? { en: 'All three rules hold. The change is accepted.', ar: 'التلات قواعد ماشيين تمام، فالتعديل مقبول.' }
      : { en: 'Broken: <b>' + bad.map(r => r[1]).join('</b> and <b>') + '</b>. ' + (bad.length === 1 && bad[0] === R[2] ? 'The new state alone looks fine. Only a comparison with the <b>old</b> state shows the mistake.' : bad.length === 1 ? 'You must compare her with her supervisor, Jennifer Wallace.' : 'A negative salary breaks the state rule and is also a decrease.'),
        ar: bad.length === 1 && bad[0] === R[2] ? 'لو بصينا على الـ state الجديدة لوحدها هتبان سليمة. الغلطة بتظهر بس لما نقارنها بـ <b>القديمة</b>، وده معنى transition.' : bad.length === 1 ? 'المرتب بقى أعلى من مرتب المديرة Jennifer Wallace، فاتكسرت الـ business rule.' : 'المرتب بالسالب بيكسر الـ state constraint، وكمان أقل من القديم فبيكسر الـ transition.' };
    return html`<${Shell} ar=${ar} cap=${cap}>
      <${Pick} lab=${'Alicia Zelaya earns ' + old + '. New salary:'} items=${V.map(String)} v=${k} set=${setK} />
      <div className="dbv3-g">${R.map(r => html`<${Bx} key=${r[0]} l=${true} s=${r[3] ? 'ok' : 'bad'}><small>${r[0]}</small><b>${r[3] ? '✓ ' : '✗ '}${r[1]}</b><small>${r[2]}</small></${Bx}>`)}</div></${Shell}>`;
  }

  /* ── section 9: follow one employee through the six relations ── */
  function Follow({ ar }) {
    const E = DB.EMPLOYEE.r, [k, setK] = useState(1), e = E[k], ssn = e[2];
    const dep = where('DEPARTMENT', 'Dnumber', e[5])[0], sup = where('EMPLOYEE', 'Ssn', e[4])[0], under = where('EMPLOYEE', 'Super_ssn', ssn), mg = where('DEPARTMENT', 'Mgr_ssn', ssn)[0], wo = where('WORKS_ON', 'Essn', ssn), dp = where('DEPENDENT', 'Essn', ssn);
    const none = '(none)';
    return html`<${Shell} ar=${ar} cap=${{ en: 'Each line follows one <b>foreign key</b> of ' + e[0] + ' ' + e[1] + '. Without foreign keys the six tables would be six separate lists.', ar: 'كل سطر ماشي ورا <b>foreign key</b> واحد بتاع ' + e[0] + '. من غير الـ foreign keys كان الست جداول هيبقوا ست لستات ملهمش علاقة ببعض.' }}>
      <${Pick} items=${E.map(r => r[0])} v=${k} set=${setK} cols="repeat(4, minmax(0,1fr))" />
      <${Bx} s="on"><b>${e[0] + ' ' + e[1]}</b><small>${'Ssn ' + ssn + ', Super_ssn ' + e[4] + ', Dno ' + e[5]}</small></${Bx}>
      <div style=${{ height: '6px' }}></div>
      <${Tb} cols="minmax(0,.8fr) minmax(0,1.2fr)" head=${['Foreign key', 'What we find']} rows=${[
        ['Dno', dep[0] + ' (' + dep[1] + ')'], ['Super_ssn', sup ? 'supervisor: ' + sup[0] + ' ' + sup[1] : 'NULL: no supervisor'], ['Super_ssn of others', under.length ? 'supervises ' + under.map(r => r[0]).join(', ') : none],
        ['Mgr_ssn', mg ? 'manages ' + mg[0] : none], ['WORKS_ON', 'projects ' + wo.map(r => r[1]).join(', ')], ['DEPENDENT', dp.length ? dp.map(r => r[1]).join(', ') : none]]} mark=${(r, c) => c === 0 ? 'pk' : ''} /></${Shell}>`;
  }

  /* ── section 10: the eight arrows ── */
  // boxes hold only the key and foreign key attributes; the drawing is 314 wide
  const RH = 21, BOX = { EMPLOYEE: [32, 4, 106, ['Ssn', 'Super_ssn', 'Dno']], DEPARTMENT: [32, 110, 106, ['Dnumber', 'Mgr_ssn']], PROJECT: [32, 195, 106, ['Pnumber', 'Dnum']], WORKS_ON: [184, 4, 126, ['Essn', 'Pno']], DEPENDENT: [184, 92, 126, ['Essn', 'Dependent_name']], DEPT_LOCATIONS: [184, 180, 126, ['Dnumber', 'Dlocation']] };
  const yOf = (R, a) => BOX[R][1] + RH * (BOX[R][3].indexOf(a) + 1) + RH / 2;
  // side ('l' left margin or 'g' gutter) and lane x, small offset at the target so arrow heads do not cover each other
  const LANE = [['l', 20, 4], ['l', 12, -4], ['l', 4, -3], ['g', 160, 4], ['l', 22, 5], ['g', 152, -5], ['g', 168, 0], ['g', 144, 4]];
  const path = j => {
    const [R1, a1, R2, a2] = FKS[j], [side, x, o] = LANE[j], y1 = yOf(R1, a1), y2 = yOf(R2, a2) + o, [bx, , w] = BOX[R1], to = side === 'l' ? BOX[R2][0] : BOX[R2][0] + BOX[R2][2], from = side === 'l' ? bx : (bx > 160 ? bx : bx + w);
    return { d: `M${from} ${y1}H${x}V${y2}H${to + (side === 'l' ? -7 : 7)}`, head: side === 'l' ? `${to},${y2} ${to - 9},${y2 - 5} ${to - 9},${y2 + 5}` : `${to},${y2} ${to + 9},${y2 - 5} ${to + 9},${y2 + 5}` };
  };
  const MEAN = [['supervisor of the employee', 'المدير المباشر للموظف'], ['department of the employee', 'القسم اللي الموظف فيه'], ['manager of the department', 'مدير القسم'], ['department of the location', 'القسم صاحب المكان'], ['controlling department', 'القسم المسؤول عن المشروع'], ['employee who works', 'الموظف اللي شغال'], ['project worked on', 'المشروع اللي شغالين عليه'], ['employee of the dependent', 'الموظف اللي التابع ده تبعه']];
  function Arrows({ ar }) {
    const ends = {}; FKS.forEach(f => { const k = f[2] + '.' + f[3]; ends[k] = (ends[k] || 0) + 1; });
    const steps = [{ en: 'Six relations. Only the primary keys (underlined) and the foreign keys are drawn.', ar: 'عندنا ست relations. راسمين بس الـ primary keys (اللي تحتها خط) والـ foreign keys.' }]
      .concat(FKS.map((f, j) => ({ en: 'Arrow ' + (j + 1) + ': <b>' + f[0] + '.' + f[1] + '</b> → <b>' + f[2] + '.' + f[3] + '</b>: ' + MEAN[j][0] + '.', ar: 'السهم رقم ' + (j + 1) + ': ' + MEAN[j][1] + '. السهم بيطلع من الـ <b>foreign key</b> وبيروح للـ <b>primary key</b>.' })))
      .concat([{ en: 'All <b>' + FKS.length + '</b> arrows: ' + Object.entries(ends).map(([k, n]) => n + ' to ' + k).join(', ') + '.', ar: 'كده <b>' + FKS.length + '</b> أسهم: ' + ends['EMPLOYEE.Ssn'] + ' رايحين لرقم الموظف، و ' + ends['DEPARTMENT.Dnumber'] + ' لرقم القسم، و ' + ends['PROJECT.Pnumber'] + ' لرقم المشروع.' }]);
    const [i, ctl] = useSteps(steps.length, 3200), act = i >= 1 && i <= FKS.length ? FKS[i - 1] : null;
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><svg className="dbv3-svg" viewBox="0 0 314 262" role="img" aria-label="Referential integrity arrows of the COMPANY schema">
      ${Object.entries(BOX).map(([R, [x, y, w, as]]) => html`<g key=${R}><rect x=${x} y=${y} width=${w} height=${RH * (as.length + 1)} rx="4" fill="var(--paper)" stroke="var(--graphite)" strokeWidth="1.3" /><rect x=${x} y=${y} width=${w} height=${RH} rx="4" fill="var(--paper-2)" stroke="var(--graphite)" strokeWidth="1.3" />
        <text x=${x + w / 2} y=${y + 15.5} textAnchor="middle" style=${{ fontWeight: 800 }} ...${R === 'DEPT_LOCATIONS' ? { textLength: 118, lengthAdjust: 'spacingAndGlyphs' } : {}}>${R}</text>
        ${as.map((a, j) => { const on = act && ((act[0] === R && act[1] === a) || (act[2] === R && act[3] === a)); return html`<g key=${a}>${on && html`<rect x=${x + 1.5} y=${y + RH * (j + 1) + 1} width=${w - 3} height=${RH - 2} fill="color-mix(in srgb, var(--fig-k) 28%, var(--paper))" />`}<text x=${x + 8} y=${y + RH * (j + 1) + 15} style=${{ fontWeight: on ? 800 : 500, textDecoration: DB[R].pk.includes(a) ? 'underline' : 'none' }}>${a}</text></g>`; })}</g>`)}
      ${FKS.map((f, j) => { if (i < j + 1) return null; const on = i === j + 1 || i > FKS.length, p = path(j), c = on ? 'var(--fig-k)' : 'var(--faint)'; return html`<g key=${j}><path d=${p.d} fill="none" stroke=${c} strokeWidth=${i === j + 1 ? 3 : 1.8} /><polygon points=${p.head} fill=${c} /></g>`; })}</svg></${Fg}>`;
  }

  /* ── section 11: the bouncer checks every insert, delete and update ── */
  const isInt = v => /^\d+$/.test(v), nul = v => v === 'NULL';
  const refsTo = (R, a, v) => FKS.filter(f => f[2] === R && f[3] === a).map(f => [f, where(f[0], f[1], v).length]).filter(x => x[1]);
  const NAMES = ['Domain', 'Key', 'Entity integrity', 'Referential integrity'];
  // each test gives [English, Arabic] when the constraint is broken, or null
  function gateInsert(ssn, dno) {
    return [!nul(dno) && !isInt(dno) ? ['Dno must be an integer.', 'رقم القسم لازم يبقى رقم صحيح.'] : null,
      !nul(ssn) && where('EMPLOYEE', 'Ssn', ssn).length ? [at('EMPLOYEE', where('EMPLOYEE', 'Ssn', ssn)[0], 'Fname') + ' already has this Ssn.', 'الرقم ده موجود قبل كده عند ' + at('EMPLOYEE', where('EMPLOYEE', 'Ssn', ssn)[0], 'Fname') + '.'] : null,
      nul(ssn) ? ['The primary key Ssn cannot be NULL.', 'الـ primary key ممنوع يبقى NULL.'] : null,
      isInt(dno) && !where('DEPARTMENT', 'Dnumber', dno).length ? ['There is no department ' + dno + '.', 'مفيش قسم رقمه ' + dno + '.'] : null];
  }
  const UPD = [['Salary', '28000'], ['Dno', '1'], ['Dno', '7'], ['Salary', "'high'"], ['Ssn', '987654321'], ['Ssn', '111111111']];
  function gateUpdate(a, v) {
    const old = '999887777', mv = a === 'Ssn' && v !== old, n = mv ? refsTo('EMPLOYEE', 'Ssn', old).reduce((s, x) => s + x[1], 0) : 0;
    return [!nul(v) && a !== 'Ssn' && !isInt(v) ? [a + ' must be a number.', 'المرتب لازم يبقى رقم.'] : null,
      mv && where('EMPLOYEE', 'Ssn', v).length ? [at('EMPLOYEE', where('EMPLOYEE', 'Ssn', v)[0], 'Fname') + ' has this Ssn.', 'الرقم ده بتاع ' + at('EMPLOYEE', where('EMPLOYEE', 'Ssn', v)[0], 'Fname') + '.'] : null,
      a === 'Ssn' && nul(v) ? ['The primary key cannot be NULL.', 'الـ primary key ممنوع يبقى NULL.'] : null,
      a === 'Dno' && isInt(v) && !where('DEPARTMENT', 'Dnumber', v).length ? ['There is no department ' + v + '.', 'مفيش قسم رقمه ' + v + '.'] : n ? [n + ' WORKS_ON rows still refer to the old Ssn.', 'فيه ' + n + ' صفوف في جدول الشغل لسه بتشاور على الرقم القديم.'] : null];
  }
  const DELS = [['WORKS_ON (999887777, 10)', null], ['EMPLOYEE 999887777', ['EMPLOYEE', 'Ssn', '999887777']], ['PROJECT 10', ['PROJECT', 'Pnumber', '10']]];
  function gateDelete(t) { const n = t ? refsTo(...t) : []; return [null, null, null, n.length ? [n.map(([f, c]) => c + ' ' + f[0] + ' rows refer to it').join(', ') + '.', 'فيه صفوف بتشاور عليه: ' + Lt(n.map(([f, c]) => f[0] + ' × ' + c).join(', ')) + '.'] : null]; }
  function Bouncer({ ar }) {
    const [op, setOp] = useState(0), [s, setS] = useState(0), [d, setD] = useState(1), [u, setU] = useState(4), [x, setX] = useState(1);
    const S = ['677678989', '999887777', 'NULL'], D = ['4', '7', "'Research'", 'NULL'];
    const g = op === 0 ? gateInsert(S[s], D[d]) : op === 1 ? gateDelete(DELS[x][1]) : gateUpdate(...UPD[u]), bad = g.map((v, j) => v ? j : -1).filter(j => j >= 0);
    const cap = bad.length ? { en: '<b>Rejected.</b> ' + bad.map(j => NAMES[j] + ': ' + g[j][0]).join(' '), ar: '<b>مرفوض.</b> ' + bad.map(j => g[j][1]).join(' وكمان ') } : { en: '<b>Accepted.</b> No constraint is broken.' + (op === 0 && D[d] === 'NULL' ? ' A foreign key may be NULL, unless it is declared NOT NULL.' : ''), ar: '<b>مقبول.</b> مفيش أي constraint اتكسر.' + (op === 0 && D[d] === 'NULL' ? ' الـ foreign key ينفع يبقى NULL، إلا لو العمود متعرف NOT NULL.' : '') };
    return html`<${Shell} ar=${ar} cap=${cap}>
      <${Pick} items=${['Insert', 'Delete', 'Update']} v=${op} set=${setOp} />
      ${op === 0 && html`<${Pick} lab="New EMPLOYEE, Ssn =" items=${S} v=${s} set=${setS} /><${Pick} lab="Dno =" items=${D} v=${d} set=${setD} cols=".7fr .7fr 1.3fr .9fr" />`}
      ${op === 1 && html`<${Pick} lab="Delete this tuple (option: restrict)" items=${DELS.map(z => z[0])} v=${x} set=${setX} />`}
      ${op === 2 && html`<${Pick} lab="Alicia Zelaya, Ssn 999887777: set" items=${UPD.map(z => z.join(' = '))} v=${u} set=${setU} cols="repeat(2, minmax(0,1fr))" />`}
      <${G} c="minmax(0,1fr) minmax(0,1fr)">${NAMES.map((n, j) => { const no = op === 1 && j < 3; return html`<${Bx} key=${n} s=${no ? 'dash' : g[j] ? 'bad' : 'ok'}><small>${n}</small><b>${no ? 'cannot break' : g[j] ? '✗ broken' : '✓ holds'}</b></${Bx}>`; })}</${G}>
      <${Say} s=${bad.length ? 'bad' : 'ok'}>${bad.length ? 'REJECTED' : 'ACCEPTED'}</${Say}></${Shell}>`;
  }

  /* ── section 12: the same delete with three options ── */
  const TG = [['Alicia', 'EMPLOYEE', 'Ssn', '999887777'], ['Project 10', 'PROJECT', 'Pnumber', '10'], ['Franklin', 'EMPLOYEE', 'Ssn', '333445555']];
  function DelOptions({ ar }) {
    const [t, setT] = useState(0), [o, setO] = useState(1), [name, R, a, v] = TG[t], refs = refsTo(R, a, v);
    const stuck = refs.filter(([f]) => DB[f[0]].pk.includes(f[1])).map(([f]) => f[0] + '.' + f[1]);
    const ok = o === 1 || (o === 2 && !stuck.length), total = refs.reduce((s, x) => s + x[1], 0);
    const cap = o === 0 ? { en: '<b>Restrict:</b> ' + total + ' rows refer to ' + name + ', so the deletion is <b>rejected</b>. Nothing changes.', ar: '<b>ارفض المسح</b> (restrict): فيه ' + total + ' صفوف بتشاور على الصف ده، فمفيش حاجة هتتغير.' }
      : o === 1 ? { en: '<b>Cascade:</b> the rows that refer to ' + name + ' are deleted too.' + (t === 2 ? ' Only the first round: then the rows of <b>those</b> rows follow ‡.' : ''), ar: 'الـ <b>cascade</b>: الصفوف اللي بتشاور عليه بتتمسح معاه.' + (t === 2 ? ' ودي أول لفة بس، وبعدها الصفوف بتاعة <b>دول كمان</b> ‡.' : '') }
        : { en: '<b>Set null fails:</b> a foreign key inside a primary key can never be NULL ‡.' + (t === 2 ? ' Super_ssn alone could become NULL.' : ''), ar: 'الـ <b>set null مش هينفع</b>: الـ foreign key هنا جزء من الـ primary key ‡.' + (t === 2 ? ' عمود المدير المباشر لوحده هو اللي كان ينفع.' : '') };
    return html`<${Shell} ar=${ar} cap=${cap}>
      <${Pick} items=${TG.map(z => 'Delete ' + z[0])} v=${t} set=${setT} /><${Pick} items=${['Restrict', 'Cascade', 'Set null']} v=${o} set=${setO} />
      <${Tb} cols="minmax(0,1.5fr) minmax(0,.7fr) minmax(0,1fr)" head=${['Refers to it', 'Rows', 'After']} rows=${refs.map(([f, n]) => { const all = DB[f[0]].r.length, pk = DB[f[0]].pk.includes(f[1]); return [html`${f[0]}.<wbr />${f[1]}`, n + ' of ' + all, o === 0 ? 'no change' : o === 1 ? all + ' → ' + (all - n) : pk ? 'NULL ✗' : 'NULL ✓']; })} mark=${(r, c) => c < 2 ? '' : o === 1 ? 'on' : o === 2 ? (DB[refs[r][0][0]].pk.includes(refs[r][0][1]) ? 'bad' : 'ok') : ''} />
      <${Say} s=${ok ? 'ok' : 'bad'}>${ok ? name + ' is deleted' : 'The deletion is rejected'}</${Say}></${Shell}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-relation-parts': Parts, 'db-car-keys': KeyFinder, 'db-salary-rules': SalaryRules, 'db-company-follow': Follow, 'db-fk-arrows': Arrows, 'db-bouncer': Bouncer, 'db-delete-options': DelOptions });
})();

/* ── part L4 ── */
/* ── part L4 ── */
// Database visuals, Lecture 4 (ER diagrams and mapping to a schema). Everything comes from the lecture's notes, its solved projects and the past papers.
//
// HOW TO USE THE KIT window.DBER (this file is part of figs-db.js, which loads as soon as one db- visual is on the page):
//   In a book the easy way is the ready pages: <${Fig} name="db-q-bank" /> (tabs: story, ER diagram, schema, why), <${Fig} name="db-erd-bank" /> (the diagram alone), <${Fig} name="db-sch-bank" /> (the schema alone).
//   The stories: Object.keys(window.DBER.STORIES).
//   In another visual: const { ERD, Schema } = window.DBER;
//     <${ERD} spec=${{ w: 300, h: 120, e: { A: ['BANK', 50, 30], B: ['BRANCH', 240, 30, 'w'] }, r: { H: ['HAS', 145, 30, 'i'] }, l: [['H', 'A', '1', 1], ['H', 'B', 'N', 1]], a: [['A', 'Code', 'k', 40, 80]] }} on=${set of ids or null} hot=${set} onTap=${id => ...} />
//       e = entities [name, x, y, 'w' if weak]; r = relationships [name ('|' breaks the line), x, y, 'i' if identifying]; l = lines [relationship, entity, number, 1 if total, { ex, rx: shifts of the two ends, role, at: 0..1, side: -1 }]; 
//       a = attributes [owner, name, kind, x, y]: kind k key, p partial key, m multivalued, d derived, '' simple; the owner may be 'A.Name' (parts of a composite).
//       ids: 'A' entity, 'H' relationship, 'H~A' line (a second line to the same entity is 'H~A2'), 'A.Code' attribute.
//     <${Schema} spec=${{ w: 300, t: [['BANK', 'Code*,Name'], ['BRANCH', 'Bank_Code*,No*,City']], fk: [['BRANCH', 'Bank_Code', 'BANK']] }} onT=${n => bool} onF=${i => bool} hotF=${i} />   * = primary key; the arrows route themselves.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar, calm } = window.FIGKIT;
  const CSS = `
.dbv4-svg{ display:block; width:100%; height:auto; max-width:440px !important; margin:0 auto; font-family:var(--body); overflow:visible; }
.dbv4-svg text{ fill:var(--ink); font-family:var(--body); font-weight:500; }
.dbv4-svg text.dbv4-b{ font-weight:700; } .dbv4-svg text.dbv4-n{ font-weight:800; fill:var(--pen); paint-order:stroke; stroke:var(--dbv4-bg, var(--paper-2)); stroke-width:4px; stroke-linejoin:round; }
.dbv4-svg text.dbv4-role{ fill:var(--graphite); font-weight:600; paint-order:stroke; stroke:var(--dbv4-bg, var(--paper-2)); stroke-width:4px; stroke-linejoin:round; }
.dbv4-svg g{ transition:opacity .45s ease; } .dbv4-svg g.dbv4-off{ opacity:0; pointer-events:none; } .dbv4-svg g.dbv4-dim{ opacity:.28; }
.dbv4-l1{ fill:none; stroke:var(--ink); stroke-width:1.5; } .dbv4-l2{ fill:none; stroke:var(--ink); stroke-width:5.6; } .dbv4-l3{ fill:none; stroke:var(--dbv4-bg, var(--paper-2)); stroke-width:2.6; }
.dbv4-e{ fill:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); stroke:var(--ink); stroke-width:1.6; } .dbv4-r{ fill:color-mix(in srgb, var(--ok) 15%, var(--paper)); stroke:var(--ink); stroke-width:1.6; } .dbv4-a{ fill:var(--paper); stroke:var(--ink); stroke-width:1.4; }
.dbv4-i{ fill:none; stroke:var(--ink); stroke-width:1.3; } .dbv4-dsh{ stroke-dasharray:5 3.5; }
.dbv4-ul{ stroke:var(--ink); stroke-width:1.4; } .dbv4-hotg .dbv4-l1{ stroke:var(--pen); stroke-width:2.4; } .dbv4-hotg .dbv4-l2{ stroke:var(--pen); stroke-width:6.6; } .dbv4-hotg .dbv4-e, .dbv4-hotg .dbv4-r, .dbv4-hotg .dbv4-a{ stroke:var(--pen); stroke-width:2.6; } .dbv4-hotg .dbv4-i{ stroke:var(--pen); }
.dbv4-tapg{ cursor:pointer; } .dbv4-hit{ fill:none; stroke:transparent; stroke-width:26; pointer-events:stroke; }
.dbv4-c{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.2; } .dbv4-ck{ fill:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); }
.dbv4-w{ max-width:440px; margin:0 auto; color:var(--ink); }
.dbv4-bare{ --dbv4-bg:var(--paper); color:var(--ink); }
@media (prefers-reduced-motion: reduce){ .dbv4-svg g{ transition:none; } }
`;
  if (!document.getElementById('dbv4-css')) { const s = document.createElement('style'); s.id = 'dbv4-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* ── the drawing kit ── */
  // widths of the site's font in 1/100 em, so that every shape is as wide as its own text
  const CW = { A: 73, B: 64, C: 69, D: 75, E: 62, F: 59, G: 78, H: 73, I: 29, J: 53, K: 70, L: 56, M: 86, N: 74, O: 81, P: 63, Q: 82, R: 65, S: 58, T: 64, U: 70, V: 71, W: 100, X: 72, Y: 69, Z: 61, a: 60, b: 60, c: 50, d: 60, e: 55, f: 44, g: 58, h: 57, i: 26, j: 27, k: 55, l: 26, m: 87, n: 57, o: 58, p: 60, q: 60, r: 44, s: 46, t: 40, u: 54, v: 54, w: 78, x: 54, y: 53, z: 48, 0: 67, 1: 38, 2: 56, 3: 56, 4: 61, 5: 56, 6: 57, 7: 53, 8: 56, 9: 57, _: 50, '-': 46, ' ': 22, '(': 31, ')': 31, ',': 28 };
  const tw = (s, f) => [...String(s)].reduce((a, c) => a + (CW[c] || 60), 0) * f / 100;
  // where a line from the centre of a shape towards (x, y) leaves the shape
  const leave = (s, x, y) => { const dx = x - s.x, dy = y - s.y; if (!dx && !dy) return 0; const p = Math.abs(dx) / s.a, q = Math.abs(dy) / s.b; return 1 / (s.k === 'rect' ? Math.max(p, q) : s.k === 'dia' ? p + q : Math.hypot(p, q)); };
  function erdLayout(spec) {
    const f = spec.fs || 13, S = {}, L = [];
    Object.entries(spec.e || {}).forEach(([id, [n, x, y, w]]) => { S[id] = { id, k: 'rect', cls: 'e', x, y, a: tw(n, f) / 2 + (w ? 11 : 8), b: w ? 15.5 : 13, dbl: w === 'w', t: [n], bold: 1 }; });
    Object.entries(spec.r || {}).forEach(([id, [n, x, y, w]]) => { const t = n.split('|'), hw = Math.max(...t.map(q => tw(q, f))) / 2, b = (t.length > 1 ? 31 : 21) + (w ? 5 : 0), hh = t.length > 1 ? 11.5 : 4.5; S[id] = { id, k: 'dia', cls: 'r', x, y, a: Math.max(30, hw / (1 - hh / (b - (w ? 5 : 0))) + 7) + (w ? 8 : 0), b, dbl: w === 'i', t, bold: 1 }; });
    (spec.a || []).forEach(([o, n, kd, x, y]) => { const id = o + '.' + n; S[id] = { id, own: o, k: 'ell', cls: 'a', x, y, a: Math.max(20, tw(n, f) / 2 / (kd === 'k' || kd === 'p' ? .87 : .92) + (kd === 'm' ? 7 : 4)), b: kd === 'm' ? 15 : 12.5, dbl: kd === 'm', dash: kd === 'd', ul: kd === 'k' ? 1 : kd === 'p' ? 2 : 0, t: [n] }; });
    Object.values(S).forEach(s => { if (s.own && S[s.own]) L.push({ id: s.id, attr: 1, p: [[S[s.own].x, S[s.own].y], [s.x, s.y]] }); });
    const seen = {};
    (spec.l || []).forEach(([r, e, n, tot, o = {}]) => {
      const R = S[r], E = S[e], k = r + '~' + e, id = k + (seen[k] ? 2 : ''); seen[k] = 1; const ex = o.ex || [0, 0], rx = o.rx || [0, 0], A = { ...E, x: E.x + ex[0], y: E.y + ex[1] }, B = { ...R, x: R.x + rx[0], y: R.y + rx[1] };
      // the visible part of the line; shifted ends start on the shape's own border
      const t1 = ex[0] || ex[1] ? 0 : leave(A, B.x, B.y), t2 = rx[0] || rx[1] ? 0 : leave(B, A.x, A.y), dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1, a = t1, b = 1 - t2, m = a + (b - a) * (o.at == null ? .5 : o.at), sd = o.side || 1, off = 10.5;
      L.push({ id, r, e, tot, n, p: [[A.x, A.y], [B.x, B.y]], num: [A.x + dx * m - dy / len * off * sd, A.y + dy * m + dx / len * off * sd], role: o.role, rp: o.rp }); });
    return { w: spec.w, h: spec.h, f, S, L };
  }
  const has = (set, id) => !set || (set.has ? set.has(id) : set(id));
  function ERD({ spec, on, hot, dim, onTap, label, cls }) {
    const g = erdLayout(spec), f = g.f, G = id => (has(on, id) ? '' : 'dbv4-off ') + (hot && has(hot, id) ? 'dbv4-hotg ' : '') + (dim && has(dim, id) ? 'dbv4-dim ' : '') + (onTap ? 'dbv4-tapg' : '');
    const tap = id => onTap ? { onClick: () => onTap(id) } : {};
    const pt = p => p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
    const shape = (s, d, c) => s.k === 'rect' ? html`<rect x=${s.x - s.a + d} y=${s.y - s.b + d} width=${2 * (s.a - d)} height=${2 * (s.b - d)} rx="2" className=${c} />` : s.k === 'dia' ? html`<path d=${`M${s.x - s.a + d * 2} ${s.y}L${s.x} ${s.y - s.b + d}L${s.x + s.a - d * 2} ${s.y}L${s.x} ${s.y + s.b - d}Z`} className=${c} strokeLinejoin="round" />` : html`<ellipse cx=${s.x} cy=${s.y} rx=${s.a - d} ry=${s.b - d} className=${c} />`;
    return html`<svg className=${'dbv4-svg' + (cls ? ' ' + cls : '')} viewBox=${`0 0 ${g.w} ${g.h}`} role="img" aria-label=${label || 'ER diagram: ' + Object.values(g.S).filter(s => s.k !== 'ell').map(s => s.t.join('')).join(', ')}>
      ${g.L.map(l => html`<g key=${'l' + l.id} className=${G(l.id)} ...${tap(l.id)}>${l.tot ? html`<path d=${'M' + pt(l.p)} className="dbv4-l2" /><path d=${'M' + pt(l.p)} className="dbv4-l3" />` : html`<path d=${'M' + pt(l.p)} className="dbv4-l1" />`}${onTap && !l.attr && html`<path d=${'M' + pt(l.p)} className="dbv4-hit" />`}</g>`)}
      ${Object.values(g.S).map(s => html`<g key=${s.id} className=${G(s.id)} ...${tap(s.id)}>${shape(s, 0, 'dbv4-' + s.cls + (s.dash ? ' dbv4-dsh' : ''))}${s.dbl && shape(s, s.k === 'dia' ? 4.5 : 3.4, 'dbv4-i')}
        ${s.t.map((t, i) => { const y = s.y + f * .35 + (i - (s.t.length - 1) / 2) * (f + 1.5), w = tw(t, f) / 2; return html`<${React.Fragment} key=${i}><text x=${s.x} y=${y} textAnchor="middle" fontSize=${f} className=${s.bold ? 'dbv4-b' : ''}>${t}</text>${s.ul ? html`<path d=${`M${s.x - w} ${y + 3}H${s.x + w}`} className="dbv4-ul" strokeDasharray=${s.ul === 2 ? '4 3' : null} />` : null}</${React.Fragment}>`; })}</g>`)}
      ${g.L.filter(l => l.n).map(l => html`<g key=${'n' + l.id} className=${G(l.id)} ...${tap(l.id)}><text x=${l.num[0]} y=${l.num[1] + f * .36} textAnchor="middle" fontSize=${f + 2} className="dbv4-n">${l.n}</text>${l.role && html`<text x=${l.rp[0]} y=${l.rp[1]} textAnchor="middle" fontSize=${f} className="dbv4-role">${l.role}</text>`}</g>`)}</svg>`;
  }

  // tables as rows of boxes; one lane under a row and one gutter on the right for every referenced table, so no two different arrows share a line
  const COL = ['var(--fig-k)', 'var(--pen)', 'var(--ok)', 'var(--k-mm)', 'var(--k-hci)', 'var(--graphite)', 'var(--k-qa)'];
  function schemaLayout(spec) {
    const f = spec.fs || 13, w = spec.w, tg = [...new Set((spec.fk || []).map(x => x[2]))], rows = [], cell = {}, names = [];
    const gut = tg.length * 7 + 3, avail = w - gut;
    // a table marked 'r' stands to the right of the one before it, when there is room
    spec.t.forEach(([n, cols, side]) => { const last = rows[rows.length - 1], cs = cols.split(',').map(c0 => { const pk = c0.endsWith('*'), c = pk ? c0.slice(0, -1) : c0; return { id: n + '.' + c, t: n, c, pk, w: Math.max(24, tw(c, f) + 8) }; });
      let x = 0, row = null; if (side && last && last.first) { const x0 = last.x + 22; if (x0 + Math.max(tw(n, f), cs.reduce((q, c) => q + c.w, 0)) <= avail) { x = x0; row = last; row.names.push([n, x0]); } }
      if (!row) rows.push(row = { cells: [], names: [[n, 0]], first: 1 });
      cs.forEach(c => { if (x && x + c.w > avail) { rows.push(row = { cells: [], names: [] }); x = 0; } c.x = x; c.row = row; row.cells.push(c); cell[c.id] = c; x += c.w; row.x = x; }); });
    // lanes: a row has a lane for the target T if it holds a foreign key to T, or T's own primary key while something references it
    const pkOf = t => Object.values(cell).filter(c => c.t === t && c.pk), fks = (spec.fk || []).map(([t, c, to], i) => ({ i, t, to, src: c.split(',').map(x => cell[t + '.' + x.trim()]), dst: pkOf(to) }));
    rows.forEach(r => { r.lanes = tg.filter(T => fks.some(k => k.to === T && (k.src.some(c => c.row === r) || k.dst.some(c => c.row === r)))); });
    let y = 0; rows.forEach((r, i) => { if (r.first) { if (i) y += 5; r.names.forEach(([t, x]) => names.push({ t, x, y: y + f * .85 })); y += f + 5; } r.y = y; y += 21; r.end = y; y += r.lanes.length ? 7 + r.lanes.length * 6 : (rows[i + 1] && !rows[i + 1].first ? 0 : 3); });
    const lane = (r, T) => r.end + 7 + r.lanes.indexOf(T) * 6, gx = T => avail + 5 + tg.indexOf(T) * 7, col = T => COL[tg.indexOf(T) % COL.length];
    const paths = fks.map(k => { const d = [], ar = [], srows = [...new Set(k.src.map(c => c.row))], drow = k.dst[0].row, dl = lane(drow, k.to), far = srows.some(r => r !== drow);
      k.src.forEach(c => { const cx = c.x + c.w / 2 - (c.pk && fks.some(q => q.dst.includes(c)) ? 6 : 0), sl = lane(c.row, k.to); d.push(`M${cx} ${c.row.end}V${sl}` + (c.row === drow && !far ? '' : `H${gx(k.to)}`)); c.sx = cx; });
      k.dst.forEach(c => { const cx = c.x + c.w / 2 + (fks.some(q => q.src.includes(c)) ? 6 : 0); c.dx = cx; ar.push([cx, c.row.end]); d.push(`M${cx} ${c.row.end + 5}V${dl}` + (far ? `H${gx(k.to)}` : `H${k.src[0].sx}`)); });
      if (far) srows.forEach(r => d.push(`M${gx(k.to)} ${lane(r, k.to)}V${dl}`));
      return { i: k.i, t: k.t, to: k.to, src: k.src.map(c => c.id), d: d.join(''), ar, col: col(k.to) }; });
    return { w, h: y + 2, f, rows, names, paths, cell };
  }
  function Schema({ spec, onT, onC, onF, hotF, label }) {
    const g = schemaLayout(spec), f = g.f, vis = p => !onF || onF(p.i);
    return html`<svg className="dbv4-svg" viewBox=${`-1 0 ${g.w + 1} ${g.h}`} role="img" aria-label=${label || 'Referential constraints schema: ' + spec.t.map(([n, c]) => n + ' (' + c.replace(/,/g, ', ') + ')').join('; ')}>
      ${g.names.map(n => html`<g key=${n.t} className=${!onT || onT(n.t) ? '' : 'dbv4-off'}><text x=${n.x} y=${n.y} fontSize=${f} className="dbv4-b">${n.t}</text></g>`)}
      ${g.rows.map((r, i) => r.cells.map(c => { const fk = g.paths.find(p => p.src.includes(c.id) && vis(p)), show = (!onT || onT(c.t)) && (!onC || onC(c.id)); return html`<g key=${c.id} className=${show ? '' : 'dbv4-off'}><rect x=${c.x} y=${r.y} width=${c.w} height="21" className=${'dbv4-c' + (c.pk ? ' dbv4-ck' : '')} style=${fk ? { stroke: fk.col, strokeWidth: 2 } : null} /><text x=${c.x + c.w / 2} y=${r.y + 14.6} textAnchor="middle" fontSize=${f} className=${c.pk ? 'dbv4-b' : ''}>${c.c}</text>${c.pk && html`<path d=${`M${c.x + 4.5} ${r.y + 17.6}H${c.x + c.w - 4.5}`} className="dbv4-ul" />`}</g>`; }))}
      ${g.paths.map(p => html`<g key=${'f' + p.i} className=${vis(p) ? '' : 'dbv4-off'} style=${{ color: p.col }}><path d=${p.d} fill="none" stroke="currentColor" strokeWidth=${hotF === p.i ? 3 : 1.7} strokeLinejoin="round" />${p.ar.map(([x, y], j) => html`<path key=${j} d=${`M${x} ${y}l-4 7h8z`} fill="currentColor" />`)}</g>`)}</svg>`;
  }

  /* ── data: the places of every shape, the schemas, the stories (questions as printed in the papers and the projects sheet) ── */
  const XY = {
    emppro: {w:328,h:131,e:{EM:["EMPLOYEE",55,78],PR:["PROJECT",267,78]},r:{WO:["WORKS_ON",164,69]},l:[["WO","EM","M",1,{at:0.48,side:1}],["WO","PR","N",1,{at:0.57,side:-1}]],a:[["EM","Ssn","k",42,47],["EM","Name","",90,48],["EM.Name","Fname","",115,19],["EM.Name","Lname","",59,15],["EM","Address","",90,108],["EM","Tel","m",33,114],["PR","Code","k",240,43],["PR","Name","",293,48],["PR","Location","",271,108],["WO","Hours","",164,108]]},
    empdep: {w:328,h:199,e:{EM:["EMPLOYEE",62,90],DE:["DEPARTMENT",263,88]},r:{WF:["WORKS_FOR",164,23],MA:["MANAGES",165,140]},l:[["WF","EM","N",1,{at:0.54,side:1}],["WF","DE","1",1,{at:0.5,side:-1}],["MA","EM","1",0,{at:0.4,side:-1}],["MA","DE","1",1,{at:0.59,side:-1}]],a:[["EM","Ssn","k",39,60],["EM","Name","",76,120],["EM.Name","Fname","",88,152],["EM.Name","Lname","",34,139],["EM","Address","",84,41],["DE","Code","k",246,119],["DE","Name","",296,118],["DE","Locations","m",267,54],["MA","Start_date","",164,184],["MA","End_date","",160,101]]},
    library: {w:328,h:374,e:{PU:["PUBLISHER",174,45],BO:["BOOK",169,188],AU:["AUTHOR",173,329]},r:{PB:["PUBLISH",174,113],WR:["WRITTEN",175,260]},l:[["PB","PU","1",0,{at:0.58,side:1}],["PB","BO","M",0,{at:0.69,side:-1}],["WR","BO","M",0,{at:0.4,side:1}],["WR","AU","M",0,{at:0.69,side:1}]],a:[["PU","Publisher_Code","k",164,15],["PU","Name","",128,79],["PU","City","",242,47],["PU","Phone","",206,75],["BO","ISBN","k",195,218],["BO","Title","",134,157],["BO","Type","",195,157],["BO","Page_Count","",109,225],["BO","Price","",224,189],["AU","Author_ID","k",171,359],["AU","Fname","",144,298],["AU","Lname","",225,298]]},
    collega: {w:328,h:381,e:{IN:["INSTRUCTOR",154,45],CO:["COURSE",155,188],ST:["STUDENT",154,328]},r:{TE:["TEACH",154,116],TA:["TAKEN_BY",158,258]},l:[["TE","IN","1",1,{at:0.33,side:-1}],["TE","CO","M",1,{at:0.64,side:-1}],["TA","CO","M",1,{at:0.49,side:1}],["TA","ST","M",1,{at:0.67,side:1}]],a:[["IN","ID","k",129,75],["IN","Name","",196,75],["IN","Phone","",161,15],["CO","Code","k",179,157],["CO","Name","",183,221],["CO","Duration","",103,159],["ST","Code","k",126,293],["ST","Name","",221,329],["ST.Name","Fname","",232,298],["ST.Name","Lname","",230,358],["ST","Phone","m",166,364]]},
    market: {w:328,h:429,e:{CU:["CUSTOMER",156,50],PR:["PRODUCT",157,209],EM:["EMPLOYEE",153,357]},r:{BUYS:["BUYS",168,123],HAN:["HANDLES",155,282]},l:[["BUYS","CU","M",1,{at:0.49,side:-1}],["BUYS","PR","M",1,{at:0.65,side:1}],["HAN","EM","M",1,{at:0.67,side:-1}],["HAN","PR","M",1,{at:0.35,side:-1}]],a:[["CU","SSN","k",179,18],["CU","Name","",135,88],["CU","Address","",119,15],["PR","Code","k",90,208],["PR","Name","",138,152],["PR","Quantity","",206,180],["PR","P_Date","",120,239],["PR","E_Date","",115,179],["EM","SSN","k",110,327],["EM","Name","",214,384],["EM.Name","Fname","",215,414],["EM.Name","Lname","",233,356],["EM","Address","",188,326],["EM","Sex","",112,389],["EM","BDate","",161,388]]},
    compb: {w:328,h:364,e:{EM:["EMPLOYEE",72,130],DE:["DEPARTMENT",269,79],DP:["DEPENDENT",233,294,"w"]},r:{WF:["WORKS_FOR",167,38],MA:["MANAGES",170,109],DO:["DEPENDENTS|_OF",231,215,"i"],SU:["SUPERVISION",80,262]},l:[["WF","EM","N",1,{at:0.55,side:1}],["WF","DE","1",1,{at:0.35,side:1}],["MA","EM","1",0,{at:0.57,side:1}],["MA","DE","1",1,{at:0.64,side:1}],["DO","EM","1",0,{ex:[34,0],at:0.54,side:1}],["DO","DP","N",1,{at:0.45,side:1}],["SU","EM","1",0,{role:"supervisor",rp:[53,180],ex:[-24,0],rx:[-22,0],at:0.55,side:1}],["SU","EM","N",0,{role:"supervisee",rp:[98,196],ex:[24,0],rx:[22,0],at:0.62,side:-1}]],a:[["EM","Ssn","k",95,81],["EM","Name","",73,45],["EM.Name","Fname","",71,15],["EM.Name","Lname","",44,70],["EM","Address","",38,99],["DE","Number","k",281,109],["DE","Name","",286,45],["DE","Locations","m",244,20],["DP","Name","p",202,262],["DP","Sex","",158,309],["DP","Birth_date","",192,349],["DP","Relationship","",257,327],["MA","Start_date","",252,141],["MA","End_date","",175,147]]},
    bank: {w:328,h:421,e:{BK:["BANK",51,45],BR:["BANK_BRANCH",258,49,"w"],AC:["ACCOUNT",77,217],LN:["LOAN",269,209],CU:["CUSTOMER",170,376]},r:{HAS:["HAS",145,32,"i"],AS:["ACCTS",110,128],LS:["LOANS",269,129],ACU:["ACCT_|CUST",86,299],LCU:["LOAN_|CUST",261,298]},l:[["HAS","BK","1",1,{at:0.57,side:-1}],["HAS","BR","N",1,{at:0.67,side:-1}],["AS","BR","1",0,{at:0.34,side:-1}],["AS","AC","N",1,{at:0.64,side:-1}],["LS","BR","1",0,{at:0.53,side:1}],["LS","LN","N",1,{at:0.57,side:1}],["ACU","AC","M",1,{at:0.67,side:-1}],["ACU","CU","N",0,{at:0.48,side:-1}],["LCU","LN","M",1,{at:0.58,side:-1}],["LCU","CU","N",0,{at:0.39,side:1}]],a:[["BK","Code","k",84,75],["BK","Name","",33,75],["BK","Address","",42,15],["BR","Branch_No","p",203,114],["BR","Branch_Name","",254,16],["BR","Address","",165,75],["AC","Acct_No","k",49,185],["AC","Balance","",124,186],["AC","Type","",57,247],["LN","Loan_No","k",228,176],["LN","Amount","",208,206],["LN","Type","",238,245],["CU","SSN","k",241,384],["CU","Name","",173,346],["CU","Phone","",138,406],["CU","Address","",204,406]]},
    collegd: {w:328,h:444,e:{DE:["DEPARTMENT",158,49],IN:["INSTRUCTOR",64,234],CO:["COURSE",258,228],ST:["STUDENT",196,393]},r:{OF:["OFFERS",260,136],HS:["HAS",46,138],HB:["HEADED_|BY",146,136],TB:["IS_TAUGHT|_BY",166,274],EB:["ENROLLED|_BY",247,318]},l:[["OF","DE","1",0,{at:0.48,side:1}],["OF","CO","N",0,{at:0.65,side:-1}],["HS","DE","1",0,{at:0.58,side:-1}],["HS","IN","N",0,{at:0.5,side:-1}],["HB","DE","1",0,{at:0.57,side:1}],["HB","IN","1",0,{at:0.64,side:-1}],["TB","IN","1",0,{at:0.31,side:1}],["TB","CO","N",0,{at:0.38,side:-1}],["EB","CO","M",0,{at:0.39,side:1}],["EB","ST","N",0,{at:0.64,side:1}]],a:[["DE","D_Name","k",212,15],["DE","Location","",142,19],["CO","C_ID","k",199,223],["CO","C_Name","",289,264],["CO","Duration","",223,196],["IN","Instructor_ID","k",72,291],["IN","Fname","",33,265],["IN","Lname","",123,202],["IN","Phone","",144,230],["ST","Student_ID","k",172,357],["ST","Fname","",169,429],["ST","Lname","",268,395],["ST","Phone","",229,424]]},
    college: {w:328,h:455,e:{DE:["DEPARTMENT",173,56],IN:["INSTRUCTOR",73,237],CO:["COURSE",268,237],ST:["STUDENT",207,405]},r:{OF:["OFFERS",265,140],WI:["WORKS_|IN",59,138],HE:["HEADS",158,137],TE:["TEACHES",175,279],EN:["ENROLLS",265,328]},l:[["OF","DE","1",0,{at:0.49,side:-1}],["OF","CO","N",1,{at:0.58,side:-1}],["WI","DE","1",0,{at:0.56,side:1}],["WI","IN","N",1,{at:0.47,side:1}],["HE","DE","1",1,{at:0.32,side:1}],["HE","IN","1",0,{at:0.35,side:-1}],["TE","IN","M",0,{at:0.65,side:-1}],["TE","CO","N",0,{at:0.46,side:1}],["EN","ST","M",0,{at:0.56,side:1}],["EN","CO","N",0,{at:0.3,side:1}]],a:[["DE","ID","k",189,99],["DE","Name","",203,26],["DE","Locations","m",137,17],["CO","ID","k",290,272],["CO","Name","",296,207],["CO","Duration","",230,207],["IN","ID","k",45,207],["IN","Name","",128,207],["IN.Name","Fname","",155,232],["IN.Name","Lname","",156,181],["IN","Phone","",79,268],["ST","Student_ID","k",211,435],["ST","Name","",138,408],["ST.Name","Fname","",126,378],["ST.Name","Lname","",136,440],["ST","Phone","",191,374],["TE","Hours","",168,318]]},
    compa: {w:328,h:357,e:{EM:["EMPLOYEE",60,100],DE:["DEPARTMENT",266,89],PR:["PROJECT",250,302]},r:{WF:["WORKS_FOR",165,31],MA:["MANAGES",165,122],CT:["CONTROLS",261,201],WO:["WORKS_ON",178,231],SU:["SUPERVISION",75,322]},l:[["WF","EM","N",1,{at:0.4,side:1}],["WF","DE","1",1,{at:0.69,side:-1}],["MA","EM","1",0,{at:0.35,side:-1}],["MA","DE","1",1,{at:0.56,side:1}],["CT","DE","1",0,{at:0.46,side:1}],["CT","PR","N",1,{at:0.68,side:-1}],["WO","EM","M",1,{ex:[34,0],at:0.64,side:1}],["WO","PR","N",1,{at:0.52,side:1}],["SU","EM","1",0,{role:"supervisor",rp:[46,200],ex:[-24,0],rx:[-22,0],at:0.32,side:-1}],["SU","EM","N",0,{role:"supervisee",rp:[90,216],ex:[24,0],rx:[22,0],at:0.6,side:1}]],a:[["EM","Ssn","k",63,131],["EM","Name","",76,44],["EM.Name","Fname","",36,24],["EM.Name","Lname","",92,15],["EM","Address","",34,69],["DE","Number","k",293,52],["DE","Name","",295,119],["DE","Location","",250,18],["PR","Number","k",291,271],["PR","Name","",219,337],["PR","Locations","m",285,340],["MA","Start_date","",161,84],["MA","End_date","",175,160],["WO","Hours","",183,269]]},
    ups: {w:328,h:407,e:{RC:["RETAIL_CENTER",152,45],SI:["SHIPPED_ITEM",146,197],TE:["TRANSPORT_EVENT",150,362]},r:{RE:["RECEIVES",150,114],SV:["SHIPPED_VIA",150,290]},l:[["RE","RC","1",0,{at:0.62,side:1}],["RE","SI","N",1,{at:0.54,side:-1}],["SV","SI","M",1,{at:0.64,side:-1}],["SV","TE","N",0,{at:0.33,side:-1}]],a:[["RC","Center_ID","k",197,75],["RC","Type","",116,15],["RC","Address","",172,15],["SI","Item_Number","k",83,92],["SI","Weight","",116,259],["SI","Dimensions","",83,167],["SI","Insurance_Amount","",218,162],["SI","Destination","",85,227],["SI","Final_Delivery_Date","",225,228],["TE","Schedule_Number","k",141,392],["TE","Type","",109,331],["TE","Delivery_Route","",208,331]]},
    compf: {w:328,h:378,e:{EM:["EMPLOYEE",69,125],DE:["DEPARTMENT",268,125],PR:["PROJECT",253,328]},r:{WF:["WORKS_FOR",169,56],MA:["MANAGES",167,153],CT:["CONTROLS",265,230],WO:["WORKS_ON",179,261],SU:["SUPERVISION",71,350]},l:[["WF","EM","N",1,{at:0.51,side:-1}],["WF","DE","1",1,{at:0.52,side:1}],["MA","EM","1",0,{at:0.6,side:-1}],["MA","DE","1",1,{at:0.59,side:1}],["CT","DE","1",0,{at:0.57,side:-1}],["CT","PR","N",1,{at:0.42,side:-1}],["WO","EM","M",1,{ex:[34,0],at:0.31,side:1}],["WO","PR","N",1,{at:0.65,side:1}],["SU","EM","1",0,{role:"supervisor",rp:[50,231],ex:[-24,0],rx:[-22,0],at:0.6,side:1}],["SU","EM","N",0,{role:"supervisee",rp:[93,249],ex:[24,0],rx:[22,0],at:0.69,side:-1}]],a:[["EM","Ssn","k",116,193],["EM","Name","",85,45],["EM.Name","Fname","",127,27],["EM.Name","Lname","",65,15],["EM","Address","",142,103],["EM","Salary","",31,95],["EM","Sex","",69,162],["EM","Bdate","",52,68],["DE","Number","k",231,169],["DE","Name","k",294,157],["DE","Locations","m",281,93],["PR","Number","k",291,297],["PR","Name","k",216,363],["PR","Location","",282,359],["MA","Start_date","",188,194],["WO","Hours","",176,299]]},
    hospital: {w:328,h:400,e:{PA:["PATIENT",177,71],TE:["TEST",77,240],DO:["DOCTOR",261,328]},r:{HL:["HAS_LOG",93,146],CF:["CARES_FOR",252,169],PE:["PERFORMS",153,298]},l:[["HL","PA","1",0,{at:0.6,side:1}],["HL","TE","N",1,{at:0.65,side:-1}],["PE","DO","M",0,{at:0.6,side:-1}],["PE","TE","N",1,{at:0.6,side:1}],["CF","DO","M",0,{at:0.65,side:-1}],["CF","PA","N",1,{at:0.41,side:1}]],a:[["PA","SSN","k",172,101],["PA","Name","",228,44],["PA","Insurance","",241,99],["PA","Date_Admitted","",136,41],["PA","Date_Checked_Out","",210,15],["DO","DSSN","k",278,359],["DO","Name","",289,296],["DO","Specialization","",242,385],["TE","Test_ID","k",47,210],["TE","Test_Name","",61,307],["TE","Test_Date","",124,209],["TE","Test_Time","",147,254],["TE","Result","",43,269]]},
    air1: {w:328,h:440,e:{FL:["FLIGHT",74,45],LG:["FLIGHT_LEG",89,190,"w"],IN:["LEG_INSTANCE",100,298,"w"],RS:["RESERVATION",243,391,"w"]},r:{HL:["HAS_LEGS",82,115,"i"],IO:["INSTANCE_|OF",237,250,"i"],RO:["RESERVED_|ON",100,380,"i"]},l:[["HL","FL","1",1,{at:0.35,side:1}],["HL","LG","N",1,{at:0.55,side:-1}],["IO","LG","1",0,{at:0.36,side:1}],["IO","IN","N",1,{at:0.49,side:1}],["RO","IN","1",0,{at:0.37,side:1}],["RO","RS","N",1,{at:0.59,side:-1}]],a:[["FL","Flight_No","k",54,15],["FL","Airline","",110,78],["FL","Weekdays","",138,19],["LG","Leg_No","p",75,225],["IN","Leg_Date","p",140,331],["IN","Available_Seats","",91,265],["RS","Seat_No","p",278,425],["RS","Customer_Name","",247,359],["RS","Phone","",208,425]]},
    estate: {w:328,h:468,e:{SO:["SALES_OFFICE",174,49],EM:["EMPLOYEE",71,220],PR:["PROPERTY",245,270],OW:["OWNER",86,418]},r:{AS:["ASSIGNED",65,128],MA:["MANAGES",166,143],LI:["LISTS",279,147],OS:["OWNS",173,349]},l:[["AS","SO","1",1,{at:0.61,side:-1}],["AS","EM","N",1,{at:0.37,side:1}],["MA","EM","1",0,{at:0.5,side:-1}],["MA","SO","1",1,{at:0.48,side:1}],["LI","SO","1",0,{at:0.37,side:1}],["LI","PR","N",1,{at:0.35,side:-1}],["OS","OW","M",1,{at:0.42,side:1}],["OS","PR","N",1,{at:0.6,side:-1}]],a:[["SO","Office_Number","k",198,15],["SO","Location","",104,19],["EM","Employee_ID","k",157,196],["EM","Employee_Name","",72,251],["PR","Property_ID","k",268,304],["PR","Location","",165,275],["PR.Location","Address","",173,243],["PR.Location","City","",120,294],["PR.Location","State","",171,307],["PR.Location","Postcode","",124,327],["OW","Owner_ID","k",80,386],["OW","Owner_Name","",84,453],["OS","Percent_Owned","",197,386]]},
    train: {w:328,h:448,e:{TR:["TRAINER",69,54],CO:["COURSE",256,147],SE:["SESSION",85,247,"w"],TE:["TRAINEE",244,337]},r:{GI:["GIVES",175,84],HA:["HAS_|SESSIONS",150,189,"i"],RE:["REGISTERS",255,249],RC:["RECOMMENDS",88,425]},l:[["GI","TR","1",0,{at:0.49,side:1}],["GI","CO","N",1,{at:0.56,side:1}],["HA","CO","1",1,{at:0.59,side:1}],["HA","SE","N",1,{at:0.37,side:-1}],["RE","TE","M",1,{at:0.39,side:1}],["RE","CO","N",0,{at:0.3,side:-1}],["RC","TE","1",0,{role:"recommender",rp:[166,361],ex:[0,-6],rx:[0,-14],at:0.66,side:1}],["RC","TE","N",0,{role:"recommended",rp:[168,403],ex:[0,6],rx:[0,14],at:0.3,side:-1}]],a:[["TR","Trainer_ID","k",62,85],["TR","Name","",133,46],["TR.Name","Fname","",187,35],["TR.Name","Lname","",128,15],["TR","Phone","m",59,22],["CO","Code","k",253,112],["CO","Title","",233,178],["SE","Session_No","p",126,279],["SE","Date","",57,281],["SE","Room","",67,215],["TE","Trainee_ID","k",250,396],["TE","Name","",273,367],["TE","Birth_date","",203,295],["TE","Age","d",183,326],["RE","Grade","",283,281]]},
    compdep: {w:328,h:93,e:{DE:["DEPARTMENT",188,45]},r:{},l:[],a:[["DE","Name","k",216,75],["DE","Number","k",154,78],["DE","Locations","m",92,59],["DE","Number_of_employees","d",196,15]]},
    comppro: {w:328,h:69,e:{PR:["PROJECT",151,47]},r:{},l:[],a:[["PR","Name","k",218,54],["PR","Number","k",188,17],["PR","Location","",118,15]]},
    compdpd: {w:328,h:97,e:{DP:["DEPENDENT",151,49,"w"]},r:{},l:[],a:[["DP","Name","p",116,81],["DP","Sex","",120,15],["DP","Birth_date","",188,82],["DP","Relationship","",191,16]]},
    compemp: {w:328,h:119,e:{EM:["EMPLOYEE",120,73]},r:{},l:[],a:[["EM","Ssn","k",145,43],["EM","Name","",190,53],["EM.Name","Fname","",195,82],["EM.Name","Minit","",239,61],["EM.Name","Lname","",186,21],["EM","Bdate","",151,104],["EM","Address","",125,15],["EM","Salary","",93,43],["EM","Sex","",102,103]]},
    grad: {w:328,h:463,e:{PF:["PROFESSOR",165,82],PR:["PROJECT",235,285],GR:["GRADUATE",65,394]},r:{MA:["MANAGES",268,179],WO:["WORKS_ON",168,186],AS:["ASSISTS",62,260]},l:[["MA","PF","1",0,{at:0.58,side:1}],["MA","PR","N",1,{at:0.58,side:-1}],["WO","PF","M",0,{at:0.43,side:-1}],["WO","PR","N",1,{at:0.62,side:1}],["AS","PF","1",0,{role:"supervisor",rp:[113,287],at:0.65,side:1}],["AS","PR","N",1,{at:0.3,side:-1}],["AS","GR","M",0,{at:0.51,side:-1}]],a:[["PF","SSN","k",123,112],["PF","Name","",229,109],["PF","Age","",140,51],["PF","Rank","",93,75],["PF","Specialty","",205,51],["PF","Number_of_projects","d",168,15],["PR","P_Number","k",274,315],["PR","Sponsor_Name","",224,341],["PR","Start_Date","",163,258],["PR","End_Date","",286,255],["GR","SSN","k",32,362],["GR","Name","",93,363],["GR","Phone","",31,424],["GR","Email","",138,399],["GR","Degree_Program","",86,448]]},
    student: {w:328,h:173,e:{ST:["STUDENT",170,82]},r:{},l:[],a:[["ST","Roll_no","k",142,50],["ST","Name","",104,72],["ST.Name","Fname","",80,46],["ST.Name","Lname","",75,99],["ST","Address","",137,125],["ST.Address","City","",92,145],["ST.Address","Street","",139,158],["ST","Mob_no","m",247,91],["ST","Email_id","m",180,17],["ST","DOB","",200,51],["ST","Age","d",190,114]]},
    univ: {w:328,h:375,e:{PF:["PROFESSOR",158,27],DE:["DEPARTMENT",59,185],PR:["PROJECT",267,183],GR:["GRADUATE",97,349]},r:{RU:["RUNS",98,91],WI:["WORKS_IN",53,64],MA:["MANAGES",276,70],WO:["WORKS_|ON",212,101],AS:["ASSISTS",163,248],MJ:["MAJOR",49,257],AD:["ADVISES",257,339]},l:[["MA","PF","1",0,{at:0.32,side:-1}],["MA","PR","N",1,{at:0.39,side:1}],["WO","PF","M",0,{at:0.62,side:1}],["WO","PR","N",1,{at:0.67,side:-1}],["RU","PF","1",0,{at:0.46,side:-1}],["RU","DE","1",1,{at:0.46,side:-1}],["WI","PF","M",1,{at:0.33,side:-1}],["WI","DE","N",0,{at:0.49,side:-1}],["MJ","GR","N",1,{at:0.31,side:1}],["MJ","DE","1",0,{at:0.39,side:1}],["AD","GR","1",0,{role:"advisor",rp:[189,324],ex:[0,-6],rx:[0,-14],at:0.33,side:-1}],["AD","GR","N",1,{role:"advised",rp:[174,366],ex:[0,6],rx:[0,14],at:0.69,side:1}],["AS","GR","M",0,{at:0.62,side:1}],["AS","PR","N",1,{at:0.51,side:-1}],["AS","PF","1",0,{role:"supervisor",rp:[160,139],at:0.65,side:-1}]],a:[["PF","SSN","k",137,110],["PR","P_Number","k",284,213],["DE","D_Number","k",100,219],["GR","SSN","k",57,318],["WI","Time_Percent","",55,15]]},
    mail: {w:328,h:443,e:{CU:["CUSTOMER",63,75],EM:["EMPLOYEE",264,81],OR:["ORDER",167,241],PA:["PART",161,397]},r:{PL:["PLACES",101,144],TA:["TAKES",238,163],CN:["CONTAINS",158,327]},l:[["PL","CU","1",0,{at:0.4,side:-1}],["PL","OR","N",1,{at:0.48,side:1}],["TA","EM","1",0,{at:0.53,side:1}],["TA","OR","N",1,{at:0.32,side:-1}],["CN","OR","M",1,{at:0.66,side:-1}],["CN","PA","N",0,{at:0.6,side:1}]],a:[["CU","Cust_No","k",101,15],["CU","Name","",55,123],["CU.Name","Fname","",32,150],["CU.Name","Lname","",67,174],["CU","Zip_Code","",42,43],["EM","Emp_No","k",290,113],["EM","Name","",223,51],["EM.Name","Fname","",190,75],["EM.Name","Lname","",218,21],["EM","Zip_Code","",288,50],["OR","Order_No","k",106,214],["OR","Receipt_Date","",218,272],["OR","Expected_Ship_Date","",89,267],["OR","Actual_Ship_Date","",255,219],["PA","Part_No","k",124,367],["PA","Part_Name","",90,408],["PA","Price","",217,400],["PA","Qty_In_Stock","",167,428],["CN","Quantity","",126,295]]},
    air2: {w:328,h:444,e:{AP:["AIRPORT",189,48],LG:["FLIGHT_LEG",71,207,"w"],IN:["LEG_INSTANCE",250,209,"w"],TY:["AIRPLANE_TYPE",74,388],PL:["AIRPLANE",269,399]},r:{DA:["DEPARTURE|_AIRPORT",71,96],AA:["ARRIVAL_|AIRPORT",127,140],DP:["DEPARTS",229,128],AR:["ARRIVES",284,104],AS:["ASSIGNED",271,310],OT:["OF_TYPE",177,415],CL:["CAN_|LAND",173,291]},l:[["DA","AP","1",0,{at:0.69,side:1}],["DA","LG","N",1,{at:0.3,side:1}],["AA","AP","1",0,{at:0.56,side:-1}],["AA","LG","N",1,{at:0.54,side:1}],["DP","AP","1",0,{at:0.47,side:1}],["DP","IN","N",0,{at:0.61,side:-1}],["AR","AP","1",0,{at:0.46,side:1}],["AR","IN","N",0,{at:0.57,side:1}],["AS","PL","1",0,{at:0.52,side:-1}],["AS","IN","N",1,{at:0.48,side:1}],["OT","TY","1",0,{at:0.67,side:-1}],["OT","PL","N",1,{at:0.47,side:1}],["CL","TY","M",0,{at:0.59,side:1}],["CL","AP","N",0,{at:0.66,side:1}]],a:[["AP","Airport_Code","k",192,15],["TY","Type_Name","k",84,426],["PL","Airplane_ID","k",261,429]]},
    comprel: {w:328,h:399,e:{EM:["EMPLOYEE",62,156],DE:["DEPARTMENT",272,148],PR:["PROJECT",263,311],DP:["DEPENDENT",131,381,"w"]},r:{WF:["WORKS_FOR",167,53],MA:["MANAGES",161,136],CT:["CONTROLS",268,227],WO:["WORKS_ON",165,232],SU:["SUPERVISION",69,23],DO:["DEPENDENTS|_OF",88,302,"i"]},l:[["WF","EM","N",1,{at:0.35,side:1}],["WF","DE","1",1,{at:0.64,side:-1}],["MA","EM","1",0,{at:0.32,side:1}],["MA","DE","1",1,{at:0.58,side:-1}],["CT","DE","1",0,{at:0.47,side:-1}],["CT","PR","N",1,{at:0.52,side:1}],["WO","EM","M",1,{ex:[34,0],at:0.67,side:1}],["WO","PR","N",1,{at:0.42,side:1}],["SU","EM","1",0,{role:"supervisor",rp:[41,73],ex:[-24,0],rx:[-22,0],at:0.33,side:1}],["SU","EM","N",0,{role:"supervisee",rp:[88,89],ex:[24,0],rx:[22,0],at:0.32,side:-1}],["DO","EM","1",0,{ex:[34,0],at:0.67,side:1}],["DO","DP","N",1,{at:0.42,side:-1}]],a:[["MA","Start_date","",166,176],["WO","Hours","",152,268]]},
    compN: {w:300,fs:13.5,h:468,e:{EM:["EMPLOYEE",58,130],DE:["DEPARTMENT",238,131],PR:["PROJECT",243,339],DP:["DEPENDENT",111,450,"w"]},r:{WF:["WORKS_FOR",225,34],MA:["MANAGES",169,178],CT:["CONTROLS",238,241],WO:["WORKS_ON",163,283],SU:["SUPERVISION",84,23],DO:["DEPENDENTS|_OF",95,370,"i"]},l:[["WF","EM","N",1,{at:0.65,side:-1}],["WF","DE","1",1,{at:0.45,side:-1}],["MA","EM","1",0,{at:0.55,side:-1}],["MA","DE","1",1,{at:0.46,side:-1}],["CT","DE","1",0,{at:0.41,side:-1}],["CT","PR","N",1,{at:0.45,side:-1}],["WO","EM","M",1,{ex:[34,0],at:0.37,side:1}],["WO","PR","N",1,{at:0.58,side:1}],["SU","EM","1",0,{role:"supervisor",rp:[48,79],ex:[-24,0],rx:[-22,0],at:0.31,side:-1}],["SU","EM","N",0,{role:"supervisee",rp:[94,63],ex:[24,0],rx:[22,0],at:0.5,side:1}],["DO","EM","1",0,{ex:[34,0],at:0.51,side:1}],["DO","DP","N",1,{at:0.39,side:1}]],a:[["MA","Start_date","",176,216],["WO","Hours","",168,324]]},
    trainN: {w:300,fs:13.5,h:502,e:{TR:["TRAINER",67,45],CO:["COURSE",228,164],SE:["SESSION",71,287,"w"],TE:["TRAINEE",201,394]},r:{GI:["GIVES",171,95],HA:["HAS_|SESSIONS",105,210,"i"],RE:["REGISTERS",226,285],RC:["RECOMMENDS",77,479]},l:[["GI","TR","1",0,{at:0.37,side:-1}],["GI","CO","N",1,{at:0.61,side:1}],["HA","CO","1",1,{at:0.68,side:1}],["HA","SE","N",1,{at:0.49,side:1}],["RE","TE","M",1,{at:0.48,side:-1}],["RE","CO","N",0,{at:0.54,side:1}],["RC","TE","1",0,{role:"recommender",rp:[116,436],ex:[-24,0],rx:[-22,0],at:0.34,side:1}],["RC","TE","N",0,{role:"recommended",rp:[161,453],ex:[24,0],rx:[22,0],at:0.42,side:1}]],a:[["TR","Trainer_ID","k",73,15],["TR","Name","",102,83],["TR.Name","Fname","",71,107],["TR.Name","Lname","",129,115],["TR","Phone","m",45,78],["CO","Code","k",202,197],["CO","Title","",249,134],["SE","Session_No","p",74,319],["SE","Date","",125,258],["SE","Room","",51,255],["TE","Trainee_ID","k",160,364],["TE","Name","",211,428],["TE","Birth_date","",252,362],["TE","Age","d",259,417],["RE","Grade","",249,319]]},
    club: {w:328,h:153,e:{ST:["STUDENT",60,77],CL:["CLUB",274,76]},r:{JO:["JOINS",167,23],LE:["LEADS",164,130]},l:[["JO","ST","M",0,{at:0.69,side:-1}],["JO","CL","N",0,{at:0.56,side:-1}],["LE","ST","1",0,{at:0.63,side:-1}],["LE","CL","1",1,{at:0.35,side:1}]],a:[["ST","ID","k",82,109],["ST","Name","",60,42],["ST","Email","m",32,109],["CL","Club_No","k",278,41],["CL","Club_Name","",280,110],["JO","Join_Date","",160,62]]}
  };
  const SCH = {
    bank: {w:328,t:[["BANK","Code*,Name,Address"],["BANK_BRANCH","Bank_Code*,Branch_No*,Branch_Name,Address"],["ACCOUNT","Acct_No*,Balance,Type,Bank_Code,Branch_No"],["LOAN","Loan_No*,Amount,Type,Bank_Code,Branch_No"],["CUSTOMER","SSN*,Name,Phone,Address"],["ACCT_CUST","Acct_No*,SSN*"],["LOAN_CUST","Loan_No*,SSN*","r"]],fk:[["BANK_BRANCH","Bank_Code","BANK"],["ACCOUNT","Bank_Code,Branch_No","BANK_BRANCH"],["LOAN","Bank_Code,Branch_No","BANK_BRANCH"],["ACCT_CUST","Acct_No","ACCOUNT"],["ACCT_CUST","SSN","CUSTOMER"],["LOAN_CUST","Loan_No","LOAN"],["LOAN_CUST","SSN","CUSTOMER"]]},
    market: {w:328,t:[["EMPLOYEE","SSN*,Fname,Lname,Address,Sex,BDate"],["PRODUCT","Code*,Name,Quantity,P_Date,E_Date"],["CUSTOMER","SSN*,Name,Address"],["PROD_EMP","E_SSN*,P_Code*"],["PROD_CUST","P_Code*,C_SSN*","r"]],fk:[["PROD_EMP","E_SSN","EMPLOYEE"],["PROD_EMP","P_Code","PRODUCT"],["PROD_CUST","P_Code","PRODUCT"],["PROD_CUST","C_SSN","CUSTOMER"]]},
    college: {w:328,t:[["DEPARTMENT","ID*,Name,Head_ID"],["DEPT_LOCATION","Dept_ID*,Location*"],["INSTRUCTOR","ID*,Fname,Lname,Phone,Dept_ID"],["COURSE","ID*,Name,Duration,Dept_ID"],["STUDENT","Student_ID*,Fname,Lname,Phone"],["TEACHES","Inst_ID*,Course_ID*,Hours"],["ENROLL","Student_ID*,Course_ID*"]],fk:[["DEPARTMENT","Head_ID","INSTRUCTOR"],["DEPT_LOCATION","Dept_ID","DEPARTMENT"],["INSTRUCTOR","Dept_ID","DEPARTMENT"],["COURSE","Dept_ID","DEPARTMENT"],["TEACHES","Inst_ID","INSTRUCTOR"],["TEACHES","Course_ID","COURSE"],["ENROLL","Student_ID","STUDENT"],["ENROLL","Course_ID","COURSE"]]},
    compa: {w:328,t:[["EMPLOYEE","Ssn*,Fname,Lname,Address,Dno,Supervisor"],["DEPARTMENT","D_Number*,Name,Location,Manager,Start_Date,End_Date"],["PROJECTS","P_Number*,Name,Dno"],["PROJ_LOCATIONS","P_Number*,Location*"],["EMP_PROJ","Emp_ssn*,P_Number*,Hours","r"]],fk:[["EMPLOYEE","Dno","DEPARTMENT"],["EMPLOYEE","Supervisor","EMPLOYEE"],["DEPARTMENT","Manager","EMPLOYEE"],["PROJECTS","Dno","DEPARTMENT"],["PROJ_LOCATIONS","P_Number","PROJECTS"],["EMP_PROJ","Emp_ssn","EMPLOYEE"],["EMP_PROJ","P_Number","PROJECTS"]]},
    compb: {w:328,t:[["EMPLOYEE","Ssn*,Fname,Lname,Address,Dno,Supervisor"],["DEPARTMENT","D_Number*,Name,Manager,Start_Date,End_Date"],["DEP_LOCATION","D_Number*,Location*"],["DEPENDENT","Essn*,Name*,Sex,Bdate,Relationship"]],fk:[["EMPLOYEE","Dno","DEPARTMENT"],["EMPLOYEE","Supervisor","EMPLOYEE"],["DEPARTMENT","Manager","EMPLOYEE"],["DEP_LOCATION","D_Number","DEPARTMENT"],["DEPENDENT","Essn","EMPLOYEE"]]},
    compf: {w:328,t:[["EMPLOYEE","Ssn*,Fname,Lname,Address,Salary,Sex,Bdate,Super_ssn,Dno"],["DEPARTMENT","Dnumber*,Dname,Mgr_ssn,Mgr_start_date"],["DEPT_LOCATIONS","Dnumber*,Dlocation*"],["PROJECT","Pnumber*,Pname,Plocation,Dnum"],["WORKS_ON","Essn*,Pno*,Hours"]],fk:[["EMPLOYEE","Super_ssn","EMPLOYEE"],["EMPLOYEE","Dno","DEPARTMENT"],["DEPARTMENT","Mgr_ssn","EMPLOYEE"],["DEPT_LOCATIONS","Dnumber","DEPARTMENT"],["PROJECT","Dnum","DEPARTMENT"],["WORKS_ON","Essn","EMPLOYEE"],["WORKS_ON","Pno","PROJECT"]]},
    collega: {w:328,t:[["INSTRUCTOR","Instructor_ID*,Name,Phone"],["COURSES","Code*,Name,Duration,Inst_ID"],["STUDENTS","Code*,Fname,Lname"],["STUDENT_PHONE","Student_code*,Phone*"],["STUDENT_COURSE","Course_code*,St_code*"]],fk:[["COURSES","Inst_ID","INSTRUCTOR"],["STUDENT_PHONE","Student_code","STUDENTS"],["STUDENT_COURSE","Course_code","COURSES"],["STUDENT_COURSE","St_code","STUDENTS"]]},
    library: {w:328,t:[["PUBLISHER","Publisher_ID*,Name,City,Phone"],["BOOK","ISBN*,Title,Type,Page_Count,Price,Publisher_ID"],["AUTHOR","Author_ID*,Fname,Lname"],["BOOK_AUTHORS","ISBN*,Author_ID*"]],fk:[["BOOK","Publisher_ID","PUBLISHER"],["BOOK_AUTHORS","ISBN","BOOK"],["BOOK_AUTHORS","Author_ID","AUTHOR"]]},
    collegd: {w:328,t:[["DEPARTMENT","D_Name*,Location,Instructor_ID"],["INSTRUCTOR","Instructor_ID*,Fname,Lname,Phone,D_Name"],["COURSES","C_ID*,C_Name,Duration,Instructor_ID,D_Name"],["STUDENT","Student_ID*,Fname,Lname,Phone"],["ENROLL","C_ID*,Student_ID*"]],fk:[["DEPARTMENT","Instructor_ID","INSTRUCTOR"],["INSTRUCTOR","D_Name","DEPARTMENT"],["COURSES","Instructor_ID","INSTRUCTOR"],["COURSES","D_Name","DEPARTMENT"],["ENROLL","C_ID","COURSES"],["ENROLL","Student_ID","STUDENT"]]},
    club: {w:328,t:[["STUDENT","ID*,Name"],["STUDENT_EMAIL","ID*,Email*"],["CLUB","Club_No*,Club_Name,Leader_ID"],["JOINS","Student_ID*,Club_No*,Join_Date"]],fk:[["STUDENT_EMAIL","ID","STUDENT"],["CLUB","Leader_ID","STUDENT"],["JOINS","Student_ID","STUDENT"],["JOINS","Club_No","CLUB"]]},
    emppro: {w:328,t:[["EMPLOYEE","Ssn*,Fname,Lname,Address"],["E_TELEPHONE","Essn*,Tel*"],["PROJECTS","Code*,Name,Location"],["WORKS_ON","Essn*,P_Code*,Hours"]],fk:[["E_TELEPHONE","Essn","EMPLOYEE"],["WORKS_ON","Essn","EMPLOYEE"],["WORKS_ON","P_Code","PROJECTS"]]},
    empdep: {w:328,t:[["EMPLOYEE","Ssn*,Fname,Lname,Address,Dno"],["DEPARTMENT","Code*,Name,Manager,Start_Date,End_Date"],["DEP_LOCATIONS","Code*,Location*"]],fk:[["EMPLOYEE","Dno","DEPARTMENT"],["DEPARTMENT","Manager","EMPLOYEE"],["DEP_LOCATIONS","Code","DEPARTMENT"]]},
    train: {w:328,t:[["TRAINER","Trainer_ID*,Fname,Lname"],["TRAINER_PHONE","Trainer_ID*,Phone*"],["COURSE","Code*,Title,Trainer_ID"],["SESSION","Code*,Session_No*,Date,Room"],["TRAINEE","Trainee_ID*,Name,Birth_date,Recommender_ID"],["REGISTERS","Trainee_ID*,Code*,Grade"]],fk:[["TRAINER_PHONE","Trainer_ID","TRAINER"],["COURSE","Trainer_ID","TRAINER"],["SESSION","Code","COURSE"],["TRAINEE","Recommender_ID","TRAINEE"],["REGISTERS","Trainee_ID","TRAINEE"],["REGISTERS","Code","COURSE"]]},
    ups: {w:328,t:[["RETAIL_CENTER","Center_ID*,Type,Address"],["SHIPPED_ITEM","Item_Number*,Weight,Dimensions,Insurance_Amount,Destination,Final_Delivery_Date,Center_ID"],["TRANSPORT_EVENT","Schedule_Number*,Type,Delivery_Route"],["SHIPPED_VIA","Item_Number*,Schedule_Number*"]],fk:[["SHIPPED_ITEM","Center_ID","RETAIL_CENTER"],["SHIPPED_VIA","Item_Number","SHIPPED_ITEM"],["SHIPPED_VIA","Schedule_Number","TRANSPORT_EVENT"]]},
    hospital: {w:328,t:[["PATIENT","SSN*,Name,Insurance,Date_Admitted,Date_Checked_Out"],["DOCTOR","DSSN*,Name,Specialization"],["TEST","Test_ID*,Test_Name,Test_Date,Test_Time,Result,Patient_SSN"],["PERFORMS","DSSN*,Test_ID*"],["CARES_FOR","DSSN*,Patient_SSN*","r"]],fk:[["TEST","Patient_SSN","PATIENT"],["PERFORMS","DSSN","DOCTOR"],["PERFORMS","Test_ID","TEST"],["CARES_FOR","DSSN","DOCTOR"],["CARES_FOR","Patient_SSN","PATIENT"]]},
    mail: {w:328,t:[["EMPLOYEE","Emp_No*,Fname,Lname,Zip_Code"],["CUSTOMER","Cust_No*,Fname,Lname,Zip_Code"],["PART","Part_No*,Part_Name,Price,Qty_In_Stock"],["ORDERS","Order_No*,Receipt_Date,Expected_Ship_Date,Actual_Ship_Date,Cust_No,Emp_No"],["ORDER_PART","Order_No*,Part_No*,Quantity"]],fk:[["ORDERS","Cust_No","CUSTOMER"],["ORDERS","Emp_No","EMPLOYEE"],["ORDER_PART","Order_No","ORDERS"],["ORDER_PART","Part_No","PART"]]},
    estate: {w:328,t:[["SALES_OFFICE","Office_Number*,Location,Manager_ID"],["EMPLOYEE","Employee_ID*,Employee_Name,Office_Number"],["PROPERTY","Property_ID*,Address,City,State,Postcode,Office_Number"],["OWNER","Owner_ID*,Owner_Name"],["OWNS","Owner_ID*,Property_ID*,Percent_Owned"]],fk:[["SALES_OFFICE","Manager_ID","EMPLOYEE"],["EMPLOYEE","Office_Number","SALES_OFFICE"],["PROPERTY","Office_Number","SALES_OFFICE"],["OWNS","Owner_ID","OWNER"],["OWNS","Property_ID","PROPERTY"]]},
    grad: {w:328,t:[["PROFESSOR","SSN*,Name,Age,Rank,Specialty"],["PROJECT","P_Number*,Sponsor_Name,Start_Date,End_Date,Manager_SSN"],["GRADUATE","SSN*,Name,Phone,Email,Degree_Program"],["WORKS_ON","Prof_SSN*,P_Number*"],["ASSISTS","Grad_SSN*,P_Number*,Supervisor_SSN"]],fk:[["PROJECT","Manager_SSN","PROFESSOR"],["WORKS_ON","Prof_SSN","PROFESSOR"],["WORKS_ON","P_Number","PROJECT"],["ASSISTS","Grad_SSN","GRADUATE"],["ASSISTS","P_Number","PROJECT"],["ASSISTS","Supervisor_SSN","PROFESSOR"]]},
    univ: {w:328,t:[["PROFESSOR","SSN*,Name,Age,Rank,Specialty"],["DEPARTMENT","D_Number*,D_Name,Main_Office,Chairman_SSN"],["PROJECT","P_Number*,Sponsor_Name,Start_Date,End_Date,Budget,Manager_SSN"],["GRADUATE","SSN*,Name,Age,Degree_Program,Major_Dno,Advisor_SSN"],["WORKS_ON","Prof_SSN*,P_Number*"],["WORKS_IN","Prof_SSN*,D_Number*,Time_Percent"],["ASSISTS","Grad_SSN*,P_Number*,Supervisor_SSN"]],fk:[["DEPARTMENT","Chairman_SSN","PROFESSOR"],["PROJECT","Manager_SSN","PROFESSOR"],["GRADUATE","Major_Dno","DEPARTMENT"],["GRADUATE","Advisor_SSN","GRADUATE"],["WORKS_ON","Prof_SSN","PROFESSOR"],["WORKS_ON","P_Number","PROJECT"],["WORKS_IN","Prof_SSN","PROFESSOR"],["WORKS_IN","D_Number","DEPARTMENT"],["ASSISTS","Grad_SSN","GRADUATE"],["ASSISTS","P_Number","PROJECT"],["ASSISTS","Supervisor_SSN","PROFESSOR"]]},
    air1: {w:328,t:[["FLIGHT","Flight_No*,Airline,Weekdays"],["FLIGHT_LEG","Flight_No*,Leg_No*,Dep_Airport,Sched_Dep_Time,Arr_Airport,Sched_Arr_Time"],["LEG_INSTANCE","Flight_No*,Leg_No*,Leg_Date*,Available_Seats,Airplane_ID,Dep_Airport,Actual_Dep_Time,Arr_Airport,Actual_Arr_Time"],["RESERVATION","Flight_No*,Leg_No*,Leg_Date*,Seat_No*,Customer_Name,Phone"]],fk:[["FLIGHT_LEG","Flight_No","FLIGHT"],["LEG_INSTANCE","Flight_No,Leg_No","FLIGHT_LEG"],["RESERVATION","Flight_No,Leg_No,Leg_Date","LEG_INSTANCE"]]},
    air2: {w:328,t:[["AIRPORT","Airport_Code*,Name,City,State"],["AIRPLANE_TYPE","Type_Name*,Company,Max_Seats"],["AIRPLANE","Airplane_ID*,Total_Seats,Type_Name"],["CAN_LAND","Type_Name*,Airport_Code*"],["FLIGHT_LEG","Flight_No*,Leg_No*,Dep_Airport,Sched_Dep_Time,Arr_Airport,Sched_Arr_Time"],["LEG_INSTANCE","Flight_No*,Leg_No*,Leg_Date*,Available_Seats,Airplane_ID,Dep_Airport,Actual_Dep_Time,Arr_Airport,Actual_Arr_Time"]],fk:[["AIRPLANE","Type_Name","AIRPLANE_TYPE"],["CAN_LAND","Type_Name","AIRPLANE_TYPE"],["CAN_LAND","Airport_Code","AIRPORT"],["FLIGHT_LEG","Dep_Airport","AIRPORT"],["FLIGHT_LEG","Arr_Airport","AIRPORT"],["LEG_INSTANCE","Airplane_ID","AIRPLANE"],["LEG_INSTANCE","Dep_Airport","AIRPORT"],["LEG_INSTANCE","Arr_Airport","AIRPORT"]]},
    company: {w:328,t:[["EMPLOYEE","Fname,Minit,Lname,Ssn*,Bdate,Address,Sex,Salary,Super_ssn,Dno"],["DEPARTMENT","Dname,Dnumber*,Mgr_ssn,Mgr_start_date"],["DEPT_LOCATIONS","Dnumber*,Dlocation*"],["PROJECT","Pname,Pnumber*,Plocation,Dnum"],["WORKS_ON","Essn*,Pno*,Hours"],["DEPENDENT","Essn*,Dependent_name*,Sex,Bdate,Relationship"]],fk:[["EMPLOYEE","Super_ssn","EMPLOYEE"],["EMPLOYEE","Dno","DEPARTMENT"],["DEPARTMENT","Mgr_ssn","EMPLOYEE"],["DEPT_LOCATIONS","Dnumber","DEPARTMENT"],["PROJECT","Dnum","DEPARTMENT"],["WORKS_ON","Essn","EMPLOYEE"],["WORKS_ON","Pno","PROJECT"],["DEPENDENT","Essn","EMPLOYEE"]]}
  };
  const STORIES = {
    bank: {src:"Final Exam 2024/2025 · Final Exam 2021/2022",q:"Draw an Entity Relationship (ER) model for a Bank database that: Each BANK has a unique Code, a Name, and an Address. Each BANK is related to one or more BANK-BRANCHes, and the Brank-No is unique among each set of BANK-BRANCHes that are related to the same BANK. Each BANK-BRANCH has an Address and Branch Name. Each BANK-BRANCH has zero or more LOANS and zero or more ACCTS. Each ACCOUNT has an Acct-No (unique), Balance, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each LOAN has a Loan-No (unique), Amount, and Type and is related to exactly one BANK-BRANCH and to at least one CUSTOMER. Each CUSTOMER has an SSN (unique), Name, Phone, and Address, and is related to zero or more accounts and to zero or more loans. Create an ER diagram for a database to represent this application. <i>(12 marks)</i>",why:[["\"Branch-No is <b>unique among</b> each set of branches of the <b>same bank</b>\": BANK_BRANCH is <b>weak</b>. Double rectangle, double diamond, dashed underline.","رقم الفرع مميز <b>جوه نفس البنك بس</b>، يبقى الفرع <b>weak</b>: مستطيل مزدوج ومعين مزدوج وخط متقطع."],["\"Each ACCOUNT is related to <b>exactly one</b> branch\": <b>1</b> beside BANK_BRANCH, <b>double line</b> beside ACCOUNT. LOAN is the same.","الحساب تبع فرع <b>واحد بالظبط</b>: الـ <bdi dir=\"ltr\">1</bdi> جنب الفرع، والخط المزدوج جنب الحساب. والقرض زيه."],["\"<b>At least one</b> CUSTOMER\": many beside CUSTOMER, double line beside ACCOUNT and LOAN.","الحساب له <b>عميل واحد على الأقل</b>: كتير جنب العميل، وخط مزدوج جنب الحساب والقرض."],["\"<b>Zero or more</b>\": single line beside CUSTOMER and beside BANK_BRANCH.","صفر أو أكتر: خط مفرد جنب العميل وجنب الفرع."],["The branch key has <b>two columns</b>, so ACCOUNT and LOAN carry both Bank_Code and Branch_No.","مفتاح الفرع <b>عمودين</b>، فالحساب والقرض ياخدوا العمودين مع بعض."],["Count: 5 entity types + 2 M:N = <b>7 tables</b>.","العدد: خمس entities واتنين <bdi dir=\"ltr\">M:N</bdi> يبقى <b>7 جداول</b>."]]},
    market: {src:"Final Exam 2023/2024 · Midterm 2022/2023 CS206, Model B",q:"Draw an Entity Relationship (ER) model for a market database that:<br>• The market is organized from employees, products, and customers.<br>• Each product contains a code, a name, a quantity and a production and expire dates.<br>• Employee stores each employee's first name, last name, social security number, address, sex (gender), and birth date.<br>• Customer stores each customer's name, social security number, and address. <i>(15 marks)</i>",why:[["The question states <b>no relationships</b>. The doctors' model answer puts PRODUCT in the middle, M:M with CUSTOMER and M:M with EMPLOYEE.","السؤال <b>مش كاتب علاقات</b>. الإجابة النموذجية حطت المنتج في النص، وعلاقة <bdi dir=\"ltr\">M:M</bdi> مع العميل ومع الموظف."],["All the lines in that answer are double. BUYS and HANDLES are <b>our names</b>: any clear verb is fine.","كل الخطوط في الإجابة دي مزدوجة. واسم BUYS واسم HANDLES <b>من عندنا</b>، أي فعل واضح ينفع."],["First name and last name of the employee: composite Name. In the table only Fname and Lname.","الاسم الأول والأخير للموظف: الـ Name هنا composite. وفي الجدول الجزئين بس."],["The market is the whole system. Do not draw it as an entity.","الماركت هو النظام كله، مترسمهوش entity."],["Count: 3 entity types + 2 M:N = <b>5 tables</b>.","العدد: تلات entities واتنين <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    college: {src:"Final Exam 2022/2023 (second term, CS123)",q:"Draw an Entity Relationship Diagram (ERD) model for a college database that contains many departments. We have the following statements.<br>• Each department has (ID which identify a department uniquely, Name, and more than one Location) can offer any number of courses which contains (Name, Duration, and ID which identify key attribute)<br>• Many instructors have (First name, Last name, phone, and ID) can work in a department.<br>• Many students have (First name, Last name, Phone, and Student_ID).<br>• For each department there is a Head. An instructor can be head of only one department.<br>• Each instructor can take any number of courses and a course can be taken by more than one instructor. We have to keep track of the number of hours per week that an instructor works on each course.<br>• A student can enroll for any number of courses. <i>(15 marks)</i>",why:[["\"More than one Location\": double oval, and later the table DEPT_LOCATION.","القسم له أكتر من مكان: بيضاوي مزدوج، وبعدين جدول DEPT_LOCATION."],["Two verbs join INSTRUCTOR and DEPARTMENT, \"work in\" and \"head\": <b>two diamonds</b>.","فيه فعلين بين المدرس والقسم، بيشتغل فيه وبيرأسه: يبقى <b>معينين</b>."],["\"For each department there is a Head\": double line beside DEPARTMENT. So Head_ID goes into DEPARTMENT.","كل قسم له رئيس: خط مزدوج جنب القسم، وعشان كده Head_ID جوه القسم."],["Hours depends on the instructor <b>and</b> the course: on TEACHES.","الساعات بتعتمد على المدرس <b>والكورس مع بعض</b>، فمكانها على TEACHES."],["The double lines of OFFERS and WORKS_IN are our <b>assumption</b>: write it beside the diagram.","الخط المزدوج في OFFERS و WORKS_IN <b>افتراض</b> مننا: اكتبه جنب الرسمة."],["Count: 4 entity types + 1 multivalued + 2 M:N = <b>7 tables</b>.","العدد: أربع entities وواحد multivalued واتنين <bdi dir=\"ltr\">M:N</bdi> يبقى <b>7 جداول</b>."]]},
    compa: {src:"Midterm 2022/2023 CS123, Model A",q:"Draw an Entity Relationship (ER) model for a Company which organized from employees, departments, and projects.<br>• Each department has a unique number, name, single location and a particular employee who manages the department.<br>• We keep track of the start and end dates when that employee began managing the department.<br>• A department controls a number of projects, each of which has a name, a unique number, and a several locations.<br>• Each employee store employee's name, Social Security number, and address.<br>• Employee is assigned to one department, but may work on several projects.<br>• Keep track of the current number of hours per week that an employee works on each project.<br>• Keep track of the direct supervisor of each employee <i>(7 marks)</i>",why:[["Not the slide story: here the <b>project</b> has several locations and the department has one.","مش قصة السلايد: هنا <b>المشروع</b> هو اللي له كذا مكان، والقسم له مكان واحد."],["Start and end dates of managing: two ovals on MANAGES. In the schema both go into DEPARTMENT with the manager.","تاريخ البداية والنهاية على MANAGES، وفي الجداول بيروحوا القسم مع المدير."],["Hours per week <b>on each project</b>: on WORKS_ON.","ساعات الموظف <b>على كل مشروع</b>: على WORKS_ON."],["Direct supervisor: a recursive relationship. Write the two roles.","المشرف المباشر: علاقة recursive، واكتب الدورين."],["Count: 3 entity types + 1 multivalued + 1 M:N = <b>5 tables</b>.","العدد: تلات entities وواحد multivalued وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    compb: {src:"Midterm 2022/2023 CS123, Model B",q:"Draw an Entity Relationship (ER) model for a Company which organized from employees, departments.<br>• Each department has a unique number, name, a several locations and a particular employee who manages the department.<br>• We keep track of the start and end dates when that employee managing the department.<br>• Employee: store each employee's name, Social Security number, and address.<br>• Employee is assigned to one department,<br>• Keep track of the direct supervisor of each employee<br>• Keep track of the dependents of each employee for insurance purposes.<br>• Keep each dependent's first name, sex, birth date, and relationship to the employee. <i>(7 marks)</i>",why:[["Two employees can each have a child called Omar, so the first name is only a <b>partial key</b>: DEPENDENT is weak.","موظفين اتنين ممكن كل واحد عنده ابن اسمه عمر، فالاسم <b>partial key</b> بس، والـ DEPENDENT يبقى weak."],["Key of the DEPENDENT table: <b>Essn + Name</b>. Underline both.","مفتاح جدول DEPENDENT هو <b>الاتنين مع بعض</b> <bdi dir=\"ltr\">Essn, Name</bdi> فحط خط تحت الاتنين."],["The department has several locations: the table DEP_LOCATION.","القسم له كذا مكان: جدول DEP_LOCATION."],["No projects in this story, so no PROJECT and no WORKS_ON. Do not copy the slide by heart.","القصة دي مفيهاش مشاريع. متكتبش السلايد من حفظك."],["Count: 3 entity types + 1 multivalued = <b>4 tables</b>.","العدد: تلات entities وواحد multivalued يبقى <b>4 جداول</b>."]]},
    compf: {src:"Final Exam 2022/2023 (first term, CS206)",q:"Draw an Entity Relationship (ER) model for a company database that organized into Employees, departments, and projects.<br>• Each department has a unique name, a unique number, several locations and a particular employee who manages the department.<br>• We keep track of the start date when that employee began managing the department. A department controls a number of projects, each of which has a unique name, a unique number, and a single location.<br>• Employee: store each employee's name, Social Security number, address, salary, sex (gender), and birth date. Employee is assigned to one department, but may work on several projects.<br>• Keep track of the current number of hours per week that an employee works on each project. Keep track of the direct supervisor of each employee. <i>(15 marks)</i>",why:[["This is the COMPANY diagram of the slides <b>without DEPENDENT</b>.","دي رسمة COMPANY بتاعة السلايدات <b>من غير DEPENDENT</b>."],["\"Unique name, unique number\": two keys, <b>underline both</b> ovals. In the table one of them is the primary key.","الاسم مميز والرقم مميز: مفتاحين، <b>حط خط تحت الاتنين</b>. وفي الجدول واحد منهم بس هو الـ primary key."],["WORKS_FOR gives Dno, SUPERVISION gives Super_ssn, CONTROLS gives Dnum.","علاقة WORKS_FOR بتدّي Dno، وعلاقة SUPERVISION بتدّي Super_ssn، وعلاقة CONTROLS بتدّي Dnum."],["MANAGES puts Mgr_ssn and Mgr_start_date in DEPARTMENT, the total side.","علاقة MANAGES بتحط المدير وتاريخه في القسم، لأنه الناحية الـ total."],["Count: 3 entity types + 1 multivalued + 1 M:N = <b>5 tables</b>.","العدد: تلات entities وواحد multivalued وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    collega: {src:"Midterm 2022/2023 CS206, Model A",q:"Draw an Entity Relationship (ER) model for a college database that:<br>• The college is organized from courses, instructors, and students.<br>• Each course contains (Name, Duration, and Code).<br>• Instructors contain (Name, Phone, and ID).<br>• Students contain (Fname, Lname, several phones, and Code).<br>• Know that the instructor teaches several courses and the course taught by one instructor. <i>(7 marks)</i>",why:[["\"The instructor teaches several courses and the course is taught by one instructor\": 1 beside INSTRUCTOR, M beside COURSE.","المدرس بيدّي كذا كورس، والكورس له مدرس واحد: الـ <bdi dir=\"ltr\">1</bdi> جنب المدرس والـ <bdi dir=\"ltr\">M</bdi> جنب الكورس."],["COURSE and STUDENT: the text says nothing. The model answer takes many to many.","الكورس والطالب: السؤال ساكت، والإجابة النموذجية اعتبرتها كتير مع كتير."],["The model answer draws <b>every line double</b>.","الإجابة النموذجية راسمة <b>كل الخطوط مزدوجة</b>."],["Several phones: STUDENT_PHONE. Its key is <b>both columns</b>. The printed answer forgets to underline them.","التليفونات كذا واحد: جدول STUDENT_PHONE ومفتاحه <b>العمودين</b>. الإجابة المطبوعة ناسية الخط تحتهم."],["Count: 3 entity types + 1 multivalued + 1 M:M = <b>5 tables</b>.","العدد: تلات entities وواحد multivalued وواحد <bdi dir=\"ltr\">M:M</bdi> يبقى <b>5 جداول</b>."]]},
    library: {src:"Midterm 2021/2022 CS206, Model A · Lecture example · Project 4",q:"Draw the Entity- Relationship Diagram (ERD) for Library with the following elements:<br>• Books (identified by ISBN (International Standard Book Number), with title, type, page-count and price).<br>• Information about publisher (identified by Publisher-Code with name, city and phone)<br>• The author (identified by Author-ID with first-name and last-name attributes).<br>• One publisher can publish many books. One book can only be published by one publisher. One book can be written by many authors. One author can write many books. <i>(7 marks)</i>",why:[["Three nouns with a list of properties: BOOK, PUBLISHER, AUTHOR.","تلات أسماء ليهم صفات: الكتاب والناشر والمؤلف."],["\"One publisher can publish many books; one book by one publisher\": 1 beside PUBLISHER, M beside BOOK.","الناشر له كتب كتير، والكتاب له ناشر واحد: الـ <bdi dir=\"ltr\">1</bdi> جنب الناشر والـ <bdi dir=\"ltr\">M</bdi> جنب الكتاب."],["\"Can\" gives a maximum only. No \"must\" anywhere, so all lines are <b>single</b>, as on the slide.","كلمة can بتقول أقصى عدد بس، ومفيش كلمة لازم، فكل الخطوط <b>مفردة</b> زي السلايد."],["The schema calls the key <b>Publisher_ID</b>; the question says Publisher-Code. Same thing.","الجداول كاتبة <b>Publisher_ID</b> والسؤال كاتب Publisher-Code، نفس الحاجة."],["The slide's drawing forgets the publisher's <b>Name</b> oval. Draw it. ‡","رسمة السلايد ناسية بيضاوي <b>اسم الناشر</b>. ارسمه إنت. ‡"],["Count: 3 entity types + 1 M:M = <b>4 tables</b>, 3 arrows.","العدد: تلات entities وواحد <bdi dir=\"ltr\">M:M</bdi> يبقى <b>4 جداول</b> وتلات أسهم."]]},
    collegd: {src:"Midterm 2021/2022 CS206, Model B · Project 1",q:"Draw an Entity Relationship (ER) model for a college database that contains many departments. We have the following statements.<br>• Each department (attributes are \"location\" and \"D_Name\" which identify a department uniquely) can offer any number of courses (attributes are C_name, duration, and C_ID)<br>• Many instructors (its attributes are Fname, Lname, phone , and Instructor_ID) can work in a department<br>• Many students (its attributes are Fname, Lname, phone, and Student_ID)<br>• For each department there is a Head. An instructor can be head of only one department. Each instructor can take any number of courses. A course can be taken by only one instructor. A student can enroll for any number of courses. Each course can have any number of students <i>(7 marks)</i>",why:[["Here a course is taken by <b>only one</b> instructor, so it is 1:N. In the final of 2022/2023 it was M:N. Read every word.","هنا الكورس له مدرس <b>واحد بس</b>، فهي <bdi dir=\"ltr\">1:N</bdi>. في فاينل 2022/2023 كانت <bdi dir=\"ltr\">M:N</bdi>. اقرا كل كلمة."],["The model answer draws <b>single lines everywhere</b>. \"For each department there is a Head\" allows a double line at DEPARTMENT.","الإجابة النموذجية راسمة <b>كل الخطوط مفردة</b>. وجملة إن كل قسم له رئيس تسمح بخط مزدوج جنب القسم."],["DEPARTMENT is identified by D_Name: a name can be a key when the story says it is unique.","القسم مفتاحه D_Name: الاسم ممكن يبقى key لو القصة قالت إنه مميز."],["COURSES gets two foreign keys: D_Name (offers) and Instructor_ID (taught by).","جدول COURSES فيه اتنين foreign keys: القسم اللي بيقدمه والمدرس اللي بيدرّسه."],["Count: 4 entity types + 1 M:N = <b>5 tables</b>.","العدد: أربع entities وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    club: {src:"",q:"An ER diagram has: <b>STUDENT</b> with key ID and a multivalued Email; <b>CLUB</b> with key Club_No; a relationship <b>JOINS</b> between them, M:N, with the attribute Join_Date; and a relationship <b>LEADS</b>, 1:1, where every club must have one student as leader. Write the referential constraints schema and explain each step.",why:[["Each entity type becomes a table. We add a Name column to each, only to make them readable.","كل entity type يبقى جدول. وعمود الاسم إحنا اللي زودناه عشان الجدول يتفهم."],["The multivalued Email: a table whose key is <b>both</b> columns.","الـ Email المتعدد: جدول مفتاحه <b>العمودين</b>."],["LEADS is 1:1 and CLUB is the <b>total</b> side: Leader_ID goes into CLUB.","علاقة LEADS نوعها <bdi dir=\"ltr\">1:1</bdi> والنادي هو الـ <b>total</b>: الـ Leader_ID عند النادي."],["JOINS is M:N: a table with both keys, and Join_Date stays with it.","علاقة JOINS نوعها <bdi dir=\"ltr\">M:N</bdi>: جدول فيه المفتاحين ومعاهم Join_Date."],["Count: 2 + 1 (Email) + 1 (JOINS) = <b>4 tables, 4 arrows</b>.","العدد: <bdi dir=\"ltr\">2 + 1 + 1 = 4</bdi> جداول، وأربع أسهم."]]},
    emppro: {src:"Midterm 2020/2021 CS206, Model A",q:"Draw an Entity Relationship (ER) model for a Company which organized from employees and projects.<br>• Each employee stores employee's name, Social Security number, more than one telephone, and address. Employee is work on several projects each of which has a name, a code, and a single location. Keep track of the number of hours per week that an employee works on project. <i>(6 marks)</i>",why:[["\"More than one telephone\": double oval, then the table E_TELEPHONE.","أكتر من تليفون: بيضاوي مزدوج، وبعدين جدول E_TELEPHONE."],["Hours per week that an employee works <b>on a project</b>: on WORKS_ON.","ساعات الموظف <b>على المشروع</b>: على WORKS_ON."],["M:N: a table with both keys and Hours.","علاقة <bdi dir=\"ltr\">M:N</bdi> تبقى جدول فيه المفتاحين والساعات."],["Count: 2 entity types + 1 multivalued + 1 M:N = <b>4 tables</b>.","العدد: اتنين entities وواحد multivalued وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>4 جداول</b>."]]},
    empdep: {src:"Midterm 2020/2021 CS206, Model B",q:"Draw an Entity Relationship (ER) model for a Company which organized from employees and departments.<br>• Each department has a name, a code, a several locations and a particular employee who manages the department. We keep track of the start and end dates for employee managing the department. Employee: store each employee's name, Social Security number, and address. Employee is assigned to one department. <i>(6 marks)</i>",why:[["Two relationships between the same two entities: WORKS_FOR and MANAGES.","علاقتين بين نفس الاتنين: شغال في القسم، وبيدير القسم."],["WORKS_FOR is N:1, so the department code goes into EMPLOYEE as Dno.","علاقة WORKS_FOR نوعها <bdi dir=\"ltr\">N:1</bdi>، فكود القسم بيروح للموظف باسم Dno."],["MANAGES is 1:1 and DEPARTMENT is total: manager and both dates go into DEPARTMENT.","علاقة MANAGES نوعها <bdi dir=\"ltr\">1:1</bdi> والقسم total: المدير والتاريخين يروحوا القسم."],["Count: 2 entity types + 1 multivalued = <b>3 tables</b>.","العدد: اتنين entities وواحد multivalued يبقى <b>3 جداول</b>."]]},
    train: {src:"",q:"A training centre has <b>trainers</b> (unique ID, first and last name, several phones). Each <b>course</b> has a unique code and a title and is given by exactly one trainer; a trainer gives zero or more courses. Each course has one or more <b>sessions</b>; the session number is unique only inside its course; each session has a date and a room. Each <b>trainee</b> has a unique ID, a name, and a birth date; the age is calculated. A trainee registers in at least one course, a course has any number of trainees, and the grade is kept. A trainee may be recommended by one other trainee.",why:[["Session number unique only inside its course: SESSION is <b>weak</b>.","رقم الجلسة مميز جوه الكورس بس: الـ SESSION يبقى <b>weak</b>."],["Age is calculated: dashed oval, and <b>no column</b>.","السن بيتحسب: بيضاوي متقطع، و <b>ملوش عمود</b>."],["The grade needs the trainee and the course: on REGISTERS.","الدرجة محتاجة المتدرب والكورس: على REGISTERS."],["RECOMMENDS is recursive: Recommender_ID points back to TRAINEE.","علاقة RECOMMENDS نوعها recursive: الـ Recommender_ID بيشاور على نفس الجدول."],["Count: 4 + 1 (Phone) + 1 (REGISTERS) = <b>6 tables</b>.","العدد: <bdi dir=\"ltr\">4 + 1 + 1 = 6</bdi> جداول."]]},
    univ: {src:"Projects 2024-2025, Project 2",q:"Professors have an SSN, a name, an age, a rank, and a research specialty. Projects have a project number, sponsor name, starting date, ending date, and budget. Graduate students have an SSN, a name, an age, and a degree program. Each project is managed by one professor (the principal investigator) and is worked on by one or more professors; professors can manage and/or work on multiple projects. Each project is worked on by one or more graduate students (research assistants). When graduate students work on a project, a professor must supervise their work on it; they can work on multiple projects, with a (potentially different) supervisor for each one. Departments have a department number, a department name, and a main office, and a professor (the chairman) who runs the department. Professors work in one or more departments, with a time percentage for each. Graduate students have one major department. Each graduate student has another, more senior graduate student (the student advisor) who advises him or her.",why:[["The supervisor depends on the student <b>and</b> the project together, so ASSISTS is <b>ternary</b>.","المشرف بيعتمد على الطالب <b>والمشروع مع بعض</b>، فعلاقة ASSISTS <b>ternary</b>."],["One supervisor for each pair: Supervisor_SSN is a foreign key <b>outside</b> the primary key.","كل زوج له مشرف واحد: الـ Supervisor_SSN يبقى foreign key <b>بره</b> الـ primary key."],["Time percentage for each department: on WORKS_IN.","نسبة الوقت لكل قسم: على WORKS_IN."],["Our assumption: a professor runs at most one department. The text does not say.","افتراض من عندنا: الأستاذ بيرأس قسم واحد بالكتير. القصة مقالتش."],["Every student has an advisor, but the most senior one has nobody above: allow NULL in Advisor_SSN.","كل طالب له مرشد، بس أقدم واحد ملوش حد فوقه: اسمح بـ NULL في Advisor_SSN."],["Count: 4 entity types + 2 M:N + 1 ternary = <b>7 tables</b>.","العدد: أربع entities واتنين <bdi dir=\"ltr\">M:N</bdi> وواحدة ternary يبقى <b>7 جداول</b>."]],more:{PROFESSOR:"Name, Age, Rank, Specialty",PROJECT:"Sponsor_Name, Start_Date, End_Date, Budget",GRADUATE:"Name, Age, Degree_Program",DEPARTMENT:"D_Name, Main_Office"}},
    ups: {src:"Projects 2024-2025, Project 3",q:"Shipped items are characterized by item number (unique), weight, dimensions, insurance amount, destination, and final delivery date. Shipped items are received into the UPS system at a single retail center. Retail centers are characterized by their type, unique ID, and address. Shipped items make their way to their destination via one or more standard UPS transportation events (flights, truck deliveries). These events are characterized by a unique schedule number, a type (flight, truck), and a delivery route.",why:[["\"At a <b>single</b> retail center\": 1 beside RETAIL_CENTER, double line beside SHIPPED_ITEM.","الطرد بيتسلم في مركز <b>واحد</b>: الـ <bdi dir=\"ltr\">1</bdi> جنب المركز، والخط المزدوج جنب الطرد."],["\"Via <b>one or more</b> events\": many beside TRANSPORT_EVENT, double line beside SHIPPED_ITEM.","الطرد بيعدّي على <b>رحلة أو أكتر</b>: كتير جنب الرحلة، وخط مزدوج جنب الطرد."],["The text does not say how many items an event carries. A flight carries many, so M:N.","القصة مقالتش الرحلة بتشيل كام طرد. الطيارة بتشيل كتير، فهي <bdi dir=\"ltr\">M:N</bdi>."],["UPS itself is the whole system, not an entity.","شركة UPS هي النظام كله، مش entity."],["Count: 3 entity types + 1 M:N = <b>4 tables</b>.","العدد: تلات entities وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>4 جداول</b>."]]},
    hospital: {src:"Projects 2024-2025, Project 5",q:"A hospital has patients and medical doctors. Each patient is uniquely identified by a social security number (ssn), and has a name, medical insurance, date admitted, and date checked out. Each patient is associated with a log of various tests and examinations performed by doctors. A doctor may perform many tests and each test may be performed by many doctors. A test is identified by test-id, with test name, date, time and result. Each doctor cares for many patients and a patient is cared for by many doctors. A doctor is uniquely identified by doctor social security number (dssn), with name and specialization.",why:[["A test has a date, a time and a result, so one test belongs to <b>one patient</b>. The log is a 1:N relationship, <b>not an entity</b>.","التحليل له تاريخ ووقت ونتيجة، فهو تبع <b>مريض واحد</b>. الـ log علاقة <bdi dir=\"ltr\">1:N</bdi> و <b>مش entity</b>."],["\"A doctor may perform many tests and each test by many doctors\": M:N.","الدكتور بيعمل تحاليل كتير، والتحليل بيعمله كذا دكتور: <bdi dir=\"ltr\">M:N</bdi>."],["\"Each doctor cares for many patients and a patient by many doctors\": a second M:N.","الدكتور بيتابع مرضى كتير، والمريض بيتابعه كذا دكتور: كمان <bdi dir=\"ltr\">M:N</bdi>."],["The participation is our assumption. Write it beside the drawing.","الـ participation هنا افتراض من عندنا. اكتبه جنب الرسمة."],["Count: 3 entity types + 2 M:N = <b>5 tables</b>.","العدد: تلات entities واتنين <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    mail: {src:"Projects 2024-2025, Project 7",q:"Employees take orders for parts from customers. Each employee has a unique employee number, first and last name, and ZIP code. Each customer has a unique customer number, first and last name, and ZIP code. Each part has a unique part number, a part name, price, and quantity in stock. Each order placed by a customer is taken by an employee and is given a unique order number. Each order contains specified quantities of one or more parts. Each order has a date of receipt as well as an expected ship date; the actual ship date is also recorded.",why:[["An order has many parts, and a part number is sold in many orders: CONTAINS is <b>M:N</b>, not 1:N.","الأوردر فيه قطع كتير، والقطعة بتتباع في أوردرات كتير: علاقة CONTAINS نوعها <b><bdi dir=\"ltr\">M:N</bdi></b>."],["Two different quantities: Qty_In_Stock belongs to the part; the ordered <b>Quantity</b> is on CONTAINS.","كميتين مختلفتين: اللي في المخزن تبع القطعة، والكمية <b>المطلوبة</b> على CONTAINS."],["\"Placed by a customer\", \"taken by an employee\": two 1:N, two foreign keys in the order.","العميل بيطلب والموظف بيستلم: علاقتين <bdi dir=\"ltr\">1:N</bdi>، واتنين foreign keys في الأوردر."],["The table is called ORDERS because ORDER is a reserved word in SQL. ‡","اسم الجدول ORDERS لأن كلمة ORDER محجوزة في SQL. ‡"],["Count: 4 entity types + 1 M:N = <b>5 tables</b>.","العدد: أربع entities وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    air1: {src:"Projects 2024-2025, Project 9 (part 1)",q:"Each FLIGHT has a unique number, the Airline, and the Weekdays on which it is scheduled. A FLIGHT is composed of one or more FLIGHT LEGs (CO1223 from New York to Los Angeles: leg 1 to Houston, leg 2 from Houston). A LEG INSTANCE is an instance of a FLIGHT LEG on a specific date. The number of available seats is kept. The customer RESERVATIONs on each LEG INSTANCE include the customer name, phone, and seat number(s).",why:[["Leg 1 exists in every flight: FLIGHT_LEG is weak. The same leg flies on many dates: LEG_INSTANCE is weak too.","الـ leg رقم <bdi dir=\"ltr\">1</bdi> موجود في كل رحلة: يبقى weak. ونفس الـ leg بيطير في تواريخ كتير: يبقى LEG_INSTANCE كمان weak."],["A <b>chain</b> of weak entities: the key grows by one column at each step.","<b>سلسلة</b> من الـ weak entities: المفتاح بيزيد عمود في كل خطوة."],["A customer who reserves two seats has two RESERVATION rows, one for each seat. That is our decision: the story gives no reservation number.","العميل اللي حجز كرسيين له سطرين، سطر لكل كرسي. ده قرارنا إحنا، لأن القصة مفيهاش رقم حجز."],["The airport and airplane columns of these tables get their arrows on the next page.","أعمدة المطار والطيارة هتاخد أسهمها في الصفحة اللي بعدها."]]},
    air2: {src:"Projects 2024-2025, Project 9 (part 2)",q:"An AIRPORT has a unique Airport Code, Name, City and State. Each FLIGHT LEG has a departure airport and scheduled departure time, and an arrival airport and scheduled arrival time. The <b>actual</b> departure and arrival airports and times are recorded after the leg has been concluded. The AIRPLANE used is also kept. For each AIRPLANE TYPE, the type name, manufacturing company, and maximum number of seats are kept, and the AIRPORTs in which planes of this type can land. For each AIRPLANE, the airplane ID, total number of seats, and type are kept.",why:[["Four relationships between airports and legs: departure and arrival, <b>scheduled</b> and <b>actual</b>. Four diamonds.","أربع علاقات بين المطار والـ legs: قيام ووصول، <b>مخطط</b> و <b>فعلي</b>. يبقى أربع معينات."],["The actual ones have <b>single</b> lines: they are recorded only after the leg has been concluded.","الفعلي خطوطه <b>مفردة</b>، لأنه بيتسجل بعد ما الرحلة تخلص."],["A type can land in many airports: CAN_LAND is M:N, so a table.","النوع بينزل في مطارات كتير: علاقة CAN_LAND نوعها <bdi dir=\"ltr\">M:N</bdi> فتبقى جدول."],["Count for the whole airline: 7 entity types + 1 M:N = <b>8 tables</b>.","العدد للقصة كلها: سبع entities وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>8 جداول</b>."]],more:{AIRPORT:"Name, City, State",AIRPLANE_TYPE:"Company, Max_Seats",AIRPLANE:"Total_Seats",DEPARTURE_AIRPORT:"Sched_Dep_Time",ARRIVAL_AIRPORT:"Sched_Arr_Time",DEPARTS:"Actual_Dep_Time",ARRIVES:"Actual_Arr_Time"}},
    estate: {src:"Projects 2024-2025, Project 10",q:"The firm has a number of sales offices in several states; a sales office has Office-Number and Location. Each sales office is assigned one or more employees (Employee-ID, Employee-Name); an employee must be assigned to only one sales office. For each sales office there is always one employee assigned to manage it; an employee may manage only the office to which he or she is assigned. Property has Property-ID and Location, whose components are Address, City, State and Postcode. Each property must be listed with one (and only one) sales office; an office may have any number of properties or none. Each property has one or more owners (Owner-ID, Owner-Name); an owner may own one or more properties. An attribute of the relationship between property and owner is Percent-Owned.",why:[["Location of a property is <b>one</b> location with four parts: composite, not multivalued. Only the parts become columns.","مكان العقار <b>واحد</b> وله أربع أجزاء: composite مش multivalued. والأجزاء بس هي الأعمدة."],["\"One or more employees\" and \"only one office\": both sides of ASSIGNED are double.","المكتب له موظف أو أكتر، والموظف في مكتب واحد: الناحيتين مزدوجين في ASSIGNED."],["\"Any number of properties <b>or none</b>\": single line beside SALES_OFFICE in LISTS.","المكتب ممكن ميكونش عنده عقارات: خط مفرد جنب المكتب في LISTS."],["Percent_Owned depends on the owner and the property: on OWNS.","نسبة الملكية بتعتمد على المالك والعقار: على OWNS."],["\"Manages only the office to which he is assigned\" cannot be drawn: write it as a <b>note</b>.","شرط إن المدير يدير مكتبه هو بس مالوش رمز: اكتبه <b>ملحوظة</b> جنب الرسمة."],["Count: 4 entity types + 1 M:N = <b>5 tables</b>.","العدد: أربع entities وواحد <bdi dir=\"ltr\">M:N</bdi> يبقى <b>5 جداول</b>."]]},
    grad: {src:"Projects 2024-2025, Project 11",q:"Professors have an SSN, a name, an age, a rank, and a research specialty. Projects have a project number, sponsor name, starting date and ending date. Graduate students have an SSN, a name, phone, email, and a degree program (CS-IT). Each project is managed by one professor (the principal investigator) and is worked on by one or more professors. Professors can manage and/or work on multiple projects and can count them. Each project is worked on by one or more graduate students. When graduate students work on a project, a professor must supervise their work on the project.",why:[["\"Can <b>count</b> them\" = a derived attribute: dashed oval, no column.","كلمة <b>count</b> يعني derived: بيضاوي متقطع ومفيش عمود."],["Student, project and supervising professor together: ASSISTS is <b>ternary</b>.","الطالب والمشروع والأستاذ المشرف مع بعض: علاقة ASSISTS <b>ternary</b>."],["The text does not limit a student to one project, so students and projects are M:N.","القصة مقالتش إن الطالب له مشروع واحد، فالطلبة والمشاريع <bdi dir=\"ltr\">M:N</bdi>."],["If you assume one project for each student, write it: then ASSISTS disappears, and P_Number and Supervisor_SSN become foreign keys in GRADUATE.","لو افترضت مشروع واحد لكل طالب اكتبها: ساعتها ASSISTS بتختفي، ورقم المشروع والمشرف يبقوا foreign keys عند الطالب."],["Count: 3 entity types + 1 M:N + 1 ternary = <b>5 tables</b>.","العدد: تلات entities وواحد <bdi dir=\"ltr\">M:N</bdi> وواحدة ternary يبقى <b>5 جداول</b>."]]}
  };

  const TX = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;
  const CSS2 = `
.dbv4-tabs{ display:flex; flex-wrap:wrap; gap:5px; margin:0 auto 8px; max-width:440px; } .dbv4-tabs button{ flex:1 1 auto; font:700 .82rem/1.2 var(--body); min-height:36px; padding:4px 6px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv4-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv4-ic{ display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:4px; max-width:440px; margin:0 auto 6px; } .dbv4-ic button{ padding:3px 2px; min-height:38px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); cursor:pointer; }
.dbv4-ic button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1.5px var(--fig-k); } .dbv4-ic svg{ display:block; width:100% !important; height:26px !important; }
.dbv4-t{ margin:0 auto 4px; max-width:440px; text-align:center; font:700 .95rem/1.3 var(--body); color:var(--ink); }
.dbv4-say{ margin:6px auto 0; max-width:440px; text-align:center; font:700 .88rem/1.35 var(--body); min-height:2.7em; } .dbv4-say.dbv4-bad{ color:var(--pen); } .dbv4-say.dbv4-good{ color:var(--ok); }
.dbv4-sen{ max-width:440px; margin:0 auto 7px; font-size:.88rem; line-height:1.35; color:var(--ink); } .dbv4-sen .dbv4-o{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:4px; margin-top:4px; } .dbv4-sen button{ font:700 .8rem/1.15 var(--body); min-height:36px; padding:3px 2px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .dbv4-sen button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv4-rows{ display:grid; border:1.5px solid var(--graphite); border-radius:7px; overflow:hidden; font:600 .84rem/1.3 var(--body); color:var(--ink); } .dbv4-rows > div{ display:grid; border-top:1px solid var(--line); background:var(--paper); transition:background .3s, opacity .4s; } .dbv4-rows > div:first-child{ border-top:0; font-weight:800; background:color-mix(in srgb, var(--fig-k) 16%, var(--paper)); } .dbv4-rows span{ padding:4px 7px; }
.dbv4-rows > div.dbv4-y{ background:color-mix(in srgb, var(--ok) 24%, var(--paper)); } .dbv4-rows > div.dbv4-q{ background:color-mix(in srgb, var(--pen) 18%, var(--paper)); } .dbv4-rows > div.dbv4-gone{ opacity:.3; text-decoration:line-through; } .dbv4-rows u{ text-underline-offset:3px; }
.dbv4-win{ max-width:440px; margin:0 auto; overflow:hidden; border-radius:8px; background:var(--paper); --dbv4-bg:var(--paper); } .dbv4-win .dbv4-pan{ transition:transform .7s ease; }
.dbv4-arr{ text-align:center; font:800 .95rem/1 var(--body); color:var(--graphite); margin:3px 0 5px; }
.dbv4-pt{ cursor:pointer; } .dbv4-pt circle, .dbv4-pt rect{ fill:var(--paper); stroke:var(--graphite); stroke-width:1.6; } .dbv4-pt.dbv4-sel circle, .dbv4-pt.dbv4-sel rect{ stroke:var(--fig-k); stroke-width:3.4; } .dbv4-pt.dbv4-err circle, .dbv4-pt.dbv4-err rect{ stroke:var(--pen); stroke-width:3.4; fill:color-mix(in srgb, var(--pen) 14%, var(--paper)); }
@media (prefers-reduced-motion: reduce){ .dbv4-win .dbv4-pan{ transition:none; } }
`;
  if (!document.getElementById('dbv4-css2')) { const s = document.createElement('style'); s.id = 'dbv4-css2'; s.textContent = CSS2; document.head.appendChild(s); }

  /* ── section 1: every symbol, drawn big, with its meaning ── */
  const F0 = 13.5;
  const SYM = [
    { n: 'Entity', ic: 'rect', en: '<b>Rectangle: entity type.</b> A thing with its own list of properties.', ar: 'المستطيل يعني <b>entity type</b>: حاجة ليها قايمة صفات خاصة بيها.', d: { e: { A: ['EMPLOYEE', 150, 50] }, l: [], a: [] } },
    { n: 'Weak entity', ic: 'rect2', en: '<b>Double rectangle: weak entity.</b> It has no key of its own.', ar: 'المستطيل المزدوج يعني <b>weak entity</b>: ملوش key خاص بيه.', d: { e: { A: ['DEPENDENT', 150, 50, 'w'] }, a: [] } },
    { n: 'Relationship', ic: 'dia', en: '<b>Diamond: relationship.</b> A verb that joins entities.', ar: 'المعين يعني <b>relationship</b>: فعل بيربط بين entities.', d: { r: { R: ['WORKS_FOR', 150, 50] }, a: [] } },
    { n: 'Identifying relationship', ic: 'dia2', en: '<b>Double diamond: identifying relationship.</b> It joins a weak entity to its owner.', ar: 'المعين المزدوج يعني <b>identifying relationship</b>: بيربط الـ weak entity بالـ owner.', d: { r: { R: ['DEPENDENTS|_OF', 150, 50, 'i'] }, a: [] } },
    { n: 'Attribute', ic: 'ell', en: '<b>Oval with a line: attribute.</b> A property of the entity.', ar: 'البيضاوي اللي طالع منه خط يعني <b>attribute</b>: صفة من صفات الـ entity.', d: { e: { A: ['EMPLOYEE', 90, 50] }, a: [['A', 'Salary', '', 215, 50]] } },
    { n: 'Key attribute', ic: 'key', en: '<b>Name underlined: key attribute.</b> Its value is different for every entity.', ar: 'الاسم اللي تحته خط يعني <b>key attribute</b>: قيمته مختلفة لكل واحد.', d: { e: { A: ['EMPLOYEE', 90, 50] }, a: [['A', 'Ssn', 'k', 215, 50]] } },
    { n: 'Partial key', ic: 'part', en: '<b>Dashed underline: partial key.</b> Different only among the weak entities of the same owner.', ar: 'الخط المتقطع تحت الاسم يعني <b>partial key</b>: مميز بين اللي تبع نفس الـ owner بس.', d: { e: { A: ['DEPENDENT', 90, 50, 'w'] }, a: [['A', 'Name', 'p', 220, 50]] } },
    { n: 'Multivalued attribute', ic: 'ell2', en: '<b>Double oval: multivalued attribute.</b> One department, several locations.', ar: 'البيضاوي المزدوج يعني <b>multivalued attribute</b>: قسم واحد وله كذا مكان.', d: { e: { A: ['DEPARTMENT', 90, 50] }, a: [['A', 'Locations', 'm', 222, 50]] } },
    { n: 'Composite attribute', ic: 'comp', en: '<b>Oval with smaller ovals attached: composite attribute.</b> It is divided into parts.', ar: 'البيضاوي اللي متفرع منه بيضاويات يعني <b>composite attribute</b>: متقسم لأجزاء.', d: { e: { A: ['EMPLOYEE', 56, 50] }, a: [['A', 'Name', '', 152, 50], ['A.Name', 'Fname', '', 246, 18], ['A.Name', 'Minit', '', 254, 50], ['A.Name', 'Lname', '', 246, 82]] } },
    { n: 'Derived attribute', ic: 'dash', en: '<b>Dashed oval: derived attribute.</b> It is calculated, not stored.', ar: 'البيضاوي المتقطع يعني <b>derived attribute</b>: بيتحسب ومش بيتخزن.', d: { e: { A: ['DEPARTMENT', 150, 22] }, a: [['A', 'Number_of_employees', 'd', 150, 76]] } },
    { n: 'Total participation', ic: 'ln2', en: '<b>Double line: total participation.</b> Every employee must work for a department.', ar: 'الخط المزدوج يعني <b>total participation</b>: كل موظف لازم يبقى في قسم.', d: { e: { A: ['EMPLOYEE', 55, 50] }, r: { R: ['WORKS_FOR', 222, 50] }, l: [['R', 'A', '', 1]], a: [] } },
    { n: 'Partial participation', ic: 'ln1', en: '<b>Single line: partial participation.</b> Only some employees manage a department.', ar: 'الخط المفرد يعني <b>partial participation</b>: بعض الموظفين بس هم اللي بيديروا.', d: { e: { A: ['EMPLOYEE', 55, 50] }, r: { R: ['MANAGES', 222, 50] }, l: [['R', 'A', '', 0]], a: [] } },
    { n: 'Cardinality ratio', ic: 'num', en: '<b>1 and N on the two lines: cardinality ratio.</b> One customer places many orders.', ar: 'الأرقام على الخطين يعني <b>cardinality ratio</b>: العميل الواحد بيطلب أوردرات كتير.', d: { e: { A: ['CUSTOMER', 48, 50], B: ['ORDER', 266, 50] }, r: { R: ['PLACES', 164, 50] }, l: [['R', 'A', '1', 0], ['R', 'B', 'N', 1, { side: -1 }]], a: [] } },
    { n: '(min, max)', ic: 'mm', en: '<b>(min, max) on a line: how many times each entity of this type takes part.</b> Here each account takes part exactly once.', ar: 'الرقمين <bdi dir="ltr">(min, max)</bdi> على الخط بيقولوا <b>كل واحد من النوع ده بيشترك كام مرة</b>. هنا كل حساب مرة واحدة بالظبط.', d: { e: { A: ['ACCOUNT', 52, 50] }, r: { R: ['HAS', 236, 50] }, l: [['R', 'A', '(1,1)', 1, { side: -1 }]], a: [] } }
  ];
  function Icon({ k }) {
    const s = { fill: 'var(--paper)', stroke: 'var(--ink)', strokeWidth: 2 }, two = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.4 };
    return html`<svg viewBox="0 0 48 30" aria-hidden="true">${k === 'rect' || k === 'rect2' ? html`<g><rect x="5" y="5" width="38" height="20" ...${s} />${k === 'rect2' && html`<rect x="9" y="9" width="30" height="12" ...${two} />`}</g>`
      : k === 'dia' || k === 'dia2' ? html`<g><path d="M4 15L24 3L44 15L24 27Z" ...${s} />${k === 'dia2' && html`<path d="M12 15L24 8L36 15L24 22Z" ...${two} />`}</g>`
      : k === 'ln1' ? html`<path d="M4 15H44" ...${s} />` : k === 'ln2' ? html`<path d="M4 11H44M4 19H44" ...${s} />`
      : k === 'num' ? html`<g><path d="M4 21H44" ...${s} /><text x="11" y="15" fontSize="19.5" fontWeight="800" textAnchor="middle">1</text><text x="37" y="15" fontSize="19.5" fontWeight="800" textAnchor="middle">N</text></g>` : k === 'mm' ? html`<g><path d="M4 24H44" ...${s} /><text x="24" y="17" fontSize="19.5" fontWeight="800" textAnchor="middle">(1,1)</text></g>`
      : k === 'comp' ? html`<g><path d="M14 15L36 7M14 15L36 23" ...${s} /><ellipse cx="14" cy="15" rx="11" ry="8" ...${s} /><ellipse cx="37" cy="7" rx="8" ry="5" ...${s} /><ellipse cx="37" cy="23" rx="8" ry="5" ...${s} /></g>`
      : html`<g><ellipse cx="24" cy="15" rx="20" ry="11" ...${s} strokeDasharray=${k === 'dash' ? '4 3' : null} />${k === 'ell2' && html`<ellipse cx="24" cy="15" rx="16" ry="7.5" ...${two} />`}${(k === 'key' || k === 'part') && html`<path d="M13 18H35" ...${s} strokeDasharray=${k === 'part' ? '4 3' : null} />`}</g>`}</svg>`;
  }
  function Symbols({ ar }) {
    const [i, setI] = useState(0), s = SYM[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr">
      <div className="dbv4-ic" role="group" aria-label="Symbols">${SYM.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} aria-label=${x.n} title=${x.n} onClick=${() => setI(j)}><${Icon} k=${x.ic} /></button>`)}</div>
      <p className="dbv4-t">${s.n}</p><${ERD} spec=${Object.assign({ w: 300, h: 100, fs: F0 }, s.d)} label=${s.n} /></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} />
      <div className="fig-bar"><span className="muted small">${i + 1} / ${SYM.length}</span><span className="grow"></span><button className="fig-btn" onClick=${() => setI((i + SYM.length - 1) % SYM.length)} aria-label="Symbol before">‹ Back</button><button className="fig-btn" onClick=${() => setI((i + 1) % SYM.length)} aria-label="Symbol after">Next ›</button></div></figure>`;
  }

  /* ── sections 5 and 6: real pairs of rows, and the rule they must follow (the rows are ours) ── */
  const RULES = [
    { n: 'WORKS_FOR', A: 'EMPLOYEE', B: 'DEPARTMENT', a: 'e', b: 'd', na: 'N', nb: '1', ta: 1, tb: 1, st: ['1-1', '2-1', '3-2', '4-2', '5-3'], en: 'An employee works for <b>one</b> department; a department has many employees.', ar: 'الموظف في قسم <b>واحد</b>، والقسم فيه موظفين كتير.' },
    { n: 'MANAGES', A: 'EMPLOYEE', B: 'DEPARTMENT', a: 'e', b: 'd', na: '1', nb: '1', ta: 0, tb: 1, st: ['1-1', '3-2', '4-3'], en: 'An employee manages one department <b>at most</b>; every department has <b>exactly one</b> manager.', ar: 'الموظف بيدير قسم واحد <b>بالكتير</b>، وكل قسم له مدير <b>واحد بالظبط</b>.' },
    { n: 'WORKS_ON', A: 'EMPLOYEE', B: 'PROJECT', a: 'e', b: 'p', na: 'M', nb: 'N', ta: 1, tb: 1, st: ['1-1', '1-2', '2-1', '3-2', '4-3', '5-3', '5-1'], en: 'An employee works on <b>several</b> projects, and a project has <b>several</b> employees.', ar: 'الموظف في <b>كذا</b> مشروع، والمشروع فيه <b>كذا</b> موظف.' }
  ];
  function Pairs({ ar }) {
    const [k, setK] = useState(0), [prs, setPrs] = useState(RULES[0].st), [sel, setSel] = useState(null), R = RULES[k], NA = 5, NB = 3;
    const load = j => { setK(j); setPrs(RULES[j].st); setSel(null); };
    const cnt = (s, i) => prs.filter(p => p.split('-')[s] === String(i)).length;
    const tap = (s, i) => { if (!sel || sel[0] === s) { setSel(sel && sel[1] === i ? null : [s, i]); return; } const id = s === 1 ? sel[1] + '-' + i : i + '-' + sel[1]; setPrs(prs.includes(id) ? prs.filter(p => p !== id) : prs.concat(id)); setSel(null); };
    // the number beside the other side limits this one; a double line on this side asks for at least one
    const errs = []; for (let s = 0; s < 2; s++) for (let i = 1; i <= (s ? NB : NA); i++) { const c = cnt(s, i), max1 = (s ? R.na : R.nb) === '1', tot = s ? R.tb : R.ta; if (max1 && c > 1) errs.push([s, i, 'many', c]); else if (tot && !c) errs.push([s, i, 'none', 0]); }
    const nm = (s, i) => (s ? R.b : R.a) + i, ent = s => (s ? R.B : R.A), oth = s => (s ? R.A : R.B), e0 = errs[0];
    const say = !e0 ? 'Every rule of the diagram holds.' : e0[2] === 'many' ? `${nm(e0[0], e0[1])} has ${e0[3]} pairs: the 1 beside ${oth(e0[0])} allows only one.` : `${nm(e0[0], e0[1])} has no pair: the double line beside ${ent(e0[0])} forbids that.`;
    const Y = (s, i) => s ? 32 + (i - 1) * 50 : 22 + (i - 1) * 30, isE = (s, i) => errs.some(x => x[0] === s && x[1] === i);
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr">
      <div className="dbv4-tabs" role="group" aria-label="Relationship">${RULES.map((x, j) => html`<button key=${x.n} aria-pressed=${String(j === k)} onClick=${() => load(j)}>${x.n}</button>`)}</div>
      <svg className="dbv4-svg" viewBox="0 0 300 160" role="group" aria-label="Pairs of the relationship set">
        ${prs.map(p => { const [a, b] = p.split('-').map(Number); return html`<path key=${p} d=${`M78 ${Y(0, a)}L222 ${Y(1, b)}`} stroke="var(--fig-k)" strokeWidth="2" fill="none" />`; })}
        ${[1, 2, 3, 4, 5].map(i => html`<g key=${'a' + i} className=${'dbv4-pt' + (sel && sel[0] === 0 && sel[1] === i ? ' dbv4-sel' : '') + (isE(0, i) ? ' dbv4-err' : '')} role="button" tabIndex="0" aria-label=${'Employee e' + i} onClick=${() => tap(0, i)}><rect x="14" y=${Y(0, i) - 13} width="64" height="26" rx="13" /><text x="46" y=${Y(0, i) + 5} textAnchor="middle" fontSize="14" className="dbv4-b">e${i}</text></g>`)}
        ${[1, 2, 3].map(i => html`<g key=${'b' + i} className=${'dbv4-pt' + (sel && sel[0] === 1 && sel[1] === i ? ' dbv4-sel' : '') + (isE(1, i) ? ' dbv4-err' : '')} role="button" tabIndex="0" aria-label=${R.B + ' ' + R.b + i} onClick=${() => tap(1, i)}><rect x="222" y=${Y(1, i) - 15} width="64" height="30" rx="6" /><text x="254" y=${Y(1, i) + 5} textAnchor="middle" fontSize="14" className="dbv4-b">${R.b + i}</text></g>`)}
      </svg>
      <${ERD} spec=${{ w: 300, h: 86, fs: F0, e: { A: [R.A, 48, 18], B: [R.B, R.B.length > 8 ? 240 : 256, 18] }, r: { R: [R.n, 148, 62] }, l: [['R', 'A', R.na, R.ta, { at: .38 }], ['R', 'B', R.nb, R.tb, { side: -1, at: .38 }]], a: [] }} />
      <p className=${'dbv4-say ' + (e0 ? 'dbv4-bad' : 'dbv4-good')}>${say}</p></div></div>
      <${Cap} en=${R.en + ' <b>Tap one on each side</b> to add or remove a pair.'} ar=${R.ar + ' <b>دوس على واحد من كل ناحية</b> عشان تضيف أو تشيل ارتباط، وشوف القاعدة لسه ماشية ولا لأ.'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => load(k)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 6: the sentence draws the line ── */
  const WD = [['exactly one', '1', 1, '(1,1)'], ['at most one', '1', 0, '(0,1)'], ['at least one', 'N', 1, '(1,N)'], ['zero or more', 'N', 0, '(0,N)']];
  function Sentence({ ar }) {
    const [a, setA] = useState(0), [b, setB] = useState(3), [mm, setMm] = useState(false), p = WD[a], q = WD[b], many = p[1] === 'N' && q[1] === 'N';
    const row = (me, other, v, set) => html`<div className="dbv4-sen"><span>Each <b>${me}</b> is related to <b style=${{ color: 'var(--fig-k)' }}>${WD[v][0]}</b> ${other}</span><div className="dbv4-o" role="group" aria-label=${'Each ' + me}>${WD.map((w, j) => html`<button key=${j} aria-pressed=${String(j === v)} onClick=${() => set(j)}>${w[0]}</button>`)}</div></div>`;
    const res = many ? 'M:N' : p[1] === '1' && q[1] === '1' ? '1:1' : p[1] === '1' ? 'BRANCH 1 : N ACCOUNT' : 'BRANCH N : 1 ACCOUNT';
    const fk = many ? 'a new table with both keys' : p[1] === '1' && q[1] === '1' ? (p[2] ? 'a foreign key in ACCOUNT' : q[2] ? 'a foreign key in BRANCH' : 'a foreign key in either table') : p[1] === '1' ? 'a foreign key in ACCOUNT' : 'a foreign key in BRANCH';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr">${row('ACCOUNT', 'BRANCH', a, setA)}${row('BRANCH', 'ACCOUNT', b, setB)}
      <${ERD} spec=${{ w: 300, h: 56, fs: F0, e: { A: ['ACCOUNT', 46, 30], B: ['BRANCH', 260, 30] }, r: { R: ['HAS', 155, 30] }, l: [['R', 'A', mm ? p[3] : many ? 'M' : q[1], p[2], { side: -1 }], ['R', 'B', mm ? q[3] : p[1], q[2], {}]], a: [] }} />
      <p className="dbv4-say">${res}<br/>In the schema: ${fk}</p></div></div>
      <${Cap} en=${mm ? 'In <b>(min, max)</b> each pair describes <b>its own</b> entity: read the ACCOUNT pair as "each ACCOUNT takes part from min to max times".' : 'The sentence about ACCOUNT writes the number beside <b>BRANCH</b>, and the kind of line beside <b>ACCOUNT</b>.'} ar=${mm ? 'في طريقة <bdi dir="ltr">(min, max)</bdi> كل زوج بيوصف الـ entity <b>اللي جنبه</b>: أقل وأقصى عدد مرات بيشترك فيها.' : 'الجملة اللي بتبدأ بالحساب بتكتب الرقم جنب <b>الفرع</b>، وبتحدد شكل الخط جنب <b>الحساب</b>. غيّر الكلمات وشوف.'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" aria-pressed=${String(mm)} onClick=${() => setMm(!mm)}>${mm ? 'Show 1 and N' : 'Show (min, max)'}</button><span className="grow"></span><button className="fig-btn" onClick=${() => { setA(0); setB(3); setMm(false); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 7: why a payment needs its loan (rows are ours, the example is Lab 1) ── */
  const LOANS = ['L-10', 'L-20'], PAYS = [['L-10', 1, 500], ['L-10', 2, 500], ['L-20', 1, 900]];
  function Weak({ ar }) {
    const steps = [
      { en: 'PAYMENT 1: which one? <b>Two rows</b> have Payment_number 1. The number alone is not a key.', ar: 'الدفعة رقم <bdi dir="ltr">1</bdi>، أنهي واحدة؟ فيه <b>سطرين</b> بنفس الرقم. يبقى الرقم لوحده مش key.' },
      { en: 'Add the owner: payment 1 <b>of loan L-20</b>. Now there is exactly one row. Full key = Loan_number + Payment_number.', ar: 'ضيف الـ owner: الدفعة الأولى <b>بتاعة القرض <bdi dir="ltr">L-20</bdi></b>. دلوقتي سطر واحد بس. الـ key الكامل هو الاتنين مع بعض.' },
      { en: 'Remove loan L-20: its payments cannot stay. That is why a weak entity is always <b>total</b>.', ar: 'شيل القرض <bdi dir="ltr">L-20</bdi>: دفعاته متنفعش تفضل لوحدها. عشان كده الـ weak entity دايمًا <b>total</b>.' },
      { en: 'In the ERD: double rectangle, double diamond, double line, and a <b>dashed underline</b> under the partial key.', ar: 'في الـ ERD: مستطيل مزدوج، ومعين مزدوج، وخط مزدوج، و <b>خط متقطع</b> تحت الـ partial key.' }];
    const [i, ctl] = useSteps(steps.length, 4200), g2 = { gridTemplateColumns: '1.1fr 1.38fr .82fr', fontSize: '.76rem' };
    const hit = p => i === 0 ? p[1] === 1 : i === 1 && p[1] === 1 && p[0] === 'L-20';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr">
      ${i < 3 ? html`<div><p className="dbv4-t">LOAN</p><div className="dbv4-rows"><div style=${{ gridTemplateColumns: '1fr 1fr' }}><span><u>Loan_number</u></span><span>Total</span></div>${LOANS.map((l, j) => html`<div key=${l} style=${{ gridTemplateColumns: '1fr 1fr' }} className=${i === 1 && j === 1 ? 'dbv4-y' : i === 2 && j === 1 ? 'dbv4-gone' : ''}><span>${l}</span><span>${PAYS.filter(p => p[0] === l).reduce((a, p) => a + p[2], 0)}</span></div>`)}</div>
        <p className="dbv4-t" style=${{ marginTop: '9px' }}>PAYMENT</p><div className="dbv4-rows"><div style=${g2}><span><u>Loan_number</u></span><span><u>Payment_number</u></span><span>Amount</span></div>${PAYS.map((p, j) => html`<div key=${j} style=${g2} className=${hit(p) ? (i === 0 ? 'dbv4-q' : 'dbv4-y') : i === 2 && p[0] === 'L-20' ? 'dbv4-gone' : ''}><span>${p[0]}</span><span>${p[1]}</span><span>${p[2]}</span></div>`)}</div></div>`
      : html`<${ERD} spec=${{ w: 300, h: 238, fs: F0, e: { L: ['LOAN', 150, 58], P: ['PAYMENT', 150, 184, 'w'] }, r: { R: ['LOAN_PAYMENT', 150, 121, 'i'] }, l: [['R', 'L', '1', 0], ['R', 'P', 'N', 1]], a: [['L', 'Loan_number', 'k', 150, 18], ['P', 'Payment_number', 'p', 72, 222], ['P', 'Amount', '', 232, 222]] }} />`}</div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  // a tall diagram seen through a window that slides to the part being drawn; the last step shows all of it
  function Grow({ ar, spec, steps, win = 268, ms = 4600, always = [], label }) {
    const [i, ctl] = useSteps(steps.length, ms), g = erdLayout(spec), on = new Set(always), last = !steps[i].s;
    steps.slice(0, i + 1).forEach(s => (s.add || []).forEach(x => on.add(x))); const cur = new Set(steps[i].add || []);
    const ys = [...cur].map(id => g.S[id]).filter(Boolean).flatMap(s => [s.y - s.b, s.y + s.b]), mid = ys.length ? (Math.min(...ys) + Math.max(...ys)) / 2 : 0, H = last ? g.h : win, y = last ? 0 : Math.max(0, Math.min(g.h - H, mid - H / 2));
    // a new line needs its number, and the parts already drawn stay
    const okId = id => on.has(id) || (id.includes('~') && on.has(id.split('~')[0]));
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr">${steps[i].s && html`<p className="dbv4-t" style=${{ fontWeight: 600, minHeight: '3.9em' }}>${TX('"' + steps[i].s + '"')}</p>`}
      <div className="dbv4-win" style=${{ aspectRatio: spec.w + ' / ' + H }}><div className="dbv4-pan" style=${{ transform: `translateY(${-(y / g.h * 100).toFixed(2)}%)` }}><${ERD} spec=${spec} on=${okId} hot=${last ? null : id => cur.has(id) || cur.has(id.split('~')[0])} label=${label} /></div></div></div></div>
      <${Cap} en=${steps[i].en} ar=${steps[i].ar} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 9: the training centre, one sentence at a time ── */
  const STORY = [
    { s: 'A training centre has trainers (unique ID, first and last name, several phones).', add: ['TR', 'TR.Trainer_ID', 'TR.Name', 'TR.Name.Fname', 'TR.Name.Lname', 'TR.Phone'], en: 'A noun with properties: <b>entity</b>. "Unique" = underline. First and last = <b>composite</b>. "Several" = <b>double oval</b>.', ar: 'اسم له صفات يبقى <b>entity</b>. كلمة unique يعني خط تحته، والأول والأخير <b>composite</b>، وكلمة several يعني <b>بيضاوي مزدوج</b>.' },
    { s: 'Each course has a unique code and a title...', add: ['CO', 'CO.Code', 'CO.Title'], en: 'Second entity, with its key <b>Code</b>.', ar: 'تاني entity، والـ key بتاعه <b>Code</b>.' },
    { s: '...and is given by exactly one trainer; a trainer gives zero or more courses.', add: ['GI'], en: 'The verb is the diamond. "Exactly one": <b>1</b> beside TRAINER, <b>double line</b> beside COURSE. "Zero or more": N beside COURSE, single line beside TRAINER.', ar: 'الفعل هو المعين. كلمة exactly one يعني <bdi dir="ltr">1</bdi> جنب المدرب و <b>خط مزدوج</b> جنب الكورس. وكلمة zero or more يعني N جنب الكورس وخط مفرد جنب المدرب.' },
    { s: 'Each course has one or more sessions; the session number is unique only inside its course; each session has a date and a room.', add: ['SE', 'HA', 'SE.Session_No', 'SE.Date', 'SE.Room'], en: '"Unique only inside": <b>weak entity</b>. Double rectangle, double diamond, dashed underline.', ar: 'كلمة unique only inside يعني <b>weak entity</b>: مستطيل مزدوج، ومعين مزدوج، وخط متقطع تحت الاسم.' },
    { s: 'Each trainee has a unique ID, a name, and a birth date; the age is calculated.', add: ['TE', 'TE.Trainee_ID', 'TE.Name', 'TE.Birth_date', 'TE.Age'], en: '"Calculated": <b>dashed oval</b> for Age.', ar: 'كلمة calculated يعني <b>بيضاوي متقطع</b> للسن.' },
    { s: 'A trainee registers in at least one course, a course has any number of trainees, and the grade is kept.', add: ['RE', 'RE.Grade'], en: 'Many on both sides: <b>M:N</b>. The grade needs both of them, so it hangs on the <b>diamond</b>.', ar: 'كتير من الناحيتين يبقى <b><bdi dir="ltr">M:N</bdi></b>. والدرجة محتاجة الاتنين، فمكانها على <b>المعين</b>.' },
    { s: 'A trainee may be recommended by one other trainee.', add: ['RC'], en: 'The same entity twice: <b>recursive</b>. Write the two roles.', ar: 'نفس الـ entity مرتين: <b>recursive</b>. اكتب الدورين.' },
    { add: [], en: 'The whole diagram. Read the story again: every sentence must be visible in it.', ar: 'الرسمة كاملة. اقرا القصة تاني: كل جملة لازم تبقى مرسومة.' }];
  const Story = ({ ar }) => html`<${Grow} ar=${ar} spec=${XY.trainN} steps=${STORY} label="ER diagram of the training centre" />`;

  /* ── section 12: the six relationships of COMPANY ── */
  const COMP = [
    { s: 'The company is organized into employees, departments, and projects. Keep the dependents of each employee.', add: ['EM', 'DE', 'PR', 'DP'], en: 'Four entity types. DEPENDENT is <b>weak</b>. (Only the ovals of the relationships are drawn here.)', ar: 'أربع entity types، والـ DEPENDENT منهم <b>weak</b>. (راسمين هنا بيضاويات العلاقات بس.)' },
    { s: 'An employee is assigned to one department.', add: ['WF'], en: '<b>WORKS_FOR</b>, DEPARTMENT 1 : N EMPLOYEE, both sides total.', ar: 'علاقة <b>WORKS_FOR</b>: القسم واحد والموظفين كتير، والناحيتين total.' },
    { s: 'A particular employee manages the department. Keep the start date.', add: ['MA', 'MA.Start_date'], en: '<b>MANAGES</b>, 1:1. Every department has a manager (double line), not every employee manages (single).', ar: 'علاقة <b>MANAGES</b> نوعها <bdi dir="ltr">1:1</bdi>: كل قسم له مدير (خط مزدوج)، ومش كل موظف مدير (خط مفرد).' },
    { s: 'A department controls a number of projects.', add: ['CT'], en: '<b>CONTROLS</b>, 1:N. Some departments control no projects, so that side is single.', ar: 'علاقة <b>CONTROLS</b> نوعها <bdi dir="ltr">1:N</bdi>. فيه أقسام مالهاش مشاريع، فالناحية دي خط مفرد.' },
    { s: 'An employee may work on several projects; keep the hours per week on each project.', add: ['WO', 'WO.Hours'], en: '<b>WORKS_ON</b>, M:N, both total, with the attribute Hours.', ar: 'علاقة <b>WORKS_ON</b> نوعها <bdi dir="ltr">M:N</bdi> والناحيتين total، وعليها الساعات.' },
    { s: 'Keep the direct supervisor of each employee.', add: ['SU'], en: '<b>SUPERVISION</b>, recursive 1:N, both sides partial, with two role names.', ar: 'علاقة <b>SUPERVISION</b> نوعها recursive <bdi dir="ltr">1:N</bdi>، والناحيتين partial، ومعاها اسم الدورين.' },
    { s: 'Keep the dependents of each employee for insurance.', add: ['DO'], en: '<b>DEPENDENTS_OF</b>, the identifying relationship. DEPENDENT is always total.', ar: 'علاقة <b>DEPENDENTS_OF</b> هي الـ identifying relationship، والـ DEPENDENT دايمًا total.' },
    { add: [], en: 'All six relationship types of COMPANY.', ar: 'العلاقات الستة بتاعة COMPANY كلها.' }];
  const Company = ({ ar }) => html`<${Grow} ar=${ar} spec=${XY.compN} steps=${COMP} label="ER diagram of the COMPANY database: the relationships" />`;

  /* ── section 9: find the mistake (six drawings of ours, the mistakes that cost marks) ── */
  const BUG = [
    { s: 'Each department has several locations.', w: ['D.Locations'], a: { h: 112, e: { D: ['DEPARTMENT', 92, 62] }, a: [['D', 'Name', 'k', 62, 17], ['D', 'Number', 'k', 150, 17], ['D', 'Locations', '', 236, 62]] }, b: { a: [['D', 'Name', 'k', 62, 17], ['D', 'Number', 'k', 150, 17], ['D', 'Locations', 'm', 234, 62]] }, en: '"Several" needs a <b>double oval</b>.', ar: 'كلمة several محتاجة <b>بيضاوي مزدوج</b>.' },
    { s: 'Each ACCOUNT is related to exactly one BRANCH. A BRANCH has zero or more ACCOUNTs.', w: ['H~A', 'H~B'], a: { h: 72, e: { A: ['ACCOUNT', 46, 36], B: ['BRANCH', 260, 36] }, r: { H: ['HAS', 154, 36] }, l: [['H', 'A', 'N', 0, { side: -1 }], ['H', 'B', '1', 1]], a: [] }, b: { l: [['H', 'A', 'N', 1, { side: -1 }], ['H', 'B', '1', 0]] }, en: 'The numbers are right, the <b>double line</b> is on the wrong side. The account must take part, so it stands beside ACCOUNT.', ar: 'الأرقام صح، بس <b>الخط المزدوج</b> في الناحية الغلط. الحساب هو اللي لازم يشترك، فالخط جنبه.' },
    { s: 'A department employs many employees. An employee works for one department.', w: ['W~A', 'W~B'], a: { h: 100, e: { A: ['EMPLOYEE', 50, 24], B: ['DEPARTMENT', 240, 24] }, r: { W: ['WORKS_FOR', 148, 74] }, l: [['W', 'A', '1', 1, {}], ['W', 'B', 'N', 1, { side: -1 }]], a: [] }, b: { l: [['W', 'A', 'N', 1, {}], ['W', 'B', '1', 1, { side: -1 }]] }, en: 'The numbers are <b>swapped</b>. One employee has one department: write 1 beside DEPARTMENT.', ar: 'الأرقام <b>معكوسة</b>. الموظف له قسم واحد، فالـ <bdi dir="ltr">1</bdi> يتكتب جنب القسم.' },
    { s: 'Each employee has an SSN and a name, and works for one department.', w: ['A.Dno'], a: { h: 150, e: { A: ['EMPLOYEE', 50, 74], B: ['DEPARTMENT', 240, 74] }, r: { W: ['WORKS_FOR', 148, 124] }, l: [['W', 'A', 'N', 1, {}], ['W', 'B', '1', 1, { side: -1 }]], a: [['A', 'Ssn', 'k', 30, 22], ['A', 'Name', '', 88, 18], ['A', 'Dno', '', 145, 50]] }, b: { a: [['A', 'Ssn', 'k', 30, 22], ['A', 'Name', '', 88, 18]] }, en: 'Never draw a <b>foreign key</b> as an oval. The line to DEPARTMENT already says it.', ar: 'أوعى ترسم الـ <b>foreign key</b> كبيضاوي. الخط اللي رايح للقسم قايلها خلاص.' },
    { s: 'Keep the number of hours per week that an employee works on each project.', w: ['A.Hours'], a: { h: 142, e: { A: ['EMPLOYEE', 50, 66], B: ['PROJECT', 250, 66] }, r: { W: ['WORKS_ON', 150, 116] }, l: [['W', 'A', 'M', 1, {}], ['W', 'B', 'N', 1, { side: -1 }]], a: [['A', 'Hours', '', 50, 20]] }, b: { a: [['W', 'Hours', '', 150, 66]] }, en: 'Hours depends on the employee <b>and</b> the project, so it hangs on the diamond.', ar: 'الساعات بتعتمد على الموظف <b>والمشروع مع بعض</b>، فمكانها على المعين.' },
    { s: 'The Branch_No is unique among the branches of the same BANK.', w: ['B', 'H', 'B.Branch_No'], a: { h: 156, e: { A: ['BANK', 34, 70], B: ['BANK_BRANCH', 234, 70] }, r: { H: ['HAS', 126, 126] }, l: [['H', 'A', '1', 1, {}], ['H', 'B', 'N', 1, { side: -1 }]], a: [['A', 'Code', 'k', 34, 20], ['B', 'Branch_No', 'k', 234, 20]] }, b: { e: { A: ['BANK', 34, 70], B: ['BANK_BRANCH', 234, 70, 'w'] }, r: { H: ['HAS', 126, 126, 'i'] }, a: [['A', 'Code', 'k', 34, 20], ['B', 'Branch_No', 'p', 234, 20]] }, en: 'Unique only inside its bank: BANK_BRANCH is <b>weak</b>. Double rectangle, double diamond, dashed underline.', ar: 'مميز جوه البنك بتاعه بس: الـ BANK_BRANCH يبقى <b>weak</b>، يعني مستطيل ومعين مزدوجين وخط متقطع.' }];
  const base = d => Object.assign({ w: 300, fs: F0 }, d);
  function Mistake({ ar }) {
    const [k, setK] = useState(0), [st, setSt] = useState(0), [tries, setT] = useState(0), B = BUG[k], done = st === 1, go = j => { setK(j); setSt(0); setT(0); };
    const tap = id => { if (done) return; if (B.w.includes(id) || B.w.includes(id.replace(/2$/, ''))) setSt(1); else setT(tries + 1); };
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr"><p className="dbv4-t" style=${{ fontWeight: 600, minHeight: '2.6em' }}>"${B.s}"</p>
      <${ERD} spec=${base(done ? Object.assign({}, B.a, B.b) : B.a)} hot=${done ? new Set(B.w.concat(k === 4 ? ['W.Hours'] : [])) : null} onTap=${done ? null : tap} label="A diagram with one mistake" />
      <p className=${'dbv4-say ' + (done ? 'dbv4-good' : tries ? 'dbv4-bad' : '')}>${done ? 'Found and corrected.' : tries ? 'That part is right. Look again.' : 'One thing is wrong. Tap it.'}</p></div></div>
      <${Cap} en=${done ? B.en : 'Drawing ' + (k + 1) + ' of ' + BUG.length + '. Compare the sentence with the drawing, then tap the part that is wrong.'} ar=${done ? B.ar : 'الرسمة رقم <bdi dir="ltr">' + (k + 1) + '</bdi> من <bdi dir="ltr">' + BUG.length + '</bdi>. قارن الجملة بالرسمة، ودوس على الجزء الغلط.'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setSt(1)} disabled=${done}>Show me</button><span className="grow"></span><button className="fig-btn solid" onClick=${() => go((k + 1) % BUG.length)}>Next drawing ›</button></div></figure>`;
  }

  /* ── section 10: the ten rules, one small diagram and its tables at a time ── */
  const WF = { e: { A: ['EMPLOYEE', 50, 20], B: ['DEPARTMENT', 240, 20] }, r: { W: ['WORKS_FOR', 146, 70] }, l: [['W', 'A', 'N', 1, {}], ['W', 'B', '1', 1, { side: -1 }]], a: [], h: 96 };
  const MAP = [
    { t: 'Strong entity', d: { h: 82, e: { A: ['PROJECT', 150, 58] }, a: [['A', 'Name', 'k', 62, 20], ['A', 'Number', 'k', 150, 20], ['A', 'Location', '', 240, 20]] }, s: { t: [['PROJECT', 'Pname,Pnumber*,Plocation']], fk: [] }, en: 'A <b>table</b>. One of its keys becomes the primary key.', ar: 'الـ <b>strong entity</b> يبقى جدول، وواحد من الـ keys يبقى primary key.' },
    { t: 'Composite attribute', d: { h: 108, e: { A: ['EMPLOYEE', 54, 54] }, a: [['A', 'Name', '', 152, 54], ['A.Name', 'Fname', '', 252, 17], ['A.Name', 'Minit', '', 256, 54], ['A.Name', 'Lname', '', 252, 91], ['A', 'Ssn', 'k', 54, 17]] }, s: { t: [['EMPLOYEE', 'Fname,Minit,Lname,Ssn*']], fk: [] }, en: 'Only the <b>simple parts</b> become columns. There is no column Name.', ar: 'الـ <b>أجزاء البسيطة</b> بس هي اللي بتبقى أعمدة. مفيش عمود اسمه Name.' },
    { t: 'Derived attribute', d: { h: 94, e: { A: ['DEPARTMENT', 86, 64] }, a: [['A', 'Name', 'k', 44, 20], ['A', 'Number', 'k', 120, 20], ['A', 'Number_of_emp.', 'd', 230, 36]] }, s: { t: [['DEPARTMENT', 'Dname,Dnumber*']], fk: [] }, en: '<b>No column.</b> It is calculated when somebody asks for it.', ar: 'الـ derived <b>ملوش عمود</b>. بيتحسب وقت ما حد يطلبه.' },
    { t: 'Multivalued attribute', d: { h: 60, e: { A: ['DEPARTMENT', 80, 30] }, a: [['A', 'Locations', 'm', 226, 30]] }, s: { t: [['DEPARTMENT', 'Dname,Dnumber*'], ['DEPT_LOCATIONS', 'Dnumber*,Dlocation*']], fk: [['DEPT_LOCATIONS', 'Dnumber', 'DEPARTMENT']] }, en: 'A <b>new table</b>: owner key + the value. <b>Both</b> columns are the primary key.', ar: 'الـ multivalued يبقى <b>جدول جديد</b>: مفتاح صاحبه مع القيمة، و <b>الاتنين مع بعض</b> primary key.' },
    { t: 'Weak entity', d: { h: 158, e: { A: ['EMPLOYEE', 48, 18], B: ['DEPENDENT', 190, 140, 'w'] }, r: { W: ['DEPENDENTS|_OF', 190, 62, 'i'] }, l: [['W', 'A', '1', 0, { at: .35 }], ['W', 'B', 'N', 1, {}]], a: [['B', 'Name', 'p', 72, 128]] }, s: { t: [['EMPLOYEE', 'Ssn*,Fname,Lname'], ['DEPENDENT', 'Essn*,Dependent_name*,Sex']], fk: [['DEPENDENT', 'Essn', 'EMPLOYEE']] }, en: 'A table whose key = <b>owner key + partial key</b>.', ar: 'الـ weak entity يبقى جدول، والـ key بتاعه <b>مفتاح الـ owner مع الـ partial key</b>.' },
    { t: '1:N relationship', d: WF, s: { t: [['EMPLOYEE', 'Ssn*,Fname,Lname,Dno'], ['DEPARTMENT', 'Dname,Dnumber*']], fk: [['EMPLOYEE', 'Dno', 'DEPARTMENT']] }, en: 'The key of the 1 side becomes a <b>foreign key on the N side</b>. No new table.', ar: 'علاقة <bdi dir="ltr">1:N</bdi>: مفتاح ناحية الواحد يبقى <b>foreign key عند ناحية الـ N</b>. مفيش جدول جديد.' },
    { t: '1:1 relationship', d: { h: 124, e: { A: ['EMPLOYEE', 50, 20], B: ['DEPARTMENT', 240, 20] }, r: { W: ['MANAGES', 146, 64] }, l: [['W', 'A', '1', 0, {}], ['W', 'B', '1', 1, { side: -1 }]], a: [['W', 'Start_date', '', 146, 108]] }, s: { t: [['EMPLOYEE', 'Ssn*,Fname,Lname'], ['DEPARTMENT', 'Dname,Dnumber*,Mgr_ssn,Mgr_start_date']], fk: [['DEPARTMENT', 'Mgr_ssn', 'EMPLOYEE']] }, en: 'Foreign key on the <b>total</b> side, and the attribute goes with it.', ar: 'علاقة <bdi dir="ltr">1:1</bdi>: الـ foreign key عند الناحية الـ <b>total</b>، والـ attribute بيروح معاه.' },
    { t: 'M:N relationship', d: { h: 92, e: { A: ['EMPLOYEE', 50, 18], B: ['PROJECT', 250, 18] }, r: { W: ['WORKS_ON', 150, 68] }, l: [['W', 'A', 'M', 1, {}], ['W', 'B', 'N', 1, { side: -1 }]], a: [['W', 'Hours', '', 150, 18]] }, s: { t: [['EMPLOYEE', 'Ssn*,Fname,Lname'], ['PROJECT', 'Pname,Pnumber*'], ['WORKS_ON', 'Essn*,Pno*,Hours']], fk: [['WORKS_ON', 'Essn', 'EMPLOYEE'], ['WORKS_ON', 'Pno', 'PROJECT']] }, en: 'A <b>new table</b>: both keys together are the primary key, plus the attributes.', ar: 'علاقة <bdi dir="ltr">M:N</bdi> تبقى <b>جدول جديد</b>: المفتاحين مع بعض primary key، ومعاهم الـ attributes.' },
    { t: 'Recursive 1:N', d: { h: 124, e: { A: ['EMPLOYEE', 150, 20] }, r: { W: ['SUPERVISION', 150, 98] }, l: [['W', 'A', '1', 0, { ex: [-26, 0], rx: [-34, 0], role: 'supervisor', rp: [66, 60], side: -1 }], ['W', 'A', 'N', 0, { ex: [26, 0], rx: [34, 0], role: 'supervisee', rp: [234, 60] }]], a: [] }, s: { t: [['EMPLOYEE', 'Ssn*,Fname,Lname,Super_ssn']], fk: [['EMPLOYEE', 'Super_ssn', 'EMPLOYEE']] }, en: 'A foreign key that points back to the <b>same table</b>.', ar: 'علاقة recursive: الـ foreign key بيشاور على <b>نفس الجدول</b>.' },
    { t: 'Ternary relationship', d: { h: 124, e: { A: ['SUPPLIER', 48, 18], B: ['PROJECT', 256, 18], C: ['PART', 150, 108] }, r: { W: ['SUPPLY', 150, 48] }, l: [['W', 'A', '', 0], ['W', 'B', '', 0], ['W', 'C', '', 0]], a: [] }, s: { t: [['SUPPLIER', 'Sname*'], ['PART', 'Part_no*', 'r'], ['PROJECT', 'Proj_name*', 'r'], ['SUPPLY', 'Sname*,Part_no*,Proj_name*']], fk: [['SUPPLY', 'Sname', 'SUPPLIER'], ['SUPPLY', 'Part_no', 'PART'], ['SUPPLY', 'Proj_name', 'PROJECT']] }, en: 'A table with the <b>three keys</b>, plus its attributes.', ar: 'العلاقة الـ ternary تبقى جدول فيه <b>التلات مفاتيح</b>، ومعاهم الـ attributes بتاعتها.' }];
  function MapRules({ ar }) {
    const [i, ctl] = useSteps(MAP.length, 5200), m = MAP[i];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr"><p className="dbv4-t">${i + 1}. ${m.t}</p><${ERD} spec=${base(m.d)} label=${m.t + ' in the ER diagram'} /><p className="dbv4-arr">↓</p><${Schema} spec=${Object.assign({ w: 300, fs: F0 }, m.s)} /></div></div>
      <${Cap} en=${m.en} ar=${m.ar} showAr=${ar} /><${Bar} steps=${MAP} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 13: the eight arrows of the COMPANY schema ── */
  const ARW = [
    ['SUPERVISION → <b>Super_ssn</b>. The arrow comes back to the same table, EMPLOYEE.', 'علاقة SUPERVISION بقت <b>Super_ssn</b>، والسهم راجع لنفس الجدول.'],
    ['WORKS_FOR → <b>Dno</b> in EMPLOYEE, the N side.', 'علاقة WORKS_FOR بقت <b>Dno</b> عند الموظف، ناحية الـ N.'],
    ['MANAGES → <b>Mgr_ssn</b> and Mgr_start_date in DEPARTMENT, the total side.', 'علاقة MANAGES بقت <b>Mgr_ssn</b> ومعاه تاريخ البداية في القسم، الناحية الـ total.'],
    ['Locations is multivalued → the table <b>DEPT_LOCATIONS</b>, with Dnumber pointing to its department.', 'الأماكن multivalued فبقت جدول <b>DEPT_LOCATIONS</b>، والـ Dnumber بيشاور على القسم.'],
    ['CONTROLS → <b>Dnum</b> in PROJECT, the N side.', 'علاقة CONTROLS بقت <b>Dnum</b> عند المشروع، ناحية الـ N.'],
    ['WORKS_ON is M:N → its own table. First arrow: <b>Essn</b> to EMPLOYEE.', 'علاقة WORKS_ON نوعها <bdi dir="ltr">M:N</bdi> فبقت جدول. أول سهم: <b>Essn</b> للموظف.'],
    ['Second arrow of WORKS_ON: <b>Pno</b> to PROJECT.', 'تاني سهم من WORKS_ON: <b>Pno</b> للمشروع.'],
    ['DEPENDENTS_OF → <b>Essn</b> inside DEPENDENT, part of its primary key.', 'علاقة DEPENDENTS_OF بقت <b>Essn</b> جوه DEPENDENT، وجزء من الـ primary key.'],
    ['Six tables, <b>eight arrows</b>. Learn it by heart, then change it when the story changes.', 'ست جداول و <b>تمن أسهم</b>. احفظها، وغيّر فيها لو القصة اتغيرت.']];
  function Arrows({ ar }) {
    const steps = ARW.map(([en, a]) => ({ en, ar: a })), [i, ctl] = useSteps(steps.length, 4000);
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv4-w" dir="ltr"><${Schema} spec=${Object.assign({}, SCH.company, { w: 300, fs: F0 })} onF=${j => j <= i} hotF=${i} /></div></div><${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── the solved stories for the books: story, diagram, schema, why ── */
  const CSS3 = `
.dbv4-q-tabs{ display:grid; grid-template-columns:.8fr 1.1fr 1fr .75fr; gap:4px; margin-bottom:7px; } .dbv4-q-tabs button{ font:800 13.5px/1.1 var(--body); min-height:32px; padding:3px 2px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--graphite); cursor:pointer; }
.dbv4-q-tabs button[aria-pressed="true"]{ background:var(--ink); border-color:var(--ink); color:var(--paper); }
.dbv4-q-t{ font:500 13.5px/1.36 var(--body); color:var(--ink); } .dbv4-q-t p{ margin:0 0 6px; } .dbv4-q-src{ font:700 13px/1.2 var(--body); color:var(--graphite); margin:0 0 6px !important; }
.dbv4-q-w{ display:grid; gap:7px; margin:0; padding:0; list-style:none; } .dbv4-q-w li{ font:500 14px/1.38 var(--body); color:var(--ink); padding:0 0 0 11px; border-left:3px solid var(--fig-k); } .dbv4-q-w[dir="rtl"] li{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; padding:0 11px 0 0; border-left:0; border-right:3px solid var(--fig-k); text-align:right; }
.dbv4-q-more{ font:500 13px/1.36 var(--body); color:var(--ink); margin:6px 0 0; } .dbv4-q-hint{ font:700 14px/1.4 var(--body); color:var(--fig-k); margin:8px 0 0; } .dbv4-q-hint[dir="rtl"]{ font-family:"IBM Plex Sans Arabic", var(--body); text-align:right; }
`;
  if (!document.getElementById('dbv4-css3')) { const s = document.createElement('style'); s.id = 'dbv4-css3'; s.textContent = CSS3; document.head.appendChild(s); }
  const More = ({ m }) => html`<p className="dbv4-q-more"><b>More ovals to draw:</b> ${Object.entries(m).map(([k, v], i) => html`<span key=${k}>${i ? '; ' : ''}<b>${k}</b> ${v}</span>`)}</p>`;
  const Diagram = ({ id }) => html`<div className="dbv4-bare" dir="ltr"><${ERD} spec=${XY[id]} />${STORIES[id] && STORIES[id].more && html`<${More} m=${STORIES[id].more} />`}</div>`;
  const Tables = ({ id }) => html`<div className="dbv4-bare" dir="ltr"><${Schema} spec=${SCH[id]} /></div>`;
  function StoryPage({ id, ar }) {
    const [t, setT] = useState(0), s = STORIES[id];
    return html`<div className="dbv4-bare" dir="ltr"><div className="dbv4-q-tabs" role="group" aria-label="Parts of the answer">${['Story', 'ER diagram', 'Schema', 'Why'].map((x, j) => html`<button key=${x} aria-pressed=${String(t === j)} onClick=${() => setT(j)}>${x}</button>`)}</div>
      ${t === 0 ? html`<div className="dbv4-q-t">${s.src && html`<p className="dbv4-q-src">${s.src}</p>`}${TX(s.q)}<p className="dbv4-q-hint" dir=${ar ? 'rtl' : 'ltr'}>${ar ? 'ارسم على ورقة الأول، وبعدين افتح الرسمة والجداول من فوق.' : 'Draw it on paper first. Then open the diagram and the schema above.'}</p></div>`
      : t === 1 ? html`<${Diagram} id=${id} />` : t === 2 ? id === 'univ' ? html`<p className="dbv4-q-t" dir=${ar ? 'rtl' : 'ltr'}>${ar ? 'الجداول هنا كتير ومحتاجة صفحة كاملة: اقلب الصفحة. اكتبها بنفسك الأول.' : 'This schema needs a page of its own: turn the page. Write it yourself first.'}</p>` : html`<${Tables} id=${id} />` : html`<ul className="dbv4-q-w" dir=${ar ? 'rtl' : 'ltr'}>${s.why.map((w, j) => html`<li key=${j}>${TX(w[ar ? 1 : 0])}</li>`)}</ul>`}</div>`;
  }
  const Ovals = () => html`<div className="dbv4-bare" dir="ltr">${['compemp', 'compdep', 'comppro', 'compdpd'].map(k => html`<div key=${k} style=${{ marginBottom: '8px' }}><${ERD} spec=${XY[k]} /></div>`)}</div>`;

  window.DBER = { ERD, Schema, Icon, SYM, MAP, base, erdLayout, schemaLayout, tw, XY, SCH, STORIES, StoryPage, Diagram, Tables };
  const F = { 'db-symbols': Symbols, 'db-pairs': Pairs, 'db-sentence': Sentence, 'db-weak': Weak, 'db-story': Story, 'db-mistake': Mistake, 'db-map': MapRules, 'db-company': Company, 'db-arrows': Arrows, 'db-ovals': Ovals };
  Object.keys(XY).forEach(id => { F['db-erd-' + id] = () => html`<${Diagram} id=${id} />`; });
  Object.keys(SCH).forEach(id => { F['db-sch-' + id] = () => html`<${Tables} id=${id} />`; });
  Object.keys(STORIES).forEach(id => { F['db-q-' + id] = ({ ar }) => html`<${StoryPage} id=${id} ar=${ar} />`; });
  // small drawings for the pages of a book: db-d-<name>, bare, 300 units wide
  const D = { n1: MAP[5].d, one: MAP[6].d, mn: MAP[7].d, rec: MAP[8].d, tern: MAP[9].d, comp: MAP[1].d, mult: MAP[3].d, weak: MAP[4].d,
    acct: { h: 48, e: { A: ['ACCOUNT', 46, 26], B: ['BRANCH', 260, 26] }, r: { R: ['HAS', 155, 26] }, l: [['R', 'A', 'N', 1, { side: -1 }], ['R', 'B', '1', 0]], a: [] },
    minmax: { h: 48, e: { A: ['ACCOUNT', 46, 26], B: ['BRANCH', 260, 26] }, r: { R: ['HAS', 153, 26] }, l: [['R', 'A', '(1,1)', 1, { side: -1 }], ['R', 'B', '(0,N)', 0]], a: [] } };
  Object.keys(D).forEach(k => { F['db-d-' + k] = () => html`<div className="dbv4-bare" dir="ltr"><${ERD} spec=${base(D[k])} /></div>`; });
  // the two steppers without their last step (the whole diagram has its own page in the book)
  F['db-story-b'] = ({ ar }) => html`<${Grow} ar=${ar} spec=${XY.trainN} steps=${STORY.slice(0, -1)} label="ER diagram of the training centre" />`;
  F['db-company-b'] = ({ ar }) => html`<${Grow} ar=${ar} spec=${XY.compN} steps=${COMP.slice(0, -1)} label="ER diagram of the COMPANY database: the relationships" />`;
  window.FIGS = Object.assign(window.FIGS || {}, F);
})();

/* ── part L5 ── */
/* ── part L5 ── */
// Introduction to Database visuals, Lecture 5. Everything comes from the lecture's notes; our own examples say so.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.dbv5-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.dbv5-w p{ margin:0; }
.dbv5-row{ display:grid; gap:5px; margin-bottom:7px; }
.dbv5-row button{ font:700 .76rem/1.2 var(--body); min-height:34px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; min-width:0; overflow-wrap:anywhere; }
.dbv5-row button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv5-lab{ font:700 .74rem/1.3 var(--body); color:var(--graphite); margin:0 0 3px !important; }
.dbv5-g{ display:grid; gap:6px; align-items:stretch; }
.dbv5-bx{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:5px 7px; text-align:center; min-width:0; overflow-wrap:break-word; transition:background .3s, border-color .3s; }
.dbv5-bx b{ display:block; } .dbv5-bx small{ display:block; font-size:.75rem; line-height:1.3; color:var(--graphite); }
.dbv5-bx.dbv5-l{ text-align:left; }
.dbv5-bx.dbv5-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 17%, var(--paper)); box-shadow:0 0 0 1px var(--fig-k); }
.dbv5-bx.dbv5-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); box-shadow:0 0 0 1px var(--ok); }
.dbv5-bx.dbv5-bad{ border-color:var(--pen); background:color-mix(in srgb, var(--pen) 11%, var(--paper)); box-shadow:0 0 0 1px var(--pen); }
.dbv5-bx.dbv5-dash{ border-style:dashed; color:var(--graphite); }
.dbv5-t{ border:1.5px solid var(--line); border-radius:8px; overflow:hidden; background:var(--paper); margin-bottom:6px; }
.dbv5-t > p{ background:var(--paper-2); font-weight:700; font-size:.78rem; padding:3px 8px; border-bottom:1px solid var(--line); }
.dbv5-t > p.dbv5-on{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); }
.dbv5-r{ display:grid; } .dbv5-r > span, .dbv5-r > button{ padding:3px 4px; font-size:.74rem; line-height:1.28; border:0; border-top:1px solid var(--line); min-width:0; overflow-wrap:break-word; text-align:left; background:none; color:var(--ink); }
.dbv5-r.dbv5-h > span, .dbv5-r.dbv5-h > button{ font-weight:700; color:var(--graphite); border-top:0; }
.dbv5-r > .dbv5-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)) !important; font-weight:700; color:var(--ink) !important; }
.dbv5-r > .dbv5-ok{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)) !important; font-weight:700; }
.dbv5-r > .dbv5-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)) !important; font-weight:700; }
.dbv5-r > .dbv5-off{ opacity:.38; text-decoration:line-through; }
.dbv5-r > .dbv5-pk{ text-decoration:underline; }
.dbv5-car .dbv5-r > *{ font-size:.72rem; line-height:1.2; padding:2px 3px; }
.dbv5-ul{ text-decoration:underline; }
.dbv5-say{ min-height:32px; display:grid; place-items:center; text-align:center; font-weight:700; margin-top:6px !important; }
.dbv5-say.dbv5-k{ color:var(--fig-k); } .dbv5-say.dbv5-bad{ color:var(--pen); } .dbv5-say.dbv5-ok{ color:var(--ok); }
.dbv5-code{ font:600 .74rem/1.55 var(--mono); border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:6px 7px; margin:0 0 6px; font-variant-ligatures:none; overflow:hidden; }
.dbv5-code > div{ white-space:pre; min-height:1.55em; padding:0 3px; border-radius:4px; } .dbv5-code > .dbv5-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); } .dbv5-code > .dbv5-off{ opacity:.28; } .dbv5-code > .dbv5-bad{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); }
.dbv5-svg{ display:block; width:100%; height:auto; max-width:360px !important; margin:0 auto; } .dbv5-svg text{ fill:var(--ink); font:600 14px var(--body); }
@media (prefers-reduced-motion: reduce){ .dbv5-bx{ transition:none; } }
`;
  if (!document.getElementById('dbv5-css')) { const s = document.createElement('style'); s.id = 'dbv5-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).map(x => 'dbv5-' + x).join(' ');
  const Lt = s => '<bdi dir="ltr">' + s + '</bdi>';
  // a box with a state: '' plain, 'on' active, 'ok' good, 'bad' wrong, 'dash' not there
  const Bx = ({ s, l, children, span, nar }) => html`<div className=${cx('bx', s, l && 'l')} style=${span ? { gridColumn: '1 / -1' } : nar ? { padding: '4px 2px' } : null}>${children}</div>`;
  const G = ({ c, children, gap }) => html`<div className="dbv5-g" style=${{ gridTemplateColumns: c, gap: gap || null }}>${children}</div>`;
  const Say = ({ s, children }) => html`<p className=${cx('say', s)}>${children}</p>`;
  const Pick = ({ items, v, set, cols, lab }) => html`<div>${lab && html`<p className="dbv5-lab">${lab}</p>`}<div className="dbv5-row" style=${{ gridTemplateColumns: cols || `repeat(${items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div></div>`;
  // table: rows of plain cells; mark(rowIndex, colIndex) gives a cell state, col(colIndex) a header state
  const Tb = ({ name, nameOn, cols, head, rows, mark, col }) => html`<div className="dbv5-t">${name && html`<p className=${nameOn ? 'dbv5-on' : ''}>${name}</p>`}<div className="dbv5-r dbv5-h" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${j} className=${cx(col && col(j))}>${h}</span>`)}</div>
    ${rows.map((r, i) => html`<div key=${i} className="dbv5-r" style=${{ gridTemplateColumns: cols }}>${r.map((c, j) => html`<span key=${j} className=${cx(mark && mark(i, j))}>${c}</span>`)}</div>`)}</div>`;
  const Shell = ({ ar, cap, children, bar }) => html`<figure className="fig"><div className="fig-stage"><div className="dbv5-w" dir="ltr">${children}</div></div><${Cap} ...${cap} showAr=${ar} />${bar}</figure>`;
  const Fg = ({ ar, steps, i, ctl, children }) => html`<${Shell} ar=${ar} cap=${steps[i]} bar=${html`<${Bar} steps=${steps} i=${i} ctl=${ctl} />`}>${children}</${Shell}>`;
  const Mono = ({ lines, st }) => html`<div className="dbv5-code">${lines.map((l, i) => html`<div key=${i} className=${cx(st && st(i))}>${l || ' '}</div>`)}</div>`;

  /* ── section 2: why the order of the CREATE TABLE statements matters ── */
  function OrderFix({ ar }) {
    const L = [
      ['CREATE TABLE EMPLOYEE (', '  ...,', '  FOREIGN KEY (Dno)', '    REFERENCES DEPARTMENT(Dnumber)', ');'],
      ['CREATE TABLE EMPLOYEE (', '  ...   (no foreign key on Dno)', ');'],
      ['CREATE TABLE DEPARTMENT (', '  ...,', '  FOREIGN KEY (Mgr_ssn)', '    REFERENCES EMPLOYEE(Ssn)', ');'],
      ['ALTER TABLE EMPLOYEE', 'ADD FOREIGN KEY (Dno)', '  REFERENCES DEPARTMENT(Dnumber);']];
    const steps = [
      { en: 'EMPLOYEE refers to DEPARTMENT, a table that <b>has not been created yet</b>. SQL Server rejects this statement ‡.', ar: 'جدول الموظفين بيشاور على جدول الأقسام وهو <b>لسه ما اتعملش</b>، فـ SQL Server بيرفض الأمر ‡.' },
      { en: '<b>Step 1.</b> Create EMPLOYEE and leave that foreign key out.', ar: '<b>أول خطوة:</b> اعمل جدول الموظفين من غير الـ foreign key ده.' },
      { en: '<b>Step 2.</b> Create DEPARTMENT. Its foreign key is fine: EMPLOYEE exists now.', ar: '<b>تاني خطوة:</b> اعمل جدول الأقسام. الـ foreign key بتاعه تمام لأن جدول الموظفين بقى موجود.' },
      { en: '<b>Step 3.</b> Add the missing foreign key with <b>ALTER TABLE</b>. The circle is closed.', ar: '<b>آخر خطوة:</b> ضيف الـ foreign key الناقص بـ <b>ALTER TABLE</b>، وكده الدايرة اتقفلت.' }];
    const [i, ctl] = useSteps(4, 4600);
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}>
      <${Mono} lines=${L[i]} st=${j => i === 0 && (j === 2 || j === 3) ? 'bad' : i === 3 || (i === 2 && (j === 2 || j === 3)) ? 'on' : ''} />
      <${G} c="1fr 74px 1fr"><${Bx} s=${i > 0 ? 'ok' : 'dash'}><b>EMPLOYEE</b><small>${i > 0 ? 'exists' : 'not created'}</small></${Bx}>
        <div style=${{ display: 'grid', placeItems: 'center', textAlign: 'center', fontSize: '.75rem', lineHeight: 1.35 }}><span>Dno ${i === 3 ? '→' : i === 0 ? '✗' : '?'}</span><span>${i >= 2 ? '← Mgr_ssn' : ''}</span></div>
        <${Bx} s=${i > 1 ? 'ok' : 'dash'}><b>DEPART-<wbr />MENT</b><small>${i > 1 ? 'exists' : 'not created'}</small></${Bx}></${G}>
      <${Say} s=${i === 0 ? 'bad' : i === 3 ? 'ok' : 'k'}>${['ERROR', 'step 1 of 3', 'step 2 of 3', 'both arrows are in place'][i]}</${Say}></${Fg}>`;
  }

  /* ── section 3: CREATE TABLE DEPARTMENT, line by line ── */
  const DEP = ['CREATE TABLE DEPARTMENT (', '  Dname VARCHAR(15) NOT NULL,', '  Dnumber INT NOT NULL,', '  Mgr_ssn CHAR(9) NOT NULL,', '  Mgr_start_date DATE,', '  PRIMARY KEY (Dnumber),', '  UNIQUE (Dname),', '  FOREIGN KEY (Mgr_ssn)', '    REFERENCES EMPLOYEE(Ssn)', ');'];
  const DEPS = [
    [[0], '<b>CREATE TABLE</b> = make a new relation. Then its name, and <code>(</code> opens the list.', 'السطر ده معناه اعمل relation جديدة. بعده اسمها، والقوس بيفتح اللستة.'],
    [[1], 'Name of the column, its type, its rule. <b>VARCHAR(15)</b>: text of up to 15 characters. <b>NOT NULL</b>: must have a value.', 'اسم العمود وبعده نوعه وبعده القيد. الـ <b>VARCHAR(15)‎</b> نص لحد 15 حرف، والـ <b>NOT NULL</b> يعني لازم قيمة.'],
    [[2], '<b>INT</b>: a whole number.', 'الـ <b>INT</b> رقم صحيح.'],
    [[3], '<b>CHAR(9)</b>: always 9 characters. The same type as EMPLOYEE.Ssn, because it will refer to it.', 'الـ <b>CHAR(9)‎</b> دايمًا 9 خانات. نفس نوع رقم الموظف، لأنه هيشاور عليه.'],
    [[4], '<b>DATE</b>. No NOT NULL here, so this column may stay NULL.', 'النوع <b>DATE</b>. ومفيش NOT NULL هنا، يبقى العمود ده ينفع يفضل NULL.'],
    [[5], '<b>PRIMARY KEY</b>: Dnumber identifies the rows. Unique and never NULL.', 'الـ <b>PRIMARY KEY</b>: رقم القسم هو اللي بيميز الصفوف. مش بيتكرر وعمره ما يبقى NULL.'],
    [[6], '<b>UNIQUE</b>: an alternate key. No two departments have the same name.', 'الـ <b>UNIQUE</b> مفتاح تاني: مفيش قسمين بنفس الاسم.'],
    [[7, 8], '<b>FOREIGN KEY</b> (column here) <b>REFERENCES</b> table(its key): one arrow of the drawing. No comma: it is the last piece.', 'الـ <b>FOREIGN KEY</b>: القوس الأول عمود الجدول ده، والتاني مفتاح الجدول التاني. ده سهم من الرسمة. ومفيش comma لأنه آخر جزء.'],
    [[9], '<code>)</code> closes the list and <code>;</code> ends the statement.', 'القوس بيقفل اللستة، والـ semicolon بتنهي الأمر.']];
  function CreateLines({ ar }) {
    const steps = DEPS.map(d => ({ en: d[1], ar: d[2] })), [i, ctl] = useSteps(steps.length, 4200), now = DEPS[i][0];
    const C = [['Dname', 1], ['Dnumber', 2], ['Mgr_ssn', 3], ['Mgr_start_ date', 4]];
    const tag = n => [n === 'Dnumber' && i >= 5 && 'PK', n === 'Dname' && i >= 6 && 'unique', n === 'Mgr_ssn' && i >= 7 && 'FK → Ssn'].filter(Boolean).join('');
    return html`<${Fg} ar=${ar} steps=${steps} i=${i} ctl=${ctl}><${Mono} lines=${DEP} st=${j => now.includes(j) ? 'on' : j > now[now.length - 1] ? 'off' : ''} />
      <div className="dbv5-t"><p>DEPARTMENT</p><div className="dbv5-r dbv5-h" style=${{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))' }}>${C.map(([n, at]) => html`<span key=${n} className=${cx(i === at && 'on')} style=${{ visibility: i >= at ? 'visible' : 'hidden' }}><span className=${n === 'Dnumber' && i >= 5 ? 'dbv5-ul' : ''}>${n}</span><br /><small style=${{ fontSize: ".73rem" }}>${tag(n) || ' '}</small></span>`)}</div></div></${Fg}>`;
  }

  /* ── section 5: how a value sits in CHAR(n), VARCHAR(n) and DECIMAL(i, j) ── */
  function TypeBoxes({ ar }) {
    const [m, setM] = useState(0), [w, setW] = useState(0), [d, setD] = useState(0), W = ['Ali', 'Mona', 'Salma', 'Mostafa'], N = 5, DD = [[10, 2], [3, 1], [5, 2]];
    const x = W[w], fits = x.length <= N, [p, sc] = DD[d], max = '9'.repeat(p - sc) + '.' + '9'.repeat(sc);
    const cell = (c, k) => html`<span key=${k} style=${{ display: 'grid', placeItems: 'center', height: '30px', border: '1.5px solid ' + (c === '␣' ? 'var(--line)' : 'var(--fig-k)'), borderRadius: '5px', font: '700 .85rem var(--mono)', color: c === '␣' ? 'var(--graphite)' : 'var(--ink)', background: c === '␣' ? 'var(--paper-2)' : 'var(--paper)', minWidth: 0 }}>${c}</span>`;
    const row = a => html`<div style=${{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(a.length, N)}, minmax(0,1fr))`, gap: '3px' }}>${a.map(cell)}</div>`;
    const cap = m === 0 ? (!fits ? { en: "'" + x + "' has " + x.length + ' characters. Both types take <b>up to ' + N + '</b>, so it does not fit.', ar: 'الاسم ده ' + x.length + ' حروف، والنوعين آخرهم <b>' + N + '</b>، فمش هينفع.' }
      : { en: 'CHAR(' + N + ') always holds ' + N + ': it adds <b>' + (N - x.length) + '</b> blanks on the right. VARCHAR(' + N + ') keeps the <b>' + x.length + '</b> characters only.', ar: 'الـ CHAR طوله ثابت <b>' + N + '</b>، فزود ' + (N - x.length) + ' مسافات. والـ VARCHAR خد ' + x.length + ' حروف بس.' })
      : { en: '<b>' + p + '</b> digits in all, <b>' + sc + '</b> after the point, so ' + (p - sc) + ' before it. Largest value: ' + max + '.', ar: 'الأرقام كلها <b>' + p + '</b>، منهم <b>' + sc + '</b> بعد العلامة، يبقى ' + (p - sc) + ' قبلها. وأكبر قيمة ' + Lt(max) + '.' };
    return html`<${Shell} ar=${ar} cap=${cap}><${Pick} items=${['Text', 'DECIMAL(i, j)']} v=${m} set=${setM} />
      ${m === 0 ? html`<${Pick} lab="Store this name" items=${W} v=${w} set=${setW} />
        ${[['CHAR(' + N + '): fixed length', fits ? [...x.padEnd(N, '␣')] : null], ['VARCHAR(' + N + '): varying length', fits ? [...x] : null]].map(([h, a]) => html`<div key=${h} style=${{ marginBottom: '8px' }}><p className="dbv5-lab">${h}</p>${a ? row(a) : html`<${Bx} s="bad"><b>too long: ${x.length} > ${N}</b></${Bx}>`}</div>`)}`
      : html`<${Pick} items=${DD.map(z => 'DECIMAL(' + z.join(',') + ')')} v=${d} set=${setD} />
        <p className="dbv5-lab">i = ${p} (precision), j = ${sc} (scale)</p>${row([...max].map(c => c))}
        <${Say} s="k">${['Salary DECIMAL(10,2)', 'Hours DECIMAL(3,1)', 'our example'][d]}</${Say}>`}</${Shell}>`;
  }

  /* ── section 8: ON DELETE and ON UPDATE on real rows (COMPANY: department 5 and Dno) ── */
  const EMPS = [['John', 5], ['Franklin', 5], ['Alicia', 4], ['Jennifer', 4], ['Ramesh', 5], ['Joyce', 5], ['Ahmad', 4], ['James', 1]], DEPTS = [['Research', 5], ['Administration', 4], ['Headquarters', 1]];
  const ACT = ['RESTRICT', 'SET NULL', 'SET DEFAULT', 'CASCADE'], DEF = 1, NEW = 7;
  // the result of one event on department 5: the departments and the Dno of each employee ('gone' = the row was deleted)
  function play(ev, a) {
    const rej = a === 0, dep = DEPTS.map(([n, d]) => [n, d !== 5 || rej ? d : ev === 0 ? 'gone' : NEW]);
    const emp = EMPS.map(([n, d]) => [n, d !== 5 || rej ? d : a === 1 ? 'NULL' : a === 2 ? DEF : ev === 0 ? 'gone' : NEW]);
    return { rej, dep, emp };
  }
  function Actions({ ar }) {
    const [ev, setEv] = useState(0), [a, setA] = useState(3), { rej, dep, emp } = play(ev, a), n = EMPS.filter(e => e[1] === 5).length;
    const E = [rej ? '<b>Rejected</b>: ' + n + ' employees refer to department 5. This is the <b>default</b> when you write nothing.' : '', 'The ' + n + ' employees stay, with <b>no department</b>. (Dno must not be declared NOT NULL for this ‡.)', 'The ' + n + ' employees move to the default, <b>department ' + DEF + '</b>.', ev === 0 ? 'The ' + n + ' employees are <b>deleted</b> with their department!' : 'The ' + n + ' employees <b>follow</b> to the new number ' + NEW + '.'][a];
    const R = ['<b>مرفوض</b>: فيه ' + n + ' موظفين بيشاوروا على القسم 5. وده <b>الافتراضي</b> لو ماكتبتش حاجة.', 'الـ ' + n + ' موظفين موجودين بس <b>من غير قسم</b>. ولازم العمود مايكونش متعرف NOT NULL ‡.', 'الـ ' + n + ' موظفين اتنقلوا للقيمة الافتراضية، <b>القسم ' + DEF + '</b>.', ev === 0 ? 'الـ ' + n + ' موظفين <b>اتمسحوا</b> مع القسم!' : 'الـ ' + n + ' موظفين رقم القسم عندهم <b>اتغير معاه</b> وبقى ' + NEW + '.'][a];
    const Row = (list, was) => (i, j) => list[i][1] === 'gone' ? 'off' : list[i][1] !== was[i][1] && j === 1 ? 'on' : '';
    return html`<${Shell} ar=${ar} cap=${{ en: E, ar: R }}>
      <${Pick} items=${['Delete department 5', 'Change 5 to ' + NEW]} v=${ev} set=${setEv} />
      <${Pick} lab=${(ev ? 'ON UPDATE' : 'ON DELETE') + ' ...'} items=${ACT} v=${a} set=${setA} cols="1fr .8fr 1fr 1fr" />
      <${G} c="1.2fr 1fr"><${Tb} name="DEPARTMENT" cols="1.9fr 1fr" head=${['Dname', 'No.']} rows=${dep.map(r => [r[0], r[1] === 'gone' ? '5' : r[1]])} mark=${Row(dep, DEPTS)} />
        <${Tb} name="EMPLOYEE" cols="1.3fr 1fr" head=${['Fname', 'Dno']} rows=${emp.map(r => [r[0], r[1] === 'gone' ? '5' : r[1]])} mark=${Row(emp, EMPS)} /></${G}></${Shell}>`;
  }

  /* ── section 9: from the words of the question to the command ── */
  const ASK = [['Add a column', 'ALTER TABLE T ADD ...', 1, 'col+'], ['Add values', 'INSERT INTO T ...', 0, 'row+'], ['Delete a column', 'ALTER TABLE T DROP COLUMN ...', 1, 'col-'], ['Delete a row', 'DELETE FROM T ...', 0, 'row-'], ['Change a value', 'UPDATE T SET ...', 0, 'val'], ['Retrieve', 'SELECT ... FROM T', 0, 'see'], ['Remove the table', 'DROP TABLE T', 1, 'all'], ['Make a table', 'CREATE TABLE T (...)', 1, 'new']];
  function DdlDml({ ar }) {
    const [k, setK] = useState(0), [, cmd, ddl, w] = ASK[k];
    const st = (r, c) => w === 'all' ? 'off' : w === 'col+' && c === 2 ? 'on' : w === 'col-' && c === 1 ? 'off' : w === 'row+' && r === 2 ? 'on' : w === 'row-' && r === 1 ? 'off' : w === 'val' && r === 1 && c === 1 ? 'on' : w === 'see' && r >= 0 ? 'ok' : w === 'new' && r < 0 ? 'on' : '';
    const nc = w === 'col+' ? 3 : 2, nr = w === 'row+' ? 3 : w === 'new' ? 0 : 2;
    const rows = [['1', 'Cairo', 'NULL'], ['2', w === 'val' ? 'Giza' : 'Tanta', 'NULL'], ['3', 'Suez', 'NULL']].slice(0, nr).map(r => r.slice(0, nc));
    return html`<${Shell} ar=${ar} cap=${ddl ? { en: 'The <b>structure</b> changes: <b>DDL</b>. The word TABLE comes before the table name.', ar: 'اللي اتغير هو <b>الهيكل</b>، يبقى <b>DDL</b>. وكلمة TABLE بتيجي قبل اسم الجدول.' } : { en: w === 'see' ? 'Nothing changes, the <b>data</b> is only read: <b>DML</b>. No word TABLE.' : 'The <b>rows</b> change, the columns stay: <b>DML</b>. No word TABLE.', ar: w === 'see' ? 'مفيش حاجة اتغيرت، إحنا بنقرا <b>البيانات</b> بس: <b>DML</b>. ومن غير كلمة TABLE.' : 'اللي اتغير هو <b>الصفوف</b> والأعمدة زي ما هي: <b>DML</b>. ومن غير كلمة TABLE.' }}>
      <${Pick} items=${ASK.map(a => a[0])} v=${k} set=${setK} cols="repeat(4, minmax(0,1fr))" />
      <${Mono} lines=${[cmd]} st=${() => 'on'} />
      <${Tb} name="T" nameOn=${w === 'new'} cols=${`repeat(${nc}, minmax(0,1fr))`} head=${['Id', 'City', 'Phone'].slice(0, nc)} rows=${rows} col=${c => st(-1, c)} mark=${st} />
      <${Bx} s="on"><b>${ddl ? 'DDL: data definition' : 'DML: data manipulation'}</b></${Bx}></${Shell}>`;
  }

  /* ── section 11: ALTER TABLE, before and after ── */
  const STUD = [['1', 'Hassan', 'h01'], ['2', 'Nour', 'n02']], SH = ['id', 'Last_name', 'username'];
  const ALT = [
    ['Add', ['ALTER TABLE students', 'ADD email nvarchar(20);'], h => h.concat('email'), r => r.concat('NULL'), 'The column is there, and every old row has <b>NULL</b> in it. Fill it later with UPDATE.', 'العمود اتضاف، وكل الصفوف القديمة فيه <b>NULL</b>. وبعدها تملاه بـ UPDATE.'],
    ['Add + default', ['ALTER TABLE students', 'ADD Lvl int NOT NULL DEFAULT 1;'], h => h.concat('Lvl'), r => r.concat('1'), 'With a <b>DEFAULT</b>, NOT NULL is possible: the old rows get 1.', 'طالما فيه <b>DEFAULT</b> يبقى NOT NULL ينفع: الصفوف القديمة خدت 1.'],
    ['Add NOT NULL', ['ALTER TABLE students', 'ADD email nvarchar(20) NOT NULL;'], null, null, '<b>Refused.</b> The old rows would be NULL in a NOT NULL column. Give a DEFAULT or drop NOT NULL.', '<b>مرفوض.</b> الصفوف القديمة هتبقى NULL في عمود ممنوع فيه NULL. حط DEFAULT أو شيل NOT NULL.'],
    ['Drop', ['ALTER TABLE students', 'DROP COLUMN username;'], h => h.slice(0, 2), r => r.slice(0, 2), 'The column and its values are gone. Here the word <b>COLUMN</b> is written, and no type.', 'العمود راح هو وقيمه. وهنا كلمة <b>COLUMN</b> لازم تتكتب، ومن غير نوع.']];
  function AlterPlay({ ar }) {
    const [k, setK] = useState(0), [, code, fh, fr, en, a] = ALT[k];
    const Tab = (h, rows, name, hot) => html`<${Tb} name=${name} cols=${`.5fr repeat(${h.length - 1}, minmax(0,1fr))`} head=${h} rows=${rows} col=${c => hot(c)} mark=${(r, c) => hot(c)} />`;
    return html`<${Shell} ar=${ar} cap=${{ en, ar: a }}>
      <${Pick} items=${ALT.map(x => x[0])} v=${k} set=${setK} cols=".7fr 1fr 1fr .7fr" />
      ${Tab(SH, STUD, 'students, before', c => k === 3 && c === 2 ? 'off' : '')}
      <${Mono} lines=${code} st=${() => fh ? 'on' : 'bad'} />
      ${fh ? Tab(fh(SH), STUD.map(fr), 'students, after', c => c === 3 ? 'ok' : '') : html`<${Bx} s="bad"><b>Error: the table does not change</b></${Bx}>`}</${Shell}>`;
  }

  /* ── section 12: test one row against the constraints of Persons ── */
  function testRow(id, last, age, city) {
    const e = [];
    if (id === '1') e.push(['PRIMARY KEY', 'PersonID 1 exists already', 'الرقم 1 موجود قبل كده']);
    if (id === null) e.push(['PRIMARY KEY', 'PersonID has no value', 'مفيش قيمة للـ primary key']);
    if (last === null) e.push(['NOT NULL', 'LastName has no value', 'اسم العيلة لازم يبقى ليه قيمة']);
    if (age !== null && !(+age >= 18)) e.push(['CHECK', age + ' >= 18 is false', 'العمر أقل من 18']);
    return { e, row: [id, last, age === null ? 'NULL' : age, city === null ? 'giza' : city] };
  }
  function PersonsTest({ ar }) {
    const ID = ['2', '1', null], LN = ['Samir', null], AG = ['18', '17', null], CT = ['Cairo', null], sh = v => v === null ? '(none)' : v;
    const [i, setI] = useState(0), [l, setL] = useState(0), [g, setG] = useState(1), [c, setC] = useState(1);
    const { e, row } = testRow(ID[i], LN[l], AG[g], CT[c]);
    const notes = [CT[c] === null && ['DEFAULT filled City with giza.', 'الـ DEFAULT حط giza لوحده.'], AG[g] === null && ['Age is NULL: CHECK lets it pass ‡.', 'العمر NULL والـ CHECK بيعديه ‡.']].filter(Boolean);
    const cap = e.length ? { en: '<b>Rejected</b> by ' + e.map(x => x[0] + ': ' + x[1].replace('>=', '&gt;=')).join('; ') + '.', ar: '<b>مرفوض</b>: ' + e.map(x => x[2]).join(' وكمان ') + '.' } : { en: '<b>Accepted.</b> ' + notes.map(x => x[0]).join(' '), ar: '<b>مقبول.</b> ' + notes.map(x => x[1]).join(' ') };
    const P = (lab, items, v, set) => html`<div style=${{ display: 'grid', gridTemplateColumns: '74px minmax(0,1fr)', alignItems: 'center', gap: '6px' }}><b style=${{ fontSize: '.78rem' }}>${lab}</b><${Pick} items=${items.map(sh)} v=${v} set=${set} /></div>`;
    return html`<${Shell} ar=${ar} cap=${cap}><p className="dbv5-lab">Persons already has PersonID 1. Insert:</p>
      ${P('PersonID', ID, i, setI)}${P('LastName', LN, l, setL)}${P('Age', AG, g, setG)}${P('City', CT, c, setC)}
      <${G} c="1.25fr .8fr .95fr 1.2fr" gap="4px">${['PRIMARY KEY', 'NOT NULL', 'CHECK', 'DEFAULT'].map(n => { const b = e.some(x => x[0] === n); return html`<${Bx} key=${n} nar=${true} s=${b ? 'bad' : n === 'DEFAULT' && CT[c] !== null ? 'dash' : 'ok'}><small>${n}</small><b>${b ? '✗' : n === 'DEFAULT' ? (CT[c] === null ? 'used' : 'not used') : '✓'}</b></${Bx}>`; })}</${G}>
      <div style=${{ height: '6px' }}></div>
      <${Bx} s=${e.length ? 'bad' : 'ok'}><small>${e.length ? 'no row is stored' : 'stored row'}</small><b>${e.length ? 'REJECTED' : row.join(' | ')}</b></${Bx}></${Shell}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-create-order': OrderFix, 'db-create-lines': CreateLines, 'db-type-boxes': TypeBoxes, 'db-fk-actions': Actions, 'db-ddl-or-dml': DdlDml, 'db-alter-before-after': AlterPlay, 'db-row-tester': PersonsTest });
})();

/* ── part L6 ── */
/* ── part L6 ── */
// Introduction to Database visuals, Lecture 6 (SQL queries, INSERT, DELETE, UPDATE). First the lecture's sample tables and a small SQL engine of our own
// (tokenizer, parser, evaluator with three-valued logic; never eval), shared with Lecture 7 as window.DBSQL: every row shown in a visual is computed from the tables by running the statement.
(function () {
  if (window.DBSQL) return;
  const tb = (cols, rows) => ({ cols: cols.split(' '), rows });
  const TABLES = () => ({
    EMPLOYEE: tb('Fname Minit Lname Ssn Bdate Address Sex Salary Super_ssn Dno', [
      ['John', 'B', 'Smith', '123456789', '1965-01-09', '731 Fondren, Houston, TX', 'M', 30000, '333445555', 5], ['Franklin', 'T', 'Wong', '333445555', '1955-12-08', '638 Voss, Houston, TX', 'M', 40000, '888665555', 5],
      ['Alicia', 'J', 'Zelaya', '999887777', '1968-01-19', '3321 Castle, Spring, TX', 'F', 25000, '987654321', 4], ['Jennifer', 'S', 'Wallace', '987654321', '1941-06-20', '291 Berry, Bellaire, TX', 'F', 43000, '888665555', 4],
      ['Ramesh', 'K', 'Narayan', '666884444', '1962-09-15', '975 Fire Oak, Humble, TX', 'M', 38000, '333445555', 5], ['Joyce', 'A', 'English', '453453453', '1972-07-31', '5631 Rice, Houston, TX', 'F', 25000, '333445555', 5],
      ['Ahmad', 'V', 'Jabbar', '987987987', '1969-03-29', '980 Dallas, Houston, TX', 'M', 25000, '987654321', 4], ['James', 'E', 'Borg', '888665555', '1937-11-10', '450 Stone, Houston, TX', 'M', 55000, null, 1]]),
    DEPARTMENT: tb('Dname Dnumber Mgr_ssn Mgr_start_date', [['Research', 5, '333445555', '1988-05-22'], ['Administration', 4, '987654321', '1995-01-01'], ['Headquarters', 1, '888665555', '1981-06-19']]),
    PROJECT: tb('Pname Pnumber Plocation Dnum', [['ProductX', 1, 'Bellaire', 5], ['ProductY', 2, 'Sugarland', 5], ['ProductZ', 3, 'Houston', 5], ['Computerization', 10, 'Stafford', 4], ['Reorganization', 20, 'Houston', 1], ['Newbenefits', 30, 'Stafford', 4]]),
    WORKS_ON: tb('Essn Pno Hours', [['123456789', 1, 32.5], ['123456789', 2, 7.5], ['666884444', 3, 40], ['453453453', 1, 20], ['453453453', 2, 20], ['333445555', 2, 10], ['333445555', 3, 10], ['333445555', 10, 10], ['333445555', 20, 10], ['999887777', 30, 30], ['999887777', 10, 10], ['987987987', 10, 35], ['987987987', 30, 5], ['987654321', 30, 20], ['987654321', 20, 15], ['888665555', 20, null]]),
    DEPENDENT: tb('Essn Dependent_name Sex Bdate Relationship', [['333445555', 'Alice', 'F', '1986-04-05', 'Daughter'], ['333445555', 'Theodore', 'M', '1983-10-25', 'Son'], ['333445555', 'Joy', 'F', '1958-05-03', 'Spouse'], ['987654321', 'Abner', 'M', '1942-02-28', 'Spouse'], ['123456789', 'Michael', 'M', '1988-01-04', 'Son'], ['123456789', 'Alice', 'F', '1988-12-30', 'Daughter'], ['123456789', 'Elizabeth', 'F', '1967-05-05', 'Spouse']]),
    doctor: tb('id name phone email city salary', [[1, 'ahmed', '010', 'aa@a', 'alex', 5000], [2, 'mahmoud', '012', 'aa@a', 'benha', 4000], [3, 'ali', '010', 'aa@a', 'giza', 3000], [4, 'mohamed', '015', 'aa@a', 'suez', 6000], [5, 'ibrahim', '016', 'aa@a', 'sinai', 7000], [6, 'sayed', '014', 'aa@a', 'giza', 4000]])
  });
  const bad = (en, ar) => { const e = new Error(en); e.ar = ar; throw e; };
  const KEYS = new Set('SELECT DISTINCT ALL TOP FROM WHERE AND OR NOT IN LIKE ESCAPE BETWEEN IS NULL GROUP BY HAVING ORDER ASC DESC LIMIT UNION EXCEPT INTERSECT EXISTS ANY SOME AS ON JOIN INNER LEFT RIGHT FULL OUTER CROSS INSERT INTO VALUES DELETE UPDATE SET'.split(' '));
  const lex = s => { const out = []; let i = 0;
    while (i < s.length) { const c = s[i], r = s.slice(i); let m;
      if (/\s/.test(c)) { i++; continue; }
      if (/["“”]/.test(c)) bad('Text goes between single quotes: \'Research\'.', 'النص بيتكتب بين علامات تنصيص مفردة، مش مزدوجة.');
      if (/['‘’]/.test(c)) { let j = i + 1, t = ''; for (;; j++) { if (j >= s.length) bad('A quote was opened and never closed.', 'فيه علامة تنصيص اتفتحت وما اتقفلتش.'); if (/['‘’]/.test(s[j])) { if (/['‘’]/.test(s[j + 1] || '')) { t += "'"; j++; continue; } break; } t += s[j]; } out.push({ k: 's', v: t }); i = j + 1; continue; }
      if ((m = /^\d+(\.\d+)?/.exec(r))) { out.push({ k: 'n', v: +m[0] }); i += m[0].length; continue; }
      if ((m = /^[A-Za-z_]\w*/.exec(r))) { const u = m[0].toUpperCase(); out.push(KEYS.has(u) ? { k: 'k', v: u } : { k: 'i', v: m[0] }); i += m[0].length; continue; }
      if ((m = /^(<=|>=|<>|!=|\|\||[=<>(),.*+\-\/;])/.exec(r))) { out.push({ k: 'p', v: m[0] === '!=' ? '<>' : m[0] }); i += m[0].length; continue; }
      bad('This character is not part of SQL: ' + c, 'فيه علامة غريبة مش من الـ SQL.'); }
    return out; };
  function parse(src) {
    const t = lex(src); let p = 0;
    const is = (v, o = 0) => t[p + o] && t[p + o].k !== 's' && t[p + o].k !== 'i' && t[p + o].v === v, eat = v => is(v) ? (p++, true) : false;
    const see = () => t[p] ? (t[p].k === 's' ? `'${t[p].v}'` : t[p].v) : 'the end';
    const need = v => eat(v) || bad(`${v} was expected before ${see()}.`, `كان لازم ييجي هنا: <code>${v.replace('<', '&lt;')}</code>`);
    const name = () => t[p] && t[p].k === 'i' ? t[p++].v : bad(`A name was expected before ${see()}.`, 'كان لازم ييجي هنا اسم جدول أو عمود.');
    const list = f => { const a = [f()]; while (eat(',')) a.push(f()); return a; };
    const prim = () => { const x = t[p]; if (!x) bad('The statement ends too early.', 'الجملة ناقصة في الآخر.');
      if (x.k === 'n' || x.k === 's') { p++; return { t: 'v', v: x.v }; } if (eat('NULL')) return { t: 'v', v: null }; if (eat('-')) { const e = prim(); return { t: 'ar', o: '-', a: { t: 'v', v: 0 }, b: e }; }
      if (eat('(')) { if (is('SELECT')) { const q = query(); need(')'); return { t: 'sub', q }; } const e = list(expr); need(')'); return e.length > 1 ? { t: 'tup', e } : e[0]; }
      if (x.k === 'i') { p++; if (eat('(')) { const f = x.v.toUpperCase(); if (!/^(COUNT|SUM|MIN|MAX|AVG)$/.test(f)) bad('Unknown function: ' + x.v, 'مفيش function بالاسم ده هنا.'); if (eat('*')) { need(')'); return { t: 'agg', f, star: true }; } const d = eat('DISTINCT'), e = expr(); need(')'); return { t: 'agg', f, d, e }; }
        if (eat('.')) { if (eat('*')) return { t: 'all', q: x.v }; return { t: 'c', q: x.v, n: name() }; } return { t: 'c', n: x.v }; }
      if (is('EXISTS')) { p++; need('('); const q = query(); need(')'); return { t: 'ex', q }; }
      return bad(`Something is missing before ${see()}.`, 'فيه حاجة ناقصة هنا.'); };
    const mul = () => { let a = prim(); while (is('*') || is('/')) { const o = t[p++].v; a = { t: 'ar', o, a, b: prim() }; } return a; };
    const add = () => { let a = mul(); while (is('+') || is('-') || is('||')) { const o = t[p++].v; a = { t: 'ar', o, a, b: mul() }; } return a; };
    const pred = () => { const a = add(), x = t[p]; if (x && x.k === 'p' && /^(=|<>|<|>|<=|>=)$/.test(x.v)) { p++; if (is('ANY') || is('SOME') || is('ALL')) { const all = t[p++].v === 'ALL'; need('('); const q = query(); need(')'); return { t: 'qn', o: x.v, all, a, q }; } if (is('NULL')) { p++; return { t: 'cmp', o: x.v, a, b: { t: 'v', v: null } }; } return { t: 'cmp', o: x.v, a, b: add() }; }
      if (eat('IS')) { const n = eat('NOT'); need('NULL'); return { t: 'isn', n, a }; }
      const n = is('NOT') && t[p + 1] && /^(IN|LIKE|BETWEEN)$/.test(t[p + 1].v) ? (p++, true) : false; let e = null;
      if (eat('IN')) { need('('); e = is('SELECT') ? { t: 'in', a, q: query() } : { t: 'in', a, l: list(add) }; need(')'); }
      else if (eat('LIKE')) { const b = add(); let c = null; if (eat('ESCAPE')) c = prim().v; e = { t: 'like', a, b, c }; }
      else if (eat('BETWEEN')) { const b = add(); need('AND'); e = { t: 'and', a: { t: 'cmp', o: '>=', a, b }, b: { t: 'cmp', o: '<=', a, b: add() } }; }
      return e ? (n ? { t: 'not', a: e } : e) : a; };
    const not = () => eat('NOT') ? { t: 'not', a: not() } : pred();
    const and = () => { let a = not(); while (eat('AND')) a = { t: 'and', a, b: not() }; return a; };
    const expr = () => { let a = and(); while (eat('OR')) a = { t: 'or', a, b: and() }; return a; };
    const tref = () => { if (eat('(')) { const f = from(); need(')'); return f; } const n = name(); const as = eat('AS'); const al = as || (t[p] && t[p].k === 'i') ? name() : n; return { t: 'tab', n, al }; };
    const joined = () => { let a = tref(); for (;;) { let ty = 'INNER'; const p0 = p; if (eat('CROSS')) ty = 'CROSS'; else if (eat('INNER')) ty = 'INNER'; else if (is('LEFT') || is('RIGHT') || is('FULL')) { ty = t[p++].v; eat('OUTER'); } if (!eat('JOIN')) { p = p0; return a; } const b = tref(); let on = null; if (ty !== 'CROSS') { need('ON'); on = expr(); } a = { t: 'join', ty, a, b, on }; } };
    const from = () => list(joined).reduce((a, b) => ({ t: 'join', ty: 'CROSS', a, b, on: null }));
    const item = () => { if (eat('*')) return { e: { t: 'all' } }; const e = add(); let as = null; if (eat('AS')) as = name(); else if (t[p] && t[p].k === 'i') as = name(); return { e, as }; };
    const select = () => { if (eat('(')) { const q = query(); need(')'); return q; } need('SELECT'); const s = { t: 'q' }; s.d = eat('DISTINCT'); if (!s.d) eat('ALL'); if (eat('TOP')) s.lim = prim().v; s.items = list(item); need('FROM'); s.from = from();
      if (eat('WHERE')) s.where = expr(); if (eat('GROUP')) { need('BY'); s.group = list(prim); } if (eat('HAVING')) s.having = expr(); if (eat('ORDER')) { need('BY'); s.order = list(() => { const e = add(), d = eat('DESC'); if (!d) eat('ASC'); return { e, d }; }); } if (eat('LIMIT')) s.lim = prim().v; return s; };
    const query = () => { let a = select(); while (is('UNION') || is('EXCEPT') || is('INTERSECT')) { const o = t[p++].v, all = eat('ALL'); a = { t: 'set', o, all, a, b: select() }; } return a; };
    let st;
    if (eat('INSERT')) { need('INTO'); const n = name(); let c = null, rows = null, q = null; if (eat('(')) { c = list(name); need(')'); } if (is('SELECT')) q = query(); else { need('VALUES'); rows = list(() => { need('('); const r = list(add); need(')'); return r; }); } st = { t: 'ins', n, c, rows, q }; }
    else if (eat('DELETE')) { need('FROM'); st = { t: 'del', n: name() }; if (eat('WHERE')) st.where = expr(); }
    else if (eat('UPDATE')) { st = { t: 'upd', n: name() }; need('SET'); st.set = list(() => { const c = name(); need('='); return { c, e: add() }; }); if (is('AND')) bad('In SET, put a comma between the columns, not AND.', 'في الـ SET بنحط فاصلة بين الأعمدة، مش <code>AND</code>.'); if (eat('WHERE')) st.where = expr(); }
    else st = query();
    eat(';'); if (p < t.length) bad(`Something is wrong near ${see()}.`, `فيه حاجة غلط عند: <code>${String(see()).replace('<', '&lt;')}</code>`);
    return st;
  }
  // three-valued logic: true, false, null (UNKNOWN)
  const L3 = { and: (a, b) => a === false || b === false ? false : a == null || b == null ? null : true, or: (a, b) => a === true || b === true ? true : a == null || b == null ? null : false, not: a => a == null ? null : !a };
  const cmp = (o, a, b) => { if (a == null || b == null) return null; if (typeof a !== typeof b && !isNaN(a) && !isNaN(b)) { a = +a; b = +b; } else if (typeof a !== typeof b) { a = String(a); b = String(b); } return o === '=' ? a === b : o === '<>' ? a !== b : o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : a >= b; };
  // LIKE: % = zero or more characters, _ = exactly one. likeMap returns, for each character of the text, the index of the pattern item that took it (or null when there is no match)
  const likeMap = (s, pat, esc) => { const it = []; for (let i = 0; i < pat.length; i++) { const c = pat[i]; if (esc && c === esc && i + 1 < pat.length) it.push({ c: pat[++i] }); else it.push(c === '%' ? { any: 1 } : c === '_' ? { one: 1 } : { c }); }
    const dead = new Set(), go = (i, j) => { if (dead.has(i + ',' + j)) return null; if (j === it.length) return i === s.length ? [] : null; const x = it[j]; let r = null; if (x.any) { for (let n = 0; i + n <= s.length && !r; n++) { const q = go(i + n, j + 1); if (q) r = Array(n).fill('%').concat(q); } } else if (i < s.length && (x.one || x.c === s[i])) { const q = go(i + 1, j + 1); if (q) r = [x.one ? '_' : 'c'].concat(q); } if (!r) dead.add(i + ',' + j); return r; };
    return go(0, 0); };
  const eq = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
  const find = (db, n) => { const k = Object.keys(db).find(x => eq(x, n)); return k ? db[k] : bad('There is no table called ' + n + '.', `مفيش جدول اسمه <code>${n}</code>.`); };
  function make(db) {
    const col = (x, env) => { for (let e = env; e; e = e.up) { const hit = []; e.b.forEach(b => { if (x.q && !eq(x.q, b.al)) return; b.cols.forEach((c, i) => { if (eq(c, x.n)) hit.push([b, i]); }); }); if (hit.length > 1) bad(`${x.n} is ambiguous: it is in more than one table. Write table.${x.n}.`, `الاسم <code>${x.n}</code> موجود في أكتر من جدول. اكتب اسم الجدول قبله وبينهم نقطة.`); if (hit.length) return hit[0][0].row[hit[0][1]]; } return bad(`There is no column called ${x.q ? x.q + '.' : ''}${x.n} in the FROM tables.`, `مفيش عمود اسمه <code>${x.n}</code> في الجداول اللي بعد <code>FROM</code>.`); };
    const ev = (x, env) => { switch (x.t) { case 'v': return x.v; case 'c': return col(x, env); case 'tup': return x.e.map(e => ev(e, env));
      case 'ar': { const a = ev(x.a, env), b = ev(x.b, env); if (a == null || b == null) return null; if (x.o === '||') return String(a) + b; const v = x.o === '+' ? +a + +b : x.o === '-' ? a - b : x.o === '*' ? a * b : a / b; return Math.round(v * 1e6) / 1e6; }
      case 'cmp': return cmp(x.o, ev(x.a, env), ev(x.b, env)); case 'and': return L3.and(ev(x.a, env), ev(x.b, env)); case 'or': return L3.or(ev(x.a, env), ev(x.b, env)); case 'not': return L3.not(ev(x.a, env));
      case 'isn': { const n = ev(x.a, env) == null; return x.n ? !n : n; } case 'like': { const a = ev(x.a, env), b = ev(x.b, env); return a == null || b == null ? null : !!likeMap(String(a), String(b), x.c); }
      case 'in': { const a = ev(x.a, env), V = x.q ? run(x.q, env).rows.map(r => Array.isArray(a) ? r : r[0]) : x.l.map(e => ev(e, env)); return V.reduce((r, v) => L3.or(r, Array.isArray(a) ? a.reduce((s, y, i) => L3.and(s, cmp('=', y, v[i])), true) : cmp('=', a, v)), false); }
      case 'qn': { const a = ev(x.a, env); return run(x.q, env).rows.reduce((r, v) => L3[x.all ? 'and' : 'or'](r, cmp(x.o, a, v[0])), x.all); }
      case 'ex': return run(x.q, env).rows.length > 0; case 'sub': { const r = run(x.q, env).rows; if (r.length > 1) bad('The nested query returns more than one row: use IN.', 'الـ nested query رجّعت أكتر من صف: استخدم <code>IN</code>.'); return r.length ? r[0][0] : null; }
      case 'agg': { if (!env.g) bad(x.f + ' is not allowed here (use it in SELECT or HAVING).', 'الـ aggregate function مكانها <code>SELECT</code> أو <code>HAVING</code>.'); if (x.star) return env.g.length; let v = env.g.map(e => ev(x.e, e)).filter(z => z != null); if (x.d) v = [...new Set(v)]; if (x.f === 'COUNT') return v.length; if (!v.length) return null; if (x.f === 'MAX' || x.f === 'MIN') return v.reduce((a, b) => (x.f === 'MAX' ? b > a : b < a) ? b : a); const s = v.reduce((a, b) => a + b, 0); return x.f === 'SUM' ? s : s / v.length; } } return bad('This is not a value.', 'ده مش قيمة.'); };
    const nul = b => b.map(x => Object.assign({}, x, { row: x.cols.map(() => null) }));
    // a FROM result = list of environments; each keeps the source row numbers (i) of its tables
    const src = (f, up) => { if (f.t === 'tab') { const T = find(db, f.n); return { b: [{ al: f.al, cols: T.cols }], r: T.rows.map((row, i) => [{ al: f.al, cols: T.cols, row, i }]) }; }
      const A = src(f.a, up), B = src(f.b, up), r = [], used = new Set(); A.r.forEach(a => { let hit = 0; B.r.forEach((b, j) => { const e = a.concat(b); if (!f.on || ev(f.on, { b: e, up }) === true) { r.push(e); hit = 1; used.add(j); } }); if (!hit && /LEFT|FULL/.test(f.ty)) r.push(a.concat(nul(B.b))); });
      if (/RIGHT|FULL/.test(f.ty)) B.r.forEach((b, j) => { if (!used.has(j)) r.push(nul(A.b).concat(b)); }); return { b: A.b.concat(B.b), r }; };
    const hasAgg = x => !!x && typeof x === 'object' && x.t !== 'sub' && x.t !== 'ex' && (x.t === 'agg' || ['a', 'b', 'e'].some(k => x[k] && (Array.isArray(x[k]) ? x[k].some(hasAgg) : hasAgg(x[k]))));
    const label = x => x.t === 'c' ? x.n : x.t === 'agg' ? `${x.f}(${x.star ? '*' : (x.d ? 'DISTINCT ' : '') + label(x.e)})` : 'expr';
    function run(q, up) {
      if (q.t === 'set') { const A = run(q.a, up), B = run(q.b, up); if (A.cols.length !== B.cols.length) bad('The two results are not union compatible.', 'النتيجتين مش union compatible.'); const k = r => JSON.stringify(r); let rows; const cnt = {}; B.rows.forEach(r => { cnt[k(r)] = (cnt[k(r)] || 0) + 1; });
        if (q.o === 'UNION') rows = A.rows.concat(B.rows); else if (q.all) rows = A.rows.filter(r => { const h = cnt[k(r)] > 0; if (h) cnt[k(r)]--; return q.o === 'INTERSECT' ? h : !h; }); else rows = A.rows.filter(r => (k(r) in cnt) === (q.o === 'INTERSECT')); if (!q.all) { const s = new Set(); rows = rows.filter(r => !s.has(k(r)) && s.add(k(r))); } return { cols: A.cols, rows }; }
      const S = src(q.from, up), al = S.b.map(b => b.al.toLowerCase()); if (new Set(al).size < al.length) bad('The same table is used twice: give each copy an alias.', 'نفس الجدول مستخدم مرتين: كل نسخة محتاجة alias.');
      const pairs = S.r.map(b => ({ b, up })); let env = q.where ? pairs.filter(e => { const v = ev(q.where, e); return v === true; }) : pairs; if (!pairs.length && q.where) env = []; const kept = env; let groups = null;
      if (q.group || q.having || q.items.some(i => hasAgg(i.e))) { const m = new Map(); if (q.group) kept.forEach(e => { const k = JSON.stringify(q.group.map(g => ev(g, e))); if (!m.has(k)) m.set(k, []); m.get(k).push(e); }); else m.set('', kept); groups = [...m.values()]; env = groups.map(g => ({ b: g[0] ? g[0].b : S.b.map(b => Object.assign({ row: b.cols.map(() => null) }, b)), up, g })); if (q.having) env = env.filter(e => ev(q.having, e) === true); }
      const cols = []; q.items.forEach(i => { if (i.e.t === 'all') S.b.filter(b => !i.e.q || eq(i.e.q, b.al)).forEach(b => cols.push(...b.cols)); else cols.push(i.as || label(i.e)); });
      let out = env.map(e => ({ e, r: q.items.flatMap(i => i.e.t === 'all' ? e.b.filter(b => !i.e.q || eq(i.e.q, b.al)).flatMap(b => b.row) : [ev(i.e, e)]) }));
      if (q.order) { const key = o => x => { if (o.e.t === 'v' && typeof o.e.v === 'number') return x.r[o.e.v - 1]; if (o.e.t === 'c' && !o.e.q) { const j = q.items.findIndex(i => i.as && eq(i.as, o.e.n)); if (j >= 0) return x.r[j]; } return ev(o.e, x.e); }; const ks = q.order.map(o => [key(o), o.d ? -1 : 1]); out = out.map((x, i) => [x, i]).sort((a, b) => { for (const [f, s] of ks) { const u = f(a[0]), v = f(b[0]); if (u !== v) return (u == null ? -1 : v == null ? 1 : u < v ? -1 : 1) * s; } return a[1] - b[1]; }).map(x => x[0]); }
      if (q.d) { const s = new Set(); out = out.filter(x => { const k = JSON.stringify(x.r); return !s.has(k) && s.add(k); }); } if (q.lim != null) out = out.slice(0, q.lim);
      return { cols, rows: out.map(x => x.r), envs: out.map(x => x.e), pairs, kept, groups };
    }
    const exec = st => { if (st.t === 'q' || st.t === 'set') return run(st, null); const T = find(db, st.n), ci = c => { const i = T.cols.findIndex(x => eq(x, c)); return i < 0 ? bad(`${st.n} has no column called ${c}.`, `الجدول مفيهوش عمود اسمه <code>${c}</code>.`) : i; }, hit = r => !st.where || ev(st.where, { b: [{ al: st.n, cols: T.cols, row: r }] }) === true, idx = [];
      if (st.t === 'ins') { const cs = st.c ? st.c.map(ci) : T.cols.map((_, i) => i), rows = st.q ? run(st.q, null).rows : st.rows.map(r => r.map(e => e.t === 'c' ? bad(`${e.n} is text: write it between single quotes.`, `القيمة <code>${e.n}</code> نص: لازم بين علامات تنصيص مفردة.`) : ev(e, { b: [] }))); rows.forEach(r => { if (r.length !== cs.length) bad(`${cs.length} columns but ${r.length} values.`, `عدد الأعمدة ${cs.length} وعدد القيم ${r.length}: لازم يبقوا زي بعض.`); }); return { n: rows.length, idx: rows.map(r => { const w = T.cols.map(() => null); cs.forEach((c, j) => { w[c] = r[j]; }); return T.rows.push(w) - 1; }) }; }
      if (st.t === 'del') { const keep = T.rows.filter((r, i) => !hit(r) || (idx.push(i), false)); T.rows = keep; return { n: idx.length, idx }; }
      T.rows = T.rows.map((r, i) => { if (!hit(r)) return r; idx.push(i); const w = r.slice(); st.set.forEach(s => { w[ci(s.c)] = ev(s.e, { b: [{ al: st.n, cols: T.cols, row: r }] }); }); return w; }); return { n: idx.length, idx }; };
    return { db, exec, run: s => exec(parse(s)) };
  }
  window.DBSQL = { TABLES, parse, make, likeMap, L3, cmp, q: (s, db) => make(db || TABLES()).run(s) };
})();
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT, D = window.DBSQL;
  const CSS = `
.dbv6-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.dbv6-w p{ margin:0; }
.dbv6-tabs{ display:grid; gap:5px; margin-bottom:6px; }
.dbv6-tabs button{ font:700 .78rem/1.15 var(--body); min-height:32px; min-width:0; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv6-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv6-tabs button:disabled{ opacity:.45; cursor:default; }
.dbv6-sql{ font:600 .76rem/1.42 var(--mono); background:var(--paper); border:1.5px solid var(--line); border-left:4px solid var(--fig-k); border-radius:7px; padding:4px 5px; margin:0 0 6px !important; white-space:pre; overflow-wrap:normal; font-variant-ligatures:none; }
.dbv6-sql > span{ display:block; padding:0 3px; border-radius:4px; transition:background .3s; }
.dbv6-sql > span.dbv6-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.dbv6-sql > span.dbv6-off{ text-decoration:line-through; color:var(--graphite); }
.dbv6-t{ display:grid; border:1.5px solid var(--line); border-radius:7px; overflow:hidden; background:var(--paper); align-content:start; }
.dbv6-t > span{ padding:1px 4px; font:500 .75rem/1.42 var(--body); border-top:1px solid var(--line); white-space:nowrap; min-width:0; overflow:hidden; font-variant-numeric:tabular-nums; transition:background .3s, color .3s; }
.dbv6-t > span.dbv6-h{ font-weight:700; border-top:0; background:var(--paper-2); }
.dbv6-t > span.dbv6-on{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); font-weight:700; }
.dbv6-t > span.dbv6-ok{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); font-weight:700; }
.dbv6-t > span.dbv6-no{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); }
.dbv6-t > span.dbv6-warn{ background:color-mix(in srgb, var(--warn) 26%, var(--paper)); }
.dbv6-t > span.dbv6-dim{ color:var(--graphite); opacity:.5; }
.dbv6-t > span.dbv6-nul{ font-style:italic; color:var(--graphite); }
.dbv6-two{ display:grid; gap:8px; align-items:start; }
.dbv6-lab{ font:700 .77rem/1.3 var(--body); margin:0 0 3px !important; } .dbv6-lab span{ font-weight:500; color:var(--graphite); }
.dbv6-say{ font-weight:700; text-align:center; min-height:22px; margin-top:6px !important; } .dbv6-say.dbv6-ok{ color:var(--ok); } .dbv6-say.dbv6-no{ color:var(--pen); }
.dbv6-ch{ display:flex; flex-wrap:wrap; gap:5px; min-height:30px; }
.dbv6-ch > span{ font:700 .82rem/1 var(--mono); padding:6px 8px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); }
.dbv6-ch > span.dbv6-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .dbv6-ch > span.dbv6-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .dbv6-ch > span.dbv6-dim{ opacity:.45; text-decoration:line-through; }
.dbv6-in{ width:100%; box-sizing:border-box; font:600 .86rem/1.45 var(--mono); padding:6px 8px; border-radius:8px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); font-variant-ligatures:none; }
.dbv6-pre{ display:flex; flex-wrap:wrap; gap:4px; margin:6px 0; } .dbv6-pre button{ font:600 .75rem/1 var(--mono); font-variant-ligatures:none; min-height:30px; padding:0 6px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .dbv6-pre button[aria-pressed="true"]{ border-color:var(--fig-k); box-shadow:0 0 0 1px var(--fig-k); }
.dbv6-lk{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); overflow:hidden; } .dbv6-lk > div{ display:grid; grid-template-columns:18px minmax(0,1fr); align-items:center; padding:0 5px; font:500 .78rem/1.5 var(--mono); border-top:1px solid var(--line); } .dbv6-lk > div:first-child{ border-top:0; } .dbv6-lk i{ font-style:normal; font-weight:800; color:var(--ok); } .dbv6-lk span{ white-space:pre; } .dbv6-lk b{ font-weight:500; }
.dbv6-lk > div.dbv6-dim{ color:var(--graphite); opacity:.65; } .dbv6-lk b.dbv6-li{ font-weight:800; background:color-mix(in srgb, var(--ok) 32%, var(--paper)); } .dbv6-lk b.dbv6-us{ background:color-mix(in srgb, var(--warn) 45%, var(--paper)); }
.dbv6-ask{ font-weight:600; font-size:.92rem; line-height:1.45; margin:0 0 8px !important; min-height:52px; } .dbv6-ask span{ border-radius:4px; }
.dbv6-m1{ background:color-mix(in srgb, var(--fig-k) 28%, var(--paper)); } .dbv6-m2{ background:color-mix(in srgb, var(--ok) 28%, var(--paper)); } .dbv6-m3{ background:color-mix(in srgb, var(--warn) 34%, var(--paper)); }
.dbv6-out{ min-height:66px; }
.dbv6-sch{ margin-bottom:7px; } .dbv6-sch p{ font:500 .75rem/1.4 var(--mono); overflow-wrap:anywhere; color:var(--ink); }
@media (prefers-reduced-motion: reduce){ .dbv6-t > span, .dbv6-sql > span{ transition:none; } }
`;
  if (!document.getElementById('dbv6-css')) { const s = document.createElement('style'); s.id = 'dbv6-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = c => c ? ' dbv6-' + c : '', sv = v => v == null ? 'NULL' : String(v);
  const Tabs = ({ n, items, v, set, label, off }) => html`<div className="dbv6-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} disabled=${!!(off && off(j))} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // a table: cols = names, w = grid widths, look(r, c) = class of a cell (r = -1 is the header)
  const Tab = ({ cols, rows, w, look = () => '', label }) => html`<div className="dbv6-t" role="img" aria-label=${label || cols.join(', ')} style=${{ gridTemplateColumns: w }}>${cols.map((c, j) => html`<span key=${'h' + j} className=${'dbv6-h' + cx(look(-1, j))}>${c}</span>`)}${rows.flatMap((r, i) => r.map((v, j) => html`<span key=${i + '-' + j} className=${(v == null ? 'dbv6-nul' : '') + cx(look(i, j))}>${sv(v)}</span>`))}</div>`;
  const Sql = ({ lines, on, off }) => html`<div className="dbv6-sql">${lines.map((l, j) => html`<span key=${j} className=${off && off(j) ? 'dbv6-off' : on && on(j) ? 'dbv6-on' : ''}>${l}</span>`)}</div>`;
  const pick = (T, names) => { const ix = names.map(n => T.cols.indexOf(n)); return T.rows.map(r => ix.map(i => r[i])); };
  const L = s => `<bdi dir="ltr">${s}</bdi>`, C = s => `<code>${String(s).replace(/</g, '&lt;')}</code>`;
  /* ── section 2: one query run step by step: FROM, WHERE tuple by tuple, SELECT ── */
  const SEEN = ['Fname', 'Lname', 'Sex', 'Salary', 'Dno'];
  const RUNS = [
    { tab: 'Dno = 5', q: ['SELECT Lname, Salary', 'FROM   EMPLOYEE', 'WHERE  Dno = 5;'], sel: ['Lname', 'Salary'], test: r => `${r[4]} = 5`, ar: 'أسماء ومرتبات موظفين قسم 5' },
    { tab: 'Two tests', q: ['SELECT Fname', 'FROM   EMPLOYEE', "WHERE  Sex = 'F'", '  AND  Salary > 25000;'], sel: ['Fname'], test: r => `${r[2]} = F AND ${r[3]} > 25000`, ar: 'الموظفات اللي مرتبهم أكتر من 25000' },
    { tab: 'No WHERE', q: ['SELECT Lname, Dno', 'FROM   EMPLOYEE;'], sel: ['Lname', 'Dno'], test: null, ar: 'كل الموظفين' }];
  function SelectRun({ ar }) {
    const [m, setM] = useState(0), [i, ctl] = useSteps(10, 1500), Q = RUNS[m], T = D.TABLES().EMPLOYEE, rows = pick(T, SEEN);
    const res = D.q(Q.q.join(' ')), kept = new Set(res.kept.map(e => e.b[0].i)), cur = i - 1, last = i === 9, sel = Q.sel.map(s => SEEN.indexOf(s));
    const steps = Array.from({ length: 10 }, (_, s) => { if (s === 0) return { en: `<b>FROM</b> is read first: take EMPLOYEE, all ${rows.length} rows.`, ar: `الأول <b>FROM</b>: هات جدول الموظفين كله، ${rows.length} صفوف.` };
      if (s === 9) return { en: `<b>SELECT</b> comes last: keep only ${Q.sel.join(' and ')} of the ${kept.size} chosen row${kept.size === 1 ? '' : 's'}. That is the result.`, ar: `آخر حاجة <b>SELECT</b>: من الصفوف المختارة (عددها ${kept.size}) خد الأعمدة المطلوبة بس. هي دي النتيجة.` };
      const r = rows[s - 1], ok = kept.has(s - 1); return Q.test ? { en: `<b>WHERE</b>, row ${s}, ${r[1]}: ${C(Q.test(r))} is <b>${ok ? 'TRUE' : 'FALSE'}</b>, ${ok ? 'keep it' : 'leave it'}.`, ar: `الـ <b>WHERE</b> مع الصف رقم ${s}: الشرط <b>${ok ? 'صح' : 'غلط'}</b>، ${ok ? 'يبقى الصف داخل' : 'يبقى الصف بره'}.` } : { en: `No WHERE, so there is nothing to test: row ${s}, ${r[1]}, is kept.`, ar: `مفيش WHERE، يعني مفيش شرط: الصف رقم ${s} داخل على طول.` }; });
    const look = (r, c) => { if (r < 0) return i === 9 && sel.includes(c) ? 'on' : ''; if (last) return kept.has(r) && sel.includes(c) ? 'ok' : 'dim'; if (r === cur) return kept.has(r) ? 'ok' : 'no'; if (i > 0 && r < cur) return kept.has(r) ? 'ok' : 'dim'; return ''; };
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <${Tabs} label="Query" items=${RUNS.map(r => r.tab)} v=${m} set=${j => { setM(j); ctl.go(0); }} />
      <${Sql} lines=${Q.q} on=${j => i === 0 ? j === 1 : last ? j === 0 : j > 1} />
      <${Tab} cols=${SEEN} rows=${rows} w="1.2fr 1.15fr .6fr .9fr .6fr" look=${look} label=${'EMPLOYEE, ' + kept.size + ' rows satisfy the condition'} /></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 3: a join is built from pairs of rows. Q1, the same query without its join condition, and Q8 (one table twice) ── */
  const JN = [
    { tab: 'Query 1', q: "SELECT Lname FROM EMPLOYEE, DEPARTMENT WHERE Dname = 'Research' AND Dnumber = Dno", join: 'SELECT Lname FROM EMPLOYEE, DEPARTMENT WHERE Dnumber = Dno', w: ["WHERE Dname = 'Research'", '  AND Dnumber = Dno;'], R: ['DEPARTMENT', 'DEPARTMENT', ['Dnumber', 'Dname']], LC: ['Lname', 'Dno'] },
    { tab: 'No join', q: "SELECT Lname FROM EMPLOYEE, DEPARTMENT WHERE Dname = 'Research'", join: 'SELECT Lname FROM EMPLOYEE, DEPARTMENT', w: ["WHERE Dname = 'Research'", '  AND Dnumber = Dno;'], R: ['DEPARTMENT', 'DEPARTMENT', ['Dnumber', 'Dname']], LC: ['Lname', 'Dno'], off: 1 },
    { tab: 'Query 8', q: 'SELECT E.Lname FROM EMPLOYEE AS E, EMPLOYEE AS S WHERE E.Super_ssn = S.Ssn', join: 'SELECT E.Lname FROM EMPLOYEE AS E, EMPLOYEE AS S WHERE E.Super_ssn = S.Ssn', w: ['FROM EMPLOYEE E, EMPLOYEE S', 'WHERE E.Super_ssn = S.Ssn;'], R: ['EMPLOYEE', 'S (supervisor)', ['Ssn', 'Lname']], LC: ['Lname', 'Super_ssn'], self: 1 }];
  function JoinPairs({ ar }) {
    const [m, setM] = useState(0), [i, ctl] = useSteps(9, 1900), Q = JN[m], T = D.TABLES(), E = T.EMPLOYEE, R = T[Q.R[0]], res = D.q(Q.q), jn = D.q(Q.join);
    const of = X => X.kept.map(e => [e.b[0].i, e.b[1].i]), K = of(res), J = of(jn), cur = i - 1, has = (S, a, b) => S.some(p => p[0] === a && p[1] === b), sofar = K.filter(p => p[0] <= cur), nm = a => E.rows[a][2], rn = b => Q.self ? R.rows[b][2] : R.rows[b][0];
    const steps = Array.from({ length: 9 }, (_, s) => { if (!s) return Q.self ? { en: `Read EMPLOYEE as two copies: <b>E</b> is the employee, <b>S</b> is the supervisor. ${res.pairs.length} pairs of rows are possible.`, ar: `اعتبر جدول الموظفين نسختين: <b>E</b> للموظف و <b>S</b> للمشرف. فيه ${res.pairs.length} زوج صفوف ممكن.` } : { en: `FROM makes every pair: ${E.rows.length} employees × ${R.rows.length} departments = <b>${res.pairs.length} pairs</b>. WHERE chooses among them.`, ar: `الـ FROM بتعمل كل الأزواج الممكنة: <b>${res.pairs.length} زوج</b>. والـ WHERE بتختار منهم.` };
      const a = s - 1, k = K.filter(p => p[0] === a), j = J.filter(p => p[0] === a), done = s === 8 ? { en: ` <b>Result: ${K.length} rows${Q.off ? '. Wrong: everybody is in Research!' : '.'}</b>`, ar: ` <b>النتيجة ${K.length} صفوف${Q.off ? '، وده غلط: كل الناس بقت في Research!' : '.'}</b>` } : { en: '', ar: '' };
      if (Q.self) return k.length ? { en: `${nm(a)}'s Super_ssn is found in S: the supervisor is <b>${rn(k[0][1])}</b>.` + done.en, ar: `رقم مشرف الموظف رقم ${s} موجود في النسخة التانية، فالزوج داخل.` + done.ar } : { en: `${nm(a)} has <b>NULL</b> in Super_ssn: no row of S matches, so he is not in the result.` + done.en, ar: `الموظف ده رقم مشرفه <b>NULL</b>: مفيش صف يطابقه، فمش هيظهر.` + done.ar };
      if (Q.off) return { en: `${nm(a)} is paired with all 3 departments. The Research pair passes, although Dno is ${E.rows[a][9]}.` + done.en, ar: `الموظف ده اتجمع مع التلات أقسام، وزوج Research بيعدي حتى لو قسمه رقم ${E.rows[a][9]}.` + done.ar };
      return k.length ? { en: `${nm(a)}: Dno ${E.rows[a][9]} = Dnumber ${R.rows[j[0][1]][1]}, and Dname is Research. <b>Both TRUE</b>, keep the pair.` + done.en, ar: `الموظف ده قسمه ${E.rows[a][9]}، ورقم القسم مطابق واسمه Research: <b>الشرطين صح</b>، الزوج داخل.` + done.ar } : { en: `${nm(a)}: Dno ${E.rows[a][9]} matches ${rn(j[0][1])}, but Dname is not Research. Leave it.` + done.en, ar: `الموظف ده قسمه ${E.rows[a][9]}: القسم مطابق، بس اسمه مش Research، فالزوج بره.` + done.ar }; });
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <${Tabs} label="Query" items=${JN.map(r => r.tab)} v=${m} set=${j => { setM(j); ctl.go(0); }} />
      <${Sql} lines=${Q.w} off=${j => !!Q.off && j === 1} />
      <div className="dbv6-two" style=${{ gridTemplateColumns: Q.self ? 'minmax(0,1fr) minmax(0,1fr)' : 'minmax(0,1fr) minmax(0,1.4fr)' }}>
        <div><p className="dbv6-lab">${Q.self ? 'E (employee)' : 'EMPLOYEE'}</p><${Tab} cols=${Q.LC} rows=${pick(E, Q.LC)} w=${Q.self ? '1fr 1.25fr' : '1.5fr 1fr'} look=${r => r === cur ? 'on' : r >= 0 && r < cur ? (K.some(p => p[0] === r) ? 'ok' : 'dim') : ''} /></div>
        <div><p className="dbv6-lab">${Q.R[1]}</p><${Tab} cols=${Q.R[2]} rows=${pick(R, Q.R[2])} w=${Q.self ? '1.25fr 1fr' : '1fr 1.7fr'} look=${r => r < 0 || cur < 0 ? '' : has(K, cur, r) ? 'ok' : has(J, cur, r) ? (Q.off ? '' : 'warn') : 'dim'} />
          ${!Q.self && html`<p className="dbv6-lab" style=${{ marginTop: '8px' }}>Result: ${sofar.length} row${sofar.length === 1 ? '' : 's'}</p><p style=${{ fontSize: '.8rem', lineHeight: 1.35 }}>${sofar.map(p => nm(p[0])).join(', ')}</p>`}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 6: UNION, EXCEPT, INTERSECT with and without ALL, on the two bags of the book ── */
  const BAG = () => ({ R: { cols: ['A'], rows: [['a1'], ['a2'], ['a2'], ['a3']] }, S: { cols: ['A'], rows: [['a1'], ['a2'], ['a4'], ['a5']] } }), OPS = ['UNION', 'EXCEPT', 'INTERSECT'];
  function SetOps({ ar }) {
    const [o, setO] = useState(0), [all, setAll] = useState(0), db = BAG(), op = OPS[o] + (all ? ' ALL' : ''), out = D.q(`(SELECT A FROM R) ${op} (SELECT A FROM S)`, db).rows.map(r => r[0]).sort();
    const say = [['everything that is in R or in S', 'كل اللي في الأولى أو التانية'], ['what is in R and not in S', 'اللي في الأولى ومش في التانية'], ['what is in both', 'اللي موجود في الاتنين']][o];
    const mult = [['all copies are added together: 4 + 4 = 8', 'كل النسخ بتتجمع: 4 وكمان 4 يعني 8'], ['each copy in S cancels one copy in R: one a2 is left', 'كل نسخة في التانية بتلغي نسخة واحدة من الأولى، فبتفضل a2 واحدة'], ['a value appears as often as it is matched: a2 only once', 'القيمة بتظهر على قد النسخ المتطابقة: a2 مرة واحدة بس']][o];
    const Bag = ({ n, v }) => html`<div><p className="dbv6-lab">${n}</p><div className="dbv6-ch">${v.map((x, j) => html`<span key=${j} className="dbv6-on">${x}</span>`)}</div></div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <${Tabs} label="Operation" items=${OPS} v=${o} set=${setO} /><${Tabs} label="Keep duplicates" items=${['set (no ALL)', 'with ALL']} v=${all} set=${setAll} />
      <${Bag} n="R" v=${db.R.rows.map(r => r[0])} /><div style=${{ height: '7px' }}></div><${Bag} n="S" v=${db.S.rows.map(r => r[0])} />
      <p className="dbv6-lab" style=${{ marginTop: '10px' }}>R ${op} S <span>(${out.length} tuple${out.length === 1 ? '' : 's'})</span></p>
      <div className="dbv6-ch" style=${{ minHeight: '66px', alignContent: 'start' }}>${out.map((x, j) => html`<span key=${j} className="dbv6-ok">${x}</span>`)}</div></div></div>
      <${Cap} en=${`<b>${op}</b>: ${say[0]}. ${all ? 'With ALL, ' + mult[0] + '.' : 'Duplicates are eliminated.'}`} ar=${`العملية دي بتجيب ${say[1]}. ${all ? 'ومع ALL ' + mult[1] + '.' : 'والتكرار بيتشال.'}`} showAr=${ar} /></figure>`;
  }

  /* ── section 7: LIKE pattern tester. Each character shows which part of the pattern took it ── */
  const LK = [
    { c: 'Address', p: ['%Houston, TX%', '% Nasr_City', '%TX', '9%', '% _ire%'] },
    { c: 'Bdate', p: ['__5_______', '%5%', '19%', '%-01-%', '_9%'] },
    { c: 'Fname', p: ['J%', 'J____', '%a%', '_o%', '%'] }];
  function LikeTest({ ar }) {
    const [c, setC] = useState(0), [p, setP] = useState(LK[0].p[0]), T = D.TABLES().EMPLOYEE, vals = pick(T, [LK[c].c]).map(r => r[0]), maps = vals.map(v => D.likeMap(v, p)), n = maps.filter(Boolean).length;
    const u = (p.match(/_/g) || []).length, pc = (p.match(/%/g) || []).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <${Tabs} label="Column" items=${LK.map(l => l.c)} v=${c} set=${j => { setC(j); setP(LK[j].p[0]); }} />
      <label className="dbv6-lab" style=${{ display: 'block' }}>WHERE ${LK[c].c} LIKE<input className="dbv6-in" value=${p} maxLength="24" spellCheck="false" autoCapitalize="off" autoComplete="off" aria-label="LIKE pattern" onChange=${e => setP(e.target.value)} /></label>
      <div className="dbv6-pre">${LK[c].p.map(x => html`<button key=${x} aria-pressed=${String(x === p)} onClick=${() => setP(x)}>${x}</button>`)}</div>
      <div className="dbv6-lk">${vals.map((v, r) => html`<div key=${r} className=${maps[r] ? 'dbv6-ok' : 'dbv6-dim'}><i>${maps[r] ? '✓' : ''}</i><span>${[...v].map((ch, k) => html`<b key=${k} className=${maps[r] ? (maps[r][k] === '%' ? 'dbv6-pc' : maps[r][k] === '_' ? 'dbv6-us' : 'dbv6-li') : ''}>${ch}</b>`)}</span></div>`)}</div></div></div>
      <${Cap} en=${`<b>${n} of ${vals.length}</b> match. ${pc ? 'Plain = taken by %. ' : ''}${u ? `Yellow = taken by _ (one each, ${u} here). ` : ''}Green = your own letters.${pc ? '' : ` No %, so the length must be exactly ${p.length}.`}`} ar=${`طابق <b>${n}</b> من ${vals.length}. ${pc ? 'العادي أخدته علامة %. ' : ''}${u ? 'الأصفر أخدته الـ _ (حرف لكل واحدة). ' : ''}والأخضر الحروف اللي إنت كتبتها.${pc ? '' : ` ومفيش % فالطول لازم يبقى ${p.length} بالظبط.`}`} showAr=${ar} /></figure>`;
  }

  /* ── section 8: ORDER BY with one or two keys ── */
  const OK = ['Dno', 'Lname', 'Salary'];
  function OrderPlay({ ar }) {
    const [a, setA] = useState(0), [ad, setAd] = useState(1), [b, setB] = useState(1), [bd, setBd] = useState(0);
    const two = b < 3 && b !== a, q = `SELECT Dno, Lname, Salary FROM EMPLOYEE ORDER BY ${OK[a]}${ad ? ' DESC' : ' ASC'}${two ? `, ${OK[b]}${bd ? ' DESC' : ' ASC'}` : ''}`, R = D.q(q).rows;
    const tie = r => (r > 0 && R[r - 1][a] === R[r][a]) || (r < R.length - 1 && R[r + 1][a] === R[r][a]), ties = R.filter((_, r) => tie(r)).length;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <${Sql} lines=${['ORDER BY ' + q.split('ORDER BY ')[1] + ';']} on=${() => true} />
      <p className="dbv6-lab">First key</p><${Tabs} n=${4} label="First key" items=${[...OK, ad ? 'DESC ↓' : 'ASC ↑']} v=${a} set=${j => j === 3 ? setAd(ad ? 0 : 1) : setA(j)} />
      <p className="dbv6-lab">Second key <span>(tap again to remove)</span></p><${Tabs} n=${4} label="Second key" items=${[...OK, bd ? 'DESC ↓' : 'ASC ↑']} v=${two ? b : -1} off=${j => j === a} set=${j => j === 3 ? setBd(bd ? 0 : 1) : setB(j === b ? 3 : j)} />
      <${Tab} cols=${OK} rows=${R} w="1fr 1.6fr 1.2fr" look=${(r, c) => c === a ? (r < 0 ? 'on' : tie(r) ? 'on' : '') : two && c === b ? (r < 0 ? 'warn' : tie(r) ? 'warn' : '') : ''} /></div></div>
      <${Cap} en=${two ? `The first key decides. <b>${OK[b]}</b> only orders the rows that are equal in ${OK[a]}${ties ? ` (coloured, ${ties} rows)` : ': here there are none, so it changes nothing'}.` : `Sorted by ${OK[a]} only${ties ? `. The ${ties} coloured rows are equal in ${OK[a]}: SQL does not promise their order ‡` : ''}.`} ar=${two ? `العمود الأول هو اللي بيحكم، والتاني بيرتب بس الصفوف المتساوية في الأول${ties ? ` (الملونة، ${ties})` : '، وهنا مفيش صفوف متساوية فمش بيغير حاجة'}.` : `مترتب بعمود واحد${ties ? `. الصفوف الملونة متساوية فيه، والـ SQL مش بيضمن ترتيبهم مع بعض ‡` : ''}.`} showAr=${ar} /></figure>`;
  }

  /* ── section 12: INSERT, UPDATE and DELETE on a live table (the lab's doctor) ── */
  const DC = ['id', 'name', 'phone', 'city', 'salary'];
  const LV = [
    [['All columns', ["INSERT INTO doctor", "VALUES (7, 'abdulrhman', '010',", "        'a@sabra', 'giza', 5000);"], 7], ['3 columns', ["INSERT INTO doctor", '       (id, name, city)', "VALUES (8, 'mona', 'giza');"], 8]],
    [['Row 8', ["UPDATE doctor", "SET city = 'cairo', salary = 5000", "WHERE id = 8 AND name = 'mona';"]], ['Raise giza', ['UPDATE doctor', 'SET salary = salary * 1.1', "WHERE city = 'giza';"]], ['No WHERE', ['UPDATE doctor', "SET city = 'cairo';", '']]],
    [['7 and 8', ['DELETE FROM doctor', 'WHERE id IN (7, 8);', '']], ['giza', ['DELETE FROM doctor', "WHERE city = 'giza';", '']], ['No WHERE', ['DELETE FROM doctor;', '', '']]]];
  function LiveTable({ ar }) {
    const [k, setK] = useState(0), [v, setV] = useState(0), [s, setS] = useState({ rows: null, last: null }), T = D.TABLES().doctor; if (s.rows) T.rows = s.rows;
    const S = LV[k][v], q = S[1].join(' '), dup = S[2] && T.rows.some(r => r[0] === S[2]), go = (a, b) => { setK(a); setV(b); setS({ rows: T.rows, last: null }); };
    const run = () => { const db = { doctor: { cols: T.cols, rows: T.rows.slice() } }, r = D.make(db).run(q), old = T.rows; setS({ rows: db.doctor.rows, last: { k, n: r.n, ids: k === 2 ? [] : r.idx, gone: k === 2 ? r.idx.map(j => old[j][0]) : [], all: v === LV[k].length - 1 && k > 0 } }); };
    const l = s.last, verb = [['inserted', 'اتضاف'], ['updated', 'اتعدل'], ['deleted', 'اتمسح']];
    const en = l ? `<b>${l.n} row${l.n === 1 ? '' : 's'} ${verb[l.k][0]}.</b> ${l.n === 0 ? 'No row satisfies the condition. That is not an error.' : l.k === 0 ? (v ? 'The columns that were not named are <b>NULL</b>.' : 'One value for each column, in the order of CREATE TABLE.') : l.all ? (l.k === 2 ? 'No WHERE: every row is gone, the <b>empty table stays</b>.' : 'No WHERE: <b>every</b> row changed.') : l.k === 2 ? `Whole rows went: id ${l.gone.join(', ')}.` : 'Only the rows chosen by WHERE changed.'}` : dup ? `Row ${S[2]} is already there. Delete it, or press Reset.` : 'Read the statement, <b>guess</b> what will change, then run it.';
    const a = l ? `<b>${l.n} صف ${verb[l.k][1]}.</b> ${l.n === 0 ? 'مفيش صف بيحقق الشرط، وده مش error.' : l.k === 0 ? (v ? 'والأعمدة اللي ما اتكتبتش بقت <b>NULL</b>.' : 'قيمة لكل عمود بنفس ترتيب الجدول.') : l.all ? (l.k === 2 ? 'من غير WHERE كل الصفوف راحت، بس <b>الجدول الفاضي لسه موجود</b>.' : 'من غير WHERE <b>كل</b> الصفوف اتغيرت.') : l.k === 2 ? 'الصف بيتمسح كله، مش خانة منه.' : 'الصفوف اللي حققت الشرط بس هي اللي اتغيرت.'}` : dup ? 'الصف ده موجود أصلًا. امسحه الأول أو دوس Reset.' : 'اقرا الأمر، و<b>خمّن</b> هيغير إيه، وبعدين شغّله.';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <${Tabs} label="Command" items=${['INSERT', 'UPDATE', 'DELETE']} v=${k} set=${j => go(j, 0)} /><${Tabs} label="Statement" items=${LV[k].map(x => x[0])} v=${v} set=${j => go(k, j)} />
      <${Sql} lines=${S[1].map(x => x || ' ')} />
      <${Tab} cols=${DC} rows=${pick(T, DC)} w="24px 1.6fr .85fr 1fr 1fr" look=${r => l && l.ids.includes(r) ? 'ok' : ''} label=${'doctor, ' + T.rows.length + ' rows'} />${!T.rows.length && html`<p className="dbv6-say">(empty table, 0 rows)</p>`}</div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="dbv6-lab">email is hidden</span><span className="grow"></span><button className="fig-btn" onClick=${() => setS({ rows: null, last: null })}>↻ Reset</button><button className="fig-btn solid" disabled=${!!dup} onClick=${run}>Run</button></div></figure>`;
  }

  /* ── section 13: from the words of the question to the statement. Parts of the sentence and of the SQL carry the same number ── */
  const CMD = ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'ALTER', 'DROP'];
  const WS = [
    { src: 'Midterm 2020/21', c: 0, s: [['List all the '], ['names and codes', 1], [' of the '], ['projects', 2], [' which at '], ['location cairo', 3]], q: [['SELECT Name, Code', 1], ['FROM   PROJECTS', 2], ["WHERE  Location = 'cairo';", 3]], en: '"List" asks for data: SELECT.', ar: 'كلمة List معناها هات بيانات، يبقى SELECT.' },
    { src: 'Midterm 2020/21', c: 1, s: [['Insert new '], ['project', 1], [' which its '], ['name is test, location is cairo, and code is 7', 2]], q: [['INSERT INTO PROJECTS', 1], ["VALUES ('7', 'test', 'cairo');", 2]], en: 'A new row: INSERT. The values follow the order of the columns: Code, Name, Location.', ar: 'صف جديد يبقى INSERT. والقيم بترتيب أعمدة الجدول: الكود وبعده الاسم وبعده المكان.' },
    { src: 'Final 2022/23', c: 4, s: [['Add a new '], ['attribute "address"', 2], [' to the '], ['instructor table', 1]], q: [['ALTER TABLE INSTRUCTOR', 1], ['ADD Address VARCHAR(30);', 2]], en: 'The trap word "add": an attribute is a <b>column</b>, so ALTER TABLE.', ar: 'كلمة Add فخ: الـ attribute يعني <b>عمود</b>، يبقى ALTER TABLE.' },
    { src: 'Final 2022/23', c: 1, s: [['Add the values '], ['(305, Mohamed, Samy, 01033344455)', 2], [' to '], ['student table', 1]], q: [['INSERT INTO STUDENT', 1], ["VALUES (305, 'Mohamed', 'Samy',", 2], ["        '01033344455');", 2]], en: '"Add the values" is a new <b>row</b>: INSERT. Text and phone in single quotes.', ar: 'هنا بيضيف قيم، يعني <b>صف</b> جديد: INSERT. والنص والتليفون بين علامات تنصيص.' },
    { src: 'Midterm 2021/22', c: 0, s: [['Retrieve the '], ['title and price', 1], [' of all '], ['books', 2]], q: [['SELECT Title, Price', 1], ['FROM   BOOK;', 2]], en: '"all books" has no restriction, so there is no WHERE.', ar: 'قال كل الكتب من غير قيد، يبقى مفيش WHERE.' },
    { src: 'Book exercise 4.6.2', c: 2, s: [['Change the '], ['class', 2], [' of '], ["student 'Smith'", 3], [' to '], ['2', 2]], q: [['UPDATE STUDENT', 0], ['SET    Class = 2', 2], ["WHERE  Name = 'Smith';", 3]], en: 'A value changes in a row that is already there: UPDATE.', ar: 'قيمة بتتغير في صف موجود أصلًا، يبقى UPDATE.' },
    { src: 'Book exercise 4.6.2', c: 3, s: [['Delete the record for the '], ['student', 1], [' whose '], ['name is Smith and student number is 17', 3]], q: [['DELETE FROM STUDENT', 1], ["WHERE  Name = 'Smith'", 3], ['  AND  Student_number = 17;', 3]], en: 'A record is a whole <b>row</b>: DELETE FROM. "and" in the question is AND in WHERE.', ar: 'كلمة record يعني <b>صف</b> كامل: DELETE FROM. وكلمة and في السؤال هي AND في الشرط.' },
    { src: 'Our question', c: 4, s: [['Delete the '], ['column Phone', 2], [' from the '], ['INSTRUCTOR table', 1]], q: [['ALTER TABLE INSTRUCTOR', 1], ['DROP COLUMN Phone;', 2]], en: 'DELETE removes rows only. A <b>column</b> goes with ALTER TABLE ... DROP COLUMN.', ar: 'الـ DELETE للصفوف بس. <b>العمود</b> بيتشال بـ ALTER TABLE.' },
    { src: 'Our question', c: 5, s: [['Remove the whole '], ['table WORKS_ON_INFO', 1], [' from the database']], q: [['DROP TABLE WORKS_ON_INFO;', 1]], en: 'The rows <b>and the definition</b> go: DROP TABLE. DELETE would leave an empty table.', ar: 'الصفوف <b>والتعريف</b> هيروحوا: DROP TABLE. لكن DELETE بتسيب جدول فاضي.' }];
  function WordSql({ ar }) {
    const [i, setI] = useState(0), [p, setP] = useState(null), W = WS[i], ok = p === W.c, go = j => { setI(j); setP(null); };
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <p className="dbv6-lab">${W.src} <span>(${i + 1} of ${WS.length})</span></p>
      <p className="dbv6-ask">${W.s.map(([x, c], j) => html`<span key=${j} className=${ok && c ? 'dbv6-m' + c : ''}>${x}</span>`)}</p>
      <p className="dbv6-lab">Which command?</p><${Tabs} n=${3} label="Command" items=${CMD} v=${p == null ? -1 : p} set=${setP} />
      <div className="dbv6-out">${ok ? html`<div className="dbv6-sql" style=${{ marginBottom: 0 }}>${W.q.map(([x, c], j) => html`<span key=${j} className=${c ? 'dbv6-m' + c : ''}>${x}</span>`)}</div>` : html`<p className=${'dbv6-say' + (p == null ? '' : ' dbv6-no')}>${p == null ? 'The statement appears here' : CMD[p] + ' is not the one. Try again.'}</p>`}</div></div></div>
      <${Cap} en=${ok ? W.en + ' Same colour, same thing.' : p == null ? 'Find the <b>verb</b> of the question and what it acts on: a row, a value, a column or a table.' : 'Ask: does it want to <b>see</b> data, or to change a <b>row</b>, a <b>value</b>, a <b>column</b>, or the <b>table</b>?'} ar=${ok ? W.ar + ' ونفس اللون يعني نفس الحاجة.' : p == null ? 'دوّر على <b>الفعل</b> في السؤال، وشغال على إيه: صف ولا قيمة ولا عمود ولا جدول.' : 'اسأل نفسك: عايز <b>يشوف</b> بيانات، ولا يغير <b>صف</b> أو <b>قيمة</b> أو <b>عمود</b> أو <b>الجدول</b>؟'} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${i === 0} onClick=${() => go(i - 1)}>‹ Back</button><button className="fig-btn solid" disabled=${i === WS.length - 1} onClick=${() => go(i + 1)}>Next question ›</button></div></figure>`;
  }

  /* ── section 13: write the query yourself. The statement is parsed and run by our engine, on the lecture's tables and on a second state, and its rows are compared with those of the model answer ── */
  const SC = { EMPLOYEE: 'EMPLOYEE(Fname, Minit, Lname, Ssn, Bdate, Address, Sex, Salary, Super_ssn, Dno)', DEPARTMENT: 'DEPARTMENT(Dname, Dnumber, Mgr_ssn, Mgr_start_date)', PROJECT: 'PROJECT(Pname, Pnumber, Plocation, Dnum)', WORKS_ON: 'WORKS_ON(Essn, Pno, Hours)', doctor: 'doctor(id, name, phone, email, city, salary)' };
  const TASK = [
    { t: ['EMPLOYEE'], en: "Retrieve the birth date and address of the employee whose name is 'John Smith'.", ar: "هات تاريخ ميلاد وعنوان الموظف اللي اسمه John Smith.", q: ['SELECT Bdate, Address', 'FROM EMPLOYEE', "WHERE Fname = 'John'", "  AND Lname = 'Smith';"] },
    { t: ['EMPLOYEE'], en: 'Retrieve the first name, last name and address of all employees.', ar: 'هات الاسم الأول والأخير والعنوان لكل الموظفين.', q: ['SELECT Fname, Lname, Address', 'FROM EMPLOYEE;'] },
    { t: ['PROJECT'], en: "List the names and numbers of the projects at location 'Houston'.", ar: 'هات أسماء وأرقام المشاريع اللي مكانها Houston.', q: ['SELECT Pname, Pnumber', 'FROM PROJECT', "WHERE Plocation = 'Houston';"] },
    { t: ['EMPLOYEE', 'DEPARTMENT'], en: "Retrieve the first and last name of all employees who work for the 'Research' department.", ar: 'هات الاسم الأول والأخير لكل اللي شغالين في قسم Research.', q: ['SELECT Fname, Lname', 'FROM EMPLOYEE, DEPARTMENT', "WHERE Dname = 'Research'", '  AND Dnumber = Dno;'] },
    { t: ['EMPLOYEE'], en: 'Retrieve all distinct salary values.', ar: 'هات قيم المرتبات من غير تكرار.', q: ['SELECT DISTINCT Salary', 'FROM EMPLOYEE;'] },
    { t: ['EMPLOYEE'], en: 'For each employee, the last name and the last name of the supervisor.', ar: 'هات لكل موظف اسمه الأخير والاسم الأخير لمشرفه.', q: ['SELECT E.Lname, S.Lname', 'FROM EMPLOYEE E, EMPLOYEE S', 'WHERE E.Super_ssn = S.Ssn;'] },
    { t: ['EMPLOYEE'], en: 'Last names of the employees who were born during the 1950s.', ar: 'هات الأسماء الأخيرة للي اتولدوا في الخمسينات.', q: ['SELECT Lname', 'FROM EMPLOYEE', "WHERE Bdate LIKE '__5_______';"] },
    { t: ['EMPLOYEE'], ord: 1, en: 'Last name and salary of the employees of department 5, highest salary first.', ar: 'هات الاسم الأخير والمرتب لموظفين قسم 5، والأعلى مرتب الأول.', q: ['SELECT Lname, Salary', 'FROM EMPLOYEE', 'WHERE Dno = 5', 'ORDER BY Salary DESC;'] },
    { t: ['PROJECT', 'WORKS_ON', 'EMPLOYEE'], en: "Last name and hours of everybody who works on the project 'ProductX'.", ar: 'هات الاسم الأخير وعدد الساعات لكل اللي شغالين على ProductX.', q: ['SELECT Lname, Hours', 'FROM EMPLOYEE, WORKS_ON, PROJECT', 'WHERE Ssn = Essn', '  AND Pno = Pnumber', "  AND Pname = 'ProductX';"] },
    { t: ['doctor'], mod: 1, en: "Add a doctor: id 8, name mona, city giza. Nothing else is known.", ar: 'ضيف دكتورة: الـ id رقم 8، واسمها mona، ومدينتها giza. ومش معروف غير كده.', q: ['INSERT INTO doctor', '       (id, name, city)', "VALUES (8, 'mona', 'giza');"] },
    { t: ['doctor'], mod: 1, en: 'Change the city of doctor number 4 to cairo and the salary to 6500.', ar: 'غيّر مدينة الدكتور رقم 4 لـ cairo ومرتبه لـ 6500.', q: ['UPDATE doctor', "SET city = 'cairo', salary = 6500", 'WHERE id = 4;'] },
    { t: ['doctor'], mod: 1, en: 'Delete the doctors who live in giza.', ar: 'امسح الدكاترة اللي في giza.', q: ['DELETE FROM doctor', "WHERE city = 'giza';"] }];
  // the second state catches a query that is right only by luck on the first one
  const STATE2 = () => { const T = D.TABLES(); T.DEPARTMENT.rows[0][0] = 'Administration'; T.DEPARTMENT.rows[1][0] = 'Research'; T.EMPLOYEE.rows.push(['Mary', 'A', 'Smith', '111223333', '1957-03-02', '12 Nile, Austin, TX', 'F', 35000, '333445555', 4], ['John', 'C', 'Adams', '222334444', '1970-05-15', '9 Lake, Houston, TX', 'M', 38000, '987654321', 5]); T.PROJECT.rows.push(['ProductW', 40, 'Houston', 4], ['Payroll', 50, 'Bellaire', 1]); T.WORKS_ON.rows.push(['111223333', 1, 12], ['222334444', 40, 9]); T.doctor.rows.push([14, 'adel', '011', 'aa@a', 'cairo', 4000], [15, 'nour', '012', 'aa@a', 'giza', 6000]); return T; };
  const grade = (task, text) => { const ref = task.q.join(' '), st = D.parse(text), rs = D.parse(ref); if (st.t !== rs.t && !(st.t === 'set' && rs.t === 'q')) return { wrong: 1, kind: 1 };
    const go = (db, x) => { const e = D.make(db), r = e.exec(x); return task.mod ? { rows: db.doctor.rows, cols: db.doctor.cols, n: r.n } : r; }, key = r => { const k = r.rows.map(x => JSON.stringify(x)); return JSON.stringify([r.cols.length, task.ord ? k : k.sort()]); };
    const a = go(D.TABLES(), st), b = go(D.TABLES(), rs), a2 = go(STATE2(), st), b2 = go(STATE2(), rs); return { ok: key(a) === key(b) && key(a2) === key(b2), luck: key(a) === key(b), a, b }; };
  function WriteSql({ ar }) {
    const [i, setI] = useState(0), [txt, setTxt] = useState(''), [r, setR] = useState(null), [show, setShow] = useState(false), T = TASK[i], go = j => { setI(j); setTxt(''); setR(null); setShow(false); };
    const check = () => { try { setR(grade(T, txt)); } catch (e) { setR({ err: e.message, ar: e.ar }); } };
    let en = `<b>${i + 1} of ${TASK.length}.</b> ${T.en}`, a = T.ar;
    if (r) { if (r.err) { en = `<b>Error:</b> ${r.err.replace(/</g, '&lt;')}`; a = r.ar || 'فيه غلطة في كتابة الجملة.'; }
      else if (r.ok) { en = `<b>Right.</b> ${T.mod ? `${r.a.n} row${r.a.n === 1 ? '' : 's'} affected.` : `${r.a.rows.length} row${r.a.rows.length === 1 ? '' : 's'}, exactly what was asked.`}`; a = '<b>صح.</b> ' + (T.mod ? 'الجدول بقى زي المطلوب بالظبط.' : 'النتيجة هي المطلوبة بالظبط.'); }
      else if (r.kind) { en = 'Not yet: this is another command. What does the question want: to see, add, change or delete?'; a = 'لسه: ده أمر تاني. السؤال عايز يشوف ولا يضيف ولا يغير ولا يمسح؟'; }
      else if (r.luck) { en = 'The rows are right <b>only by luck</b>: with other data your statement gives a wrong answer. Is a condition missing?'; a = 'النتيجة طلعت صح <b>بالصدفة</b>: مع بيانات تانية هتطلع غلط. فيه شرط ناقص؟'; }
      else if (!T.mod && r.a.cols.length !== r.b.cols.length) { en = `Not yet: ${r.a.cols.length} column${r.a.cols.length === 1 ? '' : 's'}, but the question asks for ${r.b.cols.length}.`; a = `لسه: عدد الأعمدة عندك ${r.a.cols.length} والمطلوب ${r.b.cols.length}.`; }
      else if (!T.mod && r.a.rows.length !== r.b.rows.length) { en = `Not yet: your query gives ${r.a.rows.length} rows, the answer has ${r.b.rows.length}. Check WHERE${T.t.length > 1 ? ' and the join conditions' : ''}.`; a = `لسه: عدد الصفوف عندك ${r.a.rows.length} والمطلوب ${r.b.rows.length}. راجع الشرط${T.t.length > 1 ? ' والـ join conditions' : ''}.`; }
      else { en = T.mod ? 'Not yet: the table is not as the question wants. Which rows, and which values?' : `Not yet: the right number of rows, but ${T.ord ? 'other values or another order' : 'other values'}. Check the columns and their order.`; a = T.mod ? 'لسه: الجدول مش زي المطلوب. أنهي صفوف؟ وأنهي قيم؟' : 'لسه: عدد الصفوف صح بس القيم أو الترتيب لأ. راجع الأعمدة وترتيبها.'; } }
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv6-w" dir="ltr">
      <p className="dbv6-ask" style=${{ minHeight: '40px' }}>${T.en}</p>
      <div className="dbv6-sch">${T.t.map(x => html`<p key=${x}><b>${x}</b>${SC[x].slice(x.length)}</p>`)}</div>
      <textarea className="dbv6-in" rows="5" value=${txt} spellCheck="false" autoCapitalize="off" autoComplete="off" placeholder="Write the statement here" aria-label="Your SQL statement" onChange=${e => { setTxt(e.target.value); setR(null); }}></textarea>
      ${show && html`<${Sql} lines=${T.q} />`}</div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn solid" disabled=${!txt.trim()} onClick=${check}>Check</button><button className="fig-btn" onClick=${() => setShow(!show)}>${show ? 'Hide' : 'Answer'}</button><span className="grow"></span><button className="fig-btn" disabled=${i === 0} aria-label="Previous question" onClick=${() => go(i - 1)}>‹</button><button className="fig-btn" disabled=${i === TASK.length - 1} aria-label="Next question" onClick=${() => go(i + 1)}>›</button></div></figure>`;
  }

  window.FIGS = window.FIGS || {};
  Object.assign(window.FIGS, { 'db-select-run': SelectRun, 'db-join-pairs': JoinPairs, 'db-set-ops': SetOps, 'db-like-test': LikeTest, 'db-order-play': OrderPlay, 'db-live-table': LiveTable, 'db-word-sql': WordSql, 'db-write-sql': WriteSql });
})();

/* ── part L7 ── */
/* ── part L7 ── */
// Introduction to Database visuals, Lecture 7 (more SQL: NULL and three-valued logic, nested and correlated queries, joined tables, GROUP BY and HAVING, views).
// The rows are computed by the small SQL engine of Lecture 6 (window.DBSQL, .l1/db/figs-6.js, which is loaded before this part).
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT, D = window.DBSQL;
  const CSS = `
.dbv7-w{ max-width:440px; margin:0 auto; color:var(--ink); font-size:.84rem; line-height:1.32; }
.dbv7-w p{ margin:0; }
.dbv7-tabs{ display:grid; gap:5px; margin-bottom:6px; }
.dbv7-tabs button{ font:700 .78rem/1.15 var(--body); min-height:32px; min-width:0; padding:3px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv7-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv7-tabs button:disabled{ opacity:.45; cursor:default; }
.dbv7-sql{ font:600 .76rem/1.42 var(--mono); background:var(--paper); border:1.5px solid var(--line); border-left:4px solid var(--fig-k); border-radius:7px; padding:4px 5px; margin:0 0 6px !important; white-space:pre; overflow-wrap:normal; font-variant-ligatures:none; }
.dbv7-sql > span{ display:block; padding:0 3px; border-radius:4px; transition:background .3s; }
.dbv7-sql > span.dbv7-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); }
.dbv7-sql > span.dbv7-off{ text-decoration:line-through; color:var(--graphite); }
.dbv7-t{ display:grid; border:1.5px solid var(--line); border-radius:7px; overflow:hidden; background:var(--paper); align-content:start; }
.dbv7-t > span{ padding:1px 4px; font:500 .75rem/1.42 var(--body); border-top:1px solid var(--line); white-space:nowrap; min-width:0; overflow:hidden; font-variant-numeric:tabular-nums; transition:background .3s, color .3s; }
.dbv7-t > span.dbv7-h{ font-weight:700; border-top:0; background:var(--paper-2); }
.dbv7-t > span.dbv7-on{ background:color-mix(in srgb, var(--fig-k) 26%, var(--paper)); font-weight:700; }
.dbv7-t > span.dbv7-ok{ background:color-mix(in srgb, var(--ok) 22%, var(--paper)); font-weight:700; }
.dbv7-t > span.dbv7-no{ background:color-mix(in srgb, var(--pen) 16%, var(--paper)); }
.dbv7-t > span.dbv7-warn{ background:color-mix(in srgb, var(--warn) 26%, var(--paper)); }
.dbv7-t > span.dbv7-dim{ color:var(--graphite); opacity:.5; }
.dbv7-t > span.dbv7-nul{ font-style:italic; color:var(--graphite); }
.dbv7-two{ display:grid; gap:8px; align-items:start; }
.dbv7-lab{ font:700 .77rem/1.3 var(--body); margin:0 0 3px !important; } .dbv7-lab span{ font-weight:500; color:var(--graphite); }
.dbv7-say{ font-weight:700; text-align:center; min-height:22px; margin-top:6px !important; } .dbv7-say.dbv7-ok{ color:var(--ok); } .dbv7-say.dbv7-no{ color:var(--pen); }
.dbv7-ch{ display:flex; flex-wrap:wrap; gap:5px; min-height:30px; }
.dbv7-ch > span{ font:700 .82rem/1 var(--mono); padding:6px 8px; border-radius:7px; border:1.5px solid var(--line); background:var(--paper); }
.dbv7-ch > span.dbv7-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .dbv7-ch > span.dbv7-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .dbv7-ch > span.dbv7-dim{ opacity:.45; text-decoration:line-through; }
.dbv7-in{ width:100%; box-sizing:border-box; font:600 .86rem/1.45 var(--mono); padding:6px 8px; border-radius:8px; border:1.5px solid var(--fig-k); background:var(--paper); color:var(--ink); font-variant-ligatures:none; }
.dbv7-big{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:6px; } .dbv7-big > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); text-align:center; padding:6px 2px; font-weight:700; font-size:.78rem; } .dbv7-big b{ display:block; font-size:.86rem; margin-top:2px; }
.dbv7-big > div.dbv7-T{ border-color:var(--ok); } .dbv7-big > div.dbv7-T b{ color:var(--ok); } .dbv7-big > div.dbv7-F{ border-color:var(--pen); } .dbv7-big > div.dbv7-F b{ color:var(--pen); } .dbv7-big > div.dbv7-U{ border-color:var(--warn); border-style:dashed; }
.dbv7-pl{ display:grid; gap:6px; } .dbv7-pl > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:4px 6px 5px; min-width:0; transition:opacity .4s, border-color .4s; } .dbv7-pl > div.dbv7-gone{ opacity:.38; border-style:dashed; } .dbv7-pl > div.dbv7-keep{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); }
.dbv7-pl p{ font:700 .77rem/1.35 var(--body); } .dbv7-pl p.dbv7-sum{ color:var(--fig-k); margin-top:2px; } .dbv7-pl i{ display:flex; justify-content:space-between; gap:4px; font:500 .75rem/1.45 var(--body); font-variant-numeric:tabular-nums; border-top:1px solid var(--line); }
@media (prefers-reduced-motion: reduce){ .dbv7-t > span, .dbv7-sql > span{ transition:none; } }
`;
  if (!document.getElementById('dbv7-css')) { const s = document.createElement('style'); s.id = 'dbv7-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = c => c ? ' dbv7-' + c : '', sv = v => v == null ? 'NULL' : String(v);
  const Tabs = ({ n, items, v, set, label, off }) => html`<div className="dbv7-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} disabled=${!!(off && off(j))} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  // a table: cols = names, w = grid widths, look(r, c) = class of a cell (r = -1 is the header)
  const Tab = ({ cols, rows, w, look = () => '', label }) => html`<div className="dbv7-t" role="img" aria-label=${label || cols.join(', ')} style=${{ gridTemplateColumns: w }}>${cols.map((c, j) => html`<span key=${'h' + j} className=${'dbv7-h' + cx(look(-1, j))}>${c}</span>`)}${rows.flatMap((r, i) => r.map((v, j) => html`<span key=${i + '-' + j} className=${(v == null ? 'dbv7-nul' : '') + cx(look(i, j))}>${sv(v)}</span>`))}</div>`;
  const Sql = ({ lines, on, off }) => html`<div className="dbv7-sql">${lines.map((l, j) => html`<span key=${j} className=${off && off(j) ? 'dbv7-off' : on && on(j) ? 'dbv7-on' : ''}>${l}</span>`)}</div>`;
  const pick = (T, names) => { const ix = names.map(n => T.cols.indexOf(n)); return T.rows.map(r => ix.map(i => r[i])); };
  const L = s => `<bdi dir="ltr">${s}</bdi>`, C = s => `<code>${String(s).replace(/</g, '&lt;')}</code>`;
  const TV = v => v === true ? 'TRUE' : v === false ? 'FALSE' : 'UNKNOWN', tvc = v => v === true ? 'dbv7-T' : v === false ? 'dbv7-F' : 'dbv7-U';

  /* ── section 1: three-valued logic, and what four conditions do with a NULL ── */
  const VALS = [true, false, null], NC = ['Super_ssn = NULL', 'Super_ssn <> NULL', 'Super_ssn IS NULL', 'Super_ssn IS NOT NULL'];
  function NullLogic({ ar }) {
    const [m, setM] = useState(0), [a, setA] = useState(0), [b, setB] = useState(2), [c, setC] = useState(0), A = VALS[a], B = VALS[b], and = D.L3.and(A, B), or = D.L3.or(A, B);
    const T = D.TABLES().EMPLOYEE, i = T.cols.indexOf('Super_ssn'), test = v => c < 2 ? D.cmp(c ? '<>' : '=', v, null) : (v == null) === (c === 2), res = T.rows.map(r => test(r[i])), n = D.q(`SELECT Lname FROM EMPLOYEE WHERE ${NC[c]}`).rows.length;
    const why = and === false ? ['AND: one side is FALSE, so the result is FALSE whatever the other side is.', 'الـ AND فيها طرف FALSE، فالناتج FALSE مهما كان التاني.'] : and === true ? ['AND: both sides are TRUE.', 'الـ AND: الطرفين TRUE.'] : ['AND: no side is FALSE and one is not known, so UNKNOWN.', 'الـ AND: مفيش FALSE وفيه طرف مش معروف، يبقى UNKNOWN.'];
    const wo = or === true ? ['OR: one side is TRUE, enough.', 'والـ OR: طرف واحد TRUE يكفي.'] : or === false ? ['OR: both sides are FALSE.', 'والـ OR: الطرفين FALSE.'] : ['OR: no side is TRUE and one is not known, so UNKNOWN.', 'والـ OR: مفيش TRUE وفيه طرف مش معروف، يبقى UNKNOWN.'];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} label="Part" items=${['AND, OR, NOT', 'In a WHERE']} v=${m} set=${setM} />
      ${m === 0 ? html`<p className="dbv7-lab">A</p><${Tabs} label="A" items=${VALS.map(TV)} v=${a} set=${setA} /><p className="dbv7-lab">B</p><${Tabs} label="B" items=${VALS.map(TV)} v=${b} set=${setB} />
        <div className="dbv7-big">${[['A AND B', and], ['A OR B', or], ['NOT A', D.L3.not(A)]].map(([x, v]) => html`<div key=${x} className=${tvc(v)}>${x}<b>${TV(v)}</b></div>`)}</div>`
      : html`<${Tabs} n=${2} label="Condition" items=${['= NULL', '<> NULL', 'IS NULL', 'IS NOT NULL']} v=${c} set=${setC} />
        <${Tab} cols=${['Lname', 'Super_ssn', 'result']} rows=${T.rows.map((r, j) => [r[2], r[i], TV(res[j])])} w="1fr 1.2fr 1.1fr" look=${r => r >= 0 && res[r] === true ? 'ok' : ''} />`}</div></div>
      <${Cap} en=${m === 0 ? why[0] + ' ' + wo[0] : `${C('WHERE ' + NC[c])}: <b>${n} row${n === 1 ? '' : 's'}</b>. ${c < 2 ? 'Every comparison with NULL is UNKNOWN, and only TRUE rows are selected.' : c === 2 ? 'IS NULL answers TRUE or FALSE, never UNKNOWN. This is Query 18.' : 'Everybody who has a supervisor.'}`} ar=${m === 0 ? why[1] + ' ' + wo[1] : `عدد الصفوف: <b>${n}</b>. ${c < 2 ? 'أي مقارنة مع NULL نتيجتها UNKNOWN، والصف بيطلع لو TRUE بس.' : c === 2 ? 'الـ IS NULL بترد TRUE أو FALSE بس. دي Query 18.' : 'كل اللي عندهم مشرف.'}`} showAr=${ar} /></figure>`;
  }

  /* ── section 2: compare each salary with the set returned by a nested query ── */
  const QS = [['> ALL', '>', 'ALL'], ['> ANY', '>', 'ANY'], ['= ANY', '=', 'ANY'], ['< ALL', '<', 'ALL'], ['<> ALL', '<>', 'ALL'], ['IN', '', 'IN']], DS = [5, 4, 1];
  function AnyAll({ ar }) {
    const [o, setO] = useState(0), [d, setD] = useState(0), op = QS[o], T = D.TABLES().EMPLOYEE, V = D.q(`SELECT Salary FROM EMPLOYEE WHERE Dno = ${DS[d]}`).rows.map(r => r[0]);
    const ok = new Set(D.q(`SELECT Lname FROM EMPLOYEE WHERE Salary ${op[1]} ${op[2]} (SELECT Salary FROM EMPLOYEE WHERE Dno = ${DS[d]})`).rows.map(r => r[0]));
    const say = [[`greater than all of them, so above the largest (${Math.max(...V)})`, `أكبر من كلهم، يعني فوق الأكبر (${Math.max(...V)})`], [`greater than some value, so above the smallest (${Math.min(...V)})`, `أكبر من واحدة على الأقل، يعني فوق الأصغر (${Math.min(...V)})`], ['equal to some value: the same as IN', 'بيساوي واحدة منهم: زي IN بالظبط'], [`less than all of them, so below the smallest (${Math.min(...V)})`, `أصغر من كلهم، يعني تحت الأصغر (${Math.min(...V)})`], ['different from every value: the same as NOT IN ‡', 'مختلف عن كل القيم: زي NOT IN ‡'], ['one of the elements of V', 'واحد من عناصر المجموعة']][o];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} n=${3} label="Comparison" items=${QS.map(x => x[0])} v=${o} set=${setO} />
      <${Tabs} label="Department" items=${DS.map(x => 'Dno ' + x)} v=${d} set=${setD} />
      <p className="dbv7-lab">V = salaries of Dno ${DS[d]} = { ${V.join(', ')} }</p>
      <${Sql} lines=${['SELECT Lname FROM EMPLOYEE', `WHERE Salary ${op[0]} (V);`]} on=${j => j === 1} />
      <div className="dbv7-two" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>${[0, 4].map(h => html`<${Tab} key=${h} cols=${['Lname', 'Salary', '']} rows=${T.rows.slice(h, h + 4).map(r => [r[2], r[7], ok.has(r[2]) ? '✓' : ''])} w="1.25fr 1fr 18px" look=${r => r >= 0 && ok.has(T.rows[h + r][2]) ? 'ok' : ''} />`)}</div></div></div>
      <${Cap} en=${`<b>${ok.size} row${ok.size === 1 ? '' : 's'}.</b> The salary must be ${say[0]}.`} ar=${`عدد الصفوف <b>${ok.size}</b>. المرتب لازم يبقى ${say[1]}.`} showAr=${ar} /></figure>`;
  }

  /* ── section 4: a correlated nested query is evaluated again for each outer tuple ── */
  function Correlated({ ar }) {
    const [m, setM] = useState(1), [i, ctl] = useSteps(9, 1900), T = D.TABLES(), E = T.EMPLOYEE.rows, P = T.DEPENDENT.rows, cur = i - 1, op = m ? 'NOT EXISTS' : 'EXISTS';
    const res = D.q(`SELECT Fname, Lname FROM EMPLOYEE WHERE ${op} (SELECT * FROM DEPENDENT WHERE Ssn = Essn)`), kept = new Set(res.kept.map(e => e.b[0].i)), cnt = a => P.filter(p => p[0] === E[a][3]).length;
    const steps = Array.from({ length: 9 }, (_, s) => { if (!s) return { en: 'The nested query uses <b>Ssn of the outer row</b>, so it is evaluated once for each employee: 8 times.', ar: 'الـ query اللي جوه بتستخدم <b>الـ Ssn بتاع الصف اللي بره</b>، فبتتنفذ مرة لكل موظف: 8 مرات.' };
      const a = s - 1, n = cnt(a), ok = kept.has(a); return { en: `<b>${E[a][2]}</b>: the nested query finds ${n} dependent${n === 1 ? '' : 's'}, so ${op} is <b>${ok ? 'TRUE' : 'FALSE'}</b>.` + (s === 8 ? ` <b>Result: ${kept.size} employees.</b>` : ''), ar: `الموظف رقم ${s}: اللي جوه رجّعت ${n === 0 ? 'صفر صفوف' : 'صفوف عددها ' + n}، يبقى الشرط <b>${ok ? 'صح' : 'غلط'}</b>.` + (s === 8 ? ` <b>النتيجة ${kept.size} موظفين.</b>` : '') }; });
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} label="Test" items=${['EXISTS', 'NOT EXISTS']} v=${m} set=${j => { setM(j); ctl.go(0); }} />
      <${Sql} lines=${[`WHERE ${op}`, '  (SELECT * FROM DEPENDENT', `   WHERE Ssn = Essn)` ]} on=${j => j === 2 && i > 0} />
      <div className="dbv7-two" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.28fr)' }}>
        <div><p className="dbv7-lab">EMPLOYEE</p><${Tab} cols=${['Lname', '']} rows=${E.map((r, a) => [r[2], a < cur || a === cur ? (kept.has(a) ? '✓' : '✗') : ''])} w="1fr 24px" look=${r => r < 0 ? '' : r === cur ? 'on' : r < cur ? (kept.has(r) ? 'ok' : 'dim') : ''} /></div>
        <div><p className="dbv7-lab">DEPENDENT</p><${Tab} cols=${['Essn', 'Name']} rows=${P.map(p => [p[0], p[1]])} w="1.2fr 1fr" look=${r => r < 0 || cur < 0 ? '' : P[r][0] === E[cur][3] ? 'warn' : 'dim'} />${cur >= 0 && html`<p className="dbv7-lab" style=${{ marginTop: '5px' }}>Ssn = ${E[cur][3]}</p>`}</div></div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 5: the join types on EMPLOYEE E and EMPLOYEE S (employee, supervisor) ── */
  const JT = ['INNER', 'LEFT', 'RIGHT', 'FULL'];
  function OuterJoin({ ar }) {
    const [k, setK] = useState(0), ty = JT[k], R = D.q(`SELECT E.Lname AS e, S.Lname AS s FROM (EMPLOYEE AS E ${k ? ty + ' OUTER' : 'INNER'} JOIN EMPLOYEE AS S ON E.Super_ssn = S.Ssn)`).rows, half = Math.ceil(R.length / 2), both = R.filter(r => r[0] && r[1]).length, l = R.filter(r => r[1] == null).length, r0 = R.filter(r => r[0] == null).length;
    const Half = ({ rows }) => html`<${Tab} cols=${['E', 'S']} rows=${rows} w="1fr 1fr" look=${(r, c) => r < 0 ? '' : rows[r][1] == null ? 'warn' : rows[r][0] == null ? 'on' : ''} />`;
    const en = [`Only the ${both} matching pairs. Borg has no supervisor, so he is missing.`, `All ${both + l} rows of the <b>left</b> table E: the ${both} pairs, and Borg padded with NULL (Q8B).`, `Every row of the <b>right</b> table S appears: the ${both} pairs, and the ${r0} employees who supervise nobody, with NULL for E.`, `Every row of <b>both</b> tables: ${both} pairs + ${l} from the left + ${r0} from the right = ${R.length}.`][k];
    const a = [`الأزواج المتطابقة بس، وعددها ${both}. ومفيش Borg لأن ملوش مشرف.`, `كل صفوف الجدول <b>الشمال</b> وعددها ${both + l}: الأزواج، ومعاهم Borg وقدامه NULL.`, `كل صفوف الجدول <b>اليمين</b> لازم تظهر: الأزواج، ومعاهم ${r0} موظفين مش مشرفين على حد وقدامهم NULL.`, `كل صفوف <b>الجدولين</b>: ${both} أزواج، و ${l} من الشمال، و ${r0} من اليمين، يعني ${R.length}.`][k];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} label="Join type" items=${JT} v=${k} set=${setK} />
      <${Sql} lines=${['FROM (EMPLOYEE AS E', `  ${k ? ty + ' OUTER' : 'INNER'} JOIN EMPLOYEE AS S`, '  ON E.Super_ssn = S.Ssn)']} on=${j => j === 1} />
      <p className="dbv7-lab">${R.length} rows <span>(E = employee, S = supervisor)</span></p>
      <div className="dbv7-two" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', minHeight: '152px' }}><${Half} rows=${R.slice(0, half)} /><${Half} rows=${R.slice(half)} /></div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} /></figure>`;
  }

  /* ── section 7: GROUP BY makes piles, the functions summarize each pile, HAVING chooses piles ── */
  const GA = ['Dno', 'Sex', 'Super_ssn'];
  function GroupPiles({ ar }) {
    const [g, setG] = useState(0), [i, ctl] = useSteps(4, 2600), G = GA[g], T = D.TABLES().EMPLOYEE, all = D.q(`SELECT ${G}, COUNT(*), AVG(Salary) FROM EMPLOYEE GROUP BY ${G} ORDER BY ${G}`), keep = D.q(`SELECT ${G} FROM EMPLOYEE GROUP BY ${G} HAVING COUNT(*) > 2`).rows.map(r => r[0]), gi = T.cols.indexOf(G);
    const steps = [
      { en: '<b>FROM</b>: the 8 employees, one list.', ar: 'الـ <b>FROM</b>: الـ 8 موظفين في قايمة واحدة.' },
      { en: `<b>GROUP BY ${G}</b>: rows with the same ${G} go in one pile, ${all.rows.length} piles.${g === 2 ? ' NULL gets a pile of its own.' : ''}`, ar: `الـ <b>GROUP BY</b>: الصفوف اللي ليها نفس القيمة بتبقى كومة واحدة، يعني ${all.rows.length} كومات.${g === 2 ? ' والـ NULL ليها كومة لوحدها.' : ''}` },
      { en: '<b>COUNT(*)</b> and <b>AVG(Salary)</b> are applied to each pile independently: one result row for each pile.', ar: 'الـ <b>COUNT</b> والـ <b>AVG</b> بيتحسبوا لكل كومة لوحدها: صف واحد في النتيجة لكل كومة.' },
      { en: `<b>HAVING COUNT(*) &gt; 2</b> looks at whole piles: ${keep.length} of ${all.rows.length} stay${keep.length === 1 ? 's' : ''}.`, ar: `الـ <b>HAVING</b> بتبص على الكومة كلها: اللي فيها أكتر من 2 بس بتفضل، وعددهم ${keep.length}.` }];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} label="Grouping attribute" items=${GA.map(x => 'by ' + x)} v=${g} set=${j => { setG(j); ctl.go(Math.max(1, i)); }} />
      <div style=${{ minHeight: g === 2 ? '222px' : '196px' }}>${i === 0 ? html`<${Tab} cols=${['Lname', G, 'Salary']} rows=${T.rows.map(r => [r[2], r[gi], r[7]])} w="1fr 1.1fr .8fr" look=${(r, c) => c === 1 ? 'on' : ''} />`
        : html`<div className="dbv7-pl" style=${{ gridTemplateColumns: `repeat(${g ? 2 : 3}, minmax(0,1fr))` }}>${all.rows.map(([v, n, avg]) => html`<div key=${sv(v)} className=${i === 3 ? (keep.includes(v) ? 'dbv7-keep' : 'dbv7-gone') : ''}><p>${g === 2 ? sv(v) : G + ' ' + v}</p>${T.rows.filter(r => r[gi] === v).map(r => html`<i key=${r[2]}><span>${r[2]}</span>${g ? html`<span>${r[7]}</span>` : ''}</i>`)}${i >= 2 && html`<p className="dbv7-sum">COUNT ${n}</p><p className="dbv7-sum">AVG ${Math.round(avg * 100) / 100}</p>`}</div>`)}</div>`}</div></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: which clause sees which rows. Three queries: all six clauses, the classic mistake, and its correction ── */
  const CO = [
    { tab: 'Six clauses', q: ['SELECT Dno, COUNT(*)', 'FROM EMPLOYEE', 'WHERE Salary > 25000', 'GROUP BY Dno', 'HAVING COUNT(*) > 1', 'ORDER BY Dno;'], on: [[1], [2], [3], [4], [0, 5]] },
    { tab: 'The mistake', q: ['SELECT Dno, COUNT(*)', 'FROM EMPLOYEE', 'WHERE Salary > 40000', 'GROUP BY Dno', 'HAVING COUNT(*) > 2;'], on: [[1], [2], [3], [4], [0]] },
    { tab: 'Corrected', q: ['SELECT Dno, COUNT(*)', 'FROM EMPLOYEE', 'WHERE Salary > 40000 AND Dno IN', '  (SELECT Dno FROM EMPLOYEE', '   GROUP BY Dno', '   HAVING COUNT(*) > 2)', 'GROUP BY Dno;'], on: [[1], [2, 3, 4, 5], [6], [], [0]] }];
  function ClauseOrder({ ar }) {
    const [m, setM] = useState(0), [i, ctl] = useSteps(5, 2600), Q = CO[m], T = D.TABLES().EMPLOYEE, r = D.q(Q.q.join(' ')), kept = new Set(r.kept.map(e => e.b[0].i)), groups = r.groups.map(g => [T.rows[g[0].b[0].i][9], g.length]).sort((a, b) => a[0] - b[0]), out = r.rows, big = D.q('SELECT Dno FROM EMPLOYEE GROUP BY Dno HAVING COUNT(*) > 2').rows.map(x => x[0]).sort();
    const order = [...T.rows.keys()].sort((a, b) => T.rows[a][9] - T.rows[b][9] || a - b), gs = groups.map(([d, n]) => `${d} (${n})`).join(', '), fin = out.length ? out.map(x => `(${x.join(', ')})`).join(' ') : 'no rows';
    const S = [
      { en: '<b>FROM</b>: start with all 8 rows of EMPLOYEE.', ar: 'الـ <b>FROM</b>: نبدأ بكل صفوف الموظفين، 8 صفوف.' },
      m === 2 ? { en: `<b>WHERE</b>: the nested query counts the <b>whole</b> departments first and gives ${big.join(' and ')}. Then a row needs Salary &gt; 40000 and one of these departments: ${kept.size} row stays.`, ar: `الـ <b>WHERE</b>: الـ query اللي جوه عدّت <b>الأقسام كاملة</b> الأول وطلّعت ${big.join(' و ')}. وبعدها الصف محتاج المرتب والقسم: فضل صف ${kept.size}.` } : { en: `<b>WHERE</b> is executed first, on single rows: ${kept.size} stay.` + (m === 1 ? ' The others are lost for the count!' : ''), ar: `الـ <b>WHERE</b> بتشتغل الأول على الصفوف: فضل ${kept.size}.` + (m === 1 ? ' والباقي ضاع من العد!' : '') },
      { en: `<b>GROUP BY</b> makes piles of what is left. Department (rows): <b>${gs}</b>.`, ar: `الـ <b>GROUP BY</b> بتعمل كومات من اللي فضل. القسم وعدد صفوفه: ${L(gs)}.` },
      m === 2 ? { en: 'There is no outer HAVING: the size of the department was checked inside the nested query.', ar: 'مفيش HAVING بره: حجم القسم اتشاف خلاص جوه الـ nested query.' } : { en: m ? '<b>HAVING</b> counts only the well-paid rows that are left. No pile has more than 2: <b>everything is lost</b>.' : '<b>HAVING</b> looks at the piles: only the pile with more than one row stays.', ar: m ? 'الـ <b>HAVING</b> بتعد أصحاب المرتبات العالية بس. مفيش كومة فيها أكتر من 2: <b>كله راح</b>.' : 'الـ <b>HAVING</b> بتبص على الكومات: اللي فيها أكتر من صف بس بتفضل.' },
      { en: `<b>SELECT</b>${m ? '' : ', then <b>ORDER BY</b>'}. Result: <b>${fin}</b>.` + (m === 1 ? ' Department 4 has 3 employees and one of them earns more than 40000, so the answer is wrong.' : m === 2 ? ' Wallace is the one, in a department of 3.' : ''), ar: `الـ <b>SELECT</b>${m ? '' : ' وبعدها <b>ORDER BY</b>'}. ${out.length ? `النتيجة ${L(fin)}.` : 'النتيجة <b>ولا صف</b>.'}` + (m === 1 ? ' وده غلط: قسم 4 فيه 3 موظفين وواحدة منهم مرتبها فوق 40000.' : m === 2 ? ' والواحدة دي Wallace.' : '') }];
    const look = x => { if (x < 0 || i === 0) return ''; const id = order[x]; if (!kept.has(id)) return 'dim'; const d = T.rows[id][9]; if (i >= 3 && !out.some(o => o[0] === d)) return 'no'; return i === 1 ? 'ok' : d === 5 ? 'on' : d === 4 ? 'warn' : 'ok'; };
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} label="Query" items=${CO.map(x => x.tab)} v=${m} set=${j => { setM(j); ctl.go(0); }} />
      <${Sql} lines=${Q.q} on=${j => Q.on[i].includes(j)} />
      <div className="dbv7-two" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>${[0, 4].map(h => html`<${Tab} key=${h} cols=${['Lname', 'Salary', 'Dno']} rows=${order.slice(h, h + 4).map(x => [T.rows[x][2], T.rows[x][7], T.rows[x][9]])} w="1.3fr 1fr 32px" look=${r => r < 0 ? '' : look(h + r)} />`)}</div></div></div>
      <${Cap} ...${S[i]} showAr=${ar} /><${Bar} steps=${S} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 10: a view is computed from the base tables each time; a copy made with INSERT ... SELECT is not ── */
  const VQ = 'SELECT Dname, COUNT(*), SUM(Salary) FROM DEPARTMENT, EMPLOYEE WHERE Dnumber = Dno GROUP BY Dname ORDER BY Dname';
  const VA = [['Raise Dno 5', 'UPDATE EMPLOYEE SET Salary = Salary * 1.1 WHERE Dno = 5', 'UPDATE: 10 percent more for department 5.', 'أمر UPDATE: زيادة 10% لقسم 5.'], ['Hire in Dno 1', "INSERT INTO EMPLOYEE (Fname, Lname, Ssn, Salary, Dno) VALUES ('Sara', 'Adel', '111222333', 30000, 1)", 'INSERT: Sara Adel (our example) joins department 1.', 'أمر INSERT: موظفة جديدة (مثال من عندنا) في قسم 1.'], ['Delete Smith', "DELETE FROM EMPLOYEE WHERE Lname = 'Smith'", 'DELETE: Smith leaves department 5.', 'أمر DELETE: الموظف Smith ساب قسم 5.']];
  function ViewWindow({ ar }) {
    const T0 = D.TABLES(), old = D.q(VQ, T0).rows, [st, setS] = useState({ rows: null, done: [], copy: old, last: -1 }), db = D.TABLES(); if (st.rows) db.EMPLOYEE.rows = st.rows;
    const view = D.q(VQ, db).rows, same = JSON.stringify(view) === JSON.stringify(st.copy), short = r => [r[0].replace('Administration', 'Admin.').replace('Headquarters', 'Headq.'), r[1], r[2]];
    const act = j => { const d = D.TABLES(); d.EMPLOYEE.rows = db.EMPLOYEE.rows.slice(); D.make(d).run(VA[j][1]); setS({ rows: d.EMPLOYEE.rows, done: st.done.concat(j), copy: st.copy, last: j }); };
    const W3 = '1.2fr 20px 1.1fr', H = ['Dept', 'No', 'Total'];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv7-w" dir="ltr">
      <${Tabs} label="Change EMPLOYEE" items=${VA.map(v => v[0])} v=${st.last} off=${j => st.done.includes(j)} set=${act} />
      <p className="dbv7-lab">EMPLOYEE <span>(base table, stored)</span></p>
      <div className="dbv7-two" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>${[0, 1].map(h => { const R = db.EMPLOYEE.rows, n = Math.ceil(R.length / 2), part = h ? R.slice(n) : R.slice(0, n); return html`<${Tab} key=${h} cols=${['Lname', 'Sal.', 'D']} rows=${part.map(r => [r[2], r[7], r[9]])} w="1.35fr 1.1fr 18px" look=${r => r >= 0 && ((st.last === 0 && part[r][9] === 5) || (st.last === 1 && part[r][2] === 'Adel')) ? 'on' : ''} />`; })}</div>
      <div className="dbv7-two" style=${{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', marginTop: '8px' }}><div><p className="dbv7-lab">DEPT_INFO <span>(view)</span></p><${Tab} cols=${H} rows=${view.map(short)} w=${W3} look=${(r, c) => r >= 0 && view[r][c] !== st.copy[r][c] ? 'ok' : ''} /></div>
        <div><p className="dbv7-lab">A copy <span>(stored table)</span></p><${Tab} cols=${H} rows=${st.copy.map(short)} w=${W3} look=${(r, c) => r >= 0 && view[r][c] !== st.copy[r][c] ? 'no' : ''} /></div></div></div></div>
      <${Cap} en=${(st.last < 0 ? 'Change the base table with a button above.' : VA[st.last][2]) + (same ? ' The view and the copy are equal now.' : ' The <b>view</b> shows it by itself; the <b>copy</b> is outdated (red).')} ar=${(st.last < 0 ? 'غيّر الجدول الأصلي بزرار من اللي فوق.' : VA[st.last][3]) + (same ? ' والـ view والنسخة دلوقتي زي بعض.' : ' الـ <b>view</b> اتحدث لوحده، والـ <b>نسخة</b> بقت قديمة (الأحمر).')} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" disabled=${same} onClick=${() => setS(Object.assign({}, st, { copy: view }))}>Reload the copy</button><button className="fig-btn" onClick=${() => setS({ rows: null, done: [], copy: old, last: -1 })}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = window.FIGS || {};
  Object.assign(window.FIGS, { 'db-null-logic': NullLogic, 'db-any-all': AnyAll, 'db-correlated': Correlated, 'db-outer-join': OuterJoin, 'db-group-piles': GroupPiles, 'db-clause-order': ClauseOrder, 'db-view-window': ViewWindow });
})();

/* ── part L8 ── */
/* ── part L8 ── */
// Database visuals, Lecture 8 (Java and JDBC): the path of a call through the four components, find the mistake in the connection code, the url taken apart,
// the buttons that build the SQL text, the ResultSet cursor filling a JTable, joined text against PreparedStatement, and moving in a scrollable ResultSet.
// Everything comes from the lecture's notes; the small tables and field values are examples. The SQL texts and results are computed here from the values.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.dbv8-w{ max-width:460px; margin:0 auto; color:var(--ink); font-variant-ligatures:none; }
.dbv8-tabs{ display:flex; gap:5px; margin:0 0 8px; }
.dbv8-tabs button{ flex:1 1 0; min-width:0; font:700 .8rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv8-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv8-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.dbv8-code{ font:500 .8rem/1.45 var(--mono); background:var(--paper); border:1px solid var(--line); border-radius:8px; padding:5px 0; margin:0 0 8px; white-space:pre; overflow:hidden; }
.dbv8-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.45em; } .dbv8-code > div.dbv8-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.dbv8-lay{ border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 9px; display:grid; grid-template-columns:auto minmax(0,1fr); gap:8px; align-items:center; min-height:36px; opacity:.62; transition:opacity .3s, border-color .3s, background .3s; }
.dbv8-lay b{ font:800 .86rem/1.15 var(--body); } .dbv8-lay span{ font:500 .75rem/1.2 var(--body); color:var(--graphite); text-align:right; }
.dbv8-lay.dbv8-on{ opacity:1; border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .dbv8-lay.dbv8-on span{ color:var(--ink); }
.dbv8-lay.dbv8-bad{ opacity:1; border-color:var(--pen); background:color-mix(in srgb, var(--pen) 15%, var(--paper)); }
.dbv8-arr{ text-align:center; font:800 .8rem/14px var(--body); height:14px; color:var(--faint); } .dbv8-arr.dbv8-on{ color:var(--fig-k); }
.dbv8-msg{ margin:8px 0 0; border-radius:8px; border:1.5px dashed var(--fig-k); background:var(--paper); padding:5px 8px; font:600 .8rem/1.35 var(--mono); min-height:46px; overflow-wrap:anywhere; } .dbv8-msg small{ display:block; font:700 .75rem/1.25 var(--body); color:var(--graphite); }
.dbv8-url{ display:grid; gap:5px; } .dbv8-url button{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:7px; align-items:center; text-align:left; min-height:38px; padding:4px 8px; border-radius:9px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; font:600 .82rem/1.25 var(--mono); overflow-wrap:anywhere; }
.dbv8-url i{ font:800 .78rem/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--paper-2); color:var(--ink); }
.dbv8-url button.dbv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); } .dbv8-url button.dbv8-on i{ background:var(--fig-s); color:#fff; }
.dbv8-one{ font:600 .8rem/1.5 var(--mono); border-radius:8px; background:var(--paper); border:1px solid var(--line); padding:6px 8px; margin:0 0 8px; overflow-wrap:anywhere; min-height:3em; } .dbv8-one span{ border-radius:4px; } .dbv8-one span.dbv8-on{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); box-shadow:0 0 0 1.5px var(--fig-k); }
.dbv8-one .dbv8-v{ color:var(--fig-k); font-weight:800; }
.dbv8-fix{ display:grid; gap:2px; } .dbv8-fix button{ font:500 .79rem/1.3 var(--mono); font-variant-ligatures:none; text-align:left; white-space:pre; overflow:hidden; min-height:25px; padding:2px 6px; border-radius:6px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv8-fix button.dbv8-ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 14%, var(--paper)); font-weight:700; } .dbv8-fix button.dbv8-fine{ opacity:.6; }
.dbv8-form{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:6px; margin:0 0 8px; } .dbv8-form div{ border:1.5px solid var(--line); border-radius:7px; background:var(--paper); padding:4px 7px; font:700 .84rem/1.25 var(--mono); white-space:nowrap; overflow:hidden; } .dbv8-form small{ display:block; font:600 .74rem/1.2 var(--body); color:var(--graphite); } .dbv8-form div.dbv8-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.dbv8-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; } .dbv8-tb > span{ font:600 .8rem/1.2 var(--mono); padding:3px 6px; border-top:1px solid var(--line); background:var(--paper); min-width:0; min-height:22px; white-space:nowrap; overflow:hidden; }
.dbv8-tb > span.dbv8-h{ border-top:0; font-weight:800; background:var(--paper-2); } .dbv8-tb > span.dbv8-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); font-weight:800; } .dbv8-tb > span.dbv8-new{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); } .dbv8-tb > span.dbv8-del{ color:var(--pen); text-decoration:line-through; background:color-mix(in srgb, var(--pen) 10%, var(--paper)); }
.dbv8-out{ border:1.5px solid var(--graphite); border-radius:8px; background:var(--paper-2); padding:4px 8px; margin:8px 0 0; font:600 .8rem/1.35 var(--mono); min-height:42px; } .dbv8-out small{ display:block; font:700 .74rem/1.2 var(--body); color:var(--graphite); }
.dbv8-two{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:8px; } .dbv8-two small.dbv8-t{ display:block; font:700 .76rem/1.3 var(--body); color:var(--graphite); margin:0 0 3px; }
.dbv8-cur{ display:grid; gap:3px; } .dbv8-cur div{ display:grid; grid-template-columns:17px minmax(0,1fr); align-items:center; font:600 .8rem/1.2 var(--mono); } .dbv8-cur div i{ color:var(--fig-k); font:800 .9rem/1 var(--body); }
.dbv8-cur div span{ border:1.5px solid var(--line); border-radius:6px; background:var(--paper); padding:4px 6px; white-space:nowrap; } .dbv8-cur div.dbv8-ghost span{ border-style:dashed; color:var(--graphite); background:none; font-family:var(--body); font-size:.76rem; } .dbv8-cur div.dbv8-on span{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 22%, var(--paper)); }
.dbv8-nums{ display:flex; flex-wrap:wrap; gap:5px 12px; justify-content:center; align-items:center; margin:0 0 8px; font:700 .8rem/1.2 var(--mono); } .dbv8-nums button{ width:30px; height:30px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 1rem/1 var(--body); cursor:pointer; padding:0; margin:0 3px; } .dbv8-nums button:disabled{ opacity:.35; }
.dbv8-track{ display:grid; grid-template-columns:repeat(12, minmax(0,1fr)); gap:3px; margin:0 0 9px; } .dbv8-track span{ font:700 .78rem/30px var(--mono); text-align:center; border:1.5px solid var(--line); border-radius:6px; background:var(--paper); height:32px; } .dbv8-track span.dbv8-ghost{ border-style:dashed; background:none; } .dbv8-track span.dbv8-on{ background:var(--fig-s); color:#fff; border-color:transparent; }
.dbv8-btns{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; } .dbv8-btns button{ font:600 .82rem/1.1 var(--mono); min-height:36px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .dbv8-btns button:hover{ border-color:var(--fig-k); }
`;
  if (!document.getElementById('dbv8-css')) { const s = document.createElement('style'); s.id = 'dbv8-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const c = s => `<code dir="ltr">${esc(s)}</code>`, b = s => `<bdi dir="ltr">${esc(s)}</bdi>`;
  // steps whose number may change with the inputs
  function useRun(n, ms = 1900) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="dbv8-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;
  // the frame of the stepped visuals: S = steps with en / ar captions
  const Frame = ({ S, i, ctl, ar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="dbv8-w" dir="ltr">${children}</div></div>
    <${Cap} en=${S[i].en} ar=${S[i].ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  const Tabs = ({ list, i, set, label }) => html`<div className="dbv8-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, on = [] }) => html`<div className="dbv8-code">${lines.map((l, j) => html`<div key=${j} className=${on.includes(j) ? 'dbv8-on' : ''}>${l}</div>`)}</div>`;
  // rows: [cells, class]
  const Table = ({ cols, head, rows }) => html`<div className="dbv8-tb" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${'h' + j} className="dbv8-h">${h}</span>`)}${rows.map(([r, k], q) => r.map((x, j) => html`<span key=${q + '-' + j} className=${k || ''}>${x}</span>`))}</div>`;
  const Out = ({ lines }) => html`<div className="dbv8-out"><small>Output window</small>${lines.length ? lines.map((x, j) => html`<div key=${j}>${x}</div>`) : ' '}</div>`;

  /* ── section 1: the path of a call through the four components ── */
  const LAY = [['Application', 'our Java program'], ['Driver manager', 'loads the driver'], ['Driver', 'sqljdbc4.jar, translates'], ['Data source', 'SQL Server']];
  const INS = "insert into Employee values (12,'Mona',5000)";
  // [layer, message, en, ar, bad]
  const PATHS = [
    ['Connect', [[0, 'getConnection(url, username, password)', 'The <b>application</b> asks for a connection.', 'الـ <b>application</b> بيطلب connection.'],
      [1, 'jdbc:sqlserver: who understands this?', 'The <b>driver manager</b> finds and loads the driver that knows this url.', 'الـ <b>driver manager</b> بيدور على الـ driver اللي بيفهم الـ url ده ويحمّله.'],
      [2, 'open a session with localhost', 'The <b>driver</b> connects to the data source.', 'الـ <b>driver</b> هو اللي بيوصل للـ data source.'],
      [3, 'login ahmed: accepted', 'The <b>data source</b> checks the username and the password.', 'الـ <b>data source</b> بيراجع اليوزر والباسورد.'],
      [2, 'here is your Connection object', 'The answer comes back through the driver.', 'الرد بيرجع عن طريق الـ driver.'],
      [0, 'CONNECTED', 'The program keeps the object in <code>con</code> and prints CONNECTED.', 'البرنامج بيحط الـ object في <code>con</code> ويطبع CONNECTED.']]],
    ['Insert', [[0, 'stmt.execute("insert into Employee ...")', 'A button was pressed: the <b>application</b> submits an SQL statement.', 'حد داس على الزرار، والـ <b>application</b> بعت SQL statement.'],
      [1, 'the driver is already loaded', 'The <b>driver manager</b> did its work when we connected, so the call goes to that driver.', 'الـ <b>driver manager</b> خلص شغله وقت الاتصال، فالطلب بيروح للـ driver ده على طول.'],
      [2, INS, 'The <b>driver</b> translates the call and transmits the request.', 'الـ <b>driver</b> بيترجم الطلب ويبعته.'],
      [3, '1 row added to Employee', 'Only the <b>data source</b> processes the SQL.', 'اللي بينفذ الـ SQL فعلًا هو الـ <b>data source</b> بس.'],
      [2, 'result: 1 row affected', 'The driver returns the result to Java.', 'الـ driver بيرجّع النتيجة للـ Java.'],
      [0, 'return true;', 'No exception happened, so the function returns <b>true</b>.', 'مفيش exception، فالدالة رجعت <b>true</b>.']]],
    ['Wrong password', [[0, 'getConnection(url, "ahmed", "abc")', 'The same call, with a <b>wrong password</b>.', 'نفس الطلب، بس <b>الباسورد غلط</b>.'],
      [1, 'jdbc:sqlserver: found the driver', 'The driver manager has no problem with the url.', 'الـ driver manager معندوش مشكلة مع الـ url.'],
      [2, 'open a session with localhost', 'The driver transmits the request.', 'الـ driver بيبعت الطلب.'],
      [3, 'login failed, with an error code', 'The data source <b>refuses</b> and sends its own error code.', 'الـ data source <b>رفض</b> وبعت كود الخطأ بتاعه.', 1],
      [2, 'SQLException', 'The <b>driver translates the error</b> into a Java exception.', 'الـ <b>driver بيترجم الخطأ</b> لـ exception تفهمه الـ Java.', 1],
      [0, 'ERROR Connection', 'The catch block prints the message.', 'الـ catch هي اللي بتطبع الرسالة.', 1]]],
    ['No jar', [[0, 'getConnection(url, username, password)', 'The code is right, but <b>sqljdbc4.jar</b> was not added to Libraries.', 'الكود سليم، بس ملف <b>sqljdbc4.jar</b> مش مضاف في الـ Libraries.'],
      [1, 'No suitable driver found', 'The driver manager finds <b>no driver</b> for this url.', 'الـ driver manager <b>مش لاقي driver</b> للـ url ده.', 1],
      [0, 'ERROR Connection', 'The request never left Java: SQL Server did not hear about it. (The program still <b>compiles</b>.)', 'الطلب ما خرجش من الـ Java أصلًا، والـ SQL Server ما عرفش حاجة. (والبرنامج برضه بيعمل <b>compile</b>.)', 1]]]];
  function JdbcPath({ ar }) {
    const [k, setK] = useState(0), S = PATHS[k][1].map(x => ({ at: x[0], m: x[1], en: x[2], ar: x[3], bad: x[4] })), [i, ctl] = useRun(S.length, 2300), st = S[i], pv = i ? S[i - 1].at : -1;
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${PATHS.map(x => x[0])} i=${k} set=${x => { setK(x); ctl.reset(); }} label="What the program does" />
      ${LAY.map((l, j) => html`<${React.Fragment} key=${j}>${j > 0 && html`<div className=${cx('dbv8-arr', Math.max(pv, st.at) >= j && Math.min(pv, st.at) < j && pv >= 0 && 'dbv8-on')}>${pv > st.at ? '▲' : '▼'}</div>`}<div className=${cx('dbv8-lay', st.at === j && (st.bad ? 'dbv8-bad' : 'dbv8-on'))}><b>${j + 1}. ${l[0]}</b><span>${l[1]}</span></div></${React.Fragment}>`)}
      <div className="dbv8-msg"><small>${LAY[st.at][0]}</small>${st.m}</div></${Frame}>`;
  }

  /* ── section 4: tap the five mistakes in the connection code (each one compiled and run with the mistake) ── */
  // [wrong or fine line, right line, en, ar]
  const FX = [
    ['import java.sql.Driver;', 'import java.sql.DriverManager;', '<b>Wrong class.</b> The code uses DriverManager, so it does not compile without this import.', 'الـ <b>class غلط</b>. الكود بيستخدم DriverManager، ومن غير الـ import ده مش هيعمل compile.'],
    ['public static Connection con;'], ['try {'], [' String url ='],
    ['  "jdbc:sqlserver:/localhost;"', '  "jdbc:sqlserver://localhost;"', '<b>Two slashes</b> after jdbc:sqlserver: are needed. This one compiles, then prints ERROR Connection.', 'لازم <b>شرطتين</b> بعد اسم البروتوكول. دي بتعمل compile عادي وبعدين تطبع ERROR Connection.'],
    ['  + "databaseName=Company";'], [' String username = "ahmed";'],
    [" String password = 'abas';", ' String password = "abas";', 'A Java String takes <b>double quotes</b>. Single quotes are for one char, so it does not compile.', 'الـ String في Java بـ <b>double quotes</b>. الـ single لحرف واحد بس، فمش هيعمل compile.'],
    [' con = DriverManager'],
    ['  .getConnection(username, url,', '  .getConnection(url, username,', 'The order is <b>url, username, password</b>. All three are Strings, so it compiles, then prints ERROR Connection.', 'الترتيب: <b>الـ url ثم اليوزر ثم الباسورد</b>. التلاتة String فبيعمل compile، وبعدين يطبع ERROR Connection.'],
    ['      password);'],
    ['} catch (e) {', '} catch (Exception e) {', 'catch needs the <b>type</b> of the exception too. It does not compile.', 'الـ catch محتاجة <b>نوع</b> الـ exception كمان، ومن غيره مش هيعمل compile.']];
  function FixConn({ ar }) {
    const [got, setGot] = useState([]), [last, setLast] = useState(-1), all = FX.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => FX[j][1]).length, L = FX[last];
    const done = n === all.length, cap = !L && !done ? ['This code should print CONNECTED. <b>Five</b> lines are wrong. Tap them.', 'الكود ده المفروض يطبع CONNECTED. فيه <b>خمس</b> سطور غلط، اضغط عليهم.']
      : [(L && L[2] || (L ? 'This line is right.' : '')) + (done ? ' <b>All five are fixed.</b>' : ''), (L && L[3] || (L ? 'السطر ده سليم.' : '')) + (done ? ' <b>كده الخمسة اتصلحوا.</b>' : '')];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv8-w" dir="ltr"><div className="dbv8-fix">${FX.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'dbv8-ok' : 'dbv8-fine') : ''} aria-label=${'Line ' + (j + 1) + ': ' + x[0]} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /><div className="fig-bar"><span className="dbv8-n">${n} / 5 fixed</span><span className="grow"></span><button className="fig-btn" onClick=${() => { setGot(all); setLast(-1); }}>Show all</button><button className="fig-btn" onClick=${() => { setGot([]); setLast(-1); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 5: the connection url taken apart ── */
  const URLS = [
    ['Exam', [['jdbc:sqlserver://', 'The <b>protocol</b> responsible for communicating with SQL Server. Two slashes.', 'الـ <b>protocol</b> المسؤول عن التواصل مع SQL Server. ومعاه شرطتين.'],
      ['localhost;', 'The SQL Server is on <b>this same computer</b>. A semicolon ends the part.', 'الـ SQL Server على <b>نفس الجهاز</b>. والـ semicolon بيقفل الجزء.'],
      ['databaseName=Company', 'The database we want to use. <b>This is the only part of the url that changes</b> from exam to exam.', 'الـ database اللي هنشتغل عليها. <b>ده الجزء الوحيد في الـ url اللي بيتغير</b> من امتحان لامتحان.']]],
    ['Lab 4', [['jdbc:sqlserver://', 'The <b>protocol</b> responsible for communicating with SQL Server.', 'الـ <b>protocol</b> المسؤول عن التواصل مع SQL Server.'],
      ['localhost', 'The SQL Server is on <b>this same computer</b>.', 'الـ SQL Server على <b>نفس الجهاز</b>.'],
      [':1433;', 'The <b>port number</b> of SQL Server: it identifies the process that the message is forwarded to.', 'الـ <b>port number</b> بتاع SQL Server: بيحدد الرسالة تروح لأنهي process.'],
      ['databaseName=moderndb;', 'The <b>database</b> we want to use.', 'الـ <b>database</b> اللي هنشتغل عليها.'],
      ['integratedSecurity=false', '<b>false</b>: an SQL Server username and password are needed. <b>true</b>: the Windows user is used instead ‡.', 'القيمة <b>false</b>: لازم يوزر وباسورد. والقيمة <b>true</b>: بيستخدم يوزر الـ Windows ‡.']]],
    ['Oracle', [['jdbc:', 'Every JDBC url starts with <b>jdbc</b>.', 'كل url في JDBC بيبدأ بكلمة <b>jdbc</b>.'],
      ['oracle:', 'The <b>subprotocol</b>: which kind of DBMS, so which driver.', 'الـ <b>subprotocol</b>: نوع الـ DBMS، يعني أنهي driver.'],
      ['www.bookstore.com:3083', 'The <b>other parameters</b>: here the server and its port.', 'الـ <b>otherParameters</b>: هنا السيرفر والـ port بتاعه.']]]];
  function Url({ ar }) {
    const [k, setK] = useState(0), P = URLS[k][1], S = P.map(x => ({ en: x[1], ar: x[2] })), [i, ctl] = useRun(S.length, 2600);
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${URLS.map(x => x[0])} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Which url" />
      <div className="dbv8-one">${P.map((x, j) => html`<${React.Fragment} key=${j}><span className=${j === i ? 'dbv8-on' : ''}>${x[0]}</span><wbr /></${React.Fragment}>`)}</div>
      <div className="dbv8-url">${P.map((x, j) => html`<button key=${j} className=${j === i ? 'dbv8-on' : ''} aria-pressed=${String(j === i)} onClick=${() => ctl.go(j)}><i>${j + 1}</i>${x[0]}</button>`)}</div></${Frame}>`;
  }

  /* ── section 9: the buttons of credit_db join fixed text and field values ── */
  const VALS = [['normal', '12', 'Mona', '5000'], ['id E5', 'E5', 'Mona', '5000'], ['salary abc', '12', 'Mona', 'abc'], ["O'Neil", '12', "O'Neil", '5000']];
  const BTN = [
    ['insert', 'Inserted', (d, n, s) => [['insert into Employee values ('], [d, 'id'], [",'"], [n, 'name'], ["',"], [s, 'salary'], [')']]],
    ['update', 'Updated', (d, n, s) => [["update Employee set name ='"], [n, 'name'], ["', salary="], [s, 'salary'], [' where id ='], [d, 'id']]],
    ['delete', 'Deleted', d => [['delete from Employee where id = '], [d, 'id']]]];
  const isNum = s => /^\d+$/.test(s);
  function SqlText({ ar }) {
    const [k, setK] = useState(0), [v, setV] = useState(0), [, d, n, s] = VALS[v], [act, word, make] = BTN[k], ps = make(d, n, s), S = [];
    const base = [['10', 'Ali', '4000'], ['11', 'Sara', '6000']].concat(k ? [['12', 'Mona', '4500']] : []), before = base.map(r => [r]);
    let txt = [], stop = false;
    for (const [x, f] of ps) {
      if (f === 'salary' && !isNum(x)) { S.push({ f, txt, rows: before, out: ['NumberFormatException'], en: '<code>Integer.parseInt("abc")</code> fails: abc is not a number. The exception comes <b>before any SQL is sent</b>.', ar: `الـ ${c('Integer.parseInt()')} فشلت لأن abc مش رقم. الـ exception حصل <b>قبل ما أي SQL يتبعت</b>.` }); stop = true; break; }
      txt = txt.concat([[x, f]]);
      S.push({ f, txt, rows: before, out: [], en: f ? `The value of the field <b>${f}</b> is joined: ${c(x)}.` : `Fixed text of the program: ${c(x)}.`, ar: f ? `قيمة خانة <b>${f}</b> اتلزقت: ${c(x)}.` : `كلام ثابت من البرنامج: ${c(x)}.` });
    }
    if (!stop) {
      const usesName = ps.some(p => p[1] === 'name'), bad = !isNum(d) ? 'id' : usesName && n.includes("'") ? 'name' : null;
      if (bad) { const err = ['(error message)'];
        S.push({ txt, rows: before, out: err, bad: 1, en: bad === 'id' ? 'SQL Server refuses: without quotes, <b>E5</b> looks like a column name. Text needs single quotes ‡.' : "SQL Server refuses: the quote inside <b>O'Neil</b> ends the text too early.", ar: bad === 'id' ? 'الـ SQL Server رفض: من غير quotes كلمة <b>E5</b> شكلها اسم عمود. النص محتاج single quotes ‡.' : `الـ SQL Server رفض: علامة الـ quote اللي جوه ${b("O'Neil")} قفلت النص بدري.` });
        S.push({ txt, rows: before, out: err.concat(word), bad: 1, en: `The table did not change, but the button still prints <b>${word}</b>: it ignores the returned false ‡.`, ar: `الجدول ما اتغيرش، بس الزرار طبع <b>${word}</b> برضه، لأنه مش بيبص على الـ false اللي رجعت ‡.` });
      } else {
        const rows = k === 0 ? before.concat([[[d, n, s], 'dbv8-new']]) : base.map(r => r[0] !== d ? [r] : k === 1 ? [[d, n, s], 'dbv8-new'] : [r, 'dbv8-del']);
        S.push({ txt, rows, out: [], en: `SQL Server runs it: ${k === 0 ? 'one new row' : k === 1 ? 'the row with id 12 changed' : 'the row with id 12 is gone'}.`, ar: `الـ SQL Server نفذها: ${k === 0 ? 'صف جديد' : k === 1 ? 'الصف رقم 12 اتعدل' : 'الصف رقم 12 اتمسح'}.` });
        S.push({ txt, rows, out: [word], en: `Then the program prints <b>${word}</b>.${k === 2 && v > 1 ? ' delete reads only the id, so the bad field did no harm.' : ''}`, ar: `وبعدها البرنامج طبع <b>${word}</b>.${k === 2 && v > 1 ? ' الـ delete بتقرا الـ id بس، فالخانة الغلط ما أثرتش.' : ''}` });
      }
    }
    const [i, ctl] = useRun(S.length, 1500), st = S[i], pick = f => x => { f(x); ctl.reset(); };
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${BTN.map(x => x[0])} i=${k} set=${pick(setK)} label="Button" /><${Tabs} list=${VALS.map(x => x[0])} i=${v} set=${pick(setV)} label="Values in the fields" />
      <div className="dbv8-form">${[['id', d], ['name', n], ['salary', s]].map(([l, x]) => html`<div key=${l} className=${st.f === l ? 'dbv8-on' : ''}><small>${l}</small>${x}</div>`)}</div>
      <div className="dbv8-one" style=${{ minHeight: '4.5em' }}>${st.txt.map(([x, f], j) => html`<${React.Fragment} key=${j}><span className=${f ? 'dbv8-v' : ''}>${x}</span><wbr /></${React.Fragment}>`)}</div>
      <${Table} cols="52px 1fr 1fr" head=${['id', 'name', 'salary']} rows=${st.rows} /><${Out} lines=${st.out} /></${Frame}>`;
  }

  /* ── section 10: the cursor walks over the rows and fills the JTable ── */
  const DOC = [[1, 'Ali'], [2, 'Mona'], [3, 'Omar'], [4, 'Sara']];
  function Cursor({ ar }) {
    const [n, setN] = useState(3), S = [];
    S.push({ p: 0, m: 0, calls: 0, on: [], en: 'executeQuery returned a ResultSet. The cursor stands <b>before the first row</b>.', ar: 'الـ executeQuery رجعت ResultSet، والـ cursor واقف <b>قبل أول صف</b>.' });
    for (let r = 1; r <= n; r++) {
      S.push({ p: r, m: r - 1, calls: r, on: [0], en: `<code>rs.next()</code> moves to row ${r} and returns <b>true</b>.`, ar: `الـ ${c('rs.next()')} نقلت للصف ${r} ورجعت <b>true</b>.` });
      S.push({ p: r, m: r, calls: r, on: [1, 2, 3], en: `getInt and getString read row ${r}, and addRow puts it in the model.`, ar: `الـ getInt والـ getString قروا الصف ${r}، والـ addRow حطته في الـ model.` });
    }
    S.push({ p: n + 1, m: n, calls: n + 1, on: [0], en: `No more rows: next() returns <b>false</b> and the loop ends. The body ran ${n}, next() was called <b>${n + 1}</b>.`, ar: `الصفوف خلصت: رجعت <b>false</b> والـ loop وقفت. الجسم اتنفذ ${n}، والـ next() اتندهت <b>${n + 1}</b>.` });
    S.push({ p: n + 1, m: n, calls: n + 1, on: [5], show: 1, en: 'setModel gives the model to the JTable, and the window shows the rows.', ar: 'الـ setModel بتدي الـ model للجدول اللي على الشاشة، فالصفوف بتظهر.' });
    const [i, ctl] = useRun(S.length, 1700), st = S[i], set = x => { setN(x); ctl.reset(); }, R = [['before first', 1], ...DOC.slice(0, n).map(r => [r.join('  ')]), ['after last', 1]];
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><div className="dbv8-nums"><span>rows<button aria-label="fewer rows" disabled=${n <= 0} onClick=${() => set(n - 1)}>−</button>${n}<button aria-label="more rows" disabled=${n >= 4} onClick=${() => set(n + 1)}>+</button></span><span>next(): ${st.calls}</span><span>body: ${st.m}</span></div>
      <${Code} on=${st.on} lines=${['while (rs.next()) {', '  model.addRow(new Object[]{', '    rs.getInt("ID"),', '    rs.getString("FirstName")});', '}', 'jTable1.setModel(model);']} />
      <div className="dbv8-two"><div><small className="dbv8-t">ResultSet rs</small><div className="dbv8-cur">${R.map(([x, g], j) => html`<div key=${j} className=${cx(g && 'dbv8-ghost', st.p === j && 'dbv8-on')}><i>${st.p === j ? '▶' : ''}</i><span>${x}</span></div>`)}</div></div>
        <div><small className="dbv8-t">${st.show ? 'jTable1 (window)' : 'model'}</small><${Table} cols="34px 1fr" head=${['ID', 'FirstName']} rows=${DOC.slice(0, st.m).map((r, j) => [r, st.show ? 'dbv8-new' : j === st.m - 1 && st.on.includes(1) ? 'dbv8-on' : ''])} /></div></div></${Frame}>`;
  }

  /* ── section 11: joined text against a PreparedStatement ── */
  const IDS = ['12', 'E5', '1 or 1=1'], EMP = [['1', 'Ali'], ['2', 'Sara'], ['12', 'Mona']];
  function Prepared({ ar }) {
    const [k, setK] = useState(0), [v, setV] = useState(2), x = IDS[v], q = 'delete from Employee where id = ', S = [], all = EMP.map(r => [r]);
    const word = /^[A-Za-z]\w*$/.test(x), open = /\bor 1=1$/.test(x), hit = r => k ? r[0] === x : open || r[0] === x, m = EMP.filter(hit).length, after = EMP.map(r => [r, hit(r) ? 'dbv8-del' : '']);
    if (k === 0) {
      S.push({ sql: [[q]], rows: all, on: [0], en: 'The program holds the <b>first half</b> of the SQL text.', ar: 'البرنامج معاه <b>نص الجملة الأول</b>.' });
      S.push({ sql: [[q], [x, 1]], rows: all, on: [1], en: `What the user typed becomes <b>part of the SQL</b>.`, ar: 'اللي المستخدم كتبه بقى <b>جزء من الـ SQL</b> نفسه.' });
      S.push(word ? { sql: [[q], [x, 1]], rows: all, on: [], en: '<b>Error:</b> E5 without quotes looks like a column name. Nothing is deleted.', ar: '<b>خطأ</b>: كلمة E5 من غير quotes شكلها اسم عمود. مفيش حاجة اتمسحت.' }
        : { sql: [[q], [x, 1]], rows: after, on: [], en: open ? `1=1 is true for every row, so <b>all ${m} rows</b> are deleted. This is <b>SQL injection</b> ‡.` : `Correct here: ${m} row is deleted.`, ar: open ? `الشرط ${b('1=1')} صح مع كل صف، فاتمسح <b>الـ ${m} صفوف كلهم</b>. ده اسمه <b>SQL injection</b> ‡.` : `هنا اشتغلت صح: اتمسح ${m} صف.` });
    } else {
      S.push({ sql: [[q], ['?', 1]], rows: all, on: [0, 1, 2], en: 'The <b>structure is fixed</b> and precompiled. The ? is an empty place for one value.', ar: '<b>شكل الجملة ثابت</b> ومتجهز. وعلامة ? مكان فاضي لقيمة واحدة.' });
      S.push({ sql: [[q], ['?', 1]], rows: all, on: [3], p: x, en: `setString puts the text in place <b>1</b>, at run-time. It stays <b>only a value</b>.`, ar: 'الـ setString حطت الكلام في المكان رقم <b>1</b> وقت التشغيل. وفضل <b>مجرد قيمة</b>.' });
      S.push({ sql: [[q], ['?', 1]], rows: after, on: [4], p: x, en: m ? `One id is equal to 12. executeUpdate returns <b>${m}</b>.` : `No employee has the id "${esc(x)}". executeUpdate returns <b>0</b>, and nothing is lost ‡.`, ar: m ? `فيه id واحد بيساوي 12، والـ executeUpdate رجعت <b>${m}</b>.` : `مفيش موظف الـ id بتاعه ${b('"' + x + '"')}. الـ executeUpdate رجعت <b>0</b> ومفيش حاجة ضاعت ‡.` });
    }
    const [i, ctl] = useRun(S.length, 2600), st = S[i], pick = f => y => { f(y); ctl.reset(); };
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['Joined text', 'PreparedStatement']} i=${k} set=${pick(setK)} label="Way of writing" /><${Tabs} list=${IDS} i=${v} set=${pick(setV)} label="Text typed in the id field" />
      <${Code} on=${st.on} lines=${k ? ['pstmt = con.prepareStatement(', '  "delete from Employee "', '  + "where id = ?");', 'pstmt.setString(1, id.getText());', 'pstmt.executeUpdate();'] : ['"delete from Employee where id = "', '  + id.getText()']} />
      <div className="dbv8-one">${st.sql.map(([y, f], j) => html`<span key=${j} className=${f ? 'dbv8-v' : ''}>${y}</span>`)}${k === 1 && html`<div style=${{ color: 'var(--graphite)' }}>1: ${st.p == null ? 'empty' : '"' + st.p + '"'}</div>`}</div>
      <${Table} cols="60px 1fr" head=${['id', 'name']} rows=${st.rows} /></${Frame}>`;
  }

  /* ── section 12: moving in a ResultSet of 10 rows ── */
  const N = 10, MV = [['next()', p => p + 1], ['previous()', p => p - 1], ['relative(2)', p => p + 2], ['relative(-2)', p => p - 2], ['absolute(2)', () => 2], ['absolute(7)', () => 7], ['first()', () => 1], ['last()', () => N]];
  const name = p => p < 1 ? 'before the first row' : p > N ? 'after the last row' : 'on row ' + p, nameAr = p => p < 1 ? 'قبل أول صف' : p > N ? 'بعد آخر صف' : 'على الصف ' + p;
  function Scroll({ ar }) {
    const [k, setK] = useState(0), [st, setSt] = useState({ p: 0 }), stuck = k === 1;
    const go = ([l, f], j) => { if (stuck && j > 0) { setSt({ p: st.p, l, no: 1 }); return; } const p = Math.max(0, Math.min(N + 1, f(st.p))); setSt({ p, l, was: st.p }); };
    const ok = st.p >= 1 && st.p <= N;
    const cap = !st.l ? ['The cursor starts <b>before the first row</b>. Tap a method and watch it move.', 'الـ cursor بيبدأ <b>قبل أول صف</b>. اضغط على method وشوفه بيتحرك.']
      : st.no ? [`${c(st.l)} is refused with an <b>SQLException</b>: this ResultSet moves forward only ‡.`, `الـ ${c(st.l)} اترفضت بـ <b>SQLException</b>: الـ ResultSet ده بيمشي لقدام بس ‡.`]
      : [`${c(st.l)}: from ${name(st.was).replace('on ', '')} to <b>${name(st.p).replace('on ', '')}</b>. It returns <b>${ok}</b>.${st.l === 'relative(-2)' && ok ? ' A negative number moves backward.' : /^abs/.test(st.l) ? ' absolute does not care where you were.' : ''}`, `الـ ${c(st.l)} نقلته من ${nameAr(st.was).replace('على ', '')} وبقى <b>${nameAr(st.p)}</b>، ورجعت <b>${ok}</b>.${st.l === 'relative(-2)' && ok ? ' الرقم السالب بيرجّع لورا.' : /^abs/.test(st.l) ? ' الـ absolute مش بيفرق معاها كنت فين.' : ''}`];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv8-w" dir="ltr"><${Tabs} list=${['Scrollable', 'Plain createStatement()']} i=${k} set=${x => { setK(x); setSt({ p: 0 }); }} label="Kind of ResultSet" />
      <div className="dbv8-track" role="img" aria-label=${'The cursor is ' + name(st.p)}>${Array.from({ length: N + 2 }, (_, j) => html`<span key=${j} className=${cx((j === 0 || j > N) && 'dbv8-ghost', j === st.p && 'dbv8-on')}>${j === st.p && (j === 0 || j > N) ? '▲' : j === 0 || j > N ? '' : j}</span>`)}</div>
      <div className="dbv8-btns">${MV.map((x, j) => html`<button key=${j} onClick=${() => go(x, j)}>${x[0]}</button>`)}</div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /><div className="fig-bar"><span className="dbv8-n">10 rows</span><span className="grow"></span><button className="fig-btn" onClick=${() => setSt({ p: 0 })}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-jdbcpath': JdbcPath, 'db-fixconn': FixConn, 'db-url': Url, 'db-sqltext': SqlText, 'db-cursor': Cursor, 'db-prepared': Prepared, 'db-scroll': Scroll });
})();

/* ── part L9 ── */
/* ── part L9 ── */
// Database visuals, Lecture 9 (security): one login through the three concepts, the slides' example A1 to A4, the view as a window, the three-users exam question,
// the authorization graph the reader operates, the Bell-LaPadula gate, and public-key encryption with small numbers.
// Everything comes from the lecture's notes. Who holds which privilege is computed here from the arcs of the grants, and the encryption is really calculated.
(function () {
  const { useState, useEffect } = React;
  const { html, Cap, calm } = window.FIGKIT;
  const CSS = `
.dbv9-w{ max-width:460px; margin:0 auto; color:var(--ink); font-variant-ligatures:none; }
.dbv9-tabs{ display:flex; gap:5px; margin:0 0 8px; }
.dbv9-tabs button{ flex:1 1 0; min-width:0; font:700 .8rem/1.15 var(--body); min-height:36px; padding:4px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv9-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv9-n{ font:600 .78rem/1 var(--body); color:var(--graphite); font-variant-numeric:tabular-nums; }
.dbv9-code{ font:500 .8rem/1.45 var(--mono); background:var(--paper); border:1px solid var(--line); border-radius:8px; padding:5px 0; margin:0 0 8px; white-space:pre; overflow:hidden; }
.dbv9-code > div{ padding:0 7px; border-left:4px solid transparent; min-height:1.45em; } .dbv9-code > div.dbv9-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); border-color:var(--fig-k); font-weight:700; }
.dbv9-one{ font:600 .8rem/1.5 var(--mono); border-radius:8px; background:var(--paper); border:1px solid var(--line); padding:6px 8px; margin:0 0 8px; overflow-wrap:anywhere; min-height:3em; } .dbv9-one span{ border-radius:4px; } .dbv9-one span.dbv9-on{ background:color-mix(in srgb, var(--fig-k) 30%, var(--paper)); box-shadow:0 0 0 1.5px var(--fig-k); }
.dbv9-one .dbv9-v{ color:var(--fig-k); font-weight:800; }
.dbv9-tb{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; } .dbv9-tb > span{ font:600 .8rem/1.2 var(--mono); padding:3px 6px; border-top:1px solid var(--line); background:var(--paper); min-width:0; min-height:22px; white-space:nowrap; overflow:hidden; }
.dbv9-tb > span.dbv9-h{ border-top:0; font-weight:800; background:var(--paper-2); } .dbv9-tb > span.dbv9-on{ background:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); font-weight:800; } .dbv9-tb > span.dbv9-new{ background:color-mix(in srgb, var(--ok) 18%, var(--paper)); } .dbv9-tb > span.dbv9-del{ color:var(--pen); text-decoration:line-through; background:color-mix(in srgb, var(--pen) 10%, var(--paper)); }
.dbv9-sw{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin:0 0 9px; } .dbv9-sw button{ font:600 .77rem/1.2 var(--body); min-height:44px; padding:4px 5px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .dbv9-sw button b{ display:block; color:var(--ok); } .dbv9-sw button.dbv9-no b{ color:var(--pen); }
.dbv9-gate{ display:grid; grid-template-columns:26px minmax(0,1fr); gap:9px; align-items:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:6px 9px; margin:0 0 6px; min-height:52px; opacity:.55; transition:opacity .3s, background .3s, border-color .3s; }
.dbv9-gate i{ font:800 .9rem/26px var(--body); width:26px; height:26px; border-radius:50%; text-align:center; background:var(--paper-2); } .dbv9-gate b{ display:block; font:800 .87rem/1.2 var(--body); } .dbv9-gate span{ font:500 .8rem/1.3 var(--body); }
.dbv9-gate.dbv9-pass{ opacity:1; border-color:var(--ok); } .dbv9-gate.dbv9-pass i{ background:var(--ok); color:var(--paper); } .dbv9-gate.dbv9-stop{ opacity:1; border-color:var(--pen); background:color-mix(in srgb, var(--pen) 12%, var(--paper)); } .dbv9-gate.dbv9-stop i{ background:var(--pen); color:var(--paper); } .dbv9-gate.dbv9-on{ box-shadow:0 0 0 2px var(--fig-k); }
.dbv9-sql{ font:600 .8rem/1.45 var(--mono); background:var(--paper); border:1px solid var(--line); border-radius:8px; padding:6px 8px; margin:0 0 8px; white-space:pre-wrap; overflow-wrap:anywhere; min-height:5.2em; } .dbv9-sql small{ display:block; font:700 .75rem/1.3 var(--body); color:var(--graphite); }
.dbv9-mx{ display:grid; border:1.5px solid var(--line); border-radius:8px; overflow:hidden; } .dbv9-mx > div{ border-top:1px solid var(--line); background:var(--paper); padding:4px 5px; min-height:31px; min-width:0; display:flex; flex-wrap:wrap; gap:3px; align-items:center; font:700 .79rem/1.2 var(--mono); } .dbv9-mx > div.dbv9-h{ border-top:0; background:var(--paper-2); } .dbv9-mx > div.dbv9-me{ background:color-mix(in srgb, var(--fig-k) 20%, var(--paper)); }
.dbv9-p{ font:700 .74rem/1 var(--mono); border:1.5px solid var(--line); border-radius:6px; padding:4px 4px; background:var(--paper); } .dbv9-p.dbv9-new{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); } .dbv9-p.dbv9-gone{ border-color:var(--pen); color:var(--pen); text-decoration:line-through; } .dbv9-p b{ color:var(--fig-k); }
.dbv9-key{ font:500 .76rem/1.35 var(--body); color:var(--graphite); margin:6px 0 0; }
.dbv9-svg{ max-width:340px; } .dbv9-svg g.dbv9-nd{ cursor:pointer; }
.dbv9-svg circle, .dbv9-svg rect{ fill:var(--paper); stroke:var(--line); stroke-width:2; } .dbv9-svg .dbv9-has circle{ stroke:var(--ok); fill:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .dbv9-svg .dbv9-from circle{ stroke:var(--fig-k); stroke-width:4; } .dbv9-svg .dbv9-to circle{ stroke:var(--fig-k); stroke-width:3; stroke-dasharray:5 4; }
.dbv9-svg text{ font:800 15px/1 var(--body); text-anchor:middle; } .dbv9-svg path{ fill:none; stroke:var(--graphite); stroke-width:2.4; } .dbv9-svg path.dbv9-noopt{ stroke-dasharray:5 5; } .dbv9-svg path.dbv9-cut{ stroke:var(--pen); stroke-width:2; opacity:.55; stroke-dasharray:2 5; } .dbv9-svg polygon{ fill:var(--graphite); } .dbv9-svg polygon.dbv9-cut{ fill:var(--pen); opacity:.55; }
.dbv9-act{ display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:5px; margin:6px 0 0; } .dbv9-act button{ font:700 .76rem/1.15 var(--body); min-height:36px; padding:3px 4px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .dbv9-act button:disabled{ opacity:.4; cursor:default; } .dbv9-act button.dbv9-wide{ grid-column:1 / -1; }
.dbv9-who{ text-align:center; font:700 .82rem/1.3 var(--body); margin:4px 0 0; }
.dbv9-lv{ display:grid; grid-template-columns:minmax(0,1fr) 64px minmax(0,1fr); gap:6px; align-items:center; margin:0 0 8px; } .dbv9-lv > div{ display:grid; gap:4px; } .dbv9-lv small{ font:700 .77rem/1.2 var(--body); color:var(--graphite); text-align:center; }
.dbv9-lv button{ font:700 .79rem/1.15 var(--body); min-height:34px; padding:3px 3px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; } .dbv9-lv button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; } .dbv9-lv button.dbv9-may{ border-color:var(--ok); border-width:2.5px; }
.dbv9-lv .dbv9-mid{ text-align:center; font:800 1.5rem/1 var(--body); } .dbv9-lv .dbv9-mid b{ font:800 .82rem/1.2 var(--body); display:block; } .dbv9-ok{ color:var(--ok); } .dbv9-bad{ color:var(--pen); }
.dbv9-pipe{ display:grid; gap:5px; } .dbv9-pipe > div{ display:grid; grid-template-columns:76px minmax(0,1fr) 48px; gap:6px; align-items:center; border:1.5px solid var(--line); border-radius:9px; background:var(--paper); padding:5px 7px; min-height:42px; font:500 .79rem/1.25 var(--body); opacity:.4; } .dbv9-pipe > div b{ font:800 .8rem/1.15 var(--body); } .dbv9-pipe > div em{ font:800 1rem/1 var(--mono); text-align:center; color:var(--fig-k); }
.dbv9-pipe > div.dbv9-did{ opacity:1; } .dbv9-pipe > div.dbv9-now{ opacity:1; border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 18%, var(--paper)); } .dbv9-pipe > div.dbv9-spy{ border-style:dashed; border-color:var(--pen); } .dbv9-pipe > div.dbv9-spy em{ color:var(--pen); }
.dbv9-num{ display:flex; gap:10px; justify-content:center; align-items:center; margin:0 0 8px; font:700 .84rem/1.2 var(--body); } .dbv9-num button{ width:32px; height:32px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); font:700 1rem/1 var(--body); cursor:pointer; } .dbv9-num button:disabled{ opacity:.35; } .dbv9-num b{ font:800 1rem/1 var(--mono); min-width:26px; text-align:center; }
.dbv9-tb > span{ padding:4px 4px; font-size:.76rem; } .dbv9-tb > span.dbv9-hid{ color:transparent; background:repeating-linear-gradient(45deg, var(--paper-2) 0 5px, var(--line) 5px 7px); } .dbv9-tb > span.dbv9-see{ background:color-mix(in srgb, var(--ok) 15%, var(--paper)); }
`;
  if (!document.getElementById('dbv9-css')) { const s = document.createElement('style'); s.id = 'dbv9-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = (...a) => a.filter(Boolean).join(' ');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const c = s => `<code dir="ltr">${esc(s)}</code>`, b = s => `<bdi dir="ltr">${esc(s)}</bdi>`;
  // steps whose number may change with the inputs
  function useRun(n, ms = 1900) {
    const [i, setI] = useState(calm() ? 1e6 : 0), [play, setPlay] = useState(!calm()), j = Math.min(i, n - 1);
    useEffect(() => { if (!play) return; if (j >= n - 1) { setPlay(false); return; } const t = setTimeout(() => setI(j + 1), ms); return () => clearTimeout(t); }, [j, play, n]);
    return [j, { go: k => { setPlay(false); setI(k); }, replay: () => { setI(0); setPlay(!calm()); }, reset: () => { setI(calm() ? 1e6 : 0); setPlay(!calm()); } }];
  }
  const RunBar = ({ n, i, ctl }) => html`<div className="fig-bar"><span className="dbv9-n">Step ${i + 1} / ${n}</span><span className="grow"></span>
    <button className="fig-btn" onClick=${() => ctl.go(Math.max(0, i - 1))} disabled=${i === 0} aria-label="Previous step">‹ Back</button>
    <button className="fig-btn" onClick=${() => ctl.go(Math.min(n - 1, i + 1))} disabled=${i === n - 1} aria-label="Next step">Next ›</button>
    <button className="fig-btn" onClick=${ctl.replay}>↻ Replay</button></div>`;
  // the frame of the stepped visuals: S = steps with en / ar captions
  const Frame = ({ S, i, ctl, ar, children }) => html`<figure className="fig"><div className="fig-stage"><div className="dbv9-w" dir="ltr">${children}</div></div>
    <${Cap} en=${S[i].en} ar=${S[i].ar} showAr=${ar} /><${RunBar} n=${S.length} i=${i} ctl=${ctl} /></figure>`;
  const Tabs = ({ list, i, set, label }) => html`<div className="dbv9-tabs" role="group" aria-label=${label}>${list.map((x, j) => html`<button key=${j} aria-pressed=${String(i === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Code = ({ lines, on = [] }) => html`<div className="dbv9-code">${lines.map((l, j) => html`<div key=${j} className=${on.includes(j) ? 'dbv9-on' : ''}>${l}</div>`)}</div>`;
  // rows: [cells, class]
  const Table = ({ cols, head, rows }) => html`<div className="dbv9-tb" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<span key=${'h' + j} className="dbv9-h">${h}</span>`)}${rows.map(([r, k], q) => r.map((x, j) => html`<span key=${q + '-' + j} className=${k || ''}>${x}</span>`))}</div>`;

  /* ── the arcs of the grants of one privilege: [from, to, with option]. S is the system; an arc stays only if its giver is reached from S through arcs with the option ── */
  const givers = E => { const r = new Set(['S']); let go = true; while (go) { go = false; for (const [a, z, o] of E) if (o && r.has(a) && !r.has(z)) { r.add(z); go = true; } } return r; };
  const prune = E => { const r = givers(E); return E.filter(e => r.has(e[0])); };
  const holds = (E, u) => E.some(e => e[1] === u), canGive = (E, u) => givers(E).has(u);

  /* ── section 1: one person passes the three gates ── */
  const G3 = [['Access control', 'Is there an account at all?', 'Accounts and passwords restrict the database as a whole.'], ['Authentication', 'Is he who he claims to be?', 'Check of the id and the password at login.'], ['Authorization', 'Was this right granted to him?', 'GRANT SELECT ON EMPLOYEE TO A3;']];
  function Three({ ar }) {
    const [ok, setOk] = useState([true, true, true]), first = ok.indexOf(false), n = first < 0 ? 3 : first + 1;
    const ST = ['A3 wants to read EMPLOYEE.', 'هنا A3 عايز يقرا جدول EMPLOYEE.'], say = [
      ['<b>Access control:</b> A3 has a user account, so he may try to log in.', 'الـ <b>access control</b>: عنده account، فممكن يحاول يدخل.', 'No account: the mechanism of the DBMS keeps him <b>outside the whole database</b>.', 'مفيش account: الآلية بتاعة الـ DBMS سابته <b>بره الـ database كلها</b>.'],
      ['<b>Authentication:</b> the password is right, so he is who he claims to be.', 'الـ <b>authentication</b>: الباسورد صح، يعني هو فعلًا اللي بيقول عليه.', 'Wrong password: we cannot believe that he is A3. <b>The login fails.</b>', 'الباسورد غلط: مش مصدقين إنه A3. <b>الـ login فشل.</b>'],
      ['<b>Authorization:</b> SELECT was granted to A3, so he legitimately reads the table.', 'الـ <b>authorization</b>: الـ SELECT اتدت لـ A3، فبيقرا الجدول بشكل قانوني.', 'He is inside, and he is really A3, but <b>no privilege was granted</b>: SELECT is refused.', 'دخل، وهو فعلًا A3، بس <b>محدش إدّاله الصلاحية</b>: الـ SELECT مرفوضة.']];
    const S = [{ en: ST[0], ar: ST[1] }].concat(say.slice(0, n).map((x, j) => ok[j] ? { en: x[0], ar: x[1] } : { en: x[2], ar: x[3] })), [i, ctl] = useRun(S.length, 2300), sw = ['account', 'password', 'privilege'];
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><div className="dbv9-sw">${sw.map((x, j) => html`<button key=${x} className=${ok[j] ? '' : 'dbv9-no'} aria-pressed=${String(ok[j])} onClick=${() => { setOk(ok.map((y, q) => q === j ? !y : y)); ctl.reset(); }}>${x}<b>${ok[j] ? ['exists', 'right', 'granted'][j] : ['none', 'wrong', 'not granted'][j]}</b></button>`)}</div>
      ${G3.map((g, j) => html`<div key=${j} className=${cx('dbv9-gate', j < i && (ok[j] ? 'dbv9-pass' : 'dbv9-stop'), j === i - 1 && 'dbv9-on')}><i>${j < i ? (ok[j] ? '✓' : '✗') : j + 1}</i><div><b>${g[0]}</b><span>${j < i ? g[2] : g[1]}</span></div></div>`)}</${Frame}>`;
  }

  // the table of who holds what. rows: [user, [cells]]; a cell is a list of [text, class, option]
  const Matrix = ({ head, rows, me, cols }) => html`<div className="dbv9-mx" style=${{ gridTemplateColumns: cols }}>${head.map((h, j) => html`<div key=${'h' + j} className="dbv9-h">${h}</div>`)}${rows.map(([u, cs]) => [html`<div key=${u} className=${me === u ? 'dbv9-me' : ''}>${u}</div>`].concat(cs.map((c, j) => html`<div key=${u + j} className=${me === u ? 'dbv9-me' : ''}>${c.map(([x, k, o]) => html`<span key=${x} className=${cx('dbv9-p', k)}>${x}${o ? html`<b> +</b>` : ''}</span>`)}</div>`)))}</div>`;
  // apply commands to a map 'privilege|table' -> arcs, and give the cells with what is new and what is gone
  const cellsOf = (now, was, users, tables, privs) => users.map(u => [u, tables.map(tb => privs.flatMap(p => { const k = p + '|' + tb, a = now[k] || [], b0 = was[k] || [], h = holds(a, u), w = holds(b0, u); return h || w ? [[p, h && !w ? 'dbv9-new' : !h ? 'dbv9-gone' : '', h && canGive(a, u)]] : []; }))]);
  const grant = (st, ps, ts, a, z, o) => { const n = Object.assign({}, st); for (const p of ps) for (const tb of ts) { const k = p + '|' + tb, E = n[k] || []; if (canGive(E, a)) n[k] = E.filter(e => !(e[0] === a && e[1] === z)).concat([[a, z, o]]); } return n; };
  const revoke = (st, ps, ts, a, z, optOnly) => { const n = Object.assign({}, st); for (const p of ps) for (const tb of ts) { const k = p + '|' + tb; n[k] = prune((n[k] || []).flatMap(e => e[0] === a && e[1] === z ? (optOnly ? [[a, z, false]] : []) : [e])); } return n; };

  /* ── section 6: the slides' example, step by step ── */
  const SID = ['SEL', 'INS', 'DEL'], ED = ['EMP', 'DEPT'];
  function Accounts({ ar }) {
    const own = {}; for (const p of SID) for (const tb of ED) own[p + '|' + tb] = [['S', 'A1', true]];
    const s3 = grant(own, ['INS', 'DEL'], ED, 'A1', 'A2', false), s4 = grant(s3, ['SEL'], ED, 'A1', 'A3', true), s5 = grant(s4, ['SEL'], ['EMP'], 'A3', 'A4', false), s6 = revoke(s5, ['SEL'], ['EMP'], 'A1', 'A3');
    const S = [
      { by: 'DBA', sql: 'GRANT CREATETAB TO A1;', st: {}, was: {}, me: 'A1', en: '<b>Step 1.</b> An account level privilege: only A1 may create tables. No table exists yet.', ar: 'الخطوة <b>1</b>: صلاحية على مستوى الـ account. A1 بس يعمل جداول، ولسه مفيش جداول.' },
      { by: 'A1', sql: 'CREATE TABLE EMPLOYEE ...\nCREATE TABLE DEPARTMENT ...', st: own, was: {}, me: 'A1', en: '<b>Step 2.</b> A1 created both tables, so he is the <b>owner</b> and has all the relation privileges.', ar: 'الخطوة <b>2</b>: A1 عمل الجدولين، فهو الـ <b>owner</b> ومعاه كل الصلاحيات عليهم.' },
      { by: 'A1', sql: 'GRANT INSERT, DELETE\nON EMPLOYEE, DEPARTMENT TO A2;', st: s3, was: own, me: 'A2', en: '<b>Step 3.</b> A2 may insert and delete, but <b>not propagate</b>: no grant option.', ar: 'الخطوة <b>3</b>: A2 يضيف ويمسح، بس <b>ما يوزعش</b>: مفيش grant option.' },
      { by: 'A1', sql: 'GRANT SELECT\nON EMPLOYEE, DEPARTMENT\nTO A3 WITH GRANT OPTION;', st: s4, was: s3, me: 'A3', en: '<b>Step 4.</b> A3 may read both tables <b>and pass SELECT on</b> (the + sign).', ar: 'الخطوة <b>4</b>: A3 يقرا الجدولين <b>ويقدر يوزع</b> الـ SELECT (علامة الـ +).' },
      { by: 'A3', sql: 'GRANT SELECT ON EMPLOYEE TO A4;', st: s5, was: s4, me: 'A4', en: '<b>Step 5.</b> A4 can read EMPLOYEE, but cannot propagate it.', ar: 'الخطوة <b>5</b>: A4 يقرا EMPLOYEE، بس ما يقدرش يوزعها.' },
      { by: 'A1', sql: 'REVOKE SELECT ON EMPLOYEE FROM A3;', st: s6, was: s5, me: 'A3', en: '<b>Step 6.</b> A3 loses it, and the DBMS <b>automatically</b> takes it from A4 too. A3 still reads DEPARTMENT.', ar: 'الخطوة <b>6</b>: A3 خسرها، والـ DBMS سحبها من A4 كمان <b>أوتوماتيك</b>. و A3 لسه بيقرا DEPARTMENT.' }];
    const [i, ctl] = useRun(S.length, 2900), st = S[i];
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><div className="dbv9-sql"><small>executed by ${st.by}</small>${st.sql}</div>
      <${Matrix} cols="38px 1fr 1fr" head=${['', 'EMPLOYEE', 'DEPARTMENT']} me=${st.me} rows=${cellsOf(st.st, st.was, ['A1', 'A2', 'A3', 'A4'], ED, SID)} /><p className="dbv9-key">SEL = SELECT, INS = INSERT, DEL = DELETE, + = may grant it to others</p></${Frame}>`;
  }

  /* ── section 7: the view is a window on the table ── */
  const EC = ['NAME', 'BDATE', 'ADDRESS', 'DNO', 'SALARY'], ER = [['Ali', '1990', 'Maadi', 5, 7000], ['Mona', '1988', 'Giza', 4, 9000], ['Sara', '1995', 'Tanta', 5, 6000], ['Omar', '1992', 'Cairo', 5, 8000]];
  function View({ ar }) {
    const [c3, setC] = useState(true), [d5, setD] = useState(true), rows = ER.filter(r => !d5 || r[3] === 5).length, cols = c3 ? 3 : 7;
    const cap = [`${c3 ? 'The SELECT list hides <b>columns</b>. ' : ''}${d5 ? 'WHERE hides <b>rows</b>. ' : ''}A3 sees <b>${rows} rows and ${cols} columns</b>.${c3 && d5 ? '' : c3 || d5 ? ' Too much: switch the other part back on.' : ' That is the whole table!'}`,
      `${c3 ? 'قايمة الـ SELECT بتخبي <b>أعمدة</b>. ' : ''}${d5 ? 'الـ WHERE بتخبي <b>صفوف</b>. ' : ''}${c3 || d5 ? '' : 'مفيش حاجة مستخبية. '}كده A3 شايف <b>${rows} صفوف و ${cols} أعمدة</b>.${c3 && d5 ? '' : ' ده أكتر من المطلوب.'}`];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv9-w" dir="ltr"><${Code} lines=${['CREATE VIEW A3EMPLOYEE AS', c3 ? '  SELECT NAME, BDATE, ADDRESS' : '  SELECT *', '  FROM EMPLOYEE' + (d5 ? '' : ';'), d5 ? '  WHERE DNO = 5;' : ' ']} on=${[1, 3]} />
      <div className="dbv9-tb" style=${{ gridTemplateColumns: '1fr 1fr 1.25fr .8fr 1.1fr' }}>${EC.map((h, j) => html`<span key=${h} className=${cx('dbv9-h', c3 && j > 2 && 'dbv9-hid')}>${h}</span>`)}${ER.map((r, q) => r.map((x, j) => html`<span key=${q + '-' + j} className=${(c3 && j > 2) || (d5 && r[3] !== 5) ? 'dbv9-hid' : 'dbv9-see'}>${x}</span>`))}</div>
      <p className="dbv9-key">Ssn and Sex are not drawn: * would show them too. The four rows are an example.</p>
      <div className="dbv9-act"><button aria-pressed=${String(c3)} onClick=${() => setC(!c3)}>${c3 ? '✓ only 3 columns' : 'all columns (*)'}</button><button aria-pressed=${String(d5)} onClick=${() => setD(!d5)}>${d5 ? '✓ WHERE DNO = 5' : 'no WHERE'}</button></div></div></div>
      <${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 8: the exam question with three users, and what standard SQL does ── */
  const IDS3 = ['INS', 'DEL', 'SEL'], DI = ['Dept', 'Instr'];
  function Exam3({ ar }) {
    const [k, setK] = useState(0), own = {}; for (const p of IDS3) for (const tb of DI) own[p + '|' + tb] = [['S', 'X', true]];
    const s1 = grant(own, IDS3, DI, 'X', 'Y', true), s2 = grant(s1, IDS3, DI, 'Y', 'Z', false);
    // the exam's reading: the privilege is simply taken from Z. In standard SQL X has no arc to Z, so nothing changes
    const asked = Object.assign({}, s2, { 'INS|Instr': s2['INS|Instr'].filter(e => e[1] !== 'Z') });
    const THIRD = [
      ['REVOKE INSERT ON Instructor\nFROM Z;', asked, '<b>Command 3, by X:</b> the answer the question asks for. Z loses only INSERT on Instructor.', 'الأمر <b>3</b> من X: ده المطلوب في الامتحان. Z خسر الـ INSERT على Instructor بس.'],
      ['REVOKE INSERT ON Instructor\nFROM Z;', revoke(s2, ['INS'], ['Instr'], 'X', 'Z'), 'In standard SQL X cancels only what <b>he</b> granted. Z got it from Y, so <b>Z still has INSERT</b> ‡.', 'في الـ SQL القياسي X يسحب اللي <b>هو</b> إدّاه بس. Z واخدها من Y، يعني <b>لسه معاه</b> ‡.'],
      ['REVOKE GRANT OPTION FOR INSERT\nON Instructor FROM Y CASCADE;', revoke(s2, ['INS'], ['Instr'], 'X', 'Y', true), 'Y keeps INSERT but may not pass it on any more, so <b>Z loses it</b> ‡.', 'فضلت مع Y الـ INSERT بس مش هيوزعها، و <b>Z خسرها</b> ‡.'],
      ['REVOKE INSERT ON Instructor\nFROM Y CASCADE;', revoke(s2, ['INS'], ['Instr'], 'X', 'Y'), '<b>Both Y and Z</b> lose INSERT on Instructor ‡.', 'الاتنين <b>Y و Z</b> خسروا الـ INSERT على Instructor ‡.']];
    const T3 = THIRD[k], S = [{ by: 'X, the owner', sql: '-- X owns both tables', st: own, was: own, me: 'X', en: 'X owns Department and Instructor, so X holds everything.', ar: 'المالك X معاه كل حاجة على الجدولين.' },
      { by: 'X', sql: 'GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Y WITH GRANT OPTION;', st: s1, was: own, me: 'Y', en: '<b>Command 1, by X.</b> WITH GRANT OPTION is necessary: Y must pass them on.', ar: 'الأمر <b>1</b> من X. لازم WITH GRANT OPTION عشان Y هيوزع.' },
      { by: 'Y', sql: 'GRANT INSERT, DELETE, SELECT\nON Department, Instructor\nTO Z;', st: s2, was: s1, me: 'Z', en: '<b>Command 2, by Y.</b> Z receives the three privileges on both tables.', ar: 'الأمر <b>2</b> من Y. كده Z معاه التلات صلاحيات على الجدولين.' },
      { by: 'X', sql: T3[0], st: T3[1], was: s2, me: k > 1 ? 'Y' : 'Z', en: T3[2], ar: T3[3] }], [i, ctl] = useRun(S.length, 2700), st = S[i];
    return html`<${Frame} S=${S} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['Exam answer', 'In real SQL ‡', 'Option only ‡', 'From Y ‡']} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Third command" />
      <div className="dbv9-sql"><small>executed by ${st.by}</small>${st.sql}</div>
      <${Matrix} cols="26px 1fr 1fr" head=${['', 'Department', 'Instructor']} me=${st.me} rows=${cellsOf(st.st, st.was, ['X', 'Y', 'Z'], DI, IDS3)} /><p className="dbv9-key">INS = INSERT, DEL = DELETE, SEL = SELECT, + = may grant it to others</p></${Frame}>`;
  }

  /* ── section 9: the authorization graph, operated by the reader ── */
  const ND = { S: ['System', 160, 18], Joe: ['Joe', 160, 72], Art: ['Art', 48, 128], Cal: ['Cal', 272, 128], Bob: ['Bob', 160, 172] }, PPL = ['Joe', 'Art', 'Bob', 'Cal'], ROOT = ['S', 'Joe', true];
  const START = [['Empty', []], ['Chain', [['Joe', 'Art', true], ['Art', 'Bob', true]]], ['Two sources', [['Joe', 'Art', true], ['Joe', 'Bob', true], ['Art', 'Bob', true]]], ['Book circle', [['Joe', 'Art', true], ['Art', 'Bob', true], ['Bob', 'Art', true], ['Joe', 'Cal', true], ['Cal', 'Bob', true]]]];
  // an arc from one circle to the other, bent a little so that two opposite arcs do not cover each other
  const arc = (a, z) => { const [, x, y] = ND[a], [, u, v] = ND[z], d = Math.hypot(u - x, v - y), r = a === 'S' ? 14 : 23, ux = (u - x) / d, uy = (v - y) / d, bend = a === 'S' ? 0 : 13, mx = (x + u) / 2 - uy * bend, my = (y + v) / 2 + ux * bend;
    const off = (px, py, rr) => { const q = Math.hypot(mx - px, my - py) || 1; return [px + (mx - px) / q * rr, py + (my - py) / q * rr]; }, p = off(x, y, r), e = off(u, v, 25), g = Math.atan2(e[1] - my, e[0] - mx), w = k => [e[0] - 10 * Math.cos(g + k), e[1] - 10 * Math.sin(g + k)], f = q => q.map(n => n.toFixed(1)).join(',');
    return { d: `M${f(p)} Q${f([mx, my])} ${f(e)}`, tip: [e, w(.45), w(-.45)].map(f).join(' ') }; };
  const names = E => PPL.filter(u => holds(E, u));
  function Graph({ ar }) {
    const init = k => ({ k, E: [ROOT].concat(START[k][1]), cut: [], a: 'Joe', z: 'Art', en: 'Tap <b>who acts</b>, then <b>the other user</b>, then a command. Everything here is SELECT on Sailors, and Joe is the owner.', ar: 'اضغط على <b>اللي بينفذ</b>، وبعده <b>الطرف التاني</b>، وبعدين الأمر. كله هنا SELECT على Sailors، والـ owner هو جو.' });
    const [s, set] = useState(() => init(3)), up = o => set(Object.assign({}, s, { cut: [] }, o)), { E, a, z } = s, has = E.find(e => e[0] === a && e[1] === z), sub = html => `<code dir="ltr">${html}</code>`;
    const tap = u => { if (u === 'S') return; if (a && z || !a) up({ a: u, z: null, en: `<b>${u}</b> acts. Now tap the other user.`, ar: `اللي بينفذ <b>${b(u)}</b>. اضغط على الطرف التاني.` }); else if (u !== a) up({ z: u, en: `${u} is the other user. Choose a command.`, ar: `الطرف التاني <b>${b(u)}</b>. اختار الأمر.` }); };
    const list = X => names(X).join(', '), done = (X, sql, en, arr) => up({ E: X, cut: E.filter(e => !X.some(q => q[0] === e[0] && q[1] === e[1])), en: `${sub(sql)}<br>${en} Now holding SELECT: <b>${list(X)}</b>.`, ar: `${arr} اللي معاهم SELECT: ${b(list(X))}.` });
    const give = o => { const sql = `GRANT SELECT ON Sailors TO ${z}${o ? ' WITH GRANT OPTION' : ''};`; if (!canGive(E, a)) return up({ en: `${sub(sql)}<br><b>Refused:</b> ${a} ${holds(E, a) ? 'has SELECT without the grant option' : 'does not have SELECT'}.`, ar: `الأمر <b>اترفض</b>: ${b(a)} ${holds(E, a) ? 'معاه SELECT من غير grant option' : 'معندوش SELECT أصلًا'}.` });
      if (has && (has[2] || !o)) return up({ en: `${sub(sql)}<br>A repeated GRANT by the same grantor has <b>no extra effect</b>.`, ar: 'تكرار نفس الـ GRANT من نفس الشخص <b>مالوش تأثير زيادة</b>.' });
      done(E.filter(e => e !== has).concat([[a, z, o]]), sql, `A new arc from ${a} to ${z}${o ? '' : ' (dashed: no option)'}.`, `سهم جديد من ${b(a)} لـ ${b(z)}${o ? '' : ' (متقطع: من غير option)'}.`); };
    const take = kind => { const sql = `REVOKE ${kind === 'opt' ? 'GRANT OPTION FOR ' : ''}SELECT ON Sailors FROM ${z} ${kind === 'res' ? 'RESTRICT' : 'CASCADE'};`;
      if (!has) return up({ en: `${sub(sql)}<br>${a} never granted it to ${z}, so there is <b>nothing to revoke</b>: a user cancels only what he granted himself.`, ar: `<b>مفيش حاجة تتسحب</b>: ${b(a)} ما إدّاش ${b(z)} حاجة، وكل واحد بيسحب اللي هو إدّاه بس.` });
      const base = kind === 'opt' ? E.map(e => e === has ? [a, z, false] : e) : E.filter(e => e !== has), X = prune(base), lost = base.length - X.length;
      if (kind === 'res' && lost) return up({ en: `${sub(sql)}<br><b>Rejected:</b> ${lost} other arc${lost > 1 ? 's' : ''} would be abandoned. Nothing changes.`, ar: `الأمر <b>اترفض</b>: فيه ${lost} سهم هيبقى abandoned. مفيش حاجة اتغيرت.` });
      const still = holds(X, z); done(X, sql, `${kind === 'opt' ? `${z} keeps SELECT, but this right to pass it on is gone.` : `The arc ${a} to ${z} is gone.`}${lost ? ` ${lost} abandoned arc${lost > 1 ? 's' : ''} went with it.` : ''}${kind !== 'opt' && still ? ` ${z} still has another path.` : ''}`, `${kind === 'opt' ? `الـ SELECT فضلت مع ${b(z)}، بس حق التوزيع ده راح.` : `السهم من ${b(a)} لـ ${b(z)} راح.`}${lost ? ` ومعاه ${lost} سهم بقى abandoned.` : ''}${kind !== 'opt' && still ? ` بس ${b(z)} لسه له طريق تاني.` : ''}`); };
    const ok = !!(a && z);
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv9-w" dir="ltr"><${Tabs} list=${START.map(x => x[0])} i=${s.k} set=${k => set(init(k))} label="Starting graph" />
      <svg className="dbv9-svg" viewBox="0 0 320 198" role="img" aria-label=${'Authorization graph. Holding SELECT: ' + list(E)}>
        ${s.cut.map((e, j) => { const p = arc(e[0], e[1]); return html`<g key=${'c' + j}><path className="dbv9-cut" d=${p.d} /><polygon className="dbv9-cut" points=${p.tip} /></g>`; })}
        ${E.map((e, j) => { const p = arc(e[0], e[1]); return html`<g key=${'e' + j}><path className=${e[2] ? '' : 'dbv9-noopt'} d=${p.d} /><polygon points=${p.tip} /></g>`; })}
        ${Object.keys(ND).map(u => u === 'S' ? html`<g key=${u}><rect x="122" y="3" width="76" height="26" rx="7" /><text x="160" y="21">System</text></g>` : html`<g key=${u} className=${cx('dbv9-nd', holds(E, u) && 'dbv9-has', a === u && 'dbv9-from', z === u && 'dbv9-to')} role="button" tabIndex="0" aria-label=${u} onClick=${() => tap(u)} onKeyDown=${ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tap(u); } }}><circle cx=${ND[u][1]} cy=${ND[u][2]} r="22" /><text x=${ND[u][1]} y=${ND[u][2] + 5}>${u}</text></g>`)}</svg>
      <p className="dbv9-who">${a || '?'} → ${z || '?'}</p>
      <div className="dbv9-act"><button disabled=${!ok} onClick=${() => give(true)}>GRANT with option</button><button disabled=${!ok} onClick=${() => give(false)}>GRANT, no option</button><button disabled=${!ok} onClick=${() => take('cas')}>REVOKE CASCADE</button><button disabled=${!ok} onClick=${() => take('res')}>REVOKE RESTRICT</button><button className="dbv9-wide" disabled=${!ok} onClick=${() => take('opt')}>REVOKE GRANT OPTION FOR</button></div></div></div>
      <${Cap} en=${s.en} ar=${s.ar} showAr=${ar} /><div className="fig-bar"><span className="dbv9-n">green = holds SELECT</span><span className="grow"></span><button className="fig-btn" onClick=${() => set(init(s.k))}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: the Bell-LaPadula gate ── */
  const LV = ['TS', 'S', 'C', 'U'], LN = ['top secret', 'secret', 'confidential', 'unclassified'];
  const may = (w, s, o) => w ? s >= o : s <= o;   // index 0 is the highest class: read needs class(S) >= class(O)
  function Blp({ ar }) {
    const [w, setW] = useState(0), [s, setS] = useState(1), [o, setO] = useState(2), ok = may(w, s, o), W = w ? 'write' : 'read';
    const fine = LV.filter((x, j) => may(w, s, j)), rel = s < o ? '>' : s > o ? '<' : '=';
    const cap = [`A subject with clearance <b>${LV[s]}</b> ${ok ? 'may' : 'may <b>not</b>'} ${W} an object of class <b>${LV[o]}</b>: ${w ? '*-Property, class(S) &lt;= class(O)' : 'Simple Security Property, class(S) &gt;= class(O)'}. He may ${W}: ${fine.join(', ')}.${!ok ? (w ? ' That is writing down ‡.' : ' That is reading up ‡.') : ''}`,
      `اللي معاه clearance <b>${LV[s]}</b> ${ok ? 'يقدر' : '<b>ما يقدرش</b>'} ${w ? 'يكتب في' : 'يقرا'} object مستواه <b>${LV[o]}</b>. المسموح له: ${b(fine.join(', '))}.${!ok ? (w ? ' دي كتابة لتحت ‡.' : ' دي قراية لفوق ‡.') : ''}`];
    const col = (t, v, set, hint) => html`<div><small>${t}</small>${LV.map((x, j) => html`<button key=${x} aria-pressed=${String(v === j)} className=${hint && fine.includes(x) && v !== j ? 'dbv9-may' : ''} aria-label=${t + ' ' + LN[j]} onClick=${() => set(j)}>${x} ${LN[j]}</button>`)}</div>`;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv9-w" dir="ltr"><${Tabs} list=${['Read', 'Write']} i=${w} set=${setW} label="Action" />
      <div className="dbv9-lv">${col('Subject', s, setS)}<div className="dbv9-mid"><span className=${ok ? 'dbv9-ok' : 'dbv9-bad'}>${ok ? '✓' : '✗'}<b>${ok ? 'allowed' : 'refused'}</b></span><b>${LV[s]} ${rel} ${LV[o]}</b></div>${col('Object', o, setO, 1)}</div>
      <p className="dbv9-key">Green frame: the objects this subject may ${W}.</p></div></div><${Cap} en=${cap[0]} ar=${cap[1]} showAr=${ar} /></figure>`;
  }

  /* ── section 12: encryption, really calculated with small primes (the numbers are ours) ── */
  const pw = (m, e, n) => { let r = 1; for (let i = 0; i < e; i++) r = r * m % n; return r; };
  const SAM = { n: 3 * 11, e: 3, d: 7 }, CO = { n: 5 * 11, e: 3, d: 27 };   // limit = p times q; e is public, d is secret
  function Keys({ ar }) {
    const [k, setK] = useState(0), [m, setM] = useState(4), S = [];
    if (k === 0) { const x = (m + 9) % 33;
      S.push(['You', 'the message', m, 'You and Sam share <b>one secret key</b>. Here it is 9: add 9.', 'إنت وسام معاكم <b>key سري واحد</b>. هنا هو 9: نجمع 9.']);
      S.push(['You', 'encrypt with the shared key', x, `The message ${m} travels as <b>${x}</b>.`, `الرسالة ${m} بتتبعت على إنها <b>${x}</b>.`]);
      S.push(['Intruder', 'has no key', x, 'He sees only the encoded data. But if he catches <b>the key</b> on its way, he reads everything: the weakness of DES.', 'شايف الكلام المشفر بس. لكن لو مسك <b>الـ key</b> وهو بيتبعت هيقرا كل حاجة: ودي نقطة ضعف DES.', 1]);
      S.push(['Sam', 'decrypt with the same key', (x + 33 - 9) % 33, 'Sam uses <b>the same key</b>. That is why it is called symmetric.', 'سام بيفك <b>بنفس الـ key</b>، عشان كده اسمه symmetric.']); }
    if (k === 1) { const x = pw(m, SAM.e, SAM.n);
      S.push(['You', 'the message', m, `Everybody knows Sam's public key: limit ${SAM.n}, e = ${SAM.e}.`, `الكل عارف الـ public key بتاع سام: الـ limit بـ ${SAM.n} والـ e بـ ${SAM.e}.`]);
      S.push(['You', "encrypt with Sam's public key", x, `${m} is multiplied ${SAM.e} times; the remainder of dividing by ${SAM.n} is <b>${x}</b>.`, `نضرب ${m} في نفسه ${SAM.e} مرات، وباقي القسمة على ${SAM.n} هو <b>${x}</b>.`]);
      S.push(['Intruder', 'tries the public key', pw(x, SAM.e, SAM.n), `The public key does not open it: he gets ${pw(x, SAM.e, SAM.n)}${pw(x, SAM.e, SAM.n) === m ? ', right by luck: small numbers are weak' : ', not ' + m}.`, `الـ public key مش بيفتحها: طلع له ${pw(x, SAM.e, SAM.n)}${pw(x, SAM.e, SAM.n) === m ? '، وده صدفة عشان الأرقام صغيرة' : ' مش ' + m}.`, 1]);
      S.push(['Sam', 'decrypt with his private key', pw(x, SAM.d, SAM.n), `Only Sam knows d = ${SAM.d}. He gets <b>${pw(x, SAM.d, SAM.n)}</b> back. The private key was <b>never sent</b>.`, `سام بس عارف الـ d (هنا ${SAM.d}). رجعت له <b>${pw(x, SAM.d, SAM.n)}</b>. والـ private key <b>عمره ما اتبعت</b>.`]); }
    if (k === 2) { const a = pw(m, SAM.d, SAM.n), x = pw(a, CO.e, CO.n), y = pw(x, CO.d, CO.n);
      S.push(['Sam', '1. his own private key', a, `The order is ${m}. Sam first applies <b>his private key</b>.`, `الطلب هو ${m}. سام بيستخدم <b>الـ private key بتاعه</b> الأول.`]);
      S.push(['Sam', "2. the company's public key", x, "Then he encrypts with the <b>company's public key</b>, so nobody else can read it.", 'وبعدين يشفر بـ <b>الـ public key بتاع الشركة</b>، فمحدش غيرها يقراه.']);
      S.push(['Company', '3. its private key', y, 'The company opens it with <b>its private key</b>.', 'الشركة بتفتحه بـ <b>الـ private key بتاعها</b>.']);
      S.push(['Company', "4. Sam's public key", pw(y, SAM.e, SAM.n), "Then applies <b>Sam's public key</b>. The order is readable, so <b>only Sam</b> could have made it. He cannot deny it.", 'وبعدين <b>الـ public key بتاع سام</b>. الطلب اتقرا، يعني <b>سام بس</b> اللي عمله، وما يقدرش ينكر.']); }
    const C = S.map(r => ({ en: r[3], ar: r[4] })), [i, ctl] = useRun(S.length, 3000), set = x => { setM(x); ctl.reset(); };
    return html`<${Frame} S=${C} i=${i} ctl=${ctl} ar=${ar}><${Tabs} list=${['Symmetric', 'Public-key', 'Who sent it?']} i=${k} set=${x => { setK(x); ctl.reset(); }} label="Method" />
      <div className="dbv9-num">message<button aria-label="smaller message" disabled=${m <= 2} onClick=${() => set(m - 1)}>−</button><b>${m}</b><button aria-label="bigger message" disabled=${m >= 9} onClick=${() => set(m + 1)}>+</button></div>
      <div className="dbv9-pipe">${S.map((r, j) => html`<div key=${j} className=${cx(j < i && 'dbv9-did', j === i && 'dbv9-now', r[5] && 'dbv9-spy')}><b>${r[0]}</b><span>${r[1]}</span><em>${j <= i ? r[2] : '?'}</em></div>`)}</div>
      <p className="dbv9-key">Small example numbers, chosen by us. Real keys are very large.</p></${Frame}>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-three': Three, 'db-accounts': Accounts, 'db-view': View, 'db-exam3': Exam3, 'db-graph': Graph, 'db-blp': Blp, 'db-keys': Keys });
})();

/* ── part L10 ── */
/* ── part L10 ── */
// Introduction to Database visuals, Lecture 10 (schema refinement and normal forms): test an FD on the real table, the anomalies played before and after the split, the join of a good and a bad split,
// the three ways to ‎1NF, the full example from ‎1NF to ‎3NF with dependency arrows, and an arrow follower that finds keys and the normal form. Every result is computed from the lecture's own tuples and FDs.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.dbv10-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.86rem; line-height:1.35; }
.dbv10-w p{ margin:0; }
.dbv10-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.dbv10-svg text{ fill:var(--ink); font-family:var(--body); font-size:14px; }
.dbv10-svg text.dbv10-hd{ font-weight:700; } .dbv10-svg text.dbv10-key{ text-decoration:underline; }
.dbv10-svg text.dbv10-k{ fill:var(--fig-k); font-weight:700; } .dbv10-svg text.dbv10-mu{ fill:var(--graphite); } .dbv10-svg text.dbv10-bad{ fill:var(--pen); font-weight:700; } .dbv10-svg text.dbv10-ok{ fill:var(--ok); font-weight:700; }
.dbv10-svg text.dbv10-tdim{ opacity:.35; }
.dbv10-c{ fill:var(--paper); stroke:var(--line); stroke-width:1.2; transition:fill .35s; }
.dbv10-c.dbv10-h{ fill:var(--paper-2); stroke:var(--graphite); }
.dbv10-c.dbv10-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); }
.dbv10-c.dbv10-warn{ fill:color-mix(in srgb, var(--warn) 24%, var(--paper)); stroke:var(--warn); }
.dbv10-c.dbv10-no{ fill:color-mix(in srgb, var(--pen) 20%, var(--paper)); stroke:var(--pen); }
.dbv10-c.dbv10-good{ fill:color-mix(in srgb, var(--ok) 20%, var(--paper)); stroke:var(--ok); }
.dbv10-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .dbv10-ln.dbv10-on{ stroke:var(--fig-k); stroke-width:2.6; } .dbv10-ln.dbv10-no{ stroke:var(--pen); stroke-width:2.6; } .dbv10-ln.dbv10-good{ stroke:var(--ok); stroke-width:2.6; }
.dbv10-tabs{ display:grid; gap:5px; margin-bottom:7px; align-items:stretch; }
.dbv10-tabs button{ font:700 .8rem/1.15 var(--body); min-height:34px; min-width:0; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv10-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv10-lab{ font-weight:700; margin:0 0 3px !important; font-size:.82rem; } .dbv10-lab span{ font-weight:500; color:var(--graphite); }
.dbv10-say{ border:1.5px solid var(--line); border-radius:9px; padding:6px 9px; background:var(--paper); margin-top:6px !important; text-align:center; font-weight:700; }
.dbv10-say.dbv10-no{ border-color:var(--pen); color:var(--pen); } .dbv10-say.dbv10-good{ border-color:var(--ok); color:var(--ok); }
.dbv10-fd{ display:grid; gap:3px; margin-top:6px; }
.dbv10-fd > div{ display:flex; justify-content:space-between; gap:6px; border:1.5px solid var(--line); border-radius:7px; padding:3px 8px; background:var(--paper); font:600 .8rem/1.3 var(--mono); }
.dbv10-fd > div.dbv10-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 15%, var(--paper)); }
.dbv10-att{ display:flex; flex-wrap:wrap; gap:5px; }
.dbv10-att button{ flex:1 1 auto; font:700 .8rem/1 var(--mono); min-height:36px; padding:0 7px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv10-att button.dbv10-got{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.dbv10-att button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
@media (prefers-reduced-motion: reduce){ .dbv10-c{ transition:none; } }
`;
  if (!document.getElementById('dbv10-css')) { const s = document.createElement('style'); s.id = 'dbv10-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = c => c ? ' dbv10-' + c : '';
  const Tabs = ({ n, items, v, set, label }) => html`<div className="dbv10-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Head = (x, y, r, k) => html`<path d="M-4.5 -7 L0 0 L4.5 -7" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'dbv10-ln' + cx(k)} strokeLinejoin="round" />`;
  // a table drawn in SVG. cols: [label, width, isKey]; rows: arrays of text; look(r, c) gives a cell class; r = -1 is the header
  const RH = 21;
  const Tb = ({ x = 1, y = 0, cols, rows, look = () => '', rh = RH }) => { let at = x; const xs = cols.map(c => { const v = at; at += c[1]; return v; });
    const cell = (r, c, s) => { const k = look(r, c) || ''; return html`<g key=${r + '-' + c}><rect x=${xs[c]} y=${y + (r + 1) * rh} width=${cols[c][1]} height=${rh} className=${'dbv10-c' + (r < 0 ? ' dbv10-h' : '') + cx(k)} />
      <text x=${xs[c] + cols[c][1] / 2} y=${y + (r + 1) * rh + rh / 2 + 5} textAnchor="middle" className=${(r < 0 ? 'dbv10-hd' + (cols[c][2] ? ' dbv10-key' : '') : '') + (k === 'no' ? ' dbv10-bad' : '')}>${s}</text></g>`; };
    return html`<g>${cols.map((c, j) => cell(-1, j, c[0]))}${rows.map((r, i) => r.map((s, j) => cell(i, j, s)))}</g>`; };
  // the five tuples of the lecture
  const COL = ['ssn', 'name', 'lot', 'rating', 'wage', 'hours'];
  const EMP = [['123-22-3666', 'Attishoo', 48, 8, 10, 40], ['231-31-5368', 'Smiley', 22, 8, 10, 30], ['131-24-3650', 'Smethurst', 35, 5, 7, 30], ['434-26-3751', 'Guldu', 35, 5, 7, 32], ['612-67-4134', 'Madayan', 35, 8, 10, 40]];
  const sh = s => String(s).slice(0, 3) + '…';

  /* ── section 1: choose X and Y; the table answers whether two tuples break X → Y ── */
  const RULE = { 0: [1, 2, 3, 4, 5], 3: [4] };
  function FdTest({ ar }) {
    const [x, setX] = useState(3), [y, setY] = useState(4), W = [40, 74, 34, 48, 46, 48], mid = W.map((w, j) => 5 + W.slice(0, j).reduce((a, b) => a + b, 0) + w / 2);
    let bad = null, same = new Set();
    EMP.forEach((r, i) => EMP.forEach((s, j) => { if (j > i && r[x] === s[x]) { if (r[y] !== s[y]) bad = bad || [i, j]; same.add(i); same.add(j); } }));
    const triv = x === y, rule = (RULE[x] || []).includes(y), n = COL[x] + ' → ' + COL[y], L = s => `<bdi dir="ltr">${s}</bdi>`;
    const look = (r, c) => c !== x && c !== y ? '' : r < 0 ? 'on' : bad ? (bad.includes(r) ? (c === y ? 'no' : 'warn') : '') : same.has(r) ? 'good' : '';
    const [en, a] = triv ? [`<b>${n}</b> is <b>trivial</b>: Y is part of X. It is always true and tells us nothing new ‡.`, `الـ FD دي <b>trivial</b>: الطرف اليمين هو نفسه الشمال. صح دايمًا ومش بتقول جديد ‡.`]
      : bad ? [`<b>Broken.</b> ${EMP[bad[0]][1]} and ${EMP[bad[1]][1]} have the same ${COL[x]} (${x ? EMP[bad[0]][x] : ''}) but ${COL[y]} ${EMP[bad[0]][y]} and ${EMP[bad[1]][y]}. So ${COL[x]} does <b>not</b> determine ${COL[y]}.`, `<b>مكسورة.</b> الصفين المتعلّمين ليهم نفس القيمة في العمود ${L(COL[x])} وقيمتين مختلفتين في ${L(COL[y])}، يبقى الأول <b>مش بيحدد</b> التاني.`]
        : rule ? [x === 0 ? `<b>True.</b> ssn is the <b>key</b>, so it determines every other column.` : `<b>True, and it is a rule of the company.</b> Same rating, same wage. See the repetition: (8, 10) three times, (5, 7) twice.`, x === 0 ? `<b>صح.</b> الـ ssn هو الـ <b>key</b>، فبيحدد كل الأعمدة التانية.` : `<b>صح، ودي قاعدة في الشركة.</b> نفس الـ rating يبقى نفس الأجر. وشوف التكرار: ${L('(8, 10)')} تلات مرات و ${L('(5, 7)')} مرتين.`]
          : [`<b>Not broken here</b>, but nobody told us it is a rule. One table can break an FD; it <b>cannot prove</b> that it always holds ‡.`, `<b>مش مكسورة هنا</b>، بس محدش قال إنها قاعدة. الجدول الواحد يقدر يكسر الـ FD، لكن <b>ما يقدرش يثبت</b> إنها صح دايمًا ‡.`];
    const a1 = mid[x], b1 = mid[y], h = 10 + Math.abs(a1 - b1) / 12, k = bad ? 'no' : 'on';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv10-w" dir="ltr">
      <p className="dbv10-lab">X <span>(determines)</span></p><${Tabs} n=${6} label="Choose X" items=${COL} v=${x} set=${setX} /><p className="dbv10-lab">Y <span>(is determined)</span></p><${Tabs} n=${6} label="Choose Y" items=${COL} v=${y} set=${setY} />
      <svg className="dbv10-svg" viewBox="0 0 300 168" role="img" aria-label=${'The five employees, testing ' + n + ': ' + (bad ? 'broken' : 'not broken')}>
        ${!triv && html`<g><path d=${`M${a1} 38V${38 - h}H${b1}V36`} className=${'dbv10-ln' + cx(k)} />${Head(b1, 37, 0, k)}</g>`}
        <${Tb} x=${5} y=${40} cols=${COL.map((c, j) => [c, W[j], j === 0])} rows=${EMP.map(r => [sh(r[0]), ...r.slice(1)])} look=${look} /></svg></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => { setX(3); setY(4); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 2: the same four operations on one table and on two tables ── */
  const CAP = {
    one: [
      ['The pair "rating 8, wage 10" is written <b>three</b> times, and "rating 5, wage 7" <b>two</b> times. Five cells to store two facts.', 'المعلومة إن 8 أجرها 10 مكتوبة <b>تلات</b> مرات، وإن 5 أجرها 7 <b>مرتين</b>. خمس خانات عشان معلومتين بس.'],
      ['Task: rating 8 is now paid 12 (our number). Somebody edits Attishoo only.', 'المطلوب: الـ rating رقم 8 أجره بقى 12 (رقم من عندنا). واحد عدّل صف Attishoo بس.', '<b>Update anomaly.</b> Rating 8 now has two wages, 12 and 10. The data is inconsistent.', 'دي <b>update anomaly</b>. الـ rating رقم 8 بقى له أجرين، 12 و 10. الداتا متناقضة.'],
      ['Task: store that the new rating 9 is paid 13 (our numbers). No employee has it yet.', 'المطلوب: نسجل إن الـ rating الجديد رقم 9 أجره 13 (أرقام من عندنا). ولسه مفيش موظف عليه.', '<b>Insertion anomaly.</b> The tuple needs an ssn, and a primary key cannot be NULL. The wage cannot be stored.', 'دي <b>insertion anomaly</b>. الصف محتاج ssn، والـ primary key ممنوع يكون NULL. فالأجر مش هيتسجل.'],
      ['Task: Smethurst and Guldu leave the company. Delete their tuples.', 'المطلوب: الموظفين Smethurst و Guldu سابوا الشركة. امسح صفوفهم.', '<b>Deletion anomaly.</b> Rating 5 disappeared with them. Nobody knows any more that it is paid 7.', 'دي <b>deletion anomaly</b>. الـ rating رقم 5 اختفى معاهم، ومحدش بقى عارف إن أجره 7.']],
    two: [
      ['Each wage is written <b>once</b>, in Wages. The rating stays in both tables to <b>link</b> them.', 'كل أجر مكتوب <b>مرة واحدة</b> في جدول Wages. والـ rating موجود في الجدولين عشان <b>يربطهم</b>.'],
      ['Same task: rating 8 is now paid 12.', 'نفس المطلوب: الـ rating رقم 8 أجره بقى 12.', '<b>Solved.</b> One single Wages tuple changes. No inconsistency is possible.', '<b>اتحلت.</b> صف واحد بس اتعدل في Wages، ومفيش تناقض ممكن يحصل.'],
      ['Same task: rating 9 is paid 13, and no employee has it.', 'نفس المطلوب: الـ rating رقم 9 أجره 13 ومفيش موظف عليه.', '<b>Solved.</b> Add (9, 13) to Wages. No employee is needed.', '<b>اتحلت.</b> ضيف صف في Wages، ومش محتاجين أي موظف.'],
      ['Same task: Smethurst and Guldu leave.', 'نفس المطلوب: الموظفين Smethurst و Guldu مشيوا.', '<b>Solved.</b> (5, 7) is still in Wages.', '<b>اتحلت.</b> الصف بتاع rating رقم 5 لسه موجود في Wages.']] };
  function Anomalies({ ar }) {
    const [m, setM] = useState(0), [k, setK] = useState(0), [d, setD] = useState(false), pick = (a, b) => { setM(a); setK(b); setD(false); };
    const c = CAP[m ? 'two' : 'one'][k], done = d && k > 0, one = !m;
    let rows = EMP.map(r => [sh(r[0]), r[1], r[3], r[4]]), wag = [[8, 10], [5, 7]];
    if (done && k === 1) { if (one) rows[0][3] = 12; else wag[0][1] = 12; }
    if (done && k === 2) { if (one) rows.push(['NULL', '?', 9, 13]); else wag.push([9, 13]); }
    if (done && k === 3) rows = rows.filter(r => r[2] !== 5);
    const look = (r, j) => { if (r < 0) return ''; const R = rows[r];
      if (one) { if (k === 0) return j > 1 ? (R[2] === 8 ? 'on' : 'warn') : ''; if (k === 1) return done && R[2] === 8 && j > 1 ? (r === 0 ? 'no' : 'warn') : ''; if (k === 2) return r === 5 ? 'no' : ''; if (k === 3 && !d) return R[2] === 5 ? 'warn' : ''; return ''; }
      return k === 3 && !d && R[2] === 5 ? 'warn' : ''; };
    const lw = (r, j) => r < 0 ? '' : k === 0 ? 'good' : done && ((k === 1 && r === 0) || (k === 2 && r === 2) || (k === 3 && r === 1)) ? 'good' : '';
    const C = [['ssn', 46, 1], ['name', 78], ['rating', 48], ['wage', 48]];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv10-w" dir="ltr">
      <${Tabs} n=${2} label="Design" items=${['One table', 'Two tables']} v=${m} set=${j => pick(j, k)} /><${Tabs} n=${4} label="Problem" items=${['Storage', 'Update', 'Insertion', 'Deletion']} v=${k} set=${j => pick(m, j)} />
      <svg className="dbv10-svg" viewBox="0 0 300 168" role="img" aria-label=${one ? 'Hourly_Emps in one table' : 'Hourly_Emps2 and Wages'}>
        <text x="2" y="14" className="dbv10-k">${one ? 'Hourly_Emps' : 'Hourly_Emps2'}</text>${!one && html`<text x="200" y="14" className="dbv10-k">Wages</text>`}
        <${Tb} x=${one ? 40 : 1} y=${20} cols=${one ? C : C.slice(0, 3)} rows=${one ? rows : rows.map(r => r.slice(0, 3))} look=${look} />
        ${!one && html`<${Tb} x=${200} y=${20} cols=${[['rating', 50, 1], ['wage', 48]]} rows=${wag} look=${lw} />`}
        ${one && done && k === 3 && html`<text x="150" y="126" textAnchor="middle" className="dbv10-bad">rating 5 → 7 is lost</text>`}</svg></div></div>
      <${Cap} en=${(done ? c[2] : c[0]) + (k === 0 ? '' : '')} ar=${done ? c[3] : c[1]} showAr=${ar} />
      <div className="fig-bar"><span className="dbv10-lab">lot and hours hidden</span><span className="grow"></span>${k > 0 && html`<button className=${'fig-btn' + (d ? '' : ' solid')} onClick=${() => setD(!d)}>${d ? '↻ Undo' : 'Do it'}</button>`}</div></figure>`;
  }

  /* ── section 5: natural join of the two pieces, one employee at a time ── */
  function JoinPlay({ ar }) {
    const [m, setM] = useState(0), [i, ctl] = useSteps(6, 2200), j = m ? 2 : 3;
    const seen = {}, right = []; EMP.forEach(r => { const k = r[j] + '-' + r[4]; if (!seen[k]) { seen[k] = 1; right.push([r[j], r[4]]); } });
    const out = []; EMP.slice(0, i).forEach((e, a) => right.forEach((w, b) => { if (w[0] === e[j]) out.push([a, b, e[1], w[1], w[1] === e[4]]); }));
    const cur = i - 1, hit = b => cur >= 0 && right[b][0] === EMP[cur][j], n = out.length, wrong = out.filter(o => !o[4]).length, nm = m ? 'lot' : 'rating', rn = m ? 'LotWage' : 'Wages';
    const names = right.filter(w => cur >= 0 && w[0] === EMP[cur][j]).length;
    const steps = [0, 1, 2, 3, 4, 5].map(s => s === 0
      ? { en: m ? '<b>Bad split:</b> the wage is stored with the <b>lot</b>. Lot 35 has two wages, so lot is <b>not a key</b>. Now join.' : '<b>Good split:</b> the common column is <b>rating</b>, the <b>key of Wages</b>. Now join the pieces again.', ar: m ? 'تقسيم <b>غلط</b>: الأجر متخزن مع الـ <b>lot</b>. الـ lot رقم 35 له أجرين، يعني <b>مش key</b>. يلا نعمل join.' : 'تقسيم <b>صح</b>: العمود المشترك هو <b>rating</b> وهو الـ <b>key بتاع Wages</b>. يلا نرجّعهم بـ join.' }
      : { en: `<b>${EMP[s - 1][1]}</b>, ${nm} ${EMP[s - 1][j]}: ${names} match${names > 1 ? 'es' : ''} in ${rn}${names > 1 ? ', so <b>one is false</b>' : ''}.` + (s === 5 ? (m ? ` <b>${n} tuples instead of 5:</b> more rows, less information.` : ' <b>5 tuples, exactly the original.</b> Lossless.') : ''),
        ar: `الموظف رقم ${s} له ${names > 1 ? '<b>صفين</b> مطابقين، يعني <b>واحد فيهم غلط</b>' : '<b>صف واحد</b> مطابق'}.` + (s === 5 ? (m ? ` النتيجة <b>${n} صفوف بدل 5</b>: الصفوف زادت والمعلومة ضاعت.` : ' النتيجة <b>5 صفوف زي الأصل بالظبط</b>، يعني lossless.') : '') });
    const y0 = 20, ym = r => y0 + (r + 1) * RH + RH / 2;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv10-w" dir="ltr">
      <${Tabs} n=${2} label="Which split" items=${['Split on rating', 'Split on lot']} v=${m} set=${v => { setM(v); ctl.go(0); }} />
      <svg className="dbv10-svg" viewBox="0 0 300 248" role="img" aria-label=${'Join on ' + nm + ': ' + n + ' tuples so far'}>
        <text x="2" y="14" className="dbv10-k">Hourly_Emps2</text><text x="196" y="14" className="dbv10-k">${rn}</text>
        <${Tb} x=${1} y=${y0} cols=${[['name', 80], [nm, 48]]} rows=${EMP.map(r => [r[1], r[j]])} look=${r => r >= 0 && r === cur ? 'on' : ''} />
        <${Tb} x=${196} y=${y0} cols=${[[nm, 50, !m], ['wage', 50]]} rows=${right} look=${r => r >= 0 && hit(r) ? (right[r][1] === EMP[cur][4] ? 'good' : 'no') : ''} />
        ${right.map((w, b) => hit(b) && html`<path key=${b} d=${`M130 ${ym(cur)}L195 ${ym(b)}`} className=${'dbv10-ln' + cx(w[1] === EMP[cur][4] ? 'good' : 'no')} />`)}
        <text x="2" y="164" className="dbv10-hd">Join: ${n} tuple${n === 1 ? '' : 's'}${wrong ? ', ' + wrong + ' false' : ''}</text>
        ${out.map((o, q) => html`<text key=${q} x=${4 + (q % 2) * 150} y=${184 + Math.floor(q / 2) * 19} className=${o[4] ? 'dbv10-ok' : 'dbv10-bad'}>${o[4] ? '✓' : '✗'} ${o[2]}, ${o[3]}</text>`)}</svg></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 8: DEPARTMENT and the three ways to ‎1NF. The manager's number is shortened to its first digits ── */
  const DEP = [['Research', 5, '333445555', ['Bellaire', 'Sugarland', 'Houston']], ['Administration', 4, '987654321', ['Stafford']], ['Headquarters', 1, '888665555', ['Houston']]];
  function FirstNF({ ar }) {
    const [w, setW] = useState(0), flat = DEP.flatMap(d => d[3].map(l => [d[0], d[1], sh(d[2]), l])), max = Math.max(...DEP.map(d => d[3].length));
    const wide = DEP.map(d => [d[1], ...Array.from({ length: max }, (_, q) => d[3][q] || 'NULL')]), nul = wide.flat().filter(v => v === 'NULL').length;
    const D = [['Dname', 98], ['Dnumber', 68, 1], ['Dmgr', 46]];
    const C = [
      ['<b>Not in ‎1NF.</b> The field of department 5 holds a <b>set of three values</b>. In ‎1NF every value must be atomic.', 'الجدول <b>مش ‎1NF</b>. خانة قسم 5 فيها <b>مجموعة من تلات قيم</b>، والـ ‎1NF عايزة قيمة واحدة في كل خانة.'],
      [`<b>Way 1, separate relation:</b> ${DEP.length} + ${flat.length} tuples. The key of DEPT_LOCATIONS is <b>both columns</b>. No redundancy, no limit on locations: the best way ‡.`, `الطريقة الأولى، <b>جدول منفصل</b>: عندنا ${DEP.length} صفوف و ${flat.length} صفوف. الـ key في الجدول الجديد هو <b>العمودين مع بعض</b>. مفيش تكرار ولا حد أقصى، ودي الأحسن ‡.`],
      ['<b>Way 2, expand the key</b> to (Dnumber, Dlocation). It is ‎1NF, but <b>redundant</b>: Research and its manager are written 3 times.', 'الطريقة التانية، <b>نكبّر الـ key</b> ويبقى العمودين. ده ‎1NF بس فيه <b>تكرار</b>: اسم Research ومديره مكتوبين 3 مرات.'],
      [`<b>Way 3, several columns</b> (the maximum is ${max}): <b>${nul} NULLs</b>, a false order among the locations, and harder queries.`, `الطريقة التالتة، <b>كذا عمود</b> (أقصى عدد هو ${max}): طلع <b>${nul} قيم NULL</b>، وترتيب وهمي للأماكن، والبحث أصعب.`]][w];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv10-w" dir="ltr">
      <${Tabs} n=${4} label="Way" items=${['Start', 'Way 1', 'Way 2', 'Way 3']} v=${w} set=${setW} />
      <svg className="dbv10-svg" viewBox=${'0 0 300 ' + [140, 246, 152, 128][w]} role="img" aria-label=${['DEPARTMENT with a set of locations in one field', 'DEPARTMENT and DEPT_LOCATIONS', 'One row for each location', 'Three location columns with NULL values'][w]}>
        ${w === 0 && html`<g><text x="2" y="14" className="dbv10-k">DEPARTMENT</text><${Tb} x=${1} y=${20} cols=${[...D, ['Dlocations', 84]]} rows=${[]} />
          ${DEP.map((d, i) => { const y = [41, 98, 119][i], h = i ? 21 : 57; return html`<g key=${i}>${[[1, 98, [d[0]]], [99, 68, [d[1]]], [167, 46, [sh(d[2])]], [213, 84, i ? ['{' + d[3][0] + '}'] : ['{Bellaire,', 'Sugarland,', 'Houston}']]].map(([x, W, t], c) => html`<g key=${c}><rect x=${x} y=${y} width=${W} height=${h} className=${'dbv10-c' + (c === 3 ? (i ? ' dbv10-warn' : ' dbv10-no') : '')} />${t.map((s, q) => html`<text key=${q} x=${x + W / 2} y=${y + h / 2 + 5 + (q - (t.length - 1) / 2) * 17} textAnchor="middle">${s}</text>`)}</g>`)}</g>`; })}</g>`}
        ${w === 1 && html`<g><text x="2" y="14" className="dbv10-k">DEPARTMENT</text><${Tb} x=${1} y=${18} cols=${D} rows=${DEP.map(d => [d[0], d[1], sh(d[2])])} look=${(r, c) => r >= 0 && c === 1 ? 'on' : ''} />
          <text x="102" y="116" className="dbv10-k">DEPT_LOCATIONS</text><${Tb} x=${101} y=${120} cols=${[['Dnumber', 66, 1], ['Dlocation', 84, 1]]} rows=${flat.map(f => [f[1], f[3]])} look=${(r, c) => r >= 0 ? (c ? 'good' : 'on') : ''} /></g>`}
        ${w === 2 && html`<g><text x="2" y="14" className="dbv10-k">DEPARTMENT</text><${Tb} x=${1} y=${20} cols=${[...D, ['Dlocation', 84, 1]]} rows=${flat} look=${(r, c) => r >= 0 && r < 3 && (c === 0 || c === 2) ? 'warn' : ''} /></g>`}
        ${w === 3 && html`<g><text x="2" y="14" className="dbv10-k">DEPARTMENT</text><text x="106" y="14" className="dbv10-mu">(+ Dname, Dmgr)</text><${Tb} x=${1} y=${24} cols=${[['Dnumber', 65, 1], ['Dlocation1', 77], ['Dlocation2', 77], ['Dlocation3', 77]]} rows=${wide} look=${(r, c) => r >= 0 && wide[r][c] === 'NULL' ? 'no' : ''} /></g>`}</svg></div></div>
      <${Cap} en=${C[0]} ar=${C[1]} showAr=${ar} />
      <div className="fig-bar"><span className="dbv10-lab">Dmgr = Dmgr_ssn</span><span className="grow"></span><button className="fig-btn" onClick=${() => setW(0)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 11: the full example. A relation is a strip of boxes; each dependency is an arrow under it ── */
  const AW = { SSN: 46, Pno: 42, Name: 52, Dno: 42, Salary: 56, Hours: 52 };
  function strip(name, form, at, key, fds, y, look) { let x = 3; const X = {}; at.forEach(a => { X[a] = [x, AW[a]]; x += AW[a]; }); const m = a => X[a][0] + X[a][1] / 2, base = y + 46;
    return html`<g key=${name}><text x="3" y=${y + 15} className="dbv10-k">${name}</text>${form && html`<text x="296" y=${y + 15} textAnchor="end" className=${/not/.test(form) ? 'dbv10-bad' : 'dbv10-ok'}>${form}</text>`}
      ${at.map(a => html`<g key=${a}><rect x=${X[a][0]} y=${y + 21} width=${AW[a]} height="24" className=${'dbv10-c' + (key.includes(a) ? ' dbv10-on' : '')} /><text x=${m(a)} y=${y + 38} textAnchor="middle" className=${'dbv10-hd' + (key.includes(a) ? ' dbv10-key' : '')}>${a}</text></g>`)}
      ${fds.map(([l, r, k], q) => { const yy = base + 10 + q * 13, both = l.length > 1, sx = both ? (m(l[0]) + m(l[1])) / 2 : m(l[0]) + (key.includes(l[0]) ? 0 : -8), off = !both && !key.includes(l[0]) ? 8 : 0, far = Math.max(...r.map(m));
        return html`<g key=${q}>${both && html`<path d=${`M${m(l[0])} ${base}v5H${m(l[1])}v-5`} className=${'dbv10-ln' + cx(k)} />`}<path d=${`M${sx} ${base + (both ? 5 : 0)}V${yy}H${far + off}`} className=${'dbv10-ln' + cx(k)} />${r.map(a => { const tx = m(a) + off; return html`<g key=${a}><path d=${`M${tx} ${yy}V${base + 2}`} className=${'dbv10-ln' + cx(k)} />${Head(tx, base + 1, 180, k)}</g>`; })}</g>`; })}</g>`; }
  function NfSteps({ ar }) {
    const L = s => `<span class="ltr">${s}</span>`;
    const steps = [
      { en: '<b>The relation.</b> The key is <b>(SSN, Pno)</b>. All employees in one department have the same salary. All values are atomic: ‎1NF.', ar: 'الجدول الأصلي، والـ key هو <b>العمودين الأول والتاني مع بعض</b>. كل موظفين القسم الواحد مرتبهم واحد، وكل القيم atomic، يعني ‎1NF.' },
      { en: '<b>Step 1, the dependencies.</b> (SSN, Pno) → Hours. SSN → Name, Dno, Salary. Dno → Salary.', ar: 'الخطوة الأولى، <b>اكتب الـ dependencies</b> وارسم سهم لكل واحدة:' + L('(SSN, Pno) → Hours') + L('SSN → Name, Dno, Salary') + L('Dno → Salary') },
      { en: '<b>Step 2, check ‎2NF.</b> The red arrows start at <b>SSN alone</b>, a part of the key. Name, Dno and Salary are not FFD: <b>not in ‎2NF</b>.', ar: 'الخطوة التانية، <b>هل هو ‎2NF؟</b> الأسهم الحمرا طالعة من <b>SSN لوحده</b>، يعني جزء من الـ key. يبقى <b>مش ‎2NF</b>.' },
      { en: '<b>Step 3, divide.</b> SSN takes what depends on it into <b>R1</b>. The full key keeps Hours in <b>R2</b>.', ar: 'الخطوة التالتة، <b>قسّم</b>: الـ SSN ياخد اللي معتمد عليه في <b>R1</b>، والـ key الكامل يفضل مع الساعات في <b>R2</b>.' },
      { en: '<b>Step 4, check ‎3NF.</b> In R1 the red arrow goes from <b>Dno to Salary</b>, two non-key attributes: <b>not in ‎3NF</b>.', ar: 'الخطوة الرابعة، <b>هل هو ‎3NF؟</b> في R1 السهم الأحمر من <b>Dno لـ Salary</b>، والاتنين non-key، يبقى <b>مش ‎3NF</b>.' },
      { en: '<b>Final answer: R2, R3 and R4</b>, all in ‎3NF. R1 was replaced. Dno stays in R3 to link it to R4.', ar: 'الإجابة النهائية <b>تلات جداول: R2 و R3 و R4</b>، وكلهم ‎3NF. الجدول R1 راح، والـ Dno فضل في R3 عشان يربطه بـ R4.' }];
    const [i, ctl] = useSteps(6, 4200), K = ['SSN', 'Pno'];
    const E = [[K, ['Hours'], i === 1 ? 'on' : ''], [['SSN'], ['Name', 'Dno', 'Salary'], i === 2 ? 'no' : 'on'], [['Dno'], ['Salary'], i === 1 ? 'on' : '']];
    const r1 = [[['SSN'], ['Name', 'Dno', 'Salary'], ''], [['Dno'], ['Salary'], 'no']], r2 = [[K, ['Hours'], 'good']];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv10-w" dir="ltr"><svg className="dbv10-svg" viewBox="0 0 300 218" role="img" aria-label=${['The relation Employee', 'Its three dependencies', 'SSN alone determines three attributes', 'Divided into R1 and R2', 'Dno determines Salary in R1', 'Three relations in ‎3NF'][i]}>
      ${i < 3 ? strip('Employee', i === 0 ? '‎1NF' : i === 2 ? 'not ‎2NF' : '', ['SSN', 'Pno', 'Name', 'Dno', 'Salary', 'Hours'], K, i === 0 ? [] : E, 50)
        : i < 5 ? html`<g>${strip('R1', i === 3 ? '‎2NF' : 'not ‎3NF', ['SSN', 'Name', 'Dno', 'Salary'], ['SSN'], i === 3 ? r1.map(f => [f[0], f[1], 'on']) : r1, 10)}${strip('R2', '‎3NF', ['SSN', 'Pno', 'Hours'], K, r2, 122)}</g>`
          : html`<g>${strip('R2', '‎3NF', ['SSN', 'Pno', 'Hours'], K, r2, 0)}${strip('R3', '‎3NF', ['SSN', 'Name', 'Dno'], ['SSN'], [[['SSN'], ['Name', 'Dno'], 'good']], 73)}${strip('R4', '‎3NF', ['Dno', 'Salary'], ['Dno'], [[['Dno'], ['Salary'], 'good']], 146)}</g>`}</svg></div></div>
      <${Cap} ...${steps[i]} showAr=${ar} /><${Bar} steps=${steps} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: follow the arrows from any set of attributes; keys and the normal form are computed ── */
  const REL = [
    { t: 'Enroll', at: ['StId', 'CourseNo', 'SName', 'RoomNo', 'Building', 'Grade'], fd: [[['StId', 'CourseNo'], ['Grade']], [['StId'], ['SName']], [['CourseNo'], ['RoomNo']], [['RoomNo'], ['Building']]] },
    { t: 'Employee', at: ['SSN', 'Name', 'Sex', 'Dno', 'Salary'], fd: [[['SSN'], ['Name', 'Sex', 'Dno', 'Salary']], [['Dno'], ['Salary']]] },
    { t: 'R (8.3.3)', at: ['A', 'B', 'C', 'D'], fd: [[['A', 'B'], ['C', 'D']], [['B'], ['C']]] },
    { t: 'WORKS', at: ['SSN', 'Name', 'Pno', 'Hours'], fd: [[['SSN', 'Pno'], ['Hours']], [['Name', 'Pno'], ['Hours']], [['SSN'], ['Name']], [['Name'], ['SSN']]] }];
  const sub = (a, b) => a.every(v => b.includes(v));
  const reach = (R, X) => { const got = X.slice(), used = []; for (let go = true; go;) { go = false; R.fd.forEach((f, q) => { if (!used.includes(q) && sub(f[0], got)) { used.push(q); f[1].forEach(v => { if (!got.includes(v)) got.push(v); }); go = true; } }); } return { got, used }; };
  const sets = at => { const o = []; for (let b = 1; b < 1 << at.length; b++) o.push(at.filter((_, q) => b >> q & 1)); return o.sort((a, b) => a.length - b.length); };
  const keysOf = R => { const o = []; sets(R.at).forEach(s => { if (reach(R, s).got.length === R.at.length && !o.some(k => sub(k, s))) o.push(s); }); return o; };
  // the course's definitions: with one key check ‎2NF then ‎3NF; with several candidate keys only BCNF is suitable
  const formOf = R => { const ks = keysOf(R), bc = R.fd.every(f => reach(R, f[0]).got.length === R.at.length); if (ks.length > 1) return bc ? 'BCNF' : 'not BCNF'; const k = ks[0], non = R.at.filter(a => !k.includes(a));
    if (sets(k).some(s => s.length < k.length && non.some(a => reach(R, s).got.includes(a)))) return '‎1NF, not ‎2NF'; if (sets(non).some(s => non.some(a => !s.includes(a) && reach(R, s).got.includes(a)))) return '‎2NF, not ‎3NF'; return bc ? '‎3NF and BCNF' : '‎3NF'; };
  function Arrows({ ar }) {
    const [r, setR] = useState(0), [x, setX] = useState([]), [ans, setAns] = useState(false), R = REL[r], { got, used } = reach(R, x), all = got.length === R.at.length, ks = keysOf(R), isKey = ks.some(k => k.length === x.length && sub(k, x));
    const p = k => k.length > 1 ? '(' + k.join(', ') + ')' : k[0], tog = a => setX(x.includes(a) ? x.filter(v => v !== a) : R.at.filter(v => v === a || x.includes(v)));
    const [en, a] = !x.length ? ['Tap one or more attributes. Every dependency whose <b>whole left side</b> you hold gives you its right side.', 'دوس على عمود أو أكتر. أي dependency معاك <b>طرفها الشمال كله</b> بتديك الطرف اليمين.']
      : isKey ? ['It reaches <b>everything</b>, and no smaller part of it does: it is a <b>candidate key</b>.', 'وصل <b>لكل الأعمدة</b>، ومفيش جزء أصغر منه بيوصل، يبقى ده <b>candidate key</b>.']
        : all ? ['It reaches everything, but a <b>smaller part</b> is enough. So it is <b>not a candidate key</b>.', 'وصل لكل الأعمدة، بس <b>جزء أصغر</b> منه كفاية. يبقى <b>مش candidate key</b>.']
          : [`It reaches ${got.length} of ${R.at.length} attributes, so it is <b>not a key</b>.` + (used.length ? ' If it is a determinant, look at what it gives: that may need its own relation.' : ''), `وصل لـ ${got.length} من ${R.at.length} أعمدة، يبقى <b>مش key</b>.` + (used.length ? ' ولو هو determinant بص بيحدد إيه، لأن ده ممكن يحتاج جدول لوحده.' : '')];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv10-w" dir="ltr">
      <${Tabs} n=${4} label="Relation" items=${REL.map(q => q.t)} v=${r} set=${j => { setR(j); setX([]); setAns(false); }} />
      <div className="dbv10-att">${R.at.map(v => html`<button key=${v} aria-pressed=${String(x.includes(v))} className=${got.includes(v) ? 'dbv10-got' : ''} onClick=${() => tog(v)}>${v}</button>`)}</div>
      <div className="dbv10-fd">${R.fd.map((f, q) => html`<div key=${q} className=${used.includes(q) ? 'dbv10-on' : ''}><span>${p(f[0])} → ${f[1].join(', ')}</span><span>${used.includes(q) ? '✓' : ''}</span></div>`)}</div>
      <p className="dbv10-say">${ans ? html`Key: ${ks.map(p).join(' and ')}<br/>${formOf(R)}` : 'Which form is it? Decide first.'}</p></div></div>
      <${Cap} en=${en + ' ‡'} ar=${a + ' ‡'} showAr=${ar} />
      <div className="fig-bar"><button className="fig-btn" onClick=${() => setAns(!ans)}>${ans ? 'Hide the form' : 'Key and form'}</button><span className="grow"></span><button className="fig-btn" onClick=${() => { setX([]); setAns(false); }}>↻ Reset</button></div></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-fd-test': FdTest, 'db-anomalies': Anomalies, 'db-join-play': JoinPlay, 'db-first-nf': FirstNF, 'db-nf-steps': NfSteps, 'db-key-finder': Arrows });
})();

/* ── part L11 ── */
/* ── part L11 ── */
// Introduction to Database visuals, Lecture 11 (parallel and distributed databases): where the data is in four systems, the three parallel architectures, the speed-up graph with interference,
// fragmentation cut and rebuilt, replicas when a site fails, synchronous against asynchronous updates, two-phase commit. Results are computed from the lecture's own data.
(function () {
  const { useState } = React;
  const { html, useSteps, Cap, Bar } = window.FIGKIT;
  const CSS = `
.dbv11-w{ max-width:460px; margin:0 auto; color:var(--ink); font-size:.86rem; line-height:1.35; }
.dbv11-w p{ margin:0; }
.dbv11-svg{ display:block; width:100%; height:auto; max-width:460px !important; margin:0 auto; }
.dbv11-svg text{ fill:var(--ink); font-family:var(--body); font-size:14px; }
.dbv11-svg text.dbv11-hd{ font-weight:700; } .dbv11-svg text.dbv11-key{ text-decoration:underline; }
.dbv11-svg text.dbv11-k{ fill:var(--fig-k); font-weight:700; } .dbv11-svg text.dbv11-mu{ fill:var(--graphite); } .dbv11-svg text.dbv11-bad{ fill:var(--pen); font-weight:700; } .dbv11-svg text.dbv11-ok{ fill:var(--ok); font-weight:700; }
.dbv11-svg text.dbv11-tdim{ opacity:.35; }
.dbv11-c{ fill:var(--paper); stroke:var(--line); stroke-width:1.2; transition:fill .35s; }
.dbv11-c.dbv11-h{ fill:var(--paper-2); stroke:var(--graphite); }
.dbv11-c.dbv11-on{ fill:color-mix(in srgb, var(--fig-k) 24%, var(--paper)); stroke:var(--fig-k); }
.dbv11-c.dbv11-warn{ fill:color-mix(in srgb, var(--warn) 24%, var(--paper)); stroke:var(--warn); }
.dbv11-c.dbv11-no{ fill:color-mix(in srgb, var(--pen) 20%, var(--paper)); stroke:var(--pen); }
.dbv11-c.dbv11-good{ fill:color-mix(in srgb, var(--ok) 20%, var(--paper)); stroke:var(--ok); }
.dbv11-ln{ fill:none; stroke:var(--graphite); stroke-width:2; } .dbv11-ln.dbv11-on{ stroke:var(--fig-k); stroke-width:2.6; } .dbv11-ln.dbv11-no{ stroke:var(--pen); stroke-width:2.6; } .dbv11-ln.dbv11-good{ stroke:var(--ok); stroke-width:2.6; }
.dbv11-tabs{ display:grid; gap:5px; margin-bottom:7px; align-items:stretch; }
.dbv11-tabs button{ font:700 .8rem/1.15 var(--body); min-height:34px; min-width:0; padding:4px 2px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv11-tabs button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv11-lab{ font-weight:700; margin:0 0 3px !important; font-size:.82rem; } .dbv11-lab span{ font-weight:500; color:var(--graphite); }
.dbv11-say{ border:1.5px solid var(--line); border-radius:9px; padding:6px 9px; background:var(--paper); margin-top:6px !important; text-align:center; font-weight:700; }
.dbv11-say.dbv11-no{ border-color:var(--pen); color:var(--pen); } .dbv11-say.dbv11-good{ border-color:var(--ok); color:var(--ok); }
.dbv11-fd{ display:grid; gap:3px; margin-top:6px; }
.dbv11-fd > div{ display:flex; justify-content:space-between; gap:6px; border:1.5px solid var(--line); border-radius:7px; padding:3px 8px; background:var(--paper); font:600 .8rem/1.3 var(--mono); }
.dbv11-fd > div.dbv11-on{ border-color:var(--fig-k); background:color-mix(in srgb, var(--fig-k) 15%, var(--paper)); }
.dbv11-att{ display:flex; flex-wrap:wrap; gap:5px; }
.dbv11-att button{ flex:1 1 auto; font:700 .8rem/1 var(--mono); min-height:36px; padding:0 7px; border-radius:8px; border:1.5px solid var(--line); background:var(--paper); color:var(--ink); cursor:pointer; }
.dbv11-att button.dbv11-got{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 18%, var(--paper)); }
.dbv11-att button[aria-pressed="true"]{ background:var(--fig-s); border-color:transparent; color:#fff; }
.dbv11-w input[type=range]{ width:100%; accent-color:var(--fig-k); height:30px; margin:0; }
.dbv11-svg text.dbv11-wh{ fill:#fff; font-weight:700; } .dbv11-off{ opacity:.35; }
.dbv11-ln.dbv11-soft{ stroke-dasharray:5 5; }
.dbv11-nums{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; text-align:center; } .dbv11-nums > div{ border:1.5px solid var(--line); border-radius:8px; background:var(--paper); padding:3px 2px; font-size:.78rem; } .dbv11-nums b{ display:block; font-size:1rem; }
@media (prefers-reduced-motion: reduce){ .dbv11-c{ transition:none; } }
`;
  if (!document.getElementById('dbv11-css')) { const s = document.createElement('style'); s.id = 'dbv11-css'; s.textContent = CSS; document.head.appendChild(s); }
  const cx = c => c ? ' dbv11-' + c : '';
  const Tabs = ({ n, items, v, set, label }) => html`<div className="dbv11-tabs" role="group" aria-label=${label} style=${{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} aria-pressed=${String(v === j)} onClick=${() => set(j)}>${x}</button>`)}</div>`;
  const Head = (x, y, r, k) => html`<path d="M-4.5 -7 L0 0 L4.5 -7" transform=${`translate(${x} ${y}) rotate(${r})`} className=${'dbv11-ln' + cx(k)} strokeLinejoin="round" />`;
  // a table drawn in SVG. cols: [label, width, isKey]; rows: arrays of text; look(r, c) gives a cell class; r = -1 is the header
  const RH = 21;
  const Tb = ({ x = 1, y = 0, cols, rows, look = () => '', rh = RH }) => { let at = x; const xs = cols.map(c => { const v = at; at += c[1]; return v; });
    const cell = (r, c, s) => { const k = look(r, c) || ''; return html`<g key=${r + '-' + c}><rect x=${xs[c]} y=${y + (r + 1) * rh} width=${cols[c][1]} height=${rh} className=${'dbv11-c' + (r < 0 ? ' dbv11-h' : '') + cx(k)} />
      <text x=${xs[c] + cols[c][1] / 2} y=${y + (r + 1) * rh + rh / 2 + 5} textAnchor="middle" className=${(r < 0 ? 'dbv11-hd' + (cols[c][2] ? ' dbv11-key' : '') : '') + (k === 'no' ? ' dbv11-bad' : '')}>${s}</text></g>`; };
    return html`<g>${cols.map((c, j) => cell(-1, j, c[0]))}${rows.map((r, i) => r.map((s, j) => cell(i, j, s)))}</g>`; };
  const Bx = (x, y, w, h, s, k, t) => html`<g><rect x=${x} y=${y} width=${w} height=${h} rx="6" className=${'dbv11-c' + cx(k)} /><text x=${x + w / 2} y=${y + h / 2 + 5} textAnchor="middle" className=${'dbv11-hd' + (t ? ' dbv11-' + t : '')}>${s}</text></g>`;
  const Cyl = (x, y, w, h, s, k) => html`<g><path d=${`M${x} ${y + 5}v${h - 10}c0 7 ${w} 7 ${w} 0v${10 - h}c0 -7 ${-w} -7 ${-w} 0c0 7 ${w} 7 ${w} 0`} className=${'dbv11-c' + cx(k)} /><text x=${x + w / 2} y=${y + h / 2 + 8} textAnchor="middle" className="dbv11-hd">${s}</text></g>`;
  const Ln = (d, k) => html`<path d=${d} className=${'dbv11-ln' + cx(k)} />`;

  /* ── section 3: four systems, one question: where is the data? ── */
  function Where({ ar }) {
    const [m, setM] = useState(3);
    const C = [
      ['<b>Centralized:</b> the database resides on a <b>single computer</b>. No network is needed.', 'الـ <b>centralized</b>: الـ database على <b>كمبيوتر واحد</b>، ومش محتاجة شبكة.'],
      ['<b>Distributed processing:</b> a <b>centralized</b> database accessed over a network. Four sites, but <b>only one has a DB</b>. Not a DDBMS.', 'الـ <b>distributed processing</b>: الـ database <b>مركزية</b> وبندخل عليها من الشبكة. أربع مواقع و<b>واحد بس عنده DB</b>. ده مش DDBMS.'],
      ['<b>Parallel DBMS:</b> one system with <b>many processors and disks</b>, for performance. Not a DDBMS.', 'الـ <b>parallel DBMS</b>: سيستم واحد فيه <b>كذا processor و disk</b> عشان الأداء. ده برضه مش DDBMS.'],
      ['<b>Distributed DBMS:</b> <b>several sites have their own DB</b> (1, 2 and 4) and their own DBMS. The user sees <b>one</b> database.', 'الـ <b>distributed DBMS</b>: <b>كذا موقع عنده DB</b> (1 و 2 و 4) وعنده DBMS. والمستخدم شايفها database <b>واحدة</b>.']][m];
    const S = [[4, 6], [216, 6], [4, 118], [216, 118]], db = m === 1 ? [1, 0, 0, 0] : [1, 1, 0, 1];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <${Tabs} n=${2} label="System" items=${['Centralized', 'Distributed processing', 'Parallel DBMS', 'Distributed DBMS']} v=${m} set=${setM} />
      <svg className="dbv11-svg" viewBox="0 0 300 172" role="img" aria-label=${['One computer with its database', 'Four sites on a network and one database', 'One system with four processors and four disks', 'Four sites on a network, three of them with a database'][m]}>
        ${m === 0 && html`<g>${Bx(95, 24, 110, 44, 'One DBMS', 'on')}${Ln('M150 68V96', 'on')}${Cyl(115, 96, 70, 52, 'DB', 'good')}</g>`}
        ${m === 2 && html`<g><rect x="4" y="6" width="292" height="160" rx="10" className="dbv11-c dbv11-h" /><text x="150" y="26" textAnchor="middle" className="dbv11-k">One system</text>${[0, 1, 2, 3].map(i => html`<g key=${i}>${Bx(16 + i * 70, 38, 58, 28, 'CPU', 'on')}${Ln(`M${45 + i * 70} 66V84`)}${Ln(`M${45 + i * 70} 104V118`)}${Cyl(20 + i * 70, 118, 50, 40, 'Disk', 'good')}</g>`)}${Bx(16, 82, 268, 24, 'interconnection network')}</g>`}
        ${(m === 1 || m === 3) && html`<g>${S.map(([x, y], i) => html`<g key=${i}>${Ln(`M${x + 40} ${y + 24}L150 86`)}</g>`)}<ellipse cx="150" cy="86" rx="54" ry="24" className="dbv11-c dbv11-h" /><text x="150" y="91" textAnchor="middle" className="dbv11-hd">Network</text>
          ${S.map(([x, y], i) => html`<g key=${i}>${Bx(x, y, 80, 28, 'Site ' + (i + 1), db[i] ? 'on' : '')}${db[i] ? Cyl(i % 2 ? x - 46 : x + 84, y - 3, 42, 34, 'DB', 'good') : null}</g>`)}</g>`}</svg></div></div>
      <${Cap} en=${C[0]} ar=${C[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setM(3)}>↻ Reset</button></div></figure>`;
  }

  /* ── section 4: the three architectures, and the road of one request ── */
  function Arch({ ar }) {
    const [m, setM] = useState(0), [q, setQ] = useState(false), X = [6, 106, 206];
    const C = [
      ['<b>Shared memory:</b> all CPUs use one <b>common memory</b> and all the disks. Cheap communication, but <b>memory contention</b> beyond a few tens of CPUs.', 'الـ <b>shared memory</b>: كل الـ CPUs على <b>نفس الـ memory</b> ونفس الـ disks. الاتصال رخيص، بس لو كتروا بيحصل <b>زحمة على الـ memory</b>.', 'CPU 1 wants data of disk 3: through the network into the <b>shared memory</b>. Everybody uses this same road.', 'الـ CPU الأول عايز داتا من الـ disk التالت: بتعدي على الشبكة وتدخل الـ <b>memory المشتركة</b>. والكل ماشي في نفس الطريق.'],
      ['<b>Shared disk:</b> each CPU has a <b>private memory</b> and reaches <b>all disks</b> through the network.', 'الـ <b>shared disk</b>: كل CPU له <b>memory خاصة</b>، وبيوصل <b>لكل الـ disks</b> عن طريق الشبكة.', 'CPU 1 reads disk 3 directly into its own memory. The problem: <b>large amounts of data</b> are shipped through the network.', 'الـ CPU الأول بيقرا الـ disk التالت على طول في الـ memory بتاعته. المشكلة إن <b>داتا كتير</b> بتعدي على الشبكة.'],
      ['<b>Shared nothing:</b> each CPU has its <b>own memory and disk</b>. The book: the best for <b>large</b> parallel systems.', 'الـ <b>shared nothing</b>: كل CPU له <b>memory و disk لوحده</b>. والكتاب بيقول الأحسن للأنظمة <b>الكبيرة</b>.', 'CPU 1 cannot touch disk 3. It sends a message to <b>CPU 3</b>, which reads its own disk and answers.', 'الـ CPU الأول ما يقدرش يلمس الـ disk التالت. بيبعت رسالة <b>للـ CPU التالت</b>، وده يقرا من الـ disk بتاعه ويرد.']][m];
    const net = m === 2 ? 14 : m === 1 ? 98 : 56, k = q ? 'on' : '', road = q ? 'on' : '';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <${Tabs} n=${3} label="Architecture" items=${['Shared memory', 'Shared disk', 'Shared nothing']} v=${m} set=${j => { setM(j); setQ(false); }} />
      <svg className="dbv11-svg" viewBox="0 0 300 200" role="img" aria-label=${['Three CPUs, one memory, shared disks', 'Three CPUs with private memories and shared disks', 'Three CPUs, each with its own memory and disk'][m]}>
        ${X.map((x, i) => { const c = x + 44, a = q && i === 0, d = q && i === 2; return html`<g key=${i}>
          ${m === 0 && html`<g>${Bx(x, 6, 88, 28, 'CPU ' + (i + 1), a ? 'on' : '')}${Ln(`M${c} 34V56`, a ? road : '')}${Ln(`M${c} 82V148`, d ? road : '')}</g>`}
          ${m === 1 && html`<g>${Bx(x, 6, 88, 28, 'CPU ' + (i + 1), a ? 'on' : '')}${Ln(`M${c} 34V46`, a ? road : '')}${Bx(x, 46, 88, 28, 'Memory', a ? 'on' : '')}${Ln(`M${c} 74V98`, a ? road : '')}${Ln(`M${c} 124V148`, d ? road : '')}</g>`}
          ${m === 2 && html`<g>${Ln(`M${c} 40V60`, a || d ? road : '')}${Bx(x, 60, 88, 28, 'CPU ' + (i + 1), a || d ? 'on' : '')}${Ln(`M${c} 88V100`, d ? road : '')}${Bx(x, 100, 88, 28, 'Memory', d ? 'on' : '')}${Ln(`M${c} 128V148`, d ? road : '')}</g>`}
          ${Cyl(x + 14, 146, 60, 44, 'Disk ' + (i + 1), d ? 'good' : '')}</g>`; })}
        ${Bx(6, net, 288, 26, 'Interconnection network', k)}
        ${m === 0 && html`<g>${Bx(58, 98, 84, 28, 'Memory', q ? 'on' : 'warn')}${Ln('M100 82V98', road)}</g>`}</svg></div></div>
      <${Cap} en=${C[q ? 2 : 0]} ar=${C[q ? 3 : 1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className=${'fig-btn' + (q ? '' : ' solid')} onClick=${() => setQ(!q)}>${q ? '↻ Reset' : 'CPU 1 reads disk 3'}</button></div></figure>`;
  }

  /* ── section 5: n CPUs; every extra CPU slows all of them by 1 percent: speed-up = n × 0.99^(n − 1). Its maximum is 37 and 1000 CPUs give 0.04, the two numbers of the book ── */
  const spd = n => n * Math.pow(.99, n - 1);
  function Speed({ ar }) {
    const [m, setM] = useState(0), [n, setN] = useState(20), s = spd(n), X = v => 34 + v * 254 / 300, best = Array.from({ length: 1000 }, (_, i) => i + 1).reduce((a, b) => spd(b) > spd(a) ? b : a, 1), t = 30 * n / s;
    const Y = m ? v => 150 - Math.min(v, 300) * 128 / 300 : v => 150 - Math.min(v, 100) * 128 / 100, pts = Array.from({ length: 101 }, (_, i) => Math.max(1, i * 3)), path = f => 'M' + pts.filter(v => m ? f(v) <= 300 : f(v) <= 100).map(v => X(v).toFixed(1) + ' ' + Y(f(v)).toFixed(1)).join('L');
    const ideal = m ? () => 30 : v => v, real = m ? v => 30 * v / spd(v) : spd, yr = real(n), inn = m ? yr <= 300 : true;
    const en = m ? `<b>Scale-up:</b> the data grows with the CPUs. Ideal: always <b>30 s</b>. With 1% interference, ${n} CPU${n > 1 ? 's' : ''} need <b>${t < 1000 ? t.toFixed(0) : '1000+'} s</b> ‡.` : n < best ? `<b>Speed-up:</b> fixed database, more CPUs. Ideal: ${n} times faster. With 1% interference: only <b>${s.toFixed(1)}</b> times.` : `More CPUs do not help any more. The best is about <b>${spd(best).toFixed(0)}</b> times, near 100 CPUs. At ${n} CPUs it is <b>${s.toFixed(1)}</b>.`;
    const a = m ? `الـ <b>scale-up</b>: الداتا بتكبر مع الـ CPUs. المثالي الوقت ثابت <b><bdi dir="ltr">30 s</bdi></b>، ومع الزحمة بقى <b><bdi dir="ltr">${t < 1000 ? t.toFixed(0) : '1000+'} s</bdi></b> ‡.` : n < best ? `الـ <b>speed-up</b>: الداتا ثابتة وبنزود CPUs. المفروض السرعة ${n} مرة، ومع زحمة 1 في المية بقت <b>${s.toFixed(1)}</b> بس.` : `زيادة الـ CPUs ما بقتش بتفيد. أقصى سرعة حوالي <b>${spd(best).toFixed(0)}</b> مرة عند 100 تقريبًا، وهنا <b>${s.toFixed(1)}</b>.`;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <${Tabs} n=${2} label="Graph" items=${['Speed-up', 'Scale-up']} v=${m} set=${setM} />
      <svg className="dbv11-svg" viewBox="0 0 300 182" role="img" aria-label=${(m ? 'Scale-up' : 'Speed-up') + ' graph: ideal line and the curve with interference'}>
        ${Ln('M34 14V150H292')}<text x="38" y="15" className="dbv11-mu">${m ? 'time (s)' : 'times faster'}</text><text x="290" y="177" textAnchor="end" className="dbv11-mu">number of CPUs</text>
        ${[100, 200, 300].map(v => html`<text key=${v} x=${X(v)} y="165" textAnchor="middle">${v}</text>`)}<text x="30" y=${Y(m ? 30 : 37) + 5} textAnchor="end">${m ? 30 : 37}</text><text x="30" y=${Y(m ? 300 : 100) + 5} textAnchor="end">${m ? 300 : 100}</text>
        ${!m && Ln(`M34 ${Y(37)}H288`, 'soft')}${Ln(path(ideal), 'good')}${Ln(path(real), 'no')}
        ${m ? html`<g><text x="286" y=${Y(30) - 6} textAnchor="end" className="dbv11-ok">linear (ideal)</text><text x="176" y="72" textAnchor="end" className="dbv11-bad">sublinear</text></g>` : html`<g><text x="124" y="40" className="dbv11-ok">linear (ideal)</text><text x="176" y="92" className="dbv11-bad">sublinear</text></g>`}
        ${inn && html`<circle cx=${X(n)} cy=${Y(yr)} r="6" fill="var(--pen)" stroke="var(--paper)" strokeWidth="2" />`}</svg>
      <input type="range" min="1" max="300" value=${n} aria-label="Number of CPUs" onInput=${e => setN(+e.target.value)} onChange=${e => setN(+e.target.value)} />
      <div className="dbv11-nums"><div>CPUs<b>${n}</b></div><div>ideal<b>${m ? '30 s' : n}</b></div><div>real<b>${m ? (t < 1000 ? t.toFixed(0) : '1000+') + ' s' : s.toFixed(1)}</b></div></div></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setN(best)}>Best n</button><button className="fig-btn" onClick=${() => { setN(20); setM(0); }}>↻ Reset</button></div></figure>`;
  }

  /* ── section 8: the slide's relation cut in three ways, rebuilt, and one update ── */
  const PER = [['001', 'joe', 'NYC'], ['002', 'mary', 'NYC'], ['003', 'grace', 'EDI']], CO = [['eid', 40, 1], ['name', 50], ['city', 44]];
  function Cut({ ar }) {
    const [m, setM] = useState(0), [s, setS] = useState(0), P = s === 2 ? PER.map(r => r[1] === 'joe' ? [r[0], r[1], 'EDI'] : r) : PER;
    const at = c => P.filter(r => r[2] === c), pr = (rs, ...c) => rs.map(r => c.map(i => r[i])), cols = (...c) => c.map(i => CO[i]);
    const parts = m === 0 ? [['NYC site', cols(0, 1, 2), at('NYC')], ['EDI site', cols(0, 1, 2), at('EDI')]] : m === 1 ? [['V1', cols(0, 1), pr(P, 0, 1)], ['V2', cols(0, 2), pr(P, 0, 2)]] : [['M1', cols(0, 1), pr(at('NYC'), 0, 1)], ['M2', cols(0, 2), pr(at('NYC'), 0, 2)], ['M3', cols(0, 1, 2), at('EDI')]];
    const back = m === 0 ? parts.flatMap(p => p[2]) : m === 1 ? parts[0][2].flatMap(r => parts[1][2].filter(q => q[0] === r[0]).map(q => [...r, q[1]])) : parts[0][2].flatMap(r => parts[1][2].filter(q => q[0] === r[0]).map(q => [...r, q[1]])).concat(parts[2][2]);
    const same = JSON.stringify(back.slice().sort()) === JSON.stringify(P.slice().sort());
    const C = [
      [['<b>Horizontal:</b> a <b>selection</b>, a subset of the <b>tuples</b>. Condition: city. Each site keeps its own rows.', 'التقسيم <b>الأفقي</b>: <b>selection</b>، يعني <b>صفوف</b> معينة. الشرط هو المدينة، وكل موقع معاه صفوفه.'], ['Rebuild with <b>UNION</b>: 2 + 1 = 3 tuples, the original relation.', 'نرجّع الأصل بالـ <b>UNION</b>: صفين وصف يبقوا 3، زي الأصل.'], ['joe moves to EDI: his tuple is <b>deleted at NYC and inserted at EDI</b>. This is <b>tuple migration</b>.', 'الموظف joe نقل لـ EDI: صفه <b>اتمسح من NYC واتضاف في EDI</b>. ده اسمه <b>tuple migration</b>.']],
      [['<b>Vertical:</b> a <b>projection</b>, a subset of the <b>attributes</b>. The key eid is in <b>both</b> pieces.', 'التقسيم <b>الرأسي</b>: <b>projection</b>، يعني <b>أعمدة</b> معينة. والـ key موجود في <b>الجزئين</b>.'], ['Rebuild with <b>JOIN</b> on eid: 3 tuples, the original relation.', 'نرجّع الأصل بالـ <b>JOIN</b> على eid: 3 صفوف زي الأصل.'], ['joe moves to EDI: only the <b>value</b> changes in V2. <b>No tuple migration</b>.', 'الموظف joe نقل لـ EDI: <b>القيمة</b> بس اتغيرت في V2، و<b>مفيش صف اتنقل</b>.']],
      [['<b>Mixed:</b> a <b>Select-Project</b> query. The NYC rows are also cut by columns.', 'التقسيم <b>المختلط</b>: <b>Select-Project</b>. صفوف NYC متقسمة كمان بالأعمدة.'], ['Join M1 with M2, then <b>union</b> with M3. In general: <b>union and outer join</b>.', 'اعمل join لـ M1 مع M2، وبعدين <b>union</b> مع M3. والقاعدة العامة: <b>union و outer join</b>.'], ['joe leaves M1 and M2 and enters M3: tuple migration <b>may be required</b> ‡.', 'الموظف joe خرج من M1 و M2 ودخل M3، يعني <b>ممكن يحصل</b> tuple migration ‡.']]][m][s];
    const hl = (rows, c) => (r, k) => r >= 0 && s === 2 && rows[r][0] === '001' && (m !== 1 || c.length === 2 && c[1][0] === 'city' && k === 1) ? 'warn' : r >= 0 ? 'on' : '';
    let x = 1; const wd = c => c.reduce((a, b) => a + b[1], 0), lay = m === 2 ? [[1, 92], [104, 92], [1, 174]] : [[1, 92], [m === 0 ? 156 : 156, 92]];
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <${Tabs} n=${3} label="Fragmentation" items=${['Horizontal', 'Vertical', 'Mixed']} v=${m} set=${j => { setM(j); setS(0); }} />
      <svg className="dbv11-svg" viewBox=${'0 0 300 ' + (m === 2 ? 240 : 182)} role="img" aria-label="The relation Person and its fragments">
        <text x="1" y="14" className="dbv11-k">Person</text><${Tb} x=${64} y=${2} cols=${CO} rows=${s === 1 ? back : P} look=${(r, c) => r < 0 ? '' : s === 1 ? 'good' : s === 2 && P[r][0] === '001' && c === 2 ? 'warn' : ''} rh=${19} />
        ${s === 1 && html`<text x="206" y="48" className=${same ? 'dbv11-ok' : 'dbv11-bad'}>${same ? '✓ original' : '✗ different'}</text>`}
        ${parts.map((p, i) => html`<g key=${p[0]}><text x=${lay[i][0]} y=${lay[i][1] + 3} className="dbv11-k">${p[0]}</text><${Tb} x=${lay[i][0]} y=${lay[i][1] + 8} cols=${p[1]} rows=${p[2]} look=${hl(p[2], p[1])} rh=${19} /></g>`)}</svg></div></div>
      <${Cap} en=${C[0]} ar=${C[1]} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span><button className="fig-btn" onClick=${() => setS(0)} disabled=${s === 0}>Cut</button><button className="fig-btn" onClick=${() => setS(1)} disabled=${s === 1}>Rebuild</button><button className="fig-btn" onClick=${() => setS(2)} disabled=${s === 2}>joe moves</button></div></figure>`;
  }

  /* ── section 11: which fragments survive when sites fail; the middle design is the slide's figure ── */
  const FR = ['R1', 'R2', 'R3'], ALLOC = [[['R1', 'R2'], ['R3']], [['R1', 'R2'], ['R3', 'R2']], [['R1', 'R2', 'R3'], ['R1', 'R2', 'R3']]];
  function SiteFails({ ar }) {
    const [m, setM] = useState(1), [down, setDown] = useState([false, false]), A = ALLOC[m], live = FR.filter(f => A.some((s, i) => !down[i] && s.includes(f))), dead = FR.filter(f => !live.includes(f)), copies = A.filter(s => s.includes('R2')).length, any = down[0] || down[1];
    const nm = [['No replication', 'مفيش replication'], ['Partial replication', 'الـ partial replication'], ['Full replication', 'الـ full replication']][m], B = l => `<bdi dir="ltr">${l.join(', ')}</bdi>`;
    const en = !any ? `<b>${nm[0]}.</b> ` + [`Every fragment is at <b>exactly one site</b>. An update of R2 writes 1 copy.`, `The slide's figure: <b>only R2</b> has two copies. An update of R2 must reach 2 copies.`, `The whole database is at every site. <b>Every</b> update must reach all the copies.`][m] + ' Now make a site fail.'
      : !dead.length ? `One site is down and <b>everything is still available</b>. This is what replication buys.` : live.length ? `Lost: <b>${dead.join(', ')}</b>. Still available: <b>${live.join(', ')}</b>.` : 'All sites are down, so <b>nothing</b> is available. Replication needs at least one site up.';
    const a = !any ? `النوع ده <b>${nm[1]}</b>. ` + ['كل جزء في <b>موقع واحد بس</b>، والـ update بيكتب نسخة واحدة.', 'دي رسمة السلايد: <b>R2 بس</b> له نسختين، فالـ update بتاعه لازم يوصل للاتنين.', 'الـ database كلها في كل موقع، و<b>كل</b> update لازم يوصل لكل النسخ.'][m] + ' دلوقتي وقّع موقع.'
      : !dead.length ? 'موقع واقع و<b>كل الداتا لسه متاحة</b>. هو ده مكسب الـ replication.' : live.length ? `اللي ضاع: <b>${B(dead)}</b>. واللي لسه متاح: <b>${B(live)}</b>.` : 'كل المواقع واقعة، يبقى <b>مفيش حاجة</b> متاحة. لازم موقع واحد على الأقل يكون شغال.';
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <${Tabs} n=${3} label="Degree of replication" items=${['None', 'Partial (slide)', 'Full']} v=${m} set=${j => { setM(j); setDown([false, false]); }} />
      <svg className="dbv11-svg" viewBox="0 0 300 134" role="img" aria-label=${'Available fragments: ' + (live.join(', ') || 'none')}>
        ${Ln('M132 66H168', any ? 'soft' : 'on')}
        ${A.map((s, i) => { const x = i ? 168 : 4; return html`<g key=${i} className=${down[i] ? 'dbv11-off' : ''}><rect x=${x} y="4" width="128" height="124" rx="10" className="dbv11-c dbv11-h" /><text x=${x + 64} y="22" textAnchor="middle" className="dbv11-hd">Site ${i + 1}${down[i] ? ' ✗ down' : ''}</text>${s.map((f, j) => html`<g key=${f}>${Bx(x + 14, 30 + j * 32, 100, 27, f, down[i] ? '' : f === 'R2' ? 'on' : 'good')}</g>`)}</g>`; })}</svg>
      <div className="dbv11-nums">${FR.map(f => html`<div key=${f} style=${{ borderColor: live.includes(f) ? 'var(--ok)' : 'var(--pen)' }}>${f}<b>${live.includes(f) ? '✓' : '✗ lost'}</b></div>`)}</div>
      <p className="dbv11-say">Copies to write for an update of R2: ${copies}</p></div></div>
      <${Cap} en=${en} ar=${a} showAr=${ar} />
      <div className="fig-bar"><span className="grow"></span>${[0, 1].map(i => html`<button key=${i} className="fig-btn" aria-pressed=${String(down[i])} onClick=${() => setDown(down.map((d, j) => j === i ? !d : d))}>${down[i] ? 'Repair' : 'Fail'} site ${i + 1}</button>`)}</div></figure>`;
  }

  /* ── section 10: the account of 1000 with three copies, withdraw 200 ── */
  function SyncAsync({ ar }) {
    const [m, setM] = useState(0), [i, ctl] = useSteps(5, 3000), W = 1000 - 200;
    const v = m ? [[1000, 1000, 1000], [W, 1000, 1000], [W, 1000, 1000], [W, 1000, 1000], [W, W, W]][i] : [[1000, 1000, 1000], [W, 1000, 1000], [W, W, 1000], [W, W, W], [W, W, W]][i], com = m ? i >= 2 : i >= 4, seen = v[2];
    const T = m ? [
      { en: '<b>Asynchronous, primary site:</b> only copy 1 is updateable. A transaction withdraws 200.', ar: 'الـ <b>asynchronous</b> بنوع primary site: النسخة الأولى بس هي اللي بتتعدل. هنسحب 200.' },
      { en: 'The <b>primary</b> becomes 800.', ar: 'النسخة <b>الأساسية</b> بقت 800.' },
      { en: '<b>Commit now</b>, before the other copies have been changed. Fast and cheap.', ar: 'عملنا <b>commit دلوقتي</b> قبل ما باقي النسخ تتغير. سريع ورخيص.' },
      { en: 'A reader of copy 3 still sees <b>1000</b>. Users are aware of consistency issues.', ar: 'اللي بيقرا من النسخة التالتة لسه شايف <b>1000</b>. المستخدم حاسس بمشكلة التطابق.' },
      { en: 'The <b>periodic update</b> arrives: all copies are 800.', ar: 'وصل <b>التحديث الدوري</b>، وكل النسخ بقت 800.' }] : [
      { en: '<b>Synchronous:</b> all copies must be updated <b>before the commit</b>. A transaction withdraws 200.', ar: 'الـ <b>synchronous</b>: كل النسخ لازم تتحدث <b>قبل الـ commit</b>. هنسحب 200.' },
      { en: 'Copy 1 becomes 800. <b>No commit yet.</b>', ar: 'النسخة الأولى بقت 800. <b>لسه مفيش commit</b>.' },
      { en: 'Copy 2 becomes 800. Still waiting.', ar: 'النسخة التانية بقت 800. لسه مستنيين.' },
      { en: 'Copy 3 becomes 800. Only now may it commit.', ar: 'النسخة التالتة بقت 800. دلوقتي بس مسموح بالـ commit.' },
      { en: '<b>Commit.</b> Every reader sees 800. Consistent and transparent, but <b>expensive</b>.', ar: 'عملنا <b>commit</b>، وأي حد يقرا يلاقي 800. متطابق وشفاف بس <b>غالي</b>.' }];
    const read = m ? i >= 3 : i >= 4;
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <${Tabs} n=${2} label="Type of update" items=${['Synchronous', 'Asynchronous']} v=${m} set=${j => { setM(j); ctl.go(0); }} />
      <svg className="dbv11-svg" viewBox="0 0 300 172" role="img" aria-label=${'Copies: ' + v.join(', ') + (com ? ', committed' : ', not committed')}>
        ${Bx(66, 4, 168, 28, com ? 'Committed ✓' : i ? 'Working, no commit' : 'Withdraw 200', com ? 'good' : 'warn')}
        ${[50, 150, 250].map((x, j) => { const on = v[j] === W; return html`<g key=${j}>${Ln(`M150 32L${x} 60`, on ? 'on' : 'soft')}${Cyl(x - 40, 60, 80, 48, v[j], on ? 'good' : com ? 'no' : '')}<text x=${x} y="126" textAnchor="middle">${m && !j ? 'primary' : 'copy ' + (j + 1)}</text></g>`; })}
        ${read && html`<g>${Ln('M250 132V142', 'on')}${Bx(166, 142, 130, 26, 'Reader: ' + seen, seen === W ? 'good' : 'no')}</g>`}</svg></div></div>
      <${Cap} ...${T[i]} showAr=${ar} /><${Bar} steps=${T} i=${i} ctl=${ctl} /></figure>`;
  }

  /* ── section 12: two-phase commit; the reader sets the votes ── */
  const VO = ['yes', 'no', 'silent'];
  function TwoPC({ ar }) {
    const [v, setV] = useState([0, 0, 0]), [i, ctl] = useSteps(4, 3200), ok = v.every(x => x === 0);
    const T = [
      { en: 'A transaction worked at three sites. Tap a site to choose its answer, then press Next ‡.', ar: 'الـ transaction اشتغلت في تلات مواقع. دوس على موقع عشان تختار رده، وبعدين دوس Next ‡.' },
      { en: '<b>Phase 1:</b> the coordinator asks every site: <b>can you commit?</b>', ar: 'المرحلة <b>الأولى</b>: المنسق بيسأل كل المواقع: <b>جاهزين تعملوا commit؟</b>' },
      { en: 'Each site writes its <b>log on disk</b> and <b>votes</b>. A site that is down sends nothing.', ar: 'كل موقع بيكتب في الـ <b>log على الـ disk</b> و<b>يصوّت</b>. والموقع الواقع ما بيردش.' },
      ok ? { en: '<b>Phase 2:</b> <b>all</b> voted yes, so the coordinator orders <b>COMMIT</b> everywhere.', ar: 'المرحلة <b>التانية</b>: <b>الكل</b> وافق، فالمنسق بيأمر بـ <b>COMMIT</b> في كل المواقع.' } : { en: '<b>Phase 2:</b> one no, or one silence, is enough: <b>ABORT</b> everywhere. All or none.', ar: 'المرحلة <b>التانية</b>: رفض واحد أو سكوت واحد كفاية: <b>ABORT</b> للكل. يا كله يا بلاش.' }];
    const set = j => { setV(v.map((x, q) => q === j ? (x + 1) % 3 : x)); ctl.go(0); };
    return html`<figure className="fig"><div className="fig-stage"><div className="dbv11-w" dir="ltr">
      <p className="dbv11-lab">Tap to change the vote</p><div className="dbv11-tabs" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${v.map((x, j) => html`<button key=${j} onClick=${() => set(j)}>Site ${j + 1}: ${VO[x]}</button>`)}</div>
      <svg className="dbv11-svg" viewBox="0 0 300 150" role="img" aria-label=${i === 3 ? (ok ? 'Commit at all sites' : 'Abort at all sites') : 'Coordinator and three sites'}>
        ${Bx(80, 4, 140, 30, i === 3 ? (ok ? 'COMMIT' : 'ABORT') : 'Coordinator', i === 3 ? (ok ? 'good' : 'no') : 'on')}
        ${[50, 150, 250].map((x, j) => { const a = 150 + (x - 150) * .5, quiet = v[j] === 2, k = i === 0 ? 'soft' : i === 2 ? (v[j] === 0 ? 'good' : quiet ? 'soft' : 'no') : i === 3 ? (ok ? 'good' : 'no') : 'on', r = Math.atan2(62, x - a) * 180 / Math.PI - 90;
          return html`<g key=${j}>${Ln(`M${a} 36L${x} 98`, k)}${(i === 1 || i === 3) && Head(x, 98, r, k)}${i === 2 && !quiet && Head(a, 36, r + 180, k)}
            ${i > 0 && html`<g><rect x=${(a + x) / 2 - 27} y="55" width="54" height="22" rx="5" className="dbv11-c" /><text x=${(a + x) / 2} y="71" textAnchor="middle" className=${i === 2 ? (v[j] ? 'dbv11-bad' : 'dbv11-ok') : ''}>${i === 1 ? 'ready?' : i === 2 ? (quiet ? '...' : VO[v[j]]) : ok ? 'commit' : 'abort'}</text></g>`}
            ${Bx(x - 44, 100, 88, 28, 'Site ' + (j + 1), i === 3 ? (ok ? 'good' : 'no') : quiet && i > 1 ? 'warn' : '')}<text x=${x} y="145" textAnchor="middle" className="dbv11-mu">${i >= 2 && !quiet ? 'log written' : ''}</text></g>`; })}</svg></div></div>
      <${Cap} ...${T[i]} showAr=${ar} /><${Bar} steps=${T} i=${i} ctl=${ctl} /></figure>`;
  }

  window.FIGS = Object.assign(window.FIGS || {}, { 'db-where-data': Where, 'db-parallel-arch': Arch, 'db-speedup': Speed, 'db-fragments': Cut, 'db-sync-async': SyncAsync, 'db-site-fails': SiteFails, 'db-two-phase': TwoPC });
})();
