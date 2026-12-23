// Head First chapter for Introduction to Information Systems Lecture 7 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Chapter 4 part 2, Application Software, Languages and Licenses: proprietary vs off-the-shelf and Table 4.7, the eight personal types, suites, workgroup software and groupware, enterprise software and ERP,
// SaaS and cloud (Sheet 3), programming languages and their generations, the compiler, bugs, licenses, open source / freeware / shareware, upgrades and global support.
// Every fact comes from the lecture's notes (‡ = not on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.is = H.chapters.is || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-is7')) {
    const s = document.createElement('style'); s.id = 'hf-css-is7';
    s.textContent = `
.hfb .hf-is7-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-is7-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-is7-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); }
.hfb .hf-is7-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-is7-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-is7-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-is7-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-is7-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-is7-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-is7-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-is7-two p{ line-height:1.55; }
.hfb .hf-is7-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:i7; }
.hfb .hf-is7-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:i7; }
.hfb .hf-is7-ol li::before{ content:counter(i7); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-is7-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-is7-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-is7-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-is7-tabs{ display:flex; gap:4px; }
.hfb .hf-is7-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-is7-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-is7-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-is7-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-is7-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-is7-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-is7-pick{ display:grid; gap:3px; }
.hfb .hf-is7-pick button{ font:600 13.5px/1.2 var(--body); min-height:29px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-is7-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-is7-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-is7-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-is7-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is7-two ul{ margin:0; padding:0 0 0 14px; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-is7-two ul{ padding:0 14px 0 0; line-height:1.55; }
.hfb .hf-is7-tight > span, .hf-ar .hf-is7-tight > span{ padding:2px 6px; line-height:1.24; }
.hfb .hf-is7-flow{ display:grid; gap:0; justify-items:center; } .hfb .hf-is7-flow > div{ width:100%; box-sizing:border-box; border:1.6px solid var(--hf-line); border-radius:8px; padding:5px 9px; text-align:center; font-size:13.5px; line-height:1.34; color:var(--ink); background:var(--paper); }
.hfb .hf-is7-flow > div.k{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); } .hfb .hf-is7-flow > div.r{ border-color:var(--hf-red); } .hfb .hf-is7-flow > i{ font-style:normal; line-height:1.1; color:var(--hf-k); }
.hf-ar .hf-is7-flow > div{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-is7-obj{ display:grid; grid-template-columns:1fr 16px 1fr; gap:6px; align-items:stretch; text-align:center; } .hfb .hf-is7-obj > b{ align-self:center; color:var(--hf-red); font-size:20px; }
.hfb .hf-is7-obj > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:6px; display:grid; gap:5px; font-size:13.5px; line-height:1.25; color:var(--ink); } .hfb .hf-is7-obj > div > span{ border:1.4px solid var(--hf-k); padding:4px 5px; } .hfb .hf-is7-obj > div > span.o{ border-radius:14px; }
.hfb .hf-is7-obj > div.w{ grid-column:1 / -1; border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 12%, var(--paper)); font-weight:700; }
.hfb .hf-is7-calc{ border:2px solid var(--hf-line); border-radius:8px; overflow:hidden; background:var(--paper); direction:ltr; } .hfb .hf-is7-calc > div{ display:grid; grid-template-columns:1fr 1fr 1.3fr; } .hfb .hf-is7-calc span{ padding:5px 7px; font:600 13.5px/1.25 var(--body); color:var(--ink); border-left:1px solid var(--hf-grey2); } .hfb .hf-is7-calc > div:first-child span{ background:var(--hf-grey); font-weight:800; }
.hfb .hf-is7-calc span.k{ color:var(--hf-k); font-weight:800; } .hfb .hf-is7-calc input{ width:calc(100% - 16px); margin:4px 8px; min-height:26px; accent-color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // Which license? our own scenes, the answers are the lecture's license names
  const LIC = ['Perpetual license', 'Subscription license', 'Shareware license', 'Site/enterprise', 'Per server (CALs)', 'Per seat (machine)'];
  const SCN = [
    { a: 1, en: 'You pay for one year. When it ends you renew it, or remove the software.', ar: 'بتدفع عن سنة. ولما تخلص يا تجدد يا تمسح البرنامج.', w: 'it is for a specified time period.', wa: 'ده استخدام لمدة محددة.' },
    { a: 4, en: 'The office has 80 devices, but only 25 can use the server at the same moment.', ar: 'المكتب فيه 80 جهاز، بس 25 بس يقدروا يدخلوا على السيرفر في نفس اللحظة.', w: 'simultaneous devices are limited by the CALs purchased.', wa: 'عدد الأجهزة في نفس الوقت على قد الـ CALs.' },
    { a: 0, en: 'You pay once and use the program for good. Technical support stops after 90 days.', ar: 'بتدفع مرة وتستخدم البرنامج على طول. والدعم الفني بيقف بعد 90 يوم.', w: 'perpetual means indefinitely; support is for a limited term, usually 90 days.', wa: 'الـ perpetual يعني للأبد، والدعم لمدة محدودة غالبًا 90 يوم.' },
    { a: 3, en: 'A factory negotiates its own terms with the publisher, for everybody at one location.', ar: 'مصنع بيتفاوض على شروطه مع الناشر، لكل اللي في مكان واحد.', w: 'a single location, individually negotiated.', wa: 'مكان واحد، والشروط بالتفاوض.' },
    { a: 2, en: 'After the trial period, the program asks for a fee.', ar: 'بعد فترة التجربة البرنامج بيطلب فلوس.', w: 'a limited trial period, then the shareware fee.', wa: 'فترة تجربة محدودة، وبعدها shareware fee.' },
    { a: 5, en: 'You purchase a license for every client computer that needs the software.', ar: 'بتشتري license لكل جهاز محتاج البرنامج.', w: 'each client computer or device has its own license.', wa: 'كل جهاز ليه license لوحده.' }
  ];
  function LicGame() {
    const ar = useAr(), [k, setK] = H.K.useSlot('lic:k', 0), [pick, setPick] = H.K.useSlot('lic', {});
    const s = SCN[k], p = pick[k], right = SCN.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-is7-game hf-in">
      <div className="hf-is7-tabs" dir="ltr" role="group" aria-label="Scenes">${SCN.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-is7-scn">${ar ? s.ar : s.en}</p>
      <div className="hf-is7-pick" dir="ltr">${LIC.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-is7-fb">${p == null ? (ar ? 'أنهي license ده؟' : 'Which license is this?') : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % SCN.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; SCN.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / 6</bdi></span>`}</div></div>`;
  }

  // the first row of the slide's book warehouse sheet: move the stock and the cell recalculates (cents, so no rounding)
  const usd = c => '$' + Math.floor(c / 100).toString().replace(/\B(?=(\d{3})+$)/g, ',') + '.' + String(c % 100).padStart(2, '0');
  function Stock() {
    const [q, setQ] = H.K.useSlot('stock', 4320);
    return html`<div className="hf-is7-calc hf-in"><div><span>Price</span><span>Current inventory</span><span>Current inventory value</span></div>
      <div><span>$29.95</span><span>${q.toString().replace(/\B(?=(\d{3})+$)/g, ',')}</span><span className="k">${usd(2995 * q)}</span></div>
      <input type="range" min="0" max="5000" step="20" value=${q} onInput=${e => setQ(+e.target.value)} onChange=${() => {}} aria-label="Current inventory" /></div>`;
  }

  H.chapters.is[7] = {
    title: 'Application Software, Languages and Licenses', kicker: 'Chapter 7', run: 'application software',
    ar: { title: 'الـ Application Software واللغات والـ Licenses', kicker: 'الفصل 7', run: 'الـ application software' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, T } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 7), arL = (window.AR && window.AR.is && window.AR.is.lectures && window.AR.is.lectures[7]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const OL = ({ items }) => html`<ol className="hf-is7-ol hf-in" dir=${A ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
      const L = s => A ? '<bdi dir="ltr">' + s + '</bdi>' : s;
      const TB = ({ cols, rows, head, ltr, plain, tight }) => html`<div className=${'hf-is7-tb hf-in' + (tight ? ' hf-is7-tight' : '')} dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: cols }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 && !plain ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-is7-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${T(a[1])}</p></div><div><b className="t">${T(b[0])}</b><p>${T(b[1])}</p></div></div>`;
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const examP = (id, re, sec) => page(html`<${Box} kind="exam">${mq(id, re)}</${Box}>`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A shop owner needs a program for his bills. He can buy a ready one today, or pay a programmer to write one only for him. What would you ask him before you answer?', 'صاحب محل محتاج برنامج للفواتير. يقدر يشتري واحد جاهز النهارده، أو يدفع لمبرمج يعمله واحد ليه لوحده. تسأله عن إيه قبل ما ترد عليه؟')}</${Box}>
          ${S('In the last chapter the <b>systems software</b> ran the computer. Now we meet the programs that do <b>your</b> work, the <b>languages</b> they are written in, and what you are <b>allowed</b> to do with them.', 'الفصل اللي فات كان عن الـ <b>systems software</b> اللي بيشغّل الجهاز. دلوقتي هنقابل البرامج اللي بتعمل <b>شغلك إنت</b>، و <b>اللغات</b> اللي بتتكتب بيها، و <b>مسموح</b> لك تعمل بيها إيه.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Do the exercises</b> on the page. Your answers are saved.', '<b>حل التمارين</b> على الصفحة. إجاباتك بتتحفظ.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="hf-hand">‡</span><span>${X('This mark means: true, but not on the slides we have.', 'العلامة دي معناها: معلومة صح، بس مش في السلايدات اللي معانا.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('"Ours" = our own example or joke, not the doctors\'.', 'لو كتبنا "من عندنا" يبقى المثال أو الهزار بتاعنا إحنا.')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">7</span><span className="t">${A ? html`الفصل السابع<br/>Application Software` : html`Chapter seven<br/>Application Software`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Buy It, Build It, or Borrow It?', 'تشتريه، ولا تعمله، ولا تستلفه؟')}</${H1}></div>
          <${Talk} who="cust">${X('I need a program for my bills. By Sunday.', 'محتاج برنامج للفواتير. قبل يوم الحد.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('Made only for you, or ready from the shelf? And who will own it?', 'معمول ليك لوحدك، ولا جاهز من على الرف؟ ومين هيبقى مالكه؟')}</${Talk}>
          <${P}>${X('In this chapter: <b>two types</b> of application software, <b>three spheres</b>, <b>five generations</b> of languages, the <b>compiler</b>, <b>ten licenses</b>, and why "free" has two meanings.', 'في الفصل ده: <b>نوعين</b> من الـ application software، و <b>تلات spheres</b>، و <b>خمس أجيال</b> من اللغات، والـ <b>compiler</b>، و <b>عشر licenses</b>، وليه كلمة "free" ليها معنيين.')}</${P}>`, t('Application software', 'الـ application software')),

        page(html`
          <${H1}>${t('What is it for?', 'بيعمل إيه؟')}</${H1}>
          <${Def}>${X('The primary function of application software is to <b>apply the power of the computer</b> to give <b>individuals, workgroups, and the entire enterprise</b> the ability to <b>solve problems and perform specific tasks</b>.', 'الوظيفة الأساسية: <b>يستخدم قوة الكمبيوتر</b> عشان <b>الفرد، ومجموعة العمل، والشركة كلها</b> يقدروا <b>يحلوا مشاكل ويعملوا مهام محددة</b>.<span class="ltr">"to apply the power of the computer to give individuals, workgroups, and the entire enterprise the ability to solve problems and perform specific tasks"</span>')}</${Def}>
          <${Hand} red=${true} arrow="up">${t('learn this sentence', 'احفظ الجملة دي')}</${Hand}>
          <${Grow} />
          <${Talk} who="dev">${X('My program will print the bill. Hey, printer!', 'برنامجي هيطبع الفاتورة. يا طابعة!')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Not so fast. You talk to <b>me</b>, and I direct the <b>hardware</b>.', 'على مهلك. إنت تكلمني <b>أنا</b>، وأنا اللي بوجّه الـ <b>hardware</b>.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Who drives the hardware?', 'مين بيسوق الـ hardware؟')}</${H2}>
          <div className="hf-is7-flow hf-in"><div className="k">${X('<b>Application software</b><br/>helps users solve particular problems', 'الـ <b>application software</b><br/>بيساعد المستخدم يحل مشكلة معينة')}</div><i>↓</i><div>${X('<b>Systems software</b><br/>coordinates the activities of hardware and programs', 'الـ <b>systems software</b><br/>بينسّق شغل الـ hardware والبرامج')}</div><i>↓</i><div>${X('<b>Hardware</b><br/>performs the necessary tasks', 'الـ <b>hardware</b><br/>بينفّذ المهام المطلوبة')}</div></div>
          ${S('The application never drives the hardware by itself.', 'الـ application عمره ما بيشغّل الـ hardware لوحده.')}
          <${H2}>${t('Two ways to classify it', 'بنقسمه بطريقتين')}</${H2}>
          <${OL} items=${A ? ['حسب <b>معمول لمين ومين بيملكه</b>: يا proprietary يا off-the-shelf.', 'حسب الـ <b>sphere of influence</b>: يا personal يا workgroup يا enterprise.'] : ['By <b>who it is made for and who owns it</b>: proprietary or off-the-shelf.', 'By <b>sphere of influence</b>: personal, workgroup, enterprise.']} />`),

        page(html`
          <${H2}>${t('Table 4.1, the application row', 'جدول 4.1، سطر الـ application')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="96px 1fr" rows=${[['Sphere', 'Application software'], ['Personal', 'Word processing, spreadsheet, database, graphics'], ['Workgroup', 'Electronic mail, group scheduling, shared work'], ['Enterprise', 'General ledger, order entry, payroll, human resources']]} />
          <${Grow} />
          <${Box} kind="watch">${S('Database is in the <b>personal</b> column and electronic mail in the <b>workgroup</b> column. Answer from the table, not from your phone.', 'الـ database في عمود الـ <b>personal</b>، والإيميل في عمود الـ <b>workgroup</b>. جاوب من الجدول، مش من موبايلك.')}</${Box}>
          <${Hand}>${t('We visit the three spheres one by one later.', 'هنزور التلاتة واحد واحد كمان شوية.')}</${Hand}>`),

        examP('q-xl', /example of application software/),

        page(html`
          <${H1}>${t('Type 1: proprietary', 'النوع الأول: proprietary')}</${H1}>
          <${Def}>${X('<b>Proprietary software</b> is <b>one-of-a-kind</b> software designed for a <b>specific application</b> and <b>owned by the company, organization, or person that uses it</b>.', 'الـ <b>proprietary software</b>: برنامج <b>فريد من نوعه</b>، معمول <b>لغرض معين</b>، و <b>بيملكه اللي بيستخدمه</b>: شركة أو مؤسسة أو شخص.')}</${Def}>
          ${S('It can give a company a <b>competitive advantage</b> by providing services or solving problems in a <b>unique manner</b>.', 'وممكن يدي الشركة <b>competitive advantage</b>، لأنه بيقدم خدمة أو بيحل مشكلة <b>بطريقة مش عند غيرها</b>.')}
          <${H1}>${t('Type 2: off-the-shelf', 'النوع التاني: off-the-shelf')}</${H1}>
          <${Def}>${X('<b>Off-the-shelf software</b> is <b>produced by software vendors</b> to address <b>needs that are common</b> across businesses, organizations, or individuals.', 'الـ <b>off-the-shelf software</b>: <b>بتنتجه شركات البرمجيات (vendors)</b> عشان يغطي <b>احتياجات مشتركة</b> بين شركات أو مؤسسات أو أفراد.')}</${Def}>
          <${Grow} />
          <${Hand}>${t('Our picture: a tailored suit, and a suit from the shop.', 'تشبيه من عندنا: بدلة تفصيل، وبدلة جاهزة من المحل.')}</${Hand}>`, t('Two types', 'النوعين')),

        page(html`<${Fig} name="is-one-many" head=${t('Draw this if they ask for the types', 'ارسم دي لو السؤال عن الأنواع')} />`),

        page(html`
          <${H2}>${t('More about off-the-shelf', 'كمان عن الـ off-the-shelf')}</${H2}>
          ${S('Any software solution, usually a <b>commercial</b> one, developed for the <b>mass market</b>. A <b>ready-made</b> product that you can buy freely, but <b>not created specifically for your needs</b>.', 'أي برنامج، غالبًا <b>تجاري</b>، معمول <b>للسوق كله</b>. منتج <b>جاهز</b> أي حد يشتريه، بس <b>مش متفصل على احتياجك إنت</b>.')}
          <${UL} items=${A ? ['أمثلة إيميل: <bdi dir="ltr">Gmail (Google)</bdi> و <bdi dir="ltr">Yahoo Mail</bdi> و <bdi dir="ltr">Hotmail (Microsoft)</bdi>.', 'برامج الـ <b>anti-virus</b>: بتحمي الكمبيوتر من البرامج الضارة.'] : ['Email: Gmail (Google), Yahoo Mail, Hotmail (Microsoft).', '<b>Anti-virus software</b>: developed to protect computer systems from malicious software programs.']} />
          <${H2}>${t('The best exam example', 'أحسن مثال للامتحان')}</${H2}>
          <${Two} a=${[t('Amazon.com Web site', 'موقع Amazon.com'), t('<b>Custom-designed proprietary</b> software. Visitors more easily find items to purchase.', 'برنامج <b>proprietary</b> متفصل ليها، بيسهّل على الزوار يلاقوا المنتجات.')]} b=${[t('Amazon.com payroll', 'مرتبات Amazon.com'), t('<b>Off-the-shelf</b> payroll software, the same as many businesses use.', 'برنامج <b>off-the-shelf</b>، نفس اللي عند شركات كتير.')]} />
          <${Grow} />
          <${Hand} red=${true}>${t('One company, both types.', 'شركة واحدة وفيها النوعين.')}</${Hand}>`),

        page(html`
          <${H2}>${t('One word, two meanings', 'كلمة واحدة بمعنيين')}</${H2}>
          <${TB} head=${true} plain=${true} cols="1fr 1fr" rows=${[[t('Meaning 1 (main)', 'المعنى الأول (الأساسي)'), t('Meaning 2 (one slide)', 'المعنى التاني (slide واحدة)')], [t('One-of-a-kind, <b>owned by its user</b>', 'فريد، و <b>ملك اللي بيستخدمه</b>'), t('The <b>source code is not publicly available</b>; only the company that created it can modify it', 'الـ <b>source code مش متاح للناس</b>، واللي عمله بس يقدر يعدله')], [t('Opposite: off-the-shelf', 'عكسه off-the-shelf'), t('Opposite: open source', 'عكسه open source')], [t('Amazon.com Web site software', 'برنامج موقع Amazon.com'), 'Windows, macOS, Internet Explorer, Google Earth']]} />
          ${S('Windows and the others are sold or given to everybody, so by meaning 1 they are off-the-shelf ‡.', 'الـ Windows والباقي بيتباعوا أو بيتوزعوا على كل الناس، فبالمعنى الأول هما off-the-shelf ‡.')}
          <${Grow} />
          <${Box} kind="watch">${S('"Proprietary versus off-the-shelf"? Write <b>meaning 1</b> and the Amazon.com example. The newer class slides use it and dropped Windows and macOS.', 'السؤال proprietary ولا off-the-shelf؟ اكتب <b>المعنى الأول</b> ومثال Amazon.com. الـ slides الأحدث بتستخدمه، وشالت Windows و macOS.')}</${Box}>`),

        page(html`<${Box} kind="exam">${mq('q-prop', /one-of-a-kind software designed/)}${mq('q-prop2', /^Software that is designed for a specific/)}</${Box}>`),
        page(html`
          <${H1}>${t('Table 4.7: build it yourself', 'جدول 4.7: لو عملته بنفسك')}</${H1}>
          <${Hand}>${t('proprietary: advantages', 'الـ proprietary: المميزات')}</${Hand}>
          <${OL} items=${A ? ['بتاخد <b>اللي محتاجه بالظبط</b> من features وتقارير.', 'مشاركتك في التطوير بتديك <b>تحكم أكتر</b> في النتيجة.', 'أسهل إنك <b>تعدّله وتزوّد فيه</b>، عشان ترد على منافسين أو تلبي طلب جديد من موردين أو عملاء.'] : ['You can get <b>exactly what you need</b> in terms of features, reports, and so on.', 'Being involved in the development offers <b>more control over the results</b>.', 'You can <b>more easily modify</b> it and add features, to counteract competitors or meet new supplier or customer demands.']} />
          <${Hand} red=${true}>${t('and disadvantages', 'والعيوب')}</${Hand}>
          <${OL} items=${A ? ['ممكن ياخد <b>وقت طويل وموارد كتير</b>.', 'فريقك ممكن <b>ما يلحقش يعمل support وصيانة</b>، لأن عليه ضغط يبدأ مشاريع جديدة.', 'البرنامج اللي اتسلّم ممكن <b>ما يلبيش الاحتياجات</b> اللي بتتغير.'] : ['It can take a <b>long time and a significant amount of resources</b>.', 'In-house staff may be <b>hard-pressed to provide support and maintenance</b>, because of pressure to move on to new projects.', 'The delivered software <b>may fail to meet evolving</b> business and end user needs.']} />`, t('Table 4.7', 'جدول 4.7')),

        page(html`
          <${H1}>${t('Table 4.7: buy it ready', 'جدول 4.7: لو اشتريته جاهز')}</${H1}>
          <${Hand}>${t('off-the-shelf: advantages', 'الـ off-the-shelf: المميزات')}</${Hand}>
          <${OL} items=${A ? ['التكلفة في البداية <b>أقل</b>، لأنها متوزعة على عملاء كتير.', 'غالبًا بيغطي <b>الاحتياجات الأساسية</b>، وتقدر <b>تفحصه قبل ما تشتري</b>.', 'غالبًا <b>جودته عالية</b>، لأن شركات كتير جربته وساعدت تكتشف الـ bugs.'] : ['The <b>initial cost is lower</b>: development costs are spread across many customers.', 'Likely to meet the <b>basic business needs</b>, and users can <b>analyze</b> its features and performance <b>before purchasing</b>.', 'Likely to be of <b>high quality</b>: many customer firms tested it and helped identify its bugs.']} />
          <${Hand} red=${true}>${t('and disadvantages', 'والعيوب')}</${Hand}>
          <${OL} items=${A ? ['ممكن <b>تدفع في features</b> مش محتاجها وعمرك ما هتستخدمها.', 'ممكن <b>تنقصه حاجة مهمة</b>، وتعديله غالي جدًا، وممكن يتعاد مع كل إصدار.', 'ممكن <b>ما يمشيش مع نظام شغلك</b> ومعايير الداتا عندك.'] : ['You might <b>pay for features</b> you do not require and never use.', 'It might <b>lack important features</b>: customization can be very expensive, and might need to be repeated with future releases.', 'It might <b>not match current work processes</b> and data standards.']} />`),

        page(html`<${Fig} name="is-spread-cost" head=${t('Advantage 1, with numbers', 'الميزة الأولى بالأرقام')} />`),

        page(html`
          <${H2}>${t('The customization trap', 'فخ التعديل')}</${H2}>
          ${S('The package lacks one report. "Easy," says the manager, "we will change it."', 'البرنامج الجاهز ناقصه تقرير واحد. المدير قال: "سهلة، نعدّله".')}
          <div className="hf-is7-flow hf-in"><div>${X('Buy release 1', 'اشترينا الإصدار الأول')}</div><i>↓</i><div className="r">${X('Customize it: <b>very expensive</b>', 'عدّلناه، والتعديل <b>غالي جدًا</b>')}</div><i>↓</i><div>${X('Release 2 arrives. Users are <b>eventually required</b> to adopt it', 'نزل الإصدار التاني، و <b>هتضطر في الآخر</b> تنقل عليه')}</div><i>↓</i><div className="r">${X('The customization <b>might need to be repeated</b>', 'والتعديل <b>ممكن يتعاد من الأول</b>')}</div></div>
          <${Hand}>${t('(the scene is ours, the reason is Table 4.7)', '(المشهد من عندنا، والسبب من جدول 4.7)')}</${Hand}>
          <${Grow} />
          <${Box} kind="brain">${S('Would you change the program to fit your work, or change your work to fit the program? What do you lose in each case?', 'تغيّر البرنامج عشان يمشي مع شغلك، ولا تغيّر شغلك عشان يمشي مع البرنامج؟ وهتخسر إيه في كل حالة؟')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Whose words are these? P = proprietary, O = off-the-shelf.', 'الكلام ده على مين؟ حرف P يعني proprietary، و O يعني off-the-shelf.')}</${Box}>
          <${Sort} id="po" bins=${[['P', 'Proprietary'], ['O', 'Off-the-shelf']]} items=${A ? [
            ['التكلفة في البداية أقل', 1], ['تحكم أكتر في النتيجة', 0], ['شركات كتير جربته', 1], ['بياخد وقت وموارد كتير', 0], ['ممكن تدفع في features مش هتستخدمها', 1], ['فريقنا هو اللي شايل الـ support', 0], ['تفحصه قبل ما تشتري', 1], ['ممكن ما يمشيش مع نظام شغلنا', 1]
          ] : [
            ['The initial cost is lower', 1], ['More control over the results', 0], ['Many customer firms have tested it', 1], ['Takes a long time and many resources', 0], ['You may pay for features you never use', 1], ['Our own staff must support it', 0], ['Analyze it before purchasing', 1], ['May not match our work processes', 1]
          ]} />`),

        page(html`
          <${Fireside} sub=${t('Tonight: Proprietary and Off-the-shelf. (our invention)', 'الليلة: الـ proprietary والـ off-the-shelf (من خيالنا)')} />
          <${Chat} names=${['Proprietary', 'Off-the-shelf']} lines=${A ? [
            [0, 'أنا <b>واحد بس</b> في الدنيا، ومعمول لغرض معين.'], [1, 'وأنا عند <b>شركات كتير</b>. ليك أصحاب؟'],
            [0, 'بدي صاحبي <b>competitive advantage</b>.'], [1, 'وأنا بديله فاتورة <b>أصغر</b> في الأول.'],
            [0, 'لو عايز feature، بنزوّدها.'], [1, 'مع <b>وقت وموارد</b>. وفريقك بيسيبك ويروح لمشروع جديد.'],
            [0, 'وإنت عندك features محدش بيفتحها!'], [1, 'ماشي، بس شركات كتير <b>جربتني</b> وطلّعت الـ bugs.'],
            [0, 'وفي Amazon.com إحنا الاتنين شغالين.'], [1, 'إنت على الموقع، وأنا في المرتبات.']
          ] : [
            [0, 'I am <b>one-of-a-kind</b>, made for a specific application.'], [1, 'I live in <b>many businesses</b>. Do you have friends?'],
            [0, 'I can give my owner a <b>competitive advantage</b>.'], [1, 'I give him a <b>smaller first bill</b>.'],
            [0, 'He needs a feature? We add it.'], [1, 'With <b>time and resources</b>. Then your staff moves on to a new project.'],
            [0, 'You carry features nobody ever opens!'], [1, 'True. But many firms <b>tested me</b> and found my bugs.'],
            [0, 'At Amazon.com we both work.'], [1, 'You on the Web site, I on the payroll.']
          ]} />`),

        page(html`
          <${H1}>${t('Sphere 1: personal', 'النطاق الأول: personal')}</${H1}>
          <${Def}>${X('<b>Personal application software</b> serves the needs of an <b>individual user</b>.', 'الـ <b>personal application software</b> بيخدم احتياجات <b>مستخدم واحد</b>.')}</${Def}>
          ${S('It includes <b>personal productivity software</b>, which enables users to <b>improve their personal effectiveness</b>. Sheet 3 adds: increasing the <b>amount of work</b> they can do and its <b>quality</b>.', 'وجواه الـ <b>personal productivity software</b>، اللي بيخلي الشخص <b>يحسّن فاعليته</b>. و Sheet 3 بيزوّد: يعمل <b>شغل أكتر</b> و <b>بجودة أحسن</b>.')}
          <${H2}>${t('Four of them have a picture in the slides', 'أربعة منهم ليهم صور في المحاضرة')}</${H2}>
          <${TB} cols="100px 1fr" rows=${[[t('Word processing', L('Word processing')), t('Letters, holiday greeting cards, work reports, term papers. (Fig. 4.9, Word)', 'الجوابات، وكروت التهنئة، وتقارير الشغل، والأبحاث. (رسمة 4.9 في Word)')], ['Spreadsheet', t('Consider it <b>when calculations are required</b>. (Fig. 4.10, Excel)', 'فكّر فيه <b>لما يكون فيه حسابات</b>. (رسمة 4.10 في Excel)')], ['Database', t('Information entered can be <b>manipulated</b> and used to produce <b>reports and documents</b>. (Fig. 4.11: "Contacts by US State", Access)', 'المعلومات اللي بتدخلها تقدر <b>تتعامل معاها</b> وتطلّع منها <b>تقارير ومستندات</b>. (رسمة 4.11: تقرير جهات اتصال في Access)')], ['Graphics', t('Presentations at school or work, brochures, illustrations, drawings, maps. (Fig. 4.12)', 'عروض للكلية أو الشغل، وبروشورات، ورسومات، وخرايط. (رسمة 4.12)')]]} />`, t('Personal software', 'الـ personal software')),

        page(html`
          <${H2}>${t('Why a spreadsheet?', 'ليه spreadsheet؟')}</${H2}>
          ${S('The slide shows a <b>book warehouse</b> in Excel. This is its first row. Move the stock and watch the last cell.', 'الـ slide فيها <b>مخزن كتب</b> في Excel. ده أول سطر فيه. غيّر المخزون وبص على آخر خانة.')}
          <${Stock} />
          ${S('Price × current inventory = current inventory value. On the slide:', 'القيمة هي السعر مضروب في عدد الكتب. وفي الـ slide:')}
          <${K.Code} lines=${['$29.95 × 4,320 = $129,384.00']} />
          <${Grow} />
          <${Talk} who="mgr">${X('So when a number changes, I do not calculate again?', 'يعني لو رقم اتغير، مش هحسب من الأول؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('No. The <b>formula</b> does it. That is why we use it when <b>calculations are required</b>.', 'لأ. الـ <b>formula</b> بتحسب لوحدها. عشان كده بنستخدمه <b>لما يكون فيه حسابات</b>.')}</${Talk}>`),

        page(html`<${Fig} name="is-eight-types" head=${t('All eight types of Table 4.8', 'التمن أنواع اللي في جدول 4.8')} />`),

        page(html`
          <${Box} kind="pencil">${S('The four that students forget. Who does what?', 'الأربعة اللي بيتنسوا. مين بيعمل إيه؟')}</${Box}>
          <${Match} id="last4" left=${['Personal information management', 'Project management', 'Financial management', 'Desktop publishing (DTP)']} right=${A ? ['نتابع الدخل والمصاريف والميزانية', 'مطبوعات عالية الجودة، نص وصور', 'قايمة مهام، أو أسماء وعناوين', 'نخطط ونجدول الناس والموارد لحد ما نخلّص في الميعاد'] : ['track income and expenses, monitor budgets', 'high-quality printed output, text and graphics', 'a list of tasks, or names and addresses', 'plan, schedule, allocate, and control people and resources']} answer=${[2, 3, 0, 1]} />
          <${Grow} />
          <${Hand}>${t('DTP also lays out pages in various styles, and brings in art and text files from other programs.', 'والـ DTP كمان بينسّق الصفحات بأشكال مختلفة، وبيدخّل صور ونصوص من برامج تانية.')}</${Hand}>`),

        examP('q-pers', /improve their personal effectiveness/),

        page(html`
          <${H1}>${t('A bundle: the software suite', 'حزمة واحدة: الـ software suite')}</${H1}>
          <${Def}>${X('<b>Software suite:</b> a <b>collection of programs packaged together and sold in a bundle</b>. Example: <b>Microsoft Office</b>.', 'الـ <b>software suite</b>: <b>مجموعة برامج متجمعة وبتتباع في حزمة واحدة</b>. مثال: <b>Microsoft Office</b>.')}</${Def}>
          ${S('It might include a word processor, a spreadsheet program, a database management system, a graphics program, and communications software. They are designed to <b>work similarly</b>: learn one, and the others are easy.', 'ممكن يكون فيها word processor، و spreadsheet، و database management system، و graphics، وبرامج اتصالات. ومعمولة إنها <b>تشتغل بطريقة شبه بعض</b>: اتعلم واحد والباقي سهل.')}
          <${Def}>${X('<b>Integrated application packages:</b> a <b>range of capabilities for less money than software suites</b>. Example: <b>Microsoft Works</b>.', 'الـ <b>integrated application packages</b>: <b>مجموعة إمكانيات بفلوس أقل من الـ suites</b>. مثال: <b>Microsoft Works</b>.')}</${Def}>
          <${Grow} />
          <${Box} kind="watch">${S('A newer slide calls integrated software "a collection of programs that work similarly" with Microsoft Office as the example. Office is really a <b>suite</b>; the right example is <b>Works</b> ‡.', 'فيه slide أحدث مثّلت للـ integrated software بـ Microsoft Office. الصح إن الـ Office <b>suite</b>، والمثال الصح هو <b>Works</b> ‡.')}</${Box}>`, t('Suites', 'الـ suites')),

        page(html`
          <${H2}>${t('Table 4.9: the leading suites', 'جدول 4.9: أشهر الـ suites')}</${H2}>
          ${S('Order: word processing, spreadsheet, presentation graphics, database.', 'الترتيب دايمًا: كتابة، ثم حسابات، ثم عروض، ثم database.')}
          <${TB} ltr=${true} tight=${true} cols="118px 1fr" rows=${[['Microsoft Office', 'Word · Excel · PowerPoint · <b>Access</b>'], ['Corel WordPerfect Office', 'WordPerfect · Quattro Pro · Presentations · -'], ['Apache OpenOffice', 'Writer · Calc · Impress and Draw · <b>Base</b>'], ['Apple iWork', 'Pages · Numbers · Keynote · -'], ['Google Apps', 'Docs · Spreadsheet · Presentation · -']]} />
          ${S('A dash = no database program listed. Only <b>two</b> suites have one.', 'الشرطة يعني مفيش database مكتوبة. <b>اتنين</b> بس عندهم database.')}
          <${Grow} />
          <${Box} kind="brain">${S('Your friend knows Excel and now has Apache OpenOffice. Which program should he open?', 'صاحبك شاطر في Excel، ودلوقتي عنده Apache OpenOffice. يفتح أنهي برنامج؟')}</${Box}>
          <${Reveal} id="calc"><${P} small=${true}>${X('<b>Calc</b>: same row, spreadsheet.', 'برنامج <b>Calc</b>، لأنه في نفس سطر الـ spreadsheet.')}</${P}></${Reveal}>`),
        page(html`
          <${H1}>${t('Sphere 2: workgroup', 'النطاق التاني: workgroup')}</${H1}>
          <${Def}>${X('<b>Workgroup application software</b> <b>supports teamwork</b>, whether people are in the <b>same location or dispersed around the world</b>.', 'الـ <b>workgroup application software</b> <b>بيدعم شغل الفريق</b>، سواء الناس <b>في نفس المكان أو متوزعين في العالم</b>.')}</${Def}>
          ${S('It lets a group work together and share resources to reach a <b>common goal</b>. Examples: electronic mail, group scheduling, shared work.', 'بيخلي المجموعة تشتغل مع بعض وتشارك الموارد عشان <b>هدف مشترك</b>. أمثلته: الإيميل، وجدولة مواعيد المجموعة، والشغل المشترك.')}
          <${Def}>${X('<b>Groupware:</b> software that helps <b>groups of people work together more efficiently and effectively</b>.', 'الـ <b>groupware</b>: برنامج بيساعد <b>مجموعات من الناس تشتغل مع بعض بكفاءة وفاعلية أكتر</b>.')}</${Def}>
          ${S('Example: <b>Microsoft Exchange Server</b>, which has groupware and email features.', 'مثال: <b>Microsoft Exchange Server</b>، وفيه خصائص groupware وإيميل.')}
          <${Grow} />
          <${Box} kind="brain">${S('The two definitions look like twins. If the exam asks for the difference, what will you write?', 'التعريفين شكلهم توأم. لو الامتحان سأل عن الفرق، هتكتب إيه؟')}</${Box}>`, t('Workgroup software', 'الـ workgroup software')),

        page(html`<${Fig} name="is-groupware" head=${t('One lives inside the other', 'واحد جوه التاني')} />`),

        page(html`
          <${H2}>${t('The difference, in a table', 'الفرق في جدول')}</${H2}>
          <${TB} head=${true} cols="74px 1fr 1fr" rows=${[['', 'Workgroup application software', 'Groupware'], [t('Scope', 'النطاق'), t('<b>Wide:</b> any application that serves a workgroup', '<b>واسع</b>: أي برنامج بيخدم الفريق'), t('<b>Narrower:</b> made to support collaboration and communication', '<b>أضيق</b>: معمول للتواصل والتعاون')], [t('Focus', 'التركيز'), t('Working together and sharing resources to reach a common goal', 'شغل مشترك وموارد مشتركة عشان هدف واحد'), t('People communicating and working together, even from different locations', 'الناس نفسها بتتواصل وتشتغل مع بعض حتى من أماكن مختلفة')], [t('Examples', 'أمثلة'), t('Electronic mail, group scheduling, shared work', 'الإيميل، وجدولة المواعيد، والشغل المشترك'), 'Microsoft Exchange Server']]} />
          ${S('<b>Honest note:</b> the lecture gives only the two definitions. This table is built from them and from the students\' exam summary. You may add Microsoft Teams or Google Workspace ‡.', 'للأمانة: المحاضرة كاتبة <b>التعريفين بس</b>. الجدول معمول منهم ومن ملخص الطلبة. وممكن تزوّد Microsoft Teams أو Google Workspace ‡.')}
          <${Grow} />
          <${Hand} red=${true}>${t('Every groupware is workgroup software. Not the other way round.', 'كل groupware هو workgroup software، والعكس مش دايمًا.')}</${Hand}>`),

        examP('q-gw', /allows multiple users to communicate/),

        page(html`
          <${H1}>${t('Sphere 3: enterprise', 'النطاق التالت: enterprise')}</${H1}>
          <${Def}>${X('<b>Enterprise application software</b> <b>benefits an entire organization</b>.', 'الـ <b>enterprise application software</b> <b>بيفيد المؤسسة كلها</b>.')}</${Def}>
          <${Def}>${X('<b>Enterprise resource planning (ERP) software:</b> a <b>set of integrated programs</b> that manage a company\'s <b>vital business operations</b> for an <b>entire multisite, global organization</b>.', 'الـ <b>ERP software</b>: <b>مجموعة برامج متكاملة</b> بتدير <b>العمليات الحيوية</b> للشركة، في <b>مؤسسة كاملة عالمية وليها أكتر من موقع</b>.<span class="ltr">Enterprise Resource Planning</span>')}</${Def}>
          <${Hand} arrow="up">${t('integrated, vital, multisite, global', 'كلمات الحفظ: integrated و vital و multisite و global')}</${Hand}>
          <${Grow} />
          <${Talk} who="mgr">${X('Sales has one program, the store has another, and they never agree.', 'المبيعات ليها برنامج، والمخزن ليه برنامج، وعمرهم ما اتفقوا.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('That is why ERP programs are <b>integrated</b>. (our scene)', 'عشان كده برامج الـ ERP <b>متكاملة</b>. (المشهد من عندنا)')}</${Talk}>`, t('Enterprise software', 'الـ enterprise software')),

        page(html`<${Fig} name="is-chain-eight" head=${t('Integrated Supply Chain Management', 'سلسلة التوريد كلها')} />`),

        page(html`
          <${H2}>${t('24 categories on one slide', 'فيه 24 نوع في slide واحدة')}</${H2}>
          <${TB} ltr=${true} plain=${true} tight=${true} cols="1.1fr 1fr" rows=${[['Accounts payable', 'Invoicing'], ['Accounts receivable', 'Manufacturing control'], ['Airline industry operations', 'Order entry'], ['Automatic teller systems', 'Payroll'], ['Cash-flow analysis', 'Receiving'], ['Check processing', 'Restaurant management'], ['Credit and charge card administration', 'Retail operations'], ['Distribution control', 'Sales ordering'], ['Fixed asset accounting', 'Savings and time deposits'], ['General ledger', 'Shipping'], ['Human resource management', 'Stock and bond management'], ['Inventory control', 'Tax planning and preparation']]} />
          <${Grow} />
          <${Hand}>${t('Keep six: payroll, order entry, invoicing, inventory control, human resource management, general ledger.', 'مش لازم تحفظهم كلهم. ستة كفاية، زي payroll و order entry و invoicing.')}</${Hand}>`),

        page(html`
          <${Box} kind="pencil">${S('Which sphere? 1 = personal, 2 = workgroup, 3 = enterprise.', 'أنهي نطاق؟ رقم 1 يعني personal، و 2 يعني workgroup، و 3 يعني enterprise.')}</${Box}>
          <${Sort} id="sph" bins=${[['1', 'Personal'], ['2', 'Workgroup'], ['3', 'Enterprise']]} items=${[['Payroll', 2], ['Group scheduling', 1], ['Word processing', 0], ['General ledger', 2], ['Electronic mail', 1], ['Spreadsheet', 0], ['Order entry', 2], ['Desktop publishing', 0]].map(([a, b]) => [L(a), b])} />`),

        page(html`
          <${H2}>${t('Software for special purposes', 'برامج لأغراض متخصصة')}</${H2}>
          <${Def}>${X('<b>Specialized application software</b> for <b>information, decision support, and other purposes</b> is available in <b>every industry</b>.', 'فيه <b>application software متخصص</b> <b>للمعلومات، ودعم القرار، وأغراض تانية</b>، موجود <b>في كل مجال</b>.')}</${Def}>
          ${S('The three examples of the lecture:', 'أمثلة المحاضرة التلاتة:')}
          <${TB} cols="112px 1fr" rows=${[[t('Genetic researchers', 'باحثين الجينات'), t('visualize and analyze the <b>human genome</b>', 'بيشوفوا ويحللوا <b>الجينوم البشري</b>')], [t('Music executives', 'مديرين شركات الموسيقى'), t('decision support software helps pick the <b>next hit</b>', 'برنامج دعم القرار بيساعدهم يختاروا <b>الأغنية اللي هتنجح</b>')], [t('Medicine', 'الطب'), t('decision support software increases the <b>cure rate for cancer</b>', 'دعم القرار بيزوّد <b>نسبة الشفا من السرطان</b>')]]} />
          <${Grow} />
          <${Talk} who="curve">${X('A singer, a doctor, and a gene walk into a computer lab...', 'مغني ودكتور وجين دخلوا معمل كمبيوتر...')}</${Talk}>
          <${Hand}>${t('(our joke, their examples)', '(النكتة من عندنا، والأمثلة من المحاضرة)')}</${Hand}>`),

        page(html`
          <${H1}>${t('Rent it: SaaS and the cloud', 'أجّره: الـ SaaS والـ cloud')}</${H1}>
          ${S('Both are asked in <b>Sheet 3</b>, but have <b>no slide in Chapter 4</b>. The class lecture notes book explains them.', 'الاتنين في <b>Sheet 3</b>، بس <b>مالهمش slide في Chapter 4</b>. كتاب المحاضرات بيشرحهم.')}
          <${Def}>${X('<b>Software as a service (SaaS):</b> a service that allows organizations to <b>subscribe to Web-delivered application software</b>.', 'الـ <b>software as a service (SaaS)</b>: خدمة بتخلي المؤسسات <b>تشترك في application software بيوصل عن طريق الويب</b>.')}</${Def}>
          ${S('In most cases the company pays a <b>monthly service charge or a per-use fee</b>, instead of buying and installing the software.', 'وغالبًا بتدفع <b>اشتراك شهري أو على قد الاستخدام</b>، بدل ما تشتري البرنامج وتسطبه.')}
          <${Def}>${X('<b>Cloud computing:</b> the use of computing resources, <b>including software and data storage, on the Internet, rather than on local computers</b>.', 'الـ <b>cloud computing</b>: استخدام موارد الكمبيوتر، <b>زي البرامج وتخزين الداتا، على الإنترنت بدل الأجهزة اللي عندك</b>.')}</${Def}>
          ${S('Example: Google Drive.', 'مثال: Google Drive.')}
          <${Grow} />
          <${Hand}>${t('SaaS is one way to use the cloud: you rent a complete application.', 'الـ SaaS شكل من أشكال الـ cloud: بتأجر برنامج كامل.')}</${Hand}>`, t('SaaS and cloud', 'الـ SaaS والـ cloud')),

        page(html`
          <${H2}>${t('Cloud: pros and cons', 'الـ cloud: المميزات والعيوب')}</${H2}>
          <div className="hf-is7-two hf-in"><div className="k"><b className="t">${t('Pros', 'المميزات')}</b><ul>${(A ? ['التعاون سهل: بتشارك المستندات على الإنترنت', 'توفير: الشركة هي اللي بتدفع تمن الأجهزة في الأول', 'تزود أو تقلل الخدمة حسب الطلب'] : ['easy collaboration by sharing documents on the Internet', 'cost savings: the provider pays the high initial cost', 'easy to scale up or down with the demand']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ul></div>
          <div><b className="t">${t('Cons', 'العيوب')}</b><ul>${(A ? ['المعلومات ممكن يوصلها موظفين مش مصرح لهم أو hackers', 'أجهزة مقدم الخدمة ممكن تقف، أو تحصل عنده كارثة', 'صعب أحيانًا تربطه ببرامجك الموجودة'] : ['information can be compromised by unauthorized employees or hackers', 'the provider\'s computers may go down, or a disaster may stop them', 'hard to integrate with some existing software']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ul></div></div>
          <${Grow} />
          <${Talk} who="disk">${X('So nobody needs me anymore?', 'يعني خلاص محدش محتاجني؟')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('We do. Your cousins are working in the provider\'s building. (our joke)', 'محتاجينك. ولاد عمك شغالين في مبنى مقدم الخدمة. (هزار من عندنا)')}</${Talk}>`),

        examP('q-cloud', /computing refers to the use of computing resources/),
        page(html`
          <${H1}>${t('How do we talk to it?', 'بنكلمه إزاي؟')}</${H1}>
          <${Def}>${X('<b>Programming languages</b> are <b>sets of keywords, commands, symbols, and rules</b> for constructing statements that people can use to <b>communicate instructions to a computer</b>.', 'الـ <b>programming languages</b>: <b>مجموعات من الـ keywords والـ commands والرموز والقواعد</b>، بنبني بيها جمل عشان <b>نوصّل تعليمات للكمبيوتر</b>.')}</${Def}>
          <${Two} a=${['Program code', t('The <b>set of instructions</b> that signal the CPU to perform <b>circuit-switching operations</b>.', '<b>مجموعة التعليمات</b> اللي بتدي إشارة للـ CPU يعمل <b>circuit-switching operations</b>، يعني يفتح ويقفل دوائر.')]} b=${['Syntax', t('A <b>set of rules</b> associated with a programming language.', '<b>مجموعة القواعد</b> بتاعة لغة البرمجة.')]} />
          ${S('Different languages have different characteristics.', 'وكل لغة ليها خصائصها.')}
          <${Grow} />
          <${Talk} who="dev">${X('What to do: that is my <b>code</b>.', 'أعمل إيه: ده الـ <b>code</b> بتاعي.')}</${Talk}>
          <${Talk} who="compiler" flip=${true}>${X('How to write it correctly: that is the <b>syntax</b>. I check it ‡.', 'أكتبه صح إزاي: ده الـ <b>syntax</b>. وأنا اللي براجعه ‡.')}</${Talk}>`, t('Programming languages', 'لغات البرمجة')),

        examP('q-syn', /own set of rules/),

        page(html`<${Fig} name="is-generations" head=${t('From 0 and 1 to English', 'من الأصفار والوحايد لحد الإنجليزي')} />`),

        page(html`
          <${H2}>${t('Table 4.9: the generations', 'جدول 4.9: الأجيال')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="64px 1fr 50px" rows=${[['Gen.', 'Language', 'Date'], ['First', 'Machine language', '1940s'], ['Second', 'Assembly language', '1950s'], ['Third', 'High-level language', '1960s'], ['Fourth', 'Query and database languages', '1970s'], ['Beyond fourth', 'Natural and intelligent languages', '1980s']]} />
          <${Hand}>${t('One decade each, from the forties to the eighties.', 'كل جيل بعقد، من الأربعينات للتمانينات.')}</${Hand}>
          ${S('The higher the generation, the closer the statements are to <b>human language</b>, and the farther from the machine ‡.', 'كل ما الجيل يعلى، الجمل بتقرب من <b>لغة البني آدم</b> وتبعد عن الجهاز ‡.')}
          <${Grow} />
          <${Box} kind="watch">${S('The slide\'s last sample says "IF <b>gross pay</b> is greater than 40, THEN pay the employee overtime pay". The 40 only makes sense for <b>hours worked</b> ‡. In the exam, the sample still means a natural language.', 'آخر مثال في الـ slide بيقول إن الـ <b>gross pay</b> أكبر من 40 فادفع overtime. الـ 40 منطقية بس لو <b>ساعات شغل</b> ‡. وفي الامتحان المثال ده برضه natural language.')}</${Box}>`),

        page(html`
          <${Box} kind="pencil">${S('Match each sample with its language, from its shape only.', 'وصّل كل مثال باللغة بتاعته، من شكله بس.')}</${Box}>
          <${Match} id="gen" left=${['MVC', 'READ SALES', '00010101', 'PRINT EMPLOYEE NUMBER IF GROSS PAY&gt;1000', 'IF ... THEN pay the employee overtime pay'].map(L)} right=${['Machine', 'Assembly', 'High-level', 'Query and database', 'Natural and intelligent'].map(L)} answer=${[1, 2, 0, 3, 4]} />
          <${Grow} />
          <${Hand}>${t('only 0 and 1 / a short code / a command / a request with a condition / a sentence', 'أصفار ووحايد، اختصار، أمر، طلب بشرط، جملة كاملة')}</${Hand}>`),

        page(html`
          <${H2}>${t('Easier for nonprogrammers', 'أسهل على اللي مش مبرمجين')}</${H2}>
          ${S('<b>Visual, object-oriented, and artificial intelligence languages</b> are easier for nonprogrammers to use than older generation languages.', 'اللغات الـ <b>visual</b> والـ <b>object-oriented</b> ولغات الـ <b>artificial intelligence</b> أسهل على اللي مش مبرمجين من لغات الأجيال القديمة.')}
          <${Two} a=${['Visual', t('Use a <b>graphical or visual interface</b> for program development.', 'بتستخدم <b>واجهة رسومية</b> وإنت بتعمل البرنامج.')]} b=${['Object-oriented', t('Are <b>based on objects</b>.', '<b>مبنية على objects</b>.')]} />
          <${H2}>${t('Figure 4.21: reusable code', 'رسمة 4.21: الـ code بيتعاد استخدامه')}</${H2}>
          <div className="hf-is7-obj hf-in" dir="ltr"><div><b>Existing objects</b><span>Commercial objects</span><span className="o">Internally designed objects</span></div><b>+</b><div><b>New objects</b><span>Commercial objects</span><span className="o">Internally designed objects</span></div><div className="w">→ New object-oriented program</div></div>
          <${Grow} />
          <${Hand}>${t('Our picture: building blocks. Use the old ones again, add a few new ones.', 'تشبيه من عندنا: مكعبات. استخدم القديم تاني، وزوّد شوية جديد.')}</${Hand}>`, t('Languages and compiler', 'اللغات والـ compiler')),

        page(html`
          <${Interview} title=${t('The Compiler, exposed', 'الـ compiler على المكشوف')} sub=${t('This week\'s interview: the one between you and the machine. (our invention)', 'حوار الأسبوع: اللي واقف بينك وبين الجهاز (من خيالنا)')} lines=${A ? [
            ['المذيع', 'إنت لغة برمجة؟'], ['الـ compiler', 'لأ! أنا <b>برنامج خاص</b> (special software program).'],
            ['المذيع', 'وبتعمل إيه؟'], ['الـ compiler', 'بحوّل الـ <b>source code</b> بتاع المبرمج لتعليمات <b>machine language</b> مكونة من <b>binary digits</b>.'],
            ['المذيع', 'وبعدها بتشغّل البرنامج؟'], ['الـ compiler', 'لأ. شغلي في <b>المرحلة الأولى</b> بس: التحويل.'],
            ['المذيع', 'ومين بيشتغل في التانية؟'], ['الـ compiler', 'الـ <b>machine language program</b> نفسه، هو اللي بيتنفّذ.']
          ] : [
            ['Head First', 'Are you a programming language?'], ['Compiler', 'No! I am a <b>special software program</b>.'],
            ['Head First', 'And what do you do?'], ['Compiler', 'I convert the programmer\'s <b>source code</b> into <b>machine-language instructions consisting of binary digits</b>.'],
            ['Head First', 'Then you run the program?'], ['Compiler', 'No. I work only in <b>stage 1</b>: convert.'],
            ['Head First', 'So who works in stage 2?'], ['Compiler', 'The <b>machine language program</b> itself. That is what is executed.']
          ]} />`),

        page(html`<${Fig} name="is-compiler-stages" head=${t('Two stages, one compiler', 'مرحلتين و compiler واحد')} />`),

        page(html`
          <${H1}>${t('When software misbehaves', 'لما الـ software يغلط')}</${H1}>
          <${Def}>${X('<b>Software bug:</b> a <b>defect</b> in a computer program that <b>keeps it from performing as it is designed to perform</b>.', 'الـ <b>software bug</b>: <b>عيب</b> في البرنامج <b>بيمنعه يشتغل زي ما اتصمم</b>.')}</${Def}>
          <${Talk} who="bug">${X('I am small. But that total on your bill? That was me.', 'أنا صغير. بس فاكر المجموع الغلط في الفاتورة؟ ده أنا.')}</${Talk}>
          <${H2}>${t('Four tips to reduce the impact', 'أربع نصايح تقلل التأثير')}</${H2}>
          <${OL} items=${A ? ['<b>سجّل</b> كل البرامج، عشان توصلك تنبيهات الـ bugs والإصلاحات والـ patches.', 'بص في الـ <b>manual أو ملفات الـ read-me</b> على حلول بديلة (work-arounds).', 'ادخل على <b>صفحة الـ support</b> في موقع الشركة وهات الـ patches.', 'نزّل <b>آخر الـ updates</b>.'] : ['<b>Register</b> all software so that you receive bug alerts, fixes, and patches.', 'Check the <b>manual or read-me files</b> for work-arounds.', 'Access the <b>support area</b> of the manufacturer\'s Web site for patches.', '<b>Install the latest</b> software updates.']} />`, t('Bugs and licenses', 'الـ bugs والـ licenses')),

        page(html`
          <${H2}>${t('The issues on the list', 'القضايا اللي في القايمة')}</${H2}>
          ${S('The slide names <b>eight</b> major software issues and trends:', 'الـ slide عدّت <b>تمن</b> قضايا واتجاهات:')}
          <${TB} ltr=${true} plain=${true} cols="1fr 1fr" rows=${[['1. software bugs', '2. copyright'], ['3. software licensing', '4. open-source software'], ['5. shareware and public domain software', '6. multiorganizational software development'], ['7. software upgrades', '8. global software support']]} />
          ${S('Number 6 is only named. It has no slide of its own.', 'رقم 6 مذكور بالاسم بس، ومالوش slide.')}
          <${H2}>${t('Copyrights and licenses', 'الـ copyrights والـ licenses')}</${H2}>
          <${UL} items=${A ? ['أغلب البرامج <b>محمية بالقانون</b>، بـ copyright أو شروط license.', 'ساعات <b>استخدام مفتوح</b> على جهاز أو اتنين.', 'وساعات <b>بتدفع على قد استخدامك</b>: استخدمت أكتر تدفع أكتر.', 'وفيه برامج لازم تعمل لها <b>register أو activate</b> قبل ما تشتغل كاملة.'] : ['Most software products are <b>protected by law</b>, using copyright or licensing provisions.', 'Sometimes: <b>unlimited use</b> on one or two computers.', 'Sometimes: you <b>pay for your usage</b>. Use more, pay more.', 'Some software now requires that you <b>register or activate</b> it before it can be fully used.']} />`),

        page(html`
          <${H1}>${t('Family 1: single-user', 'العيلة الأولى: single-user')}</${H1}>
          <${TB} cols="92px 1fr" rows=${[['General', t('Installed and used on <b>one CPU</b> that is not accessed by other users over a network. Others cannot run it while connected to your computer.', 'على <b>CPU واحد</b> بس، ومحدش يوصله من الشبكة. وغيرك ما يقدرش يشغّله وهو متصل بجهازك.')], ['Perpetual', t('Install and use the software <b>indefinitely</b>. Technical support for a limited term, usually <b>90 days</b>.', 'تسطبه وتستخدمه <b>للأبد</b>. والدعم الفني لمدة محدودة، غالبًا <b>90 يوم</b>.')], ['Subscription', t('Use it for a <b>specified time period</b>. Usually includes support, upgrades, and patches released during the term.', 'تستخدمه <b>لمدة محددة</b>. وغالبًا معاه دعم و upgrades و patches اللي تنزل في المدة دي.')], ['Freeware', t('Offered as freeware by the author. <b>No fee</b> for use.', 'صاحبه مقدّمه freeware، و <b>من غير أي فلوس</b>.')], ['Shareware', t('A <b>limited trial period</b>. To continue, you must <b>pay a shareware fee</b>.', '<b>فترة تجربة محدودة</b>. وعشان تكمل لازم <b>تدفع shareware fee</b>.')]]} />
          <${H2}>${t('Subscription is over. Now what?', 'الاشتراك خلص. تعمل إيه؟')}</${H2}>
          <${OL} items=${A ? ['<b>تجدد</b> الاشتراك.', 'تشتري <b>perpetual license</b> بسعر مخفّض.', '<b>تمسح</b> البرنامج من الجهاز.'] : ['<b>Renew</b> the subscription.', 'Purchase a <b>perpetual license</b> at a discounted cost.', '<b>Remove</b> the software from the computer.']} />`),

        page(html`
          <${H1}>${t('Families 2 and 3', 'العيلة التانية والتالتة')}</${H1}>
          <${Hand}>${t('individual/multiuser', 'الـ individual/multiuser')}</${Hand}>
          <${TB} cols="92px 1fr" rows=${[['Volume', t('Install on a <b>certain number of computers</b>. A minimum purchase gives a <b>reduced price</b>. Usually one copy of the media and documentation, with the option to buy more.', 'على <b>عدد معين من الأجهزة</b>. ولازم حد أدنى من الشرا عشان <b>السعر يقل</b>. وغالبًا بييجي بنسخة واحدة من الـ media والـ documentation، وتقدر تشتري زيادة.')], ['Site / enterprise', t('Access at a <b>single location</b>. Typically <b>individually negotiated</b> with the publisher; provisions vary widely.', 'الاستخدام في <b>مكان واحد</b>. وغالبًا <b>بالتفاوض</b> مع الناشر، والشروط بتختلف كتير.')]]} />
          <${Hand}>${t('network/multiuser', 'الـ network/multiuser')}</${Hand}>
          <${TB} cols="92px 1fr" rows=${[['Per server', t('One copy on a file server. Devices that access it <b>simultaneously</b> are limited to the number of <b>CALs</b> (client access licenses).', 'نسخة واحدة على file server. والأجهزة اللي تدخل <b>في نفس الوقت</b> على قد عدد الـ <b>CALs</b> (client access licenses).')], ['Per seat', t('A license for <b>each</b> client computer or device. Typically used with a network license.', 'رخصة <b>لكل جهاز</b>. وغالبًا بتستخدم مع network license.')], ['Per processor', t('A license for <b>each processor</b> in the server. Usually <b>unlimited users</b>; no extra server licenses, CALs, or Internet connector licenses.', 'رخصة <b>لكل processor</b> في السيرفر. وغالبًا <b>عدد المستخدمين مفتوح</b>، ومن غير server licenses زيادة ولا CALs ولا Internet connector licenses.')]]} />`),
        page(html`<${Fig} name="is-server-cals" head=${t('Three ways to license a server', 'تلات طرق لترخيص السيرفر')} />`),

        page(html`
          <${H2}>${t('Which license? (6 scenes, ours)', 'أنهي license؟ (6 مواقف من عندنا)')}</${H2}>
          <${LicGame} />`),

        page(html`
          <${H1}>${t('Open source', 'الـ open source')}</${H1}>
          <${Def}>${X('<b>Open-source software:</b> software <b>freely available to anyone in a form that can be easily modified</b>.', 'الـ <b>open-source software</b>: برنامج <b>متاح لأي حد مجانًا، وفي شكل يتعدل بسهولة</b>.')}</${Def}>
          ${S('Sheet 3 says it this way: it makes its <b>source code available so that others may modify it</b>.', 'و Sheet 3 بيقولها كده: بيتيح الـ <b>source code عشان غيره يقدر يعدله</b>.')}
          <${P} small=${true}>${X('Widely used packages: <b>Linux OS, FreeBSD, Apache, Sendmail, Perl</b>.', 'أشهر الأمثلة:<span class="ltr">Linux OS, FreeBSD, Apache, Sendmail, Perl</span>')}</${P}>
          <${Two} a=${[t('Benefits', 'المميزات'), t('Often <b>more reliable and secure</b> than commercial software. Free to get, and can be changed to fit the business.', 'غالبًا <b>أكتر اعتمادية وأمان</b> من البرامج التجارية. ومجاني، وتقدر تعدله على شغلك.')]} b=${[t('Drawback', 'العيب'), t('Can contain <b>hidden costs</b>, particularly for <b>user support</b> or <b>solving problems</b>.', 'ممكن يبقى فيه <b>تكاليف مستخبية</b>، خصوصًا الـ <b>user support</b> و <b>حل المشاكل</b>.')]} />
          <${Grow} />
          <${Hand}>${t('Our picture: a free kitten. Taking it home costs nothing. Feeding it does.', 'تشبيه من عندنا: قطة ببلاش. تاخدها البيت من غير فلوس، بس أكلها بفلوس.')}</${Hand}>`, t('Open source and free software', 'الـ open source والبرامج المجانية')),

        examP('q-os', /source code available so that others may modify it\. Is called/),

        page(html`
          <${H2}>${t('Free, but closed', 'ببلاش بس مقفول')}</${H2}>
          <${Def}>${X('<b>Shareware and freeware:</b> software that is <b>very inexpensive or free, but whose source code cannot be modified</b>.', 'الـ <b>shareware والـ freeware</b>: برامج <b>رخيصة جدًا أو ببلاش، بس الـ source code بتاعها مينفعش يتعدل</b>.')}</${Def}>
          <${Two} a=${['Freeware', t('<b>No fee</b> at all.', '<b>من غير فلوس</b> خالص.')]} b=${['Shareware', t('A <b>limited trial period</b>, then you must <b>pay a shareware fee</b>.', '<b>فترة تجربة</b>، وبعدها لازم <b>تدفع shareware fee</b>.')]} />
          <${Def}>${X('<b>Public domain software:</b> shareware and freeware that is <b>in the public domain</b>.', 'الـ <b>public domain software</b>: shareware و freeware موجودين <b>في الملكية العامة</b> (public domain).')}</${Def}>
          ${S('That is the slide\'s wording. In the strict legal sense, public domain means that nobody holds a copyright on it ‡.', 'ده كلام الـ slide. والمعنى القانوني الدقيق: محدش ليه copyright عليه ‡.')}
          <${Grow} />
          <${Box} kind="brain">${S('You can use it for nothing. Does that mean you can open it and change it?', 'بتستخدمه ببلاش. هل ده معناه إنك تقدر تفتحه وتعدّل فيه؟')}</${Box}>`),

        page(html`<${Fig} name="is-free-days" head=${t('Two questions, three kinds', 'سؤالين وتلات أنواع')} />`),

        examP('q-fw', /^Freeware is the software/),

        page(html`
          <${H2}>${t('Freeware examples (Table 4.13)', 'أمثلة الـ freeware (جدول 4.13)')}</${H2}>
          <${TB} ltr=${true} cols="110px 1fr" rows=${[['Adobe Reader', 'viewing Adobe PDF documents'], ['AVG Anti-Virus', 'antivirus security'], ['IrfanView', 'photo editing'], ['Pidgin', 'instant messaging'], ['Thunderbird', 'email, news, and chat'], ['WinPatrol', 'anti-malware']]} />
          <${Grow} />
          <${Box} kind="watch">${S('<b>Thunderbird</b> is in the freeware table (4.13) <b>and</b> in an open-source table (4.10). Its source code is open, and so is Pidgin\'s ‡. For a safe freeware example write <b>Adobe Reader</b> or <b>AVG Anti-Virus</b>.', 'برنامج <b>Thunderbird</b> موجود في جدول الـ freeware (4.13) <b>وكمان</b> في جدول الـ open source (4.10). الـ source code بتاعه مفتوح، وكمان Pidgin ‡. الأضمن في مثال الـ freeware تكتب <b>Adobe Reader</b> أو <b>AVG Anti-Virus</b>.')}</${Box}>`),

        page(html`
          <${H2}>${t('Open-source examples (4.10, 4.14)', 'أمثلة الـ open source (جدولين)')}</${H2}>
          <${TB} ltr=${true} cols="116px 1fr" rows=${[['Operating system', 'Linux'], ['Application software', 'Apache OpenOffice'], ['Database software', 'MySQL'], ['Internet browser', 'Mozilla Firefox'], ['Photo editing', 'Gimp'], ['Project management', 'OpenProj (4.10), ProjectLibre Open Project (4.14)'], ['Personal accounting', 'Grisbi'], ['E-mail', 'Thunderbird (4.10 only)'], ['Web publishing', 'Drupal (4.14 only)']]} />
          <${Grow} />
          <${Hand}>${t('For the exam keep four: Linux, Apache OpenOffice, MySQL, Mozilla Firefox.', 'للامتحان كفاية أربعة: Linux و Apache OpenOffice و MySQL و Mozilla Firefox.')}</${Hand}>`),

        page(html`
          <${H1}>${t('A new version is out', 'نزل إصدار جديد')}</${H1}>
          ${S('Software companies <b>revise their programs and sell new versions periodically</b>. Upgrades usually cost <b>much less than the original purchase price</b>.', 'الشركات <b>بتراجع برامجها وتبيع نسخ جديدة كل فترة</b>. والـ upgrade غالبًا <b>أرخص بكتير من سعر الشرا الأصلي</b>.')}
          <div className="hf-is7-two hf-in"><div className="k"><b className="t">${t('Good', 'الحلو')}</b><ul>${(A ? ['<b>دخل زيادة</b> لشركات البرمجيات', '<b>إمكانيات جديدة</b> وجودة أحسن للمستخدم', 'إصلاحات للـ bugs'] : ['increased <b>revenue</b> for software manufacturers', 'useful new <b>functionality</b> and improved <b>quality</b> for users', 'bug fixes']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ul></div>
          <div><b className="t">${t('Bad', 'الوحش')}</b><ul>${(A ? ['بتدفع تاني، حتى لو الجديد قليل', 'ممكن يبقى فيها <b>bugs</b> جديدة', 'وقت للتسطيب والتعلم ‡', 'تعديلاتك ممكن تتعاد'] : ['you pay again even when little is new', 'can contain new <b>bugs</b> or errors', 'time to install, test, and learn ‡', 'customized features may have to be redone']).map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ul></div></div>
          <${Box} kind="watch">${S('Revised software <b>may or may not</b> offer major additional capabilities.', 'النسخة الجديدة <b>ممكن يبقى فيها</b> إضافات كبيرة، و <b>ممكن لأ</b>.')}</${Box}>
          <${H2}>${t('Global software support', 'الـ global software support')}</${H2}>
          ${S('The challenge: adequate support for customers in <b>all locations of the world</b>. The trend: <b>outsourcing</b> it to one or more <b>third-party distributors</b>.', 'التحدي: دعم كويس للعملاء <b>في كل مكان في العالم</b>. والاتجاه: <b>يسندوه</b> لموزع أو أكتر من بره الشركة (<b>third-party distributors</b>).')}`, t('Upgrades and support', 'الـ upgrades والـ support')),

        examP('q-up', /important source of increased revenue/),

        page(html`
          <${Dumb} qa=${A ? [
            ['الإيميل workgroup ولا groupware؟', 'جدول 4.1 حاطه في الـ workgroup. والـ groupware نفسه جزء من الـ workgroup، ومثاله Microsoft Exchange Server وفيه خصائص إيميل.'],
            ['الـ Windows يبقى proprietary ولا off-the-shelf؟', 'في المقارنة بينهم هو off-the-shelf ‡، لأنه بيتباع لكل الناس. وهو proprietary بمعنى إن الـ source code مقفول.'],
            ['الـ open source ببلاش، يبقى مفيش مصاريف؟', 'مجاني تاخده، بس ممكن يبقى فيه تكاليف مستخبية للـ support وحل المشاكل.'],
            ['شركة عندها 50 جهاز ومعاها 20 CALs. كده مخالفة؟', 'لأ، طول ما الأجهزة اللي داخلة على السيرفر <b>في نفس الوقت</b> 20 أو أقل.']
          ] : [
            ['Is email workgroup software or groupware?', 'Table 4.1 puts it under workgroup. Groupware is itself part of workgroup software, and its example, Microsoft Exchange Server, has email features.'],
            ['Is Windows proprietary or off-the-shelf?', 'In a comparison of the two it is off-the-shelf ‡: it is sold to everybody. It is proprietary only in the closed source meaning.'],
            ['Open source is free, so it costs nothing?', 'It is free to get. It can still have hidden costs for support and solving problems.'],
            ['50 devices and only 20 CALs. Is that illegal?', 'No, as long as at most 20 devices access that server <b>at the same time</b>.']
          ]} />`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${H2}>${t('Written: types and comparison', 'مقالي: الأنواع والمقارنة')}</${H2}>
          <${Box} kind="exam" title="Final 2025/26 (4)"><p className="hf-p small" dir="ltr">Compare between Proprietary software and Off-the-shelf software and give an example for each type.</p><p className="hf-p small" dir="ltr"><b>Final 2022/23 (4):</b> Distinguish between proprietary software and off-the-shelf software.</p></${Box}>
          <${Reveal} id="w1">${S('Both definitions. Then compare <b>fit</b> (exactly what you need, or unused and missing features), <b>time and cost</b> (long and many resources, or lower initial cost), <b>support and quality</b> (your own staff, or tested by many firms). Example: Amazon.com Web site, and its payroll.', 'التعريفين. وبعدها قارن في <b>الملاءمة</b> (بالظبط اللي محتاجه، ولا features ناقصة أو زيادة)، و <b>الوقت والتكلفة</b> (وقت وموارد كتير، ولا تكلفة أقل في الأول)، و <b>الدعم والجودة</b> (فريقك، ولا متجرّب عند شركات كتير). المثال: موقع Amazon.com والمرتبات بتاعتها.')}</${Reveal}>
          <${Box} kind="exam" title="Final 2024/25 (5)"><p className="hf-p small" dir="ltr">What are the Application software types? Explain each of them.</p></${Box}>
          <${Reveal} id="w2">${S('Draw <b>Figure 4.13</b>. Proprietary and off-the-shelf: definition, advantages, disadvantages, example. Then add the spheres: personal, workgroup, enterprise.', 'ارسم <b>رسمة 4.13</b>. واكتب الـ proprietary والـ off-the-shelf: تعريف ومميزات وعيوب ومثال. وزوّد الـ spheres: personal و workgroup و enterprise.')}</${Reveal}>`),

        page(html`
          <${H2}>${t('Written: the differences', 'مقالي: الفروق')}</${H2}>
          <${Box} kind="exam" title="Summer 2026/27 (5)"><p className="hf-p small" dir="ltr">Explain the difference between Groupware and Workgroup Application Software. Support your answer with examples for each one.</p></${Box}>
          <${Reveal} id="w3">${S('Two definitions, then <b>scope</b> (wide, or made for collaboration), <b>focus</b>, <b>relation</b> (every groupware is workgroup software). Examples: email, group scheduling, shared work; Microsoft Exchange Server.', 'التعريفين، وبعدهم <b>النطاق</b> (واسع، ولا مخصوص للتعاون)، و <b>التركيز</b>، و <b>العلاقة</b> (كل groupware هو workgroup software). الأمثلة: الإيميل وجدولة المواعيد والشغل المشترك، وللـ groupware اكتب Microsoft Exchange Server.')}</${Reveal}>
          <${Box} kind="exam" title="Final 2023/24 (4)"><p className="hf-p small" dir="ltr">Distinguish between open source, Shareware license and freeware license software.</p></${Box}>
          <${Reveal} id="w4">${S('<b>Open source:</b> free and modifiable (Linux). <b>Freeware:</b> no fee, not modifiable (Adobe Reader). <b>Shareware:</b> free for a limited trial, then a fee, not modifiable.', 'الـ <b>open source</b>: ببلاش ويتعدل، زي Linux. والـ <b>freeware</b>: من غير فلوس وما يتعدلش، زي Adobe Reader. والـ <b>shareware</b>: تجربة لمدة محدودة وبعدها فلوس، وما يتعدلش.')}</${Reveal}>`),

        page(html`
          <${H2}>${t('Sheet 3, short answers', 'أسئلة Sheet 3 في كلمتين')}</${H2}>
          ${[['x1', 'What is software as a service (SaaS)?', 'Subscribe to Web-delivered application software; usually a monthly or per-use fee ‡', 'اشتراك في application software عن طريق الويب، وغالبًا بفلوس كل شهر أو على قد الاستخدام ‡'], ['x2', 'What is cloud computing? Pros and cons?', 'Software and data storage on the Internet, not on local computers. Pro: sharing. Con: security', 'البرامج والتخزين على الإنترنت بدل جهازك. الميزة التعاون، والعيب أمان المعلومات'], ['x3', 'Open-source software for a business: benefits and drawbacks?', 'Free, modifiable, often more reliable and secure; hidden costs for support', 'مجاني ويتعدل وغالبًا أكتر أمان، بس فيه تكاليف مستخبية للـ support'], ['x4', 'Frequent software upgrades: advantages and disadvantages?', 'Revenue, new functionality, quality; but paying again, maybe little new, maybe new bugs', 'دخل وإمكانيات وجودة، بس بتدفع تاني، وممكن الجديد قليل أو فيه bugs'], ['x5', 'Freeware or open source: what is the difference?', 'Not the price: the right and the ability to change the source code', 'مش السعر، الفرق في إمكانية تعديل الـ source code']].map(([id, q, e, a]) => html`<div key=${id}><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}><${P} small=${true}>${t(e, a)}</${P}></${Reveal}></div>`)}`),

        page(html`<${Box} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${pq('p-hid', /can contain hidden costs/)}<${Gap} h=${10} />${pq('p-upg', /usually cost more than/)}</${Box}>`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ <b>proprietary</b> فريد وملك اللي بيستخدمه. والـ <b>off-the-shelf</b> جاهز من vendor. والمثال Amazon.com.', 'التلات spheres: personal لواحد، و workgroup لفريق، و enterprise للكل.', 'الـ suite حزمة زي Office. والـ integrated package أرخص زي Works.', 'الـ <b>groupware</b> جزء من الـ workgroup software.', 'الـ <b>ERP</b> برامج متكاملة لمؤسسة عالمية متعددة المواقع.', 'الـ <b>syntax</b> قواعد، والـ <b>code</b> تعليمات.', 'الأجيال: machine، ثم assembly، ثم high-level، ثم query، ثم natural.', 'الـ <b>compiler</b> بيحوّل بس، واللي بيتنفذ الـ machine language program.', 'الـ <b>bug</b> عيب، ونصايحه أربعة. والـ licenses تلات عائلات: 5 و 2 و 3.', 'الـ <b>open source</b> يتعدل. والـ freeware والـ shareware لأ.'
          ] : [
            '<b>Proprietary:</b> one-of-a-kind, owned by its user. <b>Off-the-shelf:</b> from a vendor, for common needs. Example: Amazon.com.', 'Spheres: personal (one), workgroup (a team), enterprise (everybody).', 'Suite = a bundle (Office). Integrated package = less money (Works).', '<b>Groupware</b> is part of workgroup software.', '<b>ERP:</b> integrated programs for a multisite, global organization.', '<b>Syntax</b> = rules. <b>Code</b> = instructions.', 'Generations: machine, assembly, high-level, query, natural.', 'The <b>compiler</b> only converts. The machine language program is executed.', '<b>Bug</b> = defect; four tips. Licenses: three families, 5 + 2 + 3.', '<b>Open source</b> can be modified. Freeware and shareware cannot.'
          ]} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('License granted.', 'الـ license اتفعّلت.')}</${H1}>
            <${P}>${t('Yours is perpetual: use what you learned, indefinitely.', 'والـ license بتاعتك perpetual: استخدم اللي اتعلمته للأبد.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [7], t: Date.now() } }}>${t('Take the Lecture 7 quiz', 'حل كويز المحاضرة 7')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 7, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 7, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
