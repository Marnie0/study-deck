// Head First chapter for Mobile Application Development Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Content providers (definition, uses, core components, the exam figure, resolver, CursorLoader, the four steps of a query, query( ) against SQL, provider vs resolver),
// then the book's SQLite and internet chapters. Every fact comes from the lecture's notes (‡ = true, but not on the slides, or a corrected slip).
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob8')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob8';
    s.textContent = `
.hfb .hf-code, .hfb .hf-mob8-tb, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-mob8-c .hf-code{ font-size:13px; line-height:1.38; padding:6px 9px; } .hfb .hf-mob8-c .hf-code > div{ min-height:1.38em; }
.hfb .hf-mob8-snug .hf-mcq pre{ font-size:12px; line-height:1.3; padding:5px 9px; margin:4px 0; }
.hfb .hf-mob8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; } .hfb .hf-mob8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob8-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); } .hf-ar .hf-mob8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob8-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-mcq code{ overflow-wrap:anywhere; white-space:normal; }
.hfb .hf-mob8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob8-two.one{ grid-template-columns:1fr; } .hfb .hf-mob8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 9px; background:var(--paper); min-width:0; }
.hfb .hf-mob8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--hf-k); } .hfb .hf-mob8-two p{ margin:0; font-size:13.5px; line-height:1.36; color:var(--ink); } .hf-ar .hf-mob8-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; } .hfb .hf-mob8-two code{ font-family:var(--mono); font-size:.9em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob8-ol{ display:grid; gap:6px; margin:0; padding:0; list-style:none; } .hfb .hf-mob8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); }
.hfb .hf-mob8-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob8-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.54; } .hf-ar .hf-mob8-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob8-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob8-tf{ display:grid; gap:12px; direction:ltr; text-align:left; } .hfb .hf-mob8-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:9px; }
.hfb .hf-mob8-tf .r p{ margin:0; font:600 14px/1.34 var(--body); color:var(--ink); } .hfb .hf-mob8-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob8-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob8-tf button{ width:40px; height:36px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob8-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob8-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob8-why{ margin:9px 0 0; min-height:66px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob8-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob8-q{ margin:0; direction:ltr; text-align:left; font:600 14.5px/1.38 var(--body); color:var(--ink); }
.hfb .hf-mob8-bld{ display:grid; justify-items:center; direction:ltr; } .hfb .hf-mob8-bld > b{ box-sizing:border-box; width:200px; border:1.8px solid var(--hf-line); border-radius:7px; background:var(--paper); padding:4px 8px; font:700 14px/1.2 var(--body); text-align:center; color:var(--ink); } .hfb .hf-mob8-bld > b.e{ border-style:dashed; color:var(--graphite); } .hfb .hf-mob8-bld > b.cy{ border-radius:50% / 14px; } .hfb .hf-mob8-bld > span{ font:800 14px/1.05 var(--body); color:var(--hf-k); }
.hfb .hf-mob8-pool{ display:flex; flex-wrap:wrap; gap:6px; direction:ltr; justify-content:center; margin-top:9px; } .hfb .hf-mob8-pool button{ font:700 13.5px/1.2 var(--body); padding:7px 10px; min-height:34px; border-radius:7px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob8-pool button:disabled{ opacity:.3; cursor:default; }
.hfb .hf-mob8-er{ display:grid; gap:4px; direction:ltr; } .hfb .hf-mob8-er button{ display:block; width:100%; text-align:left; font:500 13px/1.34 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.4px solid var(--hf-grey2); border-left-width:4px; border-radius:5px; padding:3px 7px; min-height:26px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob8-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-mob8-er button.no{ opacity:.6; border-color:var(--graphite); }
.hfb .hf-mob8-apps{ display:grid; grid-template-columns:1fr 34px 1fr; align-items:center; direction:ltr; text-align:center; } .hfb .hf-mob8-apps > div{ border:2.5px solid var(--hf-line); border-radius:15px; background:var(--paper); overflow:hidden; font:600 13px/1.4 var(--body); color:var(--ink); padding-bottom:6px; } .hfb .hf-mob8-apps > div > b{ display:block; background:var(--hf-line); color:var(--paper); font:700 13px/1 var(--body); padding:6px 4px; margin-bottom:4px; } .hfb .hf-mob8-apps > span{ font:800 22px/1 var(--body); color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // the doctors' True / False questions: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob8-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob8-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // draw the exam figure yourself: tap the five boxes from the user interface down to the data
  const ORDER = ['Activity or Fragment', 'CursorLoader', 'ContentResolver', 'ContentProvider', 'Data storage'], POOL = [2, 4, 0, 3, 1];
  const HINT = [['Who needs the data? Start with the screen.', 'مين اللي محتاج البيانات؟ ابدأ بالشاشة.'], ['The screen first calls the one that works in the background.', 'الشاشة بتنادي الأول على اللي بيشتغل في الخلفية.'], ['Before the provider somebody must read the authority.', 'قبل الـ provider لازم حد يقرا الـ authority.'], ['Only one box may touch the storage.', 'مربع واحد بس مسموح له يلمس التخزين.'], ['The data itself is last.', 'البيانات نفسها في الآخر.']];
  function Build({ id }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0), [bad, setBad] = H.K.useSlot(id + ':b', false), done = n === ORDER.length;
    return html`<div className="hf-in"><div className="hf-mob8-bld">${ORDER.map((x, j) => html`<${React.Fragment} key=${j}>${j > 0 && html`<span>↕</span>`}<b className=${j >= n ? 'e' : j === 4 ? 'cy' : ''}>${j < n ? x : j + 1}</b></${React.Fragment}>`)}</div>
      <div className="hf-mob8-pool">${POOL.map(j => html`<button key=${j} disabled=${j < n} onClick=${() => { if (j === n) { setN(n + 1); setBad(false); } else setBad(true); }}>${ORDER[j]}</button>`)}</div>
      <p className="hf-mob8-why" style=${{ minHeight: '44px' }} dir=${ar ? 'rtl' : 'ltr'}>${done ? (ar ? 'تمام. في الامتحان ارسم التخزين أسطوانة على يمين الـ ContentProvider.' : 'Right. In the exam draw the storage as a cylinder to the right of ContentProvider.') : bad ? HINT[n][ar ? 1 : 0] : ar ? `اختار المربع رقم ${n + 1} من فوق.` : `Tap box number ${n + 1} from the top.`}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" disabled=${!n} onClick=${() => { setN(0); setBad(false); }}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-mob8-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-mob8-why" dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  H.chapters.mob[8] = {
    title: 'Content Providers and App Data', kicker: 'Chapter 8', run: 'content providers, app data',
    ar: { title: 'الـ content providers وبيانات التطبيق', kicker: 'الفصل 8', run: 'الـ content providers والبيانات' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 8), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[8]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => html`<div className="hf-mob8-snug">${ask(id, re, false)}</div>`, PQ = t('Practice question', 'سؤال تدريب');
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob8-q">${T(s)}</p>`;
      const OL = ({ items }) => html`<ol className="hf-mob8-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + 1}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob8-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Cards = ({ items, one }) => html`<div className=${'hf-mob8-two hf-in' + (one ? ' one' : '')}>${items.map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const Code = ({ lines }) => html`<div className="hf-mob8-c"><${K.Code} lines=${lines} /></div>`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('A new messaging app shows <b>your own contacts</b> one second after you install it. You never typed them there, and it cannot open the files of the Contacts app. Who gave them?', 'نزلت تطبيق شات جديد، وبعد ثانية لقيته عارض <b>الأسماء اللي عندك</b>. إنت ماكتبتهاش فيه، وهو مايقدرش يفتح ملفات تطبيق الـ Contacts. مين اللي اداهاله؟')}</${Box}>
          <${Reveal} id="b0">${S('A <b>content provider</b>. The Contacts app has one, and the other app asked it politely, with your permission.', 'ده الـ <b>content provider</b>. تطبيق الـ Contacts عنده واحد، والتطبيق التاني طلب منه بالأدب وبإذنك.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Draw the figure on paper</b> when we get there. The final asked for the drawing itself.', '<b>ارسم الرسمة على ورقة</b> لما نوصلها. الفاينل طلب الرسم نفسه.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or a slip that we corrected.', 'معلومة صح بس مش في السلايدات، أو غلطة صلحناها.')}</span></div>
          </div>
          ${S('We write <code>query( )</code> with a space inside the brackets only to make it easy to read.', 'المسافة جوه القوس في <code>query( )</code> عشان القراية بس.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">8</span><span className="t">${t('share data without giving away the keys', 'شارك بياناتك من غير ما تدي المفتاح')}</span></div></div>
          <${H1}>${t('Ask the provider', 'اسأل الـ provider')}</${H1}>
          <${Talk} who="dev">${X('I need the phone number of Mona. Can I just open your database file?', 'محتاج رقم Mona. ينفع أفتح ملف الـ database بتاعك؟')}</${Talk}>
          <${Talk} who="table" flip=${true}>${X('No. My file is private. Send your question to my <b>content provider</b>, and bring your permission.', 'لأ، الملف ده خاص بيا. ابعت سؤالك للـ <b>content provider</b> بتاعي، وهات معاك الإذن.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('An essay in each of the last two finals: the <b>core components</b> (8 marks, 2024/25) and the <b>figure</b> (6 marks, 2025/26), plus MCQ and True or False.', 'سؤال مقالي في كل فاينل من آخر اتنين: <b>المكونات</b> بـ 8 درجات في <bdi dir="ltr">2024/25</bdi>، و <b>الرسمة</b> بـ 6 درجات في <bdi dir="ltr">2025/26</bdi>، غير الاختياري والصح والغلط.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('What is a content provider?', 'يعني إيه content provider؟')}</${H2}>
          <${Def}>${X('A component in Android that <b>manages access to a structured set of data</b>. It <b>encapsulates</b> the data and provides mechanisms for defining <b>data security</b>.', 'هو component في Android <b>بيدير الوصول لبيانات منظمة</b>. <b>بيغلف</b> البيانات وبيدينا طرق نحدد بيها <b>الـ security</b> بتاعتها.')}</${Def}>
          <div className="hf-mob8-apps hf-in"><div><b>Your app</b>needs Mona's<br/>number</div><span>⇄</span><div><b>Contacts app</b>content<br/>provider + data</div></div>
          <${UL} items=${A ? ['بيخلي التطبيقات <b>تشارك بياناتها</b> بشكل <b>آمن وموحد</b>.', 'بيشتغل كـ <b>واجهة</b> لبيانات متخزنة في أماكن مختلفة: <b>database أو file أو cloud</b>.', 'اللي بيطلب <b>مش محتاج يعرف</b> البيانات موجودة فين.'] : ['It lets applications <b>share data</b> with other applications in a <b>secure and consistent</b> manner.', 'It is an <b>interface to data stored in different locations</b>: database, file, cloud.', 'The app that asks <b>does not need to know</b> where the data really is.']} />`, 0),

        page(html`
          <${H2}>${t('Three that are already in your phone', 'تلاتة موجودين في موبايلك أصلا')}</${H2}>
          ${S('Android has <b>built-in content providers</b>: <b>Contacts, Media Storage and Calendar</b>.', 'فيه في Android <b>providers جاهزة</b>: الـ <b>Contacts والـ Media Storage والـ Calendar</b>.')}
          <${Box} kind="watch">${S('A final called contacts and calendars "built-in <b>services</b>". They are <b>providers</b>: shared data, not long work in the background.', 'فيه فاينل سمى الـ contacts والـ calendars <b>services</b>. لأ، دول <b>providers</b>: بيانات متشاركة، مش شغل طويل في الخلفية.')}</${Box}>
          <${H3}>${t('Provider or database?', 'ده provider ولا database؟')}</${H3}>
          <${Cards} items=${A ? [['SQLite', '<b>بتخزن</b> الصفوف. دي الـ database الجاهزة.'], ['Content provider', '<b>بيدير</b> مين يوصل للصفوف وإزاي.']] : [['SQLite', '<b>Stores</b> the rows. It is the built-in database.'], ['Content provider', '<b>Manages</b> who can reach them, and how.']]} />
          <${Hand}>${t('The revision sheet asks about both!', 'شيت المراجعة سأل عن الاتنين!')}</${Hand}>`, 0),

        page(html`<${Box} kind="exam">${mq('q-db', /built in database of Android/)}${mq('q-share', /manages data sending/)}</${Box}>`, 0),
        page(html`<${Box} kind="exam">${mq('q-issues', /handles issues of managing databases/)}</${Box}>
          <${Hand}>${t('activity = a screen, service = long work, receiver = hears broadcasts', 'الـ activity شاشة، والـ service شغل طويل، والـ receiver بيسمع broadcasts')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('Who uses it?', 'مين بيستخدمه؟')}</${H2}>
          ${S('Primarily <b>other applications</b>, through a <b>provider client object</b>. Together, providers and provider clients offer a consistent, standard interface to data that also handles <b>interprocess communication</b> and <b>secure data access</b>.', 'أساسا <b>التطبيقات التانية</b>، عن طريق <b>provider client object</b>. الاتنين مع بعض بيدوا واجهة موحدة، وبيتعاملوا كمان مع <b>التواصل بين الـ processes</b> و <b>الوصول الآمن</b>.')}
          <${H3}>${t('Two scenarios', 'حالتين للشغل معاه')}</${H3}>
          <${Cards} one=${true} items=${A ? [['(a) نوصل لواحد موجود', 'نكتب كود يوصل لـ <b>provider موجود في تطبيق تاني</b>، زي الـ contact list والـ calendar.'], ['(b) نعمل واحد جديد', 'نعمل provider في تطبيقنا عشان <b>نشارك بياناتنا</b>، زي آخر بيانات الطقس أو الـ to do list.']] : [['(a) Access an existing one', 'Write code that accesses a <b>provider in another application</b>, such as the contact list and calendar.'], ['(b) Create a new one', 'Make a provider in your application to <b>share your data</b>, such as the latest weather data or your to do list.']]} />`, 1),

        page(html`
          <${H2}>${t('Five jobs it coordinates', 'خمس حاجات بينسقها')}</${H2}>
          ${S('A provider coordinates access to the <b>data storage layer</b> for:', 'الـ provider بينسق الوصول <b>لطبقة التخزين</b> عشان:')}
          <${OL} items=${A ? ['<b>مشاركة</b> بيانات تطبيقك مع تطبيقات تانية', 'إرسال بيانات لـ <b>widget</b>', 'اقتراحات <b>بحث</b> خاصة بتطبيقك عن طريق الـ search framework', '<b>مزامنة</b> بيانات التطبيق مع السيرفر', 'تحميل البيانات في <b>الـ UI</b> باستخدام CursorLoader'] : ['<b>Sharing access</b> to your application data with other applications', 'Sending data to a <b>widget</b>', 'Returning custom <b>search suggestions</b> through the search framework', '<b>Synchronizing</b> application data with your server', 'Loading data in <b>your UI</b> using a CursorLoader']} />
          <${Box} kind="grey">${S('Memory trick, ours: share, widget, search, sync, UI. <b>Three are for users to see</b> (widget, search, UI), <b>two are for others to have</b> (apps, server).', 'طريقة حفظ من عندنا: <b>تلاتة المستخدم بيشوفهم</b> (الـ widget والبحث والـ UI)، و <b>اتنين بيروحوا لحد تاني</b> (التطبيقات والسيرفر).')}</${Box}>`, 1),

        page(html`
          <${H2}>${t('The names on the older slides', 'الأسماء اللي في السلايدات الأقدم')}</${H2}>
          ${S('Their figure puts <b>ContentProvider in the middle</b>, with two-way arrows to: AbstractThreadedSyncAdapter, CursorLoader, other applications, widgets, search and the data storages.', 'الرسمة هناك فيها الـ <b>ContentProvider في النص</b>، وأسهم رايحة جاية للـ sync adapter والـ CursorLoader والتطبيقات التانية والـ widgets والبحث والتخزين.')}
          <${Box} kind="pencil"><${Match} id="m-cls" left=${['CursorLoader', 'AbstractThreaded<wbr>SyncAdapter', 'SearchRecent<wbr>Suggestions<wbr>Provider', 'ContentProvider']} right=${A ? ['المزامنة مع السيرفر', 'في نص الرسمة', 'تحميل البيانات في الـ UI', 'اقتراحات البحث']  : ['synchronizing with a server', 'the middle of the figure', 'loading data in the UI', 'search suggestions']} answer=${[2, 0, 3, 1]} /></${Box}>`, 1),

        page(html`
          <${H2}>${t('It shows tables', 'بيعرض جداول')}</${H2}>
          ${S('Older slides: a provider manages access to a <b>central repository of data</b>. It is part of an Android application, which often has its own UI. To external applications it presents the data as <b>one or more tables</b>, like the tables of a relational database.', 'من السلايدات الأقدم: الـ provider بيدير <b>مخزن بيانات مركزي</b>، وهو جزء من تطبيق غالبا ليه UI خاصة بيه. وبيعرض البيانات للتطبيقات التانية على شكل <b>جدول أو أكتر</b>، زي الـ relational database.')}
          <${Box} kind="exam">${tf('tf-1', [/Contacts and calendars/, /presents data to external/])}</${Box}>`, 1),

        page(html`
          <${H2}>${t('Three core components', 'تلات مكونات أساسية')}</${H2}>
          <${Cards} one=${true} items=${A ? [['1. ContentProvider', 'ده الـ <b>server side</b> اللي <b>بيرد على طلبات البيانات</b>، وهو الـ <b>base class اللي بنعمل منه extends</b> عشان نكتب provider بتاعنا.'], ['2. ContentResolver', 'ده الـ <b>client-side API</b> اللي بنوصل بيه للبيانات، وبيكلم الـ provider <b>كـ client</b>.'], ['3. Content URI', 'اختصار Uniform Resource Identifier، وده <b>بيحدد البيانات جوه الـ provider</b>. فيه الـ authority ومسار البيانات.']] : [['1. ContentProvider', '<b>Server-side</b> component that <b>handles data requests</b>. It is the <b>base class that you extend</b> to create your own content provider.'], ['2. ContentResolver', '<b>Client-side API</b> to access data from a content provider. It communicates with the provider <b>as a client</b>.'], ['3. Content URI', 'A Uniform Resource Identifier that <b>identifies data in a provider</b>. It includes the authority and the data path.']]} />
          <${Hand} red=${true}>${t('Server, client, address.', 'سيرفر، و client، وعنوان.')}</${Hand}>`, 2),

        page(html`
          <${H2}>${t('Reading the address', 'إزاي تقرا العنوان')}</${H2}>
          <${Code} lines=${['content://<authority>/<path>/<id>', '', 'content://com.example.app.provider', '         /users/1']} />
          <${TB} cols="76px 1fr" rows=${A ? [['الجزء', 'معناه'], ['authority', 'الاسم <b>الفريد</b> للـ provider، وغالبا اسم الـ package'], ['path', 'الجدول أو الـ dataset، وهنا <code>users</code>'], ['id', 'صف معين، وهو <b>اختياري</b>، وهنا <code>1</code>']] : [['Part', 'Meaning'], ['authority', '<b>Unique name</b> of the content provider (usually the package name)'], ['path', 'Table or dataset. Here <code>users</code>'], ['id', 'Specific row, <b>optional</b>. Here <code>1</code>']]} />
          ${S('So this is <b>row 1 of the table users</b>. Without <code>/1</code> the URI means the whole table.', 'يعني ده <b>الصف رقم 1 في جدول users</b>. ولو شلنا الرقم يبقى الجدول كله.')}`, 2),

        page(html`<${Fig} name="mo-8-uri" head=${t('Change the end of the URI', 'غير آخر الـ URI وشوف')} />`, 2),

        page(html`<${Box} kind="pencil" title=${PQ}>${pq('p-users', /what is users\?/)}</${Box}>`, 2),
        page(html`<${Box} kind="exam">${mq('q-server', /handles data requests/)}${mq('q-uri', /identifies data in this provider/)}</${Box}>`, 2),

        page(html`
          <${Box} kind="exam" title="Exam 2024/25 (8 marks)">${Q('Describe core components of content providers.')}</${Box}>
          ${S('Say the three names and one job for each. Then open the answer.', 'قول التلات أسماء ووظيفة كل واحد، وبعدها افتح الإجابة.')}
          <${Reveal} id="w-core"><div style=${{ display: 'grid', gap: '8px' }}>
          ${Q('<b>1. ContentProvider</b>: the server-side component that handles data requests. It is the base class that you extend to create your own content provider.')}
          ${Q('<b>2. ContentResolver</b>: the client-side API to access data from a content provider. It communicates with the provider as a client.')}
          ${Q('<b>3. Content URI</b>: a Uniform Resource Identifier that identifies data in a provider. Authority = unique name of the provider (usually the package name), path = table or dataset, id = specific row (optional).')}
          <${Code} lines=${['content://<authority>/<path>/<id>', 'content://com.example.app.provider', '         /users/1']} /></div></${Reveal}>`, 2),

        page(html`<${Fig} name="mo-8-figure" head=${t('The figure the final asked for', 'الرسمة اللي الفاينل طلبها')} />`, 3),

        page(html`
          <${H2}>${t('Now build it yourself', 'دلوقتي ركبها إنت')}</${H2}>
          <${Build} id="build" />`, 3),

        page(html`
          <${Box} kind="exam" title="Exam 2025/26 (6 marks)">${Q('Describe and draw a figure of interaction between content provider, other classes and storage.')}</${Box}>
          <${H3}>${t('How to draw it', 'إزاي ترسمها')}</${H3}>
          <${UL} items=${A ? ['أول <b>أربع مربعات</b> تحت بعض.', 'والـ <b>Data storage</b> أسطوانة على <b>يمين</b> الـ ContentProvider.', 'كل الأسهم <b>رايحة جاية</b>: الطلب يروح والنتيجة ترجع من نفس الطريق.'] : ['The first <b>four boxes</b> one above the other.', '<b>Data storage</b> is a cylinder to the <b>right</b> of ContentProvider.', 'Every arrow is <b>two-way</b>: the request goes one way, the result returns the same way.']} />
          <${Code} lines=${['Activity or Fragment', '        ↕', '   CursorLoader', '        ↕', '  ContentResolver', '        ↕', '  ContentProvider  ↔  (Data storage)']} />
          <${Hand}>${t('UI, Loader, Resolver, Provider, Storage', 'الشاشة ثم Loader ثم Resolver ثم Provider ثم التخزين')}</${Hand}>`, 3),

        page(html`
          <${H3}>${t('And describe it: five sentences', 'والشرح: خمس جمل')}</${H3}>
          <${OL} items=${A ? ['الـ <b>Activity أو Fragment</b> محتاجة بيانات، فبتنادي CursorLoader.', 'الـ <b>CursorLoader</b> بيشغل الـ query في الخلفية (asynchronous).', 'الـ <b>ContentResolver</b> بيقرا الـ authority من الـ URI ويوجه الطلب للـ provider الصح.', 'الـ <b>ContentProvider</b> بينفذ الـ query على التخزين.', 'الـ <b>Data storage</b> (database أو file) بيدي الصفوف، وترجع للـ UI على شكل <b>Cursor</b>.'] : ['The <b>Activity or Fragment</b> needs data and calls a CursorLoader.', 'The <b>CursorLoader</b> runs the query asynchronously in the background.', 'The <b>ContentResolver</b> reads the authority of the URI and directs the request to the right provider.', 'The <b>ContentProvider</b> performs the query on the storage.', 'The <b>Data storage</b> (database, file) gives the rows, which go back to the UI as a <b>Cursor</b>.']} />
          <${Box} kind="watch">${S('Do not draw an arrow from the activity to the provider or to the storage. The UI <b>never touches them directly</b>.', 'ماترسمش سهم من الـ activity للـ provider أو للتخزين. الـ UI <b>عمرها ما بتلمسهم مباشرة</b>.')}</${Box}>`, 3),

        page(html`
          <${H2}>${t('One resolver for the whole app', 'واحد resolver للتطبيق كله')}</${H2}>
          <${Def}>${X('The Content Resolver is the <b>single, global instance in your application</b> that provides access to <b>your (and other applications\') content providers</b>.', 'الـ Content Resolver هو <b>instance واحدة على مستوى التطبيق</b> بتوصلك للـ <b>content providers بتاعتك وبتاعة التطبيقات التانية</b>.')}</${Def}>
          <${OL} items=${A ? ['<b>بيستقبل</b> الطلبات من الـ clients.', '<b>بيوجه</b> كل طلب للـ provider صاحب الـ <b>authority</b>، وهي الاسم الفريد اللي بيقول مين صاحبه.', 'عشان يعمل كده <b>محتفظ بـ mapping من الـ authorities للـ providers</b>.'] : ['It <b>accepts requests</b> from clients.', 'It <b>resolves</b> them: it directs each one to the provider with a distinct <b>authority</b>, the unique identifier that tells which app owns it.', 'To do this it <b>stores a mapping from authorities to content providers</b>.']} />
          ${S('This design is a <b>simple and secure</b> means of accessing other applications\' providers.', 'والتصميم ده طريقة <b>بسيطة وآمنة</b> للوصول لـ providers التطبيقات التانية.')}`, 4),

        page(html`<${Box} kind="exam">${mq('q-map', /stores mapping from authorities/)}</${Box}>
          <${Hand}>${t('A resolver resolves: name in, provider out', 'تشبيه من عندنا: زي دليل التليفونات، اسم يدخل و provider يطلع')}</${Hand}>`, 4),

        page(html`
          <${Interview} title=${t('The ContentResolver speaks', 'حوار مع الـ ContentResolver')} sub=${t('This week: the busiest instance in your app', 'ضيف الأسبوع: أكتر instance مشغولة في التطبيق')} lines=${A ? [['إحنا', 'إنت عارف كل provider مكتوب إزاي؟'], ['هو', 'لأ، <b>ولا محتاج أعرف</b>. مع كل method بيوصلني <b>URI</b> بيقول أكلم مين.'], ['إحنا', 'طب والـ provider بيضيف إيه؟'], ['هو', 'تلات حاجات: <b>بيخبي</b> مصدر البيانات زي SQLite، و <b>بيأمنها</b> بـ read/write permissions، وبيدي <b>واجهة موحدة</b> توصل بيانات في process بكود شغال في process تاني.'], ['إحنا', 'وبتوصل لتطبيقات تانية؟'], ['هو', 'أيوه، بتاعتك وبتاعة غيرك. بس <b>content providers</b> مش activities!']] : [['We', 'Do you know how each provider is implemented?'], ['He', 'No, <b>nor do I need to</b>. Each method is passed a <b>URI</b> that says which provider to talk to.'], ['We', 'So what does the provider add?'], ['He', 'Three things: an <b>abstraction</b> from the data source, such as a SQLite database; <b>data security</b>, by enforcing read/write permissions; and a <b>standard interface</b> that connects data in one process with code running in another.'], ['We', 'And you reach other apps too?'], ['He', 'Yours and theirs. But <b>content providers</b>, not activities!']]} />`, 4),

        page(html`
          <${H2}>${t('CRUD has four real names', 'الـ CRUD ليها أربع أسماء')}</${H2}>
          ${S('The resolver has the CRUD methods. They correspond to the <b>abstract methods</b> of the ContentProvider class.', 'الـ resolver جواه methods الـ CRUD، وهي بتقابل الـ <b>abstract methods</b> في الـ ContentProvider.')}
          <${Box} kind="pencil"><${Match} id="m-crud" left=${['Create', 'Read', 'Update', 'Delete']} right=${['delete( )', 'query( )', 'insert( )', 'update( )']} answer=${[2, 1, 3, 0]} /></${Box}>
          <${Box} kind="watch">${S('Create is <code>insert( )</code> and read is <code>query( )</code>. There is no create( ) or read( ).', 'الـ create اسمها <code>insert( )</code> والـ read اسمها <code>query( )</code>. مفيش create( )‎ ولا read( )‎.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('Ask, but do not freeze', 'اسأل، بس ماتوقفش الشاشة')}</${H2}>
          ${S('Older slides: use the <b>ContentResolver object in your application\'s context</b> to communicate with the provider as a client. The provider receives the request, performs it and returns the result.', 'من السلايدات الأقدم: استخدم الـ <b>ContentResolver اللي في الـ context</b> عشان تكلم الـ provider كـ client. وهو يستقبل الطلب وينفذه ويرجع النتيجة.')}
          <${Box} kind="grey">${S('<b>The common pattern from the UI:</b> a <b>CursorLoader</b> runs an <b>asynchronous query in the background</b>. The activity calls the CursorLoader, which gets the provider <b>using the ContentResolver</b>.', '<b>الطريقة المشهورة من الـ UI:</b> الـ <b>CursorLoader</b> يشغل <b>query في الخلفية</b>. الـ activity بتنادي عليه، وهو يوصل للـ provider <b>عن طريق الـ ContentResolver</b>.')}</${Box}>
          ${S('<b>Why?</b> The UI <b>continues to be available to the user while the query is running</b>.', '<b>ليه؟</b> عشان الشاشة <b>تفضل متاحة للمستخدم والـ query شغالة</b>.')}
          ${S('Current Android replaces the loaders with ViewModel and LiveData ‡. The course and its exams still use CursorLoader.', 'في Android الحديث البديل هو ViewModel و LiveData ‡، بس المنهج والامتحان لسه على CursorLoader.')}`, 5),

        page(html`<${Fig} name="mo-8-loader" head=${t('Four seconds, one tap a second', 'أربع ثواني وضغطة كل ثانية')} />`, 5),

        page(html`<${Box} kind="exam">${tf('tf-2', [/provides access to activities/, /^Cursor Loader is a class/])}</${Box}>
          <${Box} kind="watch">${S('The first sentence is the slide with <b>one word changed</b>. Read True or False sentences to the last word.', 'الجملة الأولى هي جملة السلايد و <b>كلمة واحدة متغيرة</b>. اقرا جمل الصح والغلط لآخر كلمة.')}</${Box}>`, 5),

        page(html`
          <${H2}>${t('A query is made. Then what?', 'عملنا query. وبعدين؟')}</${H2}>
          <${OL} items=${A ? ['بننادي <code>getContentResolver( )<wbr>.query(...)</code>. دي method الـ <b>Content Resolver</b>، <b>مش</b> الـ ContentProvider.', 'الـ resolver <b>بيقرا الـ URI ويطلع منه الـ authority</b>.', 'الـ resolver <b>بيوجه الطلب للـ provider المسجل بالـ authority دي</b>، وبينادي query بتاعته.', 'الـ provider بينفذ، و <b>يرجع Cursor</b> أو يحصل <b>exception</b>.'] : ['<code>getContentResolver( )<wbr>.query(...)</code> is called. It invokes the <b>Content Resolver\'s</b> query method, <b>not</b> the ContentProvider\'s.', 'The resolver <b>parses the URI argument and extracts its authority</b>.', 'The resolver <b>directs the request to the content provider registered with that unique authority</b>, by calling its query method.', 'The provider performs the query and a <b>Cursor is returned</b>, or an <b>exception is thrown</b>.']} />
          <${Box} kind="watch">${S('The slide writes every parameter as String. The projection and selectionArgs are <b>arrays</b>: <code>String[]</code> ‡.', 'السلايد كاتب كل الـ parameters على إنها String. والصح إن الـ projection والـ selectionArgs <b>arrays</b>: <code>String[]</code> ‡.')}</${Box}>`, 6),

        page(html`<${Fig} name="mo-8-route" head=${t('Then try a wrong name', 'وبعدها جرب اسم غلط')} />`, 6),

        page(html`
          <${H2}>${t('The query, in code', 'الـ query في الكود')}</${H2}>
          <${Code} lines=${['Uri CONTENT_URI = Uri.parse(', '  "content://com.example.myprovider"', '  + "/items");', 'String[] projection =', '    {"_id", "name", "price"};', 'String selectionClause = "price > ?";', 'String[] selectionArgs = {"50"};', 'String sortOrder = "name ASC";', '', 'Cursor cursor =', '  getContentResolver().query(', '    CONTENT_URI,     // the URI', '    projection,      // columns', '    selectionClause, // criteria', '    selectionArgs,   // values of ?', '    sortOrder);      // order']} />
          ${S('The 2025 slide passes only <b>four</b> arguments: it forgets <code>selectionArgs</code>, so it does not compile. The older slide has all <b>five</b> ‡. Its comment "Queries the UserDictionary" is also a leftover of the older slide.', 'سلايد <bdi dir="ltr">2025</bdi> باعت <b>أربعة</b> بس ونسي <code>selectionArgs</code>، فمش هيعمل compile. السلايد الأقدم فيه <b>الخمسة</b> ‡. وكمان الـ comment اللي بيقول UserDictionary باقي من السلايد الأقدم.')}`, 7),

        page(html`
          <${H2}>${t('You already know this: it is SELECT', 'إنت عارف ده: دي SELECT')}</${H2}>
          <${TB} cols="96px 1fr" rows=${A ? [['في query( )‎', 'في الـ SQL'], ['Uri', '<code>FROM table_name</code>'], ['projection', 'الأعمدة <code>col, col, ...</code> وهي array'], ['selection', '<code>WHERE col = value</code>'], ['selection Args', 'مالهاش مقابل بالظبط، قيمها <b>بتيجي مكان علامات ?</b> بالترتيب'], ['sortOrder', '<code>ORDER BY col, col, ...</code>']] : [['query( )', 'SELECT'], ['Uri', '<code>FROM table_name</code>'], ['projection', '<code>col, col, ...</code> an array of the columns included for each row'], ['selection', '<code>WHERE col = value</code>'], ['selection Args', 'No exact equivalent. The values <b>replace the ? placeholders</b>, in order'], ['sortOrder', '<code>ORDER BY col, col, ...</code>']]} />
          ${S('The result is a <b>Cursor</b>. Pass <code>null</code> for: all columns, all rows, or the default order ‡.', 'والنتيجة <b>Cursor</b>. ولو بعت <code>null</code>: كل الأعمدة، أو كل الصفوف، أو الترتيب العادي ‡.')}
          <${Box} kind="relax">${S('Prefer <code>?</code> to joining user text into the selection: it is safer against <b>SQL injection</b> ‡.', 'استخدم <code>?</code> أحسن ما تلزق كلام المستخدم في الشرط: أأمن ضد <b>SQL injection</b> ‡.')}</${Box}>`, 7),

        page(html`<${Fig} name="mo-8-query" head=${t('Prices above 50: why is Cup out?', 'الأسعار فوق 50: ليه الـ Cup برة؟')} />`, 7),

        page(html`
          <${Box} kind="pencil">${S('Turn this SQL into the five arguments of <code>query( )</code>:', 'حول الـ SQL دي لخمس arguments في <code>query( )</code>:')}
            <${Code} lines=${['SELECT title FROM books', 'WHERE year = 2025', 'ORDER BY title ASC']} />
            <${Match} id="m-sql" left=${['Uri', 'projection', 'selection', 'selectionArgs', 'sortOrder']} right=${['{"2025"}', '"title ASC"', '…/books', '"year = ?"', '{"title"}']} answer=${[2, 4, 3, 0, 1]} /></${Box}>`, 7),
        page(html`<${Box} kind="pencil" title=${PQ}>${pq('p-gte', /What names does this query return/)}</${Box}>`, 7),

        page(html`
          <${Fireside} sub=${t('Tonight: the ContentProvider and the ContentResolver', 'الليلة: الـ ContentProvider والـ ContentResolver')} />
          <${Chat} names=${['Provider', 'Resolver']} lines=${A ? [[0, 'أنا <b>السيرفر</b>. البيانات عندي وأنا اللي برد.'], [1, 'وأنا <b>الـ client</b>. من غيري محدش يعرف عنوانك.'], [0, 'أنا اللي <b>بعرف</b> query و insert و update و delete.'], [1, 'وأنا <b>بستخدمهم</b>، بنفس الأسماء.'], [0, 'وأنا اللي <b>بفرض</b> الـ permissions.'], [1, 'عارف! أنا اللي <b>لازم يكون معايا</b> الإذن كل مرة.']] : [[0, 'I am the <b>server</b>. I have the data and I answer.'], [1, 'And I am the <b>client</b>. Without me nobody finds you.'], [0, 'I <b>define</b> query, insert, update and delete.'], [1, 'I <b>use</b> them, by the same four names.'], [0, 'I can <b>enforce</b> permissions.'], [1, 'I know! I am the one who <b>requires</b> them, every time.']]} />`, 8),

        page(html`
          <${H2}>${t('Compare them in three rows', 'قارن بينهم في تلات صفوف')}</${H2}>
          <${TB} cols="64px 1fr 1fr" rows=${A ? [['', 'Provider', 'Resolver'], ['الدور', '<b>server component</b> بيرد على الطلبات، وبيدير ويشارك بيانات منظمة (databases أو files أو تخزين دائم)', '<b>client interface</b> بيوصل للـ provider بالـ content URI عشان نعمل CRUD'], ['التنفيذ', 'بيعمل extends من ContentProvider و <b>بيعرف</b> الـ methods', '<b>بيستخدم</b> نفس الـ methods'], ['الأمان', 'يقدر <b>يفرض</b> permissions', '<b>محتاج</b> الـ permissions المناسبة']] : [['', 'Provider', 'Resolver'], ['Role', '<b>Server component</b>: handles data requests, manages and shares structured data (databases, files, other persistent storage)', '<b>Client interface</b>: reaches the provider by a content URI, to perform CRUD operations'], ['Imple&shy;mentation', 'Subclass of ContentProvider that <b>defines</b> the methods', '<b>Utilizes</b> the same methods'], ['Secu&shy;rity', 'Can <b>enforce</b> permissions', '<b>Requires</b> appropriate permissions']]} />
          <${Hand}>${t('defines / uses, enforces / requires', 'بيعرف أو بيستخدم، بيفرض أو محتاج')}</${Hand}>`, 8),

        page(html`<${Fig} name="mo-8-gate" head=${t('To read contacts you need a permission', 'قراية الـ contacts محتاجة إذن')} />`, 8),

        page(html`
          <${Box} kind="pencil">${S('Provider (P) or resolver (R)?', 'ده provider (P) ولا resolver (R)؟')}
            <${Sort} id="s-pr" bins=${[['P', 'provider'], ['R', 'resolver']]} items=${A ? [['جهة السيرفر', 0], ['بيحتفظ بالـ mapping', 1], ['بيفرض الـ permissions', 0], ['واحد بس في كل تطبيق', 1], ['بنعمل منه extends', 0], ['بيقرا الـ authority', 1], ['بيلمس التخزين', 0]] : [['server side', 0], ['stores the mapping', 1], ['enforces permissions', 0], ['a single, global instance', 1], ['the class that you extend', 0], ['extracts the authority', 1], ['touches the storage', 0]]} /></${Box}>`, 8),

        page(html`
          <${H2}>${t('Behind the provider: SQLite', 'ورا الـ provider: الـ SQLite')}</${H2}>
          ${S('An <b>open source SQL database</b> that stores data in a file on the device. <b>It is built into Android</b>, supports the relational features, and needs <b>no connection like JDBC or ODBC</b>. Package: <code>android.database.sqlite</code>.', 'دي <b>SQL database مفتوحة المصدر</b> بتخزن في ملف على الموبايل. <b>جاهزة جوه Android</b>، وفيها إمكانيات الـ relational، و <b>مش محتاجة JDBC ولا ODBC</b>. الـ package اسمها <code>android.database.sqlite</code>.')}
          <${H3}>${t('Five steps of the book', 'خطوات الكتاب الخمسة')}</${H3}>
          <${OL} items=${A ? ['نعمل object من <b>SQLiteDatabase</b>', '<b>نفتح أو ننشئ</b> الـ database', 'نعمل <b>insert أو update أو delete</b>', 'نعمل <b>Cursor</b> عشان نعرض البيانات', '<b>نقفل</b>'] : ['Create a <b>SQLiteDatabase</b> object', '<b>Open or create</b> the database', 'Perform <b>insert, update or delete</b>', 'Create a <b>Cursor</b> to display data', '<b>Close</b> the database connectivity']} />
          ${S('The book says "text file". It is one <b>binary</b> file ‡.', 'الكتاب قال text file، والحقيقة إنه ملف <b>binary</b> ‡.')}`, 9),

        page(html`
          <${H2}>${t('Open, create, insert', 'افتح، اعمل، ضيف')}</${H2}>
          <${Code} lines=${['SQLiteDatabase db =', '  openOrCreateDatabase(', '    "StudentDB", MODE_PRIVATE, null);', 'db.execSQL(', '  "CREATE TABLE IF NOT EXISTS "', '  + "Temp(id INTEGER, name TEXT)");', '', 'ContentValues values =', '    new ContentValues();', 'values.put("id", 7);', 'values.put("name", "Mona");', 'long row = db.insert(', '    "Temp", null, values);', 'if (row != -1) {', '  // record successfully inserted', '}']} />
          ${S('<b>ContentValues</b> maps a <b>column name</b> to its <b>value</b>. insert( ) returns the <b>row ID</b> of the new row, or <b>-1 if an error occurred</b>.', 'الـ <b>ContentValues</b> بتربط <b>اسم العمود</b> بـ <b>قيمته</b>. والـ insert( )‎ بترجع <b>رقم الصف الجديد</b>، أو <b><bdi dir="ltr">-1</bdi> لو حصل خطأ</b>.')}`, 9),

        page(html`
          <${H3}>${t('What each method does', 'كل method بتعمل إيه')}</${H3}>
          <${Cards} one=${true} items=${A ? [['openOrCreateDatabase', 'بتفتح لو موجودة، وتعمل لو مش موجودة. الـ mode العادي <code>MODE_PRIVATE</code> يعني 0، والـ CursorFactory اختياري فنبعت <code>null</code>.'], ['openDatabase', 'بتفتح <b>الموجود بس</b>، ومعاها flags زي <code>OPEN_READWRITE</code> و <code>OPEN_READONLY</code>.'], ['execSQL', 'جملة <b>واحدة مابترجعش بيانات</b>، يعني أي حاجة غير SELECT. وفيه شكل تاني بياخد القيم لوحدها: <code>execSQL(sql, bindArgs)</code>.']] : [['openOrCreateDatabase', 'Opens it if it exists, otherwise creates it. <code>MODE_PRIVATE</code> (0) is the default mode; the CursorFactory is optional, so pass <code>null</code>.'], ['openDatabase', 'Only opens an <b>existing</b> one, with flags such as <code>OPEN_READWRITE</code> and <code>OPEN_READONLY</code>.'], ['execSQL', 'One statement that <b>returns no data</b>: anything other than SELECT. A second form takes the values separately: <code>execSQL(sql, bindArgs)</code>.']]} />
          ${S('Put execSQL in <b>try and catch</b>: an <code>SQLException</code> means an error in parsing or execution. <b>The file</b> is in <code>/data/data/&lt;package&gt;/databases/</code>. Close the database in <code>onStop( )</code> (the book\'s advice).', 'حط الـ execSQL جوه <b>try و catch</b>: الـ <code>SQLException</code> معناها غلطة في الجملة أو في التنفيذ. <b>مكان الملف</b> هو <code>/data/data/&lt;package&gt;/databases/</code>. واقفل الـ database في <code>onStop( )</code> زي ما الكتاب بينصح.')}`, 9),

        page(html`
          <${H2}>${t('Read the rows with a Cursor', 'اقرا الصفوف بالـ Cursor')}</${H2}>
          <${Code} lines=${['Cursor c = db.rawQuery(', '    "SELECT * FROM Temp", null);', 'c.moveToFirst();', 'while (!c.isAfterLast()) {', '  String line = c.getString(0)', '      + " " + c.getString(1);', '  list.add(line);', '  c.moveToNext();', '}', 'c.close();']} />
          <${UL} items=${A ? ['الـ <code>rawQuery( )</code> بتشغل SELECT وترجع <b>Cursor</b>، وده بيوصلك للـ <b>result set</b>.', 'علامات <code>?</code> بيتحط مكانها الـ selectionArgs، والقيم بتتبعت strings.', 'أرقام الأعمدة <b>بتبدأ من 0</b>.', 'لو نسيت <code>moveToNext( )</code> اللوب <b>مش هيخلص</b>.', 'لو الصفوف Mona برقم 7 و Ali برقم 9، الـ getCount( )‎ بـ 2 والـ getColumnCount( )‎ بـ 2. واقفل الـ cursor بعد استخدامه على طول.'] : ['<code>rawQuery( )</code> runs a SELECT and returns a <b>Cursor</b>, which gives access to the <b>result set</b>.', 'The <code>?</code> marks are replaced by selectionArgs, bound as strings.', 'Column numbers <b>start at 0</b>.', 'Forget <code>moveToNext( )</code> and the loop <b>never ends</b>.', 'With the rows (7, Mona) and (9, Ali), getCount( ) is 2 and getColumnCount( ) is 2. Close the cursor right after using it.']} />`, 10),

        page(html`<${Fig} name="mo-8-cursor" head=${t('Three versions of the loop', 'تلات نسخ من اللوب')} />`, 10),

        page(html`
          <${H3}>${t('The Cursor\'s toolbox', 'شنطة عدة الـ Cursor')}</${H3}>
          <${TB} cols="150px 1fr" ltr=${!A} rows=${A ? [['الـ method', 'بتعمل إيه'], ['moveToFirst( )', 'لأول صف'], ['moveToNext( )', 'للصف اللي بعده'], ['isAfterLast( )', 'عدينا آخر صف ولا لأ'], ['getCount( )', 'عدد الصفوف'], ['getColumnCount( )', 'عدد الأعمدة'], ['getColumnIndex(n)', 'رقم العمود من اسمه'], ['getColumnName(i)', 'اسم العمود من رقمه'], ['getColumnNames( )', 'كل الأسماء في array'], ['getPosition( )', 'مكان المؤشر دلوقتي'], ['isClosed( )', 'مقفول ولا لأ']] : [['Method', 'What it does'], ['moveToFirst( )', 'to the first row'], ['moveToNext( )', 'to the next row'], ['isAfterLast( )', 'passed the last row?'], ['getCount( )', 'number of rows'], ['getColumnCount( )', 'number of columns'], ['getColumnIndex(n)', 'index from a name'], ['getColumnName(i)', 'name from an index'], ['getColumnNames( )', 'array of all names'], ['getPosition( )', 'current position'], ['isClosed( )', 'closed or not']]} />
          ${S('<b>isAfterLast( )</b> is true only <b>after</b> the last row has been passed. On the last row it is still false. (The book is unclear here ‡.)', 'الـ <b>isAfterLast( )‎</b> بتبقى true <b>بعد</b> ما نعدي آخر صف، وعلى آخر صف نفسه لسه false. (الكتاب مش واضح هنا ‡.)')}`, 10),


        page(html`
          <${H2}>${t('Let a helper manage it', 'سيب الإدارة للـ helper')}</${H2}>
          ${S('<b>SQLiteOpenHelper</b> <b>automatically manages the creation and update of the database</b>. You extend it and write two methods.', 'الـ <b>SQLiteOpenHelper</b> <b>بيدير إنشاء وتحديث الـ database لوحده</b>. بنعمل منه extends ونكتب اتنين methods.')}
          <${Code} lines=${['class DBHelper', '    extends SQLiteOpenHelper {', '  DBHelper(Context context) {', '    super(context, "MyDBName.db",', '        null, 1);   // version 1', '  }', '  public void onCreate(', '      SQLiteDatabase db) {', '    db.execSQL("create table ...");', '  }', '  public void onUpgrade(', '      SQLiteDatabase db,', '      int oldV, int newV) {', '    // change the tables', '  }', '}']} />
          ${S('The four values of super: context, file name, cursor factory, <b>version</b>.', 'قيم super الأربعة: الـ context، واسم الملف، والـ cursor factory، والـ <b>version</b>.')}`, 11),

        page(html`<${Fig} name="mo-8-helper" head=${t('Which method runs, and when?', 'أنهي method بتشتغل وإمتى؟')} />`, 11),

        page(html`
          <${H2}>${t('The contacts app: four operations', 'تطبيق الـ contacts: أربع عمليات')}</${H2}>
          <${Code} lines=${['db.insert("contacts", null, values)', '', 'db.rawQuery("select * from contacts"', '    + " where id=" + id, null)', '', 'db.update("contacts", values,', '    "id = ? ", new String[]{...})', '', 'db.delete("contacts",', '    "id = ? ", new String[]{...})']} />
          <${Cards} items=${A ? [['قبل الكتابة', 'ننادي <code>getWritable<wbr>Database( )</code> قبل insert و update و delete.'], ['قبل القراية', 'ننادي <code>getReadable<wbr>Database( )</code>.']] : [['To write', '<code>getWritable<wbr>Database( )</code> before insert, update, delete.'], ['To read', '<code>getReadable<wbr>Database( )</code> before reading.']]} />
          ${S('Slip in the book: its short DBHelper has a constructor <b>with no parameter</b>, so <code>context</code> would be undefined. Pass it, as we did ‡.', 'غلطة في الكتاب: الـ DBHelper المختصر الـ constructor بتاعه <b>من غير parameter</b>، فالـ <code>context</code> مش معروف. ابعته زي ما عملنا ‡.')}`, 11),

        page(html`
          <${H3}>${t('How the app is built', 'التطبيق متقسم إزاي')}</${H3}>
          <${UL} items=${A ? ['الـ <code>MainActivity</code> بتعرض كل الأسماء في <b>ListView</b> عن طريق ArrayAdapter.', 'الضغطة بتفتح <code>DisplayContact</code> ومعاها الـ id في <b>Bundle</b>. والـ id بصفر معناه <b>ضيف contact جديد</b>.', 'الـ <code>DBHelper</code> عليه شغل الـ database.', 'فيه <b>Toast</b> بيقول done أو Updated أو Deleted Successfully.'] : ['<code>MainActivity</code> shows all names in a <b>ListView</b> through an ArrayAdapter.', 'A click opens <code>DisplayContact</code> with the id in a <b>Bundle</b>. Id 0 means <b>add a new contact</b>.', '<code>DBHelper</code> does the database work.', 'A <b>Toast</b> says "done", "Updated" or "Deleted Successfully".']} />
          <${Box} kind="brain">${S('The book computes <code>id = arg2 + 1</code> (row position + 1). You have contacts 1, 2, 3 and delete number 1. You tap the first row. Which id is asked for?', 'الكتاب بيحسب <code>id = arg2 + 1</code> يعني مكان الصف زائد 1. عندك contacts أرقامهم 1 و 2 و 3 ومسحت رقم 1. ضغطت على أول صف، هيطلب أنهي id؟')}</${Box}>
          <${Reveal} id="b-id">${S('Position 0 + 1 = <b>1</b>, which was deleted. The first row is now contact 2 ‡.', 'المكان 0 زائد 1 يساوي <b>1</b>، وده ممسوح. أول صف بقى contact رقم 2 ‡.')}</${Reveal}>`, 11),

        page(html`
          <${H2}>${t('Fix the printed book', 'صلح كود الكتاب')}</${H2}>
          ${S('Parts of the book\'s contacts and internet examples, shortened. <b>Five</b> are wrong ‡.', 'أجزاء مختصرة من أمثلة الكتاب. فيهم <b>خمسة</b> غلط ‡.')}
          <${Errors} id="er-book" lines=${[['name = findViewById(\n    R.id.editTextName);'], ['email = findViewById(\n    R.id.editTextStreet);', 'email = findViewById(\n    R.id.editTextEmail);', 'The views of <b>email and street are swapped</b>.', 'الـ <b>email والـ street متبدلين</b>.'], ['street = findViewById(\n    R.id.editTextEmail);', 'street = findViewById(\n    R.id.editTextStreet);', 'The other half of the swap.', 'ده النص التاني من التبديل.'], ['b.putInt("id", 0)', 'b.putInt("id", 0);', 'A <b>semicolon</b> is missing.', 'ناقص <b>semicolon</b>.'], ['inflate(R.menu.menu_main menu);', 'inflate(R.menu.menu_main, menu);', 'A <b>comma</b> is missing between the two arguments.', 'ناقص <b>comma</b> بين الاتنين.'], ['return userService.getUser(id);', 'return userService.getUserById(id);', 'The interface declares <b>getUserById</b>. getUser does not exist.', 'الـ interface فيها <b>getUserById</b>، ومفيش getUser.']]} />`, 11),

        page(html`
          <${Box} kind="pencil" title=${t('Book, Chapter 7, exercise 1', 'الكتاب، شابتر 7، تمرين 1')}>${Q('Create a university database using SQLite for an application with admin, employee, doctor and student interfaces.')}</${Box}>
          ${S('<b>One possible design:</b> one helper class makes the tables, and every interface uses it.', '<b>تصميم ممكن:</b> helper class واحد بيعمل الجداول، وكل الشاشات بتستخدمه.')}
          <${Code} lines=${['users(id INTEGER PRIMARY KEY,', '  name TEXT, password TEXT,', '  role TEXT)', 'courses(id INTEGER PRIMARY KEY,', '  title TEXT, doctor_id INTEGER)', 'grades(student_id INTEGER,', '  course_id INTEGER, grade INTEGER,', '  PRIMARY KEY(student_id, course_id))']} />
          ${S('<b>Login:</b> select the role by name and password. The role decides which activity to open with an intent. A real app never stores a password as plain text.', '<b>الـ login:</b> هات الـ role بالاسم والـ password، وهو اللي يحدد نفتح أنهي activity بالـ intent. وفي تطبيق حقيقي الـ password عمره ما يتخزن زي ما هو.')}`, 11),

        page(html`
          <${H3}>${t('And its four operations', 'والعمليات الأربعة فيه')}</${H3}>
          <${Code} lines=${['// admin adds a user', 'v.put("name", "Mona");', 'v.put("password", "m1");', 'v.put("role", "student");', 'long row = db.insert("users",', '    null, v);', '// doctor changes a grade', 'g.put("grade", 85);', 'db.update("grades", g, "student_id"', '  + " = ? AND course_id = ?",', '  new String[]{"1", "5"});', '// employee removes a course', 'db.delete("courses", "id = ?",', '  new String[]{"5"});']} />
          ${S('Here v and g are ContentValues objects. The student <b>reads</b> the grades with <code>rawQuery</code>, joining grades with courses.', 'هنا v و g من نوع ContentValues. والطالب <b>بيقرا</b> درجاته بـ <code>rawQuery</code> فيها JOIN بين grades و courses.')}`, 11),

        page(html`
          <${H2}>${t('When the data is far away', 'لما البيانات تبقى بعيدة')}</${H2}>
          ${S('<b>1. Choose an HTTP client.</b> Most connected apps use HTTP.', '<b>أولا: اختار HTTP client.</b> أغلب التطبيقات المتصلة بتستخدم HTTP.')}
          <${TB} cols="112px 1fr" rows=${A ? [['الـ client', 'معلومات عنه'], ['HttpsURL<wbr>Connection', '<b>جاهز في Android</b>: فيه TLS و streaming و timeouts و IPv6 و connection pooling'], ['Retrofit', 'من <b>Square</b>، type-safe للـ JVM، ومبني على OkHttp'], ['Ktor', 'من <b>JetBrains</b>، معمول كله للـ Kotlin وشغال بالـ coroutines']] : [['Client', 'Facts'], ['HttpsURL<wbr>Connection', '<b>Included in Android</b>: TLS, streaming, timeouts, IPv6, connection pooling'], ['Retrofit', 'From <b>Square</b>: type-safe, for the JVM, built on OkHttp'], ['Ktor', 'From <b>JetBrains</b>: entirely for Kotlin, powered by coroutines']]} />
          ${S('<b>2. Resolve DNS queries.</b> Android 10 (API 29) and higher: the asynchronous <b>DnsResolver API</b> looks up SRV, NAPTR and other types, by cleartext or DNS-over-TLS. Android 9 (API 28) and lower: only <b>A and AAAA</b> records.', '<b>ثانيا: الـ DNS.</b> من Android 10 (يعني API 29) فيه <b>DnsResolver API</b> بيدعم SRV و NAPTR وغيرهم، عادي أو DNS-over-TLS. وفي Android 9 وأقل <b>A و AAAA</b> بس.')}`, 12),

        page(html`
          <${H2}>${t('3. Hide it in a repository', 'ثالثا: خبيها في repository')}</${H2}>
          ${S('A <b>repository</b> is a class that <b>handles data operations and provides a clean API abstraction</b> over some specific data or resource.', 'الـ <b>repository</b> هو class <b>بيتعامل مع عمليات البيانات وبيدي واجهة نضيفة</b> فوق بيانات معينة.')}
          <${Code} lines=${['interface UserService {', '  @GET("/user/{id}")', '  Call<User> getUserById(', '      @Path("id") String id);', '}', 'class UserRepository {', '  private UserService userService;', '  UserRepository(UserService s) {', '    this.userService = s;', '  }', '  Call<User> getUserById(String id) {', '    return userService', '        .getUserById(id);', '  }', '}']} />
          ${S('The callers don\'t know how the data is stored. A new endpoint or local caching stays inside.', 'اللي بينادي مايعرفش البيانات متخزنة إزاي. وأي تغيير، زي endpoint جديد أو caching، بيفضل جواه.')}`, 12),

        page(html`
          <${H2}>${t('4. Never on the main thread', 'رابعا: ممنوع على الـ main thread')}</${H2}>
          ${S('Network work there makes the UI unresponsive, and Android throws a <code>NetworkOnMainThreadException</code>. Our method only <b>returns a Call</b>: nothing is sent until the caller uses <code>enqueue( )</code> (or coroutines in Kotlin).', 'الـ network هناك بتوقف الشاشة، و Android بيرمي <code>NetworkOnMainThreadException</code>. والـ method بتاعتنا <b>بترجع Call بس</b>: مفيش حاجة بتتبعت غير لما ننادي <code>enqueue( )</code>، أو coroutines في Kotlin.')}
          <${H3}>${t('5. Survive a rotation', 'خامسا: استحمل لف الشاشة')}</${H3}>
          ${S('Rotation <b>destroys and recreates</b> the activity or fragment, and unsaved data is lost. A <b>ViewModel</b> stores and manages the UI-related data in a lifecycle-conscious way: it asks the repository and gives the result to the UI with <b>LiveData</b>.', 'لف الشاشة <b>بيموت الـ activity ويعملها من جديد</b>، واللي ماتحفظش بيضيع. الـ <b>ViewModel</b> بيحتفظ ببيانات الـ UI: بيطلب من الـ repository ويدي النتيجة للشاشة بـ <b>LiveData</b>.')}
          <${Box} kind="grey">${S('<b>Book exercise:</b> what is the use of UserRepository? It encapsulates the network operations, avoids duplicated code, and isolates future changes.', '<b>تمرين الكتاب:</b> إيه فايدة الـ UserRepository؟ بيغلف عمليات الـ network، ويمنع تكرار الكود، ويعزل التغييرات.')}</${Box}>`, 12),

        page(html`
          <${H2}>${t('Is there a network at all?', 'فيه نت أصلا؟')}</${H2}>
          <${Cards} items=${A ? [['Connectivity Manager', 'بيجاوب عن <b>حالة الاتصال</b>، وبينبه لما تتغير.'], ['NetworkInfo', 'بيوصف <b>شبكة معينة</b>: mobile أو Wi-Fi.']] : [['Connectivity Manager', 'Answers queries about the <b>state</b> of connectivity, and notifies when it changes.'], ['NetworkInfo', 'Describes <b>one interface</b> of a given type: mobile or Wi-Fi.']]} />
          <${UL} items=${A ? ['الـ Wi-Fi غالبا <b>أسرع</b>، والداتا غالبا <b>بفلوس</b>. فحمل الحاجات الكبيرة <b>على الـ Wi-Fi بس</b>.', 'لو مفيش نت، التطبيق <b>يتصرف بشكل لطيف</b>.', 'ماتعتمدش على كلمة <b>available</b>. اختبر <code>isConnected( )</code>، لأنها بتحسب الشبكة الضعيفة ووضع الطيران والـ background data المقفولة.'] : ['Wi-Fi is typically <b>faster</b>; mobile data is often <b>metered</b>. Fetch large data <b>only on Wi-Fi</b>.', 'With no connection, the app should <b>respond gracefully</b>.', 'Do not decide by "<b>available</b>". Check <code>isConnected( )</code>: it handles flaky mobile networks, airplane mode and restricted background data.']} />`, 13),

        page(html`
          <${Box} kind="pencil" title=${t('Book, Chapter 8, exercise 1', 'الكتاب، شابتر 8، تمرين 1')}>${Q('Write a Java function to check the availability of a network (mobile or Wi-Fi).')}</${Box}>
          <${Reveal} id="w-online"><${Code} lines=${['public boolean isOnline() {', '  ConnectivityManager connMgr =', '    (ConnectivityManager)', '    getSystemService(', '      Context.CONNECTIVITY_SERVICE);', '  NetworkInfo networkInfo =', '    connMgr.getActiveNetworkInfo();', '  return (networkInfo != null', '    && networkInfo.isConnected());', '}']} />
          ${S('getActiveNetworkInfo( ) returns the first connected interface, or <b>null</b>. So test null <b>first</b>.', 'الـ getActiveNetworkInfo( )‎ بترجع أول شبكة متصلة أو <b>null</b>. فاختبر null <b>الأول</b>.')}</${Reveal}>`, 13),

        page(html`<${Fig} name="mo-8-online" head=${t('Try it with no network', 'جربها من غير نت')} />`, 13),

        page(html`
          <${H3}>${t('Two lines in the manifest', 'سطرين في الـ manifest')}</${H3}>
          <${TB} cols="1fr 1fr" rows=${A ? [['الـ permission', 'ليه؟'], ['<code>INTERNET</code>', 'عشان نستخدم الشبكة ‡'], ['<code>ACCESS_<wbr>NETWORK_STATE</code>', 'عشان نفحص حالتها ‡']] : [['android.permission', 'Why?'], ['<code>INTERNET</code>', 'to use the network ‡'], ['<code>ACCESS_<wbr>NETWORK_STATE</code>', 'to check its state ‡']]} />
          <${Dumb} qa=${A ? [['الـ NetworkInfo لسه شغالة؟', 'بقت deprecated من API 29، والبديل NetworkCapabilities ‡. المنهج لسه عليها.'], ['ليه نعمل provider والـ SQLite شغالة؟', 'لو البيانات لتطبيقك بس، الـ SQLite كفاية ‡. الـ provider بييجي لما تحب <b>تشارك</b>.'], ['الـ resolver بيرجع الصفوف نفسها؟', 'بيرجع <b>Cursor</b>، وإنت بتمشي بيه على الصفوف.']] : [['Is NetworkInfo still used?', 'It is deprecated since API 29, in favour of NetworkCapabilities ‡. The course still uses it.'], ['Why a provider, if SQLite works?', 'For data that stays in your app SQLite is enough ‡. A provider is for <b>sharing</b>.'], ['Does the resolver return the rows?', 'It returns a <b>Cursor</b>, and you walk over the rows with it.']]} />`, 13),

        page(html`
          <${Bullets} items=${A ? ['الـ provider بيدير الوصول لبيانات منظمة ويأمنها ويشاركها.', 'المكونات: الـ provider سيرفر، والـ resolver هو الـ client، والـ URI عنوان.', 'الترتيب: الشاشة ثم CursorLoader ثم الـ resolver ثم الـ provider ثم التخزين.', 'الـ resolver بيوجه الطلب بالـ authority، ويرجع Cursor أو exception.', 'الـ Uri مكان FROM، والـ projection أعمدة، والـ selection شرط، والـ sortOrder ترتيب.', 'الـ execSQL من غير نتيجة، والـ rawQuery بترجع Cursor، والـ insert رقم الصف أو <bdi dir="ltr">-1</bdi>.', 'الـ onCreate أول مرة، والـ onUpgrade لما الـ version يكبر.', 'ممنوع network على الـ main thread، واختبر null الأول.'] : ['A provider manages access to structured data, protects it and shares it.', 'Components: ContentProvider (server), ContentResolver (client), content URI (address).', 'Order: UI, CursorLoader, resolver, provider, storage.', 'The resolver extracts the authority and directs the request. Back comes a Cursor or an exception.', 'Uri = FROM, projection = columns, selection = WHERE, sortOrder = ORDER BY.', 'execSQL returns no data, rawQuery returns a Cursor, insert returns the row ID or -1.', 'onCreate the first time, onUpgrade when the version grows.', 'No network on the main thread. Test null first.']} />`, 13),

        page(html`
          <div className="hf-end">
            <${H1}>${t('You asked the right way', 'سألت بالطريقة الصح')}</${H1}>
            <${P}>${t('Now see if you can answer the doctors\' questions as well as a provider does.', 'دلوقتي شوف هترد على أسئلة الدكاترة زي الـ provider ولا لأ.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, 13)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
