// Head First chapter for Mobile Application Development Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this in the course material); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob9')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob9';
    s.textContent = `
.hfb .hf-mob9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob9-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob9-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-mob9-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob9-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-mob9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-mob9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-mob9-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-mob9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-mob9-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob9-two p{ line-height:1.55; }
.hfb .hf-mob9-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:mo9x; }
.hfb .hf-mob9-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:mo9x; }
.hfb .hf-mob9-ol li::before{ content:counter(mo9x); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-mob9-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-mob9-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-mob9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-mob9-tabs{ display:flex; gap:4px; }
.hfb .hf-mob9-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-mob9-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-mob9-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-mob9-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-mob9-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-mob9-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-mob9-pick{ display:grid; gap:3px; }
.hfb .hf-mob9-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-mob9-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-mob9-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob9-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-mob9-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob9-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-mob9-game hf-in">
      <div className="hf-mob9-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-mob9-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-mob9-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-mob9-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-mob9-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-mob9-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-mob9-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-mob9-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq2: (a, b) => html`<${Box} kind="exam">${ask(a[0], a[1], true)}<${K.Gap} h=${12} />${ask(b[0], b[1], true)}</${Box}>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // tap the names in the right order; the numbers show your order, Check compares it
  function Order({ id, items, right }) {
    const ar = useAr(), [seq, setSeq] = H.K.useSlot(id, []), [chk, setChk] = H.K.useSlot(id + ':c', false), good = seq.filter((x, j) => x === right[j]).length;
    return html`<div className="hf-mob9-game hf-in"><div className="hf-mob9-pick" dir="ltr">${items.map((x, j) => { const at = seq.indexOf(j);
      return html`<button key=${j} className=${chk && at >= 0 ? (right[at] === j ? 'ok' : 'no') : ''} aria-pressed=${String(at >= 0)} onClick=${() => { setChk(false); setSeq(at >= 0 ? seq.filter(y => y !== j) : seq.concat(j)); }}><b>${at >= 0 ? at + 1 : '?'}</b>. ${x}</button>`; })}</div>
      <div className="hf-row"><button className="hf-btn solid" disabled=${seq.length < items.length} onClick=${() => setChk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setSeq(right.slice()); setChk(true); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => { setSeq([]); setChk(false); }}>${ar ? 'امسح' : 'Clear'}</button>
        ${chk && html`<span className="hf-score"><bdi dir="ltr">${good} / ${items.length}</bdi></span>`}</div></div>`;
  }

  H.chapters.mob[9] = {
    title: 'Types of Apps and the Development Process', kicker: 'Chapter 9', run: 'types and process',
    ar: { title: 'أنواع الـ apps ومراحل التطوير', kicker: 'الفصل 9', run: 'الأنواع والمراحل' },
    pages(K, kit) {
      const { A, t, small, pg, h1, h2, p, def, hand, grow, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, pre, mq, mq2, wq, check, D } = tools(K, kit, 9);
      const { Gap, H1, Sort, Dumb, Bullets, Fireside, Chat, Go, P } = K, nh = { nohead: true };
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Read this first', 'اقرا دي الأول'),
          small('This lecture was asked <b>only in the 2023/2024 papers</b> (the Flutter syllabus): the final had 2 essays and 4 choices from here, and the midterm 11 of its 20 questions. The Android finals asked nothing from it.', 'المحاضرة دي جت <b>في امتحانات 2023/2024 بس</b> (منهج Flutter): في الـ final سؤالين مقالي و 4 اختياري، وفي الـ midterm 11 من 20. أما finals الـ Android فماجاش منها حاجة.'),
          small('So study Lectures 1 to 8 first. From here learn three things <b>well</b>:', 'يعني ذاكر المحاضرات من 1 لـ 8 الأول. ومن هنا ركز <b>جامد</b> على تلاتة:'),
          ol(['<b>Native against web based</b>', '<b>The development process</b>', '<b>The definitions</b>'], ['الـ <b>native ضد الـ web based</b>', '<b>مراحل التطوير</b>', '<b>التعريفات</b>']),
          small('<b>Sources:</b> Chapter 1 of the course book, Lab 1, and the older slides of the Flutter syllabus, labelled "older slides".', '<b>المصادر</b>: الـ Chapter 1 من كتاب المادة، و Lab 1، والسلايدز القديمة بتاعة Flutter ومكتوب جنبها "السلايدز القديمة".'),
          grow(), hand('"Ours" = our own example. ‡ = the source says it differently, or not at all.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني المصدر كاتبها بشكل تاني أو مش كاتبها.')),

        pg(t('Three ways to make it', 'تلات طرق تعمله بيهم'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>الأنواع والمراحل` : html`Chapter nine<br/>Types and process`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Idea, Three Kinds of App', 'فكرة واحدة وتلات أنواع')}</${H1}></div>`,
          say('cust', 'I want an app for my coffee shop. Fast, cheap, on every phone, with the camera. Tomorrow.', 'عايز app للكافيه بتاعي. سريع ورخيص وعلى كل الموبايلات وبالكاميرا. وبكرة.'),
          say('dev', 'Pick some of those. Not all.', 'اختار شوية منهم. مش كلهم.', true),
          p('This chapter is about that choice: <b>what kind of app</b> to build, and <b>which steps</b> take it from an idea to a phone.', 'الفصل ده عن الاختيار ده: <b>أنهي نوع</b> نعمله، و<b>إيه الخطوات</b> من الفكرة لحد الموبايل.'),
          grow(), hand('The coffee shop is our story. The facts are from the course.', 'حكاية الكافيه من عندنا، والمعلومات من المادة.')),

        pg(null,
          h1('What is a mobile application?', 'يعني إيه mobile application؟'),
          def('<b>Mobile application:</b> a <b>software application</b> designed to run on <b>smartphones, tablet computers and other mobile devices</b>. (older slides)', 'الـ <b>mobile application</b>: هو <b>software application</b> معمول عشان يشتغل على <b>الموبايلات والتابلت وأي جهاز محمول</b>. (السلايدز القديمة)'),
          small('The user of a service has two doors:', 'والمستخدم قدامه بابين:'),
          two([t('Mobile web version', 'نسخة الويب'), 'Open the site in the browser of the phone.', 'يفتح الموقع من متصفح الموبايل.'], [t('Special app', 'الـ app المخصوص'), 'Install an app created for this service.', 'ينزل app معمول للخدمة دي.']),
          small('Examples of both: news, weather, email, social networks.', 'أمثلة على الاتنين: الأخبار والطقس والإيميل والتواصل الاجتماعي.'),
          grow(), brain('Your bank has both. Which one do you open, and why? Keep your answer until the comparison.', 'البنك بتاعك عنده الاتنين. بتفتح أنهي وليه؟ احتفظ بإجابتك لحد المقارنة.')),

        pg(null, mq2(['q-def', /designed to run on smartphones/], ['q-char', /characteristic of mobile applications/])),

        pg(t('Why do we need them?', 'ليه محتاجينها؟'),
          h1('Three needs', 'تلات أسباب'),
          tb('86px 1fr', [[['1. The device itself is different', '1. الجهاز نفسه مختلف'], ['<b>Transformative devices:</b> with you all day, and full of <b>sensors</b>: location (within a few meters), heading, orientation, acceleration, proximity, light, temperature, pressure, magnetic field. It talks by Wi-Fi, Bluetooth, <b>cellular signals and NFC</b>.', 'معاك طول اليوم وفيه <b>sensors</b>: المكان (بفرق أمتار قليلة) والاتجاه والوضع والسرعة والقرب والإضاءة والحرارة والضغط والمجال المغناطيسي. وبيتصل بالـ Wi-Fi والـ Bluetooth <b>وشبكة المحمول والـ NFC</b>.']],
            [['2. Reaching customers', '2. الوصول للعميل'], ['The device is almost always within reach. An app gives a <b>stronger link</b> than a website: static data and interface are already on the device, so less data, quicker access, and some functions work with no Internet.', 'الموبايل دايمًا في إيده. والـ app <b>أقوى</b> من الموقع: الواجهة والداتا الثابتة على الجهاز، فداتا أقل ووصول أسرع، وجزء بيشتغل من غير إنترنت.']],
            [['3. Making money', '3. المكسب'], ['The store takes care of <b>distribution, returns and payment</b>. You earn by a <b>one time fee</b> or by <b>ads</b>; ads pay per click, so they need many users.', 'الـ store بيتولى <b>التوزيع والمرتجعات والتحصيل</b>. وبتكسب <b>بسعر مرة واحدة</b> أو <b>بالإعلانات</b>، ودي بتدفع على الـ click فمحتاجة ناس كتير.']]], nh)),

        pg(null,
          h2('More reasons, and what people download', 'أسباب كمان، والناس بتنزل إيه'),
          small('The older slides add:', 'السلايدز القديمة زودت:'),
          ul(['Smartphones run apps by <b>3rd party developers</b>.', 'Downloading apps is the <b>most popular data activity</b>.', 'Apps <b>solve real problems</b> and create an impact.', 'The <b>demand is high</b>.'], ['الموبايل بيشغّل برامج <b>3rd party developers</b>.', 'تنزيل الـ apps <b>أكتر استخدام للداتا</b>.', 'الـ apps <b>بتحل مشاكل حقيقية</b> وليها تأثير.', '<b>الطلب عليها كبير</b>.']),
          small('<b>Categories:</b> games, social networking, entertainment, travel and lifestyle. Games are the biggest part of the chart, 17.3%.', '<b>الأقسام</b>: ألعاب، وتواصل اجتماعي، وترفيه، وسفر و lifestyle. وأكبر جزء في الرسمة هو الألعاب بنسبة ' + D('17.3%') + '.'),
          pencil(t('Book exercise 1.1', 'تمرين الكتاب رقم 1.1'), 'Discuss <b>two reasons</b> of the need of mobile applications. Say them aloud, then look.', 'اشرح <b>سببين</b> للاحتياج للـ mobile apps. قولهم بصوت عالي وبعدين بص.'),
          html`<${K.Reveal} id="r-11">${small('<b>Reaching customers:</b> the phone is within reach, and an app is quicker and partly works offline. <b>Making money:</b> the store handles distribution, returns and payment; income from a fee or ads.', '<b>الوصول للعميل</b>: الموبايل في إيده، والـ app أسرع وجزء منه شغال offline. <b>المكسب</b>: الـ store بيوزع ويحصل، والدخل من السعر أو الإعلانات.')}</${K.Reveal}>`),

        pg(t('Platforms and stores', 'المنصات والـ stores'),
          h1('Three big stores', 'أكبر تلات stores'),
          tb('78px 1fr', [['iPhone', ['<b>Apple App Store</b> (June 2008), more than 1.5 million apps. Apple <b>approves every app</b>. Apple makes both the hardware and the system (iOS).', 'الـ <b>Apple App Store</b> (يونيو 2008)، أكتر من مليون ونص app. و Apple <b>بتراجع كل app</b>. وهي اللي بتعمل الجهاز والنظام (iOS).']],
            ['Android', ['<b>Google Play</b> and other stores such as Amazon, more than 1.6 million apps. The slide: <b>no formal approval</b> (today Google reviews apps too ‡). System by Google, hardware by Samsung, HTC and others.', 'الـ <b>Google Play</b> و stores تانية زي Amazon، أكتر من 1.6 مليون app. السلايد بتقول <b>مفيش مراجعة رسمية</b> (دلوقتي Google بتراجع ‡). النظام من Google، والأجهزة من Samsung و HTC وغيرهم.']],
            ['Windows Phone', ['<b>Windows Marketplace</b> (October 2010), about 400,000 apps, approved before publishing. System by Microsoft, hardware mostly by Nokia.', 'الـ <b>Windows Marketplace</b> (أكتوبر 2010)، حوالي 400 ألف app، وبتتراجع قبل النشر. النظام من Microsoft، والأجهزة أغلبها Nokia.']]], nh),
          small('<b>Developer share:</b> 70% in all three.', '<b>نصيب المبرمج</b>: في التلاتة ' + D('70%') + '.'),
          small('The counts are old: learn the ideas. The older slides also name <b>BlackBerry</b> and, in the newer set, <b>Harmony</b>.', 'الأرقام قديمة فافهم الفكرة. والسلايدز القديمة فيها كمان <b>BlackBerry</b>، والأحدث زودت <b>Harmony</b>.'),
          grow(), hand('Many makers, many devices: device fragmentation, the known problem of Android.', 'شركات كتير وأجهزة مختلفة، ودي مشكلة الـ device fragmentation في Android.')),

        pg(null,
          h2('What does a company gain?', 'الشركة بتستفيد إيه؟'),
          two([t('Small and mid', 'الصغيرة والمتوسطة'), 'Access to potential customers, direct contact, targeted sales, ease of use, better customer care, enhanced loyalty and engagement.', 'وصول لعملاء جداد، وتواصل مباشر، ومبيعات موجهة، وسهولة استخدام، وخدمة عملاء أحسن، وولاء وتفاعل أكتر.'], [t('Large', 'الكبيرة'), 'Process automation, information sharing, reduced IT complexity, increased agility.', 'الشغل يبقى automated، ومشاركة المعلومات، وتقليل تعقيد الـ IT، ومرونة أعلى.']),
          small('<b>What a client wants:</b> fast and transparent communication, excellent UI/UX, bug free coding, ROI optimization, tech expertise, fast time to market, and customer (lifetime) support.', '<b>العميل عايز سبع حاجات</b>: تواصل سريع وواضح، و UI/UX ممتاز، وكود من غير bugs، وأحسن عائد (ROI)، وخبرة تقنية، ونزول السوق بسرعة، ودعم على طول.'),
          grow(), hand('Small companies win customers. Large ones win order inside.', 'الصغيرة بتكسب عملاء، والكبيرة بتكسب نظام جواها.')),

        pg(t('Design issues', 'الـ design issues'),
          h1('Why is mobile different?', 'الموبايل مختلف في إيه؟'),
          p('Much is the same as other development. But some items <b>are not present in traditional development</b>:', 'أغلب الشغل زي أي برمجة، بس فيه حاجات <b>مش موجودة في البرمجة العادية</b>:'),
          ul(['another way of running apps', 'environmental sensors', 'a <b>limited power supply</b>', 'a <b>much smaller screen</b>'], ['طريقة تشغيل مختلفة للبرامج', 'أجهزة sensors بتحس بالبيئة', '<b>بطارية محدودة</b>', '<b>شاشة أصغر بكتير</b>']),
          def('Mobile development is unique because of <b>hardware restrictions</b>.', 'الموبايل مميز بسبب <b>قيود الـ hardware</b>، وبالإنجليزي <span class="ltr"><b>hardware restrictions</b></span>'),
          small('<b>Five issues to design for:</b> operating system, screen size and orientation, connectivity, battery, hardware.', '<b>خمس مشاكل نصمم على أساسهم</b>: نظام التشغيل، وحجم الشاشة ووضعها، والاتصال، والبطارية، والـ hardware.')),

        pg(null, mq('q-uniq', /is unique because of/)),

        pg(null,
          h2('Issues 1, 2 and 3', 'المشاكل 1 و 2 و 3'),
          tb('84px 1fr', [[['Operating system', 'نظام التشغيل'], ['Not a true multitasking system: <b>only one app is active at a time</b>. The other goes to the background and <b>may be killed</b> if it stays too long or memory is low. Handle the <b>life cycle</b> and save the data.', 'فيه <b>app واحد بس شغال قدامك</b>. التاني بيروح الـ background <b>وممكن يتقفل</b> لو طول أو الـ memory قلت. فافهم الـ <b>life cycle</b> واحفظ الداتا.']],
            [['Screen', 'الشاشة'], ['Little space, busy user. <b>Vertical</b> scrolling is natural for lists, <b>horizontal is not</b>. One screen = one task; a long task is split into distinct screens.', 'مساحة قليلة ومستخدم مشغول. الـ scroll <b>بالطول</b> طبيعي في القوايم، <b>وبالعرض لأ</b>. كل شاشة لمهمة واحدة، والمهمة الطويلة تتقسم على شاشات.']],
            [['Connectivity', 'الاتصال'], ['Lost or slow after moving a few feet, and the user may not notice. <b>Apple requires a warning</b> when the network is lost; Android does not require it.', 'ممكن يقطع أو يبطأ لو اتحركت كام خطوة، والمستخدم مش واخد باله. و <b>Apple بتجبرك تحذره</b>، و Android مابيجبركش.']]], nh),
          grow(), hand('Lose the network, not the data.', 'الشبكة تضيع ماشي، الداتا لأ.')),

        pg(null,
          h2('Issues 4 and 5', 'المشكلتين 4 و 5'),
          small('<b>Battery.</b> The <b>display</b> takes the most power. Write efficient code and let users <b>continue where they left off</b>, so the screen stays on for less time.', '<b>البطارية</b>: أكتر حاجة بتسحب هي <b>الشاشة</b>. اكتب كود سريع وخلي المستخدم <b>يكمل من مكان ما وقف</b>، فالشاشة تفضل مفتوحة وقت أقل.'),
          small('<b>Hardware.</b> Two problems:', '<b>الـ hardware</b> فيه مشكلتين:'),
          two(['Availability', 'The component is missing, or useless in this place: GPS indoors.', 'القطعة مش موجودة، أو مش نافعة في المكان ده زي الـ GPS جوه مبنى.'], ['Time delay', 'It needs time to answer: GPS may take more than a minute.', 'محتاجة وقت لحد ما ترد: الـ GPS ممكن ياخد أكتر من دقيقة.']),
          watch('Do not stop the <b>whole app</b> while waiting for the GPS.', 'ماتوقفش <b>الـ app كله</b> وإنت مستني الـ GPS.'),
          grow(), check('r-13', 'Book exercise 1.3: describe two design issues.', '<b>Battery:</b> not always connected to power; a draining app gets bad reviews; the display takes the most. <b>Connectivity:</b> can be lost after a few feet; warn the user and keep working as much as possible.', '<b>البطارية</b>: مش متوصل بالكهربا دايمًا، والـ app اللي بيسحبها تقييمه وحش، والشاشة أكتر حاجة. <b>الاتصال</b>: ممكن يقطع، فحذر المستخدم وكمل شغل على قد ما تقدر.')),

        pg(null, pencil(t('Which issue bit the coffee app?', 'أنهي مشكلة ضربت app الكافيه؟'), 'Four complaints (ours). Name the design issue.', 'أربع شكاوي من عندنا. قول أنهي design issue.'),
          html`<${Game} id="g-iss" ask=${['Pick one.', 'اختار واحدة.']} choices=${['Operating system', 'Screen', 'Connectivity', 'Battery', 'Hardware']} scenes=${[
            { en: '"I answered a call for ten minutes, and my order was gone."', ar: '"رديت على مكالمة عشر دقايق، ورجعت لقيت الطلب اختفى."', a: 0, w: 'the app went to the background and was killed. Save the data in the life cycle.', wa: 'الـ app راح الـ background واتقفل. احفظ الداتا في الـ life cycle.' },
            { en: '"I have to scroll sideways to find the Pay button."', ar: '"لازم أحرك الشاشة بالعرض عشان ألاقي زرار الدفع."', a: 1, w: 'horizontal scrolling is not natural. Focus each screen on one task.', wa: 'الـ scroll بالعرض مش طبيعي. خلي كل شاشة لمهمة واحدة.' },
            { en: '"I walked into the lift, pressed Order, and it just waits."', ar: '"دخلت الأسانسير ودوست Order، وفضل واقف."', a: 2, w: 'the connection was lost and nobody told the user.', wa: 'الاتصال قطع ومحدش قال للمستخدم.' },
            { en: '"Inside the mall it searches for my location forever."', ar: '"جوه المول بيدور على مكاني ومابيلاقيهوش."', a: 4, w: 'availability: GPS is useless indoors.', wa: 'دي مشكلة availability، الـ GPS مش نافع جوه مبنى.' }]} />`),

        pg(t('Life cycle on two systems', 'الـ life cycle على نظامين'),
          h1('Android has one, iOS has two', 'الـ Android دورة والـ iOS دورتين'),
          two(['Android', 'One cycle <b>per activity</b>: onCreate, onStart, onResume, onPause, onStop, onDestroy (Lecture 2).', 'دورة واحدة <b>لكل activity</b>:<span class="ltr">onCreate, onStart, onResume, onPause, onStop, onDestroy</span>والتفاصيل في محاضرة 2.'], ['iOS', '<b>Two cycles:</b> one for the <b>app</b>, one for the <b>view</b> (the screen). A ViewController controls a screen.', '<b>دورتين</b>: واحدة <b>للـ app</b> وواحدة <b>للـ view</b> يعني الشاشة. والشاشة بيتحكم فيها ViewController.']),
          small('<b>viewDidLoad</b> runs <b>once</b> while the view stays in memory. <b>viewWillAppear</b> runs <b>every time</b> the view appears again.', 'الـ <b>viewDidLoad</b> بتشتغل <b>مرة واحدة</b> طول ما الـ view في الـ memory. أما <b>viewWillAppear</b> فبتشتغل <b>كل مرة</b> تظهر.'),
          hand('Same idea in both: interrupted? Turn off services and save the data.', 'الفكرة واحدة في الاتنين: اتقاطعت؟ اقفل الـ services واحفظ الداتا.'),
          grow(), check('r-12', 'Book exercise 1.2: how do the two lifecycles differ?', 'Android: <b>one</b> cycle for each activity. iOS: <b>two</b>, for the app and for the view. Similar: both save the data and stop services when interrupted.', 'الـ Android دورة <b>واحدة</b> لكل activity، والـ iOS <b>دورتين</b> للـ app وللـ view. والمتشابه إن الاتنين بيحفظوا الداتا ويقفلوا الـ services عند المقاطعة.')),

        pg(null, fig('mo-9-cycles', 'One visit to the app, two systems', 'زيارة واحدة للـ app على نظامين')),

        pg(null,
          h2('The two systems side by side', 'النظامين جنب بعض'),
          tb('86px 78px 1fr', [[['Moment', 'اللحظة'], 'Android', 'iOS'], [['App starts', 'الـ app بيبدأ'], 'onCreate( )', 'application: didFinishLaunching WithOptions: (complete app)'], [['Interrupted', 'اتقاطع'], 'onPause( )', 'applicationWill ResignActive:'], [['No longer visible', 'مبقاش باين'], 'onStop( )', 'applicationDid EnterBackground:'], [['Screen loaded', 'الشاشة في الـ memory'], 'onCreate( )', 'viewDidLoad'], [['About to be visible', 'هتظهر'], 'onStart( )', 'viewWillAppear:'], [['About to leave', 'هتمشي'], 'onPause( )', 'viewWillDisappear:'], [['Last chance to save', 'آخر فرصة للحفظ'], 'onDestroy( )', 'viewDidUnload ‡']]),
          small('‡ viewDidUnload is in the book, but newer iOS versions no longer call it. The long names are one word each; we split them to fit.', '‡ الـ viewDidUnload موجودة في الكتاب، بس نسخ iOS الجديدة بطلت تناديها. والأسامي الطويلة كلمة واحدة، إحنا قسمناها عشان المساحة.')),

        pg(t('Native, web, hybrid', 'الـ native والـ web والـ hybrid'),
          h1('Three types of app', 'تلات أنواع'),
          def('<b>Native:</b> built for <b>one specific platform</b> with its tools, language and libraries. <b>Installed</b> on the device. Looks and performs the best.', 'الـ <b>native</b>: معمول <b>لمنصة واحدة بعينها</b> بأدواتها ولغتها ومكتباتها. <b>بيتسطب</b> على الجهاز، وأحسن شكل وأداء.'),
          def('<b>Web based (HTML5):</b> web pages for a tiny screen, <b>hosted on the web</b>, opened from a <b>mobile browser</b>. HTML5, JavaScript, CSS.', 'الـ <b>web based</b>: صفحات ويب لشاشة صغيرة، <b>موجودة على سيرفر</b> وبتتفتح من <b>المتصفح</b>. بالـ HTML5 والـ JavaScript والـ CSS.'),
          def('<b>Hybrid:</b> a web app <b>wrapped inside a thin native container</b> that gives it access to the native features.', 'الـ <b>hybrid</b>: هو web app <b>ملفوف جوه غلاف native رفيع</b> بيوصله بإمكانيات الجهاز.'),
          grow(), hand('Hybrid = web inside, native outside.', 'الـ hybrid من جوه ويب، ومن بره native.')),

        pg(null, fig('mo-9-road', 'Who can reach the camera?', 'مين بيوصل للكاميرا؟')),

        pg(null,
          h2('What each one gives, and its price', 'كل نوع بيدي إيه، وتمنه إيه'),
          small('<b>Only native gives all of these</b> (book): multi touch, fast graphics API, fluid animation, built-in components (camera, address book, geolocation, encrypted storage), ease of use, lots of documentation. <b>Price:</b> harder to develop, needs more experience.', '<b>الـ native لوحده بيدي الستة دول</b> (الكتاب): الـ multi touch، ورسومات سريعة، و animation ناعم، ومكونات الجهاز (كاميرا وأسماء ومكان وتخزين مشفر)، وسهولة استخدام، و documentation كتير. <b>والتمن</b> إنه أصعب وعايز خبرة.'),
          small('<b>HTML5</b> is "write once, run anywhere", device agnostic and searchable. <b>Limits:</b> session management, secure offline storage, access to native functions such as camera and calendar.', 'الـ <b>HTML5</b> بيتكتب مرة ويشتغل في أي حتة، ومحركات البحث بتلاقيه. <b>وعيوبه</b>: الـ session management، والتخزين الآمن offline، والوصول للكاميرا والتقويم.'),
          watch('The text of the book also puts <b>geolocation</b> in the limits of HTML5, but its own table says <b>Yes</b>. Answer with the table.', 'كلام الكتاب حاطط الـ <b>geolocation</b> في عيوب الـ HTML5، بس الجدول بتاعه قايل <b>Yes</b>. جاوب بالجدول.'),
          grow(), small('Mobile browsers in the slides: Safari, Opera Mini, Chrome, Android browser, Internet Explorer Mobile.', 'متصفحات الموبايل في السلايدز خمسة: Safari و Opera Mini و Chrome و Android browser و Internet Explorer Mobile.')),

        pg(null,
          h2('Hybrid, and one figure to remember', 'الـ hybrid، ورسمة تحفظها'),
          tb('72px 1fr 1fr', [['', ['Platforms', 'المنصات'], ['Capability', 'القدرة']], ['Native', ['single', 'واحدة'], ['full', 'كاملة']], ['HTML5', ['multiple', 'كتير'], ['partial', 'جزئية']], ['Hybrid', ['multiple', 'كتير'], ['full', 'كاملة']]]),
          small('The slide: a native app <b>with a web app inside</b> (embedded HTML), best of both worlds. The best known container is <b>PhoneGap</b>.', 'السلايد بتقول: native app <b>جواه web app</b>، وبياخد أحسن ما في الاتنين. وأشهر container هو <b>PhoneGap</b>.'),
          small('<b>Older slides:</b> based on web languages (HTML, CSS, JavaScript, Dart), built once for Android and iOS. Their list: <b>Ionic, React Native, Flutter, Native Script, Xamarin</b>.', '<b>السلايدز القديمة</b>: مبني على لغات الويب وبيتعمل مرة لـ Android و iOS. والقايمة بتاعتهم:<span class="ltr">Ionic, React Native, Flutter, Native Script, Xamarin</span>'),
          small('‡ In exact words React Native, Flutter and Xamarin are <b>cross platform</b>: no web page inside.', '‡ الأدق إن Flutter و React Native و Xamarin اسمهم <b>cross platform</b>، لأن مفيش جواهم صفحة ويب.'),
          grow(), small('Their name for the web type is <b>Web Apps / Progressive Web Apps</b>: runs in the browser, with some native features based on HTML5.', 'والنوع بتاع الويب مسمينه <b>Web Apps / Progressive Web Apps</b>: شغال من المتصفح، وممكن ياخد شوية إمكانيات native بالـ HTML5.')),

        pg(null, mq('q-nat', /built for a specific platform or device/)),
        pg(null, mq('q-hyb', /language type is used for hybrid/)),
        pg(null, mq('q-not', /NOT a mobile application category/),
          grow(), hand('Android is a platform, an operating system. Not a type of app.', 'الـ Android منصة ونظام تشغيل، مش نوع app.')),

        pg(t('The table of the book', 'جدول الكتاب'),
          h2('Native, HTML5, hybrid: the table', 'الجدول الكبير'),
          tb('100px 1fr 1fr 1fr', [['', 'Native', 'HTML5', 'Hybrid'], [['Graphics', 'الرسومات'], 'Native APIs', 'HTML, Canvas, SVG', 'HTML, Canvas, SVG'], [['Performance', 'الأداء'], '<b>Fast</b>', 'Slow', 'Slow'], [['Look', 'الشكل'], '<b>Native</b>', 'Emulated', 'Emulated'], [['Distribution', 'التوزيع'], 'App store', '<b>Web</b>', 'App store'], ['Camera', 'Yes', '<b>No</b>', 'Yes'], ['Notifications', 'Yes', '<b>No</b>', 'Yes'], ['Contacts, calendar', 'Yes', '<b>No</b>', 'Yes'], ['Geolocation', 'Yes', 'Yes', 'Yes'], ['Swipe', 'Yes', 'Yes', 'Yes'], ['Pinch, spread', 'Yes', '<b>No</b>', 'Yes'], [['Connectivity', 'الاتصال'], 'Online, offline', 'Mostly online', 'Online, offline']])),

        pg(null,
          h2('The last two rows, and how to remember', 'آخر صفين، وطريقة الحفظ'),
          tb('66px 1fr 1fr 1fr', [['', 'Native', 'HTML5', 'Hybrid'], [['Offline storage', 'التخزين'], 'Secure file storage', 'Shared SQL', 'Secure file system, shared SQL'], [['Skills', 'المهارات'], 'Objective-C, Java', 'HTML5, CSS, JavaScript', 'HTML5, CSS, JavaScript']]),
          ul(['Native and hybrid say <b>Yes everywhere</b>.', 'HTML5 says Yes only to <b>geolocation and swipe</b>.', '<b>Only native</b> is fast with a native look. The others are slow and <b>emulated</b> (an imitation).', 'Native and hybrid come from the <b>app store</b>, HTML5 from the <b>web</b>.'], ['الـ native والـ hybrid <b>كلهم Yes</b>.', 'الـ HTML5 بيقول Yes لحاجتين بس: <b>الـ geolocation والـ swipe</b>.', 'الـ native <b>لوحده</b> سريع وشكله أصلي. والتانيين بطيئين و <b>emulated</b> يعني تقليد.', 'الـ native والـ hybrid من <b>الـ store</b>، والـ HTML5 من <b>الويب</b>.']),
          small('Today browsers can also use the camera and send notifications with permission ‡. In the exam, answer with the table.', 'دلوقتي المتصفح يقدر يفتح الكاميرا ويبعت notifications بإذنك ‡. بس في الامتحان جاوب بالجدول.')),

        pg(null, fig('mo-9-choose', 'Help the coffee shop choose', 'ساعد صاحب الكافيه يختار')),

        pg(null, pencil(t('N, W or H?', 'أنهي نوع: N ولا W ولا H؟'), 'N = only native, W = only HTML5 (web), H = only hybrid.', 'اختار N لو الـ native بس، و W لو الـ web بس، و H لو الـ hybrid بس.'),
          html`<${Sort} id="s-typ" bins=${[['N', 'Native'], ['W', 'Web'], ['H', 'Hybrid']]} items=${[[t('Fast, with a native look', 'سريع وشكله أصلي'), 0], [t('Opened from a browser', 'بيتفتح من المتصفح'), 1], [t('A web app in a native container', 'هو web app جوه غلاف native'), 2], [t('Cannot use the camera (table)', 'مابيوصلش للكاميرا (الجدول)'), 1], [t('Multiple platforms, full capability', 'منصات كتير وقدرة كاملة'), 2], [t('Single platform, full capability', 'منصة واحدة وقدرة كاملة'), 0], [t('PhoneGap', 'اسمه PhoneGap'), 2]]} />`),

        pg(t('The essay: native against web', 'المقالي: native ضد web'),
          h1('Native: pros and cons', 'الـ native: مميزات وعيوب'),
          small('<b>Question 2 of the final 2023/24, 5 marks</b> (older slides).', '<b>السؤال التاني في final 2023/24 بخمس درجات</b> (السلايدز القديمة).'),
          tb('46px 1fr', [[['Pros', 'ليه'], ['Work with built in features: <b>faster</b>, and can access the <b>hardware</b>', 'بيشتغل مع إمكانيات الجهاز: <b>أسرع</b> وبيوصل للـ <b>hardware</b>']], ['', ['Easily <b>downloaded</b> from the app stores', '<b>بينزل بسهولة</b> من الـ stores']], ['', ['<b>Approval process</b>: users can be sure they are secure', 'فيه <b>approval process</b> فالمستخدم مطمن']], ['', ['Developers get <b>tools and SDKs</b>', 'المبرمج معاه <b>أدوات و SDKs</b>']], [['Cons', 'عليه'], ['<b>More expensive</b> to develop, especially for multiple platforms', '<b>أغلى</b> في التطوير، وخصوصًا لكذا منصة']], ['', ['Higher cost of <b>maintenance</b> and updates', '<b>الصيانة</b> والتحديث أغلى']], ['', ['Getting updates is <b>tedious</b>, developers cannot iterate quickly', 'التحديث <b>متعب</b> وصعب تعدل بسرعة']], ['', ['Can be <b>lost in the sea of apps</b>', 'ممكن <b>يضيع وسط الـ apps</b> الكتير']]], nh)),

        pg(null,
          h1('Web: pros and cons', 'الـ web: مميزات وعيوب'),
          tb('46px 1fr', [[['Pros', 'ليه'], ['Much <b>easier to maintain</b>: a common code base across platforms', '<b>أسهل في الصيانة</b>: كود واحد لكل المنصات']], ['', ['<b>No need to submit</b> the app to the stores', '<b>مش محتاج تقدمه</b> للـ stores']], ['', ['No approval, so <b>released and iterated much faster</b>', 'من غير approval، <b>فبينزل ويتعدل أسرع</b>']], ['', ['Users <b>need not visit a store</b> to download or update', 'المستخدم <b>مش محتاج يروح store</b> عشان ينزل أو يحدث']], [['Cons', 'عليه'], ['<b>Limited access</b> to the features of the device', '<b>وصول محدود</b> لإمكانيات الجهاز']], ['', ['Supporting <b>multiple browsers</b> can be expensive', 'دعم <b>متصفحات كتير</b> ممكن يكلف']], ['', ['<b>Difficult to discover</b>: not listed on the stores', '<b>صعب حد يلاقيه</b> لأنه مش في الـ stores']], ['', ['No approval, so users are <b>not sure of their security</b>', 'من غير approval، فالمستخدم <b>مش متأكد من الأمان</b>']]], nh),
          grow(), hand('Approval: pro for native (safe), its absence is a con for web, and also a pro (fast).', 'الـ approval ميزة للـ native عشان الأمان. وغيابه عيب للـ web، وميزة كمان عشان السرعة.')),

        pg(null, fig('mo-9-fix', 'Follow one bug fix', 'امشي ورا تصليح واحد')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Native and Web', 'الليلة: الـ Native والـ Web')} />`,
          html`<${Chat} names=${['Native', 'Web']} lines=${A ? [[0, 'أنا سريع، وبوصل للكاميرا على طول.'], [1, 'وأنا كود واحد على كل المنصات.'], [0, 'الـ store راجعني، فالناس مطمنة.'], [1, 'وأنا بنزل النهاردة من غير ما أستنى حد.'], [0, 'والناس بتلاقيني في الـ store.'], [1, 'بتلاقيك وسط بحر apps!'], [0, 'ومين راجع الأمان بتاعك؟'], [1, 'محدش... دي عندك حق فيها.']] : [[0, 'I am fast, and I reach the camera directly.'], [1, 'I am one code base for every platform.'], [0, 'The store approved me, so users trust me.'], [1, 'I am released today, with no approval.'], [0, 'People find me in the store.'], [1, 'In a sea of apps!'], [0, 'And who checked your security?'], [1, 'Nobody. You have a point.']]} />`),

        pg(null, wq('w-nw', 'Final 2023/2024 (Flutter syllabus), 5 marks', 'Compare between Native and Web-based mobile app?', ['<b>Definition:</b> native is built for a specific platform with its code libraries; web based is hosted on the web, opened from a mobile browser, normally HTML5.', '<b>Speed, hardware:</b> native faster, reaches GPS and camera; web has limited access.', '<b>Cost:</b> native more expensive for several platforms; web has one common code base.', '<b>Getting it:</b> native from the store; web needs no store but is harder to discover.', '<b>Updates:</b> native slow; web much faster, no approval.', '<b>Security:</b> native approved; users of web are not sure.'], 'ابدأ بالتعريفين، وبعدين قارن نقطة بنقطة.')),

        pg(t('Tools, languages, cross platform', 'الأدوات واللغات'),
          h1('Which tool, which language?', 'أنهي أداة وأنهي لغة؟'),
          tb('80px 1fr 1fr', [[['System', 'النظام'], ['Tool', 'الأداة'], ['Language', 'اللغة']], ['iPhone', 'Xcode', 'Swift, Objective-C'], ['Android', 'Android Studio', 'Java, Kotlin (Lab 1: also C, C++)'], ['Windows Phone', 'Visual Studio', 'C#, Visual Basic'], ['Web and hybrid', 'PhoneGap (Cordova), Sencha Touch', 'HTML, CSS, JavaScript']]),
          small('<b>Legacy languages:</b> <b>Java</b> for Android, <b>Objective-C</b> for iPhone. The newer ones: Kotlin and Swift.', '<b>اللغات القديمة (legacy)</b>: الـ <b>Java</b> للـ Android و <b>Objective-C</b> للـ iPhone. والجديدة Kotlin و Swift.'),
          small('The first deck has NetBeans for Android and only Objective C for iPhone; the newer one is as in the table.', 'أقدم سلايدز كاتبة NetBeans مع Android و Objective C بس مع iPhone. والأحدث كاتبة Android Studio وزودت Swift و Kotlin.'),
          small('Such web platforms let developers reuse what they know, build faster with visual tools, and use fewer resources ‡.', 'منصات الويب دي بتخليك تشتغل باللي تعرفه، وبأدوات drag and drop، وبموارد أقل ‡.'),
          small('<b>HTML5</b> is the web language with the best <b>multimedia</b> support: audio, video and canvas elements ‡.', 'الـ <b>HTML5</b> أحسن لغة ويب في الـ <b>multimedia</b>، لأنها ضافت عناصر الصوت والفيديو والـ canvas ‡.')),

        pg(null, mq2(['q-leg', /legacy mobile app/], ['q-mm', /support for multimedia/])),
        pg(null, mq('q-adv', /advantages of mobile application development platforms/)),

        pg(null,
          h2('Cross platform (Lab 1)', 'الـ cross platform في Lab 1'),
          def('<b>Cross platform:</b> an approach to build <b>one mobile solution</b> compatible with <b>several operating systems</b> at the same time.', 'الـ <b>cross platform</b>: طريقة تعمل بيها <b>حل واحد</b> يشتغل على <b>كذا نظام تشغيل</b> في نفس الوقت.'),
          tb('88px 1fr', [['Flutter', ['Google, released May 2017, language <b>Dart</b>', 'من Google، نزل في مايو 2017، ولغته <b>Dart</b>']], ['Xamarin', ['founded 2011, Microsoft, <b>C#</b>', 'اتأسس 2011، تبع Microsoft، ولغته ' + D('<b>C#</b>')]], ['React Native', ['Facebook, <b>JavaScript</b>', 'من Facebook، ولغته <b>JavaScript</b>']]], nh),
          small('<b>Cross platform or native?</b> (Lab 1 figure)', '<b>نختار cross platform ولا native؟</b> (رسمة Lab 1)'),
          ul(['<b>Cost:</b> cross saves up to 80% of the budget.', '<b>Time:</b> native code is written from scratch per platform; cross code is reusable.', '<b>Users:</b> one platform can lose up to 50% of them.', '<b>Design:</b> native is simpler, the OS supports it.', '<b>Expertise:</b> native skills cost more, harder to find.'], ['<b>التكلفة</b>: الـ cross بيوفر لحد ' + D('80%') + ' من الميزانية.', '<b>الوقت</b>: الـ native بيتكتب من الأول لكل منصة.', '<b>المستخدمين</b>: منصة واحدة ممكن تضيع لحد نصهم.', '<b>التصميم</b>: الـ native أسهل لأن النظام بيدعمه.', '<b>الخبرة</b>: مبرمج الـ native أغلى وأندر.'])),

        pg(t('The essay: development process', 'المقالي: مراحل التطوير'),
          h1('Five stages', 'خمس مراحل'),
          small('<b>Question 1 of the final 2023/24, 5 marks</b> (older slides).', '<b>السؤال الأول في final 2023/24 بخمس درجات</b> (السلايدز القديمة).'),
          tb('104px 1fr', [['1. Initiation', ['define the <b>purpose, scope and feasibility</b>', 'نحدد <b>الهدف والنطاق وهل ينفع</b>']], ['2. Design', ['create a <b>blueprint of the UI and UX</b>', 'نرسم <b>مخطط للـ UI والـ UX</b>']], ['3. Development', ['build the app <b>according to the design specifications</b>', 'نبني الـ app <b>حسب التصميم</b>']], ['4. Acceptance', ['validate that it <b>meets the requirements</b> and is ready for deployment', 'نتأكد إنه <b>مطابق للمتطلبات</b> وجاهز ينزل']], ['5. Support', ['<b>maintain and improve</b> it after deployment', '<b>نصونه ونحسنه</b> بعد ما ينزل']]], nh),
          small('<b>Initiation in more detail:</b> the project moves from the <b>sales team to the technical team</b>. Kick off with the client and the sales team to understand the requirement.', '<b>تفاصيل الـ Initiation</b>: المشروع بيتنقل <b>من فريق المبيعات للفريق التقني</b>، ومعاهم kick off مع العميل عشان يفهموا المطلوب.'),
          grow(), hand('The slide of stage 4 is titled Testing. Write "Testing (acceptance)".', 'السلايد بتاعة المرحلة الرابعة عنوانها Testing، فاكتب الاتنين مع بعض.')),

        pg(null, fig('mo-9-stages', 'What does each stage hand over?', 'كل مرحلة بتسلّم إيه؟')),

        pg(null, pencil(t('Put them in order', 'رتبهم'), 'Tap the stages of the slides in the right order.', 'دوس على مراحل السلايدز بالترتيب الصح.'),
          html`<${Order} id="o-st" items=${['Development', 'Support', 'Initiation', 'Testing (acceptance)', 'Design']} right=${[2, 4, 0, 3, 1]} />`,
          brain('In which stage do the <b>sales</b> people hand the project over?', 'فريق <b>المبيعات</b> بيسلّم المشروع في أنهي مرحلة؟'),
          html`<${K.Reveal} id="r-sales">${small('In <b>Initiation</b>, the first one.', 'في الـ <b>Initiation</b>، أول مرحلة.')}</${K.Reveal}>`),

        pg(null,
          h2('Stage 2: design has five parts', 'المرحلة 2: الـ design خمس أجزاء'),
          tb('96px 1fr', [['Process flow', ['a <b>chart of the steps</b>; also called process mapping or flow diagram', '<b>رسمة الخطوات</b>، واسمها كمان process mapping أو flow diagram']], ['Wire frame', ['the <b>elements visible on each screen</b>', '<b>العناصر الظاهرة على كل شاشة</b>']], ['Storyboard', ['<b>images, icons, theme, color, background</b>', '<b>الصور والأيقونات والـ theme والألوان والخلفية</b>']], ['Architecture design', ['the <b>structure</b> of the application', '<b>بنية</b> البرنامج']], ['Test planning', ['checks at <b>different conditions</b>, so the app is robust and flawless', 'تجارب في <b>ظروف مختلفة</b> عشان الـ app يبقى متين']]], nh),
          watch('‡ The slide puts "coding is done to give life to the application" under architecture design. Coding belongs to <b>development</b>.', '‡ السلايد حاطة إن الـ coding بيتعمل في الـ architecture design. الصح إنه بتاع مرحلة الـ <b>development</b>.'),
          grow(), hand('Wire frame: what is there. Storyboard: how it looks.', 'الـ wire frame: إيه الموجود. والـ storyboard: شكله إيه.')),

        pg(null, fig('mo-9-design', 'The coffee app gets a face', 'الـ app بتاع الكافيه بياخد شكل')),

        pg(null,
          h2('Stage 3: four releases', 'المرحلة 3: أربع نسخ'),
          tb('78px 1fr 1fr', [[['Release', 'النسخة'], ['Functions', 'الوظايف'], ['Bugs', 'الـ bugs']], ['Prototype', ['<b>proof of concept</b>: only core functions or specific parts work', '<b>إثبات للفكرة</b>: الأساسي أو أجزاء معينة بس شغالة'], ['major bugs are present', 'فيه bugs كبيرة']], ['Alpha', ['core functions <b>code-complete</b>, not fully tested; the rest may be missing', 'الأساسي <b>اتكتب كله</b> ومتجربش بالكامل، والباقي ممكن ناقص'], ['major bugs still present', 'لسه فيه bugs كبيرة']], ['Beta', ['<b>most</b> functions complete, at least light testing and bug fixing', '<b>أغلب</b> الوظايف خلصت مع اختبار خفيف وتصليح على الأقل'], ['major known issues may still be present', 'ممكن يفضل فيه مشاكل كبيرة معروفة']], ['Release candidate', ['<b>all</b> functions complete and tested', '<b>كل</b> الوظايف خلصت واتجربت'], ['ready, unless new bugs appear', 'جاهز لو مظهرش bug جديد']]])),

        pg(null, fig('mo-9-releases', 'Watch the boxes fill up', 'بص على المربعات وهي بتتملي')),

        pg(null,
          h2('Stages 4 and 5', 'المرحلتين 4 و 5'),
          small('<b>4. Testing (acceptance)</b>', '<b>المرحلة الرابعة: الـ Testing (acceptance)</b>'),
          ul(['<b>Final build:</b> test <b>early and often on actual devices</b>. Even devices with the same hardware specs behave differently.', '<b>Final release:</b> the tested app is made available to end users.'], ['الـ <b>final build</b>: جرب <b>بدري وكتير على أجهزة حقيقية</b>، لأن حتى الأجهزة اللي مواصفاتها واحدة بتفرق.', 'الـ <b>final release</b>: الـ app اللي اتجرب بينزل للمستخدمين.']),
          small('<b>5. Support:</b> services that help customers use the product <b>correctly and at a good cost</b>:', '<b>المرحلة الخامسة: الـ Support</b>، خدمات بتساعد العميل يستخدم المنتج <b>صح وبتكلفة كويسة</b>:'),
          small('planning, installation, training, troubleshooting, maintenance, upgrading, disposal.', 'التخطيط، والتسطيب، والتدريب، وحل المشاكل، والصيانة، والتحديث، والتخلص من المنتج.'),
          say('mgr', 'It runs in the emulator. Can we ship it?', 'شغال على الـ emulator. ننزله؟'),
          say('bug', 'Please do. I only appear on real phones.', 'نزلوه بسرعة. أنا بظهر على الموبايلات الحقيقية بس.', true)),

        pg(null, wq('w-pr', 'Final 2023/2024 (Flutter syllabus), 5 marks', 'What\'s Mobile Application Development Process?', ['<b>Initiation:</b> from the sales team to the technical team; kick off with the client to understand the requirements.', '<b>Design:</b> process flow, wire frame, storyboard, architecture design, test planning.', '<b>Development:</b> prototype (proof of concept), alpha (core coded, not fully tested), beta (most complete, light testing), release candidate (all complete and tested).', '<b>Testing (acceptance):</b> final build tested early and often on actual devices, then the final release.', '<b>Support:</b> installation, training, troubleshooting, maintenance, upgrading.'], 'اكتب الخمس مراحل بالترتيب، ومع كل واحدة سطر.')),

        pg(t('The lifecycle in the book', 'الـ lifecycle في الكتاب'),
          h1('The book has five others', 'الكتاب عنده خمسة تانيين'),
          p('Largely the same as the <b>SDLC</b> of web or desktop:', 'تقريبًا نفس الـ <b>SDLC</b> بتاع الويب والـ desktop:'),
          tb('100px 1fr', [['Inception', ['define and refine the idea; write <b>actors</b> (roles) and <b>use cases</b> (actions)', 'نظبط الفكرة، ونكتب الـ <b>actors</b> (الأدوار) والـ <b>use cases</b> (الأفعال)']], ['Design', ['<b>UX</b> first, then <b>UI</b>', 'الـ <b>UX</b> الأول وبعده الـ <b>UI</b>']], ['Development', ['the actual building: the <b>most resource intensive</b>; starts early, often with a prototype', 'البناء الفعلي، <b>وأكتر مرحلة بتاخد موارد</b>. بتبدأ بدري، غالبًا بـ prototype']], ['Stabilization', ['QA tests and bugs are fixed: function, <b>usability, performance</b>', 'اختبار وتصليح: الشغل <b>وسهولة الاستخدام والأداء</b>']], ['Deployment', ['the app reaches the users', 'الـ app بيوصل للناس']]], nh),
          small('The book first lists a sixth, Maintenance, and then says "usually 5". Phases overlap, and fit Agile, Spiral or Waterfall.', 'الكتاب ذكر الـ Maintenance كسادسة وبعدين قال إنهم خمسة. والمراحل بتتداخل، وتنفع مع Agile أو Spiral أو Waterfall.')),

        pg(null,
          h2('Inception asks, design draws', 'الـ inception بتسأل والـ design بترسم'),
          small('<b>Four questions of inception:</b>', '<b>أسئلة الـ inception الأربعة</b>:'),
          ol(['<b>Competitive advantage:</b> are there similar apps?', '<b>Infrastructure integration</b> (enterprise apps)', '<b>Value</b> for the users', '<b>Form or mobility</b>: why on a phone?'], ['<b>ميزتنا عن المنافسين</b>: فيه apps شبهه؟', '<b>هنركب على أنهي نظام موجود</b> (في الشركات)', '<b>القيمة</b> للمستخدم', '<b>الـ mobility</b>: ليه موبايل أصلًا؟']),
          two(['UX', 'How the app is <b>laid out and works</b>. Wireframes or mockups, usually <b>black and white</b>.', '<b>التوزيع وطريقة الشغل</b>. بـ wireframes أو mockups، غالبًا <b>أبيض وأسود</b>.'], ['UI', 'Adds the <b>colors and graphics</b>.', 'بيضيف <b>الألوان والرسومات</b>.']),
          small('Follow the guidelines of each platform: the tab bar is at the <b>bottom in iOS</b>, at the <b>top in Android</b>; UWP uses the pivot or tab view.', 'كل منصة لها قواعدها: الـ tab bar <b>تحت في iOS</b> و<b>فوق في Android</b>، والـ UWP بيستخدم الـ pivot أو tab view.')),

        pg(null,
          h2('Where do the four releases live?', 'الأربع نسخ جوه أنهي مرحلة؟'),
          two([t('Slides', 'السلايدز'), 'Prototype to release candidate are inside <b>Development</b>.', 'الأربع نسخ جوه الـ <b>Development</b>.'], [t('Book', 'الكتاب'), 'They are inside <b>Stabilization</b>, each shown to <b>more people</b>.', 'جوه الـ <b>Stabilization</b>، وكل نسخة بيشوفها <b>ناس أكتر</b>.']),
          small('Fixing <b>early</b> is cheaper.', 'وكل ما تصلح <b>بدري</b> يبقى أرخص.'),
          pencil(t('Order the book phases', 'رتب مراحل الكتاب'), 'Not the slides this time!', 'المرة دي مراحل الكتاب مش السلايدز!'),
          html`<${Order} id="o-bk" items=${['Deployment', 'Design', 'Stabilization', 'Inception', 'Development']} right=${[3, 1, 4, 2, 0]} />`),

        pg(null,
          h2('Deployment: how it reaches the phone', 'الـ deployment: بيوصل للموبايل إزاي'),
          tb('72px 1fr', [['iOS', ['<b>App Store</b>: public. <b>In-house</b>: inside a company. <b>Ad hoc</b>: a limited number of devices, for development and testing.', 'الـ <b>App Store</b> للناس كلها، والـ <b>in-house</b> جوه الشركة، والـ <b>ad hoc</b> لعدد أجهزة محدود للتطوير والتجربة.']], ['Android', ['Every app must be <b>signed</b> with a certificate protected by a <b>private key</b>; most developers self-sign. Many stores: Google Play, Amazon, AppBrain, Handango, GetJar.', 'لازم الـ app يبقى <b>signed</b> بشهادة محمية بـ <b>private key</b>، وأغلبهم self-sign. ومسموح بكذا store:<span class="ltr">Google Play, Amazon, AppBrain, Handango, GetJar</span>']], ['UWP', ['the Microsoft Store', 'عن طريق Microsoft Store']]], nh),
          grow(), check('r-14', 'Which iOS way fits 20 testers?', '<b>Ad hoc:</b> a limited number of devices.', 'الـ <b>ad hoc</b>، لأنه لعدد أجهزة محدود.')),

        pg(t('Considerations', 'اعتبارات المنصات'),
          h1('Four things common to all', 'أربع حاجات مشتركة'),
          tb('112px 1fr', [['Multitasking', ['one app in the foreground; background work uses the battery', 'فيه app واحد قدامك، وشغل الـ background بيسحب بطارية']], ['Form factor', ['phones and tablets', 'موبايل ولا تابلت']], ['Fragmentation', ['of devices and systems', 'اختلاف الأجهزة ونسخ النظام']], ['Limited resources', ['memory and CPU', 'الـ memory والـ CPU محدودين']]], nh),
          small('<b>Fragmentation touches every phase:</b>', '<b>الـ fragmentation بيأثر على كل مرحلة</b>:'),
          ul(['<b>Planning:</b> features differ between devices.', '<b>Design:</b> different ratios and resolutions.', '<b>Development:</b> <b>ask the OS if the feature exists</b> before using it.', '<b>Testing:</b> on actual devices, early and often.'], ['<b>التخطيط</b>: الإمكانيات بتفرق من جهاز لجهاز.', '<b>التصميم</b>: المقاسات والـ resolution بتفرق.', '<b>الكود</b>: <b>اسأل النظام القطعة موجودة ولا لأ</b> قبل ما تستخدمها.', '<b>الاختبار</b>: على أجهزة حقيقية، بدري وكتير.'])),

        pg(null,
          h2('Each system has its rules', 'كل نظام له قواعده'),
          tb('66px 1fr', [['iOS', ['Multitasking is tightly controlled; an app that breaks the rules is <b>terminated</b>. Check for a feature before using it. Each app runs in a <b>sandbox</b> and may write only in its own directory.', 'صارم في الـ multitasking واللي يخالف <b>بيتقفل</b>. واتأكد من القطعة قبل ما تستخدمها. وكل app جوه <b>sandbox</b> بيكتب في الفولدر بتاعه بس.']], ['Android', ['Multitasking = <b>activity lifecycle</b> + <b>services</b>. Most people test on the most popular 5 or 6 devices. By default an app can do very little: it asks for <b>permissions in the manifest</b>.', 'الـ multitasking جزئين: الـ <b>activity lifecycle</b> والـ <b>services</b>. والناس بتجرب على أشهر 5 أو 6 أجهزة. والـ app بيطلب <b>permissions في الـ manifest</b>.']], ['UWP', ['Each screen is an instance of the <b>Page</b> class. Background agents work in the background. Camera, compass and gyroscope are optional.', 'كل شاشة object من class اسمه <b>Page</b>. والشغل في الخلفية بـ background agents. والكاميرا والبوصلة والـ gyroscope ممكن مايكونوش موجودين.']]], nh),
          small('‡ The book says permissions are shown at install time; since Android 6 the dangerous ones are asked while running.', '‡ الكتاب بيقول الـ permissions بتظهر وقت التسطيب. ومن Android 6 الخطير منها بيتطلب وقت التشغيل.')),

        pg(t('Android terms', 'مصطلحات الـ Android'),
          h1('Seven words on one screen', 'سبع كلمات على شاشة'),
          tb('92px 1fr', [['Activity', ['a <b>single screen</b> of UI that appears in your app; the fundamental unit of GUI', '<b>شاشة واحدة</b> من الـ app، وهي وحدة بناء الـ GUI']], ['View', ['items that appear on the screen <b>in an activity</b>', 'أي عنصر ظاهر <b>جوه الـ activity</b>']], ['Widget', ['a <b>GUI control</b> such as a button or a text field', 'هو <b>GUI control</b> زي الزرار أو خانة الكتابة']], ['Layout', ['<b>invisible container</b> that manages <b>positions and sizes</b> of widgets', '<b>وعاء مش باين</b> بيرتب <b>أماكن وأحجام</b> الـ widgets']], ['Event', ['<b>action</b> that occurs when the user <b>interacts</b> with widgets: clicks, typing, scrolling', '<b>اللي بيحصل</b> لما المستخدم <b>يتعامل</b> مع الـ widgets: ضغط وكتابة و scroll']], ['Action bar', ['a menu of common actions at the <b>top of the app</b>', 'قايمة أوامر مشهورة <b>فوق في الـ app</b>']], ['Notification area', ['<b>topmost system</b> menu and icons', '<b>أعلى</b> شريط، أيقونات النظام']]], nh),
          hand('A view is a widget (you see it) or a layout (you do not).', 'الـ view يا إما widget باين، يا إما layout مش باين.'),
          grow(), hand('Layout and event came word for word in both 2023/24 papers.', 'الـ layout والـ event جم بالحرف في امتحانين 2023/24.')),

        pg(null, fig('mo-9-terms', 'Find all seven', 'لاقي السبعة')),
        pg(null, mq2(['q-lay', /Invisible container/], ['q-ev', /Action that occurs/])),

        pg(null,
          h2('Why an app? Why Android?', 'ليه app؟ وليه Android؟'),
          two([t('App, not website', 'ليه app ومش موقع'), 'Better and snappier UI, different kinds of widgets, more direct access to hardware, users prefer apps over mobile web browsing.', 'واجهة أسرع، وأنواع widgets أكتر، ووصول مباشر للـ hardware، والناس بتفضل الـ apps.'], [t('Android, not iOS', 'ليه Android ومش iOS'), 'A familiar language (Java), free developer tools, a more liberated store, a larger install base.', 'لغة معروفة (Java)، وأدوات ببلاش، و store أسهل، وأجهزة أكتر عند الناس.']),
          def('<b>Dalvik (DVM)</b> converts the bytecode <b>every time the app is launched</b>. <b>ART</b> converts it <b>once, during installation</b>. ART replaced Dalvik from Lollipop.', 'الـ <b>Dalvik</b> بيحول الـ bytecode <b>كل مرة تفتح الـ app</b>. والـ <b>ART</b> بيحوله <b>مرة واحدة وقت التسطيب</b>. و ART حل مكانه من نسخة Lollipop.'),
          grow(), hand('ART works once, then rests.', 'الـ ART بيشتغل مرة وبعدها يرتاح.')),

        pg(null, fig('mo-9-art', 'Launch it six times', 'افتحه ست مرات')),

        pg(t('Lab 1', 'الـ Lab 1'),
          h1('Front, back, data', 'قدام، ورا، وداتا'),
          def('<b>Mobile UI:</b> the display or screen on the device, the space where users interact with what is on it.', 'الـ <b>mobile UI</b>: الشاشة نفسها، المكان اللي المستخدم بيتعامل فيه مع اللي ظاهر.'),
          two(['Front end', 'Everything with which the user <b>interacts</b>.', 'كل حاجة المستخدم <b>بيتعامل معاها</b>.'], ['Back end', 'The code that lets the program operate and that the user <b>cannot access</b>.', 'الكود اللي مشغل البرنامج والمستخدم <b>مابيوصلوش</b>.']),
          tb('66px 1fr', [['SQL', 'MySQL, SQL Server, Oracle'], ['NoSQL', 'MongoDB, Firebase Realtime Database, Cassandra']], nh),
          small('<b>AI in mobile apps</b> understands the behavior of the user from previous shopping patterns, so the app is customized and engagement grows. Uses: stronger authentication, automated reply, real-time translation, facial recognition, better search, emotion recognition, chatbots. Named: Snapchat, Facebook, Uber, Instagram.', '<b>الـ AI في الـ apps</b> بيفهم المستخدم من مشترياته فيظبط الـ app عليه والتفاعل يزيد. استخداماته: تأمين الدخول، ورد تلقائي، وترجمة فورية، والتعرف على الوجه، وبحث أحسن، والمشاعر، و chatbots. وأمثلته Snapchat و Facebook و Uber و Instagram.')),

        pg(null,
          h2('An iOS app with SwiftUI (book, Chapter 6)', 'عمل app للـ iOS بالـ SwiftUI (الكتاب، Chapter 6)'),
          small('The Dice app. It needs a <b>Mac with Xcode</b>.', 'الـ app اسمه Dice، ومحتاج <b>Mac عليه Xcode</b>.'),
          ol(['Install Xcode, create a project: Interface <b>SwiftUI</b>, Language <b>Swift</b>', 'Import the images into <b>Assets</b>', 'Use the <b>Canvas</b> preview', 'Add an <b>Image</b> view', 'Insert values', 'Configure the views', 'Run in the <b>Simulator</b>'], ['نزل Xcode واعمل project، والـ Interface هي <b>SwiftUI</b> واللغة <b>Swift</b>', 'حط الصور في <b>Assets</b>', 'افتح الـ <b>Canvas</b> preview', 'ضيف <b>Image</b> view', 'حط القيم', 'ظبط الـ views', 'شغل على الـ <b>Simulator</b>']),
          grow(), relax('No past paper we have asked these steps. Read them once.', 'ولا امتحان من اللي عندنا سأل في الخطوات دي. اقراها مرة وخلاص.')),

        pg(null,
          h2('Read the dice code', 'اقرا كود الـ dice'),
          pre(['struct ContentView: View {', '  let diceNumber =', '    Int.random(in: 1...6)', '  var body: some View {', '    VStack {', '      Image("dice-\\(diceNumber)")', '      Text(', '       "You rolled a \\(diceNumber)")', '    }', '    .padding()', '  }', '}']),
          tb('116px 1fr', [['<code>let</code>', ['declares a <b>constant</b>', 'بتعمل <b>ثابت</b>']], ['<code>VStack</code>', ['puts its children <b>vertically</b>', 'بترص العناصر <b>تحت بعض</b>']], ['<code>\\(diceNumber)</code>', ['puts a value <b>inside a text</b>', 'بتحط القيمة <b>جوه النص</b>']]], nh)),

        pg(t('Exam corner', 'ركن الامتحان'),
          html`<${Dumb} qa=${A ? [['الـ hybrid ليه بطيء والـ native سريع؟', 'لأن اللي جواه <b>web app</b> بترسم بالـ HTML والـ Canvas، مش بالـ native APIs.'], ['مراحل السلايدز ولا مراحل الكتاب؟', 'سؤال 2023/24 كان من السلايدز: <span class="ltr">Initiation, Design, Development, Acceptance, Support</span>ولو السؤال قال lifecycle الكتاب، ابدأ بالـ Inception.'], ['يعني Flutter يبقى hybrid؟', 'السلايدز القديمة حاطاه مع الـ hybrid. والأدق إنه <b>cross platform</b> ‡.']] : [['Why is hybrid slow and native fast?', 'Inside it is a <b>web app</b>: it draws with HTML and Canvas, not with the native APIs.'], ['The stages of the slides or of the book?', 'The 2023/24 question was from the slides: Initiation, Design, Development, Acceptance, Support. If you are asked for the lifecycle of the book, start with Inception.'], ['So is Flutter hybrid?', 'The older slides list it under hybrid. In exact words it is <b>cross platform</b> ‡.']]} />`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['المميز في الموبايل: <b>قيود الـ hardware</b>.', 'الـ <b>native</b> لمنصة واحدة وسريع، والـ <b>web</b> من المتصفح، والـ <b>hybrid</b> ويب جوه غلاف native.', 'الـ HTML5 في الجدول له <b>الـ geolocation والـ swipe</b> بس.', 'السلايدز:<span class="ltr">Initiation, Design, Development, Acceptance, Support</span>', 'الكتاب:<span class="ltr">Inception, Design, Development, Stabilization, Deployment</span>', 'النسخ:<span class="ltr">prototype, alpha, beta, release candidate</span>', 'الـ <b>layout</b> وعاء مش باين، والـ <b>event</b> رد فعل لتعامل المستخدم.', 'الـ Android دورة لكل activity، والـ iOS دورتين.'] : ['Mobile is unique because of <b>hardware restrictions</b>.', '<b>Native:</b> one platform, fast. <b>Web:</b> in the browser. <b>Hybrid:</b> web inside a thin native container.', 'In the table HTML5 has only <b>geolocation and swipe</b>.', 'Slides: Initiation, Design, Development, Acceptance, Support.', 'Book: Inception, Design, Development, Stabilization, Deployment.', 'Releases: prototype, alpha, beta, release candidate.', '<b>Layout</b> = invisible container. <b>Event</b> = action when the user interacts.', 'Android: one cycle per activity. iOS: one for the app, one for the view.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Release candidate: you.', 'الـ release candidate: إنت.')}</${H1}>
            <${P}>${t('All functions complete. Now the testing stage.', 'كل الوظايف خلصت. فاضل مرحلة الـ testing.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
