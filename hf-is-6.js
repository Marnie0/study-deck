// Head First chapter for Introduction to Information Systems Lecture 6 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Chapter 4 part 1, Systems Software and Operating Systems: programs and documentation, system vs application software, the three spheres and Table 4.1, the OS, Figure 4.4 and the kernel,
// the eight activities one by one, current operating systems and Table 4.2, embedded systems, the seven utility types and Table 4.3, middleware and EAI.
// Every fact comes from the lecture's notes (‡ = not on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is6')) {
    const s = document.createElement('style'); s.id = 'hf-css-is6';
    s.textContent = `
.hfb .hf-is6-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is6-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is6-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is6-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is6-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is6-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is6-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is6-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is6-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is6-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-is6-two p{ line-height:1.55; }
.hfb .hf-is6-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i6; }
.hfb .hf-is6-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:i6; }
.hfb .hf-is6-ol li::before{ content:counter(i6); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is6-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-is6-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is6-svg{ display:block; width:100%; max-width:300px; height:auto; margin:0 auto; } .hfb .hf-is6-svg text{ fill:var(--ink); font:700 14px var(--body); }
.hfb .hf-is6-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-is6-tabs{ display:flex; gap:4px; }
.hfb .hf-is6-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is6-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is6-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is6-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is6-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is6-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is6-pick{ display:grid; gap:3px; }
.hfb .hf-is6-pick button{ font:600 13.5px/1.2 var(--body); min-height:29px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is6-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is6-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is6-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-is6-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
`;
    document.head.appendChild(s);
  }

  // Name the activity: our own scenes, answers are activities 1 to 8 with the lecture's names
  const ACTS = ['1. Common hardware functions', '2. User interface and I/O', '3. Hardware independence', '4. System memory', '5. Processing tasks', '6. Networking capability', '7. Access to system resources', '8. Files'];
  const SCN = [
    { a: 6, en: 'Wrong password. The computer refuses to let you in.', ar: 'كتبت password غلط، والجهاز رفض يدخّلك.', w: 'logons and passwords protect against unauthorized access.', wa: 'الـ logon والـ password بيحموا من أي حد مش مصرح له.' },
    { a: 0, en: 'The word you wrote goes to the printer, and the document is stored on the disk.', ar: 'الكلام اللي كتبته راح للطابعة، والمستند اتخزن على الـ disk.', w: 'storing data on disks and displaying information on a printer are two of the four functions.', wa: 'التخزين على الـ disk والعرض على الطابعة اتنين من الوظايف الأربعة.' },
    { a: 4, en: 'Thirty employees use one computer system at the same time.', ar: 'تلاتين موظف بيستخدموا نفس الكمبيوتر في نفس الوقت.', w: 'this is time-sharing, one of the approaches to task management.', wa: 'دي time-sharing، واحدة من أساليب إدارة المهام.' },
    { a: 2, en: 'The programmer never asks which company made your disk. The program still works.', ar: 'المبرمج عمره ما سأل الـ disk بتاعك من شركة مين، والبرنامج شغال برضه.', w: 'the program goes through the API, without concern for the hardware below ‡.', wa: 'البرنامج بيعدّي على الـ API، ومش شايل هم الـ hardware اللي تحته ‡.' },
    { a: 3, en: 'Parts of a program that are not needed now wait on the disk.', ar: 'أجزاء من البرنامج مش محتاجينها دلوقتي مستنية على الـ disk.', w: 'this is virtual memory: the memory activity, even if the disk helps.', wa: 'دي virtual memory، يعني نشاط الـ memory حتى لو الـ disk بيساعد.' }
  ];
  function ActGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('act:k', 0), [pick, setPick] = H.K.useSlot('act', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is6-game hf-in">
      <div className="hf-is6-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is6-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is6-pick" dir="ltr">${ACTS.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is6-fb">${p == null ? (ar ? 'أنهي نشاط شغال هنا؟' : 'Which activity is at work here?') : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 5</bdi></span>`}</div></div>`;
  }

  // the third picture of the lecture: rings, hardware in the centre
  const Rings = () => html`<svg className="hf-is6-svg hf-in" viewBox="0 0 300 208" role="img" aria-label="Rings: hardware in the centre, then the operating system, then application programs, then the user outside">
    ${[[146, 100, .10, 'User', 22], [116, 78, .20, 'Application programs', 46], [84, 54, .34, 'Operating system', 72], [50, 27, .6, 'Hardware', 109]].map(([rx, ry, o, l, y]) => html`<g key=${l}><ellipse cx="150" cy="104" rx=${rx} ry=${ry} style=${{ fill: 'color-mix(in srgb, var(--hf-k) ' + o * 60 + '%, var(--paper))', stroke: 'var(--hf-k)', strokeWidth: 1.6 }} /><text x="150" y=${y} textAnchor="middle">${l}</text></g>`)}</svg>`;

  H.chapters.is[6] = {
    title: 'Systems Software and Operating Systems', kicker: 'Chapter 6', run: 'systems software',
    ar: { title: 'الـ Systems Software والـ Operating Systems', kicker: 'الفصل 6', run: 'الـ systems software' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 6), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[6]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items, ltr }) => html`<ol className="hf-is6-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-is6-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 && cols !== '1fr 1fr 1fr' ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is6-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const examP = (id, re, sec) => page(html`<${Box} kind="exam">${mq(id, re)}</${Box}>`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You write a report and click Print. You never told the computer which printer you have, where the file is on the disk, or how much memory to use. So who knew all that?', 'كتبت تقرير ودوست Print. عمرك ما قلت للجهاز طابعتك نوعها إيه، ولا الملف فين على الـ disk، ولا ياخد memory قد إيه. أومال مين اللي كان عارف كل ده؟')}</${Box}>
          ${S('The answer is <b>systems software</b>, and its star is the <b>operating system</b>. You use it every day and it almost never gets a thank you.', 'الإجابة هي الـ <b>systems software</b>، ونجمه هو الـ <b>operating system</b>. بتستخدمه كل يوم ومحدش بيقوله شكرًا.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not on the slides we have.', 'العلامة دي معناها: معلومة صح، بس مش في السلايدات اللي معانا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">6</span><span className="t">${A ? html`الفصل السادس<br/>Systems Software` : html`Chapter six<br/>Systems Software`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Boss Nobody Thanks', 'المدير اللي محدش بيشكره')}</${H1}></div>
          <${Talk} who="cpu">${X('I am fast. I am strong. I am... waiting. Somebody tell me what to do!', 'أنا سريع. أنا قوي. أنا... مستني. حد يقوللي أعمل إيه!')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Relax. I talk to the programs, and I tell you what they need.', 'اهدا. أنا بكلم البرامج، وأقولك هما عايزين إيه.')}</${Talk}>
          <${P}>${X('In this chapter: the <b>two kinds</b> of software, the <b>three spheres</b>, the OS and its <b>eight activities</b>, today\'s operating systems, <b>seven types</b> of utilities, and <b>middleware</b>.', 'في الفصل ده: <b>نوعين</b> الـ software، و <b>تلات spheres</b>، والـ OS و <b>أنشطته التمانية</b>، وأنظمة التشغيل الحالية، و <b>سبع أنواع</b> utilities، والـ <b>middleware</b>.')}</${P}>
          <${Grow} />
          <${Hand}>${t('Every final we have asks a written question from this chapter.', 'كل امتحان final معانا فيه سؤال مقالي من الفصل ده.')}</${Hand}>`, t('Software', 'الـ software')),

        page(html`
          <${H1}>${t('Why learn about software?', 'ليه بندرس الـ software؟')}</${H1}>
          <${P}>${X('Software is <b>indispensable</b> for any computer system and for the people using it. Hardware without software does nothing.', 'الـ software <b>ماينفعش نستغنى عنه</b>، لا الكمبيوتر ولا اللي بيستخدمه. الـ hardware من غيره مش بيعمل حاجة.')}</${P}>
          <${Two} a=${[L('Computer programs'), t('<b>Sequences of instructions for the computer.</b>', '<b>تعليمات ورا بعض</b> بالترتيب، والكمبيوتر بينفذها.')]} b=${[L('Documentation'), t('<b>Describes the program functions.</b> Written for people. The computer does not execute it.', '<b>بيوصف وظايف البرنامج</b>. مكتوب للناس، والكمبيوتر مبينفذوش.')]} />
          <${Grow} />
          <${Talk} who="cpu">${X('I read the program and did it. This other file is a story about the program. Not for me.', 'قريت البرنامج ونفذته. الملف التاني ده حكاية عن البرنامج. مش بتاعي.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('It is for me! That is the <b>documentation</b>.', 'ده بتاعي أنا! ده الـ <b>documentation</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('The first cut: two types', 'أول تقسيم: نوعين')}</${H2}>
          <${Def}>${X('<b>Systems software</b> is needed to <b>input data from the keyboard</b>, <b>do the calculations</b> and <b>print the results</b> as output.', 'الـ <b>systems software</b> محتاجينه عشان <b>ندخّل داتا من الكيبورد</b>، و <b>نحسب</b>، و <b>نطبع النتيجة</b>.')}</${Def}>
          <${Def}>${X('<b>Application software</b> helps users to <b>achieve career goals</b> and <b>enrich their life</b>.', 'الـ <b>application software</b> بيساعد المستخدم <b>يحقق أهدافه في شغله</b> و <b>يحسّن حياته</b>.')}</${Def}>
          ${S('The slide gives four examples of <b>application</b> software:', 'السلايد فيه أربع أمثلة للـ <b>application</b> software:')}
          <${UL} items=${A ? ['تداول الأسهم <bdi dir="ltr">(stock trading)</bdi>', 'البرامج العلمية <bdi dir="ltr">(scientific)</bdi>', 'الحسابات <bdi dir="ltr">(accounting)</bdi>', 'الضرايب <bdi dir="ltr">(taxes)</bdi>'] : ['stock trading', 'scientific', 'accounting', 'taxes']} />
          <${Grow} />
          <${Box} kind="brain">${S('Take your phone. Name one program that <b>you</b> wanted, and one that was there before you wanted anything.', 'امسك موبايلك. قول برنامج <b>إنت</b> اللي عايزه، وبرنامج كان موجود من قبل ما تعوز أي حاجة.')}</${Box}>`),

        page(html`
          <${H1}>${t('System or application?', 'الـ system ولا الـ application؟')}</${H1}>
          <${Def}>${X('<b>System software:</b> programs that <b>control the hardware</b>. It coordinates the activities of hardware and programs. <b>Three types:</b> operating systems, utility programs, middleware.', 'الـ <b>system software</b>: برامج <b>بتتحكم في الـ hardware</b>، وبتنسق الشغل بينه وبين البرامج. <b>أنواعه تلاتة:</b> الـ operating systems والـ utility programs والـ middleware.')}</${Def}>
          <${Def}>${X('<b>Application software:</b> programs that help <b>user needs</b>: they help users solve particular problems.', 'الـ <b>application software</b>: برامج بتخدم <b>احتياجات المستخدم</b>، وبتساعده يحل مشكلة معينة.')}</${Def}>
          <${Def}>${X('<b>Computer system platform:</b> the combination of a <b>hardware configuration and systems software</b>. Example: a PC with an Intel processor that runs Windows ‡.', 'الـ <b>computer system platform</b>: الـ <b>hardware مع الـ systems software</b> سوا. مثلًا جهاز PC بمعالج Intel وعليه Windows ‡.')}</${Def}>
          ${S('<b>Where is it kept?</b> In most cases application software is on the computer\'s <b>hard disk</b>. It can also be on CDs, DVDs, and flash or keychain storage devices.', '<b>بيتخزن فين؟</b> الـ application software غالبًا على الـ <b>hard disk</b>. وممكن على CD أو DVD أو فلاشة.')}
          <${Grow} />
          <${Hand}>${t('Our memory trick for the three types: O, U, M. Operating, Utility, Middleware.', 'حيلة من عندنا للتلات أنواع: خد أول حرف من كل واحد، O ثم U ثم M.')}</${Hand}>`, t('System vs application', 'الفرق بين النوعين')),

        page(html`
          <${H2}>${t('Side by side (4 marks in 2023/24)', 'جنب بعض (4 درجات في 2023/24)')}</${H2}>
          <${TB} ltr=${true} cols="62px 1fr 1fr" head=${true} rows=${[['', 'System software', 'Application software'], ['Job', 'Controls the hardware; coordinates hardware and programs', 'Helps users solve problems and do specific tasks'], ['Serves', 'The computer', 'The user'], ['Talks to', 'The hardware and the applications', 'The system software, which then directs the hardware'], ['Types', 'Operating systems, utility programs, middleware', 'Proprietary, off-the-shelf (Lecture 7)'], ['For example', 'Windows, Linux, Mac OS X', 'Word processing, spreadsheet, payroll, taxes']]} />`),

        page(html`
          <${Box} kind="pencil" title=${t('System or application?', 'مين system ومين application؟')}></${Box}>
          <${Sort} id="s1" bins=${[['S', 'System'], ['A', 'Application']]} items=${[[L('Payroll'), 1], [L('Middleware'), 0], [L('Spreadsheet'), 1], [L('Antivirus software'), 0], [L('Linux'), 0], [L('Stock trading program'), 1], [L('Pop-up blocker'), 0], [L('Word processing'), 1]]} />`),

        page(html`
          <${Box} kind="watch">${S('Utilities and middleware are <b>system</b> software. An antivirus feels like "a program I use", but it looks after the computer.', 'الـ utilities والـ middleware تبع الـ <b>system</b>. الـ antivirus شكله برنامج بتستخدمه، بس شغلته الجهاز نفسه.')}</${Box}>
          <${Box} kind="exam">${mq('q-cat', /two main categories/)}</${Box}>`),
        page(html`
          <${Talk} who="cpu">${X('Who manages my basic functions? Not the spreadsheet, thank you.', 'مين اللي بيدير وظايفي الأساسية؟ أكيد مش الـ spreadsheet.')}</${Talk}>
          <${Box} kind="exam">${mq('q-basic', /basic functions is known/)}</${Box}>`),

        page(html`
          <${H1}>${t('Three spheres of influence', 'التلات spheres of influence')}</${H1}>
          <${Def}>${X('<b>Sphere of influence:</b> the <b>scope of problems and opportunities</b> addressed by a particular organization. For most companies: <b>personal, workgroup and enterprise</b>.', 'الـ <b>sphere of influence</b>: <b>نطاق المشاكل والفرص</b> اللي المؤسسة بتتعامل معاها. وفي معظم الشركات تلاتة: personal و workgroup و enterprise.')}</${Def}>
          <${OL} items=${A ? ['الـ <b>personal</b>: بيخدم <b>شخص واحد</b>، ويخليه يشتغل أحسن.', 'الـ <b>workgroup</b>: بيخدم <b>فريق</b>، ويساعده يوصل لهدفه المشترك.', 'الـ <b>enterprise</b>: بيخدم <b>المؤسسة كلها</b> في تعاملها مع البيئة حواليها ‡، ويساعدها تدخّل الداتا وتعالج <b>كل الـ transactions</b>.'] : ['<b>Personal:</b> serves the needs of an <b>individual user</b>; helps users improve their effectiveness.', '<b>Workgroup:</b> serves the needs of a <b>workgroup</b>; helps it attain its common goals.', '<b>Enterprise:</b> serves the needs of the <b>whole organization</b> in its interaction with its environment ‡; helps it to input data and process <b>all transactions</b>.']} />
          <${Grow} />
          <${Box} kind="watch">${S('‡ On the slide the enterprise line lost the words "needs of the organization". Write the full sentence above.', '‡ سطر الـ enterprise في السلايد ناقص كلام (needs of the organization). اكتب الجملة كاملة زي ما فوق.')}</${Box}>`, t('Spheres of influence', 'الـ spheres')),

        page(html`<${Fig} name="is-spheres-soft" head=${t('Table 4.1, one sphere at a time', 'جدول 4.1 نطاق نطاق')} />`),

        page(html`
          <${Box} kind="pencil" title=${t('Table 4.1 without looking', 'جدول 4.1 من غير ما تبص')}>${S('Personal (P), workgroup (W) or enterprise (E)?', 'اختار P للـ personal و W للـ workgroup و E للـ enterprise.')}</${Box}>
          <${Sort} id="s2" bins=${[['P', 'Personal'], ['W', 'Workgroup'], ['E', 'Enterprise']]} items=${[[L('Payroll'), 2], [L('Group scheduling'), 1], [L('Graphics'), 0], [L('Network operating systems'), 1], [L('Order entry'), 2], [L('Electronic mail'), 1], [L('Mainframe operating systems'), 2], [L('Database'), 0]]} />`),
        page(html`
          <${H1}>${t('Meet the operating system', 'أهلًا بالـ operating system')}</${H1}>
          <${Def}>${X('<b>Operating system (OS):</b> a set of programs that <b>control the hardware</b> and <b>act as an interface with applications</b>.', 'الـ <b>operating system</b>: مجموعة برامج <b>بتتحكم في الـ hardware</b> و <b>بتشتغل كـ interface مع البرامج</b>.<span class="ltr">"a set of programs that control the hardware and act as an interface with applications"</span>')}</${Def}>
          <${P}>${X('Its role in Figure 4.4: an <b>interface or buffer</b> between application software and hardware.', 'دوره في رسمة 4.4: <b>interface أو buffer</b> بين الـ application software والـ hardware.')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('Our analogy: you order from the waiter. You do not walk into the kitchen and turn on the oven.', 'تشبيه من عندنا: إنت بتطلب من الجرسون. مش بتدخل المطبخ وتولّع الفرن بنفسك.')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('And I bring the food back. My arrows go <b>both ways</b>.', 'وأنا اللي برجعلك بالأكل. الأسهم بتاعتي <b>في الاتجاهين</b>.')}</${Talk}>`, t('The operating system', 'الـ operating system')),

        page(html`<${Fig} name="is-os-layers" head=${t('Figure 4.4: the diagram the exam asks for', 'رسمة 4.4 اللي بتيجي في الامتحان')} />`),

        page(html`
          <${H2}>${t('Same idea, two more pictures', 'نفس الفكرة في رسمتين كمان')}</${H2}>
          ${S('One slide draws <b>stacked layers</b>: users, application software, system software, hardware. Another draws <b>rings</b>:', 'سلايد راسمها <b>طبقات فوق بعض</b>: المستخدمين، ثم الـ application، ثم الـ system، ثم الـ hardware. وسلايد تاني راسمها <b>دواير</b>:')}
          <${Rings} />
          <${Box} kind="brain">${S('In the rings, can the user touch the hardware without crossing the operating system?', 'في الدواير دي، ينفع المستخدم يوصل للـ hardware من غير ما يعدّي على الـ OS؟')}</${Box}>
          <${Grow} />
          <${Reveal} id="r-ring"><${Hand}>${t('No. Every road in goes through the applications and the OS.', 'لأ. أي طريق لجوه لازم يعدّي على البرامج والـ OS.')}</${Hand}></${Reveal}>`),

        page(html`
          <${H2}>${t('The kernel: the heart', 'الـ kernel: القلب')}</${H2}>
          <${Def}>${X('<b>Kernel:</b> <b>ties all components of the OS together</b> and <b>regulates other programs</b>. It is the heart of the operating system and controls its <b>most critical processes</b>.', 'الـ <b>kernel</b>: <b>بيربط كل أجزاء الـ OS ببعض</b> و <b>بينظم البرامج التانية</b>. هو قلب الـ OS، وبيتحكم في <b>أهم عملياته</b>.')}</${Def}>
          <${Box} kind="exam">${mq('q-ker', /heart of the operating/)}</${Box}>`),

        page(html`
          <${H1}>${t('Eight activities', 'الأنشطة التمانية')}</${H1}>
          ${S('Asked for <b>5 marks</b> in 2024/25. The names are what matters:', 'جت <b>بخمس درجات</b> في <bdi dir="ltr">2024/25</bdi>. المهم الأسماء، فاحفظها بالإنجليزي:')}
          <${OL} ltr=${true} items=${['Control common computer <b>hardware functions</b>', 'Provide a <b>user interface</b> and input/output management', 'Provide a degree of <b>hardware independence</b>', 'Manage system <b>memory</b>', 'Manage <b>processing tasks</b>', 'Provide <b>networking</b> capability', 'Control <b>access</b> to system resources', 'Manage <b>files</b>']} />
          <${Hand}>${t('Our trick, 8 words: Hardware, User, Independence, Memory, Tasks, Network, Access, Files.', 'حيلة من عندنا، تمن كلمات: الجهاز، الواجهة، الاستقلال، الذاكرة، المهام، الشبكة، الدخول، الملفات.')}</${Hand}>
          <${Grow} />
          <${Box} kind="relax">${S('The newer slide says <b>perform</b> instead of "control" in number 1, and older slides swap 3 and 4. The order does not matter in an answer.', 'السلايد الأحدث كاتب <b>perform</b> بدل control في الأول، والقديم مبدّل 3 و 4. الترتيب مش هيفرق في الإجابة.')}</${Box}>`, t('The eight activities', 'الأنشطة التمانية')),

        page(html`<${Fig} name="is-os-hub" head=${t('The OS in the centre', 'الـ OS في النص')} />`),

        page(html`
          <${H2}>${t('Which activity is it? (scenes: ours)', 'ده أنهي نشاط؟ (مواقف من عندنا)')}</${H2}>
          <${ActGame} />`),

        page(html`
          <${H2}>${t('Activity 1: hardware functions', 'النشاط 1: وظايف الـ hardware')}</${H2}>
          ${S('The <b>four</b> common hardware functions:', 'الوظايف المشتركة <b>أربعة</b>:')}
          <${OL} items=${A ? ['ياخد <b>input</b> من الكيبورد أو أي جهاز إدخال تاني', '<b>يجيب</b> داتا من الـ disks', '<b>يخزّن</b> داتا على الـ disks', '<b>يعرض</b> المعلومات على الشاشة أو الطابعة'] : ['<b>get input</b> from the keyboard or some other input device', '<b>retrieve</b> data from disks', '<b>store</b> data on disks', '<b>display</b> information on a monitor or printer']} />
          <${H2}>${t('Activity 2: the user interface', 'النشاط 2: الـ user interface')}</${H2}>
          <${Def}>${X('<b>User interface:</b> allows individuals to <b>access and command</b> the computer system.', 'الـ <b>user interface</b>: بتخلي الشخص <b>يوصل للكمبيوتر ويديله أوامر</b>.')}</${Def}>
          <${Two} a=${[L('Command-based'), t('Uses <b>text commands</b> to perform basic activities. Example: Command Prompt, MS-DOS.', 'بتكتب <b>أوامر نصية</b> لحاجات أساسية. زي الـ Command Prompt و MS-DOS.')]} b=${[L('GUI'), t('Graphical user interface: uses <b>icons and menus</b>. Example: a Windows folder window.', 'واجهة رسومية: <b>أيقونات وقوايم</b> على الشاشة. زي نافذة فولدر في Windows.')]} />`, t('Activities 1 and 2', 'النشاط 1 و 2')),

        page(html`<${Fig} name="is-two-faces" head=${t('Same job, two interfaces', 'نفس الشغلانة بواجهتين')} />`),

        page(html`
          <${H2}>${t('Sheet 3 wants five interfaces', 'الشيت عايز خمس واجهات')}</${H2}>
          ${S('The slides teach only <b>two</b>. Complete the answer with three more:', 'السلايدات فيها <b>اتنين</b> بس. كمّل الإجابة بتلاتة:')}
          <${TB} cols="132px 1fr" rows=${[[L('Command-based'), t('text commands', 'أوامر نصية')], [L('GUI'), t('icons and menus', 'أيقونات وقوايم')], [L('Speech (voice)'), t('you speak the commands', 'بتتكلم بصوتك')], [L('Touch'), t('you touch the screen', 'بتلمس الشاشة')], [L('Sight'), t('it acts depending on where you look', 'بيتصرف حسب عينك بتبص فين')]]} />
          <${Grow} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-gui', /opening a menu and clicking/)}</${Box}>`),

        page(html`
          <${H1}>${t('Activity 4: memory', 'النشاط 4: الـ memory')}</${H1}>
          <${Def}>${X('<b>Memory management:</b> control how memory is <b>accessed</b> and <b>maximize available memory and storage</b>.', 'الـ <b>memory management</b>: يتحكم في <b>الوصول</b> للـ memory و <b>يستغل المساحة المتاحة لأقصى حد</b>.')}</${Def}>
          <${Def}>${X('<b>Virtual memory:</b> <b>swapping</b> parts of programs and data between <b>memory and magnetic disks</b>.', 'الـ <b>virtual memory</b>: <b>تبديل</b> أجزاء من البرامج والداتا بين الـ <b>memory والـ magnetic disks</b>.')}</${Def}>
          ${S('These are the words of Exam 2024/25. The newer class slide calls the swapping <b>paging</b>. The OS uses part of the disk <b>as if it were extra RAM</b>: needed parts stay in RAM, the others wait on the disk and are swapped in when needed.', 'ده نص امتحان <bdi dir="ltr">2024/25</bdi>، والسلايد الأحدث بتسمي التبديل ده <b>paging</b>. الـ OS بيعامل حتة من الـ disk <b>كأنها RAM زيادة</b>: اللي محتاجينه يفضل في الـ RAM، والباقي يستنى على الـ disk لحد ما نحتاجه.')}
          <${Grow} />
          <${Hand}>${t('Our analogy: your desk is the RAM, the shelf is the disk. The desk is small, so books you are not reading go back to the shelf.', 'تشبيه من عندنا: المكتب هو الـ RAM، والرف هو الـ disk. المكتب صغير، فالكتاب اللي مش بتقراه يرجع الرف.')}</${Hand}>`, t('Memory', 'الـ memory')),

        page(html`<${Fig} name="is-virtual-memory" head=${t('RAM 4 GB, programs 6 GB. Go.', 'الـ RAM أربعة GB والبرامج ستة')} />`),

        page(html`
          <${H2}>${t('Do the sum', 'احسبها')}</${H2}>
          <${TB} cols="1fr 90px" rows=${[[t('Open programs need', 'البرامج المفتوحة محتاجة'), L('6 GB')], [t('RAM', 'الـ RAM'), L('4 GB')], [t('At least this waits on the disk', 'أقل حاجة تستنى على الـ disk'), L('6 − 4 = 2 GB')]]} />
          <${Two} a=${[t('The advantage', 'الميزة'), t('Run <b>more or larger programs</b> than RAM alone allows.', 'تشغّل <b>برامج أكتر أو أكبر</b> من حجم الـ RAM.')]} b=${[t('The price ‡', 'التمن ‡'), t('The disk is <b>much slower</b>. Too much swapping makes the computer slow.', 'الـ disk <b>أبطأ بكتير</b>. التبديل الزيادة بيبطّأ الجهاز.')]} />
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-vm', /adding more RAM chips/)}</${Box}>`),

        examP('q-vm', /Swapping parts of programs/),
        page(html`
          <${H1}>${t('Activity 3: any hardware, please', 'النشاط 3: أي hardware يمشي')}</${H1}>
          <${Def}>${X('<b>Hardware independence:</b> the ability of a software program to run on <b>any platform</b>, <b>without concern for the specific underlying hardware</b>.', 'الـ <b>hardware independence</b>: قدرة البرنامج يشتغل على <b>أي platform</b> <b>من غير ما يشغل باله بالـ hardware اللي تحته</b>.')}</${Def}>
          <${Def}>${X('<b>Application program interface (API):</b> allows applications to <b>make use of the operating system</b>.', 'الـ <b>API</b> (اختصار application program interface): بيخلي البرامج <b>تستخدم الـ operating system</b>.')}</${Def}>
          ${S('Fuller: a <b>set of programming instructions and standards</b> that enable one software program to <b>access and use the services</b> of another software program.', 'تعريف أكمل: <b>تعليمات ومعايير برمجية</b> بتخلي برنامج <b>يوصل لخدمات</b> برنامج تاني ويستخدمها.')}
          ${S('<b>Purpose:</b> the program asks the OS to save a file and the OS handles the disk. So the programmer does not write separate code for every kind of disk or printer ‡.', '<b>الفايدة:</b> البرنامج يقول للـ OS احفظ الملف، والـ OS يتصرف مع الـ disk. فالمبرمج مش محتاج كود لكل نوع disk أو طابعة ‡.')}
          <${Grow} />
          <${Hand}>${t('Our analogy: the menu in a restaurant. You order by name; how it is cooked is not your problem.', 'تشبيه من عندنا: المنيو في المطعم. بتطلب بالاسم، وطريقة الطبخ مش مشكلتك.')}</${Hand}>`, t('API', 'الـ API')),

        page(html`<${Fig} name="is-api-link" head=${t('Figure 4.6: change the bottom, look at the top', 'رسمة 4.6: غيّر تحت وبص فوق')} />`),
        page(html`
          <${Box} kind="watch">${S('The API stands between the <b>application and the OS</b>. <b>Not</b> between the OS and the hardware.', 'الـ API بين <b>البرنامج والـ OS</b>. <b>مش</b> بين الـ OS والـ hardware.')}</${Box}>
          <${Box} kind="exam">${mq('q-api', /requesting services through/)}</${Box}>`),

        page(html`
          <${H1}>${t('Activity 5: many jobs at once', 'النشاط 5: شغل كتير مع بعض')}</${H1}>
          ${S('Task management aims to <b>increase the amount of processing</b> that can be accomplished in a given amount of time.', 'إدارة المهام هدفها <b>تزود كمية الشغل</b> اللي بتخلص في نفس الوقت.')}
          <${TB} cols="112px 1fr" rows=${[[L('Multitasking'), t('more than one <b>program</b> running at the same time', 'أكتر من <b>برنامج</b> شغال في نفس الوقت')], [L('Time-sharing (multi-user)'), t('more than one <b>person</b> using a computer system at the same time', 'أكتر من <b>شخص</b> على نفس الكمبيوتر في نفس الوقت')], [L('Multi-<br>processing'), t('supports running a program on <b>more than one CPU</b>', 'تشغيل البرنامج على <b>أكتر من CPU</b>')], [L('Scalability'), t('handle an <b>increasing number of concurrent users smoothly</b>', 'يستحمل <b>عدد مستخدمين بيزيد</b> من غير مشاكل')]]} />
          <${Grow} />
          <${Hand}>${t('One word each: programs, persons, CPUs, growth.', 'كلمة لكل واحد: برامج، أشخاص، معالجات، زيادة.')}</${Hand}>
          <${Box} kind="relax">${S('Lecture 4 defines multiprocessing as executing <b>two or more instructions</b> at the same time. Both wordings are correct.', 'المحاضرة 4 معرّفة الـ multiprocessing إنه تنفيذ <b>تعليمتين أو أكتر</b> في نفس اللحظة. الصيغتين صح.')}</${Box}>`, t('Processing tasks', 'الـ processing tasks')),

        page(html`<${Fig} name="is-task-words" head=${t('Who is multiplied?', 'مين اللي بقى كتير؟')} />`),

        page(html`
          <${H2}>${t('Sheet 3 wants five approaches', 'الشيت عايز خمس أساليب')}</${H2}>
          ${S('The slides teach the first <b>three</b>. Two more complete the answer:', 'السلايدات فيها أول <b>تلاتة</b>. واتنين كمان يكمّلوا الإجابة:')}
          <${TB} cols="132px 1fr" rows=${[[L('Multiuser (time-sharing)'), t('more than one <b>person</b>', 'أكتر من <b>شخص</b>')], [L('Multiprocessing'), t('more than one <b>CPU</b>', 'أكتر من <b>CPU</b>')], [L('Multitasking'), t('more than one <b>program</b>', 'أكتر من <b>برنامج</b>')], [L('Multithreading'), t('different threads (parts) of <b>one program</b> run concurrently', 'أجزاء من <b>نفس البرنامج</b> شغالة مع بعض')], [L('Real time'), t('the system responds to input <b>instantly</b>', 'النظام بيرد على الـ input <b>فورًا</b>')]]} />
          <${Grow} />
          <${Talk} who="proc">${X('Three of me, one program. Multitasking?', 'فيه تلاتة مني شغالين جوه برنامج واحد. دي multitasking؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('No. One program, many parts: <b>multithreading</b>.', 'لأ. برنامج واحد وأجزاء كتير: دي <b>multithreading</b>.')}</${Talk}>
          <${Box} kind="watch">${S('Scalability is an <b>ability</b>, not one of the five.', 'الـ scalability <b>قدرة</b> في النظام، مش من الخمس أساليب.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil" title=${t('Who is who?', 'مين فيهم؟')}>${S('Tap a name, then its scene (scenes: ours).', 'دوس على الاسم وبعدها على موقفه (المواقف من عندنا).')}</${Box}>
          <${Match} id="m1" left=${['Multitasking', 'Time-sharing', 'Multiprocessing', 'Scalability', 'Real time']} right=${A ? ['مستخدمين الموقع زادوا جدًا، ولسه ماشي كويس', 'رد فوري على الـ input', 'أغاني وكتابة على جهازك مع بعض', 'برنامج واحد على كذا CPU', 'تلاتين موظف على نفس الكمبيوتر'] : ['The site grows to 10,000 users and stays smooth', 'An instant answer to every input', 'Music and writing on your computer together', 'One program on four CPUs', 'Thirty employees on one computer system']} answer=${[2, 4, 3, 0, 1]} />`),

        examP('q-mt', /seemingly simultaneous/),

        page(html`
          <${H1}>${t('Activities 6, 7 and 8', 'النشاط 6 و 7 و 8')}</${H1}>
          <${Def}>${X('<b>6. Networking capability:</b> features that aid users in <b>connecting to a computer network</b>: computers send and receive data and <b>share computing resources</b>.', 'السادس، الـ <b>networking</b>: خصايص بتساعد المستخدم <b>يتصل بشبكة</b>، فالأجهزة تبعت وتستقبل داتا و <b>تشارك الموارد</b>.')}</${Def}>
          <${Def}>${X('<b>7. Access to system resources:</b> protection against <b>unauthorized access</b>, by <b>logons and passwords</b>.', 'السابع، الـ <b>access control</b>: حماية من <b>أي حد مش مصرح له</b>، بالـ <b>logon والـ password</b>.')}</${Def}>
          <${Def}>${X('<b>8. File management:</b> ensures that files in <b>secondary storage</b> are (a) <b>available when needed</b> and (b) <b>protected</b> from access by unauthorized users.', 'التامن، الـ <b>file management</b>: الملفات في الـ <b>secondary storage</b> تبقى (a) <b>موجودة وقت ما تحتاجها</b> و (b) <b>محمية</b> من اللي مش مصرح له.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('Do not mix them. 7: <b>who may use the system</b>. 8: <b>the files on the disk</b>.', 'ماتخلطش. السابع: <b>مين يدخل على الجهاز</b>. التامن: <b>الملفات اللي على الـ disk</b>.')}</${Box}>`, t('Activities 6 to 8', 'النشاط 6 لـ 8')),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-file', /File management ensures/)}<${Gap} h=${10} />${pq('p-hi', /ability of a software program to run/)}</${Box}>`),

        page(html`
          <${H1}>${t('Microsoft, then and now', 'أنظمة Microsoft زمان ودلوقتي')}</${H1}>
          <${TB} cols="118px 1fr" rows=${[[L('PC-DOS, MS-DOS'), t('the old ones: early, <b>command-driven</b>', 'القديمة، <b>بأوامر مكتوبة</b>')], [L('Windows XP'), t('greatly improved <b>stability and security</b> over previous versions', '<b>أثبت وأأمن</b> بكتير من اللي قبله')], [L('XP N'), t('for the <b>European market</b>', 'نسخة <b>السوق الأوروبي</b>')], [L('XP Professional X64'), t('for computers with newer <b>64-bit</b> capabilities', 'لأجهزة الـ <b><bdi dir="ltr">64-bit</bdi></b>')], [L('XP Media Center Edition'), t('additional <b>multimedia</b> features', 'خصايص <b>multimedia</b> زيادة')], [L('Vista'), t('came after XP', 'جه بعد XP')], [L('Windows 11, 22H2'), t('"latest version" on the slide; newer releases came later ‡', 'الأحدث حسب السلايد، ونزل بعده إصدارات أحدث ‡')]]} />
          <${Grow} />
          <${Hand}>${t('N is the one for Europe. X64 is the one with 64.', 'نسخة أوروبا هي N. ونسخة الـ 64 رقمها في اسمها.')}</${Hand}>`, t('Current operating systems', 'أنظمة التشغيل الحالية')),

        page(html`
          <${H2}>${t('Apple', 'أنظمة Apple')}</${H2}>
          ${S('Often provide <b>cutting-edge tools in graphics and music</b> not available from Microsoft. Mac OS X versions:', 'غالبًا فيها <b>أدوات متطورة في الجرافيك والموسيقى</b> مش موجودة عند Microsoft. إصدارات Mac OS X:')}
          <${TB} cols="118px 1fr" rows=${[[L('Jaguar'), L('OS X.2')], [L('Panther'), L('OS X.3')], [L('Tiger'), t('OS X.4: support for <b>64-bit</b> computing, <b>Dashboard</b>, <b>Spotlight</b>', 'رقمه <bdi dir="ltr">OS X.4</bdi>، وفيه دعم <bdi dir="ltr">64-bit</bdi> و Dashboard و Spotlight')], [L('Monterey'), t('Mac OS 12: "the latest" on the slide; newer ones exist now ‡', 'رقمه <bdi dir="ltr">Mac OS 12</bdi>، الأحدث حسب السلايد، ودلوقتي فيه أحدث ‡')]]} />
          <${H2}>${t('Linux in four facts', 'الـ Linux في أربع معلومات')}</${H2}>
          <${OL} items=${A ? ['عمله <b>Linus Torvalds سنة 1991</b>', 'مصدره مفتوح <b>(open source)</b>', 'هو <b>الـ kernel بس</b>', 'الـ <b>distributions</b> بتضيف خصايص وبرامج عشان يبقى <b>نظام كامل</b>'] : ['developed by <b>Linus Torvalds in 1991</b>', 'an <b>open-source</b> product', '<b>only the kernel</b> of an OS', '<b>distributions</b> add capabilities and applications that form a <b>complete OS</b>']} />`),

        page(html`
          <${Interview} title=${t('An interview with Linux', 'حوار مع Linux')} sub=${t('(we invented the talk, not the facts)', '(الحوار من عندنا، والمعلومات من المحاضرة)')} lines=${A ? [
            ['إحنا', 'بيقولوا عليك operating system كامل.'], ['هو', 'لوحدي أنا <b>kernel بس</b>. القلب من غير جسم.'],
            ['إحنا', 'ومين بيديك الجسم؟'], ['هو', 'الـ <b>distributions</b>، زي Red Hat Linux و Caldera Open Linux.'],
            ['إحنا', 'السلايد كاتب إن Kali هو أحدث إصدار منك.'], ['هو', 'الصح إن Kali <b>واحد من الـ distributions</b>، مش إصدار مني ‡.'],
            ['إحنا', 'بتشتغل فين؟'], ['هو', 'في <b>التلات spheres</b>. الوحيد في الجدول اللي يقدر يقول كده.']
          ] : [
            ['Us', 'People say you are a complete operating system.'], ['Linux', 'Alone I am <b>only the kernel</b>. A heart without a body.'],
            ['Us', 'Who gives you the body?'], ['Linux', 'The <b>distributions</b>: Red Hat Linux, Caldera Open Linux.'],
            ['Us', 'The slide says "Kali Linux 2022.2: latest version of Linux".'], ['Linux', 'Kali is one <b>distribution</b>, not a version of me ‡.'],
            ['Us', 'Where do you work?'], ['Linux', 'In <b>all three spheres</b>. Nobody else in the table can say that.']
          ]} />
          <${Grow} />
          <${Hand}>${t('1991, open source, kernel only, all three spheres.', 'سنة 1991، ومصدره مفتوح، و kernel بس، وفي التلات spheres.')}</${Hand}>`),
        page(html`
          <${H1}>${t('Table 4.2: who works where?', 'جدول 4.2: مين بيشتغل فين؟')}</${H1}>
          <${TB} ltr=${true} cols="1fr 1fr 1fr" head=${true} rows=${[['Personal', 'Workgroup', 'Enterprise'], ['Microsoft Windows', 'Microsoft Windows Server', 'Microsoft Windows Server'], ['Mac OS X, iOS', 'Mac OS X Server', '(none)'], ['<b>Linux</b>', '<b>Linux</b>', '<b>Linux</b>'], ['Google Android, Chrome OS', 'UNIX', 'UNIX'], ['HP webOS', 'IBM i and z/OS', 'IBM i and z/OS'], ['(none)', 'HP-UX', 'HP-UX']]} />
          <${Grow} />
          <${Box} kind="watch">${S('Windows does not cover all three: outside the personal sphere it is <b>another product</b>, Windows Server.', 'الـ Windows مش في التلاتة: بره الـ personal بيبقى <b>منتج تاني</b> اسمه Windows Server.')}</${Box}>
          <${Hand}>${t('Read across the Linux row. That is the exam question.', 'اقرا صف Linux بالعرض. هو ده سؤال الامتحان.')}</${Hand}>`, t('Table 4.2', 'جدول 4.2')),

        page(html`<${Fig} name="is-os-table42" head=${t('Light all three columns', 'نوّر التلات أعمدة')} />`),
        page(html`
          <${Box} kind="exam">${mq('q-lin1', /three spheres of influence is/)}</${Box}>
          <${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${pq('p-lin', /Linux by itself/)}</${Box}>`),

        page(html`
          <${H2}>${t('The three lists on the slides', 'التلات قوايم اللي في السلايدات')}</${H2}>
          ${S('<b>Workgroup operating systems (5):</b>', '<b>قايمة الـ workgroup (خمسة):</b>')}
          <${TB} ltr=${true} cols="1fr" rows=${[['Windows Server, UNIX, NetWare, Red Hat Linux, Mac OS X Server']]} />
          ${S('<b>Enterprise operating systems (4):</b>', '<b>قايمة الـ enterprise (أربعة):</b>')}
          <${TB} cols="78px 1fr" rows=${[[L('z/OS'), t('IBM\'s first <b>64-bit</b> enterprise OS', 'أول نظام <bdi dir="ltr">64-bit</bdi> للمؤسسات من IBM')], [L('MPE/iX'), t('in the list, no details', 'في القايمة من غير تفاصيل')], [L('HP-UX'), t('a robust <b>UNIX-based</b> OS from Hewlett-Packard', 'نظام قوي <b>مبني على UNIX</b> من Hewlett-Packard')], [L('Linux'), t('again!', 'موجود هنا برضه!')]]} />
          ${S('<b>Small, embedded, special-purpose devices (3):</b>', '<b>الأجهزة الصغيرة والـ embedded والمخصصة (تلاتة):</b>')}
          <${TB} ltr=${true} cols="1fr" rows=${[['Palm OS, Windows Embedded, Windows Mobile']]} />
          <${Grow} />
          <${Hand}>${t('z/OS and HP-UX are also workgroup in Table 4.2, but never personal.', 'الـ z/OS والـ HP-UX في عمود الـ workgroup كمان، بس عمرهم ما كانوا personal.')}</${Hand}>`),

        page(html`
          <${H2}>${t('A computer hidden inside', 'كمبيوتر مستخبي جوه')}</${H2}>
          <${Def}>${X('<b>Embedded system:</b> a computer system, with some sort of processor, <b>implanted in another device and dedicated to controlling it</b>.', 'الـ <b>embedded system</b>: كمبيوتر بالـ hardware والـ software بتوعه، محطوط <b>جوه جهاز تاني ومخصص للتحكم فيه</b>.')}</${Def}>
          ${S('Sheet 3 asks for three examples. Choose from:', 'الشيت طالب تلات أمثلة. اختار من دول:')}
          <${UL} items=${A ? ['ساعة ديجيتال', 'كاميرا ديجيتال', 'آلة حاسبة', 'غسالة', 'وحدة التحكم في موتور العربية'] : ['a digital watch', 'a digital camera', 'a calculator', 'a washing machine', 'the engine controller of a car']} />
          <${Grow} />
          <${Talk} who="cust">${X('My washing machine has an operating system?', 'يعني الغسالة بتاعتي جواها كمبيوتر؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('There is a small computer in there. You see buttons, not me.', 'أيوه، كمبيوتر صغير. إنت شايف الزراير، مش شايفني.')}</${Talk}>
          <${Hand}>${t('The slide\'s photo shows a handheld (pocket) computer.', 'صورة السلايد جهاز صغير بيتمسك في الإيد.')}</${Hand}>`),

        page(html`
          <${Def}>${X('<b>Virtual server</b>: <b>simulates a computer\'s hardware architecture in software</b>, so a single server can run several operating systems.', 'الـ <b>virtual server</b>: سيرفر <b>بيقلد الـ hardware بالـ software</b>، فسيرفر واحد يشغّل كذا operating system.')}</${Def}>
          <${Box} kind="exam">${mq('q-vs', /server simulates/)}</${Box}>`),

        page(html`
          <${H1}>${t('Utility programs: the repair crew', 'الـ utility programs: فريق الصيانة')}</${H1}>
          <${Def}>${X('<b>Utility program:</b> a program that helps to <b>perform maintenance or correct problems</b> with a computer system.', 'الـ <b>utility program</b>: برنامج بيساعد في <b>صيانة الجهاز أو تصليح مشاكله</b>.')}</${Def}>
          ${S('<b>Seven types</b> (4 marks in 2025/26, with an example for each):', '<b>سبع أنواع</b> (4 درجات في <bdi dir="ltr">2025/26</bdi>، ومثال لكل نوع):')}
          <${OL} ltr=${true} items=${['<b>Hardware</b> utilities', '<b>Virus-detection and recovery</b> utilities', '<b>File-compression</b> utilities', '<b>Spam and pop-up blocker</b> utilities', '<b>Network and Internet</b> utilities', '<b>Server and mainframe</b> utilities', '<b>Other</b> utilities']} />
          <${Grow} />
          <${Hand}>${t('Our story: check the disk, kill the virus, squeeze the file, block the ads, test the network, watch the server, and the rest.', 'حكاية من عندنا: افحص الـ disk، وموّت الفيروس، واضغط الملف، وامنع الإعلانات، وجرّب الشبكة، وراقب السيرفر، والباقي.')}</${Hand}>`, t('Utility programs', 'الـ utility programs')),

        page(html`
          <${Box} kind="pencil" title=${t('An example for each type', 'مثال لكل نوع')}>${S('Tap the type, then its example.', 'دوس على النوع وبعدها على مثاله.')}</${Box}>
          <${Match} id="m2" left=${['Hardware', 'Virus-detection and recovery', 'File-compression', 'Spam and pop-up blocker', 'Network and Internet', 'Server and mainframe', 'Other']} right=${['<code>ping</code> command ‡', 'Screen reader ‡', 'Disk checking tool ‡', 'WinZip ‡', 'Reports the status of a job', 'Antivirus software', 'Blocker in a browser ‡'].map(L)} answer=${[2, 5, 3, 6, 0, 4, 1]} />`),

        page(html`
          <${H2}>${t('"Other" is not a joke', 'النوع السابع مش هزار')}</${H2}>
          ${S('<b>Other utilities</b> do four jobs:', 'الـ <b>other utilities</b> بتعمل أربع حاجات:')}
          <${OL} items=${A ? ['تدير وتحمي <b>مستندات الشركة</b>', 'تساعد <b>ضعاف البصر</b> يستخدموا الإنترنت', '<b>تراقب الموظفين</b>', '<b>تدوّر على الملفات</b> والمستندات'] : ['manage and protect <b>corporate documents</b>', 'help people with <b>visual disabilities</b> use the Internet', '<b>monitor employees</b>', '<b>search for files</b> and documents']} />
          <${H2}>${t('OS or utility? (4 marks, 2022/23)', 'الـ OS ولا الـ utility؟ (4 درجات 2022/23)')}</${H2}>
          <${Two} a=${[L('OS'), t('<b>Runs and manages the whole computer</b> all the time ‡. Example: Windows, Linux.', '<b>بيدير الجهاز كله</b> طول الوقت ‡. زي Windows و Linux.')]} b=${[L('Utility'), t('Does <b>one maintenance or repair job</b> when it is needed ‡. Example: antivirus.', 'بيعمل <b>مهمة صيانة واحدة</b> وقت الحاجة ‡. زي الـ antivirus.')]} />
          <${Grow} />
          <${Box} kind="watch">${S('Start the answer with what they share: <b>both are system software</b>.', 'ابدأ الإجابة باللي بيجمعهم: <b>الاتنين system software</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Table 4.3: nine utilities', 'جدول 4.3: تسع utilities')}</${H2}>
          <${TB} ltr=${true} cols="86px 1fr" rows=${[['Personal', '• compress data so it takes less hard disk space<br>• screen saver<br>• antivirus and antispyware software'], ['Workgroup', '• detailed reports of workgroup computer activity and status of user accounts<br>• manages an uninterruptible power supply to do a controlled shutdown in the event of a loss of power<br>• reports unsuccessful user logon attempts'], ['Enterprise', '• archive contents of a database by copying data from disk to tape<br>• compares the content of one file with another and identifies any differences<br>• reports the status of a particular computer job']]} />
          <${Grow} />
          <${Hand}>${t('Our reading: my computer; accounts and power; databases and jobs.', 'بفهمنا: جهازي، ثم حسابات وكهربا، ثم databases.')}</${Hand}>`),

        examP('q-ut', /perform maintenance or correct/),
        page(html`
          <${H1}>${t('Middleware: the translator', 'الـ middleware: المترجم')}</${H1}>
          <${Def}>${X('<b>Middleware:</b> software that provides <b>messaging services</b> that allow <b>different applications to communicate and exchange data</b>.', 'الـ <b>middleware</b>: برنامج بيقدم <b>خدمات رسايل</b> بتخلي <b>البرامج المختلفة تتواصل وتتبادل الداتا</b>.')}</${Def}>
          <${Def}>${X('The use of middleware is known as <b>enterprise application integration (EAI)</b>. It is implemented when a company <b>acquires different types of information systems</b>.', 'استخدام الـ middleware اسمه <b>enterprise application integration</b> واختصاره EAI. وبنعمله لما الشركة <b>يبقى عندها أنواع مختلفة من الـ information systems</b>.')}</${Def}>
          ${S('It can also be an <b>interface between the Internet and older legacy systems</b>. A legacy system is an old system that the company still uses ‡.', 'وممكن كمان يبقى <b>interface بين الإنترنت والأنظمة القديمة (legacy systems)</b>، يعني أنظمة قديمة الشركة لسه شغالة بيها ‡.')}
          <${Grow} />
          <${Box} kind="brain">${S('A company buys another company. The sales program and the stock program are different. Throw one away, or make them talk?', 'شركة اشترت شركة تانية. برنامج المبيعات غير برنامج المخزن. نرمي واحد، ولا نخليهم يتكلموا؟')}</${Box}>`, t('Middleware', 'الـ middleware')),

        page(html`<${Fig} name="is-middleware" head=${t('Make them talk', 'خليهم يتكلموا')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: the API and Middleware. (our invention)', 'الليلة: الـ API والـ middleware (من خيالنا)')} />
          <${Chat} names=${['API', 'Middleware']} lines=${A ? [
            [0, 'أنا اللي بوصّل. الناس دايمًا بتتلخبط بينا.'], [1, 'إنت بتوصّل <b>مين بمين</b> بالظبط؟'],
            [0, 'البرنامج بالـ <b>operating system</b>. رسمة 4.6.'], [1, 'وأنا بوصّل <b>برامج مختلفة ببعضها</b>.'],
            [0, 'البرامج بتطلب خدمات الـ OS عن طريقي.'], [1, 'وأنا شغلتي <b>خدمات رسايل</b>، وممكن أوصل الإنترنت بنظام قديم.'],
            [0, 'واستخدامي بيدي hardware independence.'], [1, 'واستخدامي اسمه <b>EAI</b>.']
          ] : [
            [0, 'I connect things. People always mix us up.'], [1, 'You connect <b>what to what</b>, exactly?'],
            [0, 'An application to the <b>operating system</b>. See Figure 4.6.'], [1, 'I connect <b>different applications to each other</b>.'],
            [0, 'Applications request OS services through me.'], [1, 'I do <b>messaging services</b>. I can even join the Internet to a legacy system.'],
            [0, 'I give a degree of hardware independence.'], [1, 'And using me is called <b>EAI</b>.']
          ]} />`),

        examP('q-mw', /messaging services/),

        page(html`
          <${Dumb} qa=${A ? [
            ['لو الـ Linux هو kernel بس، إزاي مكتوب في جدول الـ operating systems؟', 'عشان بنستخدمه مع <b>distribution</b> بتكمّله لنظام كامل.'],
            ['هل الـ multitasking معناها البرامج شغالة فعلًا في نفس اللحظة؟', 'على CPU واحد <b>بيبانوا</b> كده بس، لأنه بينقل بينهم بسرعة ‡. نص الامتحان كاتب seemingly simultaneous.'],
            ['الـ database مكتوبة personal، بس الشركات كلها عندها databases!', 'امشي على جدول 4.1: برنامج الـ database تحت الـ personal.'],
            ['الـ antivirus أنا اللي نزّلته بإيدي. ليه مش application؟', 'عشان شغلته <b>الجهاز نفسه</b>. في المحاضرة هو utility، والـ utilities تبع الـ system software.']
          ] : [
            ['If Linux is only a kernel, why is it in the table of operating systems?', 'Because it is used with a <b>distribution</b>, which completes it into an OS.'],
            ['Does multitasking mean the programs really run in the same instant?', 'On one CPU they only <b>seem</b> to: the OS switches very fast ‡. The exam says "seemingly simultaneous".'],
            ['Database is under personal, but big companies have databases!', 'In the exam follow Table 4.1: database software stands in the personal column.'],
            ['I installed the antivirus myself. Why is it not an application?', 'Because it looks after <b>the computer</b>. In the lecture it is a utility, and utilities are system software.']
          ]} />`),

        page(html`
          <${H2}>${t('Exam corner', 'ركن الامتحان')}</${H2}>
          <${Box} kind="exam">${mq('q-lin2', /^is an operating system that can run/)}</${Box}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Written: the operating system', 'مقالي: الـ operating system')}</${H2}>
          <${Box} kind="exam" title="Final 2024/25 (5) · Sheet 3"><p className="hf-p small" dir="ltr">What is the role of the computer operating system? Identify several activities performed by this key piece of software.</p></${Box}>
          <${Reveal} id="w1">${S('<b>Role:</b> programs that control the hardware and act as an interface with applications; a buffer between application software and hardware. Draw <b>Figure 4.4</b>. Then the <b>eight activities</b>.', '<b>الدور:</b> برامج بتتحكم في الـ hardware وبتشتغل interface مع البرامج. ارسم <b>رسمة 4.4</b>، واكتب <b>الأنشطة التمانية</b>.')}</${Reveal}>
          <${Box} kind="exam" title="Summer 2026/27 (5)"><p className="hf-p small" dir="ltr">What is an operating system? Draw a diagram showing its relationship to application software and hardware. Explain three operating system functions.</p></${Box}>
          <${Reveal} id="w2">${S('Definition, the diagram, then any three <b>explained</b>, for example: <b>memory</b> (how it is accessed, maximize it), <b>tasks</b> (multitasking, time-sharing, multiprocessing), <b>files</b> (available and protected).', 'التعريف، والرسمة، وبعدها تلاتة <b>بشرحهم</b>. مثلًا: الـ <b>memory</b> والوصول ليها، والـ <b>tasks</b> بأساليبها، والـ <b>files</b> موجودة ومحمية.')}</${Reveal}>`),

        page(html`
          <${H2}>${t('Written: the differences', 'مقالي: الفروق والأنواع')}</${H2}>
          <${Box} kind="exam" title="Final 2025/26 (4)"><p className="hf-p small" dir="ltr">What is the role of the utility programs in computer system? state types and give an example for each type.</p></${Box}>
          <${Reveal} id="w3">${S('Perform maintenance or correct problems. Then the <b>seven types</b>, each with its example.', 'صيانة الجهاز أو تصليح مشاكله، ثم <b>السبع أنواع</b> بأمثلة.')}</${Reveal}>
          <${Box} kind="exam" title="Final 2023/24 (4)"><p className="hf-p small" dir="ltr">Distinguish between system software and application software.</p></${Box}>
          <${Reveal} id="w4">${S('Controls the hardware, against serves user needs. Add types and examples of each.', 'واحد للـ hardware وواحد للمستخدم، وأنواع وأمثلة الاتنين.')}</${Reveal}>
          <${Box} kind="exam" title="Final 2022/23 (4)"><p className="hf-p small" dir="ltr">What is the difference between operating system and utility programs.</p></${Box}>
          <${Reveal} id="w5">${S('Both are system software. The OS manages the whole computer; a utility does one maintenance job.', 'الاتنين system software. الـ OS بيدير الجهاز كله، والـ utility بيعمل مهمة صيانة واحدة.')}</${Reveal}>`),

        page(html`
          <${H2}>${t('Sheet 3, short answers', 'أسئلة Sheet 3 في كلمتين')}</${H2}>
          ${[['x1', 'Three spheres of influence?', 'Personal, workgroup, enterprise', 'التلاتة: personal ثم workgroup ثم enterprise'], ['x2', 'What is an API? Its purpose?', 'Lets applications make use of the OS; hardware independence', 'بيخلي البرامج تستخدم الـ OS، وبيدي hardware independence'], ['x3', 'What is the kernel?', 'The heart of the OS: ties its components together', 'قلب الـ OS، بيربط أجزاءه ببعض'], ['x4', 'Five user interfaces?', 'Command, GUI, speech ‡, touch ‡, sight ‡', 'أوامر، و GUI، وصوت ‡، ولمس ‡، ونظر ‡'], ['x5', 'Five approaches to task management?', 'Multiuser, multiprocessing, multitasking, multithreading ‡, real time ‡', 'الخمسة: multiuser، و multiprocessing، و multitasking، و multithreading ‡، و real time ‡'], ['x6', 'Embedded system?', 'A computer inside another device, to control it ‡', 'كمبيوتر جوه جهاز تاني بيتحكم فيه ‡'], ['x7', 'Middleware?', 'Messaging services between different applications', 'خدمات رسايل بين البرامج المختلفة']].map(([id, q, e, a]) => html`<div key=${id}><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}><${P} small=${true}>${t(e, a)}</${P}></${Reveal}></div>`)}`),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-doc', /Documentation is the sequence/)}<${Gap} h=${10} />${pq('p-plat', /combination of a hardware/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ programs تعليمات للكمبيوتر، والـ documentation شرح لوظايفها.', 'الـ system software تلات أنواع: OS و utilities و middleware. والـ application بيخدم المستخدم.', 'الـ platform هي الـ hardware مع الـ systems software.', 'النطاقات تلاتة: الـ personal والـ workgroup والـ enterprise.', 'الـ OS واقف buffer بين البرامج والـ hardware، وقلبه الـ <b>kernel</b>، وأنشطته <b>تمانية</b>.', 'الـ <b>API</b> بين البرنامج والـ OS. والـ <b>middleware</b> بين البرامج وبعضها، واستخدامه EAI.', 'الـ multitasking برامج، والـ time-sharing أشخاص، والـ multiprocessing معالجات، والـ scalability زيادة.', 'الـ <b>Linux</b> سنة 1991، و kernel بس، والوحيد في <b>التلات spheres</b>.', 'الـ utilities <b>سبع أنواع</b>، ومع كل نوع مثال.'
          ] : [
            'Programs = sequences of instructions. Documentation = describes the program functions.', 'System software: OS, utilities, middleware. Application software serves user needs.', 'Platform = hardware configuration + systems software.', 'Spheres: personal, workgroup, enterprise.', 'The OS is a buffer between applications and hardware. Its heart is the <b>kernel</b>. It has <b>eight activities</b>.', '<b>API</b>: application to OS. <b>Middleware</b>: application to application (its use = EAI).', 'Multitasking: programs. Time-sharing: persons. Multiprocessing: CPUs. Scalability: growing users.', '<b>Linux</b>: 1991, only the kernel, the only one in <b>all three spheres</b>.', '<b>Seven</b> utility types, each with an example.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('System ready.', 'النظام جاهز.')}</${H1}>
            <${P}>${t('Now run the program called "you" on some questions.', 'دلوقتي شغّل البرنامج اللي اسمه "إنت" على شوية أسئلة.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [6], t: Date.now() } }}>${t('Take the Lecture 6 quiz', 'حل كويز المحاضرة 6')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 6, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 6, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
