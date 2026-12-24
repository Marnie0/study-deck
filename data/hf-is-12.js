// Head First chapter for Introduction to Information Systems Lecture 12 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Lab 2, ER Diagrams and Microsoft Access (Labs 4 to 9): database, DBMS and the four Access objects, ERD symbols, attribute types and the CAR, the three relationship types, a drawing method, the solved company ERD,
// the Online Sales System, ERD to tables, databases / tables / relationships in Access, forms and buttons, select queries and criteria, append / delete / update, reports, and the assignments.
// Every fact comes from the lecture's notes (‡ = not on the slides); analogies, scenes and jokes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is12')) {
    const s = document.createElement('style'); s.id = 'hf-css-is12';
    s.textContent = `
.hfb .hf-is12-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is12-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is12-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is12-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is12-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is12-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is12-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is12-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is12-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is12-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-is12-two p{ line-height:1.55; }
.hfb .hf-is12-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i12; }
.hfb .hf-is12-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:i12; }
.hfb .hf-is12-ol li::before{ content:counter(i12); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is12-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-is12-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is12-svg{ display:block; width:100%; max-width:300px; height:auto; margin:0 auto; } .hfb .hf-is12-svg text{ fill:var(--ink); font:700 14px var(--body); }
.hfb .hf-is12-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-is12-tabs{ display:flex; gap:4px; }
.hfb .hf-is12-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is12-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is12-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is12-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is12-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is12-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is12-pick{ display:grid; gap:3px; }
.hfb .hf-is12-pick button{ font:600 13.5px/1.2 var(--body); min-height:29px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is12-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is12-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is12-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-is12-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is12-pic{ display:block; width:190px; height:74px; margin:0 auto; }
.hfb .hf-is12-pic *{ fill:var(--paper); stroke:var(--ink); stroke-width:2; } .hfb .hf-is12-pic text{ fill:var(--ink); stroke:none; font:700 15px var(--body); }
.hfb .hf-is12-days{ display:grid; grid-template-columns:repeat(7, minmax(0,1fr)); gap:3px; }
.hfb .hf-is12-days button{ font:800 13.5px/1 var(--body); min-height:38px; padding:0; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-is12-days button[aria-pressed="true"]{ background:color-mix(in srgb, var(--hf-k) 26%, var(--paper)); border-color:var(--hf-k); }
.hfb .hf-is12-days button.ok{ box-shadow:0 0 0 2px var(--ok); border-color:var(--ok); } .hfb .hf-is12-days button.no{ box-shadow:0 0 0 2px var(--hf-red); border-color:var(--hf-red); }
.hfb .hf-is12-crit{ margin:0; text-align:center; font:700 14.5px/1.5 var(--mono); color:var(--ink); padding:7px 6px; background:var(--hf-grey); border-radius:6px; }
.hfb .hf-is12-tick{ display:grid; gap:4px; }
.hfb .hf-is12-tick button{ display:grid; grid-template-columns:22px 1fr; gap:8px; align-items:center; text-align:start; font:600 14px/1.3 var(--body); min-height:36px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hf-ar .hf-is12-tick button{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is12-tick button i{ width:20px; height:20px; border:2px solid var(--hf-k); border-radius:4px; font:800 14px/17px var(--body); text-align:center; color:var(--hf-k); }
.hfb .hf-is12-tick button[aria-pressed="true"]{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); }
.hfb .hf-is12-tb code, .hfb .hf-is12-two code{ font-size:13px; }
.hfb .hf-is12-tb > span.v{ font-weight:500; }
`;
    document.head.appendChild(s);
  }


  // Which symbol is this? the pictures are the notation of Lab 5 and Lab 7
  const NAMES = ['Entity', 'Key attribute', 'Multivalued attribute', 'Derived attribute', 'Relationship', 'Weak entity ‡'];
  const PICS = [
    { a: 2, p: html`<g><ellipse cx="95" cy="37" rx="62" ry="28" /><ellipse cx="95" cy="37" rx="56" ry="22" /></g>`, w: 'a double ellipse can hold a number of values, like Color of a car.', wa: 'البيضاوي المزدوج ممكن ياخد كذا قيمة، زي لون العربية.' },
    { a: 4, p: html`<path d="M20 37L95 6L170 37L95 68Z" />`, w: 'a diamond is an association between entities, and its name is a verb phrase.', wa: 'المعين رابط بين الـ entities، واسمه فعل.' },
    { a: 3, p: html`<ellipse cx="95" cy="37" rx="62" ry="28" strokeDasharray="7 5" />`, w: 'a dashed ellipse can be computed, like Age from Year.', wa: 'البيضاوي المتقطع بيتحسب، زي العمر من سنة الصنع.' },
    { a: 0, p: html`<rect x="30" y="12" width="130" height="50" />`, w: 'a rectangle is an entity, with a singular noun as its name.', wa: 'المستطيل entity، واسمها مفرد.' },
    { a: 1, p: html`<g><ellipse cx="95" cy="37" rx="62" ry="28" /><text x="95" y="42" textAnchor="middle" style=${{ textDecoration: 'underline' }}>SSN</text></g>`, w: 'an underlined name is the key: it uniquely identifies each entity.', wa: 'الاسم اللي تحته خط هو الـ key، بيميز كل واحد عن التاني.' },
    { a: 5, p: html`<g><rect x="30" y="10" width="130" height="54" /><rect x="36" y="16" width="118" height="42" /></g>`, w: 'a double rectangle needs another entity to be identified, like DEPENDENT.', wa: 'المستطيل المزدوج محتاج entity تانية عشان يتعرف، زي DEPENDENT.' }];
  function SymGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('sym:k', 0), [pick, setPick] = H.K.useSlot('sym', {});
    const s = PICS[k], p = pick[k], right = PICS.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is12-game hf-in">
      <div className="hf-is12-tabs" dir="ltr" role="group" aria-label="Symbols">${PICS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Symbol ' + (j + 1)}>${j + 1}</button>`)}</div>
      <svg className="hf-is12-pic" viewBox="0 0 190 74" role="img" aria-label=${'Symbol ' + (k + 1)}>${s.p}</svg>
      <div className="hf-is12-pick" dir="ltr">${NAMES.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is12-fb">${p == null ? (ar ? 'الرمز ده اسمه إيه؟' : 'What is this symbol?') : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % PICS.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; PICS.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 6</bdi></span>`}</div></div>`;
  }

  // Which days pass the criterion? days 1 to 7 of February 2012 (the slide's dates are month/day/year)
  const CRIT = [
    { c: '#2/2/2012#', f: d => d === 2, w: 'exactly that date.', wa: 'اليوم ده بالظبط.' },
    { c: 'not #2/2/2012#', f: d => d !== 2, w: 'every date except that one.', wa: 'كل الأيام ما عدا اليوم ده.' },
    { c: '< #2/2/2012#', f: d => d < 2, w: 'before that date. The day itself is left out ‡.', wa: 'اللي قبل اليوم ده، واليوم نفسه مش داخل ‡.' },
    { c: '> #2/2/2012#', f: d => d > 2, w: 'after that date. The day itself is left out ‡.', wa: 'اللي بعد اليوم ده، واليوم نفسه مش داخل ‡.' },
    { c: '<#2/2/2012# or >#2/4/2012#', f: d => d < 2 || d > 4, w: 'dates outside the range: not 2, 3 or 4.', wa: 'اللي بره الفترة، يعني من غير 2 و 3 و 4.' }];
  const DAYS = [1, 2, 3, 4, 5, 6, 7];
  function DateGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('day:k', 0), [all, setAll] = H.K.useSlot('day', {}), [chk, setChk] = H.K.useSlot('day:c', {});
    const c = CRIT[k], mine = all[k] || [], ck = !!chk[k], good = DAYS.every(d => mine.includes(d) === c.f(d));
    const put = v => setAll(Object.assign({}, all, { [k]: v })), mark = v => setChk(Object.assign({}, chk, { [k]: v }));
    return html`<div className="hf-is12-game hf-in">
      <div className="hf-is12-tabs" dir="ltr" role="group" aria-label="Criteria">${CRIT.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)} aria-label=${'Criterion ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is12-crit" dir="ltr">${c.c}</p>
      <div className="hf-is12-days" dir="ltr">${DAYS.map(d => html`<button key=${d} aria-pressed=${String(mine.includes(d))} className=${!ck ? '' : mine.includes(d) === c.f(d) ? (c.f(d) ? 'ok' : '') : 'no'} onClick=${() => { mark(false); put(mine.includes(d) ? mine.filter(x => x !== d) : mine.concat(d)); }}>2/${d}</button>`)}</div>
      <p className="hf-is12-fb">${!ck ? (ar ? 'اضغط على الأيام اللي هتظهر في النتيجة، وبعدين صحّح.' : 'Tap the days that appear in the result, then check.') : ar ? (good ? 'صح: ' : 'لسه. الشرط ده يعني: ') + c.wa : (good ? 'Right: ' : 'Not yet. It means: ') + c.w}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!mine.length} onClick=${() => mark(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { put(DAYS.filter(c.f)); mark(true); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => setK((k + 1) % CRIT.length)}>${ar ? 'اللي بعده' : 'Next one'}</button></div></div>`;
  }

  // a list to tick while working on the computer
  function Ticks({ items }) {
    const [on, setOn] = H.K.useSlot('ticks', {});
    return html`<div className="hf-is12-tick hf-in">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(!!on[j])} onClick=${() => setOn(Object.assign({}, on, { [j]: !on[j] }))}><i aria-hidden="true">${on[j] ? '✓' : ''}</i><span>${H.K.T(x)}</span></button>`)}</div>`;
  }

  H.chapters.is[12] = {
    title: 'ER Diagrams and Microsoft Access', kicker: 'Chapter 12', run: 'ER diagrams and Access',
    ar: { title: 'الـ ER Diagrams وبرنامج Access', kicker: 'الفصل 12', run: 'الـ ERD و Access' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Code, Box, Dumb, Bullets, Talk, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 12), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[12]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // this lecture has no doctors' MCQ, so these are our practice questions
      const pq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, ltr }) => html`<ol className="hf-is12-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-is12-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is12-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = (a, b, sec) => page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${a}${b && html`<${Gap} h=${12} />`}${b}</${Box}>`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A company tells you, in one long breath: departments, managers, projects, employees, hours, supervisors, children. Now build its database. What do you do <b>first</b>?', 'شركة حكت لك في نفس واحد: أقسام ومديرين ومشاريع وموظفين وساعات ومشرفين وأولاد. وقالت لك: اعمل لنا الـ database. هتبدأ <b>بإيه</b>؟')}</${Box}>
          ${S('You <b>draw</b>. Then you build. This chapter does both, and it covers Labs 4 to 9.', 'هتبدأ <b>بالرسم</b>، وبعدين تبني. والفصل ده فيه الاتنين، من لاب 4 لـ لاب 9.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are the usual mistakes.', '<b>خلّي بالك!</b> دي الغلطات المشهورة.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not on the slides we have.', 'العلامة دي معناها: معلومة صح، بس مش في السلايدات اللي معانا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">12</span><span className="t">${A ? html`الفصل الاتناشر<br/>ERD + Access` : html`Chapter twelve<br/>ERD + Access`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Draw It First, Build It Second', 'ارسمها الأول، وبعدين ابنيها')}</${H1}></div>
          <${Talk} who="dev">${X('I opened Access and made 14 tables. Now nothing connects to anything.', 'فتحت Access وعملت 14 جدول، ودلوقتي مفيش حاجة متوصلة بحاجة.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Did you draw us first?', 'طب رسمتنا الأول؟')}</${Talk}>
          <${Box} kind="relax">${S('<b>Honestly, about marks:</b> no final or midterm paper we have asks for an ERD drawing or for Access steps. These labs carry the <b>separate lab mark and the assignment</b>. Learn them by doing them on Access, not by heart.', '<b>بصراحة عن الدرجات:</b> مفيش ولا امتحان معانا، final أو midterm، طلب رسم ERD أو خطوات Access. اللابات دي عليها <b>درجة العملي والـ assignment</b>. اتعلمها بإيدك على البرنامج، مش حفظ.')}</${Box}>
          <${Grow} />
          ${S('What <b>does</b> come in the finals is the theory beside it: <b>database</b>, <b>DBMS</b> and <b>primary key</b> (Lecture 8).', 'اللي <b>بييجي فعلًا</b> في الـ final هو النظري اللي جنبها: تعريف الـ database والـ DBMS والـ primary key (المحاضرة التامنة).')}`, t('Database, DBMS, Access', 'الـ database والـ DBMS و Access')),

        page(html`
          <${H1}>${t('Two words, two things', 'كلمتين، وحاجتين')}</${H1}>
          <${Def}>${X('<b>Database:</b> a collection of data organized in a manner that allows <b>access, retrieval, and use</b> of that data.', 'الـ <b>database</b>: مجموعة داتا متنظمة بطريقة تخليك <b>توصل لها وتسترجعها وتستخدمها</b>.<span class="ltr">"a collection of data organized in a manner that allows access, retrieval, and use of that data"</span>')}</${Def}>
          <${Def}>${X('<b>Database Management System (DBMS):</b> <b>software</b> that allows you to use a computer to:', 'الـ <b>DBMS</b>: ده <b>برنامج</b> بيخليك تستخدم الكمبيوتر عشان:')}</${Def}>
          <${OL} items=${A ? ['<b>تعمل</b> database (create)', '<b>تضيف وتغيّر وتمسح</b> داتا (add, change, delete)', '<b>تسأل وتجاوب</b> أسئلة عن الداتا', 'تعمل <b>forms و reports</b> من الداتا'] : ['<b>create</b> a database', '<b>add, change, and delete</b> data in the database', '<b>ask and answer questions</b> concerning the data in the database', '<b>create forms and reports</b> using the data in the database']} />
          <${Grow} />
          <${Hand} arrow="up">${t('The data is not the program. The program is not the data.', 'الداتا حاجة، والبرنامج اللي بيديرها حاجة تانية.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Meet Microsoft Access', 'تعالى نتعرف على Access')}</${H2}>
          ${S('<b>Microsoft Access</b> is a Database Management Program. It uses a <b>rows and columns</b> format and manages our information in <b>one database file</b>. It is powerful, with many <b>built-in features</b> to help construct and view the information.', 'برنامج <b>Microsoft Access</b> هو Database Management Program. شغال <b>صفوف وأعمدة</b>، وكل المعلومات في <b>ملف database واحد</b>. وفيه <b>مميزات جاهزة</b> كتير تساعدك تبني الداتا وتعرضها.')}
          ${S('Inside it there are <b>four major objects</b>:', 'جواه <b>أربع objects أساسية</b>:')}
          <${TB} cols="74px 1fr" head=${true} rows=${A ? [['الـ object', 'بيعمل إيه'], ['Tables', '<b>بتخزن</b> الداتا'], ['Queries', '<b>بتسأل</b> أسئلة عن الداتا اللي في الجداول'], ['Forms', '<b>بتعرض</b> الداتا اللي في الجداول'], ['Reports', '<b>بتطبع</b> داتا من الجداول أو الـ queries اللي عملتها']] : [['Object', 'What it does'], ['Tables', '<b>store</b> your data in your database'], ['Queries', '<b>ask questions</b> about information stored in your tables'], ['Forms', 'allow you to <b>view</b> data stored in your tables'], ['Reports', 'allow you to <b>print</b> data based on queries/tables that you have created']]} />
          <${Grow} />
          <${Hand}>${t('Store, ask, view, print.', 'تخزن، تسأل، تعرض، تطبع.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Who does what? (scenes are ours)', 'مين بيعمل إيه؟ (المواقف من عندنا)')}</${H2}>
          <${Match} id="obj" left=${['Table', 'Query', 'Form', 'Report']} right=${A ? ['المدير عايز ورقة مطبوعة فيها كل الأقسام', 'الموظفة بتبص على قسم واحد في شاشة شيك وبتعدله', 'أسامي الأقسام محفوظة هنا', 'مين اشترى حاجة أغلى من 80000؟'] : ['The manager wants all departments on paper', 'A clerk looks at one department on a nice screen and edits it', 'The names of the departments are kept here', 'Who bought something above 80000?']} answer=${[2, 3, 1, 0]} />
          <${Grow} />
          <${Hand}>${t('Four objects, one file.', 'أربع objects في ملف واحد.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The drawing: ERD', 'الرسمة: الـ ERD')}</${H1}>
          <${Def}>${X('An <b>Entity Relationship Diagram</b> (also <b>ERD, ER Diagram or ER model</b>) is a type of <b>structural diagram</b> for use in <b>database design</b>.', 'الـ <b>Entity Relationship Diagram</b> (وبرضه اسمه ERD أو ER Diagram أو ER model) نوع من الـ <b>structural diagrams</b> بنستخدمه في <b>تصميم الـ database</b>.')}</${Def}>
          <${UL} items=${A ? ['بيساعد المصممين <b>يراجعوا ويتأكدوا من الروابط بين الجداول</b>.', 'فيه <b>رموز وخطوط</b> بتوضح حاجتين: (1) <b>الـ entities الأساسية</b> في نطاق السيستم. (2) <b>العلاقات اللي بينهم</b>.', 'بيوريك الـ <b>primary keys والـ foreign keys</b>، ودي الأعمدة اللي بتربط الجداول.'] : ['It helps database designers <b>review and verify links between tables</b> in a database.', 'Its <b>symbols and connectors</b> show two kinds of information: <b>the major entities</b> within the system scope, and <b>the inter-relationships</b> among them.', 'It shows a visual representation of <b>primary and foreign keys</b>, the columns used to link tables.']} />
          <${Grow} />
          <${Talk} who="dev">${X('So it is the plan of the house, before the bricks.', 'يعني هي رسمة البيت قبل الطوب.')}</${Talk}>
          <${Hand}>${t('(our analogy)', '(تشبيه من عندنا)')}</${Hand}>`, t('ERD and its symbols', 'الـ ERD ورموزه')),

        page(html`<${Fig} name="is-lab-symbols" head=${t('Ten symbols: tap one to read it', 'عشر رموز: اضغط على أي واحد')} />`),

        page(html`
          <${H2}>${t('The slide counts eight elements', 'السلايد بيعد تمن عناصر')}</${H2}>
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['1. Entity', '5. Multivalued attribute'], ['2. Attribute', '6. Derived attribute'], ['3. Relationship', '7. Weak relationship'], ['4. Weak entity', '8. Recursive relationship']]} />
          ${S('The slide draws them in a circle and colours the first three: <b>entity, attribute, relationship</b>. They are the basic ones.', 'السلايد راسمهم في دايرة وملوّن أول تلاتة: الـ <b>entity</b> والـ <b>attribute</b> والـ <b>relationship</b>. دول الأساس.')}
          <${Def}>${X('<b>Recursive relationship:</b> a normal diamond joined <b>twice to the same entity</b> ‡.', 'الـ <b>recursive relationship</b>: معين عادي متوصل <b>مرتين بنفس الـ entity</b> ‡.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('Weak entity, weak relationship and total participation are <b>drawn</b> in the solved example of Lab 7, but no slide defines them. That is why their meaning has the mark ‡.', 'الـ weak entity والـ weak relationship والـ total participation <b>مرسومين</b> في حل لاب 7، بس مفيش سلايد شرحهم. عشان كده معناهم عليه علامة ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Name that symbol', 'سمّي الرمز')}</${H2}>
          <${SymGame} />`),

        page(html`
          <${H1}>${t('Entity and attribute', 'الـ entity والـ attribute')}</${H1}>
          <${Def}>${X('<b>Entity:</b> a "thing" in the real world with an <b>independent existence</b>: a <b>person, place, event, or object</b> relevant to a given system (e.g. department, employee, project).', 'الـ <b>entity</b>: "حاجة" في الواقع ليها <b>وجود مستقل</b>: شخص أو مكان أو حدث أو شيء يهم السيستم، زي القسم والموظف والمشروع.')}</${Def}>
          ${S('The slide\'s picture adds "<b>or concept</b>". A school system may have students, teachers, major courses, subjects, fees. Draw a <b>rectangle</b> with a <b>singular noun</b>: STUDENT, not STUDENTS.', 'صورة السلايد زودت "<b>or concept</b>" يعني أو فكرة. سيستم مدرسة مثلًا فيه طلبة ومدرسين ومواد ومصاريف. ارسمها <b>مستطيل</b> باسم <b>مفرد</b>: يعني STUDENT مش STUDENTS.')}
          <${Def}>${X('<b>Attribute:</b> a <b>property or characteristic</b> of the entity that holds it. It has a <b>name</b> and a <b>type</b>, such as <code>varchar</code> for a string and <code>int</code> for an integer.', 'الـ <b>attribute</b>: <b>صفة</b> من صفات الـ entity. ليها <b>اسم</b> وليها <b>نوع</b>، زي <code>varchar</code> للنص و <code>int</code> للرقم الصحيح.')}</${Def}>
          ${S('The slide\'s examples: <b>color</b> of the Car entity, <b>name</b> of the Student entity.', 'أمثلة السلايد: <b>لون</b> العربية، و <b>اسم</b> الطالب.')}
          <${Grow} />
          <${Hand}>${t('Entity = the thing. Attribute = a fact about it.', 'الـ entity هي الحاجة نفسها، والـ attribute معلومة عنها.')}</${Hand}>`, t('Entities and attributes', 'الـ entities والـ attributes')),

        page(html`
          <${H2}>${t('Four special attributes, four questions', 'أربع أنواع، وأربع أسئلة')}</${H2}>
          <${TB} cols="92px 1fr" head=${true} rows=${A ? [['النوع', 'الاختبار والمثال'], ['Composite', '<b>بيتقسم؟</b> يتقسم لأجزاء أصغر. الـ Registration جواها State و Number'], ['Multivalued', '<b>الواحد ليه كذا قيمة؟</b> العربية ليها كذا لون، فالـ Color كده'], ['Key', '<b>مابيتكررش؟</b> بيميز كل entity. العربية ليها اتنين: الـ Registration والـ VIN'], ['Derived', '<b>بيتحسب؟</b> عمر العربية بيتحسب من سنة الصنع']] : [['Type', 'Quick test and example'], ['Composite', '<b>Can it be split?</b> It is subdivided into smaller subparts. Registration: State and Number'], ['Multivalued', '<b>Can one have several?</b> It takes a (possibly specified) number of values. Color of a car'], ['Key', '<b>Is it never repeated?</b> It uniquely identifies each entity. The car has two: Registration and VIN (the vehicle number)'], ['Derived', '<b>Can I calculate it?</b> Its value can be computed. Age, from Year']]} />
          <${Grow} />
          <${Box} kind="watch">${S('The overview slide writes "<b>composed</b> attribute". It is the same thing as <b>composite</b>.', 'سلايد الأنواع كاتبها "<b>composed</b> attribute". هي نفسها الـ <b>composite</b>.')}</${Box}>`),

        page(html`<${Fig} name="is-lab-car" head=${t('The CAR, one attribute type at a time', 'العربية CAR، نوع نوع')} />`),

        page(html`
          <${H2}>${t('Sharpen your pencil: which type?', 'امسك القلم: أنهي نوع؟')}</${H2}>
          ${S('Our own examples. <b>C</b> composite, <b>M</b> multivalued, <b>K</b> key, <b>D</b> derived.', 'أمثلة من عندنا. الـ <b>C</b> يعني composite، والـ <b>M</b> multivalued، والـ <b>K</b> key، والـ <b>D</b> derived.')}
          <${Sort} id="atype" bins=${[['C', 'Composite'], ['M', 'Multivalued'], ['K', 'Key'], ['D', 'Derived']]} items=${A ? [['الرقم القومي للطالب', 2], ['العنوان: شارع ومدينة ومحافظة', 0], ['أرقام تليفونات العميل', 1], ['إجمالي الفاتورة من السعر والكمية', 3], ['مدة الرحلة من القيام والوصول', 3], ['اللغات اللي الموظف بيتكلمها', 1], ['الاسم: أول وأوسط وأخير', 0], ['رقم الأوردر', 2]] : [["A student's national ID number", 2], ['Address: street, city, governorate', 0], ["A customer's phone numbers", 1], ['Invoice total, from price and quantity', 3], ['Flight duration, from departure and arrival', 3], ['The languages an employee speaks', 1], ['Name: first, middle, last', 0], ['Order number', 2]]} />`),

        Q(pq('p-ent', /which symbol represents an entity/), pq('p-age', /The age of a car/)),

        page(html`
          <${H1}>${t('Relationship: the verb', 'الـ relationship: الفعل')}</${H1}>
          <${Def}>${X('<b>Relationship:</b> an <b>association between two or more entities</b>. A <b>diamond</b> connected to the participating entities, named with a <b>verb phrase</b>.', 'الـ <b>relationship</b>: <b>رابط بين اتنين entities أو أكتر</b>. بنرسمها <b>معين</b> متوصل بالـ entities اللي مشتركة فيها، واسمها <b>فعل</b>.')}</${Def}>
          ${S('The slide\'s example: Blue Car <b>belongs to</b> Student Jack.', 'مثال السلايد: العربية الزرقا <b>belongs to</b> الطالب Jack.')}
          <${Box} kind="brain">${S('The slide\'s picture says "between the instances of <b>one</b> or more entity types". How can a relationship have only one entity?', 'صورة السلايد بتقول "one or more entity types". إزاي علاقة يبقى فيها entity <b>واحدة</b> بس؟')}
            <${Reveal} id="r-one"><${Hand}>${t('When it relates to itself: the recursive case ‡.', 'لما ترتبط بنفسها، ودي حالة الـ recursive ‡.')}</${Hand}></${Reveal}></${Box}>
          <${Grow} />
          <${Talk} who="lens">${X('Nouns go in rectangles. Verbs go in diamonds. Do not swap them.', 'الأسماء في المستطيلات، والأفعال في المعينات. متبدّلهمش.')}</${Talk}>`, t('Relationships and their types', 'الـ relationships وأنواعها')),

        page(html`
          <${H2}>${t('Three types, one example each', 'تلات أنواع، ومثال لكل نوع')}</${H2}>
          <${Def}>${X('<b>One-to-one (1:1):</b> a single entity instance is related to a <b>single</b> entity instance in another entity class. One department is managed by only one employee, and one employee can manage only one department.', 'الـ <b>one-to-one</b> <bdi dir="ltr">(1:1)</bdi>: واحد قصاد <b>واحد</b>. القسم ليه مدير واحد بس، والموظف يدير قسم واحد بس.')}</${Def}>
          <${Def}>${X('<b>One-to-many (1:N):</b> a single instance is related to <b>many</b> instances. One teacher can teach many sections, but one section is taught by only one teacher.', 'الـ <b>one-to-many</b> <bdi dir="ltr">(1:N)</bdi>: واحد قصاد <b>كتير</b>. المدرس بيدرّس كذا section، لكن الـ section ليها مدرس واحد.')}</${Def}>
          <${Def}>${X('<b>Many-to-many (N:M):</b> <b>many</b> instances are related to <b>many</b>. One student can register for many sections, and one section can be registered for by many students.', 'الـ <b>many-to-many</b> <bdi dir="ltr">(N:M)</bdi>: <b>كتير</b> قصاد <b>كتير</b>. الطالب بيسجل في كذا section، والـ section فيها طلبة كتير.')}</${Def}>
          <${Grow} />
          <${TB} ltr=${true} cols="44px 1fr" rows=${[['1:1', 'Employee manages Department'], ['1:N', 'Teacher teaches Section'], ['N:M', 'Student registers for Section']]} />`),

        page(html`
          <${H2}>${t('Ask the question twice', 'اسأل السؤال مرتين')}</${H2}>
          ${S('Always start with <b>ONE</b>, once from each side:', 'ابدأ دايمًا بكلمة <b>واحد</b>، ومرة من كل ناحية:')}
          <${OL} items=${A ? ['المدرس <b>الواحد</b> بيدرّس كام section؟ كتير، يبقى N <b>جنب الـ Section</b>.', 'الـ section <b>الواحدة</b> ليها كام مدرس؟ واحد، يبقى 1 <b>جنب الـ Teacher</b>.'] : ['<b>ONE</b> teacher teaches how many sections? Many: write N <b>next to Section</b>.', '<b>ONE</b> section has how many teachers? One: write 1 <b>next to Teacher</b>.']} />
          <${Def}>${X('The number beside an entity says how many of <b>that</b> entity go with <b>one</b> of the other.', 'الرقم اللي جنب الـ entity بيقول كام واحد <b>منها هي</b> قصاد <b>واحد</b> من التانية.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('Writing the number on the <b>wrong side</b> is the most common mistake in the lab. The answer goes beside the entity you <b>counted</b>.', 'أشهر غلطة في اللاب إنك تكتب الرقم على <b>الناحية الغلط</b>. الإجابة بتتكتب جنب اللي إنت <b>عدّيته</b>.')}</${Box}>
          <${Talk} who="dev">${X('I counted sections, so the N sits beside Section. Got it.', 'أنا عدّيت الـ sections، يبقى الـ N جنب الـ Section. تمام.')}</${Talk}>`),

        page(html`<${Fig} name="is-lab-howmany" head=${t('ONE ... how many? Try the three types', 'الواحد قصاده كام؟ جرب التلات أنواع')} />`),

        Q(pq('p-nm', /One student can register for many sections/), pq('p-n', /where is the N written/)),

        page(html`
          <${H1}>${t('Any text, eight steps', 'أي نص، تمن خطوات')}</${H1}>
          ${S('Our working order for the lab. The slides give the exercise and the solution pictures only.', 'ده ترتيب الشغل بتاعنا للاب. السلايدات فيها التمرين وصور الحل بس.')}
          <${OL} items=${A ? ['<b>الـ entities:</b> الأسماء اللي بنخزن عنها <b>كذا معلومة</b>. كل واحدة مستطيل باسم مفرد. الشركة نفسها مش entity، لأنها واحدة بس.', '<b>الـ attributes:</b> المعلومات نفسها (الاسم، التاريخ، المرتب) بيضاويات على الـ entity بتاعتها.', '<b>نوع كل attribute:</b> كلمة unique يبقى key. وكلمة several أو many يبقى multivalued. والأجزاء بين قوسين يبقى composite. واللي بيتحسب يبقى derived.', '<b>العلاقات:</b> الأفعال اللي بين اتنين entities (زي بيدير وبيتحكم وبيشتغل) معينات. ولو attribute هو أصلًا اسم entity تانية، <b>شيله وحط مكانه علاقة</b>.'] : ['<b>Entities:</b> underline the nouns we keep <b>several facts</b> about. Each is a rectangle with a singular name. The company itself is not an entity: there is only one of it.', '<b>Attributes:</b> the facts themselves (name, date, salary) are ellipses on their entity.', '<b>Attribute types:</b> "unique" means key; "several" or "many" of a simple fact means multivalued; parts in brackets mean composite; something calculated means derived.', '<b>Relationships:</b> verbs that join two entities (manages, controls, works on) are diamonds. If an attribute is really the name of another entity, <b>replace it by a relationship</b>.']} />`, t('How to draw any ERD', 'إزاي ترسم أي ERD')),

        page(html`
          <${H2}>${t('Steps 5 to 8', 'الخطوات من 5 لـ 8')}</${H2}>
          <${TB} cols="30px 1fr" rows=${A ? [['5', '<b>الـ cardinality:</b> اسأل "الواحد قصاده كام؟" من الناحيتين، واكتب 1 أو N أو M.'], ['6', '<b>معلومة تخص الاتنين سوا</b> مكانها المعين. الساعات بتخص موظف <b>في مشروع</b>، فمكانها على WORKS_ON. وتاريخ البداية على MANAGES.'], ['7', '<b>الحالات الخاصة:</b> اللي مالهاش key لوحدها تبقى weak ‡. واللي مرتبطة بنفسها تبقى recursive، واكتب الدورين على الخطين.'], ['8', '<b>المراجعة:</b> كل جملة في النص موجودة في الرسمة، وكل entity قوية ليها key تحته خط، وكل معين عليه رقمين. واكتب افتراضاتك جنب الرسمة.']] : [['5', '<b>Cardinality:</b> ask "ONE ... how many ...?" from both sides and write 1, N or M.'], ['6', '<b>Facts about the pair</b> go on the diamond. Hours per week belongs to one employee <b>on one project</b>: it hangs on WORKS_ON. The start date hangs on MANAGES.'], ['7', '<b>Special cases:</b> an entity with no key of its own is weak ‡ (double rectangle, double diamond). An entity related to itself is recursive: write the two roles on the lines.'], ['8', '<b>Check:</b> every sentence of the text is on the drawing, every strong entity has an underlined key, every diamond has two numbers. Write your assumptions beside it.']]} />
          <${Grow} />
          <${Talk} who="lens">${X('A drawing with a sentence missing is a wrong drawing.', 'رسمة ناقصها جملة من النص تبقى رسمة غلط.')}</${Talk}>`),

        page(html`
          <${H1}>${t('The exercise of three labs', 'تمرين التلات لابات')}</${H1}>
          ${S('The company ERD is repeated in <b>Labs 5, 6 and 7</b>. The solution first writes <b>every</b> fact as an attribute. Listen to the words of the text:', 'تمرين الشركة متكرر في لابات <b>5 و 6 و 7</b>. والحل بيبدأ إنه يكتب <b>كل</b> معلومة كـ attribute. اسمع كلمات النص:')}
          <${TB} cols="1fr 1fr" head=${true} rows=${A ? [['النص بيقول', 'إنت ترسم'], [L('"a unique name, a unique number"'), 'اتنين keys'], [L('"may have several locations"'), 'بيضاوي مزدوج (القسم)'], [L('"a single location"'), 'بيضاوي عادي (المشروع)'], [L('"name (first, last, MI)"'), 'اسم composite من تلات أجزاء'], [L('"the start date when ..."'), 'صفة على القسم، دلوقتي بس']] : [['The text says', 'You draw'], ['"a unique name, a unique number"', 'two keys'], ['"may have several locations"', 'double ellipse (department)'], ['"a single location"', 'simple ellipse (project)'], ['"name (first, last, MI)"', 'composite, three parts'], ['"the start date when ..."', 'an attribute of DEPARTMENT, for now']]} />
          <${Grow} />
          <${Box} kind="brain">${S('Same word, "location", twice. Why is one ellipse double and the other not?', 'نفس الكلمة location مرتين. ليه واحدة بيضاوي مزدوج والتانية لأ؟')}
            <${Reveal} id="r-loc"><${Hand}>${t('"several locations", but "a single location".', 'مرة قال several، ومرة قال single.')}</${Hand}></${Reveal}></${Box}>`, t('The company ERD', 'الـ ERD بتاع الشركة')),

        page(html`<${Fig} name="is-lab-read" head=${t('Four entities, phrase by phrase', 'الأربع entities، جملة جملة')} />`),

        page(html`
          <${H2}>${t('The four boxes, written down', 'الأربع صناديق مكتوبين')}</${H2}>
          <${TB} ltr=${true} cols="104px 1fr" rows=${[['DEPARTMENT', 'Name (key), Number (key), Location (multivalued), Manager, Manager_Start_Date'], ['PROJECT', 'Name (key), Number (key), Location (simple), Controlling_<wbr>Department'], ['EMPLOYEE', 'SSN (key), Name (composite: FName, MI, LName), Address, Salary, Sex, Birthdate, Department, Supervisor, Works_On (multivalued and composite: Project, Hours)'], ['DEPENDENT', 'Employee, DName, Sex, DBirthdate, Relationship']]} />
          ${S('DEPENDENT has <b>no key</b>: two employees can both have a child with the same first name. In the next step it becomes a <b>weak entity</b> ‡.', 'الـ DEPENDENT <b>مالهاش key</b>: ممكن موظفين اتنين عندهم ابن بنفس الاسم. فالخطوة الجاية هتبقى <b>weak entity</b> ‡.')}
          <${Grow} />
          <${Hand}>${t('The slides print the dependents sentence twice. It is one requirement.', 'السلايد كاتب جملة الـ dependents مرتين. هي طلب واحد.')}</${Hand}>`),

        Q(pq('p-loc', /Location of DEPARTMENT is drawn/), pq('p-name', /employee name is given as/)),

        page(html`
          <${H1}>${t('Attributes in disguise', 'صفات متنكرة')}</${H1}>
          ${S('Some attributes are really <b>other entities</b>. Remove them, and draw a diamond instead:', 'فيه attributes هي أصلًا <b>entities تانية</b>. نشيلها، ونرسم مكانها معين:')}
          <${TB} ltr=${true} cols="1.15fr 1fr" head=${true} rows=${[['Attribute removed', 'Diamond drawn'], ['Manager (+ start date)', 'Manages'], ['Department', 'Works_For'], ['Controlling_Department', 'CONTROLS'], ['Works_On (+ hours)', 'WORKS_ON'], ['Supervisor', 'Supervision'], ['Employee (of DEPENDENT)', 'DEPENDENT_OF']]} />
          ${S('The slide does it in <b>three pictures</b>: (1) EMPLOYEE with DEPENDENT and Supervision, (2) PROJECT with DEPARTMENT, (3) PROJECT, EMPLOYEE and DEPARTMENT with five diamonds.', 'السلايد عاملها على <b>تلات رسمات</b>: الأولى للموظف والـ DEPENDENT والـ Supervision، والتانية للمشروع والقسم، والتالتة فيها المشروع والموظف والقسم ومعاهم خمس معينات.')}
          <${Grow} />
          <${Hand}>${t('Picture 3 leaves out DEPENDENT and most EMPLOYEE attributes only to save space. You put them in.', 'الرسمة التالتة شايلة DEPENDENT وباقي صفات الموظف عشان المساحة بس. إنت حطهم.')}</${Hand}>`),

        page(html`<${Fig} name="is-lab-company" head=${t('The company ERD, one diamond at a time', 'رسمة الشركة، معين معين')} />`),

        page(html`
          <${H2}>${t('The six relationships in one table', 'الست علاقات في جدول واحد')}</${H2}>
          <${TB} ltr=${true} cols="1.12fr 1.2fr 1.05fr" head=${true} rows=${[['Relationship', 'Numbers', 'Double line at'], ['Manages<br>(Start_Date)', 'EMPLOYEE 1<br>DEPARTMENT 1', 'DEPARTMENT'], ['Works_For', 'EMPLOYEE N<br>DEPARTMENT 1', 'both sides'], ['CONTROLS', 'DEPARTMENT 1<br>PROJECT N', 'PROJECT'], ['WORKS_ON<br>(Hours)', 'EMPLOYEE M<br>PROJECT N', 'PROJECT'], ['Supervision', 'EMPLOYEE 1, Supervisor<br>EMPLOYEE N, Supervisee', 'none'], ['DEPENDENT<wbr>_OF (weak)', 'EMPLOYEE 1<br>DEPENDENT N', 'DEPENDENT']]} />
          <${Grow} />
          ${S('In brackets: the diamond\'s <b>own attribute</b>. There is no double line from EMPLOYEE to WORKS_ON, so an employee may have no project yet ‡.', 'اللي بين قوسين هو الـ <b>attribute بتاع المعين</b> نفسه. ومفيش خط مزدوج من الموظف لـ WORKS_ON، يعني ممكن موظف لسه مالوش مشروع ‡.')}`),

        page(html`
          <${H2}>${t('Two strange ones', 'اتنين غريبين')}</${H2}>
          <${Def}>${X('<b>DEPENDENT is weak.</b> Double rectangle, <b>double diamond</b> DEPENDENT_OF. <b>DName</b> has a <b>dashed underline</b>: it is only a <b>partial key</b>, unique inside one employee ‡.', 'الـ <b>DEPENDENT</b> هي weak: مستطيل مزدوج، و <b>معين مزدوج</b> اسمه DEPENDENT_OF. والـ <b>DName</b> تحته <b>خط متقطع</b>، لأنه <b>partial key</b>، يعني مميز جوه الموظف الواحد بس ‡.')}</${Def}>
          <${Def}>${X('<b>Supervision is recursive.</b> Both lines go to EMPLOYEE. 1 is the role <b>Supervisor</b>, N is the role <b>Supervisee</b>: one supervisor has many supervisees, one employee has one direct supervisor.', 'الـ <b>Supervision</b> هي recursive: الخطين راجعين لـ EMPLOYEE. الـ 1 دور <b>المشرف</b>، والـ N دور <b>اللي تحته</b>. المشرف تحته كتير، والموظف ليه مشرف مباشر واحد.')}</${Def}>
          <${Grow} />
          <${Talk} who="dev">${X('My son is called Omar. So is my colleague\'s son. Which Omar gets the insurance?', 'ابني اسمه عمر، وابن زميلي كمان اسمه عمر. أنهي عمر فيهم اللي ليه التأمين؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('That is why "Omar" is not a key. Tell me <b>whose</b> Omar.', 'عشان كده "عمر" لوحده مش key. قوللي عمر ابن <b>مين</b>.')}</${Talk}>
          <${Hand}>${t('(our own scene)', '(المشهد من عندنا)')}</${Hand}>`),

        page(html`
          <${Interview} title=${t('Hours, the homeless attribute', 'الـ Hours، صفة من غير بيت')} sub=${t('(we invented the talk, not the facts)', '(الحوار من عندنا، والمعلومات من المحاضرة)')} lines=${A ? [
            ['إحنا', 'إنتي ساعات شغل الموظف. ليه مش ساكنة عند EMPLOYEE؟'], ['الـ Hours', 'الموظف ممكن يكون في 3 مشاريع. أكتب أنهي ساعات فيهم؟'], ['إحنا', 'طب عند PROJECT؟'], ['الـ Hours', 'المشروع فيه كذا موظف، وكل واحد بساعات مختلفة.'], ['إحنا', 'أومال ساكنة فين؟'], ['الـ Hours', 'على المعين <b>WORKS_ON</b>. أنا بخص موظف <b>مع</b> مشروع، الاتنين سوا.'], ['إحنا', 'حد تاني جارك؟'], ['الـ Hours', 'الـ <b>Start_Date</b>، ساكن على <b>MANAGES</b>. ولما نبقى جداول، هاخد جدول جديد كمان ‡.']
          ] : [
            ['Us', "You are an employee's working hours. Why don't you live on EMPLOYEE?"], ['Hours', 'One employee can be on three projects. Which hours should I write?'], ['Us', 'On PROJECT, then?'], ['Hours', 'A project has many employees, each with different hours.'], ['Us', 'So where do you live?'], ['Hours', 'On the diamond <b>WORKS_ON</b>. I belong to one employee <b>on</b> one project, to the pair.'], ['Us', 'Any neighbours?'], ['Hours', '<b>Start_Date</b>, on <b>MANAGES</b>. And when we become tables, I even get a new table ‡.']
          ]} />
          <${Grow} />
          <${Hand} red=${true}>${t('A fact about the pair goes on the diamond.', 'المعلومة اللي بتخص الاتنين مكانها المعين.')}</${Hand}>`),

        Q(pq('p-hours', /attribute Hours is drawn on/), pq('p-sup', /Supervision is an example of/)),

        page(html`
          <${H1}>${t('A second style: tables with keys', 'شكل تاني: جداول عليها keys')}</${H1}>
          ${S('Labs 7 and 8 show the <b>Online Sales System</b> as boxes with PK and FK.', 'في لاب 7 و 8 نظام المبيعات <b>Online Sales System</b> مرسوم صناديق عليها PK و FK.')}
          <${Two} a=${['PK', t('<b>Primary key</b> of this table.', 'الـ <b>primary key</b> بتاع الجدول نفسه.')]} b=${['FK', t('<b>Foreign key</b>: a column that holds the primary key of <b>another</b> table.', 'الـ <b>foreign key</b>: عمود شايل الـ primary key بتاع جدول <b>تاني</b>.')]} />
          <${TB} ltr=${true} cols="70px 80px 1fr" head=${true} rows=${[['Table', 'PK', 'FK, then the other fields'], ['Product', 'ProductID', '<b>OrderID</b>; DepartmentID, Product Name, Price'], ['Order', 'OrderID', '<b>CustomerID, StoreID</b>; Sales Amount, Date, Time'], ['Customer', 'CustomerID', 'no FK; Full Name'], ['Store', 'StoreID', 'no FK; Store Name']]} />
          <${Grow} />
          <${P} small=${true}>${X('<b>Line ends ‡:</b> a <b>crow\'s foot</b> (three toes) means many, a <b>bar</b> means one, a <b>circle</b> means zero is allowed.', '<b>أطراف الخطوط ‡:</b> رجل الغراب يعني <b>كتير</b>، والشرطة يعني <b>واحد</b>، والدايرة يعني <b>مسموح بصفر</b>.')}</${P}>`, t('Online Sales, and ERD to tables', 'نظام المبيعات، ومن الرسمة للجداول')),

        page(html`<${Fig} name="is-lab-sales" head=${t('Online Sales System: read the line ends', 'نظام المبيعات: اقرا أطراف الخطوط')} />`),

        page(html`
          <${H2}>${t('Read it aloud, then find two slips', 'اقراها بصوت، وبعدين طلّع غلطتين')}</${H2}>
          <${UL} items=${A ? ['العميل ليه <b>صفر أو كذا</b> order، والـ order ليه <b>عميل واحد بالظبط</b>.', 'المحل ليه <b>صفر أو كذا</b> order، والـ order ليه <b>محل واحد</b>.', 'الـ order فيه <b>منتج أو أكتر</b>، وصف المنتج تابع لـ order <b>واحد أو ولا واحد</b>.'] : ['One customer has <b>zero or many</b> orders; an order has <b>exactly one</b> customer.', 'One store has <b>zero or many</b> orders; an order has <b>one</b> store.', 'An order has <b>one or many</b> products; a product row belongs to <b>zero or one</b> order.']} />
          <${Box} kind="watch">${S('<b>Slip 1:</b> the box title is written "Cutomer". It is Customer.', '<b>الغلطة الأولى:</b> عنوان الصندوق مكتوب "Cutomer"، والصح Customer.')}
            ${S('<b>Slip 2:</b> Product holds a single OrderID, so the same product row can never be in two orders. The Lab 8 query uses the opposite, more natural design: <b>Orders holds ProductId</b>, so one product can be in many orders ‡.', '<b>التانية:</b> الـ Product شايل OrderID واحد، يعني نفس صف المنتج مايدخلش في أوردرين. لاب 8 عاملها بالعكس وأحسن: <b>الـ ProductId جوه Orders</b>، فالمنتج يدخل في أوردرات كتير ‡.')}</${Box}>
          <${Grow} />
          <${Talk} who="cust">${X('So if I buy the last cola type, nobody else can order it? Strange shop.', 'يعني لو أنا طلبت نوع كولا، محدش غيري يقدر يطلبه؟ محل غريب.')}</${Talk}>`),

        page(html`
          <${H1}>${t('From the drawing to Access tables ‡', 'من الرسمة لجداول Access ‡')}</${H1}>
          ${S('The assignment says "using this ERD to implement this example in Access". You need seven rules:', 'الـ assignment بيقول نفّذ الـ ERD ده على Access. محتاج سبع قواعد:')}
          <${OL} items=${A ? ['كل <b>entity</b> تبقى جدول، والـ key بتاعها primary key.', 'الـ <b>composite</b>: كل جزء field لوحده.', 'الـ <b>derived</b>: ماتخزنوش، احسبه.', 'في الـ <b><bdi dir="ltr">1:N</bdi></b>: الـ key بتاع ناحية الـ 1 يبقى foreign key في جدول ناحية الـ <b>N</b>.', 'في الـ <b><bdi dir="ltr">N:M</bdi></b>: <b>جدول جديد</b> فيه الـ keys الاتنين ومعلومات المعين.', 'في الـ <b><bdi dir="ltr">1:1</bdi></b>: الـ foreign key في جدول واحد من الاتنين.', 'الـ <b>multivalued</b>: جدول لوحده ومعاه key صاحبه.'] : ['Every <b>entity</b> becomes a table, its key the primary key.', '<b>Composite</b>: one field per part.', '<b>Derived</b>: do not store it, calculate it.', '<b>1:N</b>: the key of the 1 side becomes a foreign key in the table of the <b>N side</b>.', '<b>N:M</b>: a <b>new table</b> holding both keys plus the attributes of the diamond.', '<b>1:1</b>: a foreign key in one of the two tables.', '<b>Multivalued</b>: its own table with the owner\'s key.']} />
          <${Grow} />
          <${Hand}>${t('Lab 9 does exactly rule 7 with a table named depart_location.', 'لاب 9 عمل القاعدة السابعة بالظبط، في جدول اسمه depart_location.')}</${Hand}>`),

        page(html`<${Fig} name="is-lab-totables" head=${t('Pick a rule, see the tables', 'اختار القاعدة وشوف الجداول')} />`),

        page(html`
          <${H2}>${t('The whole company as seven tables', 'الشركة كلها في سبع جداول')}</${H2}>
          <${TB} ltr=${true} cols="1fr" rows=${[['DEPARTMENT(<u>d_number</u>, d_name, manager_ssn FK, start_date)'], ['DEPART_LOCATION(<u>d_number</u> FK, <u>location</u>)'], ['PROJECT(<u>p_number</u>, p_name, location, d_number FK)'], ['EMPLOYEE(<u>ssn</u>, fname, mi, lname, address, salary, sex, birthdate, d_number FK, supervisor_ssn FK)'], ['WORKS_ON(<u>ssn</u> FK, <u>p_number</u> FK, hours)'], ['DEPENDENT(<u>ssn</u> FK, <u>dname</u>, sex, birthdate, relationship)']]} />
          <${Hand} arrow="up">${t('our mapping; underlined = primary key', 'التحويل من عندنا، واللي تحته خط primary key')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('Find the foreign key that came from the recursive relationship.', 'طلّع الـ foreign key اللي جه من العلاقة الـ recursive.')}
            <${Reveal} id="r-sup"><${Hand}>${t('supervisor_ssn: it holds the ssn of another employee.', 'هو supervisor_ssn، شايل الـ ssn بتاع موظف تاني.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('Hands on: open Access', 'يلا بإيدك: افتح Access')}</${H1}>
          ${S('<b>Create a database</b> (Lab 4):', '<b>اعمل database</b> (لاب 4):')}
          <${OL} items=${A ? ['افتح Access.', 'دوس على <b>Blank desktop database</b>.', 'اكتب الاسم تحت <b>File Name</b> (السلايد كاتب Database4).', 'لو عايز تغيّر المكان، دوس على <b>أيقونة الفولدر</b> واختار.', 'دوس <b>Create</b>.'] : ['Start Access.', 'Click on <b>Blank desktop database</b>.', 'Under <b>File Name</b> type a name (the slide uses Database4).', 'To change where it is stored, click the <b>folder icon</b> and select a location.', 'Click <b>Create</b>.']} />
          <${Def}>${X('A window opens. Access <b>automatically creates a table</b> (Table1) and <b>generates a key attribute "ID"</b>.', 'هيفتح شباك، و Access <b>هيعمل جدول لوحده</b> اسمه Table1، وفيه <b>key جاهز اسمه ID</b>.')}</${Def}>
          <${Grow} />
          <${Talk} who="table">${X('I was born with an ID. You just give me the rest.', 'أنا مولود بالـ ID بتاعي. إنت كمّل الباقي.')}</${Talk}>`, t('Access: tables and links', 'برنامج Access: الجداول والروابط')),

        page(html`
          <${H2}>${t('Fields, types, and a second table', 'الـ fields وأنواعها، وجدول تاني')}</${H2}>
          ${S('<b>Add a field:</b> click <b>Click to Add</b> in the next column, choose the type, then rename the field. The list on the slide:', '<b>تضيف field:</b> دوس <b>Click to Add</b> في العمود اللي بعده، واختار النوع، وغيّر الاسم. القايمة اللي في السلايد:')}
          <${Def}><span dir="ltr" style=${{ display: 'block' }}>Short Text, Number, Currency, Date & Time, Yes/No, Lookup & Relationship, Rich Text, Long Text, Attachment, Hyperlink, Calculated Field, Paste as Fields</span></${Def}>
          ${S('<b>Another table:</b> Create tab, then <b>Table</b>.', '<b>جدول تاني:</b> من تبويب Create دوس <b>Table</b>.')}
          ${S('Which type in the company example ‡:', 'أنهي نوع في مثال الشركة ‡:')}
          <${TB} cols="1fr 1fr" rows=${A ? [['الأسامي', 'Short Text'], ['التواريخ', 'Date/Time'], ['المرتب', 'Currency'], ['الساعات', 'Number'], ['الـ SSN والتليفون', 'Short Text']] : [['names', 'Short Text'], ['dates', 'Date/Time'], ['salary', 'Currency'], ['hours', 'Number'], ['SSN and phone', 'Short Text']]} />
          <${Hand}>${t('phone is text: the leading zero must stay', 'التليفون نص عشان الصفر اللي في الأول')}</${Hand}>`),

        page(html`
          <${H2}>${t('One table, two views', 'جدول واحد، وطريقتين عرض')}</${H2}>
          <${Two} a=${['Design View', t('Set the <b>data types</b>, insert or delete <b>fields</b>, and set the <b>Primary Key</b>.', 'تحدد <b>الأنواع</b>، وتضيف أو تمسح <b>fields</b>، وتحدد الـ <b>Primary Key</b>.')]} b=${['Datasheet View', t('<b>Enter and view the data</b> for the records.', '<b>تدخّل الداتا</b> بتاعة الصفوف وتشوفها.')]} />
          ${S('<b>Switching:</b> click the <b>View</b> arrow on the <b>Home</b> tab, then choose Datasheet View or Design View.', '<b>عشان تبدّل:</b> من تبويب <b>Home</b> دوس على سهم <b>View</b>، واختار Datasheet View أو Design View.')}
          <${Grow} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-dv', /To set the data types and the primary key/)}</${Box}>`),

        page(html`
          <${H2}>${t('Link two tables', 'اربط جدولين')}</${H2}>
          <${OL} items=${A ? ['من <b>Database Tools</b> دوس <b>Relationships</b>.', 'اختار الجداول من الشباك ودوس <b>Add</b>. هتظهر صناديق فيها الـ attributes.', 'دوس <b>Edit Relationships</b>.', 'دوس <b>Create New</b>.', 'املا اسم الجدول <b>الشمال</b> والجدول <b>اليمين</b>، والعمود <b>الشمال</b> والعمود <b>اليمين</b>.', 'دوس <b>OK</b> (وبعدها Create ‡).'] : ['<b>Database Tools</b>, then <b>Relationships</b>.', 'In the window choose the tables and click <b>Add</b>. They appear as boxes with their attributes.', 'Click <b>Edit Relationships</b>.', 'Click <b>Create New</b>.', 'Fill the <b>left table name, right table name, left column name, right column name</b>.', 'Click <b>OK</b> (then Create ‡).']} />
          ${S('A line now joins the two tables.', 'هتلاقي خط بين الجدولين.')}
          <${Grow} />
          <${Box} kind="watch">${S('The slide joins <b>ID to ID</b>, two primary keys. That gives a <b>one-to-one</b> link. For one-to-many, join the primary key of the 1 side to the <b>foreign key</b> of the N side ‡.', 'السلايد رابط <b>ID بـ ID</b>، يعني اتنين primary keys، وده <b>one-to-one</b>. لو عايز one-to-many، اربط الـ primary key بتاع ناحية الـ 1 بالـ <b>foreign key</b> بتاع ناحية الـ N ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('The guard on the line ‡', 'الحارس اللي على الخط ‡')}</${H2}>
          <${UL} items=${A ? ['الـ field الاتنين لازم <b>أنواعهم متوافقة</b>: الـ ID من نوع AutoNumber يمشي مع field نوعه Number.', 'علّم على <b>Enforce Referential Integrity</b>، هيظهر <b>1</b> و <b>∞</b> على الخط.', 'وهيرفض أي foreign key قيمته <b>مش موجودة</b> في الجدول الأصلي.'] : ['Both fields must have <b>matching types</b>: an AutoNumber ID matches a Number field.', 'Tick <b>Enforce Referential Integrity</b> and Access draws <b>1</b> and <b>∞</b> on the line.', 'It then refuses a foreign key value that <b>does not exist</b>.']} />
          <${Talk} who="dev">${X('Put this employee in department 99, please.', 'حط الموظف ده في قسم رقم 99 لو سمحت.')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('There is no department 99. Refused.', 'مفيش قسم رقم 99. مرفوض.')}</${Talk}>
          <${Hand}>${t('(our own scene)', '(المشهد من عندنا)')}</${Hand}>
        `),

        page(html`
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-path', /opens the window for linking two tables/)}</${Box}>`),

        page(html`
          <${H1}>${t('Forms: the shop window', 'الـ forms: فاترينة المحل')}</${H1}>
          <${Def}>${X('<b>Forms</b> are like <b>display cases in stores</b> that make it easier to view or get the items that you want. Through them you or other users can <b>add, edit, or display</b> the data stored in your database.', 'الـ <b>forms</b> زي <b>فاترينة المحل</b>، بتسهّل عليك تشوف وتاخد اللي عايزه. وعن طريقها إنت أو غيرك <b>تضيفوا وتعدّلوا وتعرضوا</b> الداتا.')}</${Def}>
          <${OL} items=${A ? ['من <b>Create</b> دوس <b>Form Wizard</b>.', 'اختار <b>الجدول</b> (وممكن أكتر من جدول أو query).', 'انقل الأعمدة لـ Selected Fields: علامة <code>&gt;</code> بتنقل واحد، و <code>&gt;&gt;</code> بتنقل الكل.', 'دوس Next.', 'اختار الشكل: <bdi dir="ltr">Columnar, Tabular, Datasheet, Justified</bdi>. وبعدها Next.', 'اكتب اسم الـ form ودوس <b>Finish</b>.'] : ['<b>Create &gt; Form Wizard</b> on the Ribbon.', 'Choose the <b>table</b> (or more than one table or query).', 'Move columns from Available Fields to Selected Fields: <code>&gt;</code> moves one, <code>&gt;&gt;</code> moves all.', 'Next.', 'Choose the layout: Columnar, Tabular, Datasheet or Justified. Next.', 'Type the form name and click <b>Finish</b>.']} />
          <${Grow} />
          <${Box} kind="watch">${S('The slide says "click on next" on the last page too, but in its own picture Next is grey. Press <b>Finish</b> ‡.', 'السلايد كاتب دوس next في آخر صفحة كمان، بس في صورته Next مطفي. دوس <b>Finish</b> ‡.')}</${Box}>`, t('Forms and their buttons', 'الـ forms وزرايرها')),

        page(html`
          <${H2}>${t('Type here, it appears there', 'اكتب هنا، يظهر هناك')}</${H2}>
          ${S('The form shows its name in the left pane under Forms, with a label for each column. Slide example: type a new department in the form (ID 2, "modern", a manager, 11/10/2021) and the row <b>appears in the department table</b>.', 'اسم الـ form بيظهر على الشمال تحت Forms، وكل عمود ليه خانة. مثال السلايد: كتب في الـ form قسم جديد (ID رقم 2، اسمه modern، ومدير، وتاريخ 11/10/2021)، فالصف <b>ظهر في جدول department</b>.')}
          <${TB} cols="104px 1fr" head=${true} rows=${A ? [['العرض', 'بيعمل إيه'], ['Form View', 'تستخدم الـ form'], ['Layout View', 'تعدّل فيها، وتبويب <b>Design</b> بيوريك أنواع الـ controls'], ['Design View', 'تعدّل فيها برضه']] : [['Home > View', 'What for'], ['Form View', 'use the form'], ['Layout View', 'change it; the <b>Design</b> tab shows the <b>control types</b>'], ['Design View', 'change it too']]} />
          <${Def}>${X('<b>Property Sheet</b> (Design tab, or <b>Alt+Enter</b>): select a control and change all its properties: visible, width, height, back color, border, font name and size, padding, and others.', 'الـ <b>Property Sheet</b> (من تبويب Design أو <bdi dir="ltr">Alt+Enter</bdi>): اختار أي control وغيّر كل خصايصه: الظهور والعرض والطول ولون الخلفية والـ border والخط وحجمه والـ padding وغيرهم.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('The data still lives in the table.', 'الـ form شباك بس. الداتا لسه ساكنة في الجدول.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Five controls', 'خمس controls')}</${H2}>
          <${TB} cols="84px 1fr" head=${true} rows=${A ? [['الـ control', 'بيعمل إيه'], ['Text Box', 'بيعرض نصوص وأرقام وتواريخ وأوقات و memo. ممكن يتربط بـ field: لو كتبت فيه قيمة جديدة الـ field يتغير. وبيعرض كمان <b>قيم محسوبة</b>.'], ['Labels', '<b>كلام ثابت</b>. بيتحط لوحده مع أي control بيعرض داتا، وممكن تعمله لوحده للعناوين والتعليمات.'], ['Button', 'للتعامل مع الداتا أو الـ objects اللي في الـ database.'], ['Tab Controls', 'صفحات tabs في الـ form، وكل صفحة فيها controls تانية. دوس على tab يظهر اللي جواه.'], ['Hyperlink', 'لينك لصفحة ويب، أو لـ object أو مكان تاني في الـ database.']] : [['Control', 'Notes'], ['Text Box', 'Displays text, numbers, dates, times, and memo fields. Can be <b>bound</b> to a field: a new value typed in it changes the field. Can also show <b>calculated values</b>.'], ['Labels', '<b>Fixed text.</b> Attached automatically to controls that display data; also stand-alone, for headings and instructions.'], ['Button', 'Used to interact with the data or objects within your database.'], ['Tab Controls', 'A series of tab pages; each page can contain other controls. Clicking a tab displays the controls on it.'], ['Hyperlink', 'A link to a web page, or another object or place within your database.']]} />
          <${Grow} />
          <${Hand}>${t('Changes? Text box. Never changes? Label.', 'بيتغير؟ يبقى text box. ثابت؟ يبقى label.')}</${Hand}>`),

        Q(pq('p-lab', /heading that never changes/), pq('p-new', /blank desktop database/)),

        page(html`
          <${H1}>${t('One recipe for every button', 'وصفة واحدة لكل الزراير')}</${H1}>
          <${OL} items=${A ? ['من <b>Design</b> وبعدين Controls دوس <b>Button</b>، وارسمه على الـ form.', 'هيفتح <b>Command Button Wizard</b>: اختار الـ <b>category</b> وبعدها الـ <b>action</b>.', 'دوس Next، واختار <b>Text</b> أو <b>Picture</b>، واكتب اسم الزرار.', 'دوس Next وبعدين Finish.'] : ['<b>Design &gt; Controls &gt; Button</b>, and draw it on the form.', 'The <b>Command Button Wizard</b> opens: choose the <b>category</b>, then the <b>action</b>.', 'Next: choose <b>Text</b> or <b>Picture</b> and type the button name.', 'Next, then Finish.']} />
          <${TB} ltr=${true} cols="112px 1fr" head=${true} rows=${[['Category', 'Buttons in it'], ['Record Navigation', 'Find Next, Find Record, Go To First, Last, Next and Previous Record'], ['Record Operations ‡', 'Add New, Delete, Duplicate, Print, Save, Undo Record'], ['Form Operations ‡', 'Close Form'], ['Miscellaneous', 'Auto Dialer, Print Table, Run Macro, Run Query']]} />
          <${Grow} />
          ${S('The wizard has <b>six</b> categories. The other two: <b>Report Operations</b> and <b>Application</b>.', 'الـ wizard فيه <b>ست</b> categories. الاتنين الباقيين: الـ <b>Report Operations</b> والـ <b>Application</b>.')}`),

        page(html`
          <${H2}>${t('Buttons that touch the record', 'زراير بتلمس الصف')}</${H2}>
          <${TB} cols="78px 1fr" rows=${A ? [['New', 'املا الـ form ودوس Add Record. في السلايد الجدول زاد ID رقم 4 اسمه modern2.'], ['Save', 'بيكتب تغييرات الصف اللي إنت واقف عليه.'], ['Delete', 'روح للصف ودوس. Access هيحذرك إنه هيمسح 1 record ومفيش undo. بعد Yes الصف يبان <code>#Deleted</code> في الجدول المفتوح.'], ['Duplicate', 'بينسخ الصف بـ <b>ID جديد</b>. في السلايد الصف 3 اسمه jxb اتنسخ وبقى 5.'], ['Print', 'بيفتح شباك الطباعة ومختار Selected Record(s)‎، فيطبع الصف الحالي بس.']] : [['New', 'Fill in the form and click Add Record. The slide\'s table gains ID 4, "modern2".'], ['Save', 'Writes the changes of the record you are on.'], ['Delete', 'Go to the record and click. Access warns "You are about to delete 1 record(s)", with no undo. After Yes the row shows <code>#Deleted</code> in the open table.'], ['Duplicate', 'Copies the record into a new one with a <b>new ID</b>. Slide: record 3 ("jxb") appears again as record 5.'], ['Print', 'Opens the Print window with "Selected Record(s)" chosen, so only the current record prints.']]} />
          <${Grow} />
          <${Box} kind="brain">${S('Why does Duplicate not copy the ID too?', 'ليه Duplicate مانسخش الـ ID كمان؟')}
            <${Reveal} id="r-dup"><${Hand}>${t('It is the key. It must stay unique.', 'لأنه الـ key، ولازم مايتكررش.')}</${Hand}></${Reveal}></${Box}>`),

        page(html`
          <${H2}>${t('Buttons that find, move and close', 'زراير تدوّر وتتحرك وتقفل')}</${H2}>
          <${TB} cols="78px 1fr" rows=${A ? [['Find Record', 'حدد القيمة ودوس الزرار. هيفتح شباك <b>Find and Replace</b>، دوس فيه Find Next فالـ form تروح للنتيجة.'], ['Find Next', 'بينط للصف اللي بعده بنفس القيمة. في السلايد راح من ID رقم 3 لرقم 8، الاتنين اسمهم yyy.'], ['Go To ...', 'الأول والأخير والتالي والسابق: بيحركوك <b>ومابيغيروش داتا</b>.'], ['Close Form', 'من الـ wizard. <b>أو</b> كليك يمين على الزرار وبعدين <b>Build Event</b> والـ action اسمه CloseWindow، وحدد الـ Object Type والـ Object Name.']] : [['Find Record', 'Select the value and click. The <b>Find and Replace</b> window opens; click Find Next there and the form moves to the match.'], ['Find Next', 'Jumps to the next record with the same value. Slide: from ID 3 to ID 8, both "yyy".'], ['Go To ...', 'First, last, next, previous: they move between records and <b>change no data</b>.'], ['Close Form', 'In the wizard, <b>or</b> right-click the button, <b>Build Event</b>, action CloseWindow: Object Type (table, query, form, ...) and Object Name (department).']]} />
          <${Grow} />
          <${Box} kind="watch">${S('The "Delete Button" slide shows the <b>Add Record</b> picture by mistake. Follow its text: Delete Record ‡. And <b>undo record</b> is in the slide\'s list but has no slide of its own.', 'سلايد الـ Delete Button حاطط صورة <b>Add Record</b> بالغلط، امشي على الكلام: Delete Record ‡. والـ <b>undo record</b> مكتوب في القايمة بس مالوش سلايد.')}</${Box}>`),

        page(html`<${Fig} name="is-lab-form" head=${t('Press the buttons, watch the table', 'اضغط الزراير وبص على الجدول')} />`),

        page(html`
          <${H1}>${t('Queries: ask your data', 'الـ queries: اسأل الداتا')}</${H1}>
          <${Def}>${X('A <b>query</b> is a <b>request for data results, and for action on data</b>. It can answer a simple question, perform calculations, combine data from different tables, or even <b>add, change, or delete</b> table data.', 'الـ <b>query</b>: <b>طلب نتيجة من الداتا، أو طلب تعمل حاجة في الداتا</b>. بتجاوب سؤال بسيط، أو تحسب، أو تجمع داتا من كذا جدول، أو حتى <b>تضيف وتغيّر وتمسح</b>.')}</${Def}>
          <${OL} items=${A ? ['من <b>Create</b> دوس <b>Query Design</b>.', 'اختار الجداول ودوس Add.', 'اختار الـ <b>fields</b>، واظبط الـ <b>criteria</b>.', 'دوس <b>Run</b> (علامة ! الحمرا) أو روح لـ Datasheet View.', 'النتيجة هتظهر.', 'عشان تحفظ: كليك يمين على تبويب الـ query، وبعدين <b>Save</b>، واكتب الاسم.'] : ['<b>Create &gt; Query Design</b>.', 'Choose the tables to include and click Add.', 'Choose the <b>fields</b> to include and adjust the <b>criteria</b>.', 'Click <b>Run</b> (the red !) or switch to Datasheet View.', 'The results are displayed.', 'To save: right-click the query tab, click <b>Save</b>, and name it at the prompt.']} />
          <${Grow} />
          ${S('Rows of the <b>design grid</b>: Field, Table, Sort, Show (tick = the column appears), Criteria, or.', 'صفوف شاشة التصميم:<span class="ltr">Field, Table, Sort, Show, Criteria, or</span>لو فيه علامة على Show العمود هيظهر.')}`, t('Select queries and criteria', 'الـ select query والشروط')),

        page(html`
          <${H2}>${t("The slide's query", 'الـ query بتاعة السلايد')}</${H2}>
          <${TB} ltr=${true} cols="74px 1fr" rows=${[['Tables', 'Customers, Orders, Products'], ['Joins', 'Customers 1 to ∞ Orders<br>Products 1 to ∞ Orders'], ['Fields', 'CustomerId, FirstName, LastName, ProductName, Price']]} />
          ${S('The result has <b>12 rows</b>: one per order. So customers <b>1, 6 and 10</b> appear twice.', 'النتيجة <b>12 صف</b>، صف لكل order. عشان كده العملاء <b>1 و 6 و 10</b> ظهروا مرتين.')}
          ${S('<b>Modifying it:</b> go back and forth between Datasheet view and Design view. In Design view you specify the exact criteria, e.g. only the products of a certain company, or the users who have spent over a certain amount.', '<b>عشان تعدّلها:</b> روح وارجع بين الـ Datasheet view والـ Design view. من الـ Design بتكتب الشرط بالظبط، زي منتجات شركة معينة، أو اللي صرفوا أكتر من مبلغ معين.')}
          <${Grow} />
          <${Box} kind="brain">${S('The slide writes <code>&gt;80000</code> in the Criteria row under <b>Price</b>. How many of the 12 rows are left? Turn the page and count.', 'السلايد كتب <code>&gt;80000</code> في صف الـ Criteria تحت <b>Price</b>. كام صف هيفضل من الـ 12؟ اقلب الصفحة وعد.')}</${Box}>`),

        page(html`<${Fig} name="is-lab-query" head=${t('Change the criteria, count the rows', 'غيّر الشرط وعد الصفوف')} />`),

        page(html`
          <${H2}>${t('The same query in SQL ‡', 'نفس الـ query بالـ SQL ‡')}</${H2}>
          <${Code} lines=${['SELECT Customers.CustomerId,', '  FirstName, LastName,', '  ProductName, Price', 'FROM Products INNER JOIN (Customers', '  INNER JOIN Orders', '  ON Customers.CustomerId', '     = Orders.CustomerId)', '  ON Products.ProductId', '     = Orders.ProductId', 'WHERE Price > 80000;']} />
          ${S('<b>5 rows</b> are left, all priced 82,000.00 or 190,000.99.', 'فضل <b>5 صفوف</b>، كلهم سعرهم 82,000.00 أو 190,000.99.')}
          <${Grow} />
          <${TB} ltr=${true} cols="1fr 1fr" head=${true} rows=${[['Design grid', 'SQL'], ['Field, with Show ticked', 'SELECT'], ['Tables and their lines', 'FROM ... INNER JOIN'], ['Criteria', 'WHERE']]} />
          <${Hand}>${t('(this small dictionary is ours ‡)', '(القاموس الصغير ده من عندنا ‡)')}</${Hand}>`),

        page(html`
          <${H2}>${t('The criteria table', 'جدول الشروط')}</${H2}>
          <${TB} ltr=${!A} cols="1.05fr 1fr" head=${true} rows=${[[t('Criteria', 'الشرط'), t('It keeps', 'بيسيب إيه')], ['Is Not Null', t('non-null values', 'القيم اللي مش فاضية')], ['Is Null', t('null (missing) values', 'القيم الفاضية')], ['Date()', t("today's date", 'تاريخ النهارده')], ['Date()-1', t("yesterday's date", 'تاريخ امبارح')], ['Date() + 1', t("tomorrow's date", 'تاريخ بكرة')], ['#2/2/2012#', t('exactly that date', 'التاريخ ده بالظبط')], ['not #2/2/2012#', t('not that date', 'أي تاريخ غيره')], ['&lt; #2/2/2012#', t('before that date', 'اللي قبله')], ['&gt; #2/2/2012#', t('after that date', 'اللي بعده')], ['&lt;#2/2/2012# or &gt;#2/4/2012#', t('outside a range', 'اللي بره الفترة')], ['Between 1 and 100', t('numbers from 1 to 100', 'الأرقام من 1 لـ 100')]].map((r, i) => i ? [L(r[0]), r[1]] : r)} />
          <${Grow} />
          ${S('Dates go between two <b>#</b> signs, and these are samples: write your own. &lt; and &gt; alone leave the date itself out; use &lt;= or &gt;= to include it ‡. <b>Between</b> includes both ends ‡.', 'التاريخ بين علامتين <b>#</b>، ودي أمثلة، اكتب بتاعتك. علامة أصغر من أو أكبر من لوحدها بتسيب اليوم نفسه بره، ولو عايزه زوّد علامة يساوي ‡. والـ <b>Between</b> بتشمل الطرفين ‡.')}`),

        page(html`
          <${H2}>${t('Which days come out?', 'أنهي أيام هتطلع؟')}</${H2}>
          ${S('A week of February 2012 (dates are month/day/year; the week is ours).', 'أسبوع من فبراير 2012، والتاريخ مكتوب شهر/يوم/سنة (الأسبوع من عندنا).')}
          <${DateGame} />`),

        page(html`
          <${H1}>${t('Three queries that change data', 'تلات queries بتغيّر الداتا')}</${H1}>
          ${S('They start like any query: <b>Create &gt; Query Design</b>, add the table. Then press the <b>query type</b> on the Design tab. Each one adds its own row to the grid:', 'بيبدأوا زي أي query: من Create دوس Query Design وضيف الجدول. وبعدين من تبويب Design اختار <b>النوع</b>. وكل واحدة بتزوّد صف خاص بيها:')}
          <${TB} cols="70px 1fr 104px" head=${true} rows=${A ? [['النوع', 'بيعمل إيه', 'الصف الخاص'], ['Append', '<b>بيضيف صفوف</b> لجدول تاني', 'Append To'], ['Delete', '<b>بيمسح</b> الصفوف المطابقة', L('Delete: Where')], ['Update', '<b>بيغيّر قيم</b> في صفوف موجودة', 'Update To']] : [['Type', 'What it does', 'Its own row'], ['Append', '<b>adds rows</b> to another table', 'Append To'], ['Delete', '<b>removes rows</b> that match', 'Delete: Where'], ['Update', '<b>changes values</b> in rows that exist', 'Update To']]} />
          <${Def}>${X('<b>Append, the slide\'s example:</b> choose the other (target) table and the target field. customer_id of <b>customer</b> goes to customer_id of <b>order</b>. "You are about to append 6 row(s)". After Yes: order_id <b>6 to 11</b>, customer_id <b>1 to 6</b>.', '<b>مثال الـ append في السلايد:</b> اختار الجدول التاني اللي هيستقبل، والعمود اللي هيستقبل. الـ customer_id من جدول <b>customer</b> راح لـ customer_id في جدول <b>order</b>. قالك هيضيف 6 صفوف، وبعد Yes بقى فيه order_id من <b>6 لـ 11</b>، والعملاء من <b>1 لـ 6</b>.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('product_id and price are 0: nothing was sent to them.', 'المنتج والسعر صفر، لأن محدش بعت لهم حاجة.')}</${Hand}>`, t('Append, delete, update', 'الـ append والـ delete والـ update')),

        page(html`
          <${H2}>${t('Delete, then update', 'مثال الـ delete ومثال الـ update')}</${H2}>
          <${TB} ltr=${true} cols="80px 1fr 1fr" head=${true} rows=${[['Grid row', 'Delete', 'Update'], ['Field', 'price', 'd_name'], ['Table', 'order', 'department'], ['Own row', 'Where', "'mmm' (new)"], ['Criteria', '=1', "'modern' (old)"]]} />
          <${UL} items=${A ? ['الـ <b>delete</b>: الرسالة قالت هيمسح <b>0 صفوف</b>، يعني مفيش سعر بيساوي 1.', 'الـ <b>update</b>: القسم رقم 3 بقى mmm. والـ modern2 <b>زي ما هو</b>، لأنه مش مساوي لـ modern.'] : ['<b>Delete:</b> the message "about to delete <b>0 row(s)</b>" means no row matched.', '<b>Update:</b> department 3 becomes mmm. "modern2" <b>stays</b>, because it is not equal to \'modern\'.']} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Delete without a criterion deletes every row of the table</b> ‡. Read the number in the message before you press Yes.', '<b>الـ delete من غير شرط بيمسح كل صفوف الجدول</b> ‡. اقرا الرقم اللي في الرسالة قبل ما تدوس Yes.')}</${Box}>
          <${Talk} who="disk">${X('No undo. I mean it.', 'مفيش undo. أنا بتكلم جد.')}</${Talk}>`),

        page(html`<${Fig} name="is-lab-action" head=${t('Datasheet View or Run? Try both', 'تختار Datasheet View ولا Run؟ جرب الاتنين')} />`),

        page(html`
          <${H2}>${t('View arrow, then SQL', 'من سهم View اختار SQL')}</${H2}>
          <${Code} lines=${['UPDATE department', "SET d_name = 'mmm'", "WHERE d_name = 'modern';", ' ', 'DELETE FROM [order]', 'WHERE price = 1;', ' ', 'INSERT INTO [order] (customer_id)', 'SELECT customer_id FROM customer;']} />
          <${Grow} />
          <${Box} kind="watch">${S('The slide\'s picture shows an <b>incomplete</b> statement, with nothing written after SET:', 'صورة السلايد فيها جملة <b>ناقصة</b>، مفيش حاجة بعد SET:')}
            <${Code} lines=${['UPDATE department SET', 'WHERE (((department.d_name)', "  ='mmm'));"]} />
            ${S('The correct one is the first in the box above ‡.', 'الصح هو أول جملة في الصندوق اللي فوق ‡.')}</${Box}>`),

        page(html`
          <${H2}>${t('Run it, or put it on a button', 'شغّلها، أو حطها على زرار')}</${H2}>
          <${Box} kind="watch">${S('The slides say "Run (or just switch to Datasheet view)" for <b>all</b> types. For append, delete and update, Datasheet view only <b>previews</b> the rows. The change happens only with <b>Run</b> and Yes, and it cannot be undone ‡.', 'السلايدات بتقول Run أو Datasheet view لـ <b>كل</b> الأنواع. بس في الـ append والـ delete والـ update الـ Datasheet view <b>بيعرض بس</b>. التغيير مابيحصلش غير بـ <b>Run</b> وبعدها Yes، ومالوش undo ‡.')}</${Box}>
          ${S('<b>A query on a form button, two ways:</b>', '<b>عشان تحط query على زرار، فيه طريقتين:</b>')}
          <${OL} items=${A ? ['كليك يمين على الزرار وبعدين <b>Build Event</b>. الـ action اسمه <b>OpenQuery</b>، والـ Query Name هو department Query.', 'زرار جديد: الـ category هي <b>Miscellaneous</b>، والـ action هو <b>Run Query</b>. اختار الـ query، وبعدها صورة أو نص.'] : ['Right-click the button, <b>Build Event</b>, action <b>OpenQuery</b>, Query Name: department Query.', 'A new button: category <b>Miscellaneous</b>, action <b>Run Query</b>, choose the query, then picture or text.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('Select: look. Append, delete, update: act.', 'الـ select بتتفرج، والتلاتة التانيين بيغيّروا.')}</${Hand}>`),

        Q(pq('p-date', /Date\(\)-1/), pq('p-upd', /changes the value of a field/)),

        page(html`
          <${H1}>${t('Reports: for the printer', 'الـ reports: للطابعة')}</${H1}>
          ${S('Select the table or query, then click <b>Create &gt; Report</b> on the Ribbon. Reports allow you to <b>print</b> data based on queries or tables that you have created.', 'اختار الجدول أو الـ query، ومن <b>Create</b> دوس <b>Report</b>. وظيفته إنه <b>يطبع</b> داتا من الجداول أو الـ queries اللي عملتها.')}
          ${S('The slide\'s report <b>depart_location</b>: date and time on top, ID, location and d_number, five rows, a count (5).', 'مثال السلايد report اسمه <b>depart_location</b>: فوق التاريخ والوقت، وبعدهم الأعمدة ID و location و d_number، وخمس صفوف، والعدد 5.')}
          <${Two} a=${['Form', t('Working on the <b>screen</b>: add, edit, display.', 'شغل على <b>الشاشة</b>: إضافة وتعديل وعرض.')]} b=${['Report', t('For <b>printing</b>.', 'عشان <b>الطباعة</b>.')]} />
          `, t('Reports and assignments', 'الـ reports والـ assignments')),
        page(html`
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-rep', /allows you to print data/)}</${Box}>`),

        page(html`
          <${H1}>${t('Your assignments', 'الـ assignments بتاعتك')}</${H1}>
          <${TB} cols="70px 1fr" rows=${A ? [['لاب 6 و 7', 'ارسم ERD الشركة ونفّذه على Access. إنت حليته خلاص في الفصل ده.'], ['لاب 8', 'شئون الطلاب في جامعة (registrar\'s office)، ونفّذه على Access.'], ['لاب 9', 'دوّر إزاي نظام حجز الطيران بيشتغل، وارسم الـ ERD بتاعه.']] : [['Labs 6, 7', 'Draw the company ERD and implement it in Access. You solved it in this chapter.'], ['Lab 8', "A university registrar's office, then implement it in Access."], ['Lab 9', 'Search for how an Air Reservation System works and draw its ERD.']]} />
          ${S('<b>Lab 8 keeps data about:</b>', '<b>لاب 8 بيخزن داتا عن:</b>')}
          <${TB} ltr=${true} cols="84px 1fr" rows=${[['courses', 'number, title, credits, syllabus, and prerequisites'], ['course offerings', 'course number, year, semester, section number, instructor(s), timings, and classroom'], ['students', 'student-id, name, and program'], ['instructors', 'identification number, name, department, and title']]} />
          <${Grow} />
          ${S('Also: the <b>enrollment</b> of students in courses and the <b>grades</b> in each course must be modeled. <b>Document all assumptions</b> about the mapping constraints.', 'ومطلوب كمان تمثل <b>تسجيل</b> الطلبة في المواد و <b>درجاتهم</b> في كل مادة، و <b>تكتب كل افتراضاتك</b> عن الـ mapping constraints.')}`),

        page(html`
          <${H2}>${t('The registrar: a suggested solution', 'شئون الطلاب: حل مقترح')}</${H2}>
          ${S('Ours ‡. Try it on paper first.', 'الحل من عندنا ‡. جرب على ورقة الأول.')}
          <${Reveal} id="r-reg" label=${t('Show the solution', 'ورّيني الحل')}>
            <${TB} ltr=${true} cols="92px 1fr" rows=${[['COURSE', '<u>number</u>, title, credits, syllabus'], ['OFFERING (weak)', 'year, semester, section number (partial key); timings, classroom'], ['STUDENT', '<u>student-id</u>, name, program'], ['INSTRUCTOR', '<u>identification number</u>, name, department, title']]} />
            <${Gap} h=${6} />
            <${TB} ltr=${true} cols="112px 1fr" rows=${[['OFFERED_AS (weak)', 'COURSE 1, OFFERING N'], ['ENROLLS', 'STUDENT N, OFFERING M; <b>grade</b>'], ['TEACHES', 'INSTRUCTOR N, OFFERING M'], ['PREREQUISITE', 'COURSE N, COURSE M (recursive)']]} />
            <${Gap} h=${6} />
            ${S('<b>Assumptions:</b> an offering belongs to exactly one course; one grade per student in each offering; an offering may have many instructors; a course may have many prerequisites.', '<b>الافتراضات:</b> كل offering تابعة لمادة واحدة بالظبط. والطالب ليه درجة واحدة في كل offering. وممكن أكتر من مدرس، وكذا prerequisite للمادة.')}
          </${Reveal}>
          `),

        page(html`
          <${H2}>${t('Air reservation: a suggested solution', 'حجز الطيران: حل مقترح')}</${H2}>
          ${S('Ours ‡. Any reasonable model with its assumptions is fine.', 'الحل من عندنا ‡. وأي حل منطقي بافتراضاته مقبول.')}
          <${Reveal} id="r-air" label=${t('Show the solution', 'ورّيني الحل')}>
            <${TB} ltr=${true} cols="104px 1fr" rows=${[['PASSENGER', '<u>passenger_id</u>, name (first, last), phone (multivalued), passport_no'], ['FLIGHT', '<u>flight_id</u>, departure and arrival date and time, duration (derived)'], ['AIRPORT', '<u>airport_code</u>, name, city, country'], ['AIRCRAFT', '<u>aircraft_id</u>, model, capacity'], ['RESERVATION', '<u>reservation_no</u>, booking_date, seat_no, price, status']]} />
            <${Gap} h=${6} />
            <${TB} ltr=${true} cols="122px 1fr" rows=${[['MAKES', 'PASSENGER 1, RESERV. N'], ['FOR', 'FLIGHT 1, RESERVATION N'], ['DEPARTS_FROM', 'AIRPORT 1, FLIGHT N'], ['ARRIVES_AT', 'AIRPORT 1, FLIGHT N'], ['USES', 'AIRCRAFT 1, FLIGHT N']]} />
            <${Gap} h=${6} />
            ${S('<b>Assumptions:</b> one reservation is for one passenger on one flight; FLIGHT means a flight on a given date.', '<b>الافتراضات:</b> الحجز لراكب واحد على رحلة واحدة. والـ FLIGHT يعني رحلة في تاريخ معين.')}
          </${Reveal}>
          `),

        page(html`
          <${Box} kind="exam" title=${t("The doctors' question (Sheet 4)", 'سؤال الدكاترة (شيت 4)')}>
            <p className="hf-p small" dir="ltr"><b>What is an entity-relationship diagram, and what is its purpose?</b></p>
            <${Reveal} id="w-erd"><div dir="ltr"><${Def}>An <b>ERD</b> (ER diagram or ER model) is a type of <b>structural diagram</b> for use in <b>database design</b>. It uses <b>symbols and connectors</b> to show the <b>major entities</b> within the system scope and the <b>inter-relationships</b> among them: rectangles: entities; ellipses: attributes; diamonds: relationships.</${Def}>
              <${Gap} h=${6} /><${Def}><b>Purpose:</b> it helps database designers <b>review and verify the links between the tables</b> before building the database, and it shows the <b>primary and foreign keys</b> used to link tables.</${Def}></div></${Reveal}></${Box}>
          `, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Lab checklist: tick as you do it', 'قايمة العملي: علّم وإنت بتعمل')}</${H2}>
          <${Ticks} items=${A ? ['عملت database', 'تلات جداول أو أكتر بأنواع صح', 'في كل جدول primary key', 'علاقة one-to-many', 'الـ form بزراير شغالة', 'واحدة select وواحدة append', 'واحدة delete وواحدة update', 'زرار بيشغّل query', 'عملت report'] : ['a database', 'three or more tables with right types', 'a primary key in each table', 'a one-to-many relationship', 'a form with working buttons', 'one select and one append query', 'one delete and one update query', 'a button that runs a query', 'a report']} />
          <${Grow} />
          <${Hand}>${t('Tick every box on the company example.', 'اشتغل على مثال الشركة لحد ما تعلّم على كله.')}</${Hand}>`),

        page(html`
          <${Dumb} qa=${A ? [
            ['ممكن entity يبقى ليها اتنين keys؟', 'أيوه في الرسمة: الـ DEPARTMENT ليها Name و Number، والعربية ليها Registration و VIN. بس في الجدول اختار <b>واحد</b> يبقى primary key ‡.'],
            ['ليه ماحطش كل الـ locations في خانة واحدة؟', 'الخانة بتشيل قيمة واحدة. الـ multivalued ياخد جدول لوحده زي depart_location ‡.'],
            ['عملت delete query وفتحت Datasheet View، والصفوف لسه موجودة!', 'طبعًا، ده عرض بس. لازم <b>Run</b> وبعدها Yes ‡.'],
            ['أكتب N ولا M؟', 'الاتنين معناهم كتير. بنستخدم حرفين عشان العددين مش لازم يكونوا متساويين ‡.']
          ] : [
            ['Can an entity have two keys?', 'Yes, on the drawing: DEPARTMENT has Name and Number, the car has Registration and VIN. In the table you choose <b>one</b> as the primary key ‡.'],
            ['Why not write all the locations in one field?', 'A field holds one value. A multivalued attribute gets its own table, like depart_location ‡.'],
            ['I opened my delete query in Datasheet View and the rows are still there!', 'Of course: that is only a preview. Press <b>Run</b>, then Yes ‡.'],
            ['N or M, which one do I write?', 'Both mean "many". We use two letters because the two numbers need not be equal ‡.']
          ]} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ database داتا متنظمة، والـ DBMS برنامج بيديرها. و Access مثال عليه.', 'أربع objects: جداول تخزن، و queries تسأل، و forms تعرض، و reports تطبع.', 'المستطيل entity، والبيضاوي attribute، والمعين relationship.', 'تحته خط يبقى key، ومزدوج multivalued، ومتقطع derived، وطالع منه أجزاء composite.', 'اسأل "الواحد قصاده كام؟" من الناحيتين، واكتب الرقم جنب اللي عدّيته.', 'المعلومة اللي بتخص الاتنين مكانها المعين.', 'الـ foreign key عند ناحية الـ N، والـ <bdi dir="ltr">N:M</bdi> ليها جدول جديد ‡.', 'الـ Design View للأنواع والـ key، والـ Datasheet View للداتا.', 'الـ append والـ delete والـ update بيغيّروا الداتا بـ Run بس، ومفيش undo ‡.'
          ] : [
            'A database is organized data; a DBMS is the software that manages it. Access is one.', 'Four objects: tables store, queries ask, forms view, reports print.', 'Rectangle = entity, ellipse = attribute, diamond = relationship.', 'Underlined = key, double = multivalued, dashed = derived, with small ellipses = composite.', 'Ask "ONE ... how many?" from both sides; write the number beside what you counted.', 'A fact about the pair goes on the diamond.', 'The foreign key goes on the N side; N:M needs a new table ‡.', 'Design View for types and key, Datasheet View for the data.', 'Append, delete and update change data only with Run, and there is no undo ‡.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Now go and draw something', 'يلا قوم ارسم حاجة')}</${H1}>
            <${P}>${t('Paper first, Access second.', 'الورقة الأول، وبعدها Access.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [12], t: Date.now() } }}>${t('Take the Lecture 12 quiz', 'حل كويز المحاضرة 12')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 12, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 12, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
