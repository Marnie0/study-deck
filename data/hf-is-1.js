// Head First chapter for Introduction to Information Systems Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Data, information, process, knowledge; types of data; Figures 1.1 and 1.2; the 11 characteristics; the five activities and Figure 1.5; the laptop shop; the lab's details; manual and computerized;
// the six components of a CBIS; Internet, intranet, extranet; personal, group, enterprise; IS versus IT and the extra terms of Sheet 1.
// Every fact comes from the lecture's notes; analogies and scenarios marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';
  const TT = s => html`<span dangerouslySetInnerHTML=${{ __html: s }}></span>`;

  if (!document.getElementById('hf-css-is1')) {
    const s = document.createElement('style'); s.id = 'hf-css-is1';
    s.textContent = `
.hfb .hf-is1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is1-tb > span.k{ font:800 13.5px/1.3 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is1-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); } .hf-ar .hf-is1-two b.t{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-is1-two p{ margin:0; font-size:14px; line-height:1.35; color:var(--ink); } .hf-ar .hf-is1-two p{ line-height:1.55; }
.hfb .hf-is1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i1; }
.hfb .hf-is1-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:i1; }
.hfb .hf-is1-ol li::before{ content:counter(i1); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is1-ol li{ padding-left:0; padding-right:26px; line-height:1.55; } .hf-ar .hf-is1-ol li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is1-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-is1-tabs{ display:flex; gap:4px; }
.hfb .hf-is1-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is1-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is1-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is1-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is1-scn{ margin:0; min-height:62px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is1-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is1-pick{ display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; }
.hfb .hf-is1-pick button{ font:600 13.5px/1.2 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-is1-pick.two{ gap:4px; } .hfb .hf-is1-pick.two button{ min-height:30px; padding:2px 3px; font-size:13px; }
.hfb .hf-is1-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-is1-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is1-fb{ margin:0; font-size:13.5px; line-height:1.38; color:var(--ink); min-height:38px; } .hf-ar .hf-is1-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is1-flow{ display:grid; grid-template-columns:.8fr 14px 1.5fr 14px 1fr; align-items:stretch; direction:ltr; }
.hfb .hf-is1-flow > div{ border:1.6px solid var(--hf-k); border-radius:8px; padding:7px 5px; text-align:center; font-size:13.5px; line-height:1.3; color:var(--ink); display:grid; place-content:center; } .hfb .hf-is1-flow > div b{ font:800 13.5px/1.2 var(--body); color:var(--hf-k); }
.hfb .hf-is1-flow > i{ align-self:center; text-align:center; font-style:normal; color:var(--hf-k); }
.hfb .hf-is1-mk{ display:grid; gap:5px; direction:ltr; }
.hfb .hf-is1-mk > div{ display:grid; grid-template-columns:86px 1fr 26px; gap:7px; align-items:center; font:700 13.5px/1.1 var(--body); color:var(--ink); }
.hfb .hf-is1-mk > div > span{ height:16px; background:var(--hf-grey); border-radius:4px; overflow:hidden; } .hfb .hf-is1-mk > div > span > i{ display:block; height:100%; background:var(--hf-k); }
.hfb .hf-is1-ft{ display:grid; gap:6px; direction:ltr; text-align:left; }
.hfb .hf-is1-ft > button{ display:block; width:100%; text-align:left; font:500 13px/1.28 var(--body); color:var(--ink); background:var(--paper); border:1.6px solid var(--faint); border-radius:7px; padding:4px 8px; cursor:pointer; }
.hfb .hf-is1-ft > button b{ display:block; color:var(--hf-k); font-weight:800; } .hfb .hf-is1-ft > button[aria-pressed="true"]{ border-color:var(--hf-k); box-shadow:0 0 0 1.5px var(--hf-k); }
.hfb .hf-is1-ft .cut{ display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.hfb .hf-is1-ft > button.ok{ border-color:var(--ok); } .hfb .hf-is1-ft > button.no{ border-color:var(--hf-red); } .hfb .hf-is1-ft > button.no b{ color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // Which characteristic is missing? our own scenes on the 11 of Table 1.2
  const CH = ['Accessible', 'Accurate', 'Complete', 'Economical', 'Flexible', 'Relevant', 'Reliable', 'Secure', 'Simple', 'Timely', 'Verifiable'];
  const SCN = [
    { a: 9, en: 'The exam timetable reaches the students one day after the exam.', ar: 'جدول الامتحان وصل للطلبة بعد الامتحان بيوم.', w: 'it was not delivered when it was needed.', wa: 'موصلتش في الوقت اللي محتاجينها فيه.' },
    { a: 7, en: 'Any visitor can open the salary file of the employees.', ar: 'أي زائر يقدر يفتح ملف مرتبات الموظفين.', w: 'unauthorized users can reach it.', wa: 'ناس مش مصرح لهم بيوصلوا ليها.' },
    { a: 0, en: 'The sales manager has permission, but nobody can find the report for him.', ar: 'مدير المبيعات مصرح له، بس محدش عارف يجيب له التقرير.', w: 'authorized users should obtain it easily.', wa: 'المصرح له لازم يوصل ليها بسهولة.' },
    { a: 2, en: 'The list of trip costs forgets the price of the bus.', ar: 'قايمة تكاليف الرحلة ناسية سعر الأتوبيس.', w: 'an important fact is missing. What is written may still be free of errors.', wa: 'فيه حقيقة مهمة ناقصة، حتى لو المكتوب كله مفيهوش غلط.' },
    { a: 10, en: 'The number has no source and no second place to compare it with.', ar: 'الرقم ملوش مصدر ومفيش مكان تاني نقارنه بيه.', w: 'you cannot check it to make sure it is correct.', wa: 'مش هتقدر تراجعها وتتأكد إنها صح.' }
  ];
  function Detective() {
    const ar = useAr(), [k, setK] = H.K.useSlot('dt:k', 0), [pick, setPick] = H.K.useSlot('dt', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is1-game hf-in">
      <div className="hf-is1-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is1-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is1-pick" dir="ltr">${CH.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is1-fb">${p == null ? (ar ? 'أنهي صفة هي الناقصة هنا؟' : 'Which characteristic is missing here?') : ar ? (p === s.a ? 'صح! ' : 'مش دي. الإجابة اللي بالأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${SCN.length}</bdi></span>`}</div></div>`;
  }

  // The "fill the table" question of Midterm 2023/24: three definitions, the exam's own ten words
  function FillTable({ id, qs, why }) {
    const ar = useAr(), [ans, setAns] = H.K.useSlot(id, {}), [cur, setCur] = H.K.useSlot(id + ':k', 0);
    const words = qs[0].o.map(o => o[0]), p = ans[cur], at = p == null ? -1 : qs[cur].o.findIndex(o => o[0] === p), good = j => qs[j].o[qs[j].a][0] === ans[j];
    const def = q => (String(q.q).match(/<i>([\s\S]*)<\/i>/) || [0, q.q])[1];
    return html`<div className="hf-is1-game hf-in"><div className="hf-is1-ft">${qs.map((q, j) => html`<button key=${j} aria-pressed=${String(j === cur)} className=${ans[j] == null ? '' : good(j) ? 'ok' : 'no'} onClick=${() => setCur(j)}><b>${j + 1}. ${ans[j] || '........'}${ans[j] != null && good(j) ? ' ✓' : ''}</b><span className=${p != null && j !== cur ? 'cut' : ''}>${TT(def(q))}</span></button>`)}</div>
      <div className="hf-is1-pick two" dir="ltr">${words.map(w => html`<button key=${w} onClick=${() => setAns(Object.assign({}, ans, { [cur]: w }))}>${w}</button>`)}</div>
      <p className="hf-is1-fb">${at < 0 ? (ar ? 'اختار تعريف، وبعده الكلمة اللي تناسبه.' : 'Tap a definition, then the word that fits it.') : TT(ar && why[cur] ? why[cur][at] : qs[cur].o[at][1])}</p></div>`;
  }

  H.chapters.is[1] = {
    title: 'Data, Information and Information Systems', kicker: 'Chapter 1', run: 'data and information',
    ar: { title: 'الداتا والمعلومات والـ Information Systems', kicker: 'الفصل 1', run: 'الداتا والمعلومات' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const fill = (id, res) => { const ix = res.map(re => find(re, true)); return html`<${FillTable} id=${id} qs=${ix.map(i => lec.quiz[i])} why=${ix.map(i => arQ[i])} />`; };
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-is1-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key
      const TB = ({ cols, rows, head }) => html`<div className="hf-is1-tb hf-in" style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is1-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const ours = () => html`<${Hand}>${t('(our own example)', '(مثال من عندنا)')}</${Hand}>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Somebody hands you a paper with four numbers: <b>35, 42, 29, 18</b>. Nothing else. What do you know now? What would you need before you can decide anything?', 'حد إدّاك ورقة عليها أربع أرقام بس: <bdi dir="ltr">35, 42, 29, 18</bdi>. عرفت إيه كده؟ ومحتاج إيه تاني عشان تاخد أي قرار؟')}</${Box}>
          <${P} small=${true}>${X('The trip from those four numbers to a good decision is this whole chapter.', 'الرحلة من الأربع أرقام دول لقرار سليم هي الفصل ده كله.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${t('This sign means: not from the slides, or the slide is corrected.', 'العلامة دي معناها إن الكلام مش من الـ slides، أو إننا صلّحنا غلطة في الـ slide.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">1</span><span className="t">${A ? html`الفصل الأول<br/>الداتا والمعلومات` : html`Chapter one<br/>Data and information`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Facts Are Cheap. Meaning Is Not.', 'الأرقام كتير. المعنى هو الغالي.')}</${H1}></div>
          <${Talk} who="mgr">${X('I have ten thousand numbers and I still cannot decide!', 'عندي عشر آلاف رقم ولسه مش عارف آخد قرار!')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('You have <b>data</b>. You need <b>information</b>. Let us build you a system.', 'إنت عندك <b>data</b>، بس محتاج <b>information</b>. تعالى نبنيلك سيستم.')}</${Talk}>
          <${P}>${X('In this chapter: data and information, the <b>11</b> characteristics, the <b>5</b> activities of an information system, the <b>6</b> components of a CBIS, and the <b>3</b> types.', 'في الفصل ده: الداتا والمعلومات، و <b>11</b> صفة، و <b>5</b> أنشطة، و <b>6</b> مكونات للـ CBIS، و <b>3</b> أنواع.')}</${P}>`, t('The course', 'المادة')),

        page(html`
          <${H1}>${t('Where the 100 marks are', 'الـ 100 درجة فين؟')}</${H1}>
          <div className="hf-is1-mk hf-in">${[['Final', 60], ['Midterm', 20], ['Lab', 10], ['Attendance and participation', 5], ['Assignment', 5]].map(m => html`<div key=${m[0]}><b>${m[0]}</b><span><i style=${{ width: m[1] / 60 * 100 + '%' }}></i></span>${m[1]}</div>`)}</div>
          <${H2}>${t('Three sources', 'تلات مصادر')}</${H2}>
          <${OL} items=${A ? ['كتاب <bdi dir="ltr">Principles of Information Systems</bdi>، تأليف <bdi dir="ltr">Ralph Stair</bdi> و <bdi dir="ltr">George Reynolds</bdi>.', 'الـ slides بتاعة المادة.', 'اللي بتكتبه بنفسك في المحاضرة.'] : ['The textbook: <b>Principles of Information Systems</b>, by Ralph Stair and George Reynolds.', 'The course presentation.', 'Your own lecture notes.']} />
          <${Grow} />
          <${Hand}>${t('‡ this slide says Sixth Edition; later slides carry the Tenth Edition', '‡ الـ slide دي كاتبة الطبعة السادسة، واللي بعدها عليها العاشرة')}</${Hand}>`),

        page(html`
          <${H2}>${t('The map: two parts', 'الخريطة: جزئين')}</${H2}>
          <${Two} a=${[t('Part 1: in perspective', 'الجزء الأول: الأنظمة'), t('Introduction to IS in organizations, then business IS: electronic and mobile commerce and enterprise systems; information and decision support; knowledge management and specialized IS; systems development.', 'مقدمة، وبعدها أنظمة الشركات: التجارة الإلكترونية والموبايل، والـ enterprise systems، ودعم القرار، وإدارة المعرفة والأنظمة المتخصصة، وتطوير الأنظمة.')]} b=${[t('Part 2: technology', 'الجزء التاني: التكنولوجيا'), t('Hardware; software; database systems with data centers and business intelligence; telecommunications with the Internet, intranets and extranets.', 'الأجهزة، والبرامج، وقواعد البيانات ومعاها الـ data centers والـ business intelligence، والاتصالات ومعاها الـ Internet والـ intranet والـ extranet.')]} />
          <${Box} kind="watch">${S('The outline slide calls hardware Chapter 2. The sheets and the exams say: <b>hardware 3, software 4, databases 5, networks 6</b>. Use these. ‡', 'الـ slide دي مسمية الـ hardware بـ Chapter 2. الـ sheets والامتحانات بيقولوا: <b>الأجهزة 3، والبرامج 4، وقواعد البيانات 5، والشبكات 6</b>. امشي على دول. ‡')}</${Box}>
          <${Grow} />
          <${P} small=${true}>${X('<b>Who uses information systems?</b> Sales representatives, managers and financial advisors.', '<b>مين بيستخدم الـ information systems؟</b> مندوبين المبيعات والمديرين والمستشارين الماليين.')}</${P}>`),

        page(html`
          <${H1}>${t('Why should you care?', 'وإنت مالك بالموضوع؟')}</${H1}>
          <${Talk} who="dev">${X('I want to write games. Why study information systems?', 'أنا عايز أعمل ألعاب. أدرس information systems ليه؟')}</${Talk}>
          <${Def}>${X('They are <b>indispensable tools to help you achieve your career goals</b>.', 'هي <b>أدوات لا غنى عنها</b> بتساعدك توصل لأهدافك في شغلك.<span class="ltr">"indispensable tools to help you achieve your career goals"</span>')}</${Def}>
          <${Hand} arrow="up">${t('indispensable = you cannot do without it', 'كلمة indispensable يعني متقدرش تستغنى عنها')}</${Hand}>
          <${P}>${X('And businesses? They can use information systems to <b>increase revenues</b> and <b>reduce costs</b>.', 'طب والشركات؟ بتستخدمها عشان <b>تزوّد الإيرادات</b> و <b>تقلل التكاليف</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="relax">${S('No code and no hard maths in this chapter. The marks are for <b>exact definitions</b>, complete lists and one drawing.', 'مفيش كود ولا حسابات صعبة هنا. الدرجات على <b>التعريفات بالظبط</b>، والقوايم الكاملة، ورسمة واحدة.')}</${Box}>`),

        page(html`
          <${H1}>${t('Data or information?', 'داتا ولا معلومات؟')}</${H1}>
          <${P} small=${true}>${X("Information is one of an organization's most valuable resources, and it is <b>often confused</b> with data.", 'المعلومات من أغلى الموارد في أي مؤسسة، وناس كتير <b>بتلخبط</b> بينها وبين الداتا.')}</${P}>
          <${Def}>${X('<b>Data:</b> raw facts.', 'الـ <b>Data</b> هي حقايق خام.<span class="ltr">"raw facts"</span>')}</${Def}>
          <${P} small=${true}>${X('The lab adds "raw <b>unorganized</b> facts". A model answer adds that they represent a <b>person, place, object or event</b>.', 'اللاب بيزوّد إنها <b>مش منظمة</b>. وإجابة نموذجية زوّدت إنها بتمثل <b>شخص أو مكان أو حاجة أو حدث</b>.')}</${P}>
          <${Def}>${X('<b>Information:</b> a collection of facts organized in such a way that they have <b>value beyond the facts themselves</b>.', 'الـ <b>Information</b> هي مجموعة حقايق اترتبت بطريقة خلت ليها <b>قيمة أكبر من الحقايق نفسها</b>.<span class="ltr">"a collection of facts organized in such a way that they have value beyond the facts themselves"</span>')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('"value beyond the facts": write these words in the exam', 'الجملة دي بالذات اكتبها في الامتحان')}</${Hand}>`, t('Data, information, knowledge', 'الداتا والمعلومات والمعرفة')),

        page(html`
          <${H2}>${t('Two more words you need', 'كلمتين كمان محتاجهم')}</${H2}>
          <${Def}>${X('<b>Process:</b> a set of logically related tasks <b>performed to achieve a defined outcome</b>.', 'الـ <b>Process</b> مجموعة مهام مرتبطة منطقيًا <b>بتتعمل عشان توصل لنتيجة محددة</b>.<span class="ltr">"a set of logically related tasks performed to achieve a defined outcome"</span>')}</${Def}>
          <${Hand}>${t('the slide stops at "tasks"; the sheet and the exam add the rest', 'الـ slide واقفة عند tasks، والباقي من الـ sheet والامتحان')}</${Hand}>
          <${Def}>${X('<b>Knowledge:</b> awareness and understanding of a set of information.', 'الـ <b>Knowledge</b> هي وعي وفهم لمجموعة معلومات.<span class="ltr">"awareness and understanding of a set of information"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Knowledge base</b> (lab): the collection of <b>data, rules, procedures, and relationships</b> that must be followed to achieve value or the proper outcome.', 'الـ <b>Knowledge base</b> (من اللاب): مجموعة <b>الداتا والقواعد والإجراءات والعلاقات</b> اللي لازم تمشي عليها عشان توصل لقيمة أو للنتيجة الصح.')}</${P}>
          <${Grow} />
          <${Talk} who="table">${X('I can store facts all day. <b>Understanding</b> them is your job.', 'أنا أخزّن حقايق طول اليوم. بس <b>فهمها</b> شغلك إنت.')}</${Talk}>`),

        page(html`<${Fig} name="is-scores" head=${t('Remember the paper with four numbers?', 'فاكر الورقة اللي عليها أربع أرقام؟')} />`),

        page(html`
          <${H2}>${t('Side by side', 'التلاتة جنب بعض')}</${H2}>
          <${TB} cols="auto 1fr 1.1fr" head=${true} rows=${A ? [['', 'معناها', 'المثال'], ['Data', 'حقايق خام. بتدخل العملية', '<bdi dir="ltr">35, 42, 29, 18</bdi>'], ['Information', 'حقايق اترتبت فبقى ليها قيمة أكبر. بتطلع من العملية', 'متوسط الدرجات 31'], ['Knowledge', 'وعي وفهم. في دماغ اللي فاهم، وبتوجّه العملية ‡', 'فاهم المتوسط معناه إيه وتعمل إيه بعده ‡']] : [['', 'Meaning', 'Example'], ['Data', 'Raw facts. They go in', '35, 42, 29, 18'], ['Information', 'Organized facts with added value. It comes out', 'The average score is 31'], ['Knowledge', 'Awareness and understanding. It guides the process ‡', 'Knowing what the average means and what to do about it ‡']]} />
          <${Grow} />
          <${Dumb} qa=${A ? [['يعني أي رقم داتا، وأي جملة معلومات؟', 'لأ. "رقم الطالب 25462" جملة، بس لسه داتا خام. اسأل: هل الحقايق اترتبت وبقى ليها قيمة أكبر؟'], ['ممكن نفس الحاجة تبقى الاتنين؟', 'أيوه، في رأينا: متوسط الفصل معلومة للمدرس، وممكن يدخل كداتا في تقرير الكلية كلها. ‡']] : [['So numbers are data and sentences are information?', 'No. "Student id: 25462" is still a raw fact.'], ['Can one thing be both?', 'Yes, in our view: the class average is information for the teacher, and data for a report on the whole college. ‡']]} />`),

        page(html`<${Box} kind="exam">${mq('e-raw', /Data are raw facts that describe/)}<${Gap} h=${10} />${mq('e-31', /example of information rather than data/)}</${Box}>`),
        page(html`
          <${Box} kind="exam">${mq('e-col', /is a collection of raw facts organized/)}</${Box}>
          <${P} small=${true}>${X('<b>Midterm 2022/23 Model B, 5 marks:</b> "Compare between Data and Information."', 'الـ midterm <bdi dir="ltr">2022/23</bdi> نموذج B، بخمس درجات:<span class="ltr">"Compare between Data and Information."</span>')}</${P}>
          <${Reveal} id="w-di"><${UL} items=${A ? ['الـ Data حقايق خام، والـ Information حقايق منظمة ليها قيمة أكبر.', 'الأولى بتدخل العملية، والتانية بتطلع منها.', 'المثال: الدرجات الأربعة، والمتوسط 31.'] : ['Data: raw facts. Information: organized facts with value beyond themselves.', 'Data goes in; information comes out.', 'Example: 35, 42, 29, 18, and "the average is 31".']} /></${Reveal}>`),
        page(html`<${Box} kind="exam">${mq('e-pr', /Turning data into information is a/)}<${Gap} h=${10} />${mq('e-pr2', /^A set of logically related tasks/)}</${Box}>`),
        page(html`
          <${Box} kind="exam">${mq('e-kn', /develops an understanding of customer demand/)}</${Box}>
          <${Grow} />
          <${Hand} arrow="up">${t('hunt for the word "understanding"', 'دوّر على كلمة understanding')}</${Hand}>`),

        page(html`
          <${H1}>${t('Four types of data', 'أربع أنواع للداتا')}</${H1}>
          <${TB} cols="auto 1fr" head=${true} rows=${[['Data', 'Represented by'], ['Alphanumeric', 'Numbers, letters, and other characters'], ['Image', 'Graphic images and pictures'], ['Audio', 'Sound, noise, or tones'], ['Video', 'Moving images or pictures']].map(r => A ? r.map(c => '<bdi dir="ltr">' + c + '</bdi>') : r)} />
          <${P} small=${true}>${X('Table 1.1. Now sort these (T = alphanumeric; examples ours):', 'ده جدول 1.1. وزّع دول (الحرف T يعني alphanumeric، والأمثلة من عندنا):')}</${P}>
          <${Sort} id="ty" bins=${[['T', 'Alphanumeric'], ['I', 'Image'], ['A', 'Audio'], ['V', 'Video']]} items=${A ? [['اسم الطالب', 0], ['مكالمة متسجلة', 2], ['صورة ممسوحة scan', 1], ['تسجيل كاميرا المراقبة', 3]] : [['A student name', 0], ['A recorded call', 2], ['A scanned photo', 1], ['A security camera film', 3]]} />
`, t('Types and transformation', 'الأنواع والتحويل')),

        page(html`<${Fig} name="is-track" head=${t("The book's picture: a toy railway", 'رسمة الكتاب: قضبان قطر')} />`),

        page(html`
          <${H1}>${t('Figure 1.2: the transformation', 'شكل 1.2: التحويل')}</${H1}>
          <div className="hf-is1-flow hf-in"><div><b>Data</b></div><i>→</i><div><span>The <b>transformation process</b><br/>(applying knowledge by selecting, organizing, and manipulating data)</span></div><i>→</i><div><b>Information</b></div></div>
          <${P}>${X('Three verbs: <b>select, organize, manipulate</b>. And look what guides them: <b>knowledge</b>.', 'تلات أفعال: <b>اختار، ونظّم، وعالج</b>. وشوف مين اللي بيوجّههم: الـ <b>knowledge</b>.')}</${P}>
          <${P} small=${true}>${X('Remember "a set of logically related tasks"? That is why turning data into information is called a <b>process</b>.', 'فاكر "مجموعة مهام مرتبطة منطقيًا"؟ عشان كده تحويل الداتا لمعلومات اسمه <b>process</b>.')}</${P}>
          <${Grow} />
          <${Box} kind="brain">${S('Finding the cheapest phone online: which facts do you select, how do you organize them, and what do you calculate?', 'بتدوّر على أرخص موبايل أونلاين: هتختار أنهي حقايق، وهترتبها إزاي، وهتحسب إيه؟')}</${Box}>`),
        page(html`
          <${H1}>${t('Bad information is expensive', 'المعلومة الغلط غالية')}</${H1}>
          <${P} small=${true}>${X("If an organization's information is <b>not accurate or complete</b>, people can make <b>poor decisions</b>, costing thousands, or even millions, of dollars.", 'لو معلومات المؤسسة <b>مش دقيقة أو مش كاملة</b>، الناس هتاخد <b>قرارات غلط</b> تكلف آلاف أو ملايين الدولارات.')}</${P}>
          <${Def}>${X("<b>The value of information</b> is directly linked to how it helps decision makers <b>achieve their organization's goals</b>.", '<b>قيمة المعلومات</b> مرتبطة مباشرة بقد إيه بتساعد أصحاب القرار <b>يحققوا أهداف المؤسسة</b>.<span class="ltr">"directly linked to how it helps decision makers achieve their organization\'s goals"</span>')}</${Def}>
          <${P} small=${true}>${X('It can help people and their organizations perform tasks more <b>efficiently</b> and <b>effectively</b>.', 'وبتساعد الناس والمؤسسات تعمل شغلها <b>بكفاءة وفعالية</b> أكتر.')}</${P}>
          <${Two} a=${['Efficient ‡', t('Less time, money or effort.', 'وقت وفلوس ومجهود أقل.')]} b=${['Effective ‡', t('It reaches the right goal.', 'وصلت للهدف الصح.')]} />
          <${Grow} />
          <${Hand}>${t('fast to the wrong address: efficient, not effective (ours)', 'وصلت بسرعة للعنوان الغلط: efficient بس مش effective (من عندنا)')}</${Hand}>`, t('Valuable information', 'المعلومات القيّمة')),

        page(html`
          <${H2}>${t('The 11 characteristics: 1 to 5', 'الصفات الـ 11: من 1 لـ 5')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Accessible', 'المصرح لهم يوصلوا ليها <b>بسهولة</b>، بالشكل الصح وفي الوقت الصح.'], ['Accurate', '<b>من غير أخطاء</b> (error free). لو الداتا اللي دخلت غلط، المعلومات هتطلع غلط: ده اسمه <b>GIGO</b>.'], ['Complete', 'فيها <b>كل الحقايق المهمة</b>. تقرير استثمار ناسي تكاليف مهمة مش كامل.'], ['Economical', '<b>إنتاجها مش مكلف</b> نسبيًا. وازن بين قيمتها وتكلفتها.'], ['Flexible', 'تنفع <b>لأكتر من غرض</b>. رقم المخزون بيفيد البايع يقفل بيعة، ومدير الإنتاج يعرف محتاج يزوّد ولا لأ، والمدير المالي يحسب قيمة المخزون.']] : [['Accessible', '<b>Easily</b> reached by <b>authorized</b> users, in the right format and at the right time.'], ['Accurate', '<b>Error free.</b> Inaccurate data fed in gives inaccurate information: garbage in, garbage out (<b>GIGO</b>).'], ['Complete', 'Contains <b>all the important facts</b>. An investment report without all important costs is not complete.'], ['Economical', 'Relatively economical <b>to produce</b>. Balance its value with its cost.'], ['Flexible', 'Used for <b>a variety of purposes</b>. The inventory on hand helps a sales representative close a sale, a production manager decide if more is needed, and a financial executive find the total value invested.']]} />
          <${Grow} />
          <${Hand}>${t('Table 1.2 is in alphabetical order. So is this one.', 'جدول 1.2 مترتب أبجدي بالإنجليزي، وإحنا ماشيين زيه.')}</${Hand}>`),

        page(html`
          <${H2}>${t('The 11 characteristics: 6 to 11', 'الصفات الـ 11: من 6 لـ 11')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['Relevant', '<b>مهمة لصاحب القرار</b>. نزول سعر الخشب ممكن ميهمش مصنع chips.'], ['Reliable', '<b>تقدر تثق فيها</b>. بتعتمد على طريقة جمع الداتا أو المصدر. إشاعة عن سعر البترول من مصدر مجهول ممكن متبقاش موثوقة.'], ['Secure', 'محمية من <b>غير المصرح لهم</b>.'], ['Simple', '<b>مش معقدة زيادة</b>، وسهلة الفهم. الكتير أوي بيعمل information overload.'], ['Timely', 'بتوصل <b>وقت ما تحتاجها</b>. جو الأسبوع اللي فات مش هيساعدك تختار جاكيت النهارده.'], ['Verifiable', '<b>تقدر تراجعها</b> وتتأكد إنها صح، ممكن من مصادر كتير.']] : [['Relevant', '<b>Important to the decision maker.</b> Falling lumber prices might not be, to a computer chip manufacturer.'], ['Reliable', '<b>Can be trusted.</b> It depends on the data-collection method or on the source. A rumor from an unknown source about oil prices might not be.'], ['Secure', 'Safe from access by <b>unauthorized</b> users.'], ['Simple', '<b>Not overly complex</b>, simple to understand. Too much can cause information overload.'], ['Timely', 'Delivered <b>when it is needed</b>. Last week\'s weather will not help you choose a coat today.'], ['Verifiable', '<b>You can check it</b> to make sure it is correct, perhaps from many sources.']]} />
          <${Grow} />
          <${Box} kind="watch">${S('"Complex" is <b>not</b> a characteristic. It is the opposite of <b>simple</b>.', 'كلمة complex <b>مش</b> من الصفات. دي عكس <b>simple</b>.')}</${Box}>`),

        page(html`<${Fig} name="is-report" head=${t('Spoil the report, line by line', 'خرّب التقرير سطر سطر')} />`),
        page(html`<${Fig} name="is-gigo" head=${t('GIGO: garbage in, garbage out', 'مصطلح GIGO: دخّلت غلط، طلع غلط')} />`),

        page(html`
          <${H2}>${t('Pairs that students mix up', 'صفات بتتلخبط مع بعض')}</${H2}>
          <${TB} cols="1fr 1fr" rows=${A ? [['Accurate: مفيهاش غلط', '<b>Complete</b>: مش ناقصها حاجة مهمة'], ['Accessible: المصرح لهم يوصلوا', '<b>Secure</b>: غير المصرح لهم مايوصلوش'], ['Reliable: المصدر أو طريقة الجمع موثوقة', '<b>Verifiable</b>: تراجعها بنفسك']].map(r => r.map(c => 'الـ ' + c)) : [['Accurate: has no errors', '<b>Complete:</b> nothing important is missing'], ['Accessible: authorized users can reach it', '<b>Secure:</b> unauthorized users cannot'], ['Reliable: the source or method can be trusted', '<b>Verifiable:</b> you can check it yourself']]} />
          <${Def}>${X('<b>Information overload:</b> a decision maker has <b>too much information</b> and is unable to determine <b>what is really important</b>.', 'الـ <b>Information overload</b>: صاحب القرار عنده <b>معلومات كتير زيادة</b> ومش قادر يحدد <b>المهم فيها إيه</b>.')}</${Def}>
          <${Grow} />
          <${Talk} who="mgr">${X('A 200-page report. Somewhere in here is the one number I need.', 'تقرير 200 صفحة. وفي حتة هنا الرقم الوحيد اللي محتاجه.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Be the detective (5 scenes, ours)', 'العب دور المحقق (5 مواقف من عندنا)')}</${H2}>
          <${Detective} />`),

        page(html`
          <${P} small=${true}>${X('Depending on the type of data you need, <b>some characteristics become more important than others</b>.', 'على حسب نوع الداتا اللي محتاجها، <b>فيه صفات بتبقى أهم من غيرها</b>.')}</${P}>
          <${Box} kind="exam">${mq('e-acc', /Two quality characteristics that are critical/)}</${Box}>
          <${Grow} />
          <${Hand} arrow="up">${t('money in the books: no errors, nothing missing', 'حسابات الشركة: من غير غلط ومن غير نقص')}</${Hand}>`),
        page(html`
          <${Box} kind="exam">${mq('e-not', /characteristic of good information/)}</${Box}>
          <${P} small=${true}>${X('<b>Sheet 1:</b> "Identify and briefly define six characteristics that describe the quality of data."', 'سؤال في Sheet 1:<span class="ltr">"Identify and briefly define six characteristics that describe the quality of data."</span>')}</${P}>
          <${Reveal} id="w-six"><${P} small=${true}>${X("Any <b>six</b> of the 11, each with its line from the table. A students' solution lists consistency, validity and uniqueness: these are <b>not</b> in the lecture's table.", 'أي <b>ستة</b> من الـ 11، وكل واحدة بسطرها من الجدول. فيه حل طلبة كاتب consistency و validity و uniqueness، ودول <b>مش</b> في جدول المحاضرة.')}</${P}></${Reveal}>`),

        page(html`
          <${H1}>${t('So, what is an IS?', 'طب يعني إيه IS؟')}</${H1}>
          <${P} small=${true}>${X('<b>System</b> (lab): a set of elements or components that <b>interact to accomplish goals</b>.', 'الـ <b>System</b> (من اللاب): مجموعة عناصر أو أجزاء <b>بتتفاعل عشان تحقق أهداف</b>.')}</${P}>
          <${Def}>${X('<b>Information system (IS):</b> a set of <b>interrelated components</b> that <b>collect, manipulate, and disseminate</b> data and information, and provide <b>feedback</b> to meet an objective.', 'الـ <b>Information system</b>: أجزاء مترابطة بتجمع وتعالج وتنشر الداتا والمعلومات، وبتدي feedback عشان تحقق هدف.<span class="ltr">"a set of interrelated components that collect, manipulate, and disseminate data and information, and provide feedback to meet an objective"</span>')}</${Def}>
          <${P} small=${true}>${X('Examples from the slide: <b>ATMs, airline reservation systems, course reservation systems</b>.', 'أمثلة الـ slide: <b>ماكينات الـ ATM، وحجز الطيران، وتسجيل المواد</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('So the ATM on my street is an information system?', 'يعني ماكينة الـ ATM تبقى IS؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('Yes. It collects your request, processes it, stores the result and prints you a receipt.', 'أيوه. بتاخد طلبك وتعالجه وتخزنه، وتطبعلك إيصال.')}</${Talk}>
          ${!A && html`<${Hand}>disseminate = spread, give out</${Hand}>`}`, t('What is an IS?', 'يعني إيه IS؟')),

        page(html`
          <${H2}>${t('The same definition as a list', 'نفس التعريف على شكل قايمة')}</${H2}>
          <${OL} items=${A ? ['بتجمع: <b>collect</b> (input)', 'بتعالج: <b>manipulate</b> (process)', 'بتخزن: <b>store</b>', 'بتنشر: <b>disseminate</b> (output)', 'بتدي رد فعل تصحيحي: <b>corrective reaction</b> (feedback mechanism) عشان تحقق الهدف'] : ['<b>collect</b> (input)', '<b>manipulate</b> (process)', '<b>store</b>', '<b>disseminate</b> (output) data and information', 'provide a <b>corrective reaction</b> (feedback mechanism) to meet an objective']} />
          <${Box} kind="watch">${S('The first definition <b>does not mention storing</b>. The list and the lab do. In the exam write all <b>five</b>.', 'أول تعريف <b>مش ذاكر التخزين</b>، بس القايمة واللاب ذاكرينه. في الامتحان اكتب <b>الخمسة</b>.')}</${Box}>
          <${P} small=${true}>${X('<b>The lab has two more wordings.</b> The feedback mechanism is there "to monitor performance"; and an IS is an organized combination of <b>people, hardware, software, communications networks, and data resources</b> that collects data, transforms it, and disseminates information.', '<b>اللاب عنده صيغتين كمان.</b> الأولى إن الـ feedback بيراقب الأداء. والتانية إنه تركيبة منظمة من <b>الناس والأجهزة والبرامج وشبكات الاتصال وموارد الداتا</b>، بتجمع الداتا وتحوّلها وتنشر المعلومات.')}</${P}>`),

        page(html`<${Box} kind="exam">${mq('e-mp1', /What is the main purpose of an Information System/)}<${Gap} h=${8} />${mq('e-mp2', /^The main purpose of an information system is to/)}</${Box}>`),

        page(html`
          <${H1}>${t('Five activities', 'الخمس أنشطة')}</${H1}>
          <${TB} cols="auto 1fr" rows=${A ? [['Input', 'جمع والتقاط <b>الداتا الخام</b>.'], ['Processing', 'تحويل الداتا <b>لمخرجات مفيدة</b>.'], ['Storage', 'حفظ الداتا <b>بشكل منظم</b> (fields و records و files و databases) عشان نستخدمها بعدين.'], ['Output', 'إنتاج <b>معلومات مفيدة</b>، غالبًا مستندات وتقارير.'], ['Feedback', 'معلومات من السيستم بنستخدمها عشان <b>نغيّر في الـ input أو الـ processing</b>.']] : [['Input', 'The activity of <b>gathering and capturing raw data</b>.'], ['Processing', '<b>Converting data into useful outputs.</b>'], ['Storage', 'Keeping data in an <b>organized manner</b> (fields, records, files, databases) so that it can be used later.'], ['Output', '<b>Production of useful information</b>, usually in the form of documents and reports.'], ['Feedback', 'Information from the system that is used to <b>make changes to input or processing activities</b>.']]} />
          <${Grow} />
          <${Box} kind="brain">${S('Which of the five does an ATM do when it prints your receipt? And when it keeps your new balance?', 'ماكينة الـ ATM وهي بتطبع الإيصال بتعمل أنهي نشاط؟ ولما تحتفظ برصيدك الجديد؟')}</${Box}>
          <${Reveal} id="atm"><${Hand}>${t('Receipt: output. New balance: storage.', 'الإيصال output، والرصيد storage.')}</${Hand}></${Reveal}>`, t('The five activities', 'الخمس أنشطة')),

        page(html`<${Fig} name="is-fig15" head=${t('The drawing the exam asks for', 'الرسمة المطلوبة في الامتحان')} />`),

        page(html`
          <${Interview} title=${t('Feedback speaks', 'الـ Feedback بيتكلم')} sub=${t("This week's interview (the chat is ours, the facts are the lecture's)", 'حوار الأسبوع (الحوار من عندنا، والكلام من المحاضرة)')} lines=${A ? [['المذيع', 'إنت مش مجرد output؟'], ['الـ Feedback', 'أنا معلومات طالعة من السيستم، بس بيستخدموني عشان <b>يغيّروا</b> حاجة.'], ['المذيع', 'وبترجع فين؟'], ['الـ Feedback', 'للـ <b>input والـ processing الاتنين</b>.'], ['المذيع', 'مثال؟'], ['الـ Feedback', 'مصنع بينبّه المدير لما الإنتاجية تقل، فياخد إجراء تصحيحي.']] : [['Head First', 'Are you not just another output?'], ['Feedback', 'I am information from the system, but I am used to <b>change</b> something.'], ['Head First', 'Where do you go?'], ['Feedback', 'Back to <b>both input and processing</b>.'], ['Head First', 'An example?'], ['Feedback', 'A factory system alerts the manager when productivity decreases, so he takes corrective action.']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('information that CHANGES something = feedback', 'معلومة بتغيّر حاجة = feedback')}</${Hand}>`),

        page(html`
          <${Box} kind="exam">${mq('e-fac', /example of the feedback is a factory/)}</${Box}>
          <${Grow} />
          <${Box} kind="brain">${S('Your college system: which report would make the college open a new group for a course?', 'سيستم الكلية: أنهي تقرير يخلّيها تفتح مجموعة جديدة لمادة؟')}</${Box}>
          <${Reveal} id="grp"><${Hand}>${t('"This course is full." The report changes the next registration: feedback (ours).', 'تقرير إن المادة اتملت. ده بيغيّر التسجيل الجاي، يعني feedback (من عندنا).')}</${Hand}></${Reveal}>`),
        page(html`
          <${H1}>${t('The laptop shop', 'محل اللابتوبات')}</${H1}>
          <${P} small=${true}>${X('An exam favorite: show the five activities in a company that sells computers and electronic devices, and draw the diagram.', 'سؤال بييجي كتير: وضّح الخمس أنشطة في شركة بتبيع كمبيوترات وأجهزة، وارسم.')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Input', 'عميل اشترى لابتوبين، الواحد بـ 20,000 جنيه. البايع بيدخل الكود والكمية والسعر وبيانات العميل.'], ['Processing', '<bdi dir="ltr">2 × 20,000 = 40,000</bdi><br>خصم 10% يعني 4,000، فيدفع <b>36,000</b>.<br>والمخزون: <bdi dir="ltr">15 - 2 = 13</bdi>'], ['Storage', 'البيعة والدفع والمخزون الجديد (13) بيتحفظوا في قواعد البيانات.'], ['Output', 'إيصال للعميل، وتقارير مبيعات ومخزون للمدير.'], ['Feedback', 'المبيعات قلت 20% أو المخزون تحت الحد الأدنى، فالمدير يغيّر السعر أو يطلب بضاعة.']] : [['Input', 'A customer buys 2 laptops at 20,000 pounds each. The salesperson enters the product code, quantity, price and customer details.'], ['Processing', '2 × 20,000 = 40,000. A 10% discount is 4,000, so he pays <b>36,000</b>.<br>Stock: 15 - 2 = <b>13</b>.'], ['Storage', 'The sale, the payment and the new stock (13) are saved in the databases.'], ['Output', 'A receipt for the customer; sales and inventory reports for the manager.'], ['Feedback', 'Laptop sales fell by 20%, or stock is below the minimum: the manager changes the price or orders new stock.']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('feedback changes the NEXT input and processing', 'الـ feedback بيغيّر الـ input والـ processing الجايين')}</${Hand}>`, t('Worked example', 'مثال محلول')),

        page(html`<${Fig} name="is-shop" head=${t('Sell more laptops. Watch step 5.', 'بيع لابتوبات أكتر وراقب الخطوة 5')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Which activity is it?', 'ده أنهي نشاط؟')}>${S('The letters are the first letters of the five. The scenes are ours.', 'كل حرف هو أول حرف من اسم النشاط. والمواقف من عندنا.')}</${Box}>
          <${Sort} id="act" bins=${[['I', 'Input'], ['P', 'Processing'], ['S', 'Storage'], ['O', 'Output'], ['F', 'Feedback']]} items=${A ? [['الكاشير بيعمل scan للباركود', 0], ['السيستم بيجمع الأسعار', 1], ['الإيصال بيتطبع', 3], ['البيعة بتتحفظ في database', 2], ['المبيعات قلت فغيّرنا السعر', 4], ['الطالب بيكتب كود المادة', 0]] : [['The cashier scans the barcode', 0], ['The system adds the prices', 1], ['The receipt is printed', 3], ['The sale is saved in a database', 2], ['Sales fell, so the price is changed', 4], ['A student types a course code', 0]]} />`),

        page(html`
          <${H2}>${t('Write it like this (5 marks)', 'اكتبها كده (5 درجات)')}</${H2}>
          <${P} small=${true}>${X('Midterm 2026/27 Form A and Summer Exam 2026/27.', 'جت في midterm <bdi dir="ltr">2026/27</bdi> نموذج A وامتحان الصيف <bdi dir="ltr">2026/27</bdi>.')}</${P}>
          <${OL} items=${A ? ['تعريف الـ <b>IS</b>.', '<b>الخمس أنشطة</b> بالترتيب، وكل واحد معاه مثال من الشركة.', '<b>الرسمة</b>: شكل 1.5 ومعاه مربع Storage.'] : ['The <b>definition</b> of an IS.', 'The <b>five activities</b> in order, each with one example from the company.', 'The <b>drawing</b>: Figure 1.5 plus a Storage box.']} />
          <${K.Code} lines=${['  +-------- Feedback --------+', '  v            v             |', 'Input --> Processing --> Output', '               ^', '               v', '            Storage']} />
          <${Grow} />
          <${Box} kind="watch">${S('Two mistakes lose marks: forgetting <b>Storage</b> (the slide figure has no box for it ‡) and drawing the feedback arrow to <b>input only</b>.', 'غلطتين بيضيّعوا درجات: تنسى الـ <b>Storage</b> (رسمة الـ slide مفيهاش مربع ليه ‡)، أو ترجّع سهم الـ feedback للـ <b>input بس</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('The lab zooms in: input', 'اللاب بيقرّب الصورة: input')}</${H1}>
          <${P} small=${true}>${X('The lab lists <b>three</b> activities: input of data resources, process data into information, output of information. Then it explains storage and control.', 'اللاب كاتب <b>تلات</b> أنشطة: إدخال الداتا، وتحويلها لمعلومات، وإخراج المعلومات. وبعدهم شرح التخزين والـ control.')}</${P}>
          <${P} small=${true}>${X('<b>Input</b> covers data entry, editing, machine readable data, source documents and the user interface.', 'الـ <b>input</b> فيه: كتابة الداتا، ومراجعتها، وداتا الماكينة تقراها، والـ source documents، والـ user interface.')}</${P}>
          <${Def}>${X('<b>Source document:</b> a <b>formal record of a transaction</b>. Example: a signed sales order form ‡.', 'الـ <b>Source document</b>: <b>سجل رسمي لعملية حصلت</b>. مثال: ورقة طلب شراء ممضية ‡.<span class="ltr">"formal record of a transaction"</span>')}</${Def}>
          <${Def}>${X('<b>User interface:</b> how users <b>interact</b> with the information system: optical scanning, menus, prompts, fill in the blanks.', 'الـ <b>User interface</b>: طريقة <b>تعامل المستخدم</b> مع السيستم: مسح ضوئي، أو قوايم، أو رسايل بتسألك، أو خانات تملاها.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('editing = checking and correcting the data', 'الـ editing يعني نراجع الداتا ونصلّحها')}</${Hand}>`, t('Lab details', 'تفاصيل اللاب')),

        page(html`
          <${H2}>${t('...processing, output, storage, control', 'وباقي الأنشطة والـ control')}</${H2}>
          <${P} small=${true}>${X('<b>Five processing verbs:</b>', '<b>أفعال المعالجة خمسة:</b>')}</${P}>
          <${Def}><span dir="ltr" style=${{ display: 'block' }}><b>calculate, compare, sort, classify, summarize</b></span></${Def}>
          <${UL} items=${A ? ['جودة الداتا بنحافظ عليها <b>بتصحيح وتحديث مستمر</b>.', 'الـ <b>Output</b>: نوصّل المعلومات للمستخدمين على <b>شاشة أو ورق أو بالصوت</b>.', 'الـ <b>Storage</b>: الداتا بتتحفظ منظمة: fields ثم records ثم files ثم databases.'] : ['Data quality must be maintained by a <b>continual process of correcting and updating</b>.', '<b>Output:</b> transmit information to users by <b>display, paper or audio</b>.', '<b>Storage:</b> data are retained in an organized manner: <b>fields, records, files, databases</b>.']} />
          <${Def}>${X('<b>Control of system performance:</b> feedback must be <b>monitored and evaluated</b> to determine if the information system is meeting <b>established performance standards</b>.', 'الـ <b>Control of system performance</b>: لازم <b>نراقب الـ feedback ونقيّمه</b> عشان نعرف السيستم محقق <b>معايير الأداء المتفق عليها</b> ولا لأ.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('optical scanning is an INPUT word, not a processing verb', 'الـ optical scanning تبع الـ input، مش من أفعال المعالجة')}</${Hand}>`),

        page(html`
          <${H1}>${t('No computer? Still an IS.', 'من غير كمبيوتر؟ برضه IS.')}</${H1}>
          <${P} small=${true}>${X('An information system can be <b>manual or computerized</b>.', 'الـ information system ممكن يبقى <b>يدوي أو بالكمبيوتر</b>.')}</${P}>
          <${Two} a=${[t('Manual', 'يدوي'), t('Investment analysts <b>manually draw charts and trend lines</b> to assist them in making investment decisions.', 'محللين الاستثمار <b>بيرسموا charts وخطوط اتجاه بإيديهم</b> عشان تساعدهم في القرار.')]} b=${[t('Computerized', 'بالكمبيوتر'), t('Systems <b>follow stock indexes and markets</b> and suggest when large blocks of stocks should be purchased or sold.', 'أنظمة <b>بتتابع مؤشرات البورصة والأسواق</b>، وتقترح إمتى نشتري أو نبيع كميات كبيرة من الأسهم.')]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-man', /must use a computer/)}</${Box}>`, t('Manual, computerized, CBIS', 'يدوي وكمبيوتر و CBIS')),

        page(html`
          <${H1}>${t('CBIS: count six', 'الـ CBIS: عدّهم ستة')}</${H1}>
          <${Def}>${X('<b>Computer-based information system:</b> a single set of <b>hardware, software, databases, telecommunications, people, and procedures</b> that are configured to collect, manipulate, store, and process data into information.', 'الـ <b>CBIS</b>: مجموعة واحدة من <b>الأجهزة والبرامج وقواعد البيانات والاتصالات والناس والإجراءات</b>.<span class="ltr">"a single set of hardware, software, databases, telecommunications, people, and procedures that are configured to collect, manipulate, store, and process data into information"</span>')}</${Def}>
          <${P} small=${true}>${X('<b>Technology infrastructure</b> includes <b>all</b> the hardware, software, databases, telecommunications, people, and procedures configured for the same job.', 'الـ <b>Technology infrastructure</b> بتشمل <b>كل</b> الأجهزة والبرامج وقواعد البيانات والاتصالات والناس والإجراءات اللي متظبطة لنفس الغرض.')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S("Forgetting <b>procedures</b> and writing five is the common mistake. Even a students' solution file does it.", 'الغلطة المشهورة إنك تنسى الـ <b>procedures</b> وتكتب خمسة بس. حتى حل الطلبة وقع فيها.')}</${Box}>`),

        page(html`<${Fig} name="is-puzzle" head=${t('Figure 1.4, and a preview of IT', 'شكل 1.4، ومعاه لمحة عن الـ IT')} />`),

        page(html`
          <${H2}>${t('The six, defined (5 marks in 2024/25)', 'الستة بتعريفاتهم (5 درجات)')}</${H2}>
          <${TB} cols="1fr" rows=${(A ? ['الـ <b>Hardware</b>: أجهزة الكمبيوتر اللي بتعمل الـ input والـ processing والـ output.', 'الـ <b>Software</b>: البرامج اللي بتتحكم في تشغيل الكمبيوتر.', 'الـ <b>Database</b>: مجموعة منظمة من الحقايق والمعلومات، غالبًا ملفين مرتبطين أو أكتر.', 'الـ <b>Telecommunications</b>: نقل الإشارات إلكترونيًا عشان التواصل.', 'الـ <b>People</b>: <b>أهم عنصر</b> في معظم الأنظمة دي.', 'الـ <b>Procedures</b>: استراتيجيات وسياسات وطرق وقواعد لاستخدام الـ CBIS.'] : ['<b>Hardware:</b> computer equipment used to perform input, processing, and output activities', '<b>Software:</b> the computer programs that govern the operation of the computer', '<b>Database:</b> organized collection of facts and information, typically two or more related data files', '<b>Telecommunications:</b> the electronic transmission of signals for communications', '<b>People:</b> the <b>most important element</b> in most computer-based information systems', '<b>Procedures:</b> strategies, policies, methods, and rules for using the CBIS']).map(x => ['<span style="color:var(--ink);font-weight:500">' + x + '</span>'])} />
          <${P} small=${true}>${X('A newer class slide adds procedures for the <b>operation, maintenance, and security</b> of the system.', 'وفيه slide أحدث بتزوّد إجراءات <b>لتشغيل السيستم وصيانته وتأمينه</b>.')}</${P}>
          <${Grow} />
          <${Talk} who="cpu">${X('I am the fastest one here, and still the <b>people</b> are the most important. Fine.', 'أنا أسرع واحد هنا، وبرضه <b>الناس</b> هما الأهم. ماشي.')}</${Talk}>`),

        page(html`<${Box} kind="exam">${mq('e-inf', /Technology infrastructure includes/)}<${Gap} h=${10} />${mq('e-db', /The database stores the data/)}</${Box}>`),
        page(html`
          <${H1}>${t('Inter, intra, extra', 'الفرق بين inter و intra و extra')}</${H1}>
          <${P} small=${true}>${X('<b>Networks</b> connect computers and equipment to enable electronic communication.', '<b>الشبكات</b> بتوصّل الكمبيوترات والأجهزة ببعض عشان يحصل تواصل إلكتروني.')}</${P}>
          <${Def}>${X("<b>Internet:</b> the world's <b>largest</b> computer network, consisting of thousands of interconnected networks, all <b>freely</b> exchanging information.", 'الـ <b>Internet</b>: <b>أكبر</b> شبكة كمبيوتر في العالم، آلاف الشبكات المتوصلة وبتتبادل المعلومات <b>بحرية</b>.')}</${Def}>
          <${Def}>${X('<b>Intranet:</b> an <b>internal</b> network that allows people <b>within</b> an organization to exchange information and work on projects.', 'الـ <b>Intranet</b>: شبكة <b>داخلية</b>، الناس <b>اللي جوه</b> المؤسسة بيتبادلوا معلومات ويشتغلوا على المشاريع.')}</${Def}>
          <${Def}>${X("<b>Extranet:</b> a network based on Web technologies that allows <b>selected outsiders</b>, such as business partners and customers, to access <b>authorized resources</b> of a company's <b>intranet</b>.", 'الـ <b>Extranet</b>: شبكة بتسمح لـ <b>ناس مختارة من بره</b> زي الشركاء والعملا، يوصلوا <b>للمصرح بيه</b> من الـ <b>intranet</b>. والامتحانات بتزوّد إنها مبنية على Web technologies.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('intra = inside, extra = outside', 'معنى intra جوه، ومعنى extra بره')}</${Hand}>`, t('Networks', 'الشبكات')),

        page(html`<${Fig} name="is-nets" head=${t('Who can reach what?', 'مين يقدر يوصل لإيه؟')} />`),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: who has the better door? (the chat is ours; the uses are marked ‡ in the notes)", 'كلام الليلة: مين بابه أحسن؟ (الحوار من عندنا، والاستخدامات عليها ‡ في الشرح)')} />
          <${Chat} names=${['Intranet', 'Extranet']} lines=${A ? [[0, 'أنا للناس <b>اللي جوه</b> بس.'], [1, 'وأنا لـ <b>ناس مختارة من بره</b>.'], [0, 'عندي أخبار الشركة، والملفات المشتركة، وشغل الفريق.'], [1, 'المورّد بيشوف عندي المخزون، والعميل بيتابع طلبه.'], [0, 'يعني بتوريهم كل حاجتي؟'], [1, 'لأ، <b>المصرح بيه بس</b>.']] : [[0, 'I am for people <b>within</b> the organization.'], [1, 'I am for <b>selected outsiders</b>.'], [0, 'Internal news, shared files, forms, teamwork on a project.'], [1, 'A supplier checks the stock level. A customer follows an order.'], [0, 'So you show them everything I have?'], [1, 'No. Only the <b>authorized resources</b>.']]} />
          <${Grow} />
          <${Box} kind="watch">${S('A True/False item <b>swapped the two words</b>. "Selected outsiders" always means <b>extranet</b>.', 'سؤال صح وغلط <b>بدّل الكلمتين</b>. لو شفت selected outsiders تبقى <b>extranet</b>.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('e-swap', /An intranet is a network based on web/)}</${Box}>
          <${TB} cols="auto 1fr 1.1fr" head=${true} rows=${A ? [['', 'مين بيستخدمها', 'بيوصلوا لإيه'], ['Internet', 'كل الناس', 'معلومات بتتبادل بحرية'], ['Intranet', 'الناس اللي جوه المؤسسة', 'معلومات المؤسسة ومشاريعها الداخلية'], ['Extranet', 'ناس مختارة من بره: شركاء وعملا', 'المصرح بيه بس من الـ intranet']] : [['', 'Who uses it', 'What they reach'], ['Internet', 'Everyone', 'Information exchanged freely'], ['Intranet', 'People within the organization', 'Its internal information and projects'], ['Extranet', 'Selected outsiders: business partners and customers', 'Only the authorized resources of the intranet']]} />`),
        page(html`<${Box} kind="exam">${mq('e-sup', /supplier is given access/)}</${Box}>
          <${Grow} />
          <${Hand} arrow="up">${t('supplier + selected authorized resources = ?', 'مورّد من بره ومعاه تصريح لحاجات معينة، يبقى؟')}</${Hand}>`),

        page(html`
          <${H1}>${t('Three fundamental types', 'التلات أنواع الأساسية')}</${H1}>
          <${P} small=${true}>${X('From a newer class slide. Match the type to what it does.', 'الجزء ده من slide أحدث. وصّل كل نوع بشغله.')}</${P}>
          <${Match} id="ty3" left=${['Personal IS', 'Group IS', 'Enterprise IS']} right=${A ? ['بيحسّن التواصل وبيدعم <b>التعاون بين أفراد الفريق</b>', 'بيحدد <b>تعاملات منظمة</b> بين موظفين المؤسسة أو مع عملا وموردين وجهات حكومية', 'بيحسّن <b>إنتاجية المستخدم الواحد</b>'] : ['improves communications and supports <b>collaboration among members of a workgroup</b>', 'defines <b>structured interactions</b> among employees and/or external customers, suppliers, government agencies, etc.', 'improves the <b>productivity of individual users</b>']} answer=${[2, 0, 1]} />
          <${Grow} />
          <${Hand}>${t('quick test: one person, one team, or the whole organization and outside parties?', 'اختبار سريع: شخص واحد، ولا فريق، ولا المؤسسة كلها واللي بره؟')}</${Hand}>`, t('Three types', 'التلات أنواع')),

        page(html`<${Fig} name="is-types" head=${t('The circle gets wider', 'الدايرة بتوسع')} />`),

        page(html`
          <${H1}>${t('IS versus IT', 'الفرق بين IS و IT')}</${H1}>
          <${P} small=${true}>${X('<b>4 marks</b> in 2022/23 and 2025/26. It is not in the slides, so: ‡.', 'جت <b>بأربع درجات</b> في <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2025/26</bdi>. ومش مشروحة في الـ slides، عشان كده الصفحة عليها ‡.')}</${P}>
          <${TB} cols="auto 1fr 1fr" head=${true} rows=${A ? [['', 'الـ IS', 'الـ IT'], ['إيه هو', 'السيستم كله: التكنولوجيا ومعاها <b>الناس والإجراءات</b>، عشان يحقق هدف', 'جزء التكنولوجيا: الأجهزة والبرامج وقواعد البيانات والشبكات'], ['التركيز', 'استخدام المعلومات عشان نوصل لأهداف المؤسسة', 'بناء الأدوات وتشغيلها وصيانتها'], ['الشكل', '<b>يدوي أو بالكمبيوتر</b>', 'دايمًا تكنولوجيا'], ['في الجامعة', 'سيستم تسجيل المواد بطلبته وموظفينه وقواعده وتقاريره', 'السيرفرات والشبكة']] : [['‡', 'IS', 'IT'], ['What', 'The whole system: technology plus <b>people and procedures</b>, to meet an objective', 'The technology part: hardware, software, databases and networks'], ['Focus', 'Using information to reach goals', 'Building, running and maintaining the tools'], ['Form', '<b>Manual or computerized</b>', 'Always technology'], ['At a university', 'Course registration with its students, employees, rules and reports', 'The servers and the network']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('IT is a part of the IS ‡', 'الـ IT جزء من الـ IS ‡')}</${Hand}>`, t('IS versus IT, extra terms', 'الـ IS والـ IT ومصطلحات')),

        page(html`
          <${H2}>${t('Extra terms of Sheet 1', 'مصطلحات زيادة في Sheet 1')}</${H2}>
          <${P} small=${true}>${X('<b>Big data:</b> data collections so <b>large and complex</b> that traditional data management software, hardware and analysis methods cannot deal with them. <b>Volume, velocity, variety</b>.', 'الـ <b>Big data</b>: داتا <b>ضخمة ومعقدة</b> لدرجة إن البرامج والأجهزة وطرق التحليل التقليدية مش قادرة عليها. بتتوصف بالحجم والسرعة والتنوع.')}</${P}>
          <${P} small=${true}>${X('<b>Cloud computing</b> (hardware lecture): uses a <b>giant cluster of computers</b>, that serves as a host, to run applications that require high-performance computing. Simply: computing and storage over the Internet from a provider, such as saving files on Google Drive.', 'الـ <b>Cloud computing</b> (من محاضرة الـ hardware): <b>مجموعة ضخمة من الكمبيوترات</b> كمضيف بيشغّل تطبيقات محتاجة أداء عالي. وببساطة: تخزين ومعالجة عن طريق الإنترنت من شركة، زي حفظ ملفاتك على Google Drive.')}</${P}>
          <${Two} a=${['IoT', t('Internet of <b>Things</b>: physical objects with sensors and software that connect and exchange data.', 'إنترنت <b>الأشياء</b>: أجهزة فيها sensors وبرامج، متوصلة وبتتبادل داتا.')]} b=${['IoE', t('Internet of <b>Everything</b>: not only machine-to-machine, but also <b>people-to-people and people-to-machine</b>.', 'إنترنت <b>كل شيء</b>: مش بس جهاز مع جهاز، ده كمان <b>ناس مع ناس وناس مع أجهزة</b>.')]} />
          <${Grow} />
          <${Hand}>${t('IoT is a part of IoE. MIS, DSS, AI, expert systems and virtual reality wait for Lecture 2.', 'الـ IoT جزء من الـ IoE. أما MIS و DSS والذكاء الاصطناعي والـ expert systems والـ virtual reality، ففي المحاضرة 2.')}</${Hand}>`),

        page(html`
          <${H2}>${t('Security: three truths and a lie', 'الأمن: تلات حقايق وكدبة')}</${H2}>
          <${Box} kind="exam">${mq('e-sec', /computer security is not true/)}</${Box}>
          <${Grow} />
          <${Hand} red=${true}>${t('educating end users IS a key part', 'توعية المستخدمين جزء أساسي')}</${Hand}>`),

        page(html`
          <${Hand}>${t('Fill the table: Midterm 2023/24 Model A', 'املا الجدول: midterm نموذج A')}</${Hand}>
          ${fill('ftA', [/Is internal network that enables/, /Single set of hardware, software, people/, /Fill the table.*Awareness and understanding/])}`, t('Exam corner', 'ركن الامتحان')),
        page(html`
          <${Hand}>${t('Fill the table: Midterm 2023/24 Model B', 'املا الجدول: midterm نموذج B')}</${Hand}>
          ${fill('ftB', [/Fill the table.*is a network based on Web/, /Fill the table.*Set of logically related tasks/, /Fill the table.*Collection of facts organized/])}`),

        page(html`
          <${H2}>${t('Written questions they asked', 'أسئلة مقالي جت قبل كده')}</${H2}>
          <${P} small=${true}>${X('<b>Midterm 2022/23 A (5):</b> What is an information system? What is the role of feedback?', 'الـ midterm <bdi dir="ltr">2022/23</bdi> نموذج A: يعني إيه IS؟ وإيه دور الـ feedback؟')}</${P}>
          <${Reveal} id="w1"><${Hand}>${t('Definition with 5 activities. Feedback finds errors and changes input or processing. Draw Figure 1.5.', 'التعريف بالخمس أنشطة. والـ feedback بيكتشف الأخطاء ويغيّر الـ input أو الـ processing. وارسم شكل 1.5.')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Final 2024/25 (5):</b> Identify the six basic components of any CBIS.', 'فاينل <bdi dir="ltr">2024/25</bdi>: المكونات الستة لأي CBIS.')}</${P}>
          <${Reveal} id="w2"><${Hand}>${t('Hardware, software, databases, telecommunications, people, procedures', 'أجهزة، وبرامج، وقواعد بيانات، واتصالات، وناس، وإجراءات')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Final 2023/24 (4), Midterm 2022/23 B (5):</b> Compare intranet and extranet and how they are used.', 'فاينل <bdi dir="ltr">2023/24</bdi> و midterm <bdi dir="ltr">2022/23</bdi> نموذج B: قارن بين الـ intranet والـ extranet واستخدامهم.')}</${P}>
          <${Reveal} id="w3"><${Hand}>${t('Within the organization / selected outsiders, authorized resources only. One use for each.', 'ناس جوه المؤسسة، قصاد ناس مختارة من بره وللمصرح بيه بس. ومثال استخدام لكل واحد.')}</${Hand}></${Reveal}>
          <${P} small=${true}>${X('<b>Finals 2022/23 and 2025/26 (4):</b> IS versus IT.', 'فاينل <bdi dir="ltr">2022/23</bdi> و <bdi dir="ltr">2025/26</bdi>: الفرق بين IS و IT.')}</${P}>
          <${Reveal} id="w4"><${Hand}>${t('Scope, focus, manual or not, example ‡', 'النطاق، والتركيز، ويدوي ولا لأ، ومثال ‡')}</${Hand}></${Reveal}>`),

        page(html`
          <${Bullets} items=${A ? ['الـ <b>Data</b> حقايق خام، والـ <b>Information</b> حقايق منظمة ليها قيمة أكبر، والـ <b>Knowledge</b> وعي وفهم.', 'الـ <b>Process</b>: مجموعة مهام مرتبطة منطقيًا.', 'الأنواع أربعة: حروف وأرقام، وصور، وصوت، وفيديو.', 'الصفات <b>11</b>، و complex مش منهم. وللحسابات: الدقة والاكتمال.', 'الأنشطة <b>5</b>: input، و processing، و storage، و output، و feedback بيرجع للاتنين الأولانيين.', 'الـ IS يدوي أو بالكمبيوتر.', 'الـ CBIS <b>ستة</b>، والناس الأهم، ومتنساش الـ procedures.', 'الـ Intranet للي جوه، والـ Extranet لناس مختارة من بره.', 'الأنواع <b>3</b>: personal، و group، و enterprise.'] : ['<b>Data</b> = raw facts. <b>Information</b> = organized facts with value beyond themselves. <b>Knowledge</b> = awareness and understanding.', '<b>Process</b> = a set of logically related tasks.', 'Types of data: alphanumeric, image, audio, video.', '<b>11</b> characteristics; "complex" is not one. Accounting needs accuracy and completeness.', '<b>5</b> activities: input, processing, storage, output, and feedback, which returns to input and processing.', 'An IS can be manual or computerized.', 'A CBIS has <b>6</b> components. People matter most; do not forget procedures.', 'Intranet: people within. Extranet: selected outsiders.', '<b>3</b> types: personal, group, enterprise.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Your data is now knowledge', 'الداتا بتاعتك بقت knowledge')}</${H1}>
            <${P}>${t('Test it before the exam does.', 'اختبر نفسك قبل ما الامتحان يختبرك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
