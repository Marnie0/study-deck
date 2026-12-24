// Head First chapter for Database Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Database security: the objectives, the three concepts, threats, the DBA, GRANT and REVOKE, the slides' example, the exam question with three users,
// the authorization graph, privileges on views, discretionary and mandatory control, encryption. Every fact comes from the lecture's notes.
(function () {
  const H = window.HF; H.chapters.db = H.chapters.db || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';
  const un = s => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

  if (!document.getElementById('hf-css-db9')) {
    const s = document.createElement('style'); s.id = 'hf-css-db9';
    s.textContent = `
.hfb .hf-db9-c .hf-code, .hfb .hf-db9-tb, .hfb .hf-db9-g, .hfb .hf-mcq code{ font-variant-ligatures:none; }
.hfb .hf-db9-c .hf-code{ font-size:13px; line-height:1.4; padding:6px 5px 6px 8px; } .hfb .hf-db9-c .hf-code > div{ min-height:1.4em; }
.hfb .hf-db9-c .hf-code .hf-db9-hl{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-db9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-db9-tb > span{ padding:4px 6px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; overflow-wrap:anywhere; }
.hfb .hf-db9-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-db9-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-db9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-db9-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-db9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-db9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-db9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); }
.hfb .hf-db9-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-db9-two p{ line-height:1.52; }
.hfb .hf-db9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; }
.hfb .hf-db9-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-db9-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-db9-ol li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-db9-ol li > i{ left:auto; right:0; top:1px; }
.hfb .hf-db9-ol code, .hfb .hf-db9-two code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-db9-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-db9-g{ direction:ltr; text-align:left; }
.hfb .hf-db9-ch{ display:flex; flex-wrap:wrap; gap:5px; margin:0 0 7px; } .hfb .hf-db9-ch button{ flex:1 1 auto; font:700 13px/1.1 var(--body); min-height:34px; padding:4px 7px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-db9-ch button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-db9-or{ display:grid; gap:5px; } .hfb .hf-db9-or button{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:8px; align-items:center; text-align:left; font:500 13.5px/1.25 var(--body); min-height:36px; padding:4px 8px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hf-ar .hf-db9-or button{ text-align:right; font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.4; } .hfb .hf-db9-or i{ font:800 13px/22px var(--body); width:22px; height:22px; border-radius:50%; text-align:center; background:var(--hf-grey2); }
.hfb .hf-db9-or button.ok{ border-color:var(--ok); } .hfb .hf-db9-or button.ok i{ background:var(--ok); color:var(--paper); } .hfb .hf-db9-or button.no{ border-color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // put the steps in order: tap the next step; a wrong tap turns red
  function Order({ id, items, show }) {
    const ar = useAr(), [done, setDone] = H.K.useSlot(id, []), [bad, setBad] = H.K.useSlot(id + ':b', -1);
    const tap = j => { if (done.includes(j)) return; if (j === done.length) { setDone(done.concat(j)); setBad(-1); } else setBad(j); };
    return html`<div className="hf-in"><div className="hf-db9-or">${show.map(j => html`<button key=${j} className=${done.includes(j) ? 'ok' : bad === j ? 'no' : ''} aria-pressed=${String(done.includes(j))} onClick=${() => tap(j)}><i>${done.includes(j) ? j + 1 : '?'}</i>${H.K.T(items[j])}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn" onClick=${() => { setDone(items.map((x, j) => j)); setBad(-1); }}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" onClick=${() => { setDone([]); setBad(-1); }}>${ar ? 'من الأول' : 'Start again'}</button>${done.length === items.length && html`<span className="hf-score">${ar ? 'مظبوط!' : 'Right!'}</span>`}</div></div>`;
  }

  // build a command from its parts: [task en, task ar, right parts]; the answer is compared part by part
  const PARTS = [['GRANT', 'REVOKE'], ['SELECT', 'INSERT', 'DELETE'], ['ON EMPLOYEE', 'ON DEPARTMENT'], ['TO', 'FROM'], ['A2', 'A3'], [';', 'WITH GRANT OPTION;']];
  const TASKS = [['A3 may read EMPLOYEE and may pass it on.', 'خلي A3 يقرا EMPLOYEE ويقدر يوزعها.', [0, 0, 0, 0, 1, 1]], ['A2 may add rows to DEPARTMENT, for himself only.', 'خلي A2 يضيف صفوف في DEPARTMENT لنفسه بس.', [0, 1, 1, 0, 0, 0]], ['A2 may no longer remove rows from EMPLOYEE.', 'امنع A2 إنه يمسح صفوف من EMPLOYEE.', [1, 2, 0, 1, 0, 0]], ['Take reading DEPARTMENT away from A3.', 'اسحب من A3 قراية DEPARTMENT.', [1, 0, 1, 1, 1, 0]]];
  function Builder() {
    const ar = useAr(), [k, setK] = H.K.useSlot('gb', 0), [p, setP] = H.K.useSlot('gb:p', {}), T0 = TASKS[k], full = PARTS.every((x, j) => p[j] != null), bad = PARTS.findIndex((x, j) => p[j] != null && p[j] !== T0[2][j]);
    const why = bad < 0 ? '' : [['The verb is wrong: GRANT gives, REVOKE takes away.', 'الفعل غلط: الـ GRANT بيدي، والـ REVOKE بيسحب.'], ['Wrong privilege: read = SELECT, add = INSERT, remove = DELETE.', 'الصلاحية غلط: القراية SELECT، والإضافة INSERT، والمسح DELETE.'], ['Look at the table again.', 'بص على الجدول تاني.'], ['GRANT goes with TO, REVOKE goes with FROM.', 'الـ GRANT معاه TO، والـ REVOKE معاه FROM.'], ['Wrong user.', 'المستخدم غلط.'], ['WITH GRANT OPTION only when he may pass it on.', 'الـ WITH GRANT OPTION بس لو مسموح له يوزع.']][bad][ar ? 1 : 0];
    const choose = j => { setK(j); setP({}); };
    return html`<div className="hf-in"><p className="hf-p small">${H.K.T(ar ? 'المطلوب: ' + T0[1] : `<b>Task ${k + 1}:</b> ` + T0[0])}</p>
      <div className="hf-db9-g">${PARTS.map((x, j) => html`<div key=${j} className="hf-db9-ch" style=${{ marginBottom: '5px' }}>${x.map((y, q) => html`<button key=${y} aria-pressed=${String(p[j] === q)} onClick=${() => setP(Object.assign({}, p, { [j]: q }))}>${y}</button>`)}</div>`)}
        <div className="hf-db9-c"><${H.K.Code} lines=${[[0, 1, 2].map(j => p[j] == null ? '...' : PARTS[j][p[j]]).join(' '), [3, 4, 5].map(j => p[j] == null ? '...' : PARTS[j][p[j]]).join(' ')]} /></div></div>
      <p className="hf-hand" style=${{ minHeight: '1.6em', color: bad >= 0 ? 'var(--hf-red)' : null }}>${bad >= 0 ? why : full ? (ar ? 'صح! جرّب اللي بعده.' : 'Right! Try the next one.') : ''}</p>
      <div className="hf-db9-ch">${TASKS.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => choose(j)}>${ar ? 'مهمة ' + (j + 1) : 'Task ' + (j + 1)}</button>`)}</div></div>`;
  }

  H.chapters.db[9] = {
    title: 'Database Security: who may do what', kicker: 'Chapter 9', run: 'database security',
    ar: { title: 'أمان الـ database: مين يعمل إيه', kicker: 'الفصل 9', run: 'أمان الـ database' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 9), arL = (window.AR && window.AR.db && window.AR.db.lectures && window.AR.db.lectures[9]) || {};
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
      const Q = s => html`<p className="hf-db9-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-db9-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows }) => html`<div className="hf-db9-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Code = ({ lines, on = [] }) => html`<div className="hf-db9-c"><${K.Code} lines=${lines.map((l, j) => on.includes(j) ? html`<span className="hf-db9-hl">${l}</span>` : l)} /></div>`;
      const Two = ({ a, b }) => html`<div className="hf-db9-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('The database of your faculty holds every grade. Students should see <b>their own</b> grade. An instructor should <b>change</b> grades. Nobody should see everything. How do you say that to a DBMS?', 'الـ database بتاعة الكلية فيها كل الدرجات. الطالب يشوف <b>درجته هو</b>. والمدرس <b>يغير</b> الدرجات. ومحدش يشوف كل حاجة. تقول ده للـ DBMS إزاي؟')}</${Box}>
          <${P} small=${true}>${X('Two short commands do most of it: <code>GRANT</code> and <code>REVOKE</code>. The rest of the chapter is the reason behind them.', 'أمرين صغيرين بيعملوا أغلب الشغل: <code>GRANT</code> و <code>REVOKE</code>. وباقي الفصل هو السبب اللي وراهم.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.exam}</span><span>${X('Three questions come back in the finals: the <b>objectives</b>, the <b>three concepts</b>, and <b>GRANT / REVOKE with three users</b>.', 'تلات أسئلة بيتكرروا في الـ finals: <b>الأهداف</b>، و<b>التلات مفاهيم</b>، وكمان <b>GRANT و REVOKE مع تلات مستخدمين</b>.')}</span></div>
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Learn the definitions <b>word for word</b>. They are written answers.', 'احفظ التعريفات <b>بالنص</b>، لأنها إجابات مقالي.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, 0),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">9</span><span className="t">${t('GRANT, REVOKE and locks', 'الـ GRANT والـ REVOKE والأقفال')}</span></div></div>
          <${H1}>${t('Give the key. Take it back.', 'ادي المفتاح. وخده تاني.')}</${H1}>
          <${Talk} who="cust">${t('I only want to look at one table. Why all these questions?', 'أنا عايز أبص على جدول واحد بس. ليه الأسئلة دي كلها؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${t('Because I hold everybody\'s salary. Who are you, and who allowed you?', 'عشان عندي مرتبات الناس كلها. إنت مين، ومين سمحلك؟')}</${Talk}>
          <${Hand}>${t('Those are two different questions. Remember that!', 'دول سؤالين مختلفين. افتكر دي!')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('Three objectives', 'تلات أهداف')}</${H2}>
          ${S('The main objectives when designing a <b>secure database application</b>:', 'الأهداف الأساسية لما نصمم <b>secure database application</b>:')}
          <${OL} items=${A ? ['الـ <b>secrecy</b>: المعلومة مقفولة على أي حد <b>مش مصرح له</b>.', 'الـ <b>integrity</b>: المصرح لهم <b>بس</b> هم اللي <b>يعدلوا</b> الداتا.', 'الـ <b>availability</b>: المصرح له <b>ما يتمنعش</b> من الدخول.'] : ['<b>Secrecy:</b> information should be <b>closed to unauthorized users</b> (the book: not disclosed to them).', '<b>Integrity:</b> only <b>authorized</b> users should be allowed to <b>modify</b> data.', '<b>Availability:</b> authorized users should <b>not be denied access</b>.']} />
          <${TB} cols="92px 1fr" rows=${A ? [['الهدف', 'في database الدرجات (من الكتاب)'], ['Secrecy', 'الطالب ما يشوفش درجات غيره'], ['Integrity', 'الطالب يشوف درجته بس ما يعدلهاش'], ['Availability', 'المدرس لما يحتاج يغير درجة يقدر يغيرها']] : [['Objective', 'In a grades database (book)'], ['Secrecy', "A student should not examine other students' grades"], ['Integrity', 'Students may see their grades, but may not modify them'], ['Availability', 'An instructor who wishes to change a grade should be allowed to']]} />
          <${Hand}>${t('See, change, get in', 'يشوف، يعدل، يدخل')}</${Hand}>`, 0),

        page(html`<${Box} kind="exam">${mq('x-obj', /^The main objectives when designing a secure database application/)}</${Box}>`, 0),

        page(html`
          <${H2}>${t('First the policy, then the locks', 'السياسة الأول، وبعدين الأقفال')}</${H2}>
          <${Def}>${X('<b>Security policy:</b> we must determine <b>what part of the data is to be protected</b> and <b>which users get access to which portions</b>. It should be clear and consistent. The <b>mechanisms</b> of the DBMS and the operating system then enforce it.', 'الـ <b>security policy</b>: نحدد <b>أنهي جزء من الداتا محتاج حماية</b>، و<b>مين يدخل على أنهي جزء</b>. لازم تكون واضحة وثابتة. وبعدها الـ <b>mechanisms</b> بتاعة الـ DBMS والـ operating system بتنفذها.')}</${Def}>
          <${UL} items=${A ? ['الحماية على <b>كذا مستوى</b> (الكتاب): ثغرة في الـ operating system أو الشبكة بتعدي من جنب أمان الـ database. المتسلل ممكن يدخل باسم الـ DBA.', '<b>العامل البشري</b>: password سهلة، أو حد مصرح له بيسيء استخدام اللي شايفه.'] : ['Security is needed at <b>several levels</b> (book): a leak in the operating system or the network can go around the database security. An intruder could log on as the DBA.', '<b>Human factors:</b> a password that is easy to guess, or an authorized user who misuses the data he may see.']} />
          <${H3}>${t('A view is a window', 'الـ view شباك')}</${H3}>
          ${S("The view mechanism creates a <b>'window'</b> on a collection of data that is appropriate for some group of users. Users get a <b>restricted version</b> of the data, <b>rather than the data itself</b>.", 'الـ view بيعمل <b>شباك</b> على الجزء المناسب لمجموعة مستخدمين. يعني بناخد <b>نسخة محدودة</b> من الداتا، <b>مش الداتا نفسها</b>.')}`, 0),

        page(html`
          <${H2}>${t('Three concepts, word for word', 'تلات مفاهيم، بالنص')}</${H2}>
          <${Def}>${X('<b>1. Authentication:</b> a mechanism that determines whether a user is <b>who he or she claims to be</b>.', 'الـ <b>authentication</b>: آلية بتتأكد إن المستخدم هو فعلًا <b>اللي بيقول إنه هو</b>.')}</${Def}>
          <${Def}>${X("<b>2. Authorization:</b> the <b>granting of a right or privilege</b>, which enables a subject to <b>legitimately</b> have access to a system or a system's objects.", 'الـ <b>authorization</b>: <b>إعطاء حق أو privilege</b> يخلي الـ subject يدخل <b>بشكل قانوني</b> على السيستم أو حاجة فيه.')}</${Def}>
          <${Def}>${X("<b>3. Access control:</b> a <b>security mechanism (of a DBMS)</b> for <b>restricting access</b> to a system's objects (the database) <b>as a whole</b>.", 'الـ <b>access control</b>: <b>آلية أمان في الـ DBMS</b> <b>بتقيد الدخول</b> على الـ database <b>ككل</b>.')}</${Def}>
          <${Box} kind="watch">${S('The slide writes "who <b>demands</b> to be". The right word is <b>claims</b> ‡.', 'السلايد كاتبة demands والكلمة الصح <b>claims</b> ‡.')}</${Box}>`, 1),

        page(html`
          <${H3}>${t('How not to mix them', 'عشان ما تتلخبطش')}</${H3}>
          <${TB} cols="1.05fr .9fr 1.1fr" rows=${A ? [['المفهوم', 'السؤال', 'مثال'], ['Authentication', 'إنت مين؟', 'الـ login بالـ id والـ password'], ['Authorization', 'مسموحلك بإيه؟', '<code>GRANT SELECT ON EMPLOYEE TO A3;</code>'], ['Access control', 'مين يدخل أصلًا؟', 'الـ user accounts والـ passwords']] : [['Concept', 'Question', 'Example'], ['Authentication', 'Who are you?', 'Login with id and password'], ['Authorization', 'What may you do?', '<code>GRANT SELECT ON EMPLOYEE TO A3;</code>'], ['Access control', 'Who may enter at all?', 'User accounts and passwords']]} />
          ${S('Access control is handled by creating <b>user accounts and passwords</b> to control the login process.', 'الـ access control بيتعمل عن طريق <b>user accounts و passwords</b> بتتحكم في الـ login.')}
          <${Hand}>${t('Our picture: the ID card, the ticket, the fence', 'تشبيه من عندنا: البطاقة، والتذكرة، والسور')}</${Hand}>
          <${Box} kind="brain">${S('You log in with the right password, then <code>SELECT * FROM EMPLOYEE</code> is refused. Which concept stopped you?', 'دخلت بالباسورد الصح، وبعدين <code>SELECT * FROM EMPLOYEE</code> اترفضت. مين اللي وقفك؟')}<${Reveal} id="r-auth">${S('<b>Authorization.</b> We know who you are, but nobody granted you SELECT.', 'الـ <b>authorization</b>. عارفين إنت مين، بس محدش إدّاك SELECT.')}</${Reveal}></${Box}>`, 1),

        page(html`<${Fig} name="db-three" head=${t('Switch one off and see where A3 stops', 'اقفل واحد وشوف A3 هيقف فين')} />`, 1),

        page(html`
          <${Box} kind="exam" title=${t('Finals 2024/2025, 2022/2023 and 2021/2022', 'فاينل 2024/2025 و 2022/2023 و 2021/2022')}>${Q('Describe the basic concepts to database security.')}</${Box}>
          <${Reveal} id="r-ex1"><${OL} items=${["<b>Authentication:</b> a mechanism that determines whether a user is who he or she claims to be. Example: login with an account id and a password.", "<b>Authorization:</b> the granting of a right or privilege, which enables a subject to legitimately have access to a system or a system's objects. Example: GRANT SELECT ON EMPLOYEE TO A3;", "<b>Access control:</b> a security mechanism (of a DBMS) for restricting access to a system's objects (the database) as a whole. It is handled by user accounts and passwords."].map(x => A ? `<span class="ltr">${x}</span>` : x)} /></${Reveal}>
          <${Hand}>${t('Write it on paper first, then compare', 'اكتبها على ورقة الأول، وبعدين قارن')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('What can go wrong?', 'إيه اللي ممكن يحصل؟')}</${H2}>
          <${Def}>${X('<b>Threat:</b> any <b>situation or event</b>, whether <b>intentional or unintentional</b>, that will <b>adversely affect a system</b> and consequently an organization.', 'الـ <b>threat</b>: أي <b>موقف أو حدث</b>، <b>مقصود أو مش مقصود</b>، هيأثر <b>بالسلب على السيستم</b> وبالتالي على المؤسسة.')}</${Def}>
          ${S('There are threats to <b>computer systems</b> and threats to <b>databases</b>. For databases they are three:', 'فيه threats على <b>أنظمة الكمبيوتر</b>، و threats على <b>الـ databases</b>. ودول تلاتة:')}
          <${TB} cols="1fr 1.1fr" rows=${A ? [['التهديد', 'الهدف اللي ضاع'], ['Loss of integrity', 'التعديل للمصرح لهم بس'], ['Loss of availability', 'المصرح له يدخل'], ['Loss of confidentiality', 'نفس فكرة الـ secrecy']] : [['Threat', 'The lost objective'], ['Loss of integrity', 'only authorized users modify'], ['Loss of availability', 'authorized users get in'], ['Loss of confidentiality', 'the same idea as secrecy']]} />
          <${Box} kind="brain">${S('A thief copies all the salaries. Nothing is changed, and the database stays online. Which threat?', 'حرامي نسخ المرتبات كلها. مفيش حاجة اتغيرت، والـ database شغالة. ده أنهي threat؟')}<${Reveal} id="r-thr">${S('<b>Loss of confidentiality</b> only.', 'ده <b>loss of confidentiality</b> بس.')}</${Reveal}></${Box}>`, 2),

        page(html`
          <${H2}>${t('Three counter-measures', 'تلات إجراءات مضادة')}</${H2}>
          <${OL} items=${A ? ['الـ <b>access control</b>: بيقيد الدخول على الـ database ككل بـ user accounts و passwords.', 'الـ <b>flow control</b>: <b>بيمنع المعلومة تتسرب</b> بطريقة توصلها لحد مش مصرح له.', 'الـ <b>encryption</b>: بيحمي الداتا الحساسة (زي <b>أرقام الـ credit cards</b>) وهي <b>بتتبعت على شبكة</b>.'] : ['<b>Access control</b> restricts access to the database as a whole, by user accounts and passwords.', '<b>Flow control</b> <b>prevents information from flowing</b> in such a way that it reaches unauthorized users.', '<b>Encryption</b> protects sensitive data (such as <b>credit card numbers</b>) that is being <b>transmitted via a communication network</b>.']} />
          <${Def}>${X('<b>Covert channels:</b> pathways for information to flow <b>implicitly</b> in ways that <b>violate the security policy</b> of an organization.', 'الـ <b>covert channels</b>: طرق المعلومة بتمشي فيها <b>بشكل خفي</b> وبتخالف <b>الـ security policy</b> بتاعة المؤسسة.')}</${Def}>
          ${S('With encryption the data is <b>encoded</b> by an algorithm. An unauthorized user has difficulty deciphering it; authorized users are given decoding or decrypting algorithms (or <b>keys</b>).', 'في الـ encryption الداتا <b>بتتشفر</b> بـ algorithm. الغريب صعب يفكها، والمصرح لهم معاهم طريقة الفك أو الـ <b>keys</b>.')}
          ${S('A DBMS typically includes a <b>security and authorization subsystem</b>: it ensures the security of portions of a database against unauthorized access.', 'الـ DBMS غالبًا فيه <b>security and authorization subsystem</b> مسؤول عن حماية أجزاء الـ database من أي دخول غير مصرح بيه.')}`, 2),

        page(html`
          <${Box} kind="pencil" title=${t('Which counter-measure?', 'أنهي إجراء؟')}>
            <${Sort} id="s-cm" bins=${[['A', 'access control'], ['F', 'flow control'], ['E', 'encryption']]} items=${A ? [['كل موظف له account و password', 0], ['رقم الكارت بيتبعت متشفر على الشبكة', 2], ['بنقفل covert channel', 1], ['اللي معندوش account ما يدخلش', 0], ['المعلومة ما توصلش لحد غريب بطريق خفي', 1], ['من غير الـ key الكلام مش مفهوم', 2]] : [['Every employee has an account and a password', 0], ['The card number travels encoded on the network', 2], ['Closing a covert channel', 1], ['Without an account nobody enters', 0], ['Information must not reach strangers by a hidden path', 1], ['Without the key the data is unreadable', 2]]} /></${Box}>
          <${Hand}>${t('A fence, a pipe, a secret language', 'سور، وماسورة، ولغة سرية')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('The boss: the DBA', 'الكبير: الـ DBA')}</${H2}>
          <${Def}>${X('<b>Database administrator (DBA):</b> the <b>central authority</b> for managing a database system, responsible for its <b>overall security</b>.', 'الـ <b>DBA</b>: <b>السلطة المركزية</b> اللي بتدير الـ database system، ومسؤول عن <b>الأمان كله</b>.')}</${Def}>
          <${Two} a=${A ? ['مسؤولياته', 'بيدي privileges للي محتاجها، <b>وبيصنف</b> المستخدمين والداتا حسب سياسة المؤسسة.'] : ['Responsibilities', '<b>Granting privileges</b> to users who need the system; <b>classifying users and data</b> by the policy of the organization.']} b=${A ? ['الـ DBA account', 'بيعمل accounts، ويدي privileges، ويسحب privileges. اسمه كمان system أو super_user.'] : ['DBA account', '<b>Account creation, privilege granting, privilege revocation.</b> Also called system or super_user.']} />
          <${OL} items=${A ? ['أي حد محتاج يدخل <b>يطلب user account</b> الأول.', 'الـ DBA يعمله <b>account id و password</b> لو فيه <b>سبب حقيقي</b>.', 'المستخدم <b>بيعمل login</b> بيهم كل مرة.'] : ['A person who needs access must <b>first apply for a user account</b>.', 'The DBA creates an <b>account id and password</b> if there is a <b>valid need</b>.', 'The user must <b>log in</b> with them whenever access is needed.']} />
          ${S('With mandatory control, the DBA also assigns the <b>security classes</b> of objects and the <b>clearances</b> of users (book).', 'ولو فيه mandatory control، الـ DBA بيحدد كمان <b>الـ security class</b> لكل object و<b>الـ clearance</b> لكل مستخدم (الكتاب).')}`, 3),

        page(html`
          <${H2}>${t('Somebody is writing everything down', 'فيه حد بيكتب كل حاجة')}</${H2}>
          <${UL} items=${A ? ['الـ <b>system log</b>: فيه سطر لكل عملية عملها أي مستخدم. بنحتاجه في الـ <b>recovery</b> لو transaction فشلت أو السيستم وقع. وعشان الأمان بنزود <b>مين اللي عمل كل update</b>.', 'الـ <b>database audit</b>: لو شكينا في <b>tampering</b> (اختراق)، <b>بنراجع الـ log</b> ونشوف كل العمليات في <b>فترة معينة</b>.', 'الـ <b>audit trail</b>: هو database log مستخدم <b>أساسًا لأغراض الأمان</b>.'] : ['<b>System log:</b> an entry for each operation applied by a certain user. It may be needed for <b>recovery</b> from a transaction failure or a system crash. For security we extend it with <b>the user who applied each update</b>.', '<b>Database audit:</b> if any <b>tampering</b> (hacking) is suspected, we <b>review the log</b> to examine all accesses and operations during a <b>certain time period</b>.', '<b>Audit trail:</b> a database log that is used <b>mainly for security purposes</b>.']} />
          <${Box} kind="watch">${S('This year\'s slide says "database checking" and "checking trace". The older slides, and its own title, say <b>audit</b> and <b>audit trail</b>. Know both.', 'سلايد السنة دي كاتبة database checking و checking trace. والسلايدات الأقدم وعنوانها هي نفسها كاتبين <b>audit</b> و <b>audit trail</b>. اعرف الاتنين.')}</${Box}>
          ${S('The DBA may also log <b>reads</b>, to find suspicious patterns before an intruder succeeds (book).', 'الـ DBA ممكن يسجل <b>القراية</b> كمان، عشان يلاحظ أي سلوك مريب بدري (الكتاب).')}`, 3),

        page(html`
          <${H2}>${t('Two commands', 'أمرين')}</${H2}>
          <${Two} a=${['GRANT', t('<b>Gives</b> users privileges to base tables and views. Goes with <b>TO</b>.', '<b>بيدي</b> المستخدمين صلاحيات على الجداول والـ views. معاه <b>TO</b>.')]} b=${['REVOKE', t('<b>Cancels</b> (takes away) privileges. Goes with <b>FROM</b>.', '<b>بيلغي</b> (يسحب) الصلاحيات. معاه <b>FROM</b>.')]} />
          <${Code} lines=${code(4).slice(0, 5)} on=${[0, 1, 3, 4]} />
          ${S('The part in <b>[ ]</b> is optional. The two examples of the slide:', 'اللي بين <b>[ ]</b> اختياري. ودول المثالين بتوع السلايد:')}
          <${Code} lines=${code(4).slice(7).filter(x => x !== '')} />
          <${Hand}>${t('Say it: grant WHAT on WHICH to WHOM', 'قولها: ادي إيه، على إيه، لمين')}</${Hand}>`, 4),

        page(html`<${Box} kind="exam">${mq('x-rev', /^SQL supports access control to give users privileges using the REVOKE/)}</${Box}>
          <${Box} kind="watch">${S('<code>REVOKE ... TO</code> is a common mistake. You give <b>to</b> someone; you take <b>from</b> someone.', 'غلطة مشهورة: تكتب <code>REVOKE ... TO</code>. الإعطاء <b>TO</b>، والسحب <b>FROM</b>.')}</${Box}>`, 4),

        page(html`
          <${H3}>${t('What can you grant? (book)', 'ممكن تدي إيه؟ (الكتاب)')}</${H3}>
          <${TB} cols="118px 1fr" rows=${A ? [['الصلاحية', 'تسمح بإيه'], ['SELECT', 'قراية كل الأعمدة، حتى اللي هتتزود بعدين بـ ALTER TABLE'], ['INSERT', 'إضافة صفوف. ومع اسم عمود: العمود ده بس'], ['UPDATE', 'تعديل القيم. ومع اسم عمود: العمود ده بس'], ['DELETE', 'مسح صفوف'], ['REFERENCES (column)', 'عمل foreign keys في جداول تانية بتشاور على العمود ده']] : [['Privilege', 'Allows'], ['SELECT', 'read all columns, including columns added later by ALTER TABLE'], ['INSERT', 'insert rows. INSERT (column): only the named column'], ['UPDATE', 'change values. UPDATE (column): only the named column'], ['DELETE', 'delete rows'], ['REFERENCES (column)', 'define foreign keys, in other tables, that refer to this column']]} />
          <${Two} a=${A ? ['مستوى الـ account', 'الـ DBA بيحدد صلاحيات الحساب <b>من غير علاقة بجدول معين</b>. زي عمل الجداول.'] : ['Account level', 'What each account holds <b>independently of the relations</b>. Example: create tables.']} b=${A ? ['مستوى الـ relation', 'الدخول على <b>كل جدول أو view لوحده</b>. زي SELECT على EMPLOYEE.'] : ['Relation level', '(or table level) Access to <b>each individual relation or view</b>. Example: SELECT on EMPLOYEE.']} />`, 4),

        page(html`
          <${H3}>${t('Who has the first key?', 'مين معاه أول مفتاح؟')}</${H3}>
          <${Def}>${X('The user who <b>creates</b> a base table is its <b>owner</b>. He automatically has <b>all privileges</b> on it and the right to <b>grant them to others</b>.', 'اللي <b>يعمل</b> الجدول هو الـ <b>owner</b>. وأوتوماتيك معاه <b>كل الصلاحيات</b> عليه، وحقه <b>يديها لغيره</b>.')}</${Def}>
          <${Dumb} qa=${A ? [['ممكن أدي حد حق إنه يعمل DROP؟', 'لأ. الـ CREATE والـ ALTER والـ DROP للـ <b>owner بتاع الـ schema بس</b>، والحق ده ما بيتداش ولا بيتسحب (الكتاب).'], ['ينفع جدولين في GRANT واحد؟', 'السلايدز بتكتبهم بفاصلة، واكتبها كده في الامتحان. الـ SQL القياسي وأنظمة كتير بتقبل <b>جدول واحد لكل GRANT</b>، فبتكتب جملتين ‡.']] : [['Can I grant somebody the right to DROP my table?', 'No. Only the <b>owner of a schema</b> can execute CREATE, ALTER and DROP on it. This right cannot be granted or revoked (book).'], ['Two tables in one GRANT?', 'The slides write them with a comma: do the same in the exam. Standard SQL and many products accept <b>one table per GRANT</b>, so there you write two statements ‡.']]} />`, 4),

        page(html`
          <${Box} kind="pencil" title=${t('Build the command', 'ركّب الأمر')}><${Builder} /></${Box}>`, 4),

        page(html`
          <${H2}>${t('Three words that change everything', 'تلات كلمات بيغيروا كل حاجة')}</${H2}>
          ${S('Owner A gives B a privilege on table R. He can do it in two ways:', 'الـ owner اسمه A بيدي B صلاحية على جدول R. وده بطريقتين:')}
          <${Two} a=${A ? ['من غيرها', 'الـ B يستخدم الصلاحية، بس <b>ما يقدرش يديها</b> لحد.'] : ['Without it', 'B can use the privilege but <b>cannot pass it on</b>.']} b=${A ? ['WITH GRANT OPTION', 'الـ B <b>كمان يقدر يديها</b> لـ accounts تانية.'] : ['WITH GRANT OPTION', 'B can <b>also grant that privilege</b> on R to other accounts.']} />
          <${Def}>${X('<b>Propagation:</b> B may give it to C, also with GRANT OPTION, and so on. Privileges on R can propagate to other accounts <b>without the knowledge of the owner</b> of R.', 'الـ <b>propagation</b>: ممكن B يديها لـ C ومعاها GRANT OPTION، وهكذا. فالصلاحية بتنتشر <b>والـ owner مش عارف</b>.')}</${Def}>
          <${Talk} who="mgr">${t('I gave one person a key. Now five people are in my office?', 'أنا إديت مفتاح لواحد. إزاي بقى فيه خمسة في مكتبي؟')}</${Talk}>`, 5),

        page(html`
          <${H2}>${t('Taking it back takes the chain back', 'لما تسحبها، السلسلة كلها بتتسحب')}</${H2}>
          ${S('<b>Why REVOKE exists:</b> sometimes we grant a privilege <b>temporarily</b>. The owner may grant SELECT to a user for a specific task and revoke it once the task is completed.', '<b>ليه فيه REVOKE؟</b> ساعات بندي الصلاحية <b>مؤقت</b>. الـ owner يدي SELECT لحد عشان شغلانة معينة، ولما تخلص يسحبها.')}
          <${Def}>${X('<b>Cascading revoke:</b> if A now revokes the privilege from B, <b>all the privileges that B propagated</b> based on it should <b>automatically be revoked</b> by the system.', 'لو A سحب الصلاحية من B، <b>كل اللي B وزعه</b> بناءً عليها لازم السيستم <b>يسحبه أوتوماتيك</b>.')}</${Def}>
          <${Box} kind="brain">${S('A gave B, and B gave C. A revokes from B. But C says: "I got it from B, not from A!" Does C keep it?', 'المالك A إدّى B، و B إدّى C. وبعدين A سحب من B. بس C بيقول: أنا واخدها من B مش من A! هتفضل معاه؟')}<${Reveal} id="r-casc">${S('No. The source of his privilege is gone, so <b>C loses it too</b>.', 'لأ. مصدر الصلاحية راح، يبقى <b>C كمان خسرها</b>.')}</${Reveal}></${Box}>
          <${Hand}>${t('Cut the branch and the leaves fall', 'اقطع الفرع، الورق يقع')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t("The slides' example: A1 to A4", 'مثال السلايدز: من A1 لـ A4')}</${H2}>
          <${Code} lines=${['EMPLOYEE(Name, Ssn, Bdate, Address,', '         Sex, Salary, Dno)   key: Ssn', 'DEPARTMENT(Dnumber, Dname, Mgr_ssn)', '                     key: Dnumber']} />
          ${S('<b>Step 1. Only A1 may create tables.</b> The DBA creates four accounts and issues an <b>account level</b> privilege:', 'الخطوة <b>1</b>: <b>A1 بس يعمل جداول.</b> الـ DBA عمل أربع accounts، وكتب صلاحية على <b>مستوى الـ account</b>:')}
          <${Code} lines=${pre(6, 1, 0)} />
          ${S('In SQL2 the same effect comes from:', 'وفي SQL2 نفس النتيجة بتيجي من:')}
          <${Code} lines=${pre(6, 1, 1)} />
          ${S('<b>Step 2.</b> A1 creates EMPLOYEE and DEPARTMENT under the schema EXAMPLE. He is the <b>owner</b> of both, with <b>all the relation privileges</b>.', 'الخطوة <b>2</b>: A1 عمل الجدولين جوه الـ schema اللي اسمها EXAMPLE. فهو الـ <b>owner</b> ومعاه <b>كل الصلاحيات</b> عليهم.')}
          <${Hand} red=${true}>${t('The slide types CREATE SCHAMA ‡', 'السلايد كاتبة SCHAMA غلط ‡')}</${Hand}>`, 6),

        page(html`
          <${H3}>${t('Steps 3 and 4: one may share, one may not', 'خطوة 3 و 4: واحد يوزع، وواحد لأ')}</${H3}>
          ${S('<b>Step 3.</b> A2 may insert and delete in both tables, but must <b>not</b> propagate this:', 'الخطوة <b>3</b>: A2 يضيف ويمسح في الجدولين، بس <b>ما يوزعش</b>:')}
          <${Code} lines=${pre(6, 3)} />
          ${S('<b>Step 4.</b> A3 may retrieve from both tables and <b>may propagate</b> SELECT:', 'الخطوة <b>4</b>: A3 يقرا من الجدولين <b>ويقدر يوزع</b> الـ SELECT:')}
          <${Code} lines=${pre(6, 4)} on=${[2]} />
          <${Box} kind="brain">${S('A2 now runs <code>GRANT INSERT ON EMPLOYEE TO A4;</code>. What does A4 get?', 'دلوقتي A2 كتب <code>GRANT INSERT ON EMPLOYEE TO A4;</code>. هياخد A4 إيه؟')}<${Reveal} id="r-a2">${S('<b>Nothing.</b> A2 has INSERT without the GRANT OPTION.', '<b>ولا حاجة.</b> لأن A2 معاه INSERT من غير GRANT OPTION.')}</${Reveal}></${Box}>
          ${S('CREATETAB is the slide\'s name for the right to create tables; standard SQL has no such word ‡.', 'كلمة CREATETAB هي اسم السلايد لحق عمل الجداول، ومش موجودة في الـ SQL القياسي ‡.')}`, 6),

        page(html`
          <${H3}>${t('Steps 5 and 6: pass it on, take it back', 'خطوة 5 و 6: وزّع، وبعدين اسحب')}</${H3}>
          ${S('<b>Step 5.</b> A3 passes it on to A4. A4 can read EMPLOYEE but <b>cannot propagate</b>:', 'الخطوة <b>5</b>: A3 إدّاها لـ A4. فـ A4 يقرا EMPLOYEE بس <b>ما يوزعش</b>:')}
          <${Code} lines=${pre(6, 5)} />
          ${S('<b>Step 6.</b> A1 revokes SELECT on EMPLOYEE from A3:', 'الخطوة <b>6</b>: A1 سحب SELECT على EMPLOYEE من A3:')}
          <${Code} lines=${pre(6, 6)} />
          <${UL} items=${A ? ['الـ DBMS لازم يسحبها <b>أوتوماتيك من A4 كمان</b>، لأن A3 هو اللي إدّاها له، و A3 نفسه ما بقتش معاه.', 'لكن A3 <b>لسه معاه SELECT على DEPARTMENT</b>: الأمر سمّى EMPLOYEE بس.'] : ['The DBMS must <b>automatically revoke it from A4 too</b>, because A3 granted it to A4 and A3 does not have it any more.', 'A3 <b>still has SELECT on DEPARTMENT</b>: only EMPLOYEE was named.']} />
          <${Hand}>${t('Only what you name is taken', 'اللي اتسمى بس هو اللي بيتسحب')}</${Hand}>`, 6),

        page(html`<${Fig} name="db-accounts" head=${t('Six steps, four accounts', 'ست خطوات، أربع حسابات')} />`, 6),

        page(html`
          <${H2}>${t('Step 7: give A3 a window', 'خطوة 7: ادي A3 شباك')}</${H2}>
          ${S('A3 may see only <b>NAME, BDATE and ADDRESS</b>, only for <b>department 5</b>, and may propagate this. A1 creates a view:', 'المطلوب إن A3 يشوف <b>NAME و BDATE و ADDRESS</b> بس، ولموظفين <b>قسم 5</b> بس، ويقدر يوزع ده. فـ A1 يعمل view:')}
          <${Code} lines=${pre(7, 0, 0)} on=${[1, 3]} />
          ${S('Then he grants SELECT <b>on the view</b>, not on the table:', 'وبعدين يدي SELECT <b>على الـ view</b> مش على الجدول:')}
          <${Code} lines=${pre(7, 0, 1)} />
          <${Two} a=${A ? ['قايمة SELECT', 'بتخبي <b>أعمدة</b>'] : ['The SELECT list', 'hides <b>columns</b>']} b=${A ? ['شرط WHERE', 'بيخبي <b>صفوف</b>'] : ['The WHERE condition', 'hides <b>rows</b>']} />
          ${S('If A3 now asks for <code>SELECT * FROM EMPLOYEE</code>, it is <b>refused</b>.', 'ولو A3 طلب <code>SELECT * FROM EMPLOYEE</code> هيترفض.')}`, 7),

        page(html`<${Fig} name="db-view" head=${t('What A3 sees through the window', 'اللي A3 شايفه من الشباك')} />`, 7),

        page(html`
          <${H3}>${t('Step 8: only the SALARY column', 'خطوة 8: عمود SALARY بس')}</${H3}>
          ${S('A4 may update only SALARY. The slide writes:', 'مسموح لـ A4 يعدل SALARY بس. السلايد كاتبة:')}
          <${Code} lines=${pre(7, 3, 0)} />
          ${S('The course book and standard SQL put the column after the privilege:', 'والكتاب والـ SQL القياسي بيحطوا العمود بعد الصلاحية:')}
          <${Code} lines=${pre(7, 3, 1)} />
          ${S("Both mean the same in an answer. PostgreSQL, for example, refuses the slide's order ‡.", 'الاتنين نفس المعنى في الإجابة. بس PostgreSQL مثلًا بيرفض ترتيب السلايد ‡.')}
          <${TB} cols="1fr 1fr" rows=${A ? [['ينفع معاها أعمدة', 'ما ينفعش (السلايد)'], ['الـ UPDATE والـ INSERT', 'الـ SELECT والـ DELETE']] : [['Can name columns', 'Not attribute specific'], ['UPDATE, INSERT', 'SELECT, DELETE']]} />
          ${S('To limit <b>SELECT</b> to some columns, use a <b>view</b>. (Newer SQL also allows SELECT on columns ‡; answer as the slide says.)', 'عشان تحدد الـ <b>SELECT</b> بأعمدة معينة اعمل <b>view</b>. (الـ SQL الجديد بيسمح بيها ‡، بس جاوب زي السلايد.)')}`, 7),

        page(html`
          <${H3}>${t('Small print: Leah has UPDATE (rating)', 'تفصيلة: ليا معاها UPDATE (rating) بس')}</${H3}>
          ${S('From the book. She has nothing else on the table. Which commands may she run?', 'من الكتاب. مش معاها أي حاجة تانية على الجدول. تقدر تنفذ أنهي أوامر؟')}
          <${Box} kind="pencil"><${Sort} id="s-leah" bins=${A ? [['✓', 'مسموح'], ['✗', 'مرفوض']] : [['✓', 'allowed'], ['✗', 'refused']]} items=${[['<code>SET rating = 8</code>', 0], ['<code>SET age = 25</code>', 1], ['<code>SET rating = rating - 1</code>', 1]]} /></${Box}>
          <${Reveal} id="r-leah"><${UL} items=${A ? ['الـ age <b>عمود تاني</b>.', 'الطرح محتاج <b>يقرا القيمة القديمة</b>، ودي عايزة <b>SELECT</b>.'] : ['age is <b>another column</b>.', 'rating - 1 must <b>read the old value</b>, and that needs <b>SELECT</b>.']} /></${Reveal}>`, 7),

        page(html`
          <${Box} kind="exam" title=${t('Final 2023/2024 (and 2022/2023 with A, B, C)', 'فاينل 2023/2024 (و 2022/2023 بأسماء A و B و C)')}>${Q('You have three users (X, Y, and Z). Write the commands to:<br>1. User X is the owner of the database and gives a Privilege to user Y the insert, delete, and select properties for Department and instructor tables.<br>2. User Y propagates these privileges to user Z.<br>3. User X disables the insert privileges from user Z for instructor table.')}</${Box}>
          ${S("It is also on this year's lecture revision. Read it slowly and mark: <b>who</b> runs the command, <b>which</b> privileges, <b>which</b> tables.", 'السؤال ده كمان في مراجعة محاضرة السنة دي. اقراه بالراحة وعلّم على: <b>مين</b> بينفذ الأمر، و<b>أنهي</b> صلاحيات، و<b>أنهي</b> جداول.')}
          <${Box} kind="brain">${S('One word in line 2 decides something in the first command. Which word?', 'فيه كلمة في السطر 2 بتحدد حاجة في الأمر الأول. أنهي كلمة؟')}<${Reveal} id="r-prop">${S('<b>propagates</b>: so Y needs <b>WITH GRANT OPTION</b>.', 'كلمة <b>propagates</b>: يعني Y محتاج <b>WITH GRANT OPTION</b>.')}</${Reveal}></${Box}>`, 8),

        page(html`
          <${H3}>${t('The answer, command by command', 'الإجابة، أمر أمر')}</${H3}>
          ${S('<b>1. Executed by X</b> (the owner):', 'الأمر <b>1</b> بينفذه X (الـ owner):')}
          <${Code} lines=${pre(8, 1)} on=${[2]} />
          ${S('<b>2. Executed by Y:</b>', 'الأمر <b>2</b> بينفذه Y:')}
          <${Code} lines=${pre(8, 2)} />
          ${S('<b>3. Executed by X:</b>', 'الأمر <b>3</b> بينفذه X:')}
          <${Code} lines=${pre(8, 3)} />
          ${S('Name only INSERT and only Instructor. Z should keep <b>DELETE and SELECT</b> on Instructor, and <b>all three</b> on Department.', 'اكتب INSERT بس و Instructor بس. المفروض Z يفضل معاه <b>DELETE و SELECT</b> على Instructor، و<b>التلاتة</b> على Department.')}`, 8),

        page(html`<${Fig} name="db-exam3" head=${t('Who holds what after each command', 'مين معاه إيه بعد كل أمر')} />`, 8),

        page(html`
          <${H2}>${t('The other side ‡', 'الناحية التانية ‡')}</${H2}>
          <${Talk} who="lens">${t('Wait. Z got INSERT from Y. Can X really take it from Z?', 'استنى. الـ INSERT وصلت لـ Z من Y. هل X يقدر فعلًا يسحبها من Z؟')}</${Talk}>
          ${S('The slides never say who may revoke from whom. In <b>standard SQL a user can cancel only a privilege that he himself granted</b>. We ran command 3 in PostgreSQL: it is accepted, but Z <b>still has INSERT</b>.', 'السلايدز ما قالتش مين يسحب من مين. في الـ SQL القياسي <b>كل واحد يسحب اللي هو إدّاه بنفسه بس</b>. جربنا الأمر 3 في PostgreSQL: اتنفذ عادي، بس Z <b>لسه معاه INSERT</b>.')}
          ${S('What really stops Z there: X acts on what he gave to <b>Y</b>. Y keeps INSERT but cannot pass it on:', 'اللي بيوقف Z هناك إن X يشتغل على اللي إدّاه لـ <b>Y</b>. كده Y يحتفظ بالـ INSERT بس ما يوزعهاش:')}
          <${Code} lines=${pre(8, 5, 0)} />
          ${S('Or take INSERT from both Y and Z (or Y himself runs command 3):', 'أو يسحبها من الاتنين (أو Y نفسه ينفذ الأمر 3):')}
          <${Code} lines=${pre(8, 5, 1)} />`, 8),

        page(html`
          <${Box} kind="relax" title=${t('So what do I write in the exam?', 'طب أكتب إيه في الامتحان؟')}>
            <${OL} items=${A ? ['<b>التلات أوامر</b> زي ما هم.', 'جنب كل أمر: <b>مين بينفذه</b>.', 'لو حبيت سطر زيادة: السحب في الـ SQL القياسي بيبقى من Y بـ CASCADE، لأن Y هو اللي إدّى.'] : ['The <b>three commands</b>, exactly as on the last pages.', '<b>Who executes</b> each one.', 'If you like, one more line: "in standard SQL X revokes from Y with CASCADE, because Y granted it".']} /></${Box}>
          <${Box} kind="watch">${S('The most expensive mistake: forgetting <b>WITH GRANT OPTION</b> in command 1. Then command 2 cannot work at all.', 'أغلى غلطة: تنسى <b>WITH GRANT OPTION</b> في الأمر 1. ساعتها الأمر 2 مش هينفع خالص.')}</${Box}>
          <${Hand}>${t('A, B, C or X, Y, Z: only letters change', 'الحروف بس هي اللي بتتغير')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('REVOKE, the full story (book)', 'الـ REVOKE بالتفصيل (الكتاب)')}</${H2}>
          <${Code} lines=${code(9)} />
          ${S('In the standard you must choose one: RESTRICT or CASCADE. <b>GRANT OPTION FOR</b> takes away only the right to pass the privilege on; the user keeps the privilege itself.', 'في الـ SQL القياسي لازم تختار: RESTRICT أو CASCADE. و <b>GRANT OPTION FOR</b> بتسحب حق التوزيع بس، والصلاحية نفسها بتفضل.')}
          <${Def}>${X('A privilege is <b>abandoned</b> when the privilege it was derived from is revoked.', 'الصلاحية بتبقى <b>abandoned</b> لما الصلاحية اللي هي جاية منها تتسحب.')}</${Def}>
          <${Two} a=${['CASCADE', t('Also revokes every <b>abandoned</b> privilege.', 'بيسحب كمان كل صلاحية بقت <b>abandoned</b>.')]} b=${['RESTRICT', t('The command is <b>rejected</b> if others would be left abandoned.', 'الأمر <b>بيترفض</b> لو هيسيب حد abandoned.')]} />
          ${S('Joe gives SELECT with grant option to Art, Art gives it to Bob. Joe revokes from Art. CASCADE: <b>Art and Bob both lose it</b>. RESTRICT: <b>nothing changes</b>, because Bob depends on Art.', 'جو إدّى آرت بالـ grant option، وآرت إدّى بوب. جو سحب من آرت. مع CASCADE: <b>الاتنين خسروها</b>. مع RESTRICT: <b>مفيش حاجة اتغيرت</b>، لأن بوب معتمد على آرت.')}`, 9),

        page(html`
          <${H3}>${t('Two sources, and the DBMS notebook', 'مصدرين، ودفتر الـ DBMS')}</${H3}>
          <${UL} items=${A ? ['<b>مصدرين</b>: جو إدّى آرت، وإدّى بوب مباشرة، وآرت كمان إدّى بوب. جو سحب من آرت بـ CASCADE: <b>بوب يفضل معاه</b>، لأنه واخدها من جو كمان.', '<b>نفس الشخص مرتين</b>: لو جو إدّى آرت نفس الصلاحية كذا مرة، <b>REVOKE واحد</b> بيلغيها.'] : ['<b>Two sources:</b> Joe gives SELECT to Art and also directly to Bob; Art gives it to Bob too. Joe revokes from Art with CASCADE: <b>Bob keeps it</b>, because he also received it independently from Joe.', '<b>Same grantor twice:</b> if Joe granted the same privilege to Art several times, <b>one REVOKE</b> cancels it.']} />
          ${S('Each GRANT adds a <b>privilege descriptor</b> to a table kept by the DBMS:', 'كل GRANT بيزود <b>privilege descriptor</b> في جدول عند الـ DBMS:')}
          <${TB} cols="1fr 1fr 1.3fr .8fr" rows=${[['grantor', 'grantee', 'privilege', 'option'], ['system', 'Joe', 'SELECT on Sailors', 'yes'], ['Joe', 'Art', 'SELECT on Sailors', 'yes'], ['Art', 'Bob', 'SELECT on Sailors', 'yes']]} />
          ${S('When a user <b>creates</b> a table, a descriptor with <b>system</b> as the grantor is entered.', 'لما حد <b>يعمل</b> جدول، بيتكتب descriptor والـ grantor فيه هو <b>system</b>.')}`, 9),

        page(html`
          <${H2}>${t('Draw it: the authorization graph', 'ارسمها: الـ authorization graph')}</${H2}>
          <${UL} items=${A ? ['الـ <b>nodes</b> هم المستخدمين.', '<b>السهم</b> من 1 لـ 2 معناه إن 1 إدّى صلاحية لـ 2.'] : ['<b>Nodes</b> are users.', 'An <b>arc</b> from user 1 to user 2 means user 1 granted a privilege to user 2.']} />
          <${Def}>${X('<b>The rule:</b> a user may keep a granting arc only if there is a <b>path from the System node</b> to him in which every arc has the same privilege <b>plus the grant option</b>.', '<b>القاعدة</b>: السهم يفضل بس لو فيه <b>طريق من System</b> لحد اللي إدّى، وكل سهم في الطريق معاه نفس الصلاحية <b>والـ grant option</b>.')}</${Def}>
          <${Hand}>${t('No road from System? The arc falls', 'مفيش طريق من System؟ السهم يقع')}</${Hand}>
          <${Box} kind="brain">${S('Art and Bob gave the privilege to <b>each other</b>, and nobody else gives it to them. Do they keep it?', 'آرت وبوب مدّيين <b>بعض</b>، ومحدش تاني مدّيهم. الصلاحية تفضل معاهم؟')}<${Reveal} id="r-circ">${S('No. A circle is not a source: there is no path from System.', 'لأ. الدايرة مش مصدر: مفيش طريق من System.')}</${Reveal}></${Box}>`, 9),

        page(html`<${Fig} name="db-graph" head=${t('Be the DBMS: grant and revoke', 'إنت الـ DBMS: ادي واسحب')} />`, 9),

        page(html`
          <${H3}>${t('The book example, solved', 'مثال الكتاب محلول')}</${H3}>
          ${S('All with grant option (Figures 7.1 and 7.2):', 'كله بالـ grant option (شكل 7.1 و 7.2):')}
          <${Code} lines=${['System -> Joe', 'Joe -> Art    Art -> Bob', 'Bob -> Art    Joe -> Cal', 'Cal -> Bob']} />
          <${OL} items=${A ? ['جو سحب من <b>آرت</b> بـ CASCADE: السهم من جو لآرت راح. بس فيه طريق لسه موجود:<span class="ltr">System → Joe → Cal → Bob → Art</span><b>كلهم لسه معاهم SELECT</b>.', 'جو سحب من <b>كال</b> كمان: السهم لكال راح، وسهم كال لبوب راح. آرت وبوب فاضل لهم بعض بس، من غير طريق من System. <b>جو بس اللي فاضل.</b>'] : ['Joe revokes from <b>Art</b> with CASCADE: the arc Joe to Art goes. The path System, Joe, Cal, Bob, Art still exists, so <b>everyone still holds SELECT</b>.', 'Joe then revokes from <b>Cal</b> too: Joe to Cal and Cal to Bob go. Art and Bob have only each other, with no path from System. <b>Only Joe is left.</b>']} />
          ${S('Note ‡: this circle follows the SQL-92 rule in the book. Some systems, such as PostgreSQL, refuse a grant back to your own grantor.', 'ملحوظة ‡: الدايرة دي ماشية على قاعدة SQL-92 اللي في الكتاب. فيه أنظمة زي PostgreSQL بترفض تدي اللي إدّاك.')}
          <${Hand}>${t('Do both steps on the page before', 'اعمل الخطوتين في الصفحة اللي فاتت')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('Privileges on a view (book)', 'الصلاحيات على view (الكتاب)')}</${H2}>
          <${UL} items=${A ? ['عشان <b>تعمل</b> view: لازم معاك SELECT على <b>كل جدول تحتيه</b>.', 'عشان <b>توزع</b> SELECT عليه: لازم معاك <b>grant option على كل جدول تحتيه</b>.', 'لو الـ view <b>updatable</b>: بتاخد عليه INSERT أو DELETE أو UPDATE اللي معاك على الجدول الواحد اللي تحتيه.'] : ['To <b>create</b> a view you need SELECT on <b>every underlying table</b>.', 'To <b>pass on</b> SELECT on it you need the <b>grant option on every underlying table</b>.', 'If the view is <b>updatable</b>, you also get on it the INSERT, DELETE or UPDATE you have on the single underlying table.']} />
          ${S('Joe gave Michael SELECT on <b>Reserves</b> (no option) and on <b>Sailors</b> with the option:', 'جو إدّى مايكل SELECT على <b>Reserves</b> (من غير option) وعلى <b>Sailors</b> بالـ option:')}
          <${TB} cols="1fr .7fr 1.2fr" rows=${A ? [['الـ view', 'يقراه؟', 'يوزعه؟'], ['ActiveSailors (الجدولين)', 'أيوه', '<b>لأ</b>'], ['YoungSailors (Sailors بس، أقل من 18)', 'أيوه', '<b>أيوه</b>، لإيريك وجوبي. يقروا الـ view بس مش جدول Sailors']] : [['View', 'Read it?', 'Grant it?'], ['ActiveSailors (both tables)', 'yes', '<b>no</b>'], ['YoungSailors (Sailors only, age under 18)', 'yes', '<b>yes</b>, to Eric and Guppy. They read the view but not the Sailors table']]} />
          <${Hand}>${t('One table without the option is enough to stop you', 'جدول واحد من غير option كفاية يوقفك')}</${Hand}>`, 10),

        page(html`
          <${H3}>${t('Three rules, and a strange privilege', 'تلات قواعد، وصلاحية غريبة')}</${H3}>
          <${OL} items=${A ? ['الـ view ممكن <b>يتمسح</b> لو صاحبه اتسحب منه SELECT، ومعاه أي view مبني عليه. ولو رجعت الصلاحية الـ view مش بيرجع.', 'لو صاحب الـ view <b>زادت</b> صلاحياته على الجدول، بتزيد على الـ view أوتوماتيك.', 'الـ <b>REFERENCES غير الـ SELECT.</b>'] : ['A view may be <b>dropped</b> because SELECT is revoked from its creator (and views built on it too). Giving SELECT back does not bring it back.', 'If the creator <b>gains</b> privileges on the underlying table, he automatically gains them on the view.', '<b>REFERENCES is not SELECT.</b>']} />
          <${Box} kind="brain">${S('Fred has SELECT on Boats. He wants a foreign key that refers to its column bid. Is SELECT enough?', 'فريد معاه SELECT على Boats. وعايز foreign key بيشاور على عمود bid. الـ SELECT كفاية؟')}<${Reveal} id="r-ref">${S('No, he needs <b>REFERENCES (bid)</b>. A foreign key with NO ACTION can <b>prevent the owner from deleting</b> rows of Boats: that is more than reading.', 'لأ، محتاج <b>REFERENCES (bid)</b>. الـ foreign key مع NO ACTION ممكن <b>يمنع الـ owner من مسح</b> صفوف من Boats، وده أكبر من القراية.')}</${Reveal}></${Box}>
          ${S('If Fred later loses REFERENCES, the <b>foreign key constraint is dropped</b>, but his table stays.', 'ولو فريد خسر REFERENCES بعدين، <b>الـ foreign key constraint بيتمسح</b> بس جدوله بيفضل.')}`, 10),

        page(html`
          <${H3}>${t('New columns, a leak, and roles', 'أعمدة جديدة، وتسريب، و roles')}</${H3}>
          <${UL} items=${A ? ['<b>أعمدة جديدة</b>: الأمر <code>GRANT INSERT ON Sailors</code> من غير أسماء أعمدة بيشمل أي عمود <b>يتزود بعدين</b>. لو كتبت الأعمدة بالاسم، الجديد <b>مش داخل</b>.', '<b>تسريب من غير قراية</b>: constraint بيقارن بـ <code>MAX(rating)</code> في Sailors بيخلي صاحبه يجرب قيم لحد ما يعرف أعلى rating. عشان كده لازم معاه <b>SELECT على Sailors</b>.'] : ['<b>New columns:</b> <code>GRANT INSERT ON Sailors</code> without column names also covers columns <b>added later</b>. If you list the columns, a new one is <b>not</b> covered.', '<b>A leak without reading:</b> a constraint that compares with <code>MAX(rating)</code> of Sailors lets its creator guess the highest rating by trying values. So he must have <b>SELECT on Sailors</b>.']} />
          <${Def}>${X('<b>Roles:</b> in real life privileges belong to a <b>job</b>. SQL:1999 supports roles: privileges are granted to the role, and the role is granted to users and to other roles.', 'الـ <b>roles</b>: في الشغل الصلاحية تبع <b>الوظيفة</b>. الـ SQL:1999 بيدعمها: الصلاحيات بتتدى للـ role، والـ role بتتدى لمستخدمين أو لـ roles تانية.')}</${Def}>
          ${S('Formally, privileges are given to <b>authorization ids</b>, which can denote one user or a group.', 'رسميًا الصلاحية بتتدى لـ <b>authorization id</b>، وده ممكن يبقى شخص أو مجموعة.')}`, 10),

        page(html`
          <${H2}>${t('DAC: flexible, and easy to trick', 'الـ DAC: مرن، وسهل يتضحك عليه')}</${H2}>
          <${Def}>${X('<b>Discretionary access control (DAC)</b> is based on <b>privileges</b> and on mechanisms for giving them to users: GRANT and REVOKE.', 'الـ <b>DAC</b> (discretionary) مبني على <b>الـ privileges</b> وطرق إعطائها للمستخدمين: GRANT و REVOKE.')}</${Def}>
          <${Two} a=${A ? ['الميزة', '<b>مرونة عالية</b>، وينفع لأنواع كتير من التطبيقات.'] : ['Good', 'A <b>high degree of flexibility</b>: suitable for a large variety of application domains.']} b=${A ? ['العيب الأساسي', '<b>سهل يتأثر بالهجمات الخبيثة</b> (malicious attacks).'] : ['Main drawback', 'Their <b>vulnerability to malicious attacks</b>.']} />
          <${H3}>${t('The Trojan horse (book)', 'الـ Trojan horse (الكتاب)')}</${H3}>
          <${OL} items=${A ? ['طالب عمل جدول <b>MineAllMine</b> وإدّى المدرس INSERT عليه.', 'غيّر برنامج المدرس بيستخدمه: يقرا <b>Grades</b> ويكتب الناتج في MineAllMine.', 'المدرس شغّل البرنامج، والدرجات وصلت للطالب.'] : ['A student creates a table <b>MineAllMine</b> and gives the instructor INSERT on it.', 'He changes a program the instructor uses: it reads <b>Grades</b> and writes the result into MineAllMine.', 'The instructor runs it, and the secret grades reach the student.']} />
          <${Hand} red=${true}>${t('Every GRANT was respected!', 'كل GRANT اتحترم!')}</${Hand}>`, 11),

        page(html`
          <${H2}>${t('MAC: rules nobody can change', 'الـ MAC: قواعد محدش يغيرها')}</${H2}>
          <${Def}>${X('<b>Mandatory access control (MAC)</b> is based on <b>system-wide policies that individual users cannot change</b>. The SQL standard does not support it (book).', 'الـ <b>MAC</b> (mandatory) مبني على <b>قواعد عامة للسيستم مفيش مستخدم يقدر يغيرها</b>. والـ SQL القياسي مش بيدعمه (الكتاب).')}</${Def}>
          ${S('Each <b>object</b> gets a <b>security class</b>, each user or program (<b>subject</b>) a <b>clearance</b>:', 'كل <b>object</b> له <b>security class</b>، وكل مستخدم أو برنامج (<b>subject</b>) له <b>clearance</b>:')}
          <${Code} lines=${['TS top secret  >  S secret', '  >  C confidential  >  U unclassified']} />
          <${TB} cols="1fr 1.35fr" rows=${A ? [['قاعدة Bell-LaPadula', 'الشرط'], ['Simple Security Property (قراية)', 'يقرا O بس لو<br><bdi dir="ltr">class(S) &gt;= class(O)</bdi>'], ['*-Property (كتابة)', 'يكتب في O بس لو<br><bdi dir="ltr">class(S) &lt;= class(O)</bdi>']] : [['Bell-LaPadula rule', 'Condition'], ['Simple Security Property (reading)', 'S reads O only if class(S) &gt;= class(O)'], ['*-Property (writing)', 'S writes O only if class(S) &lt;= class(O)']]} />
          <${Hand}>${t('No read up, no write down ‡', 'لا تقرا لفوق، ولا تكتب لتحت ‡')}</${Hand}>`, 11),

        page(html`<${Fig} name="db-blp" head=${t('Open the gate, or not?', 'البوابة تفتح ولا لأ؟')} />`, 11),

        page(html`
          <${H3}>${t('Why the trick fails now', 'ليه الحيلة بتفشل دلوقتي')}</${H3}>
          <${TB} cols="1.5fr 1fr" rows=${A ? [['مين / إيه', 'المستوى'], ['جدول Grades', 'S'], ['المدرس وبرنامجه', 'S'], ['الطالب', 'C بس'], ['جدول MineAllMine', 'C بالكتير']] : [['Who or what', 'Class'], ['the table Grades', 'S'], ['the instructor and his program', 'S'], ['the student', 'only C'], ['the table MineAllMine', 'at most C']]} />
          ${S('The program (clearance S) tries to write into MineAllMine. class(MineAllMine) is <b>lower</b> than class(program), so the <b>*-Property is violated</b> and the write is refused.', 'البرنامج (مستواه S) بيحاول يكتب في MineAllMine. مستوى الجدول <b>أقل</b> من مستوى البرنامج، فده بيخالف <b>الـ *-Property</b> والكتابة بتترفض.')}
          <${Box} kind="brain">${S('Clearance TS and a table of class C: may he read it? And clearance C with a TS table?', 'واحد معاه TS وجدول مستواه C: يقراه؟ وواحد معاه C وجدول TS؟')}<${Reveal} id="r-ts">${S('Yes. No. And S may write only to S or TS.', 'الأول أيوه، والتاني لأ. واللي معاه S يكتب في S أو TS بس.')}</${Reveal}></${Box}>
          ${S('If both controls are used, a user needs the <b>privilege from GRANT and</b> must satisfy the <b>security classes</b>.', 'لو النظامين شغالين، لازم <b>الصلاحية من GRANT وكمان</b> المستويات تسمح.')}`, 11),

        page(html`
          <${Fireside} sub=${t('Tonight: DAC and MAC', 'سهرة الليلة: الـ DAC والـ MAC')} />
          <${Chat} names=${['DAC', 'MAC']} lines=${A ? [[0, 'أنا بسيب الـ owner يقرر: يدي ويسحب براحته.'], [1, 'وأنا مش بسيب حد يقرر. القواعد على <b>السيستم كله</b>.'], [0, 'عشان كده الناس كلها بتستخدمني: <b>مرن</b>.'], [1, 'ومع الـ Trojan horse؟'], [0, 'كل صلاحية كانت سليمة...'], [1, 'والدرجات اتسرقت. عندي الكتابة لتحت <b>مرفوضة</b>.'], [0, 'طب مدرسين الاتنين مستواهم S، وكل واحد يشوف مادته بس؟ (مثال من عندنا ‡)'], [1, 'دي ما أعرفش أفرقها. المستوى واحد، محتاجة <b>GRANT</b> بتاعك.']] : [[0, 'I let the owner decide: he gives and he takes.'], [1, 'I let nobody decide. My rules are <b>system-wide</b>.'], [0, 'That is why I fit so many applications: I am <b>flexible</b>.'], [1, 'And the Trojan horse?'], [0, 'Every privilege was correct...'], [1, 'And the grades were stolen. With me, writing down is <b>refused</b>.'], [0, 'Two instructors, both class S. Each may see only his own course. (our example ‡)'], [1, 'I cannot separate them: same class. That needs your <b>GRANT</b>.']]} />`, 11),

        page(html`
          <${H2}>${t('Encryption: unreadable without the key', 'التشفير: مش مقروء من غير الـ key')}</${H2}>
          <${Def}>${X('<b>Encryption:</b> the <b>encoding of the data by a special algorithm</b> that renders the data <b>unreadable by any program without the decryption key</b>.', 'الـ <b>encryption</b>: <b>تحويل الداتا بـ algorithm خاص</b> يخليها <b>مش مقروءة لأي برنامج معندوش الـ decryption key</b>.')}</${Def}>
          <${TB} cols="70px 1fr 1.15fr" rows=${A ? [['', 'Symmetric', 'Asymmetric'], ['الـ keys', '<b>واحد</b>، نفسه عند الاتنين', '<b>اتنين</b>: الـ public يشفر والـ private يفك'], ['مثال', 'DES', 'RSA'], ['قوته', 'أرخص في الحساب', '<b>أأمن</b>: الـ private key عمره ما بيتبعت'], ['ضعفه', 'لازم تقول الـ key للطرف التاني', '<b>مكلف في الحسابات</b>']] : [['', 'Symmetric', 'Asymmetric'], ['Keys', '<b>one</b>, the same for both sides', '<b>two</b>: public encrypts, private decrypts'], ['Example', 'DES', 'RSA'], ['Strong', 'cheaper to compute', '<b>more secure</b>; the private key is never sent'], ['Weak', 'the key must be told to the other side', '<b>expensive</b> in computational costs']]} />
          ${S('<b>When is it needed?</b> When the normal security of the DBMS is not adequate: an intruder <b>steals tapes</b> or <b>taps a communication line</b> (book).', '<b>نحتاجه إمتى؟</b> لما أمان الـ DBMS العادي مش كفاية: حد <b>سرق tapes</b> أو <b>بيتصنت على خط الاتصال</b> (الكتاب).')}`, 12),

        page(html`
          <${H3}>${t('DES and RSA (book)', 'الـ DES والـ RSA (الكتاب)')}</${H3}>
          <${UL} items=${A ? ['الـ <b>DES</b> (Data Encryption Standard) شغال من <b>1977</b>، وهو symmetric: تبديل وإعادة ترتيب للحروف بـ key سري واحد.', 'نقطة ضعفه الأساسية: المصرح لهم لازم <b>يتقال لهم الـ key</b>، وطريقة توصيله ممكن تتهاجم.', 'الـ <b>RSA</b> (Rivest و Shamir و Adleman): كل مستخدم له <b>public encryption key الكل عارفه</b>، و <b>private decryption key هو بس اللي عارفه</b>.', 'أي حد يشفر رسالة لسام <b>بالـ public key بتاع سام</b>، وسام بس يفكها.'] : ['<b>DES</b> (Data Encryption Standard), in use since <b>1977</b>, is symmetric: character substitutions and permutations with one secret key.', 'Its main weakness: authorized users must be <b>told the key</b>, and the way it is communicated can be attacked.', '<b>RSA</b> (Rivest, Shamir, Adleman): each user has a <b>public encryption key known to everyone</b> and a <b>private decryption key known only to him</b>.', "Anyone encrypts a message for Sam with <b>Sam's public key</b>; only Sam can decrypt it."]} />
          <${Box} kind="watch">${S("To write to Sam you use <b>Sam's</b> public key, not yours. You lock his box; only he has the key that opens it.", 'عشان تبعت لسام استخدم الـ public key <b>بتاع سام</b> مش بتاعك. إنت بتقفل صندوقه، وهو بس اللي معاه المفتاح اللي بيفتح.')}</${Box}>`, 12),

        page(html`<${Fig} name="db-keys" head=${t('Follow one small message', 'امشي مع رسالة صغيرة')} />`, 12),

        page(html`
          <${H3}>${t('Why RSA is safe, and who signed', 'ليه الـ RSA أمان، ومين اللي مضى')}</${H3}>
          <${Def}>${X('It uses a <b>one-way function</b>: checking whether a number is prime is easy, but finding the prime factors of a very large number is extremely hard.', 'بيستخدم <b>one-way function</b>: سهل تعرف الرقم prime ولا لأ، بس صعب جدًا تطلع الـ prime factors لرقم كبير جدًا.')}</${Def}>
          ${S('Sam publishes <b>limit = p × q</b> (two large primes) and <b>e</b>, and keeps <b>d</b> secret. Computing d without p and q is very hard.', 'سام بينشر <b>الـ limit</b> (حاصل ضرب رقمين prime كبار p و q) و <b>e</b>، وبيحتفظ بـ <b>d</b> سر. وحساب d من غير p و q صعب جدًا.')}
          ${S('<b>Proving who sent an order:</b>', '<b>إثبات مين اللي بعت الطلب:</b>')}
          <${OL} items=${A ? ['سام: يطبق <b>الـ private key بتاعه</b> على الطلب.', 'سام: يشفر الناتج <b>بالـ public key بتاع الشركة</b>.', 'الشركة: تفتحه <b>بالـ private key بتاعها</b>.', 'الشركة: تطبق <b>الـ public key بتاع سام</b>. لو الكلام مقروء، يبقى سام بس اللي عمله، وما يقدرش ينكر.'] : ['Sam applies <b>his private key</b> to the order.', "Sam encrypts the result with the <b>company's public key</b>.", 'The company opens it with <b>its private key</b>.', "The company applies <b>Sam's public key</b>. If readable text appears, only Sam could have made it, and he cannot deny it."]} />`, 12),

        page(html`
          <${Dumb} qa=${A ? [['لو معايا DAC و MAC، لسه محتاج encryption؟', 'أيوه. الاتنين شغالين <b>جوه الـ DBMS</b>، ومش بيساعدوا لو حد سرق الـ tapes أو بيتصنت على الخط.'], ['طالما asymmetric أأمن، ليه ما نستخدمهوش على طول؟', 'لأنه <b>مكلف في الحسابات</b>. الـ SSL ‡ بيجمع الاتنين: الـ public key عشان يتفقوا على symmetric key جديد، وبيه بتتبعت الداتا.'], ['الـ secrecy هي الـ confidentiality؟', 'نفس الفكرة. الأهداف كاتبة secrecy، والتهديدات كاتبة loss of confidentiality.'], ['الـ GRANT على view بيفتح الجدول؟', 'لأ. اللي ياخده يقرا الـ view بس.']] : [['With DAC and MAC, do I still need encryption?', 'Yes. Both work <b>inside the DBMS</b>. They do not help when somebody steals the tapes or taps the line.'], ['Asymmetric is more secure. Why not use it always?', 'It is <b>expensive to compute</b>. SSL ‡ combines them: public keys to agree on a fresh symmetric key, and that key carries the data.'], ['Is secrecy the same as confidentiality?', 'The same idea. The objectives say secrecy, the threats say loss of confidentiality.'], ['Does GRANT on a view open the table?', 'No. The receiver reads the view only.']]} />`, 0),

        page(html`
          <${Box} kind="pencil" title=${t('Who does what?', 'مين بيعمل إيه؟')}>
            <${Match} id="m-all" left=${['Audit trail', 'Covert channel', 'RESTRICT', 'View', 'Trojan horse', 'Role']} right=${A ? ['بيرفض السحب لو فيه حد معتمد', 'صلاحيات وظيفة كاملة', 'الـ log المستخدم للأمان', 'هجوم الـ DAC مش بيوقفه', 'طريق خفي بيخالف السياسة', 'نسخة محدودة من الداتا'] : ['Rejects a revoke that leaves abandoned privileges', 'Holds the privileges of a job', 'A log used mainly for security', 'An attack that DAC does not stop', 'A hidden path that violates the policy', 'A restricted version of the data']} answer=${[2, 4, 0, 5, 3, 1]} /></${Box}>`, 0),

        page(html`
          <${Bullets} items=${A ? ['الأهداف: secrecy و integrity و availability.', 'المفاهيم: authentication (إنت مين) و authorization (مسموحلك بإيه) و access control (الآلية).', 'الإجراءات: access control و flow control و encryption.', 'الـ DBA: يعمل accounts، ويدي ويسحب privileges. والـ audit مراجعة الـ log.', 'الـ GRANT معاه TO، والـ REVOKE معاه FROM.', 'الـ WITH GRANT OPTION = يقدر يوزع.', 'قراية محدودة = view. عمود واحد للتعديل = UPDATE باسم العمود.', 'الـ DAC مرن بس بيتخدع. والـ MAC: لا قراية لفوق ولا كتابة لتحت.', 'الـ symmetric بـ key واحد. والـ asymmetric: الـ public يشفر والـ private يفك.'] : ['Objectives: secrecy, integrity, availability.', 'Concepts: authentication (who are you), authorization (what may you do), access control (the mechanism for the database as a whole).', 'Three threats; counter-measures: access control, flow control, encryption.', 'DBA account: account creation, privilege granting, privilege revocation. An audit reviews the log.', 'GRANT ... TO, REVOKE ... FROM.', 'WITH GRANT OPTION = may pass it on. A revoke takes the chain too.', 'Limited reading: a view. One column to change: UPDATE with its name.', 'DAC is flexible but can be tricked. MAC: no read up, no write down.', 'Symmetric: one key. Asymmetric: public encrypts, private decrypts.']} />`, 0),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Access granted', 'مسموحلك بالدخول')}</${H1}>
            <${P}>${t('Write the three definitions and the three commands once more, from memory. Then test yourself.', 'اكتب التلات تعريفات والتلات أوامر مرة كمان من دماغك. وبعدين اختبر نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 0)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
