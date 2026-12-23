// Head First chapter for Introduction to Computer Science Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Software: basic definitions, the operating system and its seven functions, types of operating systems, booting, utilities, sources of software, personal / workgroup / enterprise
// applications, generations of languages, translators, object-oriented words, bugs, viruses. Every fact comes from the lecture's notes; what is marked "ours" is ours.
(function () {
  const H = window.HF; H.chapters.ics = H.chapters.ics || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-ics7')) {
    const s = document.createElement('style'); s.id = 'hf-css-ics7';
    s.textContent = `
.hfb .hf-ics7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-ics7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-ics7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-ics7-tb > span.k{ font:700 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hfb .hf-ics7-tb.s > span{ padding:3px 6px; font-size:13px; line-height:1.24; }
.hf-ar .hf-ics7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.42; } .hf-ar .hf-ics7-tb.s > span{ line-height:1.32; }
.hfb .hf-ics7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-ics7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-ics7-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-ics7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-ics7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-ics7-two p{ line-height:1.5; }
.hfb .hf-ics7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:c7; }
.hfb .hf-ics7-ol li{ position:relative; padding-left:26px; font-size:14px; line-height:1.34; color:var(--ink); counter-increment:c7; }
.hfb .hf-ics7-ol li::before{ content:counter(c7); position:absolute; left:0; top:0; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-ics7-ol li{ padding-left:0; padding-right:26px; line-height:1.5; } .hf-ar .hf-ics7-ol li::before{ left:auto; right:0; top:1px; }
.hfb .hf-ics7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:8px; background:var(--paper); }
.hfb .hf-ics7-pick{ display:grid; gap:5px; }
.hfb .hf-ics7-pick button{ font:600 14px/1.2 var(--body); min-height:36px; padding:4px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-ics7-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-ics7-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-ics7-pick button b{ display:inline-block; width:22px; color:var(--hf-k); }
.hfb .hf-ics7-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:42px; } .hf-ar .hf-ics7-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-ics7-bal{ display:block; width:250px; max-width:100%; margin:0 auto; } .hfb .hf-ics7-bal text{ font:700 14px var(--body); fill:var(--ink); }
.hfb .hf-ics7-chain{ display:grid; gap:2px; text-align:center; direction:ltr; } .hfb .hf-ics7-chain b{ border:1.6px solid var(--hf-line); border-radius:7px; padding:3px; font:700 14px/1.2 var(--body); color:var(--ink); background:var(--paper); }
.hfb .hf-ics7-chain b.k{ border-color:var(--hf-k); color:var(--hf-k); border-width:2.4px; } .hfb .hf-ics7-chain i{ font:800 14px/1 var(--body); color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // Tap the booting steps in the order they happen
  const STEP = ['BIOS and setup program', 'Power-on-self-test (POST)', 'The operating system loads', 'System configuration', 'System utilities load', 'Users authenticated'], SHOWN = [3, 5, 0, 2, 4, 1];
  function BootOrder() {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot('bootorder', []), full = seq.length === 6, good = full && seq.every((x, i) => x === i);
    return html`<div className="hf-ics7-game hf-in">
      <div className="hf-ics7-pick" dir="ltr">${SHOWN.map(j => { const at = seq.indexOf(j); return html`<button key=${j} className=${full ? (at === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { if (full) return; setSeq(at >= 0 ? seq.filter(x => x !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '·'}</b>${STEP[j]}</button>`; })}</div>
      <p className="hf-ics7-fb">${!full ? (ar ? 'اضغط على الخطوات بالترتيب. لو غلطت اضغط على الخطوة تاني.' : 'Tap the steps in order. Tap a step again to take it back.') : good ? (ar ? 'تمام! الـ BIOS الأول والـ login في الآخر.' : 'Exactly. BIOS first, login last.') : (ar ? 'مش مظبوط. افتكر: الاختبار قبل ما الـ OS يتحمّل، والـ login في الآخر.' : 'Not quite. The test comes before the OS loads, and the login comes last.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSeq([0, 1, 2, 3, 4, 5])}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><button className="hf-btn" disabled=${!seq.length} onClick=${() => setSeq([])}>${ar ? 'امسح' : 'Clear'}</button></div></div>`;
  }
  // Figure 4.1: the balance, the software side is heavier
  const Balance = () => html`<svg className="hf-ics7-bal hf-in" viewBox="0 0 260 118" role="img" aria-label="A balance: the software side is heavier than the hardware side">
    <path d="M130 30V104M104 106H156M50 18L210 42" fill="none" stroke="var(--hf-line)" strokeWidth="3" strokeLinecap="round" /><circle cx="130" cy="30" r="5" fill="var(--hf-line)" />
    <path d="M50 18V44M210 42V68" stroke="var(--hf-line)" strokeWidth="1.6" /><rect x="8" y="44" width="84" height="26" rx="6" fill="var(--paper)" stroke="var(--hf-line)" strokeWidth="1.8" /><rect x="166" y="68" width="88" height="34" rx="6" fill="color-mix(in srgb, var(--hf-k) 25%, var(--paper))" stroke="var(--hf-k)" strokeWidth="2.4" />
    <text x="50" y="62" textAnchor="middle">Hardware</text><text x="210" y="90" textAnchor="middle">Software</text></svg>`;

  H.chapters.ics[7] = {
    title: 'Software: Systems, Applications and Languages', kicker: 'Chapter 7', run: 'software',
    ar: { title: 'الـ Software: أنظمة وتطبيقات ولغات', kicker: 'الفصل 7', run: 'الـ software' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arL = (window.AR && window.AR.ics && window.AR.ics.lectures && window.AR.ics.lectures[7]) || {};
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src)
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${(arL.quiz || [])[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-ics7-ol hf-in">${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      // rows of cells; the first row is the head when head is set, the first column is the key unless plain; ltr for all-English tables
      const TB = ({ cols, rows, head, plain, ltr, s }) => html`<div className=${'hf-ics7-tb hf-in' + (s ? ' s' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 && !plain ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-ics7-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<p className="hf-p small">${X(en, ar)}</p>`;
      const Exam = ({ children }) => html`<${Box} kind="exam">${children}</${Box}>`;
      const L = s => '<bdi dir="ltr">' + s + '</bdi>';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You press the power button. A few seconds later you type a password and open Word. Who did all the work in between?', 'دوست زرار التشغيل، وبعد شوية ثواني كتبت الـ password وفتحت Word. مين اللي عمل كل الشغل اللي في النص؟')}</${Box}>
          <${P} small=${true}>${X('In this chapter you follow software from the first second of booting to the program you write yourself, and the viruses that attack it.', 'في الفصل ده هنمشي مع الـ software من أول ثانية في الـ booting، لحد البرنامج اللي هتكتبه بنفسك، والفيروسات اللي بتهاجمه.')}</${P}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('A fact that is true but is <b>not</b> written in the slides.', 'معلومة صح بس <b>مش</b> مكتوبة في السلايدات.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('Tap the page edges, swipe, or use the arrow keys.', 'اضغط على طرف الصفحة، أو اسحب، أو استخدم الأسهم.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>Software` : html`Chapter seven<br/>Software`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('The Part You Cannot Touch', 'الجزء اللي متقدرش تلمسه')}</${H1}></div>
          <${Talk} who="cpu">${X('I am fast. I am powerful. I am... waiting. What do I do?', 'أنا سريع وقوي و... مستني. أعمل إيه؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Relax, I coordinate everything here: programs, memory, files, and you.', 'اهدا، أنا اللي بنسّق كل حاجة هنا: البرامج والـ memory والملفات وإنت.')}</${Talk}>
          <${P}>${X('You will meet the <b>operating system</b>, the <b>six booting steps</b>, <b>utilities</b>, the kinds of <b>applications</b>, <b>five generations</b> of languages, <b>three translators</b>, and <b>viruses</b>.', 'هتقابل الـ <b>operating system</b>، و <b>خطوات الـ booting الستة</b>، والـ <b>utilities</b>، وأنواع الـ <b>applications</b>، و <b>خمس أجيال</b> لغات، و <b>تلاتة translators</b>، و <b>الفيروسات</b>.')}</${P}>`, t('Basic definitions', 'التعريفات الأساسية')),

        page(html`
          <${H1}>${t('Four words first', 'أربع كلمات الأول')}</${H1}>
          <${TB} cols=${A ? '1fr' : '1fr 1.35fr'} plain=${A} rows=${A ? [['الـ <b>Computer program</b>: سلسلة من <b>التعليمات</b> للكمبيوتر.'], ['الـ <b>Documentation</b>: بتوصف <b>وظايف البرنامج</b>.'], ['الـ <b>Systems software</b>: <b>بينسّق</b> الشغل بين الـ hardware والبرامج.'], ['الـ <b>Applications software</b>: <b>بيساعد المستخدم</b> يحل مشكلة معينة.']] : [['Computer program', 'sequences of <b>instructions for the computer</b>'], ['Documentation', 'describes the <b>program functions</b>'], ['Systems software', '<b>coordinates</b> the activities of hardware and programs'], ['Applications software', '<b>helps users</b> solve particular problems']]} />
          <${P} small=${true}>${X('The summary slide adds: <b>software</b> consists of programs that <b>control the workings of the computer hardware</b>. An <b>application</b> applies the power of the computer to solve problems and perform specific tasks.', 'سلايد الـ Summary بيزوّد: الـ <b>software</b> برامج <b>بتتحكم في شغل الـ hardware</b>. والـ <b>application</b> بيستخدم قوة الكمبيوتر عشان يحل مشاكل ويعمل مهام محددة.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('systems = serves the machine. applications = serves you.', 'الـ systems بيخدم الجهاز، والـ applications بيخدمك إنت')}</${Hand}>`),

        page(html`<${Exam}>${mq('e-helps', /^Helps users solve/)}<${Gap} h=${12} />${mq('e-spread', /^Spreadsheet represents/)}</${Exam}>`),

        page(html`
          <${H2}>${t('Which side is heavier?', 'أنهي كفة أتقل؟')}</${H2}>
          <${Balance} />
          <${P} small=${true}>${X('Since the <b>1950s</b>, businesses have greatly increased their <b>expenditures on software</b> as compared with hardware (Figure 4.1). The table sorts both kinds by <b>sphere of influence</b>.', 'من الـ <b>1950s</b> والشركات بتزوّد جدًا <b>صرفها على الـ software</b> مقارنة بالـ hardware (Figure 4.1). والجدول بيقسم النوعين حسب <b>مين بيستفيد</b>.')}</${P}>
          <${TB} ltr=${true} s=${true} cols="82px 1fr 1fr" head=${true} rows=${[['Sphere', 'Systems', 'Application'], ['Personal', 'PC and workstation operating systems', 'Word processing, spreadsheet, database, graphics'], ['Workgroup', 'Network operating systems', 'Electronic mail, group scheduling, shared work'], ['Enterprise', 'Midrange computer and mainframe operating systems', 'General ledger, order entry, payroll, human resources']]} />`),

        page(html`
          <${H2}>${t('Pencil: S or A?', 'امسك القلم: S ولا A؟')}</${H2}>
          ${S('S = systems software, A = application software.', 'الحروف: S يعني systems، و A يعني application.')}
          <${Sort} id="sa" bins=${[['S', 'Systems'], ['A', 'Application']]} items=${A ? [['بيحسب مرتبات الشركة (payroll)', 1], ['نظام تشغيل الشبكة', 0], ['برنامج <b>word processing</b>', 1], ['نظام تشغيل الـ mainframe', 0], ['جدول مواعيد المجموعة', 1], ['بينسّق بين الـ hardware والبرامج', 0], ['بيساعد المستخدم يحل مشكلة معينة', 1], ['نظام تشغيل الـ <b>PC</b>', 0]] : [['Payroll', 1], ['A network operating system', 0], ['Word processing', 1], ['A mainframe operating system', 0], ['Group scheduling', 1], ['Coordinates hardware and programs', 0], ['Helps users solve particular problems', 1], ['A PC operating system', 0]]} />`),

        page(html`
          <${H1}>${t('Meet the operating system', 'أهلًا بالـ operating system')}</${H1}>
          <${Def}>${X('An <b>operating system (OS)</b> is a set of computer programs that <b>controls the computer hardware</b>.', 'الـ <b>operating system (OS)</b> مجموعة برامج <b>بتتحكم في الـ hardware</b>.')}</${Def}>
          <${H2}>${t('Its seven functions', 'وظايفه السبعة')}</${H2}>
          <${OL} items=${A ? ['يعمل <b>وظايف الـ hardware</b> المشتركة', 'يوفر <b>user interface</b>', 'يوفر <b>hardware independence</b>', 'يدير الـ <b>memory</b>', 'يدير الـ <b>processing</b>', 'يتحكم في <b>الوصول لموارد الجهاز</b>', 'يدير <b>الملفات</b>'] : ['Perform common <b>hardware functions</b>', 'Provide a <b>user interface</b>', 'Provide <b>hardware independence</b>', 'Manage system <b>memory</b>', 'Manage <b>processing</b>', 'Control <b>access</b> to system resources', 'Manage <b>files</b>']} />
          <${Grow} />
          <${P} small=${true}>${X('<b>Common hardware functions</b> are three: accept <b>keyboard input</b>, <b>store data on disks</b>, <b>send data to output devices</b>.', 'والـ <b>common hardware functions</b> تلاتة: ياخد الـ <b>input من الكيبورد</b>، و <b>يخزن على الـ disks</b>، و <b>يبعت لأجهزة الـ output</b>.')}</${P}>`, t('Operating systems', 'الـ operating system')),

        page(html`
          <${H2}>${t('The one in the middle', 'اللي واقف في النص')}</${H2}>
          <div className="hf-ics7-chain hf-in"><b>Users</b><i>↕</i><b>Application software</b><i>↕</i><b className="k">Operating and systems software</b><i>↕</i><b>Hardware</b></div>
          <${P} small=${true}>${X('The OS and other systems software act as an <b>interface or buffer between application software and hardware</b> (Figure 4.2).', 'الـ OS وباقي الـ systems software <b>وسيط (interface أو buffer) بين الـ application والـ hardware</b> (Figure 4.2).')}</${P}>
          <${Grow} />
          <${Talk} who="dev">${X('My application is excellent. Can I skip the OS?', 'البرنامج بتاعي ممتاز. ينفع أستغنى عن الـ OS؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('No. An application <b>never reaches the hardware alone</b>. Phones and media players need me too.', 'لأ. الـ application <b>عمره ما يوصل للـ hardware لوحده</b>. والموبايل ومشغل الميديا محتاجيني برضه.')}</${Talk}>`),

        page(html`<${Exam}>${mq('e-coll', /collection of programs that manage/)}<${Gap} h=${12} />${mq('e-prim', /primary purpose of an operating/)}</${Exam}>`),
        page(html`<${Exam}>${mq('e-without', /can run without an operating/)}<${Gap} h=${12} />${mq('e-mobile', /^Mobile devices/)}</${Exam}>`),

        page(html`
          <${H2}>${t('Files, disks, and what is NOT its job', 'الملفات والـ disk، واللي مش شغله')}</${H2}>
          <${Two} a=${[t('Managing files', 'إدارة الملفات'), t('Create, delete, copy and move files and folders, and <b>back up files</b> on stable storage media.', 'إنشاء ومسح ونسخ ونقل الملفات والفولدرات، وكمان <b>الـ backup</b> على وسيط تخزين ثابت.')]} b=${[t('Disk management', 'إدارة الـ disk'), t('<b>Free space management</b>, <b>storage allocation</b>, <b>disk scheduling</b>.', 'تلاتة: <b>المساحة الفاضية</b>، و <b>توزيع التخزين</b>، و <b>ترتيب طلبات القرص</b>.')]} />
          <${P} small=${true}>${X('Disk management was asked in the exam. It is in the course book (Ch. 5), not in the slides. Learn the three words.', 'الـ disk management جه في الامتحان، وهو في كتاب الكورس (شابتر 5) مش السلايدات. احفظهم بالإنجليزي:<span class="ltr">free space management, storage allocation, disk scheduling</span>')}</${P}>
          <${Grow} />
          <${Box} kind="watch">${S('<b>Removing viruses is not an OS function.</b> Virus detection is a <b>utility program</b>. This trap came in 2025/26 <b>and</b> in 2022/23. And backup is <b>not</b> disk management.', '<b>مسح الفيروسات مش من وظايف الـ OS.</b> ده شغل <b>utility program</b>. الفخ ده جه في <bdi dir="ltr">2025/26</bdi> وفي <bdi dir="ltr">2022/23</bdi>. والـ backup <b>مش</b> من الـ disk management.')}</${Box}>`),

        page(html`<${Exam}>${mq('e-except', /^All of the following are functions/)}<${Gap} h=${10} />${mq('e-files', /manages file creation/)}</${Exam}>`),
        page(html`<${Exam}>${mq('e-disk', /connection with disk management/)}</${Exam}>
          <${Grow} />
          <${Talk} who="disk">${X('Free space, allocation, scheduling. Those are about <b>me</b>. Backup is about your <b>files</b>.', 'المساحة الفاضية والتوزيع والترتيب دول عني <b>أنا</b>. الـ backup ده عن <b>ملفاتك</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('How you talk, how programs talk', 'إنت بتكلمه إزاي، والبرامج بتكلمه إزاي')}</${H1}>
          <${P} small=${true}>${X('<b>User interface</b>, two kinds:', 'الـ <b>User interface</b> نوعين:')}</${P}>
          <${Two} a=${[t('Command-based', 'الـ Command-based'), t('You <b>type commands</b>.', '<b>بتكتب أوامر</b>.')]} b=${['GUI', t('<b>Graphical User Interface</b>: windows, icons and a mouse. Most systems today.', 'اسمه <b>Graphical User Interface</b>: شبابيك وأيقونات وماوس. ومعظم الأنظمة النهارده كده.')]} />
          <${Def}>${X('<b>Hardware independence:</b> the <b>Application Program Interface (API)</b> links application software to the operating system.', 'الـ <b>Hardware independence</b>: الـ <b>API</b> بيربط الـ application software بالـ operating system.<span class="ltr">API = Application Program Interface</span>')}</${Def}>
          <${P} small=${true}>${X('Figure 4.3, top to bottom: application software, API links, operating system, computer system hardware. The programmer writes for the API, not for one particular hardware. ‡', 'ترتيب Figure 4.3 من فوق لتحت: application، وبعده API، وبعده OS، وبعده hardware. فالمبرمج بيكتب للـ API مش لجهاز بعينه. ‡')}</${P}>
          <${Grow} />
          <${Hand}>${t('UI = for users. API = for programs.', 'الـ UI للمستخدم، والـ API للبرامج')}</${Hand}>`, t('Interfaces and memory', 'الـ interface والـ memory')),

        page(html`<${Exam}>${mq('e-cli', /use a command line interface/)}</${Exam}>
          <${Grow} />
          <${Talk} who="dev">${X('When did you last type a command to open a folder?', 'آخر مرة كتبت أمر عشان تفتح فولدر كانت إمتى؟')}</${Talk}>`),

        page(html`
          <${H2}>${t('Managing memory', 'إدارة الـ memory')}</${H2}>
          <${P} small=${true}>${X('It means deciding <b>which</b> program and data sit in memory, and <b>where</b>. The course book: to be executed, a program must be <b>mapped to absolute addresses</b> and loaded into memory.', 'يعني مين يقعد في الـ memory و <b>فين</b>. وكتاب الكورس بيقول إن البرنامج عشان يتنفذ لازم <b>يتربط بـ absolute addresses</b> ويتحمل في الـ memory.')}</${P}>
          <${Exam}>${mq('e-abs', /absolute addresses to programs/)}</${Exam}>`),

        page(html`<${Fig} name="ic-os-request" head=${t('The price of TIBA35, down and back', 'سعر TIBA35: نازل وراجع')} />`),

        page(html`
          <${H1}>${t('One CPU, many jobs', 'واحد processor وشغل كتير')}</${H1}>
          <${Def}>${X('<b>Multitasking:</b> more than one <b>program</b> can run at a time using a single processor.', 'الـ <b>Multitasking</b>: أكتر من <b>برنامج</b> شغالين في نفس الوقت على processor واحد.')}</${Def}>
          <${Def}>${X('<b>Time-sharing:</b> multiple <b>users</b> can share one processor at the same time.', 'الـ <b>Time-sharing</b>: أكتر من <b>مستخدم</b> بيستخدموا موارد processor واحد في نفس الوقت.')}</${Def}>
          <${Def}>${X('<b>Scalability:</b> easy adaptation to <b>more</b> users or tasks.', 'الـ <b>Scalability</b>: النظام بيتكيف بسهولة لما المستخدمين أو المهام <b>تزيد</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true} big=${true}>${t('programs / users / growth', 'برامج / مستخدمين / زيادة')}</${Hand}>`, t('Processing tasks', 'الـ processing')),

        page(html`<${Fig} name="ic-tasking" head=${t('Watch the squares move', 'تابع المربعات')} />`),

        page(html`
          <${H2}>${t('Words that sound the same ‡', 'كلمات شبه بعض ‡')}</${H2}>
          <${TB} cols=${A ? '1fr' : '1fr 1.4fr'} plain=${A} rows=${A ? [['الـ <b>Multithreading</b>: كذا thread من <b>برنامج واحد</b>.'], ['الـ <b>Multiprocessing</b>: <b>أكتر من processor</b>.'], ['الـ <b>Parallel processing</b>: <b>شغلانة واحدة</b> متقسمة على كذا processor.'], ['الـ <b>Co-processing</b>: <b>معالج مساعد</b> لشغل معين.']] : [['Multithreading', 'several threads of <b>one program</b>'], ['Multiprocessing', '<b>more than one</b> processor'], ['Parallel processing', '<b>one job</b> split over several processors'], ['Co-processing', 'special work for a <b>helper</b> processor']]} />
          <${Box} kind="watch">${S('Two finals asked for "more than one program (task) at one time" and did <b>not</b> offer multitasking. The closest offered choice was <b>multiprocessing</b>.', 'في امتحانين سألوا عن أكتر من برنامج في نفس الوقت، و <b>مكانش</b> فيه اختيار multitasking. الأقرب من الموجود كان <b>multiprocessing</b>.')}</${Box}>
          <${Grow} />
          <${Hand}>${t('First look for "multitasking". Not there? Then the closest.', 'دوّر على multitasking الأول. مش موجودة؟ خد الأقرب.')}</${Hand}>`),

        page(html`<${Exam}>${mq('e-multi', /^More than one program can run/)}<${Gap} h=${10} />${mq('e-mp', /work with more than one program/)}</${Exam}>`),

        page(html`
          <${H2}>${t('Who may come in?', 'مين مسموح له يدخل؟')}</${H2}>
          <${P} small=${true}>${X('<b>Access to system resources</b>: (1) protection against <b>unauthorized access</b>, (2) <b>logins and passwords</b>. A <b>firewall</b> does the same job for the network. ‡', 'الـ <b>Access to system resources</b>: حماية من <b>الدخول غير المصرح بيه</b>، و <b>logins و passwords</b>. والـ <b>firewall</b> بيعمل نفس الشغلانة على الشبكة. ‡')}</${P}>
          <${Exam}>${mq('e-fire', /purpose of a firewall/)}</${Exam}>`),

        page(html`
          <${H1}>${t('A system for every size', 'نظام لكل مقاس')}</${H1}>
          <${P} small=${true}>${X('The slides sort operating systems into four columns. Three have their own lists:', 'السلايدات بتقسم الأنظمة على أربع أعمدة، وتلاتة منهم ليهم قايمة:')}</${P}>
          <${TB} ltr=${true} cols="86px 1fr" rows=${[['Personal', 'Windows 98, NT, 2000, ME, XP, MAC OS, MAC OS X, Unix, Solaris, Linux, Red Hat Linux'], ['Workgroup', 'Netware, Windows NT Server 4.0, Windows 2000 Server, Unix, Red Hat Linux, Mac OS X Server'], ['Enterprise', "IBM's OS/390, HP's MPE/iX, IBM's z/OS, Linux"], ['Consumer appliance', 'Windows CE.NET, Mobile Linux, Windows XP Embedded, Handheld PC, Pocket PC, Palm OS']]} />
          <${P} small=${true}>${X('<b>MPE/iX</b> = Multiprogramming Executive with integrated POSIX. The slide spells one name "Mobil Linux". ‡', 'اختصار <b>MPE/iX</b>:<span class="ltr">Multiprogramming Executive with integrated POSIX</span>والسلايد كاتب "Mobil Linux" من غير e. ‡')}</${P}>
          <${Grow} />`, t('Types of operating systems', 'أنواع الـ operating systems')),

        page(html`<${Fig} name="ic-os-columns" head=${t('The full table, one name at a time', 'الجدول كله، اسم اسم')} />`),

        page(html`
          <${H1}>${t('Press the button', 'دوس على الزرار')}</${H1}>
          <${P} small=${true}>${X('The <b>step-by-step booting process</b>. Learn the order.', 'خطوات الـ <b>booting</b>. احفظهم <b>بالترتيب</b>.')}</${P}>
          <${OL} items=${['The BIOS (basic input/output system) and setup program', 'The power-on-self-test (POST)', 'The operating system loads', 'System configuration', 'System utilities load', 'Users authenticated'].map(L)} />
          <${Grow} />
          <${Talk} who="mem">${X('At the start I am empty. Please <b>load</b> me.', 'في الأول أنا فاضية. لازم حد <b>يحمّل</b> الحاجات فيّا.')}</${Talk}>
          <${Def}>${X('<b>Load:</b> to transfer <b>from a storage device to memory</b>.', 'كلمة <b>Load</b>: نقل <b>من storage device للـ memory</b>.')}</${Def}>`, t('Booting', 'الـ booting')),

        page(html`<${Fig} name="ic-boot" head=${t('What enters the memory, step by step', 'إيه اللي بيدخل الـ memory في كل خطوة')} />`),

        page(html`
          <${H2}>${t('Steps 1 and 2: wake up, test', 'الخطوة 1 و 2: صحّي واختبر')}</${H2}>
          <${UL} items=${A ? ['الـ <b>ROM (read only memory)</b>: ذاكرة <b>دايمة ومش بتتغير</b>. وهي اللي بتحمّل الـ BIOS في الـ memory.', 'الـ <b>BIOS</b>: جزء من الـ system software فيه <b>التعليمات اللي الكمبيوتر بيستخدمها عشان يستقبل الـ input والـ output</b>.', 'الـ <b>Setup program</b>: برنامج خاص فيه <b>الإعدادات اللي بتتحكم في الـ hardware</b>. بتدخله وبيانات الـ BIOS ظاهرة.', 'الـ <b>POST</b>: اختبارات على الـ <b>RAM</b> وأجهزة الـ input/output والـ disk drives والـ hard disk. والـ BIOS هو اللي بيعملها.'] : ['<b>ROM (read only memory)</b>: permanent and unchanging memory. It loads the BIOS into memory.', '<b>BIOS</b>: the part of the system software that includes the <b>instructions that the computer uses to accept input and output</b>.', '<b>Setup program</b>: a special program containing <b>settings that control the hardware</b>. Open it while the BIOS information is visible.', '<b>POST</b>: a series of tests on the <b>main memory (RAM), input/output devices, disk drives and the hard disk</b>. The BIOS conducts it.']} />
          <${Grow} />
          <${Talk} who="lens">${X('Problem found? The computer <b>beeps</b> and an <b>error message</b> appears on the monitor.', 'لقيت مشكلة؟ الجهاز <b>بيصفّر</b> و <b>رسالة خطأ</b> بتظهر على الشاشة.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Steps 3 and 4: load, configure', 'الخطوة 3 و 4: حمّل وظبّط')}</${H2}>
          <${UL} items=${A ? ['الـ <b>CMOS</b>: إعداداته بتحدد <b>ندور على الـ OS فين</b>.<span class="ltr">complementary metal oxide semiconductor</span>', 'الـ <b>Kernel</b>: قلب الـ OS ‡. بيتحمّل في الـ memory، والـ OS بيستلم التحكم.', 'الـ <b>Registry</b>: قاعدة بيانات (<b>database</b>) فيها معلومات عن الـ <b>peripherals والـ software</b>.', 'الـ <b>Peripheral</b>: <b>جهاز متوصل</b> بالكمبيوتر.', 'الـ <b>Driver</b>: برنامج (<b>utility program</b>) بيخلي الـ peripheral <b>يشتغل صح</b>.'] : ['<b>CMOS</b> (complementary metal oxide semiconductor): its settings determine <b>where to look for the OS</b>.', '<b>Kernel</b>: the core of the OS ‡. It is loaded into memory, then the OS takes control.', '<b>Registry</b>: a <b>database</b> that stores information about <b>peripherals and software</b>.', '<b>Peripheral</b>: a <b>device connected</b> to a computer.', '<b>Driver</b>: a <b>utility program</b> that makes peripheral devices <b>function properly</b>.']} />
          <${P} small=${true}>${X('In step 4 the system is configured from the registry, and drivers are loaded into memory.', 'في الخطوة 4 النظام بيتظبط من الـ registry، والـ drivers بتتحمّل في الـ memory.')}</${P}>
          <${Grow} />
          <${Hand} red=${true}>${t('peripheral = the device. driver = its program. registry = the list.', 'الـ peripheral جهاز، والـ driver برنامجه، والـ registry الدفتر')}</${Hand}>`),

        page(html`
          <${H2}>${t('Steps 5 and 6: almost there', 'الخطوة 5 و 6: قربنا خلاص')}</${H2}>
          <${P} small=${true}>${X('<b>Step 5, system utilities</b> load into memory: (1) volume control, (2) antivirus software, (3) PC card unplugging utility.', 'الخطوة 5، الـ <b>system utilities</b> بتتحمّل في الـ memory: (1) التحكم في الصوت. (2) الـ antivirus. (3) أداة فصل الـ PC card.')}</${P}>
          <${P} small=${true}>${X('<b>Step 6, authentication</b> or user login: <b>user name and password</b>. Then the <b>user interface starts</b>.', 'الخطوة 6، الـ <b>authentication</b> أو الـ login: <b>اسم المستخدم والـ password</b>. وبعدها الـ <b>user interface بيبدأ</b>.')}</${P}>
          <${Grow} />
          <${Interview} title=${t('Tonight: the BIOS', 'ضيف الليلة: الـ BIOS')} lines=${A ? [['المذيع', 'إنت بتشتغل كام دقيقة في اليوم؟'], ['الـ BIOS', 'ثواني. بصحى الأول، وأختبر الكل، وأدوّر على الـ OS.'], ['المذيع', 'وبعدها؟'], ['الـ BIOS', 'هو بيستلم. أنا مش الـ OS، أنا اللي بلاقيه.']] : [['Host', 'How long do you work each day?'], ['BIOS', 'Seconds. I wake up first, test everyone, then search for the OS.'], ['Host', 'And after that?'], ['BIOS', 'It takes control. I am not the OS. I find it.']]} />`),

        page(html`
          <${H2}>${t('Put the six in order', 'رتّب الستة')}</${H2}>
          <${BootOrder} />`),
        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${Match} id="boot" left=${['BIOS', 'POST', 'CMOS', 'Registry', 'Driver', 'Kernel']} right=${A ? ['قلب الـ OS ‡', 'اختبارات على الـ RAM والأجهزة والأقراص', 'بيخلي الـ peripheral يشتغل صح', 'تعليمات استقبال الـ input والـ output', 'بيحدد ندور على الـ OS فين', 'فيها معلومات عن الـ peripherals والـ software'] : ['the core of the OS ‡', 'tests RAM, devices and disks', 'makes a peripheral function properly', 'instructions to accept input and output', 'settings: where to look for the OS', 'database about peripherals and software']} answer=${[3, 1, 4, 5, 2, 0]} />`),

        page(html`<${Exam}>${mq('e-bios', /includes the instructions that the computer uses/)}<${Gap} h=${10} />${mq('e-reg', /database that stores information/)}</${Exam}>`),
        page(html`<${Exam}>${mq('e-drv', /makes peripheral devices function/)}<${Gap} h=${10} />${mq('e-load', /the Load is used to transfer/)}</${Exam}>`),

        page(html`
          <${H1}>${t('Utility programs', 'الـ Utility programs')}</${H1}>
          <${P} small=${true}>${X('They do support jobs for the computer itself, around the OS. They are <b>not part of its core</b>. ‡', 'بتخدم الجهاز نفسه حوالين الـ OS، و <b>مش جزء من قلبه</b>. ‡')}</${P}>
          <${TB} s=${true} cols="1fr" plain=${true} rows=${A ? [['<b>للفرد (Personal):</b> (1) ضغط البيانات عشان تاخد مساحة أقل. (2) الـ screen saver. (3) اكتشاف الفيروسات.'], ['<b>للمجموعة (Workgroup):</b> (1) تقارير مفصلة عن نشاط الأجهزة وحالة حسابات المستخدمين. (2) قفل الجهاز بأمان عن طريق الـ uninterruptable power source لو الكهربا قطعت. (3) تقرير بمحاولات الـ log-on الفاشلة.'], ['<b>للشركة (Enterprise):</b> (1) أرشفة محتوى database بنسخه من disk لـ tape. (2) مقارنة ملف بملف وإظهار الفروق. (3) تقرير عن حالة job معين.']] : [['<b>Personal:</b> (1) compress data so that it takes less hard disk space, (2) screen saver, (3) virus detection software'], ['<b>Workgroup:</b> (1) detailed reports of workgroup computer activity and status of user accounts, (2) manage an uninterruptable power source for a controlled shutdown if power is lost, (3) report unsuccessful user log-on attempts'], ['<b>Enterprise:</b> (1) archive contents of a database by copying data from disk to tape, (2) compare the content of one file with another and identify differences, (3) report the status of a particular computer job']]} />
          <${Grow} />
          <${Hand}>${t('compress, screen saver, virus detection: the three to keep', 'الضغط والـ screen saver والفيروسات: دول أهم تلاتة')}</${Hand}>`, t('Utility programs', 'الـ utilities')),

        page(html`
          <${H2}>${t('Only in the exams ‡', 'حاجات جت في الامتحان بس ‡')}</${H2}>
          <${TB} s=${true} cols=${A ? '1fr' : '112px 1fr'} plain=${A} rows=${A ? [['الـ <b>Uninstall utility</b>: بيشيل البرنامج <b>بكل ملفاته وإعداداته</b>.'], ['الـ <b>File management</b>: بينسخ وينقل ويمسح ملفات.'], ['الـ <b>Search program</b>: بيدوّر على ملفات.'], ['الـ <b>Disk management</b>: بيهتم بالقرص.'], ['الـ <b>System restore</b>: بيرجّع إعدادات قديمة.']] : [['Uninstall utility', 'removes a program with <b>all its related files and settings</b>'], ['File management', 'copies, moves and deletes files'], ['Search program', 'finds files'], ['Disk management', 'looks after the drive'], ['System restore', 'returns to a previous configuration']]} />
          <${Exam}>${mq('e-core', /part of the operating system's core/)}</${Exam}>`),
        page(html`<${Exam}>${mq('e-unin', /^If you want to remove a program/)}</${Exam}>
          <${Grow} />
          <${Hand}>${t('The 2022/23 paper printed "Uninstall the utility". Same question, same answer.', 'في 2022/23 كتبوها "Uninstall the utility"، ونفس الإجابة')}</${Hand}>`),

        page(html`
          <${H1}>${t('Buy it, change it, or make it', 'تشتريه، ولا تعدّله، ولا تعمله')}</${H1}>
          <${Def}>${X('<b>Proprietary software:</b> a <b>one-of-a-kind</b> program for a specific application.', 'الـ <b>Proprietary software</b>: برنامج <b>فريد من نوعه</b> لتطبيق معين.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>In-house development</b>: الشركة بتعمله <b>لنفسها</b>.', 'الـ <b>Contract software</b>: برنامج proprietary اتعمل <b>لشركة معينة</b>.'] : ['<b>In-house development</b>: software developed by an enterprise <b>for its own use</b>', '<b>Contract software</b>: proprietary software developed <b>for a particular company</b>']} />
          <${Def}>${X('<b>Off-the-shelf software:</b> an <b>existing</b> software program.', 'الـ <b>Off-the-shelf software</b>: برنامج <b>موجود وجاهز</b>.')}</${Def}>
          <${UL} items=${A ? ['الـ <b>Standard package</b>: زي ما هو.', 'الـ <b>Customized</b>: جاهز <b>واتعدّل</b>، جوه الشركة أو بره.'] : ['<b>Standard package</b>: used as it is', '<b>Customized</b>: an off-the-shelf program <b>modified</b>, in-house or externally']} />
          <${Grow} />
          <${Hand} red=${true}>${t('Trap: "customized package" is under off-the-shelf, not under proprietary (Figure 4.6).', 'فخ: الـ customized package تحت الـ off-the-shelf مش الـ proprietary (Figure 4.6)')}</${Hand}>`, t('Types of application software', 'أنواع الـ application software')),

        page(html`<${Fig} name="ic-software-sources" head=${t('Walk down the tree', 'انزل مع الشجرة')} />`),
        page(html`<${Exam}>${mq('e-contract', /^Proprietary software developed for/)}</${Exam}>
          <${Grow} />
          <${Talk} who="mgr">${X('An outside firm wrote it from zero, only for us.', 'شركة من بره كتبته من الصفر، لينا إحنا بس.')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Then it is <b>contract</b> software. If your own people wrote it: <b>in-house</b>.', 'يبقى <b>contract</b>. ولو ناسكم هم اللي كتبوه يبقى <b>in-house</b>.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Software for one person', 'برامج للفرد')}</${H1}>
          <${TB} ltr=${true} s=${true} cols="88px 1fr" head=${true} rows=${[['Type', 'What it does, with examples'], ['Word processing', 'Create, edit and print text documents. Word (Microsoft), WordPerfect (Corel)'], ['Spreadsheet', 'Built-in functions for statistical, financial, logical, database, graphics, and date and time calculations. Excel (Microsoft), Lotus 1-2-3 (Lotus/IBM), Quattro Pro (originally Borland)'], ['Database', 'Store, manipulate and retrieve data. Access and FoxPro (Microsoft), Approach (Lotus/IBM), dBASE (Borland)'], ['On-line services', 'A broad range of information from commercial services. America Online, CompuServe, Prodigy'], ['Graphics', 'Graphs, illustrations and drawings. Illustrator (Adobe), FreeHand (Macromedia)']]} />
          <${Grow} />
          <${P} small=${true}>${X('The slide prints "data and time calculations". It means <b>date and time</b>. ‡', 'السلايد كاتب "data and time"، والمقصود <b>date and time</b> يعني التاريخ والوقت. ‡')}</${P}>`, t('Personal applications', 'برامج الفرد')),

        page(html`
          <${H2}>${t('Which one do you open?', 'تفتح أنهي واحد؟')}</${H2}>
          <${Match} id="open" left=${['Word processing', 'Spreadsheet', 'Database', 'On-line services', 'Graphics']} right=${A ? ['شغل فيه حسابات', 'بروشورات ورسومات وخرايط وعروض', 'خطابات وكروت تهنئة وتقارير وأبحاث', 'أسعار عربيات، وخصومات سفر، ومعلومات عن الشركات والبورصة', 'معلومات اتدخلت مرة، وبيطلع منها تقارير ومستندات'] : ['calculations are required', 'brochures, illustrations, drawings, maps, presentations', 'letters, greeting cards, work reports, term papers', 'prices of cars and trucks, travel discounts, company information, stock market data', 'information entered once, then reports and documents']} answer=${[2, 0, 4, 3, 1]} />`),

        page(html`
          <${H2}>${t('Software suite: a family', 'الـ Software suite: عيلة واحدة')}</${H2}>
          <${P} small=${true}>${X('A <b>collection of powerful programs</b> (word processing, spreadsheet, database, graphics and others), <b>designed to be used together</b>. The <b>commands, icons and procedures are the same</b> in all of them.', '<b>مجموعة برامج قوية</b> (كتابة وجداول و database و graphics وغيرهم)، <b>معمولة تشتغل مع بعض</b>. و <b>الأوامر والأيقونات والخطوات واحدة</b> فيهم كلهم.')}</${P}>
          <${TB} ltr=${true} s=${true} cols="1fr 1fr 1fr" head=${true} rows=${[['Suite', 'Word processing, spreadsheet', 'Presentations, database'], ['Microsoft Office XP', 'Word<br/>Excel', 'PowerPoint<br/>Access'], ['Lotus SmartSuite Millennium Edition', 'WordPro<br/>Lotus 1-2-3', 'Freelance Graphics<br/>Lotus Approach'], ['Corel WordPerfect Office 2002', 'WordPerfect<br/>Quattro Pro', 'Presentations<br/>Paradox'], ['Sun Microsystems', 'Writer<br/>Calc', 'Impress<br/>(no database in the slide)']]} />`),
        page(html`
          <${H1}>${t('Software for the group', 'برامج للمجموعة')}</${H1}>
          <${Def}>${X('<b>Groupware</b> allows individuals to <b>share ideas and coordinate work</b>, thus improving <b>group productivity</b>.', 'الـ <b>Groupware</b> بيخلي الناس <b>تشارك أفكارها وتنسّق شغلها</b>، فـ <b>إنتاجية المجموعة</b> بتزيد.')}</${Def}>
          <${P} small=${true}>${X('<b>Collaborative computing software</b> ranges from simple <b>scheduling and email</b> to <b>web boards and chat rooms</b>.', 'الـ <b>Collaborative computing software</b> من حاجات بسيطة زي <b>المواعيد والإيميل</b> لحد الـ <b>web boards والـ chat rooms</b>.')}</${P}>
          <${H2}>${t('The whole enterprise: ERP', 'وللشركة كلها: ERP')}</${H2}>
          <${P} small=${true}>${X('<b>ERP</b> = enterprise resource planning. The ten selected vendors:', 'اختصار <b>ERP</b> معناه enterprise resource planning. والشركات العشرة في السلايد:')}</${P}>
          <${TB} ltr=${true} plain=${true} cols="1fr 1fr" rows=${[['SAP', 'Oracle'], ['PeopleSoft', 'Dun &amp; Bradstreet'], ['J.D. Edwards', 'Baan'], ['SSA', 'Marcam'], ['QAD', 'Ross Systems']]} />`, t('Workgroup and enterprise', 'المجموعة والشركة')),

        page(html`
          <${H2}>${t('24 jobs of enterprise software', 'للشركة كلها: 24 مثال')}</${H2}>
          <${TB} ltr=${true} s=${true} plain=${true} cols="1fr 1fr" rows=${(lec.notes.find(n => n.table && /enterprise application/.test(n.table[0][0])) || { table: [] }).table.slice(1)} />
          <${Grow} />
          <${Hand}>${t('money, orders, people, stock: it runs the organization', 'فلوس وطلبات وموظفين ومخزون: ده اللي بيشغّل الشركة')}</${Hand}>`),
        page(html`<${Fig} name="ic-supply-chain" head=${t('Integrated supply chain management', 'الـ supply chain management')} />`),

        page(html`
          <${H1}>${t('Now talk to the machine', 'دلوقتي كلّم الجهاز')}</${H1}>
          <${P} small=${true}>${X('<b>Programming languages:</b> commands and statements <b>combined according to a particular syntax</b>. They provide instructions to a computer to perform some processing activity.', 'الـ <b>Programming languages</b>: أوامر وجمل <b>متركبة حسب syntax معين</b>، بتدي الكمبيوتر تعليمات عشان يعمل processing معين.')}</${P}>
          <${Two} a=${['Low level', t('Lines of <b>0s and 1s</b>. The processing time bar is near <b>fast</b>.', 'سطور <b>أصفار ووحايد</b>. مؤشر وقت المعالجة قريب من <b>Fast</b>.')]} b=${['High level', t('<b>Readable</b> statements. The bar is near <b>slow</b>: it must be translated first. ‡', 'جمل <b>مفهومة</b>. المؤشر قريب من <b>Slow</b>، لأنها لازم تتترجم الأول. ‡')]} />
          <${P} small=${true}>${X('Popular high level languages in the lab:', 'أشهر لغات الـ high level في الـ lab:')}</${P}>
          <${TB} ltr=${true} s=${true} plain=${true} cols="1fr 1fr" rows=${[['Python', 'Java'], ['Fortran', 'Kotlin'], ['Swift', 'Ruby'], ['JavaScript', 'Visual Basic'], ['VBScript', 'PHP']]} />
          <${Grow} />
          <${Hand}>${t('low = near the machine. high = near you.', 'الـ low قريب من الجهاز، والـ high قريب منك')}</${Hand}>`, t('Programming languages', 'لغات البرمجة')),

        page(html`<${Fig} name="ic-discount" head=${t('The program in the lab figure', 'البرنامج اللي في رسمة الـ lab')} />`),
        page(html`
          <${H1}>${t('Five generations', 'خمس أجيال')}</${H1}>
          <${TB} ltr=${true} cols="58px 1fr" rows=${[['1st', '<b>Machine language</b>: binary codes only, 0s and 1s'], ['2nd', '<b>Assembly</b> languages, symbolic language; needs an <b>assembler</b>'], ['3rd', '<b>High level</b> languages such as C and Fortran ‡; need a <b>compiler or an interpreter</b>'], ['4th 4GL', 'Tell the CPU the <b>desired results, not how to get them</b>: <b>SQL, SAS</b>'], ['5th 5GL', 'A <b>visual or graphical development interface</b> to create source language: <b>Visual Basic, PC COBOL, Visual C++</b>']]} />
          <${Grow} />
          <${Box} kind="watch">${S('The slide lists <b>ASCII</b> in the first generation. ASCII is a <b>character code</b>, not a language. ‡ Other books keep 5GL for artificial intelligence; answer with the <b>lecture</b>. ‡', 'السلايد حاطط <b>ASCII</b> في الجيل الأول. ده <b>كود للحروف</b> مش لغة. ‡ وفيه كتب بتقول الـ 5GL للذكاء الاصطناعي، بس جاوب <b>بالمحاضرة</b>. ‡')}</${Box}>`, t('Five generations', 'الأجيال الخمسة')),

        page(html`
          <${H2}>${t('Which generation?', 'أنهي جيل؟')}</${H2}>
          <${Sort} id="gen" bins=${[['1', '1st'], ['2', '2nd'], ['3', '3rd'], ['4', '4th'], ['5', '5th']].map(b => [b[0], A ? 'الجيل ' + b[0] : b[1]])} items=${A ? [['لغة SQL', 3], ['لغة C أو Fortran', 2], ['لغة PC COBOL', 4], ['أصفار ووحايد', 0], ['لغة symbolic', 1], ['لغة SAS', 3], ['واجهة visual أو graphical', 4], ['محتاجة assembler', 1]] : [['SQL', 3], ['C or Fortran', 2], ['PC COBOL', 4], ['0s and 1s only', 0], ['Symbolic language', 1], ['SAS', 3], ['A visual or graphical interface', 4], ['Needs an assembler', 1]]} />`),

        page(html`
          <${H1}>${t('Somebody has to translate', 'لازم حد يترجم')}</${H1}>
          <${Def}>${X('<b>Language translators</b> convert the instructions written in <b>one type of language into another type</b>.', 'الـ <b>Language translators</b> بتحوّل التعليمات المكتوبة <b>بلغة لنوع لغة تاني</b>.<span class="ltr">"convert the instructions written in one type of language into another type"</span>')}</${Def}>
          <${UL} items=${A ? ['الـ <b>Assembler</b>: برنامج system software بيحوّل <b>assembly</b> لـ machine language.', 'الـ <b>Compiler</b>: بيحوّل <b>high level</b> لـ machine language، <b>البرنامج كله مرة واحدة</b>.', 'الـ <b>Interpreter</b>: بيحوّل <b>high level</b> لـ machine code <b>سطر سطر والبرنامج شغال</b>.'] : ['<b>Assembler</b>: a system software that converts an <b>assembly</b> program into machine language', '<b>Compiler</b>: converts <b>high level</b> into machine language, <b>the whole program at once</b>', '<b>Interpreter</b>: converts <b>high level</b> into machine code <b>line by line, while the program is running</b>']} />
          <${Grow} />
          <${Two} a=${['Source program', t('The <b>input</b> of the translator: assembly or high level.', 'اللي <b>داخل</b> للـ translator: يا إما assembly يا إما high level.')]} b=${['Object program', t('The <b>output</b>, in machine language.', 'اللي <b>خارج</b> منه بالـ machine language.')]} />`, t('Translators', 'الـ translators')),

        page(html`<${Fig} name="ic-translators" head=${t('Two stages, or line by line?', 'مرحلتين، ولا سطر سطر؟')} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: the compiler and the interpreter', 'الليلة: الـ compiler والـ interpreter')} />
          <${Chat} names=${['Compiler', 'Interpreter']} lines=${A ? [[0, 'أنا باخد البرنامج <b>كله مرة واحدة</b>.'], [1, 'وأنا باخده <b>سطر سطر وهو شغال</b>.'], [0, 'عندي مرحلتين: أحوّل، وبعدين الـ CPU ينفذ.'], [1, 'أنا أترجم السطر وهو بيتنفذ على طول. ومش بحفظ ملف object عادة. ‡'], [0, 'لغة C++ بتيجيلي أنا. ‡'], [1, 'ولغة Python عادة بتيجيلي أنا. ‡'], [0, 'بس إحنا الاتنين بناخد high level.'], [1, 'وبنطلّع machine language. صحاب؟']] : [[0, 'I take the <b>whole program at once</b>.'], [1, 'I take it <b>line by line, while it is running</b>.'], [0, 'Two stages: I convert, then the CPU executes.'], [1, 'I translate a line and it runs directly. I do not normally save an object file. ‡'], [0, 'C++ comes to me. ‡'], [1, 'Python normally comes to me. ‡'], [0, 'But we both take high level.'], [1, 'And we both give machine language. Friends?']]} />
          <${Grow} />
          <${Hand}>${t('The line-by-line part is the main difference.', 'حكاية سطر سطر دي هي الفرق الأساسي')}</${Hand}>`),

        page(html`
          <${H2}>${t('They asked you to write this one', 'السؤال ده جه مقالي')}</${H2}>
          <${P} small=${true}>${X('<b>Final 2023/24:</b> What are the differences between compiler and assembler? Say it aloud first.', 'فاينل <bdi dir="ltr">2023/24</bdi>: إيه الفرق بين الـ compiler والـ assembler؟ قوله بصوت عالي الأول.')}</${P}>
          <${Reveal} id="w-ca"><${TB} ltr=${true} s=${true} cols="70px 1fr 1fr" head=${true} rows=${[['', 'Compiler', 'Assembler'], ['Source', '<b>high level</b> language program', '<b>assembly</b> language program'], ['Work', 'translates the <b>whole program at once</b>', 'converts assembly instructions into machine instructions'], ['Generation', 'serves high level languages such as C++', 'belongs to the <b>second</b> generation'], ['Ratio ‡', 'one statement: usually <b>many</b> machine instructions', 'one instruction: usually <b>one</b>'], ['Same', 'a translator; gives machine language', 'a translator; gives machine language']]} /></${Reveal}>
          <${Grow} />
          <${Hand} red=${true}>${t('Start with what is the same, then the source.', 'ابدأ باللي مشترك، وبعده الـ source')}</${Hand}>`),

        page(html`<${Exam}>${mq('e-trans', /^Used to convert the instructions/)}<${Gap} h=${10} />${mq('e-comp', /To translate the programs/)}</${Exam}>`),
        page(html`<${Exam}>${mq('e-either', /to translate the programs into/)}</${Exam}>
          <${Grow} />
          <${Box} kind="watch">${S('Same question, two papers. If "<b>either a or b</b>" is offered with both, choose it. If only the <b>compiler</b> is offered, choose the compiler.', 'نفس السؤال في امتحانين. لو "<b>either a or b</b>" موجودة ومعاها الاتنين، اختارها. ولو الـ <b>compiler</b> بس موجود، اختاره.')}</${Box}>`),
        page(html`<${Exam}>${mq('e-int', /function of an interpreter/)}<${Gap} h=${10} />${mq('e-cpp', /Compiler translates C\+\+/)}</${Exam}>`),

        page(html`
          <${H1}>${t('Objects: build once, use again', 'الـ Objects: ابني مرة واستخدم كتير')}</${H1}>
          <${TB} cols=${A ? '1fr' : '112px 1fr'} plain=${A} rows=${A ? [['الـ <b>Objects</b>: بيانات ومعاها <b>الأفعال</b> اللي بتتعمل عليها.'], ['الـ <b>Encapsulation</b>: <b>تجمّع</b> الحاجات جوه object.'], ['الـ <b>Polymorphism</b>: نفس الـ <b>procedure</b> يشتغل مع <b>كذا object</b>.'], ['الـ <b>Inheritance</b>: الـ object <b>ياخد صفات الـ class</b> بتاعه.']] : [['Objects', '<b>data and actions</b> that can be performed on the data'], ['Encapsulation', '<b>group items</b> into an object'], ['Polymorphism', '<b>one procedure</b> can work with <b>multiple objects</b>'], ['Inheritance', 'an object in a particular class <b>gets attributes of that class</b>']]} />
          <${P} small=${true}>${X('<b>Reusable code</b> (Figure 4.17): objects can be <b>commercially available or designed internally</b>, so programmers develop new programs easily and efficiently.', 'الـ <b>Reusable code</b> (Figure 4.17): الـ objects <b>جاهزة تتشترى</b> أو <b>متصممة جوه الشركة</b>، فالمبرمجين بيعملوا برامج جديدة بسهولة وكفاءة.')}</${P}>
          <${Grow} />
          <${Hand}>${t('E = pack it, P = one for many, I = get it from the class', 'تجميع، ثم واحد لكتير، ثم ورث من الـ class')}</${Hand}>`, t('Object-oriented words', 'كلمات الـ OOP')),
        page(html`<${Fig} name="ic-oop" head=${t('Four words and a new program', 'أربع كلمات وبرنامج جديد')} />`),

        page(html`
          <${H1}>${t('Software has problems too', 'والـ software ليه مشاكله')}</${H1}>
          <${P} small=${true}><b>${t('Software issues and trends:', 'الـ issues and trends ستة:')}</b></${P}>
          <${TB} plain=${true} cols="1fr 1fr" rows=${A ? [['الأول: الـ bugs', 'التاني: الـ open source'], ['التالت: التراخيص (licensing)', 'الرابع: الـ upgrades'], ['الخامس: الدعم العالمي', 'السادس: الاحتكار (antitrust)']] : [['1. Software bugs', '2. Open source software'], ['3. Software licensing', '4. Software upgrades'], ['5. Global software support', '6. Antitrust issues for software']]} />
          <${Dumb} qa=${A ? [['يعني إيه bug؟', '<b>غلطة</b> في البرنامج. ‡'], ['والـ open source؟', 'الـ <b>source code</b> بتاعه أي حد يقدر يشوفه ويعدّله. ‡'], ['والـ license؟', '<b>الإذن</b> اللي بيقول تستخدم البرنامج إزاي. ‡']] : [['What is a bug?', 'An <b>error</b> in a program. ‡'], ['And open source?', 'Its <b>source code</b> may be seen and changed by anyone. ‡'], ['And a license?', 'The <b>permission</b> that says how you may use the software. ‡']]} />`, t('Issues and bugs', 'المشاكل والـ bugs')),

        page(html`
          <${H2}>${t('Seven ways to deal with a bug', 'سبع نصايح مع الـ bugs')}</${H2}>
          <${OL} items=${A ? ['<b>سجّل</b> البرنامج عشان توصلك التنبيهات والـ fixes والـ patches.', 'دوّر في الـ <b>manual أو ملف read-me</b> على حل بديل (workaround).', 'ادخل <b>صفحة الدعم</b> على موقع الشركة وهات الـ patches.', 'نزّل <b>آخر updates</b>.', 'قبل ما تبلّغ، اتأكد إنك تقدر <b>تكرر المشكلة</b>.', 'لما تعرف تكررها، <b>كلّم الدعم الفني</b>.', '<b>ماتشتريش أحدث إصدار</b> غير بعد كام شهر أو سنة، لحد ما الـ bugs تتكشف وتتشال.'] : ['<b>Register</b> all software, so that you receive bug alerts, fixes and patches.', 'Check the <b>manual or read-me files</b> for workarounds.', "Access the <b>support area</b> of the manufacturer's Web site for patches.", 'Install the <b>latest software updates</b>.', 'Before reporting a bug, make sure that you can <b>re-create</b> the circumstances under which it occurs.', "Once you can re-create it, <b>call</b> the manufacturer's tech support line.", '<b>Avoid buying the latest release</b> for several months or a year, until the bugs have been discovered and removed.']} />
          <${Grow} />
          <${Talk} who="bug">${X('If you cannot make me appear again, nobody will believe you.', 'لو معرفتش تظهرني تاني، محدش هيصدقك.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Software that hurts', 'والـ software اللي بيأذي')}</${H1}>
          <${UL} items=${A ? ['الـ <b>Virus</b>: برنامج <b>معمول عشان يدمّر برامج تانية</b>. حتة صغيرة <b>بتركب على برنامج حقيقي</b> وبتتكاثر لما تلزق في غيره.', 'الـ <b>E-mail virus</b>: بيسافر كـ <b>attachment</b>، وبيبعت نفسه <b>لعشرات</b> من الـ <b>address book</b> بتاع الضحية.', 'الـ <b>Trojan horse</b>: <b>بيدّعي</b> إنه حاجة (ممكن لعبة) و <b>بيضر لما تشغله</b>. مش بيكرر نفسه. ‡', 'الـ <b>Worm</b>: بيستخدم <b>الشبكات والثغرات الأمنية</b> عشان يكرر نفسه.'] : ['<b>Virus</b>: an application program <b>designed and written to destroy other programs</b>. A small piece of software that <b>piggybacks on real programs</b> and reproduces by attaching to others.', '<b>E-mail virus</b>: travels as an <b>attachment</b> and mails itself to <b>dozens</b> of people in the victim\'s <b>address book</b>.', '<b>Trojan horse</b>: <b>claims</b> to do one thing (maybe a game) but <b>does damage when you run it</b>. It does not replicate. ‡', '<b>Worm</b>: uses <b>computer networks and security holes</b> to replicate itself.']} />
          <${Grow} />
          <${Hand} red=${true}>${t('program / e-mail / lie / network', 'برنامج / إيميل / كدبة / شبكة')}</${Hand}>`, t('Viruses', 'الفيروسات')),
        page(html`<${Fig} name="ic-malware" head=${t('Four ways to travel', 'أربع طرق للانتشار')} />`),

        page(html`
          <${H2}>${t('Who did it?', 'مين اللي عملها؟')}</${H2}>
          ${S('V = virus, E = e-mail virus, T = Trojan horse, W = worm.', 'الحروف: V virus، و E e-mail virus، و T Trojan horse، و W worm.')}
          <${Sort} id="mal" bins=${[['V', 'Virus'], ['E', 'E-mail virus'], ['T', 'Trojan horse'], ['W', 'Worm']]} items=${A ? [['بيمسح الشبكة ويدوّر على ثغرة', 3], ['لعبة مجانية مسحت ملفاتك', 2], ['بعت نفسه لكل أصحابك', 1], ['راكب على برنامج spreadsheet', 0], ['بيلزق في برامج تانية', 0]] : [['Scans the network for a security hole', 3], ['A free game deleted your files', 2], ['Mailed itself to your friends', 1], ['Rides on a spreadsheet program', 0], ['Attaches itself to other programs', 0]]} />`),

        page(html`
          <${H2}>${t('Do I have one? How do I avoid it?', 'عندي فيروس؟ وأتجنبه إزاي؟')}</${H2}>
          <${P} small=${true}>${X('<b>Four signs:</b> lack of storage capability, decrease in the speed of executing programs, unexpected error messages, halting the system.', '<b>أربع علامات:</b> مساحة التخزين تقل، والبرامج تبقى أبطأ، ورسايل خطأ غير متوقعة، والجهاز يقف.')}</${P}>
          <${OL} items=${A ? ['امسح الإيميلات من مصادر <b>مجهولة أو مشبوهة</b>، خصوصًا اللي فيها ملفات.', 'ماتفتحش attachment غير لما <b>تعرف هو إيه</b>، حتى لو باين إنه من صاحبك.', 'نزّل من <b>مصادر موثوقة</b> بس.', 'حدّث الـ antivirus <b>كل أسبوعين على الأقل</b>: أكتر من 200 فيروس بيتكشفوا كل شهر.', 'اعمل <b>backup</b> كل فترة.'] : ['Delete e-mails from <b>unknown, suspicious or untrustworthy</b> sources, especially with files attached.', 'Never open an attached file unless you <b>know what it is</b>, even if it appears to come from a friend.', 'Download files only from <b>legitimate and reputable</b> sources.', 'Update your antivirus <b>at least every two weeks</b>: over 200 viruses are discovered each month.', '<b>Back up</b> your files periodically.']} />
          <${Grow} />
          <${Hand}>${t('200 a month is the slide\'s number. Today it is far higher. ‡', 'رقم 200 ده رقم السلايد، والنهارده أكتر بكتير ‡')}</${Hand}>`),
        page(html`
          <${H2}>${t('Exam corner: say it in one line', 'ركن الامتحان: قولها في سطر')}</${H2}>
          ${[['x1', 'The seven OS functions?', 'وظايف الـ OS السبعة؟', 'hardware functions, user interface, hardware independence, memory, processing, access, files'], ['x2', 'The six booting steps?', 'خطوات الـ booting الستة؟', 'BIOS and setup, POST, OS loads, configuration, utilities, authentication'], ['x3', 'Kinds of proprietary software?', 'أنواع الـ proprietary؟', 'in-house developed, contract'], ['x4', 'Compiler or interpreter: the main difference?', 'الفرق الأساسي بين الـ compiler والـ interpreter؟', 'whole program at once / line by line while running'], ['x5', '4GL and 5GL?', 'يعني إيه 4GL و 5GL؟', 'results, not how / visual interface']].map(r => html`<div key=${r[0]}><${P} small=${true}><b>${t(r[1], r[2])}</b></${P}><${Reveal} id=${r[0]}><p className="hf-p small" dir="ltr">${r[3]}</p></${Reveal}></div>`)}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['الـ <b>systems</b> بينسّق الـ hardware والبرامج، والـ <b>applications</b> بيحل مشكلة للمستخدم.', 'الـ <b>OS</b> ليه 7 وظايف، ووسيط بين الـ application والـ hardware. مسح الفيروسات <b>مش</b> منهم.', 'الـ <b>Multitasking</b> برامج، والـ <b>time-sharing</b> مستخدمين، والـ <b>scalability</b> زيادة.', 'الـ <b>Booting</b> بالترتيب: الـ BIOS ثم POST ثم OS ثم configuration ثم utilities ثم login.', 'كلمة <b>Load</b> يعني للـ <b>memory</b>.', 'الـ <b>Proprietary</b> نوعين: الـ in-house والـ contract. والـ <b>off-the-shelf</b> نوعين: الـ standard أو الـ customized.', 'الأجيال: machine، ثم assembly، ثم high level، ثم النتيجة مش الطريقة، ثم visual.', 'الـ <b>Compiler</b> كله مرة واحدة، والـ <b>interpreter</b> سطر سطر، والـ <b>assembler</b> من assembly.', 'الـ <b>Virus</b> بيلزق، والـ <b>Trojan</b> بيدّعي، والـ <b>worm</b> بالشبكة والثغرات.'] : ['<b>Systems</b> software coordinates hardware and programs; <b>applications</b> help users solve problems.', 'The <b>OS</b> has 7 functions and stands between applications and hardware. Removing viruses is <b>not</b> one.', '<b>Multitasking</b>: programs. <b>Time-sharing</b>: users. <b>Scalability</b>: growth.', '<b>Booting</b>: BIOS, POST, OS, configuration, utilities, authentication.', '<b>Load</b> means to <b>memory</b>.', '<b>Proprietary</b>: in-house or contract. <b>Off-the-shelf</b>: standard or customized.', 'Generations: machine, assembly, high level, results not how, visual.', '<b>Compiler</b>: whole program at once. <b>Interpreter</b>: line by line. <b>Assembler</b>: from assembly.', '<b>Virus</b> attaches, <b>Trojan</b> pretends, <b>worm</b> uses networks and security holes.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('System loaded', 'النظام اتحمّل')}</${H1}>
            <${P}>${t('Users authenticated. Your turn to run.', 'اسم المستخدم والـ password تمام. دورك تشتغل.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
