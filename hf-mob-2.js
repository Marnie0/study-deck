// Head First chapter for Mobile Application Development Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Activities, the seven lifecycle methods, the relation figure, killable states, the Bundle, overriding the callbacks, the three states, the full lifecycle, the lifetimes,
// the manifest, the activity stack, R.java, Logcat, permissions and iOS. Every fact comes from the lecture's notes (‡ = not on the slides).
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob2')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob2';
    s.textContent = `
.hfb .hf-code, .hfb .hf-mob2-tb, .hfb .hf-mob2-tf code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-mob2-c .hf-code, .hfb .hf-mob2-c.hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-mob2-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob2-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:5px 9px; margin:4px 0; } .hfb .hf-mob2-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-mob2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob2-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob2-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob2-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob2-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob2-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-mob2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob2-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob2-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob2-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob2-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob2-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob2-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob2-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob2-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob2-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-mob2-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-mob2-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-mob2-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob2-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob2-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob2-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob2-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob2-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob2-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob2-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob2-pk{ display:flex; flex-wrap:wrap; gap:5px; direction:ltr; } .hfb .hf-mob2-pk button{ font:600 13px/1.2 var(--mono); padding:6px 7px; min-height:32px; border:1.5px solid var(--hf-line); border-radius:7px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob2-pk button:disabled{ opacity:.4; cursor:default; }
.hfb .hf-mob2-ch{ display:flex; flex-wrap:wrap; gap:4px; direction:ltr; min-height:58px; align-content:flex-start; border:1.5px dashed var(--faint); border-radius:7px; padding:6px; margin:7px 0; } .hfb .hf-mob2-ch span{ font:700 13px/1.2 var(--mono); padding:4px 6px; border-radius:5px; background:color-mix(in srgb, var(--ok) 20%, var(--paper)); color:var(--ink); }
.hfb .hf-mob2-nt{ margin:0 0 6px; font-size:13.5px; line-height:1.4; min-height:38px; color:var(--ink); } .hf-ar .hf-mob2-nt{ font-family:"IBM Plex Sans Arabic", var(--body); }
`;
    document.head.appendChild(s);
  }

  const Code = ({ lines }) => html`<div className="hf-mob2-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob2-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob2-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }


  // the lifecycle as a state machine: the answers of the "Be the system" exercises are shortest paths in it, never typed
  const EDGES = { None: [['onCreate', 'Created']], Created: [['onStart', 'Started']], Started: [['onResume', 'Resumed']], Resumed: [['onPause', 'Paused']], Paused: [['onResume', 'Resumed'], ['onStop', 'Stopped']], Stopped: [['onRestart', 'Restarting'], ['onDestroy', 'Destroyed']], Restarting: [['onStart', 'Started']], Destroyed: [['onCreate', 'Created']] };
  const path = (from, to) => { const seen = { [from]: 1 }, q = [[from, []]]; while (q.length) { const [s, p] = q.shift(); if (s === to) return p; for (const [cb, nx] of EDGES[s]) if (!seen[nx]) { seen[nx] = 1; q.push([nx, p.concat(cb)]); } } return []; };
  const run = (...st) => st.slice(1).reduce((a, x, i) => a.concat(path(st[i], x)), []);
  const CBS = ['onCreate', 'onStart', 'onResume', 'onPause', 'onStop', 'onRestart', 'onDestroy'];
  // tap the callbacks in the order the system makes them
  function BeSystem({ id, need }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0), [bad, setBad] = H.K.useSlot(id + ':b', ''), done = n >= need.length, c = x => `<bdi dir="ltr"><code>${x}( )</code></bdi>`;
    const msg = done ? (ar ? `<b>تمام!</b> عددهم <bdi dir="ltr">${need.length}</bdi>.` : `<b>Done!</b> ${need.length} ${need.length === 1 ? 'callback' : 'callbacks'}.`) : bad ? (ar ? `لأ، مش ${c(bad)} دلوقتي. فكر في الحالة الحالية.` : `No, not ${c(bad)} now. Think of the state it is in.`) : ar ? 'اضغط على النداءات بالترتيب.' : 'Tap the callbacks in order.';
    return html`<div className="hf-in"><div className="hf-mob2-ch">${need.slice(0, n).map((x, i) => html`<span key=${i}>${i + 1} ${x}</span>`)}</div><p className="hf-mob2-nt">${T(msg)}</p>
      <div className="hf-mob2-pk">${CBS.map(x => html`<button key=${x} disabled=${done} onClick=${() => { if (x === need[n]) { setN(n + 1); setBad(''); } else setBad(x); }}>${x}</button>`)}</div>
      <div className="hf-row" style=${{ marginTop: '7px' }}><button className="hf-btn" disabled=${done} onClick=${() => { setN(need.length); setBad(''); }}>${ar ? 'ورّيني' : 'Show me'}</button><button className="hf-btn" onClick=${() => { setN(0); setBad(''); }}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }

  H.chapters.mob[2] = {
    title: 'Activities and the Activity Lifecycle', kicker: 'Chapter 2', run: 'activities and their lifecycle',
    ar: { title: 'الـ activities ودورة حياتها', kicker: 'الفصل 2', run: 'الـ activity ودورة حياتها' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 2), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[2]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const ex = (...qs) => html`<div className="hf-mob2-snug"><${Box} kind="exam">${qs.map((q, i) => html`<div key=${i} style=${{ marginTop: i ? '10px' : 0 }}>${q}</div>`)}</${Box}></div>`;
      const PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob2-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-mob2-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob2-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob2-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You are typing a long message and the phone rings. You talk for five minutes, then come back. The text is <b>still there</b>. Who kept it, and <b>when</b> did they get the chance?', 'بتكتب رسالة طويلة والموبايل رن. اتكلمت خمس دقايق ورجعت، والكلام <b>لسه مكانه</b>. مين حفظه، و<b>إمتى</b> لحق يحفظه؟')}</${Box}>
          <${Reveal} id="b0">${S('The app did, in a method that the system calls when the screen is about to lose the focus: <b>onPause</b>. This chapter is about seven such methods.', 'البرنامج حفظه، في method النظام بيناديها لما الشاشة هتفقد الـ focus: اسمها <b>onPause</b>. والفصل ده عن سبع methods زيها.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Draw the figure</b> on paper, more than once.', '<b>ارسم الرسمة</b> على ورقة، أكتر من مرة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">2</span><span className="t">${t('activities, lifecycle, stack, R.java', 'الـ activities ودورة الحياة والـ stack')}</span></div></div>
          <${H1}>${t('A screen with seven lives', 'شاشة بسبع أرواح')}</${H1}>
          <${Talk} who="dev">${X('Where do I write <code>main( )</code>?', 'أكتب الـ <code>main( )</code> فين؟')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Nowhere. <b>I</b> create your screen, and I call you when something happens to it.', 'ولا مكان. <b>أنا</b> اللي بعمل الشاشة بتاعتك، وبناديك لما يحصلها حاجة.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('The lifecycle came as an <b>8-mark</b> question in the final 2024/2025 and in the summer final 2023/2024, and as an essay in both revision sheets.', 'دورة الحياة جت سؤال بـ <b>8 درجات</b> في فاينال <bdi dir="ltr">2024/2025</bdi> وفي فاينال صيف <bdi dir="ltr">2023/2024</bdi>، ومقالي في الشيتين.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is an activity?', 'يعني إيه activity؟')}</${H2}>
          <${Def}>${X('An <b>activity</b> is an application component that provides a <b>screen</b> with which users can <b>interact in order to do something</b>, such as dial a number.', 'الـ <b>activity</b> مكون من البرنامج بيدي المستخدم <b>شاشة</b> يتعامل معاها <b>عشان يعمل حاجة</b>، زي إنه يطلب رقم.')}</${Def}>
          <${P}>${X('In the sheets: <b>a single screen in an application with supporting Java code</b>.', 'تعريف الشيت: <b>شاشة واحدة في البرنامج ومعاها كود Java</b>:')}</${P}>
          ${A ? html`<${P} small=${true}>${T('<span class="ltr">"a single screen in an application with supporting Java code"</span>')}</${P}>` : null}
          <${UL} items=${A ? ['غالبا <b>كل activity بشاشة واحدة</b>.', 'البرنامج <b>ممكن يبقى فيه كذا activity</b>.'] : ['Generally, <b>one activity implements one screen</b>.', 'An application <b>may contain a number of activities</b>.']} />
          <${Hand}>${t('dial, contacts, call log: three screens', 'الاتصال والأسماء والسجل: تلات شاشات')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('A window, and a class', 'شباك، و class')}</${H2}>
          <${P}>${X('It gives the <b>window in which the app draws its UI</b>. The window typically <b>fills the screen</b>, but it may be <b>smaller and float</b> on top of other windows.', 'بتدي البرنامج الـ <b>window اللي بيرسم عليها</b>. غالبا <b>مالية الشاشة</b>، وممكن تبقى <b>أصغر وعايمة</b> فوق غيرها.')}</${P}>
          <${P}>${X('It is the <b>key building block</b> of Android apps. Your class <b>inherits from <code>Activity</code></b> and usually overrides:', 'هي <b>حجر الأساس</b> في برامج Android. الـ class بتاعتك <b>بتورث من <code>Activity</code></b>، وغالبا بتعمل override لدول:')}</${P}>
          <${Code} lines=${['onCreate( )', 'onPause( )', 'onResume( )']} />
          ${S('The default MainActivity extends <code>AppCompatActivity</code>: a specialized Activity that also gives the <b>ActionBar</b>, the toolbar with the app name (book).', 'الـ MainActivity الجاهزة بتورث من <code>AppCompatActivity</code>: نوع خاص من Activity بيدي كمان الـ <b>ActionBar</b>، شريط اسم البرنامج (من الكتاب).')}`, 0),

        page(html`
          <${H2}>${t('Do not call us, we call you', 'متتصلش بينا، إحنا هنتصل بيك')}</${H2}>
          <${P}>${X('There is <b>no main( )</b>. The Android system starts the code of an activity by <b>invoking specific callback methods</b>, which correspond to stages of its <b>lifecycle</b>.', 'مفيش <b><bdi dir="ltr">main( )</bdi></b>. نظام Android بيشغل كود الـ activity لما <b>ينادي callback methods معينة</b>، وكل واحدة ليها مرحلة في <b>دورة الحياة</b>.')}</${P}>
          <${Code} lines=${['new MainActivity( )  // never!']} />
          ${S('The operating system creates and manages activities, not you (book).', 'اللي بيعمل الـ activities ويديرها هو النظام، مش إنت (من الكتاب).')}
          <${Dumb} qa=${A ? [['هي الـ callback يعني إيه؟', 'هي method إنت بتكتبها، بس <b>غيرك بيناديها</b>. هنا اللي بينادي هو النظام.'], ['طب أنا أقدر أناديها بنفسي؟', 'شغلك إنك تكتب جواها. النظام هو اللي بيختار الوقت.']] : [['What is a callback?', 'A method that <b>you write</b> and <b>somebody else calls</b>. Here the system calls it.'], ['Should I call it myself?', 'Your job is to fill it. The system chooses the moment.']]} />`, 0),

        page(html`
          <${H2}>${t('Two small facts', 'معلومتين صغيرين')}</${H2}>
          <${Box} kind="watch">${S('<b>"An Activity can have only one Layout" is False.</b> Why: <code>setContentView</code> can be called with another layout, and other screens can get alternative layouts ‡.', '<b>جملة "الـ activity ليها layout واحد بس" إجابتها False.</b> السبب: تقدر تنادي <code>setContentView</code> بـ layout تاني، وتعمل layout مختلف لشاشات تانية ‡.')}</${Box}>
          <${H3}>${t('Older slides: answer fast', 'من السلايدز القديمة: رد بسرعة')}</${H3}>
          <${P}>${X('Activities must be <b>responsive</b>. Otherwise Android shows the <b>"App Not Responsive"</b> warning. The limit in Lecture 1 is 5 seconds.', 'لازم الـ activity <b>ترد بسرعة</b>. غير كده Android بيطلع تحذير <b>"App Not Responsive"</b>. والحد في المحاضرة 1 هو 5 ثواني.')}</${P}>
          ${S('Its usual name is Application Not Responding, <b>ANR</b> ‡.', 'الاسم المشهور ليه هو <b>ANR</b> ‡، يعني:<span class="ltr">Application Not Responding</span>')}
          <${Hand} red=${true}>${t('one activity, many layouts: allowed', 'ينفع activity واحدة وكذا layout')}</${Hand}>`, 0),

        page(html`<${Box} kind="exam">${tf('tf1', [/^An Activity is a single screen/, /^An Activity can have only one Layout/, /can contain more than one activity/, /usually shows a single visual/])}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Only one on the stage', 'واحد بس على المسرح')}</${H2}>
          <${P}>${X('A mobile operating system is <b>not a true multitasking system</b>. Only <b>one app can be active at a time</b>.', 'نظام الموبايل <b>مش multitasking حقيقي</b>. برنامج <b>واحد بس بيبقى نشط في الوقت الواحد</b>.')}</${P}>
          <${P}>${X('Instead, it <b>places apps in different states</b> when the user switches among them. A phone call comes, and your app goes <b>to the background</b>.', 'بدل كده بيحط البرامج في <b>حالات (states) مختلفة</b> لما المستخدم ينقل بينهم. تيجي مكالمة، فبرنامجك يروح <b>للخلفية</b>.')}</${P}>
          <${P}>${X('If it stays there too long, or <b>memory gets too low</b>, the system may <b>kill</b> it. This back-and-forth between states is the app\'s <b>life cycle</b>.', 'لو طول هناك، أو <b>الذاكرة قلت</b>، النظام ممكن <b>يقتله</b>. والرايح جاي بين الحالات ده هو الـ <b>life cycle</b>.')}</${P}>
          <${Box} kind="watch">${S('<b>Both Android and iOS</b> apps have a life cycle. A sentence with "Only Android" is False.', 'برامج <b>Android و iOS الاتنين</b> ليهم life cycle. فالجملة اللي فيها "Only Android" إجابتها False.')}</${Box}>`, 1),

        page(html`
          <${H2}>${t('What the user sees', 'المستخدم شايف إيه')}</${H2}>
          <${TB} cols="1.5fr 1fr" rows=${A ? [['قدام المستخدم', 'الحالة'], ['البرنامج باين وبيستخدمه', 'هي Resumed أو running'], ['طلع pop-up، أو الشاشة خفتت', 'هي Paused'], ['الشاشة بقت سودا، أو برنامج تاني غطاه', 'هي Stopped'], ['الموبايل اتقفل وفتح، أو فتح برامج كتير', 'ممكن Destroyed']] : [['In front of the user', 'State'], ['The app is visible and usable', 'Resumed or running'], ['A pop-up appears, or the screen fades', 'Paused'], ['The screen goes black, or another app covers it', 'Stopped'], ['A reboot, or many other apps', 'The stopped app can be destroyed']]} />
          <${P}>${X('<b>Why you care:</b> the switch must be handled so that users <b>do not lose data</b> and are not interrupted in their task.', '<b>يهمك في إيه؟</b> لازم تتعامل مع التنقل ده عشان المستخدم <b>ميخسرش بياناته</b> وميتعطلش في اللي بيعمله.')}</${P}>
          <${Talk} who="cust">${X('I only answered a call. Where is my text?!', 'أنا رديت على مكالمة بس. فين الكلام اللي كتبته؟!')}</${Talk}>`, 1),

        page(ex(mq('q-what', /^What is an activity in android/), mq('q-states', /^Instead of multitasking/)), 1),
        page(html`<${Box} kind="exam">${tf('tf2', [/^Only Android devices/, /only one running activity/, /true multitasking operating system/])}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Seven phone calls', 'سبع مكالمات من النظام')}</${H2}>
          ${S('When an activity moves from one state to another, the OS notifies it by calling <b>protected transition methods</b>. There are <b>seven</b>.', 'لما الـ activity تتنقل من حالة لحالة، النظام بيبلغها بنداء على <b>protected transition methods</b>. وعددهم <b>سبعة</b>.')}
          <${TB} cols="98px 1fr" rows=${A ? [['الـ method', 'بتتنادى إمتى'], ['onCreate', 'أول ما الـ activity <b>تتعمل</b>. جهز الـ UI هنا، زي الـ constructor'], ['onStart', 'قبل ما تبقى <b>باينة</b> على طول. وممكن تتكرر'], ['onResume', 'قبل ما المستخدم <b>يتعامل</b> معاها: معاها الـ focus'], ['onPause', 'النظام هيفتح activity تانية: <b>هتفقد الـ focus</b>، ولسه باينة'], ['onStop', '<b>مبقتش باينة</b>'], ['onRestart', 'راجعة من <b>stopped</b>، قبل onStart'], ['onDestroy', '<b>هتتقفل</b>: المستخدم أنهاها أو النظام محتاج ذاكرة']] : [['Method', 'When it is called'], ['onCreate', 'The activity is first <b>created</b>. Initialize the UI here, like a constructor'], ['onStart', 'Just before it becomes <b>visible</b>. Can repeat'], ['onResume', 'Just before user <b>interaction</b> starts: it has focus'], ['onPause', 'The system is about to start another activity: <b>about to lose focus</b>, still visible'], ['onStop', '<b>No longer visible</b>'], ['onRestart', 'Coming back from <b>stopped</b>, prior to onStart'], ['onDestroy', '<b>About to be closed</b>: the user ended it, or the OS saves memory']]} />`, 2),

        page(html`
          <${H2}>${t('Three pairs people mix up', 'تلات حاجات الناس بتلخبط فيهم')}</${H2}>
          <${Two} a=${A ? ['onCreate', '<b>أول method</b>، و<b>الوحيدة اللي بتاخد parameter</b>: نوعه <code>Bundle</code>.'] : ['onCreate', 'The <b>first</b> method, and the <b>only one with a parameter</b>: a <code>Bundle</code>.']} b=${A ? ['onStart', 'من غير parameter، وممكن تتنادى <b>أكتر من مرة</b>: كل ما ترجع بعد ما اختفت.'] : ['onStart', 'No parameter. Can be called <b>more than once</b>: each time a hidden activity is made visible again.']} />
          <${Two} a=${A ? ['onStart', 'هتبقى <b>باينة</b>.'] : ['onStart', 'It becomes <b>visible</b>.']} b=${A ? ['onResume', '<b>جاهزة للتعامل</b>: معاها الـ focus.'] : ['onResume', 'It is <b>ready for interaction</b>: it has focus.']} />
          <${Two} a=${A ? ['onPause', 'الـ focus بيروح. <b>لسه باينة</b>.'] : ['onPause', 'Losing focus. <b>Still visible.</b>']} b=${A ? ['onStop', '<b>مستخبية</b> خالص.'] : ['onStop', '<b>Hidden.</b>']} />
          ${S('Visible but not interactive? Yes: a modal pop-up partially hides it.', 'ممكن تبقى باينة ومش بترد؟ أيوه: لما pop-up يغطي جزء منها.')}`, 2),

        page(html`
          <${H2}>${t('onPause, the mirror', 'المراية: onPause')}</${H2}>
          <${P}>${X('<code>onPause( )</code> is the <b>"mirror" of <code>onResume( )</code></b>. Use it to:', 'الـ <code>onPause( )</code> هي <b>"مراية" الـ <code>onResume( )</code></b>. استخدمها عشان:')}</${P}>
          <${OL} items=${A ? ['<b>تحفظ البيانات</b> اللي لسه متحفظتش', '<b>توقف الشغل</b> اللي بيتعب الجهاز من غير لازمة'] : ['<b>commit unsaved data</b>', '<b>stop work</b> that may unnecessarily burden the system']} />
          ${S('Keep it short: the next activity <b>waits until it completes</b> ‡. After it comes <code>onResume( )</code> (back to the foreground) or <code>onStop( )</code> (invisible).', 'خليها قصيرة: الـ activity اللي بعدها <b>مستنية تخلص</b> ‡. وبعدها بييجي يا إما <code>onResume( )</code> لو رجعت، يا إما <code>onStop( )</code> لو اختفت.')}
          <${Box} kind="watch">${S('Sheet 2023/24 says onPause is called when the activity is <b>not visible</b>. That is <b>wrong</b> ‡. Write: "the system is about to start another activity (so about to lose focus)".', 'شيت <bdi dir="ltr">2023/24</bdi> كاتب إن onPause لما الـ activity <b>متبقاش باينة</b>، وده <b>غلط</b> ‡. اكتب:<span class="ltr">"about to start another activity (so about to lose focus)"</span>')}</${Box}>`, 2),

        page(html`
          <${H2}>${t('onCreate does the heavy work', 'الشغل التقيل عند onCreate')}</${H2}>
          ${S('Older slides: <b>most of your application\'s code</b> is written here.', 'من السلايدز القديمة: <b>معظم كود البرنامج</b> بيتكتب هنا.')}
          <${UL} items=${A ? ['تحدد الـ <b>listeners</b> هتعمل إيه', 'تجهز الـ <b>data structures</b>', 'تربط عناصر الـ <b>UI</b>: buttons و text boxes و lists'] : ['define the behavior of the <b>listeners</b>', 'initialize <b>data structures</b>', 'wire up the <b>UI view elements</b>: buttons, text boxes, lists']} />
          ${S('It may receive a Bundle with the previous state, and it is followed by <code>onStart( )</code>.', 'ممكن تستلم Bundle فيه الحالة القديمة، وبعدها دايما <code>onStart( )</code>.')}
          <${Interview} title=${t('An interview with onRestart', 'لقاء مع onRestart')} lines=${A ? [['إحنا', 'بتشتغلي إمتى، وليه؟'], ['هي', 'لما الـ activity ترجع من <b>stopped</b>، قبل onStart. عشان تكتب كود <b>خاص بالرجوع بس</b>.']] : [['We', 'When do you work, and why?'], ['She', 'When an activity comes back from <b>stopped</b>, prior to onStart. So you can run <b>distinct code on a restart</b>.']]} />`, 2),

        page(html`
          <${Box} kind="pencil">${S('Tap a method, then its moment.', 'اضغط على method، وبعدها على وقتها.')}
            <${Match} id="m7" left=${CBS.map(x => '<code>' + x + '</code>')} right=${A ? ['مبقتش باينة', 'أول ما تتعمل', 'هتتقفل', 'هتبقى باينة', 'هتفقد الـ focus', 'راجعة من stopped', 'جاهزة للتعامل'] : ['no longer visible', 'first created', 'about to be closed', 'about to be visible', 'about to lose focus', 'back from stopped', 'ready for interaction']} answer=${[1, 3, 6, 4, 0, 5, 2]} /></${Box}>`, 2),

        page(ex(mq('q-first', /^Which of the following is the first method invoked/), mq('q-resume', /callback is called when an activity starts interacting/)), 2),
        page(html`<${Box} kind="exam">${tf('tf3', [/OnStart\( \) is the first method/, /only method that receives a parameter/, /^All activities must implement/])}</${Box}>`, 2),

        page(html`
          <${H2}>${t('The figure, one arrow at a time', 'الرسمة، سهم سهم')}</${H2}>
          <${Fig} name="mo-2-relation" />`, 3),

        page(html`
          <${H2}>${t('Now draw it yourself', 'ارسمها إنت دلوقتي')}</${H2}>
          <${Code} lines=${['      onCreate( )', '[Created]', '      onStart( ) <-- onRestart( )', '[Started]   visible      ^', '      onResume( ) <-+    |', '[Resumed]   visible |    |', '      onPause( )    |    |', '[Paused]    partly -+    |', '      onStop( )          |', '[Stopped]   hidden ------+', '      onDestroy( )', '[Destroyed]']} />
          <${OL} items=${A ? ['<b>ست حالات وسبع methods</b>: الـ onRestart ملهاش حالة خاصة بيها.', '<b>سهمين راجعين</b>: من Paused بـ onResume. ومن Stopped بـ onRestart <b>وبعدها</b> onStart، وبعدها onResume.', '<b>باينة</b> في Started و Resumed، و<b>جزء منها</b> في Paused، و<b>مستخبية</b> في Stopped.'] : ['<b>Six states, seven methods:</b> onRestart has no state of its own.', '<b>Two arrows go back:</b> from Paused by onResume; from Stopped by onRestart <b>then</b> onStart, and after it onResume.', '<b>Visible:</b> Started, Resumed. <b>Partially:</b> Paused. <b>Hidden:</b> Stopped.']} />`, 3),

        page(html`
          <${Box} kind="pencil">${S('Which method is written on each arrow?', 'مكتوب إيه على كل سهم؟')}
            <${Match} id="mar" left=${['start → Created', 'Created → Started', 'Started → Resumed', 'Resumed → Paused', 'Paused → Stopped', 'Stopped → Started', 'Stopped → Destroyed']} right=${['onPause', 'onRestart, onStart', 'onCreate', 'onDestroy', 'onStart', 'onStop', 'onResume']} answer=${[2, 4, 6, 0, 5, 1, 3]} /></${Box}>`, 3),

        page(html`
          <${H2}>${t('Killable', 'حالات ممكن تتقتل')}</${H2}>
          <${Def}>${X('Activities on <b>killable states</b> can be <b>terminated by the system when memory resources become critically low</b>.', 'الـ <b>killable state</b>: حالة <b>النظام يقدر ينهي فيها الـ activity لما الذاكرة تقل جدا</b>.')}</${Def}>
          <${P}>${X('<b>Three</b> methods are killable: <code>onPause( )</code>, <code>onStop( )</code> and <code>onDestroy( )</code>.', 'التلات methods الـ killable هم <code>onPause( )</code> و <code>onStop( )</code> و <code>onDestroy( )</code>.')}</${P}>
          <${TB} cols="1fr 1.3fr" rows=${A ? [['بعد', 'ترجع تاني؟'], ['onPause', 'أيوه'], ['onStop', 'أيوه'], ['onDestroy', '<b>لأ</b>']] : [['After', 'Alive again?'], ['onPause', 'yes, allowed'], ['onStop', 'yes, allowed'], ['onDestroy', '<b>no</b>']]} />
          <${Talk} who="mem">${X('I am full. Somebody has to go, and I start with those who are not in front.', 'أنا اتمليت. لازم حد يمشي، وهبدأ باللي مش قدام المستخدم.')}</${Talk}>`, 4),

        page(html`
          <${H2}>${t('Why save in onPause?', 'ليه نحفظ في onPause؟')}</${H2}>
          <${Def}>${X('<b><code>onPause( )</code> is the only state that is guaranteed to be given a chance to complete before the process is killed.</b>', 'الـ <b><code>onPause( )</code> هي الوحيدة المضمون إنها تكمل قبل ما الـ process تتقتل</b>.')}</${Def}>
          <${P}>${X('So use it to <b>write any pending persistent data</b>.', 'عشان كده <b>احفظ فيها أي بيانات لسه متحفظتش</b>.')}</${P}>
          <${Box} kind="exam" title=${t('Your answer in 3 lines', 'إجابتك في 3 سطور')}><${OL} items=${A ? ['معنى killable: ممكن تتقفل لما الذاكرة تقل جدا.', 'هم onPause و onStop و onDestroy.', 'نحفظ في onPause لأنها الوحيدة المضمونة.'] : ['Killable = can be terminated when memory is critically low.', 'They are onPause, onStop, onDestroy.', 'Save in onPause: the only one guaranteed to complete.']} /></${Box}>
          ${S('‡ The book also saves larger data in <code>onStop( )</code>, and since Android 3.0 onStop is guaranteed too. <b>In the exam write onPause.</b>', 'للأمانة ‡: الكتاب بيحفظ البيانات الكبيرة في <code>onStop( )</code>، ومن أول Android 3.0 هي كمان مضمونة. <b>في الامتحان اكتب onPause.</b>')}`, 4),

        page(html`<${H2}>${t('Beat the kill', 'اسبق القتل')}</${H2}><${Fig} name="mo-2-killsave" />`, 4),
        page(ex(mq('q-notcb', /is not an activity lifecycle callback/), mq('q-killable', /^Which of the following is killable/)), 4),

        page(html`
          <${H2}>${t('The Bundle: a small bag', 'الـ Bundle: شنطة صغيرة')}</${H2}>
          <${Def}>${X('A <b>Bundle</b> is an object that stores <b>key-value pairs</b>, like an Object in JavaScript or a dictionary in Python.', 'الـ <b>Bundle</b> هو object بيخزن <b>مفتاح وقيمة</b>، زي الـ Object في JavaScript أو الـ dictionary في Python.')}</${Def}>
          <${P}>${X('It holds only <b>basic types</b> (numbers, Strings), so it carries <b>small amounts of information</b> for a while.', 'بيشيل <b>أنواع بسيطة بس</b> (أرقام و Strings)، فهو <b>لمعلومات قليلة</b> ومؤقتة.')}</${P}>
          <${P}>${X('It stores the <b>activity\'s current state</b>. If the app <b>gets killed</b>, it can be <b>restarted in the same state</b>, and the user will not notice that it was ever lost.', 'بيخزن <b>الحالة الحالية للـ activity</b>. لو البرنامج <b>اتقتل</b>، يقدر <b>يرجع بنفس الحالة</b>، والمستخدم مش هيحس إن حاجة ضاعت.')}</${P}>
          <${Box} kind="relax">${S('<b>Dalvik VM can stop any activity without warning</b>, so saving state is important.', 'الـ <b>Dalvik VM ممكن يوقف أي activity من غير إنذار</b>، عشان كده حفظ الحالة مهم.')}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Who packs the bag?', 'مين بيملا الشنطة؟')}</${H2}>
          <${P}>${X('The Bundle also stores <b>current layout information by default</b>. It calls an <code>onSaveInstanceState( )</code> callback <b>for each View</b> in the layout.', 'الـ Bundle بيخزن كمان <b>معلومات الـ layout الحالية لوحده</b>. بينادي <code>onSaveInstanceState( )</code> <b>لكل View</b> في الـ layout.')}</${P}>
          ${S('The provided Views tend to save important state, like entered text, already.', 'الـ Views الجاهزة غالبا بتحفظ المهم لوحدها، زي النص المكتوب.')}
          <${Box} kind="watch">${S('The Bundle is a parameter of <code>onCreate( )</code> <b>only</b>, not of <code>onStart( )</code>. Its usual name is <code>savedInstanceState</code>; one slide prints it with an extra s ‡.', 'الـ Bundle بيروح لـ <code>onCreate( )</code> <b>بس</b>، مش لـ <code>onStart( )</code>. واسمه المعتاد <code>savedInstanceState</code>، وفيه سلايد كاتباه بحرف s زيادة ‡.')}</${Box}>
          <${Code} lines=${['public void onCreate(', '       Bundle savedInstanceState)']} />
          <${Hand}>${t('packed before, opened in onCreate', 'بتتملي قبل، وبتتفتح في onCreate')}</${Hand}>`, 5),

        page(html`<${H2}>${t('Rotate the phone', 'لف الموبايل')}</${H2}>${S('The activity is <b>destroyed and then recreated</b> in the new orientation (book).', 'الـ activity <b>بتتقفل وتتعمل من جديد</b> بالاتجاه الجديد (من الكتاب).')}<${Fig} name="mo-2-bundle" />`, 5),

        page(ex(mq('q-rotate', /crashes whenever the device screen is rotated/)), 5),
        page(ex(mq('q-bundle', /is used as a parameter to store current layout info/), mq('q-first2', /is the first callback method invoked/)), 5),
        page(html`<${Box} kind="exam">${tf('tf4', [/^Object of type Bundle is used/, /^The object of type Bundle is necessary/, /^Activities should implement onPause/])}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Write the callbacks (1)', 'اكتب الـ callbacks (الجزء الأول)')}</${H2}>
          <${Code} lines=${['public class ExampleActivity', '             extends Activity {', '  @Override', '  public void onCreate(', '      Bundle savedInstanceState) {', '    super.onCreate(', '        savedInstanceState);', '    // it is being created', '  }', '  @Override', '  protected void onStart() {', '    super.onStart();', '    // about to become visible', '  }', '  // go on: next page']} />
          <${Box} kind="relax">${S('<b>super first.</b> Every override calls the parent version, then comes your code.', '<b>الـ super الأول.</b> كل override بينادي نسخة الأب، وبعدها كودك.')}</${Box}>
          <${Hand}>${t('onCreate: most of your code here', 'معظم كودك هنا في onCreate')}</${Hand}>`, 6),

        page(html`
          <${H2}>${t('Write the callbacks (2)', 'اكتب الـ callbacks (الجزء التاني)')}</${H2}>
          <${Code} lines=${['  @Override', '  protected void onResume() {', '    super.onResume();', '    // visible (now "resumed")', '  }', '  @Override', '  protected void onPause() {', '    super.onPause();', '    // another one takes focus', '  }', '  @Override', '  protected void onStop() {', '    super.onStop();', '    // not visible ("stopped")', '  }', '  @Override', '  protected void onDestroy() {', '    super.onDestroy();', '    // about to be destroyed', '  }', '}']} />
          <${Hand} red=${true}>${t('onPause: save your important data', 'احفظ بياناتك المهمة في onPause')}</${Hand}>`, 6),

        page(html`
          <${Dumb} qa=${A ? [['لازم أكتب السبعة؟', 'لأ. في الـ <b>MainActivity الجاهزة</b> الـ <code>onCreate( )</code> بس هي المكتوبة، لأن فيها تحديد الـ layout.'], ['بيتحدد إزاي؟', 'بالسطر ده:<span class="ltr"><code>setContentView(R.layout.activity_main);</code></span>'], ['فين onRestart؟', 'مش في مثال السلايد. الكتاب بيقول إنها <b>أقل callback بيستخدموها</b>.'], ['أحفظ التعريفات منين؟', 'من <b>الـ comments اللي في الكود</b>: دي التعريفات القصيرة بتاعة السلايد.']] : [['Must I write all seven?', 'No. In the <b>default MainActivity</b> only <code>onCreate( )</code> is already overridden, since the layout is specified there.'], ['How is it specified?', '<code>setContentView(R.layout.activity_main);</code>'], ['Where is onRestart?', 'Not in the slide\'s example. The book calls it the <b>least commonly used</b> callback.'], ['An easy way to learn them?', 'The <b>comment lines</b> in the code are the short definitions of the slide.']]} />`, 6),

        page(html`
          <${H2}>${t('Essentially three states', 'أساسا تلات حالات')}</${H2}>
          <${P}>${X('<b>1. Active or running:</b> in the <b>foreground</b>, at the <b>top of the activity stack</b>. It has <b>"focus"</b> and responds to the user. Only <b>one</b> at a given time.', '<b>الأولى running (أو active):</b> في <b>المقدمة</b>، و<b>فوق الـ activity stack</b>. معاها الـ <b>focus</b> وبترد على المستخدم. و<b>واحدة بس</b> في الوقت الواحد.')}</${P}>
          <${P}>${X('<b>2. Paused:</b> <b>lost focus but still visible</b>. The one on top is <b>transparent</b> or <b>does not cover the full screen</b>. It is <b>alive</b>: it keeps its state and its attachment to the window manager.', '<b>التانية paused:</b> <b>فقدت الـ focus ولسه باينة</b>. اللي فوقها <b>شفافة</b> أو <b>مش مغطية الشاشة كلها</b>. وهي <b>عايشة</b>: محتفظة بحالتها وبارتباطها بالـ window manager.')}</${P}>
          <${P}>${X('<b>3. Stopped:</b> <b>completely obscured</b>, <b>no longer visible</b>. It <b>retains all its state information</b>, but can be terminated at any point.', '<b>التالتة stopped:</b> <b>مستخبية بالكامل</b> و<b>مش باينة</b>. <b>محتفظة بكل معلوماتها</b>، بس ممكن تتقفل في أي وقت.')}</${P}>`, 7),

        page(html`<${H2}>${t('Look at the phone', 'بص على الموبايل')}</${H2}><${Fig} name="mo-2-three" />`, 7),

        page(html`
          <${Fireside} sub=${t('Tonight: Paused and Stopped', 'الليلة: Paused و Stopped')} />
          <${Chat} names=${['Paused', 'Stopped']} lines=${A ? [[0, 'أنا لسه باينة. الناس شايفة جزء مني.'], [1, 'أنا مستخبية خالص. بس فاكرة كل حاجة.'], [0, 'وأنا كمان. إحنا الاتنين محتفظين بالحالة.'], [1, 'النظام يقدر ينهيني في أي وقت لو احتاج الموارد.'], [0, 'وأنا لما الذاكرة تبقى قليلة <b>جدا جدا</b>.'], [1, 'أنا برجع بتلات نداءات، أولهم onRestart.'], [0, 'وأنا بواحد بس: onResume.']] : [[0, 'I am still visible. People see a part of me.'], [1, 'I am fully hidden. But I remember everything.'], [0, 'So do I. We both keep our state.'], [1, 'The system can end me at any point if it needs my resources.'], [0, 'And me only when memory is <b>extremely</b> low.'], [1, 'I come back with three calls. The first is onRestart.'], [0, 'I need one: onResume.']]} />`, 7),

        page(html`
          <${H2}>${t('The figure of the three states', 'رسمة التلات حالات')}</${H2}>
          <${TB} cols="1fr 1.45fr" ltr=${true} rows=${[['Move', 'Methods'], ['New → Running', 'onCreate, onStart, onResume'], ['Running → Paused', 'onPause'], ['Paused → Running', 'onResume'], ['Paused → Stopped', 'onStop'], ['Stopped → Running', 'onRestart, onStart, onResume'], ['Stopped → Destroyed', 'onDestroy'], ['Paused or Stopped → Destroyed', '&lt;&lt;kill&gt;&gt;']]} />
          ${S('The dashed <b>&lt;&lt;kill&gt;&gt;</b> arrows start from <b>Paused</b> and <b>Stopped</b>: the system killed it for memory. <b>No kill arrow leaves Running.</b>', 'أسهم الـ <b><bdi dir="ltr">&lt;&lt;kill&gt;&gt;</bdi></b> المتقطعة طالعة من <b>Paused</b> و <b>Stopped</b>: النظام قتلها عشان الذاكرة. و<b>مفيش سهم kill طالع من Running</b>.')}`, 7),

        page(ex(mq('q-paused', /not in focus but still visible/)), 7),

        page(html`
          <${H2}>${t('The full figure, with reasons', 'الرسمة الكاملة، بالأسباب')}</${H2}>
          <${TB} cols="1.35fr 1fr" rows=${A ? [['حصل إيه', 'النداء'], ['الـ activity اتفتحت', 'onCreate, onStart, onResume'], ['واحدة تانية جت في المقدمة', 'onPause'], ['مبقتش باينة', 'onStop'], ['بتخلص، أو النظام بيقفلها', 'onDestroy']] : [['What happened', 'Call'], ['Activity launched', 'onCreate, onStart, onResume'], ['Another activity comes into the foreground', 'onPause'], ['The activity is no longer visible', 'onStop'], ['It is finishing or being destroyed by the system', 'onDestroy']]} />
          <${UL} items=${A ? ['<b>رجوع 1:</b> من onPause، المستخدم رجع لها: <code>onResume</code>.', '<b>رجوع 2:</b> من onStop، المستخدم راح لها تاني: <code>onRestart</code> وبعدها <code>onStart</code>.', '<b>طريق القتل:</b> من onPause أو onStop، برامج <b>أولويتها أعلى محتاجة ذاكرة</b>: الـ process بتتقتل. والرجوع بعدها بيبدأ من <b>onCreate</b>، مش من onRestart.'] : ['<b>Return 1:</b> from onPause, the user returns to it: <code>onResume</code>.', '<b>Return 2:</b> from onStop, the user navigates to it: <code>onRestart</code>, then <code>onStart</code>.', '<b>Kill path:</b> from onPause or onStop, <b>apps with higher priority need memory</b>: the app process is killed. Coming back then starts from <b>onCreate</b>, not from onRestart.']} />`, 8),

        page(html`<${H2}>${t('Press the buttons', 'اضغط الزراير')}</${H2}><${Fig} name="mo-2-sim" />`, 8),

        page(html`
          <${H2}>${t('You do this, the system calls that', 'إنت تعمل كده، والنظام ينادي كده')}</${H2}>
          <${TB} cols="1fr 1.15fr" rows=${A ? [['المستخدم', 'النداءات بالترتيب'], ['فتح البرنامج', 'onCreate, onStart, onResume'], ['ضغط Home', 'onPause, onStop'], ['رجع له', 'onRestart, onStart, onResume'], ['ضغط Back والبرنامج اتقفل', 'onPause, onStop, onDestroy'], ['ظهر pop-up غطى جزء، واتقفل', 'onPause, onResume']] : [['User action', 'Callbacks, in order'], ['Launch the app', 'onCreate, onStart, onResume'], ['Press Home (hidden)', 'onPause, onStop'], ['Come back to it', 'onRestart, onStart, onResume'], ['Press Back (it closes)', 'onPause, onStop, onDestroy'], ['A pop-up partly covers it, then closes', 'onPause, then onResume']]} />
          ${S('<b>Small window</b> on top: only onPause. <b>Full screen</b>: onPause <b>then</b> onStop.', '<b>شباك صغير</b> فوقها: onPause بس. <b>شاشة كاملة</b>: onPause <b>وبعدها</b> onStop.')}`, 8),

        page(html`
          <${Box} kind="pencil" title=${t('Be the system (1)', 'إنت النظام (الأولى)')}>${S('The app is <b>not created yet</b>. The user opens it, then presses <b>Home</b>.', 'البرنامج <b>لسه متفتحش</b>. المستخدم فتحه، وبعدها ضغط <b>Home</b>.')}
            <${BeSystem} id="bs1" need=${run('None', 'Resumed', 'Stopped')} /></${Box}>
          <${Box} kind="relax">${S('The book writes a message in each callback with <code>Log.d</code>. Its log does not show onRestart, because its class does not override it. The method is <b>still called</b> ‡.', 'الكتاب بيطبع رسالة في كل callback بـ <code>Log.d</code>. ومش هتلاقي onRestart عنده لأنه معملهاش override، بس هي <b>بتتنادى فعلا</b> ‡.')}</${Box}>`, 8),
        page(html`
          <${Box} kind="pencil" title=${t('Be the system (2)', 'إنت النظام (التانية)')}>${S('It is <b>running</b>. A pop-up opens and closes. Then the user presses <b>Back</b>, and the app closes.', 'البرنامج <b>شغال</b>. ظهر pop-up واتقفل. وبعدها المستخدم ضغط <b>Back</b> والبرنامج اتقفل.')}
            <${BeSystem} id="bs2" need=${run('Resumed', 'Paused', 'Resumed', 'Destroyed')} /></${Box}>`, 8),
        page(html`
          <${Box} kind="pencil" title=${t('Be the system (3)', 'إنت النظام (التالتة)')}>${S('It is <b>stopped</b> and its process is still alive. The user comes back, then <b>rotates</b> the phone.', 'البرنامج <b>stopped</b> والـ process لسه عايشة. المستخدم رجع له، وبعدها <b>لف</b> الموبايل.')}
            <${BeSystem} id="bs3" need=${run('Stopped', 'Resumed', 'Destroyed', 'Resumed')} /></${Box}>`, 8),

        page(html`
          <${H2}>${t('Must, should, may', 'لازم، ويفضل، وبراحتك')}</${H2}>
          <${P}>${X('Applications <b>do not need to implement each</b> of the transition methods.', 'مش لازم البرنامج <b>يكتب كل</b> الـ transition methods.')}</${P}>
          <${Two} a=${A ? ['إجباري', 'كل الـ activities لازم تكتب <code>onCreate( )</code> عشان <b>التجهيز الأول</b>.'] : ['Mandatory', '<b>All activities must implement <code>onCreate( )</code></b> to do the <b>initial setup</b>.']} b=${A ? ['موصى بيه جدا', 'اكتب <code>onPause( )</code> عشان <b>تحفظ التغييرات</b> قبل ما التعامل مع المستخدم يقف.'] : ['Highly recommended', '<b><code>onPause( )</code></b>, to <b>commit data changes</b> in anticipation to stop interacting with the user.']} />
          <${P}>${X('An activity begins its lifecycle when entering <code>onCreate( )</code>. If not interrupted or dismissed, it does its job and finally <b>terminates and releases its acquired resources</b> when reaching <code>onDestroy( )</code>.', 'الـ activity بتبدأ حياتها في <code>onCreate( )</code>. ولو محدش قاطعها، بتخلص شغلها وفي الآخر <b>بتنتهي وتسيب الموارد اللي خدتها</b> عند <code>onDestroy( )</code>.')}</${P}>
          <${Hand}>${t('must: onCreate. should: onPause.', 'الإجباري onCreate، والموصى بيه onPause')}</${Hand}>`, 9),

        page(html`
          <${H2}>${t('Three lifetimes (older slides)', 'تلات lifetimes (سلايدز قديمة)')}</${H2}>
          <${TB} cols="1fr 1fr 1fr" ltr=${true} rows=${[['Lifetime', 'From', 'To'], ['Complete', 'onCreate', 'onDestroy'], ['Visible', 'onStart', 'onStop'], ['Foreground', 'onResume', 'onPause']]} />
          <${P}>${X('Each one sits <b>inside</b> the one above it. Look at the pairs: they are the mirrors of each other.', 'كل واحد <b>جوه</b> اللي قبله. وبص على كل اتنين: عكس بعض زي المراية.')}</${P}>
          <${Box} kind="brain">${S('The user opens the app, a pop-up opens and closes, then he presses Home, opens the app again, and leaves with Back. How many of each lifetime?', 'المستخدم فتح البرنامج، ظهر pop-up واتقفل، ضغط Home، فتحه تاني، وخرج بـ Back. كام مرة من كل lifetime؟')}</${Box}>
          <${Reveal} id="lt">${S('<b>One</b> complete, <b>two</b> visible, <b>three</b> foreground. The next page plays it.', 'الـ complete <b>مرة</b>، والـ visible <b>مرتين</b>، والـ foreground <b>تلاتة</b>. الصفحة الجاية بتوريك.')}</${Reveal}>`, 9),
        page(html`<${H2}>${t('Watch them open and close', 'شوفهم بيفتحوا ويقفلوا')}</${H2}><${Fig} name="mo-2-lifetimes" />`, 9),

        page(html`
          <${H2}>${t('A second activity', 'الـ activity التانية')}</${H2}>
          <${Code} lines=${['File > New > Activity']} />
          ${S('Android Studio gives you the class with an <code>onCreate( )</code> stub <b>and a layout resource</b>. You could add a <code>.java</code> file yourself, but then you write these alone.', 'الـ Android Studio بيعملك الـ class وفيها <code>onCreate( )</code> <b>ومعاها ملف layout</b>. ممكن تضيف ملف <code>.java</code> بإيدك، بس ساعتها هتكتب الحاجات دي لوحدك.')}
          ${S('Practice on the slide: an Empty Activity called <code>SecondActivity</code> that displays a message.', 'تمرين السلايد: Empty Activity اسمها <code>SecondActivity</code> بتعرض رسالة.')}
          <${Box} kind="watch" title=${t('Remark of the slide', 'ملاحظة السلايد')}>${S('To use activities in your app, <b>you must register information about them in the app\'s manifest</b>, and manage their lifecycles appropriately.', 'عشان تستخدم activities في برنامجك، <b>لازم تسجلها في الـ manifest</b>، وتدير دورة حياتها صح.')}</${Box}>`, 10),

        page(html`
          <${H2}>${t('The table of contents', 'فهرس البرنامج')}</${H2}>
          <${Code} lines=${['<application', '  android:icon="@drawable/ic"', ' android:label="@string/app_name">', '  <activity', '    android:name=".MainActivity">', '    <intent-filter>', '      <action android:name=', '   "android.intent.action.MAIN" />', '      <category android:name=', '"android.intent.category.LAUNCHER"', '      />', '    </intent-filter>', '  </activity>', '  <activity', '   android:name=".SecondActivity">', '  </activity>', '</application>']} />
          ${S('Every activity gets an entry in <code>AndroidManifest.xml</code>. The file is the <b>"table of contents"</b> of the app: it tells the OS what activities it has, so it can open them as needed.', 'كل activity ليها سطر في <code>AndroidManifest.xml</code>. الملف ده <b>"فهرس"</b> البرنامج: بيقول للنظام فيه أنهي activities، عشان يفتحها وقت اللزوم.')}`, 10),

        page(html`<${H2}>${t('Forget the entry', 'انسى السطر وشوف')}</${H2}><${Fig} name="mo-2-manifest" />`, 10),

        page(html`
          <${H3}>${t('Four jobs of the manifest on this slide', 'أربع مهام للـ manifest في السلايد دي')}</${H3}>
          <${OL} items=${A ? ['الـ permissions اللي <b>البرنامج محتاجها</b>', 'الـ permissions اللي <b>غيره محتاجها</b> عشان يتعامل معاه', 'الـ <b>libraries</b> اللي هيتربط بيها، زي Google Maps', 'الـ <b>hardware features</b>، زي كاميرا فيها autofocus'] : ['permissions the <b>app must have</b>', 'permissions that <b>others are required to have</b>', '<b>libraries</b> to link with (Google Maps)', '<b>hardware features</b> (camera with autofocus)']} />
          ${S('The full list of seven is in Lecture 1.', 'القايمة الكاملة، سبع مهام، في المحاضرة 1.')}
          <${H3}>${t('Closing an activity from the code', 'تقفل activity من الكود')}</${H3}>
          <${TB} cols="1.15fr 1.3fr" rows=${A ? [['الـ method', 'بتقفل مين'], ['<code>finish( )</code>', 'الـ activity <b>نفسها</b>'], ['<code>finishActivity(int)</code>', 'واحدة <b>تانية</b> إنت فتحتها عشان نتيجة، بالرقم ده ‡']] : [['Method', 'What it closes'], ['<code>finish( )</code>', 'the activity <b>itself</b>'], ['<code>finishActivity(int)</code>', '<b>another</b> one that you started for a result with that request number ‡']]} />`, 10),
        page(ex(mq('q-appear', /cause an Activity to not appear/), mq('q-killed', /^How the activities in the Android are killed/)), 10),

        page(html`
          <${H2}>${t('Which way is up?', 'الشاشة واقفة ولا نايمة؟')}</${H2}>
          <${Box} kind="watch">${S('"Screen orientation is an attribute of ... element." Read the choices first. <b>Sheet 2023/24: Activity</b> (<code>android:screenOrientation</code>). <b>Sheet 2024/25</b> has no Activity among its choices and answers <b>Layout</b>: there it means <code>android:orientation</code> of a layout ‡.', 'سؤال "screen orientation خاصية لإيه؟" بص على الاختيارات الأول. <b>شيت <bdi dir="ltr">2023/24</bdi> إجابته Activity</b>، يعني <code>android:screenOrientation</code>. أما <b>شيت <bdi dir="ltr">2024/25</bdi></b> فمفيهوش Activity وإجابته <b>Layout</b>: وقصده <code>android:orientation</code> بتاعة الـ layout ‡.')}</${Box}>
          ${ex(mq('q-orient', /^Screen orientation is an attribute/))}`, 10),

        page(html`
          <${H2}>${t('A pile of screens', 'شاشات فوق بعض')}</${H2}>
          <${P}>${X('Activities are <b>scheduled using an activity stack</b>.', 'الـ activities <b>بتترتب في activity stack</b>.')}</${P}>
          <${OL} items=${A ? ['الـ activity <b>الجديدة</b> بتتحط <b>فوق الـ stack</b> وتبقى هي الـ <b>running</b>.', '<b>اللي قبلها بتنزل درجة</b>، وممكن ترجع لما الجديدة تخلص.', 'زرار <b>Back</b>: <b>الحالية بتتقفل</b>، و<b>اللي بعدها في الـ stack بتطلع</b> وتبقى هي النشطة.'] : ['A <b>new activity</b> is placed <b>on top of the stack</b> and becomes the <b>running</b> activity.', 'The <b>previous activity is pushed down one level</b>, and may come back once the new one finishes.', '<b>Back button:</b> the <b>current activity is terminated</b> and the <b>next one on the stack moves up</b> to become active.']} />
          ${S('In the figure, activities 1 to n-1 wait under the last running one. One deep in the stack can be <b>removed to free resources</b>.', 'في الرسمة، الـ activities القديمة مستنية تحت آخر واحدة كانت شغالة. واللي في عمق الـ stack ممكن <b>تتشال عشان توفر موارد</b>.')}
          <${Hand}>${t('last in, first out', 'آخر واحدة دخلت أول واحدة تخرج')}</${Hand}>`, 11),

        page(html`<${H2}>${t('Open, open, Back', 'افتح، افتح، Back')}</${H2}><${Fig} name="mo-2-stack" />`, 11),

        page(html`
          <${H3}>${t('The worked example', 'المثال المحلول')}</${H3}>
          <${TB} cols="1.3fr 1fr" ltr=${true} rows=${[['Action', 'Stack from top'], ['open A, then B, then C', 'C, B, A'], ['Back', 'B, A'], ['open D', 'D, B, A'], ['Back, Back', 'A']]} />
          <${Box} kind="exam" title=${PQ}>${pq('p-stack', /^The user opens A, then B, then C/)}</${Box}>`, 11),

        page(html`
          <${H2}>${t('Tasks, and the Up arrow (book)', 'الـ tasks وسهم Up (من الكتاب)')}</${H2}>
          <${Def}>${X('A <b>task</b> is a <b>collection of activities arranged in a stack</b>.', 'الـ <b>task</b>: <b>مجموعة activities مترتبة في stack</b>.')}</${Def}>
          <${UL} items=${A ? ['لما تفتح برنامج من الـ Home Screen بتبدأ <b>task جديدة</b>.', 'ممكن يبقى فيه كذا task في الخلفية، زي الـ tabs في الـ browser، كل واحدة بتاريخها.', 'لما تروح للـ Home Screen الـ task بتروح <b>للخلفية</b>.'] : ['Launching an app from the Home Screen starts a <b>new task</b>.', 'Several tasks can wait in the background, like browser tabs with their own history.', 'Going to the Home Screen moves the task <b>to the background</b>.']} />
          <${Two} a=${A ? ['زرار Back', 'بيرجع <b>لآخر</b> شاشة شفتها.'] : ['Back', 'Goes to the <b>last one viewed</b>.']} b=${A ? ['سهم Up', 'بيرجع للـ activity <b>الأم</b>.'] : ['Up', 'Goes to the <b>parent</b> activity.']} />
          ${S('For Up: add <code>android:parentActivityName</code> to the child activity in the manifest, and in Java enable the home button of the ActionBar.', 'عشان تعمل Up: زود <code>android:parentActivityName</code> للـ activity البنت في الـ manifest، وفي Java شغل زرار الـ home في الـ ActionBar.')}`, 11),

        page(html`
          <${H2}>${t('R.java, the bridge', 'الكوبري: R.java')}</${H2}>
          <${Def}>${X('<b>R.java</b> is an <b>automatically generated</b> Java file: a <b>reference to the resources</b> of the project. It <b>makes the connection between the XML files and Java</b>.', 'ملف <b>R.java</b> ملف Java <b>بيتعمل لوحده</b>، وفيه <b>مراجع لموارد المشروع</b>. وهو اللي <b>بيربط ملفات XML بكود Java</b>.')}</${Def}>
          ${S('Resources: layouts, strings, drawables, dimensions, colors, styles.', 'الموارد هي: layouts و strings و drawables و dimensions و colors و styles.')}
          <${UL} items=${A ? ['الـ <b>Android SDK</b> بيلف على كل الموارد ويسجل الـ path بتاعها في الملف.', 'كل مورد ليه <b>ID مش بيتكرر</b>: رقم <b>integer ثابت</b>.', 'الملف بيتعمل وقت الـ build في فولدر <b><code>gen</code></b> (يعني generated).'] : ['<b>The Android SDK</b> goes over all the resources and stores their path in it.', 'Each resource gets a <b>unique resource ID</b>: a <b>constant integer</b>.', 'On building, the plugin generates it in the <b><code>gen</code></b> (generated) directory.']} />
          <${Box} kind="watch">${S('<b>Do not edit it.</b> Your changes will be <b>erased when you build</b>.', '<b>متعدلش فيه.</b> أي تعديل <b>هيتمسح مع الـ build</b>.')}</${Box}>`, 12),

        page(html`<${H2}>${t('Find the name', 'طلّع الاسم')}</${H2}><${Fig} name="mo-2-rjava" />`, 12),

        page(html`
          <${H2}>${t('Three steps to a resource', 'تلات خطوات للمورد')}</${H2}>
          <${OL} items=${A ? ['حدد <b>نوع</b> المورد.', 'اعرف <b>اسمه</b>.', 'اكتب <code>R.resourceType.resourceName</code>'] : ['Decide what <b>kind</b> of resource you want.', 'Figure out the resource\'s <b>name</b>.', 'Type <code>R.resourceType.resourceName</code>']} />
          <${Code} lines=${['<string name="hello_world">', '  Hello world!</string>', '', 'R.string.hello_world   // in Java']} />
          <${H3}>${t('An image and a text in code (book)', 'صورة ونص في الكود (من الكتاب)')}</${H3}>
          <${Code} lines=${['ImageView imageView = (ImageView)', ' findViewById(R.id.myimageview);', 'imageView.setImageResource(', ' R.drawable.myimage);', 'msgTextView.setText(', ' R.string.hello);']} />
          ${S('‡ One book example calls <code>R.layout.main_activity</code> for the file activity_main.xml. The name must equal the file name: <code>R.layout.activity_main</code>.', 'غلطة في الكتاب ‡: كاتب <code>R.layout.main_activity</code> لملف اسمه <code>activity_main.xml</code>. لازم نفس اسم الملف: <code>R.layout.activity_main</code>.')}`, 12),
        page(ex(mq('q-sdk', /goes over all the resources and stores their path/)), 12),

        page(html`
          <${H2}>${t('Logcat: the app\'s diary (book)', 'الـ Logcat: مذكرات البرنامج (كتاب)')}</${H2}>
          <${P}>${X('An app has <b>no terminal</b>, so <code>System.out.println</code> is not used. The <code>Log</code> class writes to the device\'s log, and you read it in the <b>Logcat</b> panel of Android Studio.', 'البرنامج <b>ملوش terminal</b>، فمش بنستخدم <code>System.out.println</code>. الـ class اللي اسمها <code>Log</code> بتكتب في سجل الجهاز، وإنت بتقراه من <b>Logcat</b> في Android Studio.')}</${P}>
          <${Code} lines=${['Log.d("MainActivity", "onStart");', '//    tag             message']} />
          ${S('Two Strings: a <b>tag</b> (usually the class name) and the <b>message</b>.', 'بتاخد اتنين Strings: الـ <b>tag</b> (غالبا اسم الـ class) والـ <b>message</b>.')}
          <${TB} cols="1fr 1fr 1fr" ltr=${true} rows=${[['Method', 'Level', 'Priority'], ['Log.v', 'verbose', '1, lowest'], ['Log.d', 'debug', '2'], ['Log.i', 'info', '3'], ['Log.w', 'warning', '4'], ['Log.e', 'error', '5, highest']]} />
          ${S('The levels help you filter.', 'المستويات بتساعدك تفلتر.')}`, 13),

        page(html`
          <${H2}>${t('Ask first (book)', 'استأذن الأول (كتاب)')}</${H2}>
          <${P}>${X('An app must <b>request permission</b> to access certain information or device capabilities, such as the camera. The user may <b>allow or deny</b> it, also later from Settings.', 'البرنامج لازم <b>يطلب permission</b> عشان يوصل لمعلومات معينة أو إمكانيات زي الكاميرا. والمستخدم <b>يوافق أو يرفض</b>، وممكن يغير رأيه بعدين من الـ Settings.')}</${P}>
          <${UL} items=${A ? ['لو رفض permission <b>أساسية</b>: اشرحله محتاجها ليه، وحط زرار يفتح الـ Settings.', 'لو <b>المستخدم هو اللي عمل الحركة بنفسه وقصده واضح</b>، مش محتاج رسالة permission: زي إنه ياخد صورة، أو يختار contact، أو يبدأ مكالمة أو رسالة.'] : ['A <b>critical</b> permission is denied? Explain why it is needed and offer a button to open Settings.', 'When the <b>user\'s own action shows clear intent</b>, no dialog is needed: taking a picture, selecting a contact, starting a call or text message.']} />
          <${Talk} who="cust">${X('You are a calculator. Why do you want my camera?', 'إنت برنامج آلة حاسبة. عايز الكاميرا بتاعتي ليه؟')}</${Talk}>`, 13),

        page(html`
          <${H2}>${t('The neighbour: iOS (book)', 'الجيران: iOS (كتاب)')}</${H2}>
          ${S('iOS has a life cycle too, but <b>two</b> of them: one for the <b>app</b> and one for each <b>view</b> (a screen, called ViewController). In Android the cycle belongs to the <b>activity</b>.', 'الـ iOS ليه life cycle كمان، بس <b>اتنين</b>: واحدة <b>للبرنامج</b> وواحدة لكل <b>view</b> (شاشة، واسمها ViewController). في Android الدورة بتاعة الـ <b>activity</b>.')}
          <${TB} cols="70px 1fr" ltr=${true} rows=${[['Android', 'iOS (app)'], ['onCreate', 'application: didFinishLaunching WithOptions: (the complete app)'], ['onPause', 'applicationWillResignActive:'], ['onStop', 'applicationDidEnter Background:']]} />
          ${S('The view methods, in order:', 'الـ methods بتاعة الـ view بالترتيب:')}
          <${OL} items=${A ? ['الـ <code>viewDidLoad</code>: مرة واحدة طول ما هي في الذاكرة', 'الـ <code>viewWillAppear</code>: كل مرة تظهر', 'الـ <code>viewWillDisappear</code>: هتختفي', 'الـ <code>viewDidUnload</code>: آخر فرصة تحفظ البيانات'] : ['<code>viewDidLoad</code>: once while it stays in memory', '<code>viewWillAppear</code>: every time it reappears', '<code>viewWillDisappear</code>', '<code>viewDidUnload</code>: last chance to preserve data']} />`, 13),

        page(html`
          <${Box} kind="exam" title="Final 2024/2025 (8 marks)">${Q('Show by figure only the relation among methods of activity lifecycle. Also, name and describe the killable state used to commit data changes.')}</${Box}>
          ${S('Draw first, then compare with "Now draw it yourself".', 'ارسم الأول، وبعدها قارن بصفحة "ارسمها إنت دلوقتي".')}
          <${Reveal} id="w1"><${OL} items=${A ? ['<b>الرسمة:</b> ست حالات بالسهمين الراجعين.', '<b>الحالة هي:</b> <code>onPause( )</code>.', '<b>معنى killable:</b> النظام يقدر ينهيها لما الذاكرة تقل جدا.', '<b>بتتنادى</b> لما النظام هيفتح activity تانية.', '<b>ليه هي؟</b> الوحيدة <b>المضمون</b> إنها تكمل قبل ما الـ process تتقتل، فبنكتب فيها البيانات.'] : ['<b>Figure:</b> the six states with both back arrows.', '<b>The state:</b> <code>onPause( )</code>.', '<b>Killable:</b> the system may terminate it when memory becomes critically low.', '<b>Called</b> when the system is about to start another activity.', '<b>Why this one:</b> the only one <b>guaranteed</b> to complete before the process is killed, so pending persistent data is written there.']} /></${Reveal}>
          <${Hand} red=${true}>${t('"figure only": no essay about the methods', 'قال رسمة بس: متكتبش مقال عن الـ methods')}</${Hand}>`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Box} kind="exam" title="Final 2023/2024, summer (8 marks)">${Q('Describe five states (methods) of an activity in Android. What is a killable state? What are the killable states of activity lifecycle on Android? Which state is the one used to save all before being killed and why?')}</${Box}>
          <${Reveal} id="w2"><${OL} items=${A ? ['الـ <b>onCreate:</b> أول ما تتعمل، وبنجهز الـ UI.', 'الـ <b>onStart:</b> قبل ما تبقى باينة.', 'الـ <b>onResume:</b> جاهزة للتعامل.', 'الـ <b>onPause:</b> هتفقد الـ focus، ولسه باينة.', 'الـ <b>onStop:</b> مبقتش باينة.'] : ['<b>onCreate:</b> first created; the UI is initialized.', '<b>onStart:</b> just before it becomes visible.', '<b>onResume:</b> ready for interaction.', '<b>onPause:</b> about to lose focus; stays visible.', '<b>onStop:</b> no longer visible.']} />
            <${Gap} />${S('Any five of the seven are enough. Then the three lines: <b>definition</b>, <b>onPause, onStop, onDestroy</b>, and <b>onPause</b> because it is the only one guaranteed to complete.', 'أي خمسة من السبعة كفاية. وبعدهم التلات سطور: <b>التعريف</b>، و<b>التلات أسماء</b> (onPause و onStop و onDestroy)، و<b>ليه onPause</b>: الوحيدة المضمونة.')}</${Reveal}>
          ${S('Both revision sheets ask the same two essays.', 'الشيتين فيهم نفس المقالين دول.')}`, t('Exam corner', 'ركن الامتحان')),

        page(html`
          <${Bullets} items=${A ? ['الـ activity: شاشة واحدة ومعاها كود Java، ومفيش main.', 'السبعة: onCreate و onStart و onResume و onPause و onStop و onRestart و onDestroy.', 'الـ onCreate أول واحدة، وإجباري، والوحيدة اللي بتاخد Bundle.', 'الـ Paused لسه باينة، والـ Stopped مستخبية.', 'الـ killable: onPause و onStop و onDestroy. والحفظ في onPause.', 'زرار Home بيوقفها، وزرار Back بيقفلها.', 'بعد القتل نبدأ من onCreate.', 'كل activity لازم تتسجل في الـ manifest.', 'الملف R.java بيتعمل لوحده، فمتعدلش فيه.'] : ['Activity: a single screen with supporting Java code. No main.', 'The seven: onCreate, onStart, onResume, onPause, onStop, onRestart, onDestroy.', 'onCreate: first, mandatory, the only one with a Bundle.', 'Paused is still visible. Stopped is hidden.', 'Killable: onPause, onStop, onDestroy. Save in onPause.', 'Home stops the activity, Back ends it.', 'After a kill it starts from onCreate.', 'Every activity is declared in the manifest.', 'R.java is generated: never edit it.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You know its seven lives', 'عرفت أرواحها السبعة')}</${H1}>
            <${P}>${t('Next chapter: what we put on the screen. Views, layouts and MVC.', 'الفصل الجاي: هنحط إيه على الشاشة. الـ views والـ layouts والـ MVC.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, t('The end', 'النهاية'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
