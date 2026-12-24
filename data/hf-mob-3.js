// Head First chapter for Mobile Application Development Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// MVC, View and ViewGroup, layout managers, the common layouts, the XML of a layout, the four operations, and the LinearLayout attributes (orientation, fill model, units, weight, gravity, margin, padding).
// Every fact comes from the lecture's notes (‡ = not on the slides); the numbers of the exercises are computed by the page.
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob3')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob3';
    s.textContent = `
.hfb .hf-mob3-c .hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; font-variant-ligatures:none; } .hfb .hf-mob3-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob3-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob3-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob3-tb code{ font-family:var(--mono); font-size:12.5px; }
.hfb .hf-mob3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob3-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob3-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob3-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob3-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob3-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob3-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob3-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob3-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-mob3-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-mob3-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-mob3-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob3-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob3-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob3-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob3-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob3-why{ margin:9px 0 0; min-height:70px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob3-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob3-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob3-ph{ direction:ltr; box-sizing:border-box; display:flex; border:4px solid var(--graphite); border-radius:10px; background:var(--hf-grey); overflow:hidden; align-items:flex-start; } .hfb .hf-mob3-ph > span{ box-sizing:border-box; border:1.5px solid var(--ink); border-radius:4px; background:color-mix(in srgb, var(--hf-k) 24%, var(--paper)); color:var(--ink); font:700 13px/18px var(--body); padding:2px 5px; white-space:nowrap; flex:none; }
.hfb .hf-mob3-shot{ background:#0033cc; padding:5px; height:104px; } .hfb .hf-mob3-shot > span{ color:#000; font-size:14px; border-color:#222; } .hfb .hf-mob3-shot > span:nth-child(1){ background:#ff0066; border:0; border-radius:0; } .hfb .hf-mob3-shot > span:nth-child(2){ background:#fff; min-width:34px; min-height:25px; } .hfb .hf-mob3-shot > span:nth-child(3){ background:#d6d6d6; }
.hfb .hf-mob3-pick{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; direction:ltr; } .hfb .hf-mob3-pick button{ border:2px solid transparent; border-radius:11px; padding:3px; background:none; color:var(--ink); font:800 14px/1.3 var(--body); cursor:pointer; min-width:0; } .hfb .hf-mob3-pick button.ok{ border-color:var(--ok); } .hfb .hf-mob3-pick button.no{ border-color:var(--hf-red); } .hfb .hf-mob3-pick .hf-mob3-ph{ height:104px; }
.hfb .hf-mob3-calc{ display:grid; gap:8px; } .hfb .hf-mob3-calc .r{ border-bottom:1px dotted var(--faint); padding-bottom:7px; font-size:14px; line-height:1.36; color:var(--ink); } .hf-ar .hf-mob3-calc .r{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob3-calc .in{ display:flex; gap:7px; align-items:center; direction:ltr; margin-top:3px; font:700 14px/1.2 var(--mono); } .hfb .hf-mob3-calc input{ width:74px; height:32px; box-sizing:border-box; border:1.5px solid var(--faint); border-radius:7px; background:var(--paper); color:var(--ink); font:700 15px/1 var(--mono); padding:0 7px; } .hfb .hf-mob3-calc input.ok{ border-color:var(--ok); } .hfb .hf-mob3-calc input.no{ border-color:var(--hf-red); } .hfb .hf-mob3-calc .how{ font-size:12.5px; }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-mob3-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob3-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob3-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // a small phone: the browser itself places the children by the same rules (direction, weight = flex-grow, layout_gravity = align-self)
  const Mini = ({ v, end, pad = 4, kids, cls }) => html`<div className=${'hf-mob3-ph ' + (cls || '')} style=${{ flexDirection: v ? 'column' : 'row', justifyContent: end || 'flex-start', padding: cls ? null : pad + 'px' }}>${kids.map((k, i) => html`<span key=${i} style=${{ flexGrow: k.w || 0, alignSelf: k.self || 'flex-start', width: k.full ? '100%' : null, textAlign: k.txt || 'left', margin: (k.m || 0) + 'px' }}>${k.t}</span>`)}</div>`;
  // be the phone: read the XML, tap the screen it draws. opts: three Mini specs, a: the right one, why per option
  function Which({ id, xml, opts, a, why }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, null);
    return html`<div className="hf-in"><${Code} lines=${xml} /><div className="hf-mob3-pick" style=${{ marginTop: '8px' }}>${opts.map((o, j) => html`<button key=${j} aria-label=${'Screen ' + 'ABC'[j]} aria-pressed=${String(p === j)} className=${p == null ? '' : j === a ? 'ok' : j === p ? 'no' : ''} onClick=${() => setP(j)}><${Mini} ...${o} />${'ABC'[j]}${p != null && j === a ? ' ✓' : ''}</button>`)}</div>
      <p className="hf-mob3-why" dir=${ar ? 'rtl' : 'ltr'}>${p == null ? (ar ? 'اضغط على الشاشة اللي الـ XML ده بيرسمها.' : 'Tap the screen that this XML draws.') : T(why[p][ar ? 1 : 0])}</p></div>`;
  }

  // type the number: items = [question, unit, the answer, the calculation]; the answers are computed where the page builds them
  function Calc({ id, items }) {
    const ar = useAr(), [v, setV] = H.K.useSlot(id, {}), [ck, setCk] = H.K.useSlot(id + ':c', false), good = i => v[i] != null && String(v[i]).trim() !== '' && Number(v[i]) === items[i][2];
    return html`<div className="hf-mob3-calc hf-in">${items.map((x, i) => html`<div key=${i} className="r">${T(x[0])}<div className="in"><input inputMode="decimal" aria-label=${'Answer ' + (i + 1)} value=${v[i] || ''} className=${ck ? (good(i) ? 'ok' : 'no') : ''} onChange=${e => { setCk(false); setV(Object.assign({}, v, { [i]: e.target.value })); }} /><span>${x[1]}${ck ? (good(i) ? ' ✓' : ' ✗') : ''}</span>${ck && html`<span className="how">${x[3]}</span>`}</div></div>`)}
      <div className="hf-row"><button className="hf-btn solid" onClick=${() => setCk(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { setV({}); setCk(false); }}>${ar ? 'امسح' : 'Clear'}</button>${ck && html`<span className="hf-score"><bdi dir="ltr">${items.filter((_, i) => good(i)).length} / ${items.length}</bdi></span>`}</div></div>`;
  }

  // the calculations of the lecture
  const share = (nat, H0, w, i) => { const x = H0 - nat * w.length, s = w.reduce((a, b) => a + b, 0); return nat + x * w[i] / s; };
  const toPx = (dp, dpi) => dp * dpi / 160, inner = (W, p) => W - 2 * p, high = (c, p) => c + 2 * p;

  H.chapters.mob[3] = {
    title: 'Views and Layouts', kicker: 'Chapter 3', run: 'views and layouts',
    ar: { title: 'الـ views والـ layouts', kicker: 'الفصل 3', run: 'الـ views والـ layouts' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 3), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[3]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false), PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob3-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-mob3-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob3-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You place a button exactly in the bottom right corner of <b>your</b> phone, at x = 214 and y = 420. Your friend opens the app on a smaller phone. Where is the button now?', 'حطيت زرار في الركن اليمين تحت على موبايلك <b>إنت</b>، عند <bdi dir="ltr">x = 214</bdi> و <bdi dir="ltr">y = 420</bdi>. صاحبك فتح التطبيق على موبايل أصغر. الزرار راح فين؟')}</${Box}>
          <${Reveal} id="b0">${S('Partly or completely <b>off the screen</b>. This one problem is the reason that layouts exist, and it came as an essay worth 6 marks.', 'جزء منه أو كله <b>بره الشاشة</b>. المشكلة دي هي سبب وجود الـ layouts أصلًا، وجت سؤال مقالي بـ 6 درجات.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Draw the screen on paper</b> before you open an answer.', '<b>ارسم الشاشة على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('"Older slides" and "book" mark points that come from the earlier slide set and from the course book.', 'لما نقول "السلايدات القديمة" أو "الكتاب" يبقى النقطة جاية من هناك.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">3</span><span className="t">${t('MVC, views, layouts, LinearLayout', 'الـ MVC والـ views والـ layouts')}</span></div></div>
          <${H1}>${t('Everybody, take your places', 'كل واحد يقف في مكانه')}</${H1}>
          <${Talk} who="dev">${X('I have a label, a text box and a button. Who decides where they stand?', 'عندي label وخانة كتابة وزرار. مين اللي بيقرر يقفوا فين؟')}</${Talk}>
          <${Talk} who="mgr" flip=${true}>${X('Me. I am the <b>layout</b>. You never see me, but everybody stands where I say.', 'أنا. أنا الـ <b>layout</b>. عمرك ما هتشوفني، بس كله بيقف مكان ما أقول.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Two essays came from here: <b>MVC</b> (8 marks) and <b>layout managers</b> (6 marks), plus choice and True or False questions in every final we have.', 'جه منه سؤالين مقالي: الـ <b>MVC</b> (8 درجات) والـ <b>layout managers</b> (6 درجات)، غير الاختياري والصح والغلط في كل final معانا.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Three jobs, three people', 'تلات شغلانات لتلات أشخاص')}</${H2}>
          <${Def}>${X('<b>MVC (Model-View-Controller)</b> is an important <b>software design pattern</b>. Its main goal is to separate the (1) <b>user interface</b>, (2) <b>business</b>, and (3) <b>input logic</b>.', 'الـ <b>MVC (Model-View-Controller)</b> هو <b>software design pattern</b> مهم، هدفه يفصل تلات حاجات: (1) الـ <b>user interface</b>، (2) الـ <b>business</b>، (3) الـ <b>input logic</b>.')}</${Def}>
          ${S('It suggests <b>splitting the code into 3 components</b>. Every class or file you create goes into one of three layers: Model, View or Controller.', 'الفكرة إنك <b>تقسم الكود 3 أجزاء</b>. كل class أو file بتعمله لازم يبقى في طبقة من التلاتة: Model أو View أو Controller.')}
          <${Box} kind="brain" title=${t('Our analogy, not the slides\'', 'تشبيه من عندنا')}>${S('A restaurant. The kitchen keeps the food and never meets the guests (<b>Model</b>). The plate on the table is what you see (<b>View</b>). The waiter hears the order and tells the others (<b>Controller</b>).', 'مطعم. المطبخ عنده الأكل ومابيقابلش الزباين (<b>Model</b>). والطبق اللي قدامك هو اللي بتشوفه (<b>View</b>). والجرسون بيسمع الطلب ويبلّغ الباقي (<b>Controller</b>).')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Learn these three descriptions', 'احفظ الأوصاف التلاتة دي')}</${H2}>
          <${TB} cols="88px 1fr" rows=${A ? [['الجزء', 'بيعمل إيه'], ['Model', 'بيخزن <b>بيانات التطبيق</b>. <b>مايعرفش حاجة عن الشاشة</b>. عليه الـ <b>domain logic</b> (قواعد الشغل الحقيقية) والكلام مع الـ <b>database والـ network</b>.'], ['View', 'طبقة الـ <b>UI</b>: كل اللي <b>باين على الشاشة</b>. بتعرض بيانات الـ Model وبتخلي المستخدم يتفاعل.'], ['Controller', 'بيعمل <b>العلاقة بين الـ View والـ Model</b>. فيه الـ <b>core application logic</b>، وبيعرف المستخدم عمل إيه و<b>يحدّث الـ Model</b>.']] : [['Part', 'What it does'], ['Model', 'Stores the <b>application data</b>. <b>No knowledge about the interface.</b> Handles the <b>domain logic</b> (real-world business rules) and the communication with the <b>database and network layers</b>.'], ['View', 'The <b>UI layer</b>: the components <b>visible on the screen</b>. Shows the data stored in the Model and offers interaction to the user.'], ['Controller', 'The <b>relationship between View and Model</b>. Contains the <b>core application logic</b>, is informed of the user\'s behavior and <b>updates the Model</b>.']]} />
          <${Grow} /><${Hand}>${t('data, screen, and the one in between', 'بيانات، وشاشة، وواحد في النص')}</${Hand}>`, 0),

        page(html`
          <${Interview} title=${t('An evening with the Controller', 'سهرة مع الـ Controller')} sub=${t('The busiest part of the app', 'أكتر حد مشغول في التطبيق')} lines=${A ? [['إحنا', 'إنت شغال فين بالظبط؟'], ['هو', 'بيشغّلني الـ Android OS. شغلتي <b>أفسّر</b> الـ input اللي جاي من المستخدم ومن السيستم.'], ['إحنا', 'زي إيه؟'], ['هو', 'الكيبورد، والـ touchscreen، والـ GPS chip، والـ background services. والسلايدات القديمة زودت الـ trackball.'], ['إحنا', 'وبعد ما تفسّره؟'], ['هو', 'بقول للـ Model أو الـ View أو الاتنين <b>يتغيروا</b>.'], ['إحنا', 'وبتعرف إزاي إن فيه ضغطة؟'], ['هو', 'عن طريق <b>callbacks و registered listeners</b>.']] : [['We', 'Where do you work, exactly?'], ['He', 'I am implemented through the Android OS. I <b>interpret</b> the inputs of the user and of the system.'], ['We', 'Such as?'], ['He', 'Keyboard, touchscreen, GPS chip, background services. The older slides add the trackball.'], ['We', 'And after that?'], ['He', 'I tell the Model and/or the View to <b>change</b>.'], ['We', 'How do you hear about a tap?'], ['He', 'Usually through <b>callbacks and registered listeners</b>.']]} />
          <${Grow} /><${Hand}>${t('listeners come back in Lecture 4', 'الـ listeners راجعة في المحاضرة 4')}</${Hand}>`, 0),

        page(html`
          <${Box} kind="pencil">${S('Model (M), View (V) or Controller (C)?', 'ده Model (M) ولا View (V) ولا Controller (C)؟')}
            <${Sort} id="mvc" bins=${[['M', 'Model'], ['V', 'View'], ['C', 'Controller']]} items=${[[t('stores the application data', 'بيخزن بيانات التطبيق'), 0], [t('visible on the screen', 'باين على الشاشة'), 1], [t('updates the Model', 'بيحدّث الـ Model'), 2], [t('talks to the database', 'بيكلم الـ database'), 0], [t('interprets the touch of the user', 'بيفسّر لمسة المستخدم'), 2], [t('has no knowledge about the interface', 'مايعرفش حاجة عن الشاشة'), 0], [t('the XML file of the login screen ‡', 'ملف الـ XML بتاع شاشة الـ login ‡'), 1]]} /></${Box}>`, 0),

        page(html`<${Box} kind="exam">${tf('tf-mvc', [/^The MVC is a software design pattern/])}</${Box}><${Box} kind="exam">${mq('q-model', /^In MVC the/)}</${Box}>`, 0),

        page(html`<${H2}>${t('Follow one tap', 'امشي ورا ضغطة واحدة')}</${H2}><${Fig} name="mo-3-mvc" />`, 1),

        page(html`
          <${H2}>${t('Three arrows, three labels', 'تلات أسهم بتلات أسامي')}</${H2}>
          <${TB} cols="1.25fr 1.1fr" ltr=${true} rows=${[['Arrow', 'Label'], ['View to Model', 'Get Data'], ['Controller to Model', 'Update Data'], ['Controller to View', 'Update Presentation']]} />
          ${S('The View <b>reads</b> what it shows. The Controller <b>changes</b> the data, and <b>tells</b> the screen to show the new state.', 'الـ View <b>بتقرا</b> اللي هتعرضه. والـ Controller <b>بيغيّر</b> البيانات، و<b>بيقول</b> للشاشة اعرضي الجديد.')}
          <${H3}>${t('In a login screen ‡', 'في شاشة login ‡')}</${H3}>
          <${UL} items=${A ? ['الـ <b>View</b>: ملف الـ XML بالخانة والزرار.', 'الـ <b>Controller</b>: الـ activity بالـ click listener بتاعها.', 'الـ <b>Model</b>: الـ class اللي شايل أسماء المستخدمين وبيراجعها.'] : ['<b>View</b>: the XML layout with its text box and button.', '<b>Controller</b>: the activity with its click listener.', '<b>Model</b>: a class that keeps the user names and checks them.']} />
          <${Box} kind="relax">${S('<b>Why bother? ‡</b> Each part changes alone. A new design touches only the View, a new database only the Model.', '<b>طب ليه التعب ده؟ ‡</b> عشان كل جزء يتغير لوحده. تصميم جديد يلمس الـ View بس، و database جديدة تلمس الـ Model بس.')}</${Box}>`, 1),

        page(html`
          <${Box} kind="exam" title="Exam 2024/25 (8 marks)">${Q('What is MVC? Describe its components.')}</${Box}>
          ${S('Write it on paper first: the definition, then three numbered parts, then the triangle.', 'اكتبها على ورقة الأول: التعريف، وبعده تلات أجزاء بالترقيم، وبعدهم المثلث.')}
          <${Reveal} id="w-mvc"><div className="hf-mob3-q" dir="ltr">
            <p style=${{ margin: '0 0 6px' }}>MVC is an important software design pattern whose main goal is to separate the user interface, business, and input logic.</p>
            <p style=${{ margin: '0 0 6px' }}>1. Model: stores the application data, has no knowledge about the interface, handles the domain logic and the database and network layers.</p>
            <p style=${{ margin: '0 0 6px' }}>2. View: the UI layer, the components visible on the screen. Shows the data of the Model and offers interaction.</p>
            <p style=${{ margin: 0 }}>3. Controller: the relationship between View and Model. Has the core application logic, is informed of the user's behavior and updates the Model.</p></div>
            <${Gap} /><${Hand}>${t('then draw the triangle with its 3 labels', 'وبعدها ارسم المثلث بأسهمه التلاتة')}</${Hand}></${Reveal}>`, 1),

        page(html`
          <${H2}>${t('View: the brick', 'الـ View هي الطوبة')}</${H2}>
          <${P}>${X('The <b>View</b> class is the <b>basic building block for user interface components</b>. Learn this line:', 'الـ class اللي اسمه <b>View</b> هو <b>الطوبة الأساسية</b> لأي واجهة. احفظ السطر ده:')}</${P}>
          <${Def}>${X('A View <b>occupies a rectangular area on the screen</b> and is <b>responsible for drawing and event handling</b>.', 'الـ View بتاخد <b>مساحة مستطيلة على الشاشة</b>، ومسؤولة عن <b>الرسم والتعامل مع الأحداث</b>:<span class="ltr">"occupies a rectangular area on the screen and is responsible for drawing and event handling"</span>')}</${Def}>
          ${S('View is the <b>base class (superclass, parent class) for widgets</b>: buttons, text fields and the rest. <b>All</b> UI components have View as their superclass.', 'الـ View هي الـ <b>base class (الأب) لكل الـ widgets</b>: الزراير وخانات الكتابة وغيرها. <b>كل</b> الـ UI components بتورث منها.')}
          <${Talk} who="cust">${X('I tapped something. Who answers me?', 'أنا ضغطت على حاجة. مين هيرد عليّا؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('<b>Views</b> do. Event handling is our job.', 'الـ <b>views</b>. الـ event handling شغلتنا.')}</${Talk}>`, 2),

        page(html`
          <${H3}>${t('Make your own', 'اعمل واحدة بنفسك')}</${H3}>
          <${P}>${X('You can also <b>design your own views</b>. These views are called <b>widgets</b> or <b>UI components</b>.', 'تقدر كمان <b>تصمم view بنفسك</b>. واسمها ساعتها <b>widget</b> أو <b>UI component</b>.')}</${P}>
          <${Box} kind="relax" title=${t('From the book: polymorphism', 'من الكتاب: polymorphism')}>${S('Because every element <b>is a View</b>, the program treats all of them the same way: lay them out, draw them, click on them, move them. A subclass may add extra features.', 'عشان كل عنصر <b>هو View</b>، البرنامج بيتعامل معاهم كلهم بنفس الطريقة: يرصهم ويرسمهم ويضغط عليهم ويحركهم. وكل subclass ممكن تزود حاجة من عندها.')}</${Box}>
          <${Box} kind="exam">${mq('q-own', /^When you design your own view/)}</${Box}>`, 2),

        page(html`<${Box} kind="exam">${mq('q-rect', /^It occupies a rectangular area/)}<${Gap} h=${10} />${mq('q-parent', /is the parent class of all widgets/)}</${Box}>`, 2),

        page(html`
          <${H2}>${t('ViewGroup: the invisible box', 'الـ ViewGroup صندوق مش باين')}</${H2}>
          <${Def}>${X('A <b>ViewGroup</b> is <b>multiple views combined together</b>. It is the <b>base (parent) class for layouts</b>, which are <b>invisible containers</b> that hold other Views (or other ViewGroups) and define their layout properties.', 'الـ <b>ViewGroup</b> هو <b>كذا view متجمعين مع بعض</b>. وهو <b>الأب لكل الـ layouts</b>، ودي <b>صناديق مش ظاهرة</b> بتشيل views أو ViewGroups تانية وتحدد ترتيبهم.')}</${Def}>
          <${Two} a=${A ? ['أب الـ widgets', 'هو <b>View</b>: الـ TextView والـ EditText والـ Button.'] : ['Parent of widgets', '<b>View</b>: TextView, EditText, Button.']} b=${A ? ['أب الـ layouts', 'هو <b>ViewGroup</b>، واسمه بالكامل <code>android.view .ViewGroup</code>'] : ['Parent of layouts', '<b>ViewGroup</b>, in full <code>android.view .ViewGroup</code>']} />
          <${Box} kind="watch">${S('Two questions, two different parents. Read the last word: <b>widgets</b> or <b>layouts</b>?', 'سؤالين بأبين مختلفين. اقرا آخر كلمة في السؤال: <b>widgets</b> ولا <b>layouts</b>؟')}</${Box}>
          ${S('Older slides: a ViewGroup has <b>one parent view</b> and other <b>child views</b> in it.', 'السلايدات القديمة: الـ ViewGroup ليه <b>parent view واحد</b> وجواه <b>child views</b>.')}`, 3),

        page(html`
          <${H2}>${t('The family tree', 'شجرة العيلة')}</${H2}>
          <${Code} lines=${['View', ' |-- TextView', ' |     |-- EditText', " |     '-- Button", ' |-- ImageView', " |     '-- ImageButton", " '-- ViewGroup", '       |-- LinearLayout', '       |-- RelativeLayout', "       '-- TableLayout"]} />
          ${S('This tree is about <b>inheritance</b>: ViewGroup is itself a subclass of View (book). It is simplified: in the real library TableLayout extends LinearLayout ‡.', 'الشجرة دي بتقول <b>مين بيورث من مين</b>: الـ ViewGroup نفسه بيورث من View (الكتاب). وهي مبسطة: في المكتبة الحقيقية الـ TableLayout بيورث من LinearLayout ‡.')}
          <${Box} kind="brain">${S('A ViewGroup <b>is a</b> View. So what may you put inside a ViewGroup?', 'الـ ViewGroup <b>هو كمان</b> View. يبقى ينفع تحط إيه جوه ViewGroup؟')}<${Reveal} id="vgin">${S('Another ViewGroup. And another one in it. The screen becomes a <b>tree</b>.', 'تحط ViewGroup تاني، وجواه واحد كمان. فالشاشة بتبقى <b>شجرة</b>.')}</${Reveal}></${Box}>`, 3),

        page(html`<${H2}>${t('The view hierarchy', 'الـ view hierarchy')}</${H2}><${Fig} name="mo-3-tree" />`, 3),

        page(html`<${Box} kind="exam">${mq('q-sub', /^All layout classes are subclasses of/)}<${Gap} h=${10} />${mq('q-lay', /is the parent class of layouts in Android/)}</${Box}>`, 3),

        page(html`<${Box} kind="exam">${mq('q-vg', /^What is android view group/)}</${Box}>
          <${Hand}>${t('"collection of views": the word group says it', 'كلمة group نفسها معناها مجموعة')}</${Hand}>`, 3),

        page(html`
          <${Fireside} sub=${t('Tonight: View and ViewGroup', 'الليلة: الـ View والـ ViewGroup')} />
          <${Chat} names=${['View', 'ViewGroup']} lines=${A ? [[0, 'الناس بتشوفني أنا. أنا الزرار والكلام والصورة.'], [1, 'ومن غيري كنتوا هتقفوا فوق بعض. أنا اللي بنظّمكم.'], [0, 'بس إنت مش ظاهر أصلًا!'], [1, 'أيوه، container مش ظاهر. وكل الـ layouts ولادي.'], [0, 'وكل الـ widgets ولادي. وإنت كمان ابني.'], [1, 'صح. عشان كده بعرف أشيل ViewGroup جوايا.']] : [[0, 'People see me. I am the button, the text, the picture.'], [1, 'Without me you would all stand on one another. I arrange you.'], [0, 'But nobody can even see you!'], [1, 'True, I am an invisible container. All layouts are my children.'], [0, 'All widgets are mine. And so are you.'], [1, 'Right. That is why I can hold another ViewGroup.']]} />`, 3),

        page(html`<${H2}>${t('One design, many phones', 'تصميم واحد وموبايلات كتير')}</${H2}><${Fig} name="mo-3-screens" />
          ${S('The slide shows six phones, from 3.5 inch (320 x 480 pixels) to 5.5 inch (1080 x 1920 pixels). The sizes above are our example.', 'السلايد فيه 6 موبايلات، من 3.5 بوصة (<bdi dir="ltr">320 x 480</bdi>) لحد 5.5 بوصة (<bdi dir="ltr">1080 x 1920</bdi>). والمقاسات اللي فوق مثال من عندنا.')}`, 4),

        page(html`
          <${H2}>${t('The problem and the solution', 'المشكلة والحل')}</${H2}>
          <${Two} a=${A ? ['المشكلة', 'الموبايلات <b>مقاساتها مختلفة</b>، وصعب تصمم شاشة واحدة بنفس العناصر وفي نفس الأماكن لكل المقاسات.'] : ['The problem', 'Phones have <b>different dimensions</b>. It is challenging to design one screen with the same views and placement for all of them.']} b=${A ? ['الحل', 'الـ <b>layout managers</b>: بتربط الـ views وتتحكم في أماكنها، فالمستخدم يشوف نفس المكان على أي شاشة.'] : ['The solution', '<b>Layout managers</b>: they bind the views and control their locations, so the user sees the same view location on every screen.']} />
          <${Def}>${X('<b>Layout manager:</b> a class that is used by programmers in order to <b>bind different views of the user interface and control the locations of these views on the screen</b>.', 'الـ <b>layout manager</b>: <b>class</b> بيستخدمه المبرمج عشان <b>يربط الـ views ببعض ويتحكم في أماكنها على الشاشة</b>.')}</${Def}>
          <${Box} kind="watch">${S('The picture on the slide also shows StackLayout and FlexLayout. They come from <b>another toolkit</b> ‡. Do not list them in the exam.', 'الصورة اللي في السلايد فيها StackLayout و FlexLayout. دول من <b>أداة تانية</b> ‡، فماتكتبهمش في الامتحان.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('The three you must know', 'التلاتة اللي لازم تعرفهم')}</${H2}>
          <${TB} cols="78px 1fr" rows=${A ? [['النوع', 'بيعمل إيه، وإمتى'], ['Linear', '<b>صف واحد أفقي أو رأسي</b>، وبيعمل scrollbar لما يحتاج. لما العناصر ماشية في اتجاه واحد.'], ['Relative', 'العناصر <b>بالنسبة لبعض أو للـ parent</b>. لما المكان يتوصف بعنصر تاني (على شماله) أو بحدود الـ parent (يمين، في النص).'], ['Table', '<b>صفوف وأعمدة</b>. لما يبقى فيه أعمدة labels وخانات كتابة كتير.']] : [['Type', 'What it does, and when'], ['Linear', 'A <b>single horizontal or vertical row</b>, and a scrollbar when required. Use it when positions flow in one direction.'], ['Relative', 'Children <b>relative to each other or to the parent</b>. Use it when a place is best described by another widget (to the left of) or by the parent (right side, centered).'], ['Table', '<b>Rows and columns.</b> Great when multiple columns of entry and labels are needed.']]} />
          ${S('<b>The scrollbar:</b> write it as the slide says. In a real app the scrolling comes from putting the layout inside a <code>ScrollView</code> ‡.', '<b>موضوع الـ scrollbar:</b> اكتبه زي السلايد. بس في الحقيقة الـ scroll بييجي لما تحط الـ layout جوه <code>ScrollView</code> ‡.')}`, 5),

        page(html`<${H2}>${t('Watch them place', 'شوفهم وهما بيرصوا')}</${H2}><${Fig} name="mo-3-three" />`, 5),

        page(html`
          <${Box} kind="pencil">${S('Which layout? Linear (L), Relative (R) or Table (T).', 'أنهي layout؟ الـ Linear (L) ولا الـ Relative (R) ولا الـ Table (T)؟')}
            <${Sort} id="which" bins=${[['L', 'Linear'], ['R', 'Relative'], ['T', 'Table']]} items=${[[t('three buttons under each other', 'تلات زراير تحت بعض'), 0], [t('a box exactly to the left of the logo', 'خانة على شمال اللوجو بالظبط'), 1], [t('a form: labels and boxes in columns', 'فورم: labels وخانات في أعمدة'), 2], [t('icons in one horizontal row', 'أيقونات في صف أفقي واحد'), 0], [t('a button at the right side of the parent', 'زرار على يمين الـ parent'), 1], [t('elements in rows and columns', 'عناصر في صفوف وأعمدة'), 2]]} /></${Box}>
          <${Hand} red=${true}>${t('XML is not a layout: that came in two finals', 'الـ XML مش layout: جت في اتنين final')}</${Hand}>`, 5),

        page(html`<${Box} kind="exam">${mq('q-xml', /^The following is not a type of Layout/)}</${Box}><${Box} kind="exam">${tf('tf-lin', [/^A linear layout is a ViewGroup that allows/])}</${Box}>`, 5),


        page(html`<${Box} kind="exam">${mq('q-lin', /aligns all children either vertically or horizontally/)}<${Gap} h=${10} />${mq('q-tab', /arranges its children into rows and columns/)}</${Box}>`, 5),

        page(html`
          <${Box} kind="exam" title="Exam 2025/26 (6 marks)">${Q('What is a layout manager in Android? What is the problem that layout managers solved? State and describe two types of layout managers.')}</${Box}>
          <${Reveal} id="w-lm"><div className="hf-mob3-q" dir="ltr">
            <p style=${{ margin: '0 0 6px' }}><b>Definition:</b> a class used by programmers to bind different views of the user interface and control the locations of these views on the screen.</p>
            <p style=${{ margin: '0 0 6px' }}><b>Problem:</b> phones have screens of different dimensions, so it is challenging to design one screen with the same views and placement for all of them.</p>
            <p style=${{ margin: '0 0 6px' }}><b>Linear:</b> organizes its children into a single horizontal or vertical row, and creates a scrollbar when required.</p>
            <p style=${{ margin: 0 }}><b>Relative:</b> organizes child objects relative to each other or to the parent.</p></div></${Reveal}>
          <${Hand}>${t('three parts: count them before you hand in', 'السؤال 3 أجزاء: عدهم قبل ما تسلّم')}</${Hand}>`, 5),

        page(html`
          <${H2}>${t('Four more, from the book', 'أربعة كمان من الكتاب')}</${H2}>
          <${TB} cols="84px 1fr" rows=${A ? [['النوع', 'بيعمل إيه'], ['Absolute', 'بتحدد المكان <b>بالظبط</b> لكل عنصر'], ['Frame', 'مكان على الشاشة بيعرض <b>view واحدة</b>'], ['List view', 'قايمة عناصر <b>scrollable</b>'], ['Grid view', 'شبكة <b>two-dimensional</b> و scrollable']] : [['Layout', 'What it does'], ['Absolute', 'you specify the <b>exact location</b> of its children'], ['Frame', 'a placeholder used to display a <b>single view</b>'], ['List view', 'a list of <b>scrollable</b> items'], ['Grid view', 'items in a <b>two-dimensional</b>, scrollable grid']]} />
          ${S('With linear, relative and table that makes <b>seven</b>. A <b>FrameLayout</b> should hold one child. With several, they can overlap, and you place each with <code>android:layout_gravity</code>. The book draws the text "Frame Demo" over an ImageView.', 'مع الـ linear والـ relative والـ table يبقوا <b>سبعة</b>. الـ <b>FrameLayout</b> المفروض فيه child واحد. لو أكتر ممكن ييجوا فوق بعض، وتحدد مكان كل واحد بـ <code>android:layout_gravity</code>. ومثال الكتاب: كلمة "Frame Demo" فوق صورة.')}
          <${Box} kind="brain">${S('Why is AbsoluteLayout deprecated ‡?', 'ليه الـ AbsoluteLayout بقى deprecated ‡؟')}<${Reveal} id="abs">${S('Fixed positions do not adapt to other screen sizes. That is exactly the problem layouts should solve.', 'الأماكن الثابتة مابتتظبطش على مقاس تاني. ودي المشكلة اللي الـ layouts معمولة تحلها.')}</${Reveal}></${Box}>`, 6),

        page(html`
          <${H2}>${t('What the file looks like', 'شكل الملف')}</${H2}>
          <${Code} lines=${['<?xml version="1.0"', '      encoding="utf-8"?>', '<LinearLayout', '  xmlns:android=', '  "http://schemas.android.com/', '   apk/res/android"', '  android:layout_width=', '                 "fill_parent"', '  android:layout_height=', '                 "fill_parent"', '  android:orientation=', '                 "horizontal" >', '', '  Widgets and other nested layouts', '', '</LinearLayout>']} />
          ${S('<b>A layout holding a hierarchical arrangement of its contained elements.</b> Inside: simple widgets or <b>nested layouts</b>. (Long lines are broken to fit the page; write the address in one piece.)', 'الملف عبارة عن <b>layout جواه العناصر مترتبة ترتيب هرمي</b>: يا widgets بسيطة يا <b>nested layouts</b>. (كسرنا السطور الطويلة عشان الصفحة، والعنوان بيتكتب حتة واحدة.)')}`, 7),

        page(html`
          <${H2}>${t('XML or Java?', 'نكتبه XML ولا Java؟')}</${H2}>
          ${S('The name of the element is the name of its <b>class</b>: <code>&lt;TextView&gt;</code> creates a TextView. The book gives <b>two ways</b> to declare a layout:', 'اسم الـ element هو نفسه اسم الـ <b>class</b>: لما تكتب <code>&lt;TextView&gt;</code> بيتعمل TextView. والكتاب بيقول فيه <b>طريقتين</b>:')}
          <${OL} items=${A ? ['تكتب العناصر في الـ <b>XML</b>.', 'تعمل العناصر <b>وقت التشغيل</b> من الـ Java.'] : ['Declare the UI elements in <b>XML</b>.', '<b>Instantiate the elements at runtime</b> in Java.']} />
          ${S('You may use both: defaults in XML, changes in code.', 'وينفع الاتنين: الأساس في الـ XML والتغيير من الكود.')}
          <${Box} kind="relax" title=${t('Why XML wins', 'ليه الـ XML أحسن')}>${S('It <b>separates the presentation from the code that controls the behavior</b>. Change the UI, or add layouts for other orientations, sizes and languages, without changing and recompiling the source code. The structure is easier to see and debug.', 'لأنه <b>بيفصل الشكل عن الكود</b>. تغيّر الشكل، أو تزود layout لاتجاه أو مقاس أو لغة تانية، من غير ما تلمس الكود وتعمله compile تاني. وكمان أسهل تشوف التركيب وتعمل debug.')}</${Box}>
          ${S('Older slides: the activity shows the file with <code>setContentView( R.layout.xmlfilename)</code>. Lecture 4 explains it.', 'السلايدات القديمة: الـ activity بتعرض الملف بـ <code>setContentView( R.layout.xmlfilename)</code>، وشرحها في المحاضرة 4.')}`, 7),

        page(html`
          <${H2}>${t('The magic word: layout_', 'كلمة السر: layout_')}</${H2}>
          <${Two} a=${A ? ['فيها layout_', 'كلام <b>للـ parent</b> عن العنصر: <code>layout_width</code> <code>layout_margin</code> <code>layout_gravity</code>'] : ['With layout_', '<b>Instructions for the parent</b> about this view: <code>layout_width</code> <code>layout_margin</code> <code>layout_gravity</code>']} b=${A ? ['من غيرها', 'كلام عن <b>العنصر نفسه</b>: <code>padding</code> <code>gravity</code> <code>text</code>'] : ['Without it', 'Concern <b>the view itself</b>: <code>padding</code> <code>gravity</code> <code>text</code>']} />
          <${Box} kind="pencil">${S('To the parent (P) or about the view itself (V)?', 'كلام للـ parent (P) ولا عن الـ view نفسها (V)؟')}
            <${Sort} id="pre" bins=${[['P', t('for the parent', 'للـ parent')], ['V', t('the view itself', 'الـ view نفسها')]]} items=${[['<code>layout_height</code>', 0], ['<code>gravity</code>', 1], ['<code>layout_gravity</code>', 0], ['<code>padding</code>', 1]]} /></${Box}>
          <${Hand}>${t('layout_ = "my parent, please ..."', 'معناها: "يا parent، لو سمحت ..."')}</${Hand}>`, 7),

        page(html`
          <${H2}>${t('Four things you do to a widget', 'أربع حاجات بتعملها في أي widget')}</${H2}>
          <${TB} cols="108px 1fr" rows=${A ? [['العملية', 'إزاي'], ['Set properties', 'من الـ XML أو من الـ Java: لون الخلفية والكلام والخط والحجم بتاع TextView'], ['Set up listeners', 'كود يشتغل مع حدث: صورة بترد على click و long-tap و mouse-over'], ['Set focus', 'بـ <code>requestFocus( )</code> أو الـ tag <code>&lt;requestFocus /&gt;</code>'], ['Set visibility', 'بـ <code>setVisibility( )</code>: تخفي أو تظهر']] : [['Operation', 'How'], ['Set properties', 'XML attributes or Java setters: background color, text, font and size of a TextView'], ['Set up listeners', 'code for an event: an image responds to click, long-tap, mouse-over'], ['Set focus', '<code>requestFocus( )</code> or the tag <code>&lt;requestFocus /&gt;</code>'], ['Set visibility', '<code>setVisibility( )</code>: hide or show a view']]} />
          <${H3}>${t('Three values of visibility ‡', 'قيم الـ visibility التلاتة ‡')}</${H3}>
          <${UL} items=${A ? ['القيمة <code>View.VISIBLE</code>: ظاهر.', 'القيمة <code>View.INVISIBLE</code>: مخفي، بس <b>مكانه محجوز</b>.', 'القيمة <code>View.GONE</code>: مخفي و<b>من غير مكان</b>.'] : ['<code>View.VISIBLE</code>: shown.', '<code>View.INVISIBLE</code>: hidden, but <b>keeps its place</b>.', '<code>View.GONE</code>: hidden, <b>takes no place</b>.']} />`, 8),

        page(html`
          <${H2}>${t('The screen of the slide', 'شاشة السلايد')}</${H2}>
          <${Code} lines=${['<LinearLayout', '  android:background="#ff0033cc"', '  android:padding="4dip"', '  android:orientation="horizontal"', '  ... >', '  <TextView  ...', '    android:text="User Name"', '    android:background="#ffff0066"', '    android:textSize="16sp"', '    android:textStyle="bold" />', '  <EditText  ... />', '  <Button  ...', '    android:text="Go" />', '</LinearLayout>']} />
          <${Mini} cls="hf-mob3-shot" kids=${[{ t: 'User Name' }, { t: ' ' }, { t: 'Go' }]} />
          <${Hand}>${t('horizontal: all on one line', 'الـ horizontal: كله على سطر واحد')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('One word turns the screen', 'كلمة واحدة تقلب الشاشة')}</${H2}>
          <${Code} lines=${['android:orientation="vertical"']} />
          <${Mini} v=${true} cls="hf-mob3-shot" kids=${[{ t: 'User Name' }, { t: ' ' }, { t: 'Go' }]} />
          ${S('The children are collocated <b>one next to the other in either a column or a row</b>. Two values only: <b>horizontal</b> for rows, <b>vertical</b> for columns. There is <b>no diagonal</b>. Not written? The default is <b>horizontal</b>. At runtime: <code>setOrientation( )</code>.', 'العناصر بتتحط <b>واحد جنب التاني في عمود أو في صف</b>. قيمتين بس: <b>horizontal</b> للصف و <b>vertical</b> للعمود. <b>مفيش diagonal</b>. مكتبتهاش؟ الـ default هو <b>horizontal</b>. ووقت التشغيل: <code>setOrientation( )</code>.')}
          <${H3}>${t('The attributes to learn', 'الـ attributes المطلوبة')}</${H3}>
          ${S('2025 slides: <b>orientation, fill model, gravity, margin</b>. Older slides add <b>weight</b> and <b>padding</b>.', 'سلايدات 2025: <b>orientation و fill model و gravity و margin</b>. والقديمة زودت <b>weight و padding</b>.')}`, 9),

        page(html`<${H2}>${t('Your playground', 'ده ملعبك')}</${H2}><${Fig} name="mo-3-play" />`, 9),

        page(html`<${Box} kind="exam">${tf('tf-or', [/^Orientation of linear layout can be/])}</${Box}><${Box} kind="exam">${mq('q-def', /^What is the default value of the orientation/)}</${Box}>`, 9),

        page(html`
          <${H2}>${t('Two different "orientations"', 'اتنين "orientation" مختلفين')}</${H2}>
          <${Two} a=${A ? ['اتجاه العناصر', 'بـ <code>android: orientation</code> على الـ <b>LinearLayout</b>.'] : ['Of the children', '<code>android: orientation</code> on the <b>LinearLayout</b>.']} b=${A ? ['لف الموبايل', 'بـ <code>android: screenOrientation</code> على الـ <b>activity</b> في الـ manifest ‡.'] : ['Of the phone', '<code>android: screenOrientation</code> on the <b>activity</b> in the manifest ‡.']} />
          <${Box} kind="watch">${S('The same sheet question has two sets of choices. If <b>Activity</b> is there, choose it (2023/24 sheet). If it is not, the sheet underlines <b>Layout</b> (2024/25 sheet).', 'نفس سؤال الشيت ليه مجموعتين اختيارات. لو <b>Activity</b> موجودة اختارها (شيت <bdi dir="ltr">2023/24</bdi>). لو مش موجودة، الشيت معلّم على <b>Layout</b> (شيت <bdi dir="ltr">2024/25</bdi>).')}</${Box}>
          <${Hand} red=${true}>${t('look at the options before you answer', 'بص على الاختيارات قبل ما تجاوب')}</${Hand}>`, 9),

        page(html`<${Box} kind="exam">${mq('q-so23', /^Screen orientation.*2023\/24 sheet/)}<${Gap} h=${10} />${mq('q-so24', /^Screen orientation.*2024\/25 sheet/)}</${Box}>`, 9),

        page(html`
          <${H2}>${t('How big is a widget?', 'الـ widget حجمها قد إيه؟')}</${H2}>
          ${S('A widget has a <b>"natural" size</b> from its text, so an empty text box is tiny. <b>All widgets inside a LinearLayout must include width and height</b>: <code>android:layout_width</code> and <code>android:layout_height</code>.', 'كل widget ليها حجم <b>طبيعي</b> على قد كلامها، فالخانة الفاضية بتطلع صغيرة جدًا. و<b>كل widget جوه الـ LinearLayout لازم يبقى ليها عرض وطول</b>: <code>android:layout_width</code> و <code>android:layout_height</code>.')}
          <${TB} cols="112px 1fr" rows=${A ? [['القيمة', 'معناها'], ['125dip', 'مقاس محدد (<bdi dir="ltr">dip = dp</bdi>)'], ['wrap_content', '<b>المساحة الطبيعية</b> بس، على قد المحتوى. لو كبير زيادة ممكن word-wrap.'], ['match_parent', 'قد الـ <b>parent</b> اللي حواليها. اسمها القديم (deprecated) <b>fill_parent</b>.']] : [['Value', 'Meaning'], ['125dip', 'a specific dimension (dip = dp, device independent pixels)'], ['wrap_content', 'just fill up the <b>natural space</b>, enough for the contents. Too big? Word-wrap could help.'], ['match_parent', 'as big as the <b>enclosing parent</b>. Old, deprecated name: <b>fill_parent</b>.']]} />
          ${S('In the slide (vertical): the Go button is exactly 125dip wide, the label and the box use all the row, and every height is wrap_content.', 'في السلايد (vertical): زرار Go عرضه 125dip بالظبط، والـ label والخانة واخدين السطر كله، وكل الأطوال wrap_content.')}`, 10),

        page(html`<${H2}>${t('Three widths, one button', 'زرار واحد بتلات عروض')}</${H2}><${Fig} name="mo-3-fill" />`, 10),

        page(html`
          <${H3}>${t('The exact sums (book)', 'الحساب بالظبط (من الكتاب)')}</${H3}>
          <${Code} lines=${['wrap_content = content + padding', 'match_parent = parent', '               - padding of parent']} />
          <${Box} kind="pencil"><${Calc} id="c-fill" items=${[
            [t('Screen 320 wide, the layout has padding 4dip. How wide is a match_parent child? (160 dpi)', 'شاشة عرضها 320 والـ layout فيه padding بقيمة 4dip. عرض الـ child اللي بـ match_parent كام؟ (على <bdi dir="ltr">160 dpi</bdi>)'), 'px', inner(320, 4), '320-4-4=' + inner(320, 4)]]} /></${Box}>
          <${Box} kind="watch">${S('<b>Slide slips ‡:</b> "320 x 480 dpi" should be <b>pixels</b>; dpi is a density. And the <code>&gt;</code> of the tag comes <b>after the last attribute</b>, not before <code>xmlns:android</code>.', '<b>غلطتين في السلايد ‡:</b> مكتوب dpi والصح <b>pixels</b>، لأن الـ dpi كثافة. وعلامة <code>&gt;</code> مكانها <b>بعد آخر attribute</b>، مش قبل <code>xmlns:android</code>.')}</${Box}>`, 10),

        page(html`<${Box} kind="exam">${tf('tf-fill', [/^All widgets inside a linear layout must/, /^match_parent is same as fill_parent/, /^wrap_content indicates the widget/])}</${Box}>`, 10),

        page(html`
          <${H2}>${t('dp for sizes, sp for text', 'الـ dp للمقاسات والـ sp للكلام')}</${H2}>
          <${TB} cols="62px 1fr" rows=${A ? [['الوحدة', 'معناها'], ['dp', 'مش بتتأثر بالكثافة. على شاشة 160 الـ 1dp بـ 1px. <b>للمقاسات والـ margins</b>.'], ['sp', 'زي الـ dp، وكمان بتكبر مع <b>حجم الخط اللي المستخدم اختاره</b>. <b>للكلام دايمًا</b>.'], ['px', 'الـ pixel الحقيقي. ابعد عنه، بيعتمد على الجهاز.'], ['pt', 'جزء من 72 من البوصة (وفيه mm و in). مش منصوح بيه.']] : [['Unit', 'Meaning'], ['dp (dip)', 'density-independent pixel. At 160 dpi 1dp = 1px. <b>Sizes and margins.</b>'], ['sp', 'like dp, but also scaled by the <b>font size the user chose</b>. <b>Text, always.</b>'], ['px', 'an actual screen pixel. Avoid: depends on the hardware.'], ['pt', '1/72 of an inch (mm and in also exist). Not recommended.']]} />
          <${Code} lines=${['px = dp x (dpi / 160) ‡', '125dp at 160 dpi = 125 px']} />
          <${Calc} id="c-dp" items=${[[t('125dp on a 320 dpi screen', 'كام pixel في 125dp على <bdi dir="ltr">320 dpi</bdi>؟'), 'px', toPx(125, 320), '125 x 320/160 = ' + toPx(125, 320)]]} />`, 11),

        page(html`<${Box} kind="exam">${mq('q-wrap', /^What is the purpose of the/)}</${Box}><${Box} kind="exam" title=${PQ}>${pq('p-sp', /^Which unit does the book recommend/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('A name for every view', 'اسم لكل view')}</${H2}>
          <${Code} lines=${['android:id="@+id/btnGo"']} />
          ${S('The id is a <b>unique identifier</b>. It must be a <b>legal Java variable name</b>, because it becomes a variable in the <code>R</code> class. Good style: a type prefix such as btn, txt, edt.', 'الـ id <b>اسم مميز</b> للعنصر. لازم يبقى <b>اسم متغير صحيح في Java</b>، لأنه بيتحول لمتغير في الـ class اللي اسمه <code>R</code>. وحلو تبدأه بالنوع: btn أو txt أو edt.')}
          ${S('Other properties: <code>textSize</code>, <code>textColor</code>, <code>textStyle</code>, <code>background</code>. Set them in XML, and in Java (<code>setText( )</code>, <code>setPadding( )</code>) only when they change while running.', 'خصائص تانية: <code>textSize</code> و <code>textColor</code> و <code>textStyle</code> و <code>background</code>. اكتبها في الـ XML، ومن الـ Java (<code>setText( )</code> و <code>setPadding( )</code>) بس لو هتتغير والتطبيق شغال.')}
          <${Box} kind="watch" title=${t('It is not CSS', 'ده مش CSS')}>${S('Margins between elements <b>do not collapse</b>. A property set on a layout is <b>not inherited</b> by its children.', 'الـ margins بين العناصر <b>مابتدخلش في بعض</b>. والخاصية اللي على الـ layout <b>مابتتورثش</b> للي جواه.')}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Who gets the empty space?', 'مين ياخد المساحة الفاضية؟')}</${H2}>
          <${Def}>${X('<b>Weight</b> (<code>android:layout_weight</code>) indicates how much of the <b>extra space</b> in the LinearLayout will be allocated to the view. The <b>default is 0</b>: not stretched.', 'الـ <b>weight</b> (<code>android:layout_weight</code>) بيحدد الـ view هتاخد قد إيه من <b>المساحة الزيادة</b>. والـ <b>default صفر</b>: مش هتتمدد.')}</${Def}>
          <${Code} lines=${['share = extra x weight', '        / (sum of all weights)']} />
          ${S('<b>Older slides:</b> TextView 1, EditText 2, Button 1. The box gets 2 / (1 + 1 + 2) = <b>half</b>, the others a <b>quarter</b> each.', '<b>مثال السلايدات القديمة:</b> الـ TextView واخد 1 والـ EditText واخد 2 والـ Button واخد 1. الخانة ليها <b>النص</b> وكل واحد من التانيين <b>ربع</b>:<span class="ltr">2 / (1 + 1 + 2) = 1/2</span>')}
          <${Box} kind="watch">${S('The slide says "of the screen space". Exactly: of what is <b>left after the natural sizes</b>. To divide the whole space, use a size of <b>0dp</b> in that direction ‡. The book does it with <code>layout_width="0px"</code> and weight 1 for two equal halves.', 'السلايد بيقول "من مساحة الشاشة". وبالظبط: من <b>الباقي بعد الأحجام الطبيعية</b>. عشان تقسم المساحة كلها خلي المقاس <b>0dp</b> في الاتجاه ده ‡. والكتاب عاملها بـ <code>layout_width="0px"</code> و weight بـ 1 عشان نصين متساويين.')}</${Box}>`, 12),

        page(html`<${H2}>${t('Share it out', 'وزّعها')}</${H2}><${Fig} name="mo-3-weight" />`, 12),

        page(html`
          <${Box} kind="pencil"><${Calc} id="c-w" items=${[
            [t('Free space 600 px, weights 1, 2, 3. How much <b>extra</b> goes to the third?', 'فيه 600 pixel فاضيين والأوزان 1 و2 و3. التالت ياخد <b>زيادة</b> كام؟'), 'px', share(0, 600, [1, 2, 3], 2), '600 x 3/6 = ' + share(0, 600, [1, 2, 3], 2)],
            [t('Vertical, 480 px high. Three widgets, each 40 px, weights 1, 2, 1. <b>Final height</b> of the second?', 'طول الـ layout 480 والـ orientation رأسي. فيه 3 عناصر كل واحد 40، والأوزان 1 و2 و1. <b>الطول النهائي</b> للتاني كام؟'), 'px', share(40, 480, [1, 2, 1], 1), '40 + 360 x 2/4 = ' + share(40, 480, [1, 2, 1], 1)],
            [t('And the first one?', 'والأول؟'), 'px', share(40, 480, [1, 2, 1], 0), '40 + 360 x 1/4 = ' + share(40, 480, [1, 2, 1], 0)]]} /></${Box}>
          <${Hand}>${t('check: ' + [0, 1, 2].map(i => share(40, 480, [1, 2, 1], i)).join(' + ') + ' = 480', 'راجع نفسك: المجموع لازم يطلع 480')}</${Hand}>`, 12),

        page(html`<${Box} kind="exam" title=${t('From the sheet, then practice', 'من الشيت، وبعده تدريب')}>${mq('q-weight', /default value = 0 and indicates the extra space/)}<${Gap} h=${10} />${pq('p-800', /^A vertical LinearLayout has 800 px/)}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Two attributes, one trap', 'اتنين attributes وفخ واحد')}</${H2}>
          ${S('<b>Gravity is used to indicate how a control will align on the screen.</b> By default widgets are <b>left- and top-aligned</b>. For another place use <code>android:layout_gravity</code>: left, center, right, top, bottom.', 'الـ <b>gravity بتحدد العنصر هيتحاذى إزاي على الشاشة</b>. والـ default <b>شمال وفوق</b>. لو عايز مكان تاني استخدم <code>android:layout_gravity</code>: left أو center أو right أو top أو bottom.')}
          <${TB} cols="1fr 1fr" rows=${A ? [['<bdi dir="ltr">android:gravity</bdi>', '<bdi dir="ltr">android:layout_gravity</bdi>'], ['المحتوى <b>جوه</b> الـ widget', 'الـ widget <b>نفسها</b> جوه الـ parent'], ['مع center: الكلام في نص الصندوق', 'مع center: الصندوق في نص الشاشة، والكلام فضل على شماله']] : [['android:gravity', 'android:layout_gravity'], ['how to place an object <b>within a container</b>: the text inside the view', 'positions the view <b>with respect to its parent</b>'], ['center: the text is centered in its box', 'center: the box is centered in the screen, its text stays at the left']]} />
          <${Hand}>${t('layout_ means "my parent, please place me"', 'كلمة layout_ يعني "يا parent حطني هنا"')}</${Hand}>
          ${S('In the slide the Go button moves right with <code>layout_gravity="right"</code>. <b>Limit ‡:</b> in a <b>vertical</b> layout only left, center and right have an effect; in a horizontal one, the opposite.', 'في السلايد زرار Go راح يمين بـ <code>layout_gravity="right"</code>. <b>حدودها ‡:</b> في الـ <b>vertical</b> بتشتغل left و center و right بس، والعكس في الـ horizontal.')}`, 13),

        page(html`<${H2}>${t('Move one, then the other', 'حرّك واحدة وبعدها التانية')}</${H2}><${Fig} name="mo-3-gravity" />`, 13),

        page(html`<${Box} kind="exam">${tf('tf-gr', [/^Gravity attribute in linear layout is used/, /^The default value of gravity attribute/, /^android:gravity is same as/])}</${Box}>
          <${Hand} red=${true}>${t('the last one came in two finals', 'آخر واحدة جت في اتنين final')}</${Hand}>`, 13),

        page(html`
          <${H2}>${t('Space outside, space inside', 'مسافة بره ومسافة جوه')}</${H2}>
          <${TB} cols="70px 1fr 1fr" rows=${A ? [['', 'الـ margin', 'الـ padding (القديمة)'], ['فين', '<b>بره</b>، بين العناصر', '<b>جوه</b>، بين الحد والمحتوى'], ['اسمها', 'external margin', 'internal margin'], ['XML', '<code>layout_margin</code>', '<code>padding</code>'], ['تشغيل', 'layout parameters ‡', '<code>setPadding( )</code>']] : [['', 'Margin', 'Padding (older slides)'], ['Where', '<b>outside</b>, between widgets', '<b>inside</b>, between the boundary and the contents'], ['Name', 'external margin', 'internal margin'], ['XML', '<code>layout_margin</code>', '<code>padding</code>'], ['Runtime', 'layout parameters ‡', '<code>setPadding( )</code>']]} />
          ${S('Widgets are by default <b>tightly packed</b>. In the slide the EditText gets <code>layout_margin="6dip"</code> and moves away from the label and the button. With <code>padding="30dip"</code> it becomes much taller.', 'العناصر بطبيعتها <b>لازقة في بعض</b>. في السلايد الخانة خدت <code>layout_margin="6dip"</code> فبعدت عن الـ label والزرار. ومع <code>padding="30dip"</code> بقت أطول بكتير.')}
          ${S('One side only: <code>layout_marginTop</code>, <code>layout_marginStart</code>, <code>paddingLeft</code> and so on.', 'لناحية واحدة بس: <code>layout_marginTop</code> أو <code>layout_marginStart</code> أو <code>paddingLeft</code> وهكذا.')}`, 14),

        page(html`<${H2}>${t('Three boxes inside each other', 'تلات مستطيلات جوه بعض')}</${H2}><${Fig} name="mo-3-box" />`, 14),

        page(html`
          <${Box} kind="pencil"><${Calc} id="c-pad" items=${[
            [t('Content 20dp high, padding 30dp. How high is the widget?', 'محتوى طوله 20dp والـ padding 30dp. طول العنصر كام؟'), 'dp', high(20, 30), '30 + 20 + 30 = ' + high(20, 30)],
            [t('Now it also gets a margin of 6dp. Its height?', 'وزودنا margin بـ 6dp. طوله بقى كام؟'), 'dp', high(20, 30), t('margin is outside', 'margin = outside')]]} /></${Box}>
          <${Dumb} qa=${A ? [['لو العنصرين كل واحد margin بتاعه 6dip، المسافة بينهم كام؟', 'المسافة 12dip، لأن الـ margins مابتدخلش في بعض.'], ['والـ padding بتاع الـ LinearLayout نفسه؟', 'بيبعد العناصر عن حدود الـ layout، وعشان كده الـ match_parent بيقل.']] : [['Two neighbours, each with a margin of 6dip. How far apart?', '12dip. Margins do not collapse here.'], ['And the padding of the LinearLayout itself?', 'It keeps the children away from its border, so match_parent gets smaller.']]} />`, 14),

        page(html`
          <${H2}>${t('Be the phone, 1', 'إنت الموبايل، 1')}</${H2}>
          <${Which} id="wh1" xml=${['<LinearLayout ...', '  android:orientation="vertical">', '  <Button  A  wrap_content', '  android:layout_gravity="right"/>', '  <Button  B  match_parent />', '</LinearLayout>']} a=${1}
            opts=${[{ v: true, kids: [{ t: 'A', full: true, txt: 'right' }, { t: 'B', full: true, txt: 'center' }] }, { v: true, kids: [{ t: 'A', self: 'flex-end' }, { t: 'B', full: true, txt: 'center' }] }, { end: 'flex-end', kids: [{ t: 'A' }, { t: 'B' }] }]}
            why=${[['Here the <b>text</b> of A moved, inside a wide button. That would be gravity, with match_parent.', 'هنا <b>الكلام</b> بتاع A اتحرك جوه زرار عريض. ده شغل gravity مع match_parent.'], ['Right. vertical: under each other. layout_gravity moves <b>A itself</b> to the right, and B fills the width.', 'صح. الـ vertical يعني تحت بعض، والـ layout_gravity حركت <b>A نفسه</b> يمين، و B مالي العرض.'], ['They are beside each other. That would be horizontal.', 'دول جنب بعض، وده يبقى horizontal.']]} />
          ${S('(The widths are written short.)', '(كتبنا العرض باختصار.)')}`, 14),

        page(html`
          <${H2}>${t('Be the phone, 2', 'إنت الموبايل، 2')}</${H2}>
          <${Which} id="wh2" xml=${['<LinearLayout ... >', '  <Button  A  wrap_content />', '  <Button  B  wrap_content', '     android:layout_weight="1" />', '  <Button  C  wrap_content />', '</LinearLayout>']} a=${2}
            opts=${[{ v: true, kids: [{ t: 'A' }, { t: 'B', w: 1 }, { t: 'C' }] }, { kids: [{ t: 'A', w: 1 }, { t: 'B', w: 1 }, { t: 'C', w: 1 }] }, { kids: [{ t: 'A' }, { t: 'B', w: 1, txt: 'center' }, { t: 'C' }] }]}
            why=${[['No orientation is written, so the default is <b>horizontal</b>. This one is vertical.', 'مفيش orientation مكتوبة، يبقى الـ default <b>horizontal</b>. ودي vertical.'], ['Only B has a weight. A and C keep the default <b>0</b>, so they are not stretched.', 'الـ weight مع B بس. و A و C على الـ default <b>صفر</b>، فمش هيتمددوا.'], ['Right. Horizontal by default, and all the extra space goes to <b>B</b>: 1 / (0 + 1 + 0).', 'صح. الـ default أفقي، والمساحة الزيادة كلها راحت لـ <b>B</b>، لأنه الوحيد اللي معاه weight.']]} />`, 14),

        page(html`
          <${H2}>${t('Who does what?', 'مين بيعمل إيه؟')}</${H2}>
          <${Match} id="m-attr" left=${['orientation', 'layout_weight', 'gravity', 'layout_gravity', 'layout_margin', 'padding']} right=${A ? ['مسافة جوه العنصر', 'صف ولا عمود', 'مكان العنصر جوه الـ parent', 'نصيبه من المساحة الزيادة', 'مكان الكلام جوه العنصر', 'مسافة بره العنصر'] : ['space inside the widget', 'row or column', 'place of the widget in its parent', 'part of the extra space', 'place of the text in the widget', 'space outside the widget']} answer=${[1, 3, 4, 2, 5, 0]} />`, 14),

        page(html`
          <${H2}>${t('Traps the exam really used', 'فخاخ جت في الامتحان فعلًا')}</${H2}>
          <${TB} cols="1.35fr 1fr" ltr=${true} rows=${[['The paper says', 'You answer'], ['parent of all <b>widgets</b>', 'View'], ['all <b>layouts</b> are subclasses of', 'android.view .ViewGroup'], ['not a type of layout', 'XML'], ['linear: "relative to each other"', 'False'], ['horizontal, vertical or <b>diagonal</b>', 'False'], ['default is <b>right</b> and top', 'False'], ['gravity same as layout_gravity', 'False'], ['match_parent same as fill_parent', 'True']]} />
          <${Hand}>${t('cover the right column and try', 'غطّي العمود اليمين وجرب')}</${Hand}>`, 14),

        page(html`
          <${Bullets} items=${A ? ['الـ MVC: الـ Model للبيانات، والـ View للشاشة، والـ Controller بينهم.', 'الـ View: مستطيل، رسم، وأحداث. وأب كل الـ widgets.', 'الـ ViewGroup: صندوق مش ظاهر، وأب كل الـ layouts.', 'الـ layout managers حلت مشكلة المقاسات المختلفة.', 'الـ linear اتجاه واحد، والـ relative بالنسبة لغيره، والـ table صفوف وأعمدة.', 'العرض والطول لازم: رقم أو wrap_content أو match_parent.', 'الـ weight بيقسم الزيادة، والـ default صفر.', 'الـ gravity للكلام، والـ layout_gravity للعنصر.', 'الـ margin بره، والـ padding جوه.'] : ['MVC: Model for the data, View for the screen, Controller between them.', 'View: a rectangle, drawing and events. Parent of all widgets.', 'ViewGroup: an invisible container. Parent of all layouts.', 'Layout managers solved the problem of different screen dimensions.', 'Linear: one direction. Relative: to each other or the parent. Table: rows and columns.', 'Width and height are a must: a number, wrap_content or match_parent.', 'Weight shares the extra space. Default 0.', 'gravity: the text. layout_gravity: the widget.', 'Margin outside, padding inside.']} />`, 14),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Everybody stands in place', 'كله واقف في مكانه')}</${H1}>
            <${P}>${t('Next chapter: the widgets learn to answer when you tap them.', 'الفصل الجاي: الـ widgets هتتعلم ترد لما تضغط عليها.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 14)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
