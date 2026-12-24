// Head First chapter for Mobile Application Development Lecture 1 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Android and the Open Handset Alliance, from .java to .apk, the development process, the architecture, the four core components, the project files, the manifest,
// Gradle, the home screen and the storage options. Every fact comes from the lecture's notes (‡ = not on the slides, or a corrected slide).
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob1')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob1';
    s.textContent = `
.hfb .hf-code, .hfb .hf-mob1-tb, .hfb .hf-mob1-tf code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-mob1-c .hf-code, .hfb .hf-mob1-c.hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-mob1-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob1-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:5px 9px; margin:4px 0; } .hfb .hf-mob1-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-mob1-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob1-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob1-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob1-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob1-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob1-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-mob1-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob1-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob1-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob1-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob1-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob1-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob1-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob1-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob1-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob1-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob1-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob1-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-mob1-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-mob1-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-mob1-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob1-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob1-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob1-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob1-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob1-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob1-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob1-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob1-stk{ display:grid; gap:4px; direction:ltr; text-align:center; } .hfb .hf-mob1-stk > div, .hfb .hf-mob1-stk .hf-mob1-in > div{ border:1.6px solid var(--hf-line); border-radius:7px; background:var(--paper); padding:6px 7px; font:600 13.5px/1.28 var(--body); color:var(--ink); min-width:0; } .hfb .hf-mob1-stk b{ display:block; font-weight:800; color:var(--hf-k); }
.hfb .hf-mob1-stk > div.hf-mob1-in{ display:grid; grid-template-columns:1.2fr 1fr; gap:4px; border:0; padding:0; background:none; }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-mob1-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob1-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob1-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  H.chapters.mob[1] = {
    title: 'Introduction to Android', kicker: 'Chapter 1', run: 'introduction to android',
    ar: { title: 'مقدمة في Android', kicker: 'الفصل 1', run: 'مقدمة في الـ Android' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 1), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[1]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true);
      const ex = (...qs) => html`<div className="hf-mob1-snug"><${Box} kind="exam">${qs.map((q, i) => html`<div key=${i} style=${{ marginTop: i ? '10px' : 0 }}>${q}</div>`)}</${Box}></div>`;
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob1-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-mob1-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob1-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob1-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Your phone knows the weather, rings when somebody calls, and plays music while you read. Is that <b>one</b> program, or many parts that work together?', 'موبايلك عارف الجو، وبيرن لما حد يكلمك، وبيشغل أغاني وإنت بتقرا. ده برنامج <b>واحد</b>، ولا أجزاء كتير شغالة مع بعض؟')}</${Box}>
          <${Reveal} id="b0">${S('Many parts. Even <b>one</b> app is built from up to four kinds of components: <b>activity, service, broadcast receiver, content provider</b>. This chapter names all the parts.', 'أجزاء كتير. حتى البرنامج <b>الواحد</b> بيتبني من أربع أنواع مكونات: <b>activity و service و broadcast receiver و content provider</b>. والفصل ده بيعرفك على كل الأجزاء.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('Two essays come from here: <b>the four components</b> and <b>the manifest</b>. Write them by hand.', 'فيه مقالين بييجوا من هنا: <b>المكونات الأربعة</b> و<b>الـ manifest</b>. اكتبهم بإيدك.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">1</span><span className="t">${t('Android, its layers, its files', 'الـ Android وطبقاته وملفاته')}</span></div></div>
          <${H1}>${t('What is inside that phone?', 'إيه اللي جوه الموبايل ده؟')}</${H1}>
          <${Talk} who="dev">${X('I know Java. So I can write an app tonight?', 'أنا عارف Java. يعني أكتب app الليلة؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('The language, yes. But first learn <b>who runs your code</b>, and <b>which file goes where</b>.', 'اللغة تمام. بس الأول اعرف <b>مين بيشغل الكود بتاعك</b>، و<b>أنهي ملف بيروح فين</b>.')}</${Talk}>
          <${Def}>${X('<b>Mobile application development:</b> the set of <b>processes and procedures</b> involved in <b>writing software</b> for <b>small, wireless computing devices</b> such as smartphones or tablets.', 'تعريف <b>mobile application development</b>: مجموعة <b>عمليات وإجراءات</b> لـ <b>كتابة software</b> لأجهزة <b>صغيرة لاسلكية</b> زي الموبايل والتابلت.')}</${Def}>`, 0),

        page(html`
          <${H2}>${t('So what is Android?', 'طب يعني إيه Android؟')}</${H2}>
          <${Def}>${X('<b>Android</b> is a <b>Linux-based operating system</b> for mobile devices. It is <b>open source</b> and distributed <b>free of charge</b>.', 'الـ <b>Android</b> هو <b>نظام تشغيل مبني على Linux</b> للموبايل. <b>مفتوح المصدر</b> وبيتوزع <b>مجانا</b>.')}</${Def}>
          <${P}>${X('It is developed by the <b>Open Handset Alliance</b>, more than <b>80</b> technology and mobile companies, <b>and Google Inc.</b>', 'اللي بيطوره <b>Open Handset Alliance</b>، تحالف فيه أكتر من <b>80</b> شركة، <b>ومعاهم Google</b>.')}</${P}>
          <${Box} kind="watch">${S('"Android is developed by Google" is <b>False</b> in the sheet: Google is not alone. And the <b>owner</b> of the platform in the exam is the <b>Open Handset Alliance</b>.', 'الجملة دي إجابتها <b>False</b> في الشيت، لأن Google مش لوحدها:<span class="ltr">"Android is developed by Google"</span> و<b>صاحب</b> الـ platform في الامتحان هو <b>Open Handset Alliance</b>.')}</${Box}>
          ${S('It arrives with <b>native applications</b>: telephony, messaging, email, contacts, calendar, entertainment, multimedia, location services, mapping, social interaction.', 'بييجي معاه <b>برامج جاهزة</b>: مكالمات ورسايل وإيميل وأسماء ونتيجة وترفيه وميديا ومواقع وخرايط وتواصل.')}`, 0),

        page(ex(mq('q-is', /^Android is:/), mq('q-own', /Who owns the Android platform/)), 0),

        page(html`
          <${H2}>${t('What does it take from Linux?', 'بياخد إيه من Linux؟')}</${H2}>
          <${P}>${X('Linux provides the <b>core system services</b>. There are five:', 'الـ Linux بيقدم <b>خدمات النظام الأساسية</b>، وهم خمسة:')}</${P}>
          <${OL} items=${A ? ['الأمان: <b>security</b>', 'إدارة الذاكرة: <b>memory management</b>', 'إدارة الـ processes: <b>process management</b>', 'إدارة الطاقة: <b>power management</b>', 'تعريفات الأجهزة: <b>hardware drivers</b>'] : ['<b>security</b>', '<b>memory</b> management', '<b>process</b> management', '<b>power</b> management', 'hardware <b>drivers</b>']} />
          <${H3}>${t('Where apps are sold', 'البرامج بتتباع فين؟')}</${H3}>
          ${S('Google provides an online <b>electronic market</b> where developers sell their apps. The book names it <b>Google Play</b>, and adds SlideME, Opera Mobile Store, Mobango, F-droid and the Amazon Appstore.', 'فيه <b>سوق إلكتروني</b> من Google المبرمجين بيبيعوا فيه. الكتاب بيسميه <b>Google Play</b>، وبيزود عليه متاجر تانية:<span class="ltr">SlideME, Opera Mobile Store, Mobango, F-droid, Amazon Appstore</span>')}`, 0),

        page(html`
          <${H2}>${t('API: two programs shake hands', 'الـ API: برنامجين بيسلموا على بعض')}</${H2}>
          <${Def}>${X('<b>API (Application Programming Interface):</b> a mechanism that enables <b>two software components to communicate</b> with each other using a set of <b>definitions and protocols</b>.', 'الـ <b>API</b> (<bdi dir="ltr">Application Programming Interface</bdi>): طريقة بتخلي <b>برنامجين يكلموا بعض</b> عن طريق مجموعة <b>تعريفات وبروتوكولات</b>.')}</${Def}>
          <${Talk} who="cust">${X('How does my phone know it will rain?', 'موبايلي عرف منين إنها هتمطر؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('I am the <b>weather system</b>. I hold the daily data. Your app asks me <b>through the API</b>.', 'أنا <b>نظام الطقس</b>، والبيانات اليومية عندي. والبرنامج بتاعك بيسألني <b>عن طريق الـ API</b>.')}</${Talk}>
          <${P}>${X('That is the example of the slide. In the same way, Java developers use the <b>Android API</b> to extend the functionality of the devices.', 'ده مثال السلايد. وبنفس الفكرة مبرمجين الـ Java بيستخدموا <b>الـ Android API</b> عشان يزودوا إمكانيات الجهاز.')}</${P}>`, 0),

        page(html`
          <${H2}>${t('The alliance: five groups', 'التحالف: خمس مجموعات')}</${H2}>
          <${TB} cols="1fr 1.25fr" rows=${A ? [['المجموعة وشغلها ‡', 'أمثلة من السلايد'], ['شركات الاتصالات (operators): بتدير الشبكات', 'Vodafone, T-Mobile, China Mobile, Telefónica'], ['شركات الـ software: بتكتب البرامج', 'Google, eBay, Nuance Comm., PacketVideo'], ['شركات الـ commercialization: بتنزل المنتج السوق', 'Accenture, Aplix, Wind River Systems'], ['شركات الـ semiconductor: بتعمل الـ chips', 'ARM, Intel, Qualcomm, Nvidia, MediaTek'], ['مصنعين الـ handset: بيعملوا الموبايل', 'Samsung, HTC, LG, Motorola, ASUS']] : [['Group, and its job ‡', 'Some members on the slide'], ['Operators: run the networks', 'Vodafone, T-Mobile, China Mobile, Telefónica'], ['Software companies: write the programs', 'Google, eBay, Nuance Comm., PacketVideo'], ['Commercialization: bring products to market', 'Accenture, Aplix, Wind River Systems'], ['Semiconductor: make the chips', 'ARM, Intel, Qualcomm, Nvidia, MediaTek'], ['Handset manufacturers: build the phones', 'Samsung, HTC, LG, Motorola, ASUS']]} />
          ${S('Learn the <b>five names</b>. The full list of members is in the notes.', 'احفظ <b>الخمس أسماء</b>. والقايمة الكاملة للشركات في الشرح.')}
          <${Hand}>${t('network, program, market, chip, phone', 'شبكة، برنامج، سوق، شريحة، موبايل')}</${Hand}>`, 1),

        page(html`
          <${H2}>${t('Your Java, their machine', 'الـ Java بتاعتك، والماكينة بتاعتهم')}</${H2}>
          <${P}>${X('Apps are <b>built using Java</b> and the new <b>SDK libraries</b> (Software Development Kit). Some Java libraries have <b>no support</b>: <b>Swing and AWT</b>.', 'البرامج <b>بتتكتب بـ Java</b> ومعاها <b>مكتبات الـ SDK</b> الجديدة (Software Development Kit). وفيه مكتبات Java <b>مش مدعومة</b>: زي <b>Swing و AWT</b>.')}</${P}>
          <${P}>${X('The code ends as <b>Dalvik byte code</b>, a <code>.dex</code> file, optimized for mobile: better <b>memory management</b> and <b>battery</b> use.', 'الكود في الآخر بيبقى <b>Dalvik byte code</b> في ملف <code>.dex</code>، معمول للموبايل: <b>ذاكرة</b> و<b>بطارية</b> أحسن.')}</${P}>
          <${TB} cols="1fr 1fr 1fr" rows=${A ? [['الأداة', 'بتاخد', 'بتطلع'], ['هي javac', 'ملفات <code>.java</code>', 'ملفات <code>.class</code>: الـ Java byte code'], ['هي الـ Dex compiler (dx)', '<b>كل</b> ملفات الـ <code>.class</code>', '<b>ملف واحد</b> <code>.dex</code>'], ['هي aapt', 'الـ <code>.dex</code> والـ resources', 'ملف <code>.apk</code>']] : [['Tool', 'Takes', 'Gives'], ['javac, the Java compiler', '<code>.java</code> files', '<code>.class</code> files: Java byte code'], ['dx, the Dex compiler', '<b>all</b> the <code>.class</code> files', '<b>one</b> <code>.dex</code> file'], ['aapt, the packaging tool', 'the <code>.dex</code> and the resources', 'the <code>.apk</code> file']]} />
          ${S('Then the Dalvik VM interprets the .dex.', 'وفي الآخر الـ Dalvik VM بتشغل الـ dex.')}`, 2),

        page(html`<${H2}>${t('Build it yourself', 'ابنيه بنفسك')}</${H2}><${Fig} name="mo-1-build" />`, 2),

        page(html`
          <${H2}>${t('Short names, long marks', 'اختصارات عليها درجات')}</${H2}>
          <${TB} cols="58px 1fr" rows=${A ? [['الاسم', 'معناه وشغله'], ['DVM', '<b>Dalvik Virtual Machine</b>: الـ virtual machine بتاعة Android، نوع من الـ JVM <b>متظبط للموبايل</b> (ذاكرة وبطارية وأداء)'], ['APK', '<b>Android Package Kit</b>: الملف المتغلف اللي بينزل على الموبايل'], ['aapt', '<b>Android Assets Packaging Tool</b>: بتعمل التغليف (كتاب)'], ['IDE', '<b>Integrated Development Environment</b>: بيعمل كل الخطوات بدالك']] : [['Name', 'Meaning and job'], ['DVM', '<b>Dalvik Virtual Machine</b>: the one Android uses, a kind of Java VM <b>optimized for mobile</b> (memory, battery life, performance)'], ['APK', '<b>Android Package Kit</b>: the packaged file that is installed on the phone'], ['aapt', '<b>Android Assets Packaging Tool</b>: does the packaging (book)'], ['IDE', '<b>Integrated Development Environment</b>: handles the entire process for you']]} />
          ${S('The slide names <b>Eclipse</b> as the IDE. Today we use <b>Android Studio</b>, Google\'s official one, which replaced it.', 'السلايد كاتبة <b>Eclipse</b> كـ IDE. ودلوقتي بنستخدم <b>Android Studio</b>، الرسمي من Google، وهو اللي حل مكانه.')}
          ${S('Book: Dalvik was written by <b>Dan Bornstein</b> and named after a town in Iceland.', 'من الكتاب: اللي كتب Dalvik هو <b>Dan Bornstein</b>، وسماه على اسم بلد في أيسلندا.')}`, 2),

        page(ex(mq('q-vm', /^Which of the following virtual machine/), mq('q-dexc', /converts Java byte code into Dalvik/)), 2),
        page(ex(mq('q-lang', /^Android is based on the following programming/), mq('q-apk', /^APK stands for/)), 2),

        page(html`
          <${Fireside} sub=${t('Tonight: Dalvik and ART (older slides)', 'الليلة: Dalvik و ART (من السلايدز القديمة)')} />
          <${Chat} names=${['Dalvik', 'ART']} lines=${A ? [[0, 'أنا الأصل. الامتحان عارف اسمي.'], [1, 'وأنا <b>Android Run Time</b>. من أول <b>Lollipop</b> أخدت مكانك بالكامل.'], [0, 'أنا بحول الـ bytecode <b>كل مرة</b> البرنامج يفتح.'], [1, 'وأنا بحوله <b>مرة واحدة</b>، <b>وقت التسطيب</b>. فالـ CPU بيرتاح.'], [0, 'ماشي، بس في الورقة هيختاروني أنا.']] : [[0, 'I am the original. The exam knows my name.'], [1, 'I am the <b>Android Run Time</b>. From <b>Lollipop</b> on I replaced you completely.'], [0, 'I convert the bytecode <b>every time</b> you launch an app.'], [1, 'I convert it <b>once, during the installation</b>. CPU execution is easier.'], [0, 'Fine. But on the paper they still choose me.']]} />
          <${Box} kind="watch">${S('Asked for the virtual machine of Android? The expected answer is still <b>Dalvik</b>.', 'لو سألوك عن الـ virtual machine بتاعة Android، الإجابة المطلوبة لسه <b>Dalvik</b>.')}</${Box}>`, 2),


        page(html`<${Box} kind="exam">${tf('tf1', [/^Android is developed by Google/, /^Android is an open source/, /^DVM stands for/, /Java class is converted into dex/])}</${Box}>`, 2),

        page(html`
          <${H2}>${t('Four phases, eight steps', 'أربع مراحل، تمن خطوات')}</${H2}>
          <${TB} cols="92px 1fr" rows=${A ? [['المرحلة', 'الخطوات'], ['Setup', '<b>1.</b> جهز بيئة التطوير: الـ SDK والأدوات والـ platforms<br><b>2.</b> جهز الـ AVDs والأجهزة للتجربة'], ['Development', '<b>3.</b> اعمل البرنامج: source code و resource files و manifest'], ['Debugging and testing', '<b>4.</b> ابني وشغل في <b>debug mode</b><br><b>5.</b> صلح الأخطاء بأدوات الـ debugging والـ logging<br><b>6.</b> اختبر بالـ testing framework'], ['Publishing', '<b>7.</b> جهز للنشر: configure و build و test في <b>release mode</b><br><b>8.</b> انشر: دعاية وبيع وتوزيع على المستخدمين']] : [['Phase', 'Steps'], ['Setup', '<b>1.</b> Set up the environment: SDK, development tools, platforms<br><b>2.</b> Set up AVDs and devices for testing'], ['Development', '<b>3.</b> Create the application: source code, resource files, manifest'], ['Debugging and testing', '<b>4.</b> Build and run in <b>debug mode</b><br><b>5.</b> Debug with the debugging and logging tools<br><b>6.</b> Test with the testing and instrumentation framework'], ['Publishing', '<b>7.</b> Prepare for release: configure, build and test in <b>release mode</b><br><b>8.</b> Release: publicize, sell and distribute to users']]} />
          <${Hand} red=${true}>${t('debug mode to test, release mode to publish', 'التجربة debug، والنشر release')}</${Hand}>`, 3),

        page(html`
          <${H2}>${t('A phone made of software', 'موبايل معمول من software')}</${H2}>
          <${P}>${X('<b>AVD = Android Virtual Device:</b> a software simulation (emulator) of a phone or tablet on your computer.', 'الـ <b>AVD</b> يعني <b>Android Virtual Device</b>: موبايل أو تابلت وهمي (emulator) على الكمبيوتر.')}</${P}>
          ${S('Older slides: on a <b>real device</b> the app runs <b>faster</b> and it is a better test, but it must be plugged into the PC.', 'من السلايدز القديمة: على <b>الموبايل الحقيقي</b> البرنامج <b>أسرع</b> والتجربة أصدق، بس لازم يتوصل بالكمبيوتر.')}
          <${H3}>${t('The design philosophy: apps should be', 'فلسفة التصميم: البرنامج لازم يبقى')}</${H3}>
          <${OL} items=${A ? ['سريع: <b>Fast</b>', 'بيرد: <b>Responsive</b>، على حركة المستخدم <b>خلال 5 ثواني</b>', 'آمن: <b>Secure</b>، بيكتب <b>الـ permissions في الـ manifest</b>', 'سلس: <b>Seamless</b>، والنظام <b>بيقفل processes في الخلفية</b> لما يحتاج'] : ['<b>Fast</b>', '<b>Responsive:</b> respond to user actions <b>within 5 seconds</b>', '<b>Secure:</b> declare <b>permissions in the manifest</b>', '<b>Seamless:</b> Android <b>kills processes in background</b> as needed']} />`, 3),

        page(html`
          <${H2}>${t('The building, floor by floor', 'العمارة، دور دور')}</${H2}>
          ${S('A <b>stack of software components</b>. Draw it:', 'هي <b>software components فوق بعض</b>. ارسمها:')}
          <div className="hf-mob1-stk hf-in"><div><b>1. Applications</b>Home, Dialer, Browser, Camera, Contacts</div><div><b>2. Application Framework</b>Activity Manager, Content Providers, View System, Resource Manager, Notification Manager</div>
            <div className="hf-mob1-in"><div><b>3. Libraries</b>SQLite, WebKit, SSL, Media Framework, Libc</div><div><b>3. Android Runtime</b>Core Libraries, Dalvik Virtual Machine</div></div><div><b>4. Linux Kernel</b>Display, Camera, WiFi, Audio, USB drivers, Binder (IPC), Power Management</div></div>
          <${Box} kind="watch">${S('<b>Five sections, four layers.</b> Libraries and Runtime share <b>one</b> layer.', '<b>خمس أقسام، وأربع طبقات.</b> الـ Libraries والـ Runtime في طبقة <b>واحدة</b>.')}</${Box}>`, 4),

        page(html`<${H2}>${t('Follow one tap down', 'امشي ورا ضغطة واحدة')}</${H2}><${Fig} name="mo-1-trip" />`, 4),

        page(html`
          <${H2}>${t('What each floor does', 'كل دور شغلته إيه')}</${H2}>
          <${UL} items=${A ? ['الـ <b>Applications</b>: كل البرامج، وبرنامجك إنت كمان، بتنزل هنا.', 'الـ <b>Application Framework</b>: خدمات عالية المستوى على شكل <b>Java classes</b>. هدفه في الشيت: <b>مكونات وخدمات جاهزة المبرمج يعيد استخدامها</b>.', 'الـ <b>Libraries</b>: مكتبات <bdi dir="ltr">C/C++</bdi>. فيها WebKit (محرك الـ browser)، و SQLite (قاعدة بيانات)، و SSL (أمان الإنترنت)، و libc، ومكتبات الصوت والفيديو.', 'الـ <b>Android Runtime</b>: <b>Core Libraries ومعاها Dalvik VM</b>. الـ core libraries بتخليك تكتب بـ Java العادية.', 'الـ <b>Linux Kernel</b>: أقل طبقة، فيها الـ drivers والـ networking، <b>وبتكلم الـ hardware مباشرة</b>.'] : ['<b>Applications:</b> all the apps, yours too, are installed here.', '<b>Application Framework:</b> higher-level services as <b>Java classes</b>. Its purpose in the sheet: <b>provide reusable components and services for the developer</b>.', '<b>Libraries:</b> the C/C++ ones. WebKit (browser engine), SQLite (database), SSL (Internet security), libc, media (audio and video).', '<b>Android Runtime:</b> <b>Core Libraries + Dalvik VM</b>. The core libraries let you write in standard Java.', '<b>Linux Kernel:</b> the lowest. Drivers, networking, an abstraction over the device. It <b>directly interacts with the hardware</b>.']} />
          ${S('Every app runs in <b>its own process</b>, with <b>its own instance</b> of the Dalvik VM.', 'كل app شغال في <b>process لوحده</b>، ومعاه <b>نسخة Dalvik VM لوحده</b>.')}`, 4),

        page(ex(mq('q-how', /^How many layers are present/), mq('q-low', /^Which layer is the lowest/)), 4),

        page(html`
          <${Box} kind="watch">${S('The top layer is <b>Applications</b>. But the exam and both sheets do not offer it. Then the answer is the highest one <b>offered</b>: <b>Application Framework</b>.', 'أعلى طبقة هي <b>Applications</b>. بس الامتحان والشيتين مش حاطينها في الاختيارات. ساعتها الإجابة أعلى واحدة <b>موجودة</b>: <b>Application Framework</b>.')}</${Box}>
          <${Box} kind="exam">${mq('q-top', /^What is the top layer in the architecture/)}</${Box}>`, 4),

        page(ex(mq('q-hw', /which layer directly interacts with hardware/), mq('q-fw', /purpose of the Application Framework layer/)), 4),

        page(html`<${H2}>${t('Send each box home', 'رجع كل box لبيته')}</${H2}><${Fig} name="mo-1-place" />`, 4),

        page(html`
          <${H2}>${t('Five managers on floor two (book)', 'خمس خدمات في الدور التاني (كتاب)')}</${H2}>
          <${OL} items=${A ? ['الـ <b>Activity Manager</b>: بيتحكم في كل حاجة في الـ application lifecycle والـ activity stack.', 'الـ <b>Content Providers</b>: البرامج تنشر بياناتها وتشاركها مع غيرها.', 'الـ <b>Resource Manager</b>: بيوصلك للموارد اللي <b>مش كود</b>: النصوص والألوان والـ layouts.', 'الـ <b>Notifications Manager</b>: البرنامج يعرض alerts و notifications.', 'الـ <b>View System</b>: مجموعة views بنعمل بيها الـ user interface، وتقدر تزود عليها.'] : ['<b>Activity Manager:</b> controls all aspects of the application lifecycle and activity stack.', '<b>Content Providers:</b> allow applications to publish and share data with other applications.', '<b>Resource Manager:</b> access to <b>non-code</b> embedded resources: strings, color settings, layouts.', '<b>Notifications Manager:</b> display alerts and notifications to the user.', '<b>View System:</b> an extensible set of views used to create user interfaces.']} />
          <${Talk} who="mgr">${X('You write the shop. We already built the doors, the signs and the bell.', 'إنت اكتب المحل. إحنا جهزنالك الأبواب واليفط والجرس.')}</${Talk}>`, 5),

        page(html`
          <${H2}>${t('The Android libraries (book)', 'مكتبات الـ Android (كتاب)')}</${H2}>
          ${S('These are Java-based. The name tells the job.', 'دي مكتبات Java، والاسم بيقول الشغلانة.')}
          <${TB} cols="118px 1fr" rows=${A ? [['المكتبة', 'شغلها'], ['android.app', 'أساس كل البرامج: الـ application model'], ['android.content', 'نشر المحتوى والرسايل بين المكونات والبرامج'], ['android.database', 'بيانات الـ content providers، وفيها SQLite'], ['android.opengl', 'رسم 3D بـ OpenGL ES'], ['android.os', 'خدمات النظام: رسايل و IPC'], ['android.text', 'عرض النص والتعامل معاه'], ['android.view', 'الوحدات الأساسية للشاشة'], ['android.widget', 'عناصر جاهزة: buttons و labels و lists'], ['android.webkit', 'تصفح الويب جوه البرنامج']] : [['Library', 'What it is for'], ['android.app', 'the application model: cornerstone of all apps'], ['android.content', 'content access, publishing, messaging'], ['android.database', 'data of content providers; SQLite classes'], ['android.opengl', '3D graphics, OpenGL ES'], ['android.os', 'system services, messages, IPC'], ['android.text', 'render and manipulate text'], ['android.view', 'the building blocks of the interface'], ['android.widget', 'ready components: buttons, labels, lists'], ['android.webkit', 'web browsing inside an app']]} />`, 5),

        page(html`
          <${H2}>${t('Four kinds of workers', 'أربع أنواع من العمال')}</${H2}>
          <${TB} cols="1fr 1.6fr" rows=${A ? [['المكون', 'في سطر واحد'], ['activity', '<b>شاشة واحدة</b> المستخدم شايفها'], ['service', 'شغل <b>طويل في الخلفية</b>، من غير UI'], ['broadcast receiver', '<b>بيسمع أحداث</b> النظام ويرد عليها'], ['content provider', '<b>بيدير البيانات</b> والوصول ليها']] : [['Component', 'In one line'], ['activity', 'a <b>single screen</b> visible to the user'], ['service', 'a <b>long-running background</b> part, no UI'], ['broadcast receiver', '<b>listens for system events</b> and responds'], ['content provider', '<b>manages app data</b> and data access']]} />
          <${H3}>${t('First worker: the activity', 'أول واحد: الـ activity')}</${H3}>
          ${S('Roughly a <b>Windows-Form</b>, usually one GUI. An app has <b>one or more</b>, but <b>only one, known as main</b>, is executed first at launch. An activity transfers <b>control and data</b> to another by <b>intents</b>.', 'شبه الـ <b>Form في Windows</b>، وغالبا GUI واحدة. البرنامج فيه <b>واحدة أو أكتر</b>، بس <b>واحدة بس اسمها main</b> بتشتغل الأول. والـ activity بتنقل <b>التحكم والبيانات</b> لغيرها بالـ <b>intents</b>.')}
          <${Hand}>${t('independent, but they must collaborate', 'كل واحد مستقل، بس لازم يتعاونوا')}</${Hand}>`, 6),

        page(html`<${H2}>${t('Three screens, three activities', 'تلات شاشات، تلات activities')}</${H2}><${Fig} name="mo-1-weather" />`, 6),

        page(html`
          <${H2}>${t('The worker nobody sees: service', 'العامل اللي محدش شايفه: service')}</${H2}>
          <${P} small=${true}>${X('A <b>long-running background part of the app</b>, for an <b>indefinite</b> time: playing music, downloading a file. <b>No visual user interface.</b>', '<b>جزء من البرنامج شغال في الخلفية مدة طويلة</b> ومش محددة: زي الأغاني أو تنزيل ملف. <b>من غير شاشة</b>.')}</${P}>
          ${S('Apps <b>start their own</b> services or <b>connect</b> to ones already active.', 'البرنامج <b>يشغل service بتاعته</b>، أو <b>يتوصل بواحدة شغالة</b>.')}
          <${Interview} title=${t('An interview with the GPS service', 'لقاء مع الـ GPS service')} lines=${A ? [['إحنا', 'بتعمل إيه طول اليوم؟'], ['هو', 'بجمع المكان من satellites وأبراج و wifi، وكل شوية <b>أبعت الإحداثيات</b> لأي برنامج مستني. وممكن برنامج يعمل <b>bind</b> عليا مباشرة.']] : [['We', 'What do you do all day?'], ['GPS', 'I detect satellites, phone towers, wifi routers, and periodically <b>broadcast the coordinates</b> to any app listening. An app may also <b>bind</b> to me.']]} />
          <${Box} kind="watch">${S('<b>Not a separate process or thread.</b> "A special type of activity" without UI (slide and sheet): answer <b>True</b>, though really it is a separate component ‡.', '<b>مش process ولا thread منفصل.</b> ولو قالك نوع خاص من الـ activity من غير UI: جاوب <b>True</b> (السلايد والشيت)، مع إنها مكون مستقل ‡.')}</${Box}>`, 6),

        page(html`
          <${H2}>${t('The listener: broadcast receiver', 'السميع: broadcast receiver')}</${H2}>
          <${Def}>${X('It <b>listens for particular Android system "events"</b>, e.g. "found wireless device", and <b>responds accordingly</b>.', '<b>بيسمع أحداث معينة من نظام Android</b>، زي إنه لقى جهاز لاسلكي، و<b>بيرد عليها</b>.')}</${Def}>
          <${UL} items=${A ? ['مستني رسايل من النظام كله أو رسايل محلية.', 'بيسجل نفسه بـ <b>filter شغال زي المفتاح</b>. الرسالة <b>ماشية مع المفتاح</b>؟ يصحى.', 'بيرد بطريقة من اتنين: <b>يشغل activity معينة</b>، أو يطلع <b>notification</b>.', '<b>ملوش user interface</b>.'] : ['Waits for system-wide or locally transmitted messages.', 'Registers with a <b>filter acting as a key</b>. The message <b>matches the key</b>? It is activated.', 'Responds in one of two ways: <b>executes a specific activity</b>, or uses the <b>notification mechanism</b>.', '<b>No user interface.</b>']} />
          <${Box} kind="exam" title=${t('Remember for the choices', 'افتكرها في الاختياري')}>${S('Which components need no user interface? <b>Service and broadcast receiver.</b>', 'مين مش محتاج user interface؟ الاتنين دول: <b>service و broadcast receiver</b>.')}</${Box}>`, 7),

        page(html`<${H2}>${t('Waiting for ORANGE', 'مستني البرتقالي')}</${H2}><${Fig} name="mo-1-receiver" />`, 7),

        page(html`
          <${H2}>${t('The librarian: content provider', 'أمين المكتبة: content provider')}</${H2}>
          <${Def}>${X('It <b>manages app data</b> (usually stored in a database) and <b>data access for queries</b>.', '<b>بيدير بيانات البرنامج</b> (غالبا في database) و<b>الوصول ليها بالـ queries</b>.')}</${Def}>
          <${P} small=${true}>${X('It makes persistent datasets available to <b>any number of applications</b>. Global ones: contacts, pictures, messages, audio files, emails.', 'بيخلي البيانات متاحة <b>لأي عدد من البرامج</b>. والمشترك منها: الأسماء والصور والرسايل والصوت والإيميلات.')}</${P}>
          <${P} small=${true}>${X('Its standard <b>"database-like" methods</b> let other apps <b>retrieve, delete, update, insert</b>:', 'عنده <b>methods شبه الـ database</b>، والبرامج التانية بتعمل بيها استرجاع وحذف وتعديل وإضافة:')}</${P}>
          <${Code} lines=${['query( )    insert( )', 'delete( )   update( )']} />
          ${S('It is a <b>wrapper</b> that <b>hides the actual physical data</b>: you use a common object interface. Usually it is <b>SQLite</b>, but you need not be a SQL expert.', 'هو <b>غلاف (wrapper) بيخبي البيانات الحقيقية</b>، وإنت بتتعامل مع واجهة موحدة. غالبا التخزين <b>SQLite</b>، ومش لازم تبقى خبير SQL.')}
          <${Hand} red=${true}>${t('"retrieve, delete, update, insert" = me', 'الأربع أفعال دول = content provider')}</${Hand}>`, 7),

        page(html`<${H2}>${t('Ask, do not touch', 'اطلب، ومتلمسش')}</${H2}><${Fig} name="mo-1-provider" />`, 7),

        page(html`
          <${Box} kind="pencil">${S('Which component does it? A activity, S service, B broadcast receiver, C content provider.', 'مين بيعمل كده؟ حرف A للـ activity، و S للـ service، و B للـ broadcast receiver، و C للـ content provider.')}
            <${Sort} id="comp" bins=${[['A', 'activity'], ['S', 'service'], ['B', 'receiver'], ['C', 'provider']]} items=${[[t('shows the forecast list', 'بتعرض قايمة الأيام'), 0], [t('music goes on, no screen', 'الأغاني شغالة من غير شاشة'), 1], [t('"found wireless device"', 'لقينا جهاز لاسلكي'), 2], [t('gives contacts to other apps', 'بيدي الأسماء لبرامج تانية'), 3], [t('downloads a file', 'بتنزل ملف'), 1]]} /></${Box}>`, 7),

        page(html`
          <${Box} kind="exam">${tf('tf2', [/^The content provider offers a standard set/])}</${Box}>`, 7),

        page(ex(mq('q-svc', /runs in the background for an indefinite period/), mq('q-noui', /do not require user interface/)), 7),
        page(ex(mq('q-cp', /^It offers methods to enable other applications/), mq('q-comp', /^The following is a component of a mobile application/)), 7),

        page(html`
          <${H2}>${t('Open the project window', 'افتح شباك المشروع')}</${H2}>
          <${Code} lines=${['app', '  manifests   AndroidManifest.xml', '  java        MainActivity.java', '  res', '    drawable  layout', '    mipmap    values', 'Gradle Scripts']} />
          <${P}>${X('<b>java folder:</b> all the <b>java source code</b> (<code>.java</code>) files. In older Eclipse projects its name is <b><code>src</code></b>, and the sheet still asks with that name.', 'فولدر <b>java</b>: فيه كل ملفات <b>الـ java source code</b> (<code>.java</code>). وفي مشاريع Eclipse القديمة اسمه <b><code>src</code></b>، والشيت لسه بيسأل بالاسم ده.')}</${P}>
          <${P}>${X('In a new project <b><code>MainActivity.java</code></b> is created <b>automatically</b> under the package name. The slide: it has the java code to handle all the activities of the app.', 'أول ما تعمل مشروع، ملف <b><code>MainActivity.java</code></b> بيتعمل <b>لوحده</b> تحت اسم الـ package. والسلايد بتقول إن فيه كود الـ java اللي بيتعامل مع كل الـ activities.')}</${P}>
          ${S('Under Gradle Scripts, beside the two <code>build.gradle</code> files: <code>gradle-wrapper.properties</code>, <code>proguard-rules.pro</code>, <code>gradle.properties</code>, <code>settings.gradle</code>, <code>local.properties</code> (SDK location).', 'تحت Gradle Scripts، ومع ملفين <code>build.gradle</code>، فيه دول. وآخر واحد فيه مكان الـ SDK:<span class="ltr">gradle-wrapper.properties, proguard-rules.pro, gradle.properties, settings.gradle, local.properties</span>')}`, 8),

        page(html`
          <${H2}>${t('The default code', 'الكود الافتراضي')}</${H2}>
          <${Code} lines=${['package com.tutlane.helloworld;', '// two imports come here', 'public class MainActivity', '    extends AppCompatActivity {', '  @Override', '  protected void onCreate(', '      Bundle savedInstanceState) {', '    super.onCreate(', '        savedInstanceState);', '    setContentView(', '        R.layout.activity_main);', '  }', '}']} />
          <${OL} items=${A ? ['عملنا override للـ <code>onCreate</code>.', 'بننادي <code>super.onCreate</code> <b>الأول</b>.', 'بعدها <code>setContentView</code> <b>بتعرض ملف الـ layout</b> على الشاشة:<span class="ltr"><code>res/layout/activity_main.xml</code></span>'] : ['<code>onCreate</code> is overridden.', '<code>super.onCreate</code> is called <b>first</b>.', '<code>setContentView</code> <b>shows the layout file</b> <code>res/layout/activity_main.xml</code> on the screen.']} />`, 8),

        page(html`
          <${H2}>${t('An older (Eclipse) project', 'مشروع قديم (Eclipse)')}</${H2}>
          <${TB} cols="96px 1fr" rows=${A ? [['المكان', 'فيه إيه'], ['src', 'الـ activities والـ services والـ receivers والـ providers'], ['gen', 'ملفات بتتعمل لوحدها، زي <code>R.java</code>: <b>متعدلش فيها</b>'], ['android.jar', 'مكتبة Android: الـ classes اللي البرنامج محتاجها'], ['assets', 'ملفات HTML ونصوص و databases البرنامج بيستخدمها'], ['res', 'الموارد (resources)'], ['manifest', 'ملف <code>AndroidManifest.xml</code>']] : [['Place', 'What is in it'], ['src', 'activities, services, receivers and providers'], ['gen', 'generated files, <code>R.java</code>: <b>do not modify it</b>'], ['android.jar', 'the Android library: class libraries an app needs'], ['assets', 'HTML, text files, databases used by the app'], ['res', 'the resources'], ['manifest', '<code>AndroidManifest.xml</code>']]} />
          <${Hand}>${t('old src = new java', 'الـ src القديم هو java الجديد')}</${Hand}>`, 8),

        page(html`
          <${H2}>${t('res: everything that is not code', 'فولدر res: كل اللي مش كود')}</${H2}>
          <${TB} cols="78px 1fr" rows=${A ? [['الفولدر', 'فيه إيه'], ['drawable', 'أنواع الصور، <b>ما عدا</b> أيقونة البرنامج'], ['layout', 'ملفات XML اللي بترسم الشاشات، زي <code>activity_main.xml</code>'], ['mipmap', '<b>أيقونة البرنامج</b> (launcher) بكذا كثافة حسب الجهاز:<span class="ltr">mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi</span>'], ['values', 'ملفات XML للقيم، وكمان arrays ثابتة:<span class="ltr">strings.xml, colors.xml, styles.xml</span>']] : [['Folder', 'What it holds'], ['drawable', 'the images, <b>other than</b> the app icon'], ['layout', 'the XML files that define the user interface, such as <code>activity_main.xml</code>'], ['mipmap', 'the <b>app / launcher icons</b> in densities for each size of device: mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi'], ['values', 'XML files: <code>strings.xml</code>, <code>colors.xml</code>, <code>styles.xml</code>, static arrays of strings or integers']]} />
          <${Talk} who="cust">${X('My new icon looks blurry on a big phone!', 'الأيقونة الجديدة مش واضحة على الموبايل الكبير!')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('I put one size only. <b>mipmap</b> wants all the densities.', 'أنا حطيت مقاس واحد. الـ <b>mipmap</b> عايز كل الكثافات.')}</${Talk}>`, 9),

        page(html`
          <${H2}>${t('How Java calls them', 'الـ Java بتناديهم إزاي')}</${H2}>
          <${TB} cols="78px 1fr" rows=${A ? [['الفولدر', 'بتناديه بـ'], ['drawable', '<code>R.drawable</code>'], ['layout', '<code>R.layout</code>'], ['mipmap', '<code>R.mipmap</code> ‡'], ['values', '<span class="ltr"><code>R.string</code> <code>R.color</code> <code>R.style</code> <code>R.array</code> <code>R.dimen</code> <code>R.integer</code> <code>R.bool</code></span>'], ['anim', 'حركات (animations) XML: <code>R.anim</code>'], ['color', 'ألوان حسب الحالة: <code>R.color</code>'], ['menu', 'الـ options والـ context والـ sub menus: <code>R.menu</code>'], ['raw', 'ملفات خام، بتتفتح بـ <code>openRawResource( )</code>: <code>R.raw</code>'], ['xml', 'ملفات XML بتتقري بـ <code>getXml( )</code> ‡: <code>R.xml</code>']] : [['Folder', 'Used from'], ['drawable', '<code>R.drawable</code>'], ['layout', '<code>R.layout</code>'], ['mipmap', '<code>R.mipmap</code> ‡'], ['values', '<code>R.string</code>, <code>R.color</code>, <code>R.style</code>, <code>R.array</code>, <code>R.dimen</code>, <code>R.integer</code>, <code>R.bool</code>'], ['anim', 'property animations: <code>R.anim</code>'], ['color', 'a state list of colors: <code>R.color</code>'], ['menu', 'options, context, sub menus: <code>R.menu</code>'], ['raw', 'raw files, <code>openRawResource( )</code>: <code>R.raw</code>'], ['xml', 'XML read with <code>getXml( )</code> ‡: <code>R.xml</code>']]} />
          ${S('The last five are from the book, which prints <code>getXML</code> ‡.', 'آخر خمسة من الكتاب، وهو كاتبها <code>getXML</code> ‡.')}`, 9),

        page(html`
          <${H2}>${t('One file for all the words', 'ملف واحد لكل الكلام')}</${H2}>
          <${P} small=${true}>${X('<b><code>res/values/strings.xml</code></b> contains <b>all the text values</b>: names of buttons, labels, default text.', 'ملف <b><code>res/values/strings.xml</code></b> فيه <b>كل النصوص</b>: أسماء الزراير والـ labels والكلام الافتراضي.')}</${P}>
          <${Code} lines=${['<resources>', ' <string name="app_name">', '   HelloWorld</string>', '</resources>', '', '@string/app_name     in XML', 'R.string.app_name    in Java']} />
          ${S('Why? To <b>localize</b> the app you replace only this file.', 'ليه؟ عشان لو هتترجم البرنامج <b>تغير الملف ده بس</b>.')}
          <${H3}>${t('Alternative resources (book)', 'الموارد البديلة (كتاب)')}</${H3}>
          <${Code} lines=${['<resources_name>', '  -<config_qualifier>', 'drawable-hdpi']} />
          ${S('Put files with <b>exactly the same names</b> in the new folder. At runtime Android detects the device (screen resolution, language) and loads the right ones.', 'حط في الفولدر الجديد ملفات <b>بنفس الأسماء بالظبط</b>. ووقت التشغيل Android بيشوف الجهاز (الشاشة واللغة) ويحمل المناسب.')}`, 9),

        page(html`<${H2}>${t('Which file do you open?', 'تفتح أنهي ملف؟')}</${H2}><${Fig} name="mo-1-project" />`, 9),

        page(ex(mq('q-src', /exists in the src folder/), mq('q-res', /^The res folder contains/)), 9),
        page(ex(mq('q-txt', /file contains text values that can be used/), mq('q-str', /^The following file contains all strings/)), 9),

        page(html`
          <${H2}>${t('The app\'s ID card', 'بطاقة البرنامج')}</${H2}>
          <${Def}>${X('Every application must have an <b><code>AndroidManifest.xml</code></b> file, with <b>precisely that name</b>, in its <b>root directory</b>. It presents <b>essential information about the application to the Android system</b>.', 'كل برنامج لازم يبقى فيه ملف <b><code>AndroidManifest.xml</code></b>، <b>بالاسم ده بالظبط</b>، في الـ <b>root directory</b>. وبيدي <b>نظام Android المعلومات الأساسية عن البرنامج</b>.')}</${Def}>
          <${P} small=${true}>${X('The system must have it <b>before it can run any of the application\'s code</b>.', 'النظام لازم يعرفها <b>قبل ما يشغل أي كود</b> من البرنامج.')}</${P}>
          <${Talk} who="os">${X('No card, no entry. Who are you, what is inside you, and what do you want from me?', 'مفيش بطاقة، مفيش دخول. إنت مين، وجواك إيه، وعايز مني إيه؟')}</${Talk}>
          ${S('The 2025 slides add: it holds the android version, access permissions and metadata, and acts <b>as an intermediate between Android OS and our application</b>. <b>All</b> the activities must be defined there. It has <b>no source code, no list of strings, no layout</b>.', 'سلايدز <bdi dir="ltr">2025</bdi> بتزود: فيه الـ android version والـ permissions والـ metadata، وهو <b>وسيط بين نظام Android والبرنامج</b>. ولازم <b>كل</b> الـ activities تتكتب فيه. و<b>مفيهوش</b> كود ولا نصوص ولا layout.')}`, 10),

        page(html`
          <${H2}>${t('Seven jobs of the manifest', 'سبع مهام للـ manifest')}</${H2}>
          <${OL} items=${A ? ['بيسمي الـ <b>Java package</b>: <b>unique identifier</b> للبرنامج.', 'بيوصف <b>المكونات</b>: activities و services و receivers و providers.', 'بيسمي <b>الـ classes</b> بتاعتهم وينشر <b>قدراتهم</b>، زي أنهي intents يستقبلوها.', 'بيكتب الـ <b>permissions اللي البرنامج محتاجها</b>.', 'بيكتب الـ <b>permissions المطلوبة من غيره</b> عشان يتعامل مع مكوناته.', 'بيعدد الـ <b>libraries</b>، زي Google Maps.', 'بيقول الـ <b>hardware</b> المطلوب، زي كاميرا بـ autofocus.'] : ['Names the <b>Java package</b>: the <b>unique identifier</b> of the application.', 'Describes the <b>components</b>: activities, services, broadcast receivers, content providers.', 'Names the <b>classes</b> that implement them and publishes their <b>capabilities</b> (which intents they handle).', 'Declares the <b>permissions the app must have</b> for protected parts of the API.', 'Declares the <b>permissions others must have</b> to interact with its components.', 'Lists the <b>libraries</b> to link with, e.g. Google Maps.', 'States the <b>hardware features</b> required, e.g. a camera with autofocus.']} />
          <${Hand}>${t('name, parts, classes, mine, theirs, libs, hardware', 'اسم، مكونات، classes، بتاعتي، بتاعتهم، مكتبات، hardware')}</${Hand}>`, 10),

        page(ex(mq('q-conf', /^What is the file for application configuration/), mq('q-mfc', /^What does the Manifest\.xml contain/)), 10),

        page(html`
          <${H2}>${t('Read one, top to bottom', 'اقرا واحد من فوق لتحت')}</${H2}>
          <${Code} lines=${['<manifest', ' package="com.tutlane.helloworld">', ' <application', '   icon="@mipmap/ic_launcher"', '   label="@string/app_name"', '   theme="@style/AppTheme">', '  <activity name=".MainActivity">', '   <intent-filter>', '    <action …action.MAIN />', '    <category …LAUNCHER />', '   </intent-filter>', '  </activity>', ' </application>', '</manifest>']} />
          ${S('Shortened: icon, label, theme and name really start with <code>android:</code>.', 'مختصر: الـ icon والـ label والـ theme والـ name قبلهم <code>android:</code> في الحقيقة.')}
          <${UL} items=${A ? ['كلمة <b>MAIN</b>: الـ activity دي <b>نقطة البداية</b>.', 'كلمة <b>LAUNCHER</b>: بتفتح من <b>أيقونة البرنامج</b>.'] : ['<b>MAIN:</b> this activity is the <b>entry point</b>.', '<b>LAUNCHER:</b> launched from the device\'s <b>launcher icon</b>.']} />`, 11),

        page(html`<${H2}>${t('Remove a line, lose something', 'شيل سطر، تخسر حاجة')}</${H2}><${Fig} name="mo-1-manifest" />`, 11),

        page(html`
          <${H2}>${t('The earthquake app', 'برنامج الزلازل')}</${H2}>
          <${TB} cols="1fr 1.15fr" rows=${A ? [['الـ tag', 'في برنامج <code>matos.earthquake</code>'], ['&lt;activity&gt;', '<code>.AndQuake</code> (الـ main) و <code>.SatelliteMapping</code>'], ['&lt;service&gt;', '<code>AndQuakeService</code>'], ['&lt;receiver&gt;', '<code>AndQuakeAlarmReceiver</code> بـ filter بتاعه'], ['&lt;provider&gt;', 'للـ content providers، ومفيش هنا']] : [['Tag', 'In the app <code>matos.earthquake</code>'], ['&lt;activity&gt;', '<code>.AndQuake</code> (main) and <code>.SatelliteMapping</code>'], ['&lt;service&gt;', '<code>AndQuakeService</code>'], ['&lt;receiver&gt;', '<code>AndQuakeAlarmReceiver</code>, with its own intent filter'], ['&lt;provider&gt;', 'for content providers; none here']]} />
          <${Code} lines=${['<uses-library android:name=', ' "com.google.android.maps" />', '<uses-permission android:name=', ' "android.permission.INTERNET" />']} />
          <${Box} kind="watch">${S('‡ The slide writes <code>uses-library</code> after application. Really it goes <b>inside</b> it; <code>uses-permission</code> stays <b>outside</b>.', 'تصحيح للسلايد ‡: الـ <code>uses-library</code> <b>جوه</b> الـ application، والـ <code>uses-permission</code> <b>بره</b>.')}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Gradle, the builder', 'الـ Gradle، البنا')}</${H2}>
          <${P} small=${true}>${X('<b>Gradle</b> is an <b>automated build system</b>. Its purpose in the sheet: <b>manage app builds and dependencies</b>.', 'الـ <b>Gradle</b> هو <b>نظام بناء أوتوماتيك</b>. وهدفه في الشيت: <b>يدير الـ builds والـ dependencies</b>.')}</${P}>
          <${Two} a=${A ? ['Project', 'ملف <code>build.gradle</code> على <b>كل</b> الـ modules.'] : ['build.gradle (Project)', 'For <b>all</b> app modules.']} b=${A ? ['Module', 'ملف <code>build.gradle</code> على module <b>واحد</b>.'] : ['build.gradle (Module)', 'For <b>one</b> app module.']} />
          <${Box} kind="exam">${mq('q-gr', /purpose of the Gradle build system/)}</${Box}>`, 12),

        page(html`
          <${H2}>${t('activity_main.xml, the face', 'الوش: activity_main.xml')}</${H2}>
          <${P} small=${true}>${X('The file where the <b>UI is designed</b>, in the <b>layout folder</b>. Two modes: <b>Design</b> (drag and drop) and <b>Text</b> (you write the XML).', 'الملف اللي <b>بنصمم فيه الـ UI</b>، في <b>فولدر layout</b>. ليه وضعين: <b>Design</b> بالسحب والإفلات، و <b>Text</b> تكتب XML بإيدك.')}</${P}>
          <${Code} lines=${['<TextView', ' android:layout_width=', '   "wrap_content"', ' android:layout_height=', '   "wrap_content"', ' android:text=', '   "@string/hello_world" />']} />
          ${S('A label (book). Its words come from <code>strings.xml</code>.', 'ده label من الكتاب، وكلامه جاي من <code>strings.xml</code>.')}
          <${H3}>${t('Three files, three jobs', 'تلات ملفات، تلات شغلانات')}</${H3}>
          <${TB} cols="1.15fr 1fr" rows=${A ? [['الملف', 'بيقول إيه'], ['MainActivity.java', 'البرنامج <b>بيعمل إيه</b>'], ['activity_main.xml', 'الشاشة <b>شكلها إيه</b>'], ['AndroidManifest.xml', 'النظام <b>لازم يعرف إيه</b>']] : [['File', 'It says'], ['MainActivity.java', 'what the app <b>does</b>'], ['activity_main.xml', 'how the screen <b>looks</b>'], ['AndroidManifest.xml', 'what the system <b>must know</b>']]} />`, 12),

        page(html`
          <${H2}>${t('Icon or widget?', 'الـ icon ولا الـ widget؟')}</${H2}>
          <${P}>${X('The home screen consists of <b>app icons and widgets</b> (from the sheets; no slide says it).', 'الـ home screen فيها <b>app icons و widgets</b> (من الشيتات، مفيش سلايد بتقولها).')}</${P}>
          <${Two} a=${A ? ['App icon', '<b>بيفتح</b> البرنامج، وبس.'] : ['App icon', 'Only <b>opens</b> the app.']} b=${A ? ['Widget', 'بيعرض <b>معلومة حية</b>: زي <b>الطقس</b>.'] : ['Widget', 'Shows <b>live information</b>: the <b>weather</b>.']} />
          ${S('It came in <b>two</b> finals: 2025/2026 and summer 2023/2024.', 'سؤال الطقس جه في <b>فاينالين</b>: <bdi dir="ltr">2025/2026</bdi> وصيف <bdi dir="ltr">2023/2024</bdi>.')}
          <${Box} kind="exam">${mq('q-wth', /displaying weather forecasts/)}</${Box}>`, 13),

        page(ex(mq('q-hs', /^What does a home screen in Android consist of/), mq('q-mfi', /^What does Manifest XML file in android contain/)), 13),


        page(html`
          <${H2}>${t('Five places to keep data', 'خمس أماكن للبيانات')}</${H2}>
          ${S('From the older slides, "Android System Overview":', 'من السلايدز القديمة:')}
          <${TB} cols="1fr 1.5fr" rows=${A ? [['المكان', 'بيخزن إيه'], ['Shared Preferences', 'بيانات <b>key-value</b> (مفتاح وقيمة)'], ['Internal Storage', 'على ذاكرة الجهاز، والبرامج التانية <b>مش هتوصلها</b>'], ['External Storage', 'بيانات <b>عامة</b>، والبرامج التانية <b>هتوصلها</b>'], ['SQLite Databases', 'بيانات <b>منظمة</b> في database خاصة'], ['Network Connection', 'على الويب، على السيرفر بتاعك']] : [['Option', 'What it stores'], ['Shared Preferences', 'data as <b>key-value pairs</b>'], ['Internal Storage', 'on the device memory; <b>not</b> accessed by other applications'], ['External Storage', '<b>public</b> data on shared storage; <b>accessed</b> by other applications'], ['SQLite Databases', '<b>structured</b> data in a private database'], ['Network Connection', 'data on the web, with your own network server']]} />
          <${Dumb} qa=${A ? [['صورة عايز كل البرامج تشوفها؟', 'الـ <b>External</b>. ولو سر، يبقى <b>Internal</b>.']] : [['A photo that every app may see?', '<b>External</b>. A secret goes to <b>Internal</b>.']]} />`, 13),

        page(html`
          <${H2}>${t('What the book is proud of', 'الكتاب فخور بإيه')}</${H2}>
          <${UL} items=${A ? ['مفتوح المصدر، وأي حد يعدله، وبرامجه كتير.', 'تفاصيل الطقس وشاشة البداية و RSS feeds حية.', 'رسايل (SMS و MMS)، و web browser، و SQLite، وميديا، و handset layout.', 'اتصالات: GSM و CDMA و Bluetooth و Wi-Fi.', 'شاشة جميلة، و multi-touch، و multi-tasking، و widgets بتكبر وتصغر، ولغات كتير.', 'الـ <b>GCM</b> (Google Cloud Messaging): رسايل قصيرة للمستخدمين.', 'الـ <b>Wi-Fi Direct</b>: ربط جهازين peer-to-peer بسرعة عالية.', 'الـ <b>Android Beam</b>: لمس موبايلين فيهم NFC.'] : ['Open source; anyone can customize it; many applications.', 'Weather details, opening screen, live RSS feeds.', 'Messaging (SMS, MMS), web browser, storage (SQLite), media, handset layout.', 'Connectivity: GSM, CDMA, Bluetooth, Wi-Fi.', 'Beautiful UI, multi-touch, multi-tasking, resizable widgets, multi-language.', '<b>GCM</b> (Google Cloud Messaging): short messages to users.', '<b>Wi-Fi Direct:</b> pair over a high-bandwidth peer-to-peer connection.', '<b>Android Beam:</b> share by touching two NFC phones.']} />
          <${Box} kind="watch">${S('"A <b>true</b> multitasking operating system" is <b>False</b> in the exams. Chapter 2 explains why.', 'لو قالوا <b>true multitasking</b> على نظام الموبايل، الإجابة <b>False</b>. والشرح في الفصل 2.')}</${Box}>`, 13),

        page(html`
          <${Box} kind="exam" title="Final 2024/2025 (8 marks)">${Q('Define mobile application development then state and describe the basic components of an Android mobile application.')}</${Box}>
          <${Reveal} id="w1"><${OL} items=${A ? ['<b>التعريف:</b> عمليات وإجراءات لكتابة software لأجهزة صغيرة لاسلكية زي الموبايل والتابلت.', 'الـ <b>activity:</b> شاشة واحدة المستخدم شايفها.', 'الـ <b>service:</b> جزء شغال في الخلفية مدة طويلة، مش process ولا thread منفصل. زي الأغاني أو تنزيل ملف.', 'الـ <b>broadcast receiver:</b> بيسمع أحداث النظام ويرد عليها.', 'الـ <b>content provider:</b> بيدير بيانات البرنامج والوصول ليها بالـ queries.'] : ['<b>Definition:</b> the set of processes and procedures involved in writing software for small, wireless computing devices such as smartphones or tablets.', '<b>Activity:</b> a single screen that is visible to the user.', '<b>Service:</b> a long-running background part of the app (not a separate process or thread), such as music or a download.', '<b>Broadcast receiver:</b> listens for system events, e.g. "found wireless device", and responds accordingly.', '<b>Content provider:</b> manages app data (usually in a database) and data access for queries.']} /></${Reveal}>
          ${S('Both revision sheets have it too.', 'السؤال ده موجود في الشيتين كمان.')}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Box} kind="exam" title=${t('Final 2025/2026 (6), summer 2023/2024 (8)', 'فاينال مرتين: 6 درجات و 8 درجات')}>${Q('What is an Android manifest.xml file? What is its importance?')}</${Box}>
          <${Reveal} id="w2">${S('<b>What:</b> a file every app must have, with precisely the name <code>AndroidManifest.xml</code>, in its root directory. It gives the Android system the essential information about the app. <b>Importance:</b>', '<b>هو إيه:</b> ملف لازم في كل برنامج، بالاسم ده بالظبط <code>AndroidManifest.xml</code>، في الـ root. وبيدي النظام المعلومات الأساسية عن البرنامج. <b>أهميته:</b>')}<${Gap} />
            <${OL} items=${A ? ['اسم الـ package', 'وصف المكونات الأربعة', 'أسماء الـ classes وقدراتها', 'الـ permissions اللي البرنامج محتاجها', 'الـ permissions المطلوبة من غيره', 'الـ libraries', 'الـ hardware المطلوب'] : ['names the Java package (unique identifier)', 'describes the four kinds of components', 'names their classes and capabilities', 'permissions the app must have', 'permissions others must have', 'libraries to link with', 'hardware features required']} /></${Reveal}>
          <${Hand} red=${true}>${t('definition first, then seven points', 'التعريف الأول، وبعده سبع نقط')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['الـ Android مبني على Linux ومفتوح المصدر، وصاحبه Open Handset Alliance.', 'رحلة الكود: java ثم class ثم dex ثم apk.', 'أربع طبقات وخمس أقسام. والـ kernel بيكلم الـ hardware.', 'المكونات: activity و service و broadcast receiver و content provider.', 'من غير UI: الـ service والـ broadcast receiver.', 'فولدر res: drawable و layout و mipmap و values.', 'كل النصوص في strings.xml.', 'الـ manifest: سبع مهام، وفيه الـ permissions.', 'الـ Gradle بيدير الـ builds والـ dependencies.', 'الطقس على الشاشة: widget.'] : ['Android: Linux-based, open source, owned by the Open Handset Alliance.', 'Code path: .java, .class, .dex, .apk.', 'Four layers, five sections. The kernel talks to the hardware.', 'Components: activity, service, broadcast receiver, content provider.', 'No UI: service and broadcast receiver.', 'res: drawable, layout, mipmap, values.', 'All texts are in strings.xml.', 'Manifest: seven jobs, permissions included.', 'Gradle manages builds and dependencies.', 'Weather on the home screen: a widget.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Now you know the parts', 'كده عرفت الأجزاء')}</${H1}>
            <${P}>${t('Next chapter: one of them comes alive. The activity and its lifecycle.', 'الفصل الجاي: واحد منهم هتدب فيه الروح. الـ activity ودورة حياتها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [1], t: Date.now() } }}>${t('Take the Lecture 1 quiz', 'حل كويز المحاضرة 1')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 1, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 1, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, t('The end', 'النهاية'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
