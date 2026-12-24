// Head First chapter for Mobile Application Development Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Widgets, TextView / EditText, Button, images, setContentView + findViewById, listeners, Toast, the login example, converter / calculator / sum, menus and dialogs (book),
// fragments (definition, screen sizes, lifecycle, callbacks, static or dynamic, the five steps), listener against broadcast receiver. The code on the pages is cut from the lecture's notes.
(function () {
  const H = window.HF; H.chapters.mob = H.chapters.mob || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-mob4')) {
    const s = document.createElement('style'); s.id = 'hf-css-mob4';
    s.textContent = `
.hfb .hf-code, .hfb .hf-mob4-tb, .hfb .hf-mob4-tf code, .hfb .hf-mcq code, .hfb .hf-mcq pre{ font-variant-ligatures:none; }
.hfb .hf-mob4-c .hf-code, .hfb .hf-mob4-c.hf-code{ font-size:13px; line-height:1.36; padding:6px 9px; } .hfb .hf-mob4-c .hf-code > div{ min-height:1.36em; }
.hfb .hf-mob4-snug .hf-mcq pre{ font-size:11.5px; line-height:1.28; padding:5px 9px; margin:4px 0; } .hfb .hf-mob4-snug .hf-mcq .hf-opts button{ padding:3px 9px; }
.hfb .hf-mob4-tb code{ font-size:12.4px; white-space:normal; overflow-wrap:anywhere; padding:0 3px; }
.hfb .hf-mob4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-mob4-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.3; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-mob4-tb > span.h{ font:800 13.5px/1.25 var(--body); background:var(--hf-line); color:var(--paper); } .hfb .hf-mob4-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-mob4-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; } .hfb .hf-mob4-tb code{ font-family:var(--mono); font-size:13px; }
.hfb .hf-mob4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; } .hfb .hf-mob4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; }
.hfb .hf-mob4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--hf-k); } .hfb .hf-mob4-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-mob4-two p{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.52; }
.hfb .hf-mob4-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; } .hfb .hf-mob4-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.34; color:var(--ink); }
.hfb .hf-mob4-ol li > i{ position:absolute; left:0; top:0; width:20px; height:20px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/20px var(--body); text-align:center; font-style:normal; }
.hf-ar .hf-mob4-ol li{ font-family:"IBM Plex Sans Arabic", var(--body); padding-left:0; padding-right:27px; line-height:1.52; } .hf-ar .hf-mob4-ol li > i{ left:auto; right:0; top:1px; } .hfb .hf-mob4-ol code{ font-family:var(--mono); font-size:.88em; background:var(--hf-grey); padding:0 3px; border-radius:3px; }
.hfb .hf-mob4-scr{ border:1.5px solid var(--hf-line); border-radius:6px; padding:5px 9px 6px; direction:ltr; text-align:left; background:var(--paper); } .hfb .hf-mob4-scr small{ display:block; font:700 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob4-scr div{ font:600 13.5px/1.36 var(--mono); white-space:pre-wrap; overflow-wrap:anywhere; color:var(--ink); min-height:1.36em; }
.hfb .hf-mob4-tf{ display:grid; gap:9px; direction:ltr; text-align:left; } .hfb .hf-mob4-tf .r{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:4px 8px; align-items:center; border-bottom:1px dotted var(--faint); padding-bottom:7px; }
.hfb .hf-mob4-tf .r p{ margin:0; font:600 14px/1.32 var(--body); color:var(--ink); } .hfb .hf-mob4-tf .r small{ display:block; font:600 12.5px/1.3 var(--body); color:var(--graphite); } .hfb .hf-mob4-tf .b{ display:flex; gap:5px; }
.hfb .hf-mob4-tf button{ width:38px; height:34px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); font:800 14px/1 var(--body); cursor:pointer; } .hfb .hf-mob4-tf button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-mob4-tf button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-mob4-why{ margin:9px 0 0; min-height:76px; font-size:13.5px; line-height:1.38; color:var(--ink); background:var(--hf-grey); border-radius:6px; padding:7px 9px; } .hf-ar .hf-mob4-why{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-mob4-q{ margin:0; direction:ltr; text-align:left; font:600 14px/1.36 var(--body); color:var(--ink); }
.hfb .hf-mob4-er button{ display:block; width:100%; text-align:left; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; white-space:pre; overflow:hidden; border:1.3px solid transparent; border-left:4px solid var(--hf-grey2); border-radius:5px; padding:2px 7px; min-height:23px; background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-mob4-er{ display:grid; gap:1px; direction:ltr; } .hfb .hf-mob4-er button.ok{ border-color:var(--ok); font-weight:700; } .hfb .hf-mob4-er button.no{ opacity:.6; border-color:var(--graphite); }
.hfb .hf-mob4-sm .hf-code{ font-size:12px; padding:6px 5px; }
.hfb .hf-mob4-st{ display:grid; grid-template-columns:1fr 1fr; gap:5px 8px; direction:ltr; } .hfb .hf-mob4-st button{ font:600 13px/1.2 var(--mono); text-align:left; min-height:34px; padding:4px 6px; border:1.5px solid var(--hf-line); border-radius:6px; background:var(--paper); color:var(--ink); cursor:pointer; white-space:nowrap; } .hfb .hf-mob4-st button.sel{ background:var(--hf-line); color:var(--paper); } .hfb .hf-mob4-st button.mir{ border-color:var(--hf-k); box-shadow:0 0 0 2px var(--hf-k); }
.hfb .hf-mob4-ph{ direction:ltr; text-align:left; width:212px; margin:0 auto; box-sizing:border-box; border:3px solid var(--hf-line); border-radius:14px; background:var(--paper); overflow:hidden; } .hfb .hf-mob4-ph > b{ display:block; padding:4px 9px; background:var(--hf-line); color:var(--paper); font:700 13px/1.3 var(--body); } .hfb .hf-mob4-ph > div{ padding:0 8px; font:600 13.5px/1.3 var(--body); color:var(--ink); }
.hfb .hf-mob4-face{ width:140px; box-sizing:border-box; margin:20px auto 0; padding:5px; border-radius:4px; border:1px solid var(--graphite); background:var(--hf-grey2); text-align:right; font:700 18px/1.2 var(--body); color:var(--hf-red); }
.hfb .hf-mob4-chain{ display:grid; gap:3px; justify-items:center; direction:ltr; } .hfb .hf-mob4-chain span{ border:1.6px solid var(--hf-line); border-radius:7px; padding:5px 12px; font:700 14px/1.2 var(--body); background:var(--paper); color:var(--ink); } .hfb .hf-mob4-chain i{ font:700 14px/1 var(--body); font-style:normal; color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  const Scr = ({ out, note }) => html`<div className="hf-mob4-scr hf-in"><small>${note || 'Screen'}</small>${out.map((x, i) => html`<div key=${i}>${x}</div>`)}</div>`;
  const Code = ({ lines }) => html`<div className="hf-mob4-c"><${H.K.Code} lines=${lines} /></div>`;

  // several of the doctors' True / False questions together: tap T or F, one place for the reason
  function TrueFalse({ id, qs }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [last, setLast] = H.K.useSlot(id + ':l', null), L = last == null ? null : qs[last], p = pick[last];
    return html`<div><div className="hf-mob4-tf hf-in">${qs.map(([q], j) => html`<div key=${j} className="r"><p><small className="src">${q.src}</small>${T(q.q)}</p><span className="b">${['T', 'F'].map((x, k) => html`<button key=${x} aria-label=${k ? 'False' : 'True'} aria-pressed=${String(pick[j] === k)} className=${pick[j] == null ? '' : k === q.a ? 'ok' : k === pick[j] ? 'no' : ''} onClick=${() => { if (pick[j] == null) setPick(Object.assign({}, pick, { [j]: k })); setLast(j); }}>${x}</button>`)}</span></div>`)}</div>
      <p className="hf-mob4-why" dir=${ar ? 'rtl' : 'ltr'}>${!L ? (ar ? 'اختار T أو F، والسبب هيظهر هنا.' : 'Tap T or F. The reason appears here.') : T(ar && L[1] && L[1][p] ? L[1][p] : L[0].o[p][1])}</p></div>`;
  }

  // find the errors: tap a line. lines: [text, corrected text or nothing, reason, Arabic reason]
  function Errors({ id, lines }) {
    const ar = useAr(), [got, setGot] = H.K.useSlot(id, []), [last, setLast] = H.K.useSlot(id + ':l', null), all = lines.map((x, j) => x[1] ? j : -1).filter(j => j >= 0), n = got.filter(j => all.includes(j)).length, z = last == null ? null : lines[last];
    return html`<div className="hf-in"><div className="hf-mob4-er">${lines.map((x, j) => html`<button key=${j} className=${got.includes(j) ? (x[1] ? 'ok' : 'no') : ''} onClick=${() => { if (!got.includes(j)) setGot(got.concat(j)); setLast(j); }}>${got.includes(j) && x[1] ? x[1] : x[0]}</button>`)}</div>
      <p className="hf-mob4-why" style=${{ minHeight: '58px' }} dir=${ar ? 'rtl' : 'ltr'}>${z ? (z[1] ? T(ar ? z[3] : z[2]) : ar ? 'السطر ده سليم.' : 'This line is fine.') : ar ? 'اضغط على السطر الغلط، وهيتصلح لوحده.' : 'Tap a wrong line. It corrects itself.'}</p>
      <div className="hf-row" style=${{ marginTop: '6px' }}><button className="hf-btn" onClick=${() => { setGot(all); setLast(all[all.length - 1]); }}>${ar ? 'ورّيني كلهم' : 'Show all'}</button><button className="hf-btn" onClick=${() => { setGot([]); setLast(null); }}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${all.length}</bdi></span></div></div>`;
  }

  // the ten fragment callbacks as a staircase: tap a step, its mirror lights up
  const CB = [['onAttach', 'onDetach'], ['onCreate', 'onDestroy'], ['onCreateView', 'onDestroyView'], ['onStart', 'onStop'], ['onResume', 'onPause']];
  function Stairs({ id, text }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, null);
    return html`<div className="hf-in"><div className="hf-mob4-st">${CB.map((r, i) => r.map((x, j) => html`<button key=${x} style=${{ [j ? 'marginRight' : 'marginLeft']: i * 9 + 'px', order: i }} className=${p == null ? '' : p[0] === i ? (p[1] === j ? 'sel' : 'mir') : ''} aria-pressed=${String(!!p && p[0] === i && p[1] === j)} onClick=${() => setP([i, j])}>${j ? '↑ ' : '↓ '}${x}</button>`))}</div>
      <p className="hf-mob4-why" dir=${ar ? 'rtl' : 'ltr'}>${p ? T(text[CB[p[0]][p[1]]]) : ar ? 'اضغط على أي callback.' : 'Tap any callback.'}</p></div>`;
  }

  // the button of the slide, drawn from its attributes
  const Phone = ({ children, h = 150 }) => html`<div className="hf-mob4-ph hf-in" style=${{ height: h + 'px' }}><b>My app</b><div>${children}</div></div>`;

  H.chapters.mob[4] = {
    title: 'Widgets, Listeners and Fragments', kicker: 'Chapter 4', run: 'widgets, listeners, fragments',
    ar: { title: 'الـ widgets والـ listeners والـ fragments', kicker: 'الفصل 4', run: 'الـ widgets والـ fragments' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Sort, Match, MCQ, Reveal, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
      const lec = kit.course.lectures.find(l => l.n === 4), arL = (window.AR && window.AR.mob && window.AR.mob.lectures && window.AR.mob.lectures[4]) || {}, arQ = arL.quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src)
      const find = (re, src) => lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src);
      const ask = (id, re, src) => { const i = find(re, src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true);
      const tf = (id, res) => html`<${TrueFalse} id=${id} qs=${res.map(re => { const i = find(re, true); return [lec.quiz[i], arQ[i]]; })} />`;
      const secs = lec.notes.map((s, i) => (A && arL.notes && arL.notes[i] && arL.notes[i].h) || s.h);
      let secWas = -1;
      const page = (el, sec) => { const go = typeof sec === 'number' && sec !== secWas; if (go) secWas = sec; return { el, sec: typeof sec === 'number' ? (go ? secs[sec] : undefined) : sec }; };
      const S = (en, ar) => html`<${P} small=${true}>${X(en, ar)}</${P}>`;
      const Q = s => html`<p className="hf-mob4-q">${T(s)}</p>`;
      const OL = ({ items, from = 1 }) => html`<ol className="hf-mob4-ol hf-in">${items.map((x, i) => html`<li key=${i}><i>${i + from}</i>${T(x)}</li>`)}</ol>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-mob4-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-mob4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      // a line longer than 39 characters continues on the next one, broken at its last space, bracket or = outside a string
      const fold = x => { if (x.length <= 39) return [x]; let at = -1, q = false; const ind = /^ */.exec(x)[0].length; for (let i = 0; i < Math.min(39, x.length - 1); i++) { if (x[i] === '"') q = !q; else if (!q && i > ind && (' (='.includes(x[i]) && !')'.includes(x[i + 1]) && x[i + 1] !== '=' && x[i + 1] !== '{' && x.slice(i - 3, i) !== 'new' && !(x[i] === '=' && x[i + 1] === ' '))) at = i + 1; } return at < 0 ? [x.trimStart()] : [x.slice(0, at).trimEnd(), ...fold(' '.repeat(ind + 4) + x.slice(at).trim())]; };
      // lines a..b of the code of a notes section, moved to the left edge
      const cut = (sec, a, b) => { const l = lec.notes[sec].code.split('\n').slice(a, b + 1), n = Math.min(...l.filter(x => x.trim()).map(x => /^ */.exec(x)[0].length)); return l.flatMap(x => fold(x.slice(n))); };
      const N = ({ s, a, b }) => html`<${Code} lines=${cut(s, a, b)} />`;
      const FigP = (en, ar, name, sec) => page(html`<${H2}>${t(en, ar)}</${H2}><${Fig} name=${name} />`, sec);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You press a button on your phone and a small message appears, then goes away. How many separate things had to happen?', 'ضغطت زرار على الموبايل، فظهرت رسالة صغيرة وبعدها اختفت. كام حاجة لازم تكون حصلت؟')}</${Box}>
          <${Reveal} id="b0">${S('Four: the layout was <b>shown</b>, Java <b>found</b> the button, a <b>listener</b> waited for the click, and a <b>Toast</b> was built and shown. That is the first half of this chapter.', 'أربعة: الـ layout <b>اتعرض</b>، والـ Java <b>لقت</b> الزرار، وفيه <b>listener</b> كان مستني الضغطة، و<b>Toast</b> اتجهز واتعرض. وده النص الأول من الفصل.')}</${Reveal}>
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Write the code on paper</b> before you open an answer.', '<b>اكتب الكود على ورقة</b> قبل ما تفتح الإجابة.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('True, but not on the slides, or the slide has a mistake.', 'معلومة صح بس مش في السلايدز، أو السلايد فيه غلطة.')}</span></div>
          </div>
          ${S('Parts marked "older slides" or "book" are here because the revision sheets still ask them.', 'الأجزاء المكتوب عليها "سلايدات قديمة" أو "الكتاب" موجودة عشان الشيتات لسه بتسأل فيها.')}`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open"><div className="hf-chap"><span className="n">4</span><span className="t">${t('widgets, listeners, Toast, fragments', 'الـ widgets والـ listeners والـ Toast والـ fragments')}</span></div></div>
          <${H1}>${t('A screen that answers', 'شاشة بترد عليك')}</${H1}>
          <${Talk} who="dev">${X('My button looks great. I press it and nothing happens!', 'الزرار شكله تحفة. بس بضغط عليه ومفيش حاجة بتحصل!')}</${Talk}>
          <${Talk} who="os" flip=${true}>${X('Because nobody asked me to call him. Give the button a <b>listener</b>.', 'عشان محدش قالي أنادي عليه. ركب للزرار <b>listener</b>.')}</${Talk}>
          <${Box} kind="exam" title=${t('Why this chapter pays', 'الفصل ده بيجيب درجات')}>${S('Fragments came in the finals of 2025/26 and 2024/25. "Compare between broadcast receivers and listeners" was worth <b>6 marks</b>. And the sheets are full of Toast.', 'الـ fragments جت في final <bdi dir="ltr">2025/26</bdi> و <bdi dir="ltr">2024/25</bdi>. ومقارنة الـ receivers بالـ listeners كانت بـ <b>6 درجات</b>. والشيتات مليانة Toast.')}</${Box}>`, 0),

        page(html`
          <${H2}>${t('Everything is a View', 'كل حاجة View')}</${H2}>
          <${Def}>${X('A <b>View is a superclass for all the UI components</b>.', 'الـ <b>View هي الـ superclass لكل عناصر الواجهة</b>.')}</${Def}>
          ${S('The slide lists twelve components. The first six:', 'السلايد فيه 12 عنصر. أول ستة:')}
          <${TB} cols="105px minmax(0,1fr)" rows=${[[t('Component', 'العنصر'), t('What it is for', 'بيعمل إيه')], ['TextView', t('add some text', 'يعرض كلام')], ['EditText', t('take input from the user', 'ياخد كلام من المستخدم')], ['ImageView', t('add some image', 'يعرض صورة')], ['ProgressBar', t('show the progress of something, e.g. the loading screen', 'يوريك التقدم، زي شاشة التحميل')], ['Button', t('trigger some action on the click, e.g. start a new activity', 'يشغل حاجة لما تضغط، زي إنه يفتح activity')], ['ImageButton', t('make a clickable image', 'صورة بتتضغط')]]} />
          <${Hand}>${t('Text, picture, button: each one has a twin.', 'النص والصورة والزرار: كل واحد ليه توأم.')}</${Hand}>`, 0),

        page(html`
          <${H2}>${t('The other six', 'الستة التانيين')}</${H2}>
          <${TB} cols="105px minmax(0,1fr)" rows=${[[t('Component', 'العنصر'), t('What it is for', 'بيعمل إيه')], ['CheckBox', t('select <b>some</b> options out of many', 'تختار <b>كذا</b> حاجة من اختيارات كتير')], ['DatePicker', t('select a particular date', 'تختار تاريخ')], ['RadioGroup', t('holds RadioButtons for selecting <b>one</b> option', 'شايل RadioButtons عشان تختار <b>واحد</b>')], ['RatingBar', t('get the rating from the user', 'ياخد تقييم المستخدم')], ['Switch', t('turn an option on or off', 'يفتح أو يقفل اختيار')], ['Spinner', t('a drop-down menu for selecting one option', 'قايمة منسدلة تختار منها واحد')]]} />
          <${Box} kind="watch">${S('<b>A radio button cannot be unchecked once it is checked by the user.</b> It is cleared only when another button of the same group is selected.', 'الـ <b>radio button بعد ما تختاره ماتقدرش تشيله</b> بالضغط عليه. بيتشال بس لما تختار غيره في نفس الـ group.')}</${Box}>`, 0),

        FigP('Tap all four', 'اضغط على الأربعة', 'mo-4-choose', 0),



        page(html`
          <${H2}>${t('Read only, or read and write?', 'للعرض بس، ولا للكتابة كمان؟')}</${H2}>
          <${Two} a=${['TextView', t('A <b>label</b> in Android. Used for <b>output</b>: a caption. Not editable, so it takes <b>no input</b>.', 'هو الـ <b>label</b> في Android. لـ <b>العرض</b> بس. مابيتعدلش، يعني <b>مفيش input</b>.')]} b=${['EditText', t('The <b>textBox</b>. An <b>extension of TextView that allows updates</b>: editable by itself.', 'هو الـ <b>textBox</b>. امتداد للـ TextView بس <b>بيسمح بالكتابة</b>: editable من نفسه.')]} />
          <${N} s=${1} a=${0} b=${2} />
          ${S('<code>setText</code> writes, <code>getText( ).toString( )</code> reads. getText( ) alone does not return a String ‡.', 'الـ <code>setText</code> بتكتب، والـ <code>getText().toString()</code> بتقرا. والـ getText لوحدها مابترجعش String ‡.')}
          <${Box} kind="watch">${S('A typed <b>number is text too</b>. Convert it with <code>Integer.parseInt(s)</code> or <code>Double.parseDouble(s)</code> before you calculate.', 'حتى <b>الرقم بييجي نص</b>. حوله بـ <code>Integer.parseInt(s)</code> أو <code>Double.parseDouble(s)</code> قبل ما تحسب.')}</${Box}>`, 1),

        page(html`
          <${H3}>${t('Two useful attributes (older slides)', 'خاصيتين مفيدين (سلايدات قديمة)')}</${H3}>
          <${UL} items=${A ? ['الـ <code>android:hint</code>: كلام باهت في الخانة الفاضية.', 'الـ <code>android:inputType</code>: القيمة <code>textCapWords</code> للحروف الكبيرة، و <code>textAutoCorrect</code> لتصحيح الكتابة.'] : ['<code>android:hint</code> shows a grey hint in the empty box.', '<code>android:inputType</code>: <code>textCapWords</code> gives capitals, <code>textAutoCorrect</code> gives spelling correction.']} />
          <${Box} kind="exam">${mq('q1', /Where a user can insert input/)}</${Box}>`, 1),

        page(html`<${Box} kind="exam">${mq('q0', /responds to the inputs of a user/)}<${Gap} h=${12} />${mq('q25', /formatted label of text/)}</${Box}>`, 1),

        page(html`<${H2}>${t('True or False: widgets', 'صح ولا غلط: الـ widgets')}</${H2}>${tf('tf1', [/Radio button cannot be unchecked/, /A label in Android is called/, /textBox in Android/, /EditText is non-editable/])}`, 1),

        page(html`
          <${H2}>${t('Button: a TextView you can press', 'الـ Button: نص بيتضغط')}</${H2}>
          <${Def}>${X('A <b>Button</b> allows the <b>simulation of a clicking action on a GUI</b>. <b>Button is a subclass of TextView.</b>', 'الـ <b>Button</b> بيعمل <b>محاكاة للضغط على الواجهة</b>. وهو <b>subclass من TextView</b>.')}</${Def}>
          <${N} s=${2} a=${0} b=${11} />
          ${S('Because it is a TextView, you format its face the same way: text, textColor, textSize, textStyle.', 'ولأنه TextView، بتظبط شكله بنفس الخصائص: text و textColor و textSize و textStyle.')}`, 2),

        page(html`
          <${H2}>${t('What does that code draw?', 'الكود ده بيرسم إيه؟')}</${H2}>
          <${Phone} h=${112}><div className="hf-mob4-face">Click</div></${Phone}>
          <${UL} items=${A ? ['الـ <b>layout_gravity</b>: الزرار نفسه في نص الشاشة.', 'الـ <b>gravity</b>: الكلام على يمين الزرار.', 'الـ <b>layout_marginTop</b>: مسافة 20dp فوقه. والـ <b>padding</b>: مسافة 5dp جواه.', 'الـ <code>@string/button1_caption</code>: الكلام جاي من ملف <code>res/values/strings.xml</code>.', 'اللون <code>#ffff0000</code>: أول رقمين الشفافية، وبعدهم الأحمر والأخضر والأزرق ‡.'] : ['<b>layout_gravity</b>: the button itself is in the center of the screen.', '<b>gravity</b>: its text is at the right side of the button.', '<b>layout_marginTop</b>: 20dp above it. <b>padding</b>: 5dp inside it.', '<code>@string/button1_caption</code>: the text comes from <code>res/values/strings.xml</code>.', '<code>#ffff0000</code>: two digits for opacity, then red, green, blue ‡.']} />
          ${S('Our caption is "Click". Book: RadioButton and ToggleButton are button types too, built on <b>CompoundButton</b>, a subclass of Button.', 'كلمة Click من عندنا. ومن الكتاب: الـ RadioButton والـ ToggleButton أنواع أزرار، ومبنيين على <b>CompoundButton</b> اللي بيورث من Button.')}`, 2),

        page(html`
          <${H2}>${t('The picture twins', 'التوأم بتاع الصور')}</${H2}>
          <${Two} a=${['ImageView', t('The image version of <b>TextView</b>. It displays an <b>image resource</b>.', 'نسخة الصور من <b>TextView</b>. بيعرض <b>image resource</b>.')]} b=${['ImageButton', t('The image version of <b>Button</b>. A <b>subclass of ImageView</b> that responds to <b>click events</b>.', 'نسخة الصور من <b>Button</b>. وهو <b>subclass من ImageView</b> وبيستجيب للـ <b>click</b>.')]} />
          <${N} s=${3} a=${6} b=${12} />
          ${S('<code>android:src</code> or <code>android:background</code> names the picture: a <b>drawable resource</b> (jpg, gif, png, ... in the drawable folder).', 'الـ <code>android:src</code> أو <code>android:background</code> بيحدد الصورة: <b>drawable resource</b>، يعني ملف jpg أو gif أو png في الـ drawable.')}
          ${S('<code>fitXY</code> stretches the picture to fill 150 × 120 dp, even if its proportions change ‡.', 'الـ <code>fitXY</code> بتمط الصورة لحد ما تملى المقاس، حتى لو شكلها اتغير ‡.')}`, 3),

        page(html`
          <${H3}>${t('The chain on the slide', 'السلسلة اللي في السلايد')}</${H3}>
          <div className="hf-mob4-chain hf-in"><span>Activity</span><i>↓ shows</i><span>Layout</span><i>↓ holds</i><span>ImageView</span><i>↓ points to</i><span>image resource</span></div>
          <${Box} kind="exam">${mq('q2', /What is Image view used to display/)}</${Box}>`, 3),

        page(html`
          <${H2}>${t('Icons (older slides)', 'الـ icons (سلايدات قديمة)')}</${H2}>
          <${Def}>${X('<b>Icons</b> are small images that represent your application or parts of it.', 'الـ <b>icons</b> صور صغيرة بترمز لتطبيقك أو لأجزاء منه.')}</${Def}>
          <${Box} kind="pencil">${S('Take your phone. Write down every place where you see a small icon, then compare.', 'امسك موبايلك. اكتب كل مكان بتشوف فيه icon صغيرة، وبعدها قارن.')}
          <${Reveal} id="ic"><${OL} items=${A ? ['الـ home screen', 'الـ launcher window', 'الـ options menu', 'الـ action bar', 'الـ status bar', 'الـ multi-tab interface', 'الـ pop-up dialog boxes', 'الـ list view'] : ['home screen', 'launcher window', 'options menu', 'action bar', 'status bar', 'multi-tab interface', 'pop-up dialog boxes', 'list view']} /></${Reveal}></${Box}>`, 3),

        page(html`
          <${H2}>${t('The plumbing (older slides)', 'توصيل المواسير (سلايدات قديمة)')}</${H2}>
          ${S('XML draws the button. Java has no idea it exists. You must connect the XML elements with equivalent <b>objects in your Java activity</b>.', 'الـ XML رسم الزرار، والـ Java مش عارفة إنه موجود. لازم توصل عناصر الـ XML بـ <b>objects في الـ Java</b>.')}
          <${N} s=${4} a=${0} b=${3} />
          <${OL} items=${A ? ['الـ <code>setContentView</code> بتعرض ملف <code>res/layout/main.xml</code>. بتتكتب في <b>MainActivity.java</b> جوه onCreate.', 'الـ <code>findViewById</code> بترجع العنصر اللي ليه الـ id ده. والـ cast <code>(Button)</code> بيقول للـ Java نوعه إيه.'] : ['<code>setContentView</code> loads <code>res/layout/main.xml</code>. It is written in <b>MainActivity.java</b>, inside onCreate( ).', '<code>findViewById</code> returns the widget with this id. The cast <code>(Button)</code> tells Java its type.']} />
          ${S('<b>R</b> is a class generated automatically to keep track of the resources. <code>R.id</code>: the widgets of the layout. <code>R.layout</code>: the layouts.', 'الـ <b>R</b> class بيتعمل أوتوماتيك عشان يفتكر كل الـ resources. جواه <code>R.id</code> للعناصر، و <code>R.layout</code> لملفات الشاشات.')}`, 4),

        FigP('Order matters', 'الترتيب مهم', 'mo-4-plumb', 4),

        page(html`
          <${Box} kind="exam">${mq('q7', /setContentView\(R\.layout\.main\)/)}</${Box}>
          <${Box} kind="watch">${S('The sheets disagree. The 2023/24 final sheet underlines <b>main.xml</b>, the midterm sheet <b>MainActivity.java</b>. The second is right: it is a Java statement, and main.xml is the file it loads.', 'الشيتين مختلفين: شيت الـ final معلم على <b>main.xml</b>، وشيت الـ midterm على <b>MainActivity.java</b>. التاني هو الصح: دي جملة Java، والـ main.xml هو الملف اللي بيتعرض.')}</${Box}>`, 4),

        page(html`
          <${H2}>${t('Somebody has to listen', 'لازم حد يسمع')}</${H2}>
          <${Def}>${X('An <b>event listener</b> is an object that waits for an event on a view. When the user clicks, Android calls its method <code>onClick(View v)</code>.', 'الـ <b>event listener</b> هو object مستني حدث على view. ولما المستخدم يضغط، Android بينادي <code>onClick(View v)</code>.')}</${Def}>
          <${H3}>${t('Way 1: an anonymous class', 'الطريقة 1: anonymous class')}</${H3}>
          <${N} s=${5} a=${1} b=${10} />
          ${S('The listener is written in place. Each click writes the current date and time on the button.', 'الـ listener مكتوب في مكانه. وكل ضغطة بتكتب التاريخ والوقت على الزرار.')}
          <${Hand} red=${true}>${t('You never call onClick yourself.', 'إنت عمرك ما بتنادي onClick بنفسك.')}</${Hand}>`, 5),

        page(html`
          <${H3}>${t('Way 2: one listener, many buttons', 'الطريقة 2: listener واحد لكذا زرار')}</${H3}>
          <${Code} lines=${['public class MainActivity', '    extends Activity', '    implements OnClickListener {', ' // in onCreate:', ' // btnBegin.setOnClickListener(this);', ' // btnExit.setOnClickListener(this);', ' @Override', ' public void onClick(View v) {', '  if (v.getId() == btnBegin.getId())', '   Toast.makeText(', '     getApplicationContext(),', '     "1-Begin", Toast.LENGTH_LONG)', '     .show();', '  if (v.getId() == btnExit.getId())', '   Toast.makeText(', '     getApplicationContext(),', '     "2-Exit", Toast.LENGTH_LONG)', '     .show();', ' }', '}']} />
          ${S('The activity <b>implements OnClickListener</b>, every button registers <b>this</b>, and <code>v.getId( )</code> tells which one was clicked.', 'الـ activity <b>implements OnClickListener</b>، وكل زرار بياخد <b>this</b>، والـ <code>v.getId()</code> بتقولك مين اللي اتضغط.')}`, 5),

        FigP('Follow the click', 'تابع الضغطة', 'mo-4-listener', 5),

        page(html`
          <${H3}>${t('Way 3: in the XML', 'الطريقة 3: من الـ XML')}</${H3}>
          <${Code} lines=${['android:onClick="selectFragment"']} />
          ${S('It names a <b>public method of the activity</b> with one View parameter. The fragment example will use it.', 'بتكتب اسم <b>public method في الـ activity</b> بتاخد View واحد. ومثال الـ fragments هيستخدمها.')}
          <${H3}>${t('The exact names', 'الأسماء بالظبط')}</${H3}>
          <${TB} cols="1fr 1fr" rows=${[[t('Name', 'الاسم'), t('What it is', 'ده إيه')], ['<code>OnClickListener</code>', t('the interface, inside the class View', 'الـ interface، جوه class اسمه View')], ['<code>setOnClickListener( )</code>', t('attaches the listener to the button', 'بتركب الـ listener على الزرار')], ['<code>onClick( )</code>', t('the callback method', 'الـ callback method')]]} />
          <${Box} kind="watch">${S('A summer final asks for the "callback <b>method</b>" but offers only <b>onClickListener</b>. The real method is onClick( ), but choose what is there.', 'امتحان الـ summer سأل عن الـ callback <b>method</b>، والمتاح كان <b>onClickListener</b> بس. الـ method الحقيقية onClick، بس اختار الموجود.')}</${Box}>`, 5),

        page(html`<${Box} kind="exam">${mq('q5', /can be used to perform onClick event/)}<${Gap} h=${12} />${mq('q24', /Java callback method invoked when a view is clicked/)}</${Box}>`, 5),

        page(html`
          <${H2}>${t('Toast: say it and leave', 'الـ Toast: قول كلمتك وامشي')}</${H2}>
          <${Def}>${X('A <b>Toast</b> is a <b>class</b> that displays a message for a <b>short period of time</b>; then the message disappears by itself.', 'الـ <b>Toast</b> ده <b>class</b> بيعرض رسالة <b>لوقت قصير</b>، وبعدها تختفي لوحدها.')}</${Def}>
          <${N} s=${6} a=${0} b=${2} />
          <${OL} items=${A ? ['الـ <b>Context</b>', 'الـ <b>Text</b>: الرسالة', 'الـ <b>Duration</b>: يا <code>LENGTH_SHORT</code> يا <code>LENGTH_LONG</code>'] : ['<b>Context</b>', '<b>Text</b>: the message', '<b>Duration</b>: <code>LENGTH_SHORT</code> or <code>LENGTH_LONG</code>']} />
          <${Box} kind="watch">${S('<code>makeText( )</code> only builds the toast. <b><code>show( )</code> displays it.</b> Forget it and nothing appears.', 'الـ <code>makeText</code> بتجهز بس. <b>الـ <code>show</code> هي اللي بتعرض.</b> لو نسيتها مش هيظهر حاجة.')}</${Box}>
          ${S('Book: a tiny little text box at the bottom of the screen. Unlike a dialog, it does not stop the user and needs no OK.', 'الكتاب: مربع صغير بيطلع تحت الشاشة. وبعكس الـ dialog، مابيوقفش المستخدم ومش محتاج OK.')}`, 6),

        FigP('Build it, then show it', 'جهزه وبعدها اعرضه', 'mo-4-toast', 6),
        page(html`<${Box} kind="exam">${mq('q4', /displays information for a short period of time/)}</${Box}><${Hand}>${t('makeText and show are its methods.', 'الـ makeText والـ show دول methods جواه.')}</${Hand}>`, 6),
        page(html`<${Box} kind="exam">${mq('q6', /We can use a Toast for/)}</${Box}>`, 6),
        page(html`<${Box} kind="exam">${mq('q8', /^Toast is:/)}<${Gap} h=${12} />${mq('q9', /used to display a Toast on the screen/)}</${Box}>`, 6),

        page(html`
          <${Box} kind="exam">${mq('q10', /essential parameters for Toast/)}</${Box}>
          <${Box} kind="watch">${S('The 2023/24 sheet underlines "Context, <b>Activity</b>, Duration". That key is wrong: the slides and the book both pass Context, <b>Text</b>, Duration.', 'مفتاح الشيت معلم على Activity مكان الـ Text، وده <b>غلط</b>: السلايدات والكتاب الاتنين بيبعتوا Context وبعده <b>Text</b> وبعده Duration.')}</${Box}>`, 6),


        page(html`
          <${H2}>${t('Find the three errors', 'طلّع التلات غلطات')}</${H2}>
          <${Errors} id="er1" lines=${[['setContentView(R.layout.main);'], ['Button b = (Button)'], ['  findViewById(R.layout.go);', '  findViewById(R.id.go);', 'A widget is in <b>R.id</b>. R.layout holds the layouts.', 'العنصر موجود في <b>R.id</b>. أما R.layout ففيه ملفات الشاشات.'], ['b.setOnClickListener('], ['    new View.OnClickListener() {'], ['  @Override'], ['  public void onClick() {', '  public void onClick(View v) {', 'onClick takes the <b>clicked view</b> as a parameter.', 'الـ onClick لازم تاخد <b>العنصر اللي اتضغط</b> كـ parameter.'], ['    Toast.makeText('], ['      getApplicationContext(),'], ['      "Go!",'], ['      Toast.LENGTH_SHORT);', '      Toast.LENGTH_SHORT).show();', 'Without <b>show( )</b> the toast is built but never displayed.', 'من غير <b>show</b> الـ toast بيتجهز بس مش بيظهر.'], ['  }'], ['});']]} />`, 6),

        page(html`
          <${H2}>${t('The login screen: XML', 'شاشة الـ login: الـ XML')}</${H2}>
          ${S('Older slides, in a vertical LinearLayout:', 'سلايدات قديمة، جوه LinearLayout رأسي:')}
          <${N} s=${7} a=${2} b=${22} />`, 7),

        page(html`
          <${H2}>${t('The Java side: five steps', 'جزء الـ Java: خمس خطوات')}</${H2}>
          <${OL} items=${A ? ['<b>عرّف</b> متغيرات الـ widgets', 'نادي <code>setContentView</code>', '<b>اربط</b> كل متغير بـ <code>findViewById</code>', '<b>ركب</b> الـ listener', 'جوه <code>onClick</code> <b>اقرا</b> الكلام واتصرف'] : ['<b>Declare</b> the widget variables', 'Call <code>setContentView</code>', '<b>Bind</b> each variable with <code>findViewById</code>', '<b>Attach</b> the listener', 'In <code>onClick</code> <b>read</b> the text and react']} />
          ${S('Steps 1 to 3 in code:', 'الخطوات من 1 لـ 3 بالكود:')}
          <${N} s=${7} a=${27} b=${29} /><${N} s=${7} a=${34} b=${40} />`, 7),

        page(html`
          <${H3}>${t('Steps 4 and 5', 'الخطوتين 4 و 5')}</${H3}>
          <${N} s=${7} a=${41} b=${61} />`, 7),

        FigP('Maria Macarena: how many toasts?', 'لو كتب Maria Macarena، كام toast؟', 'mo-4-login', 7),

        page(html`
          <${Dumb} qa=${A ? [['السلايد كاتب 1 مكان مدة الـ toast، ده صح؟', 'آه، دي قيمة <code>Toast.LENGTH_LONG</code>. بس الاسم أوضح ‡.'], ['ليه الـ toast ظهر مرتين مع Maria Macarena؟', 'عشان الـ makeText التانية مكتوبة بعد الـ if، مش جوه else ‡.'], ['ومع Omar؟', 'الشرط مش متحقق: الـ label زي ما هو، و toast واحد: "Bienvenido Omar"، يعني أهلًا.'], ['يعني إيه <code>compareTo(...) == 0</code>؟', 'النصين متساويين، زي <code>equals( )</code> بالظبط.'], ['طب ما أقارن بـ <code>==</code> على طول؟', 'لأ. إوعى تقارن نصوص بـ <code>==</code>.']] : [['One older slide passes 1 as the duration of a toast. Is that right?', 'Yes, it is the value of <code>Toast.LENGTH_LONG</code>. The constant is clearer ‡.'], ['Why two toasts for Maria Macarena?', 'The second makeText stands after the if, not in an else ‡.'], ['And for Omar?', 'The condition is false: the label stays the same and one toast appears, "Bienvenido Omar" (welcome).'], ['What does <code>compareTo(...) == 0</code> mean?', 'The two strings are equal, exactly like <code>equals( )</code>.'], ['Can I just compare them with <code>==</code>?', 'No. Never compare strings with <code>==</code>.']]} />`, 7),

        page(html`
          <${H2}>${t('Your turn: a converter', 'دورك: محول وحدات')}</${H2}>
          <${Box} kind="pencil">${S('Older slides: implement a converter (cm into inches, kilometers into miles, ...). Write only <code>onClick</code>. Use: 1 inch = 2.54 cm.', 'سلايدات قديمة: اعمل محول (من سم لبوصة، ومن كيلومتر لميل). اكتب <code>onClick</code> بس. البوصة فيها <bdi dir="ltr">2.54 cm</bdi>.')}
          <${Reveal} id="cv"><${N} s=${8} a=${1} b=${6} /><${Gap} />${S(`The solution is ours. Input 25.4 gives <b>${(25.4 / 2.54).toFixed(1)} in</b>. For kilometers into miles divide by 1.609 ‡.`, `الحل من عندنا. لو كتبت 25.4 يطلع <bdi dir="ltr">${(25.4 / 2.54).toFixed(1)} in</bdi>. وللكيلومتر لميل اقسم على 1.609 ‡.`)}</${Reveal}></${Box}>
          <${Hand}>${t('Read, convert, calculate, show.', 'اقرا، حوّل، احسب، اعرض.')}</${Hand}>
          ${S('An empty or non-numeric box makes <code>parseInt</code> throw a NumberFormatException ‡.', 'لو الخانة فاضية أو فيها حروف، الـ <code>parseInt</code> هترمي NumberFormatException ‡.')}`, 8),

        FigP('The four steps', 'الأربع خطوات', 'mo-4-calc', 8),

        page(html`
          <${H3}>${t('The simple calculator', 'الآلة الحاسبة')}</${H3}>
          ${S(`Four buttons, <b>one listener</b>. With 12 and 5: ${(12 + 5).toFixed(1)}, ${(12 - 5).toFixed(1)}, ${(12 * 5).toFixed(1)} and ${12 / 5}.`, `أربع أزرار و<b>listener واحد</b>. مع 12 و 5 النتايج: <span class="ltr">${(12 + 5).toFixed(1)}, ${(12 - 5).toFixed(1)}, ${(12 * 5).toFixed(1)}, ${12 / 5}</span>`)}
          <${N} s=${8} a=${9} b=${20} />
          ${S('The slides give no solution; this one is ours.', 'السلايدات من غير حل، والحل ده بتاعنا.')}`, 8),

        page(html`
          <${H3}>${t('Book: the sum in a Toast', 'الكتاب: المجموع في Toast')}</${H3}>
          ${S('Two EditTexts and one Button in a <b>RelativeLayout</b>.', 'خانتين EditText وزرار، جوه <b>RelativeLayout</b>.')}
          <${N} s=${8} a=${23} b=${32} />
          <${Box} kind="watch">${S('<code>String.valueOf(sum)</code> is needed: the toast text must be <b>text</b>, not an int.', 'الـ <code>String.valueOf(sum)</code> لازمة: الـ toast عايز <b>نص</b> مش int.')}</${Box}>`, 8),

        page(html`
          <${H2}>${t('Bars, menus, pop-ups (book)', 'الـ bars والـ menus والـ pop-ups (الكتاب)')}</${H2}>
          <${TB} cols="96px minmax(0,1fr)" rows=${[[t('Element', 'العنصر'), t('What it is, key names', 'ده إيه، وأسماؤه')], ['Action bar', t('the "header" of the app, for navigation and interaction: <code>getSupportActionBar( )</code>', 'الـ header بتاع التطبيق، للتنقل والتفاعل: <code>getSupportActionBar()</code>')], ['Options menu', t('items in the action bar, defined as an XML menu resource', 'اختيارات في الـ action bar، ومكتوبة كـ XML menu resource')], ['Context menu', t('pops up on a <b>long press</b>: <code>registerForContextMenu( )</code>, <code>onCreateContextMenu( )</code>', 'بتظهر مع <b>الضغطة الطويلة</b>: <code>registerForContextMenu()</code> و <code>onCreateContextMenu()</code>')], ['Dialog', t('a pop-up modal: asks for a decision or gives information; does not fill the screen', 'نافذة بتطلب قرار أو بتدي معلومة، ومش بتملى الشاشة')], ['Notification', t('in the notification area, seen even outside the app', 'في منطقة الإشعارات، وبتتشاف حتى بره التطبيق')]]} />`, 9),

        page(html`
          <${H3}>${t('The names behind them', 'الأسماء اللي وراهم')}</${H3}>
          <${UL} items=${A ? ['الـ options menu: بيتعمل في <code>onCreateOptionsMenu()</code>، والاختيار بييجي في <code>onOptionsItemSelected()</code>، وغالبًا جواها switch على <code>item.getItemId()</code>، وبترجع true لو اتعاملت معاه.', 'الـ dialog: من <code>AlertDialog.Builder</code>، وفيه setTitle و setMessage و setPositiveButton و create و show.', 'الـ <b>DialogFragment</b>: عبارة عن fragment بيظهر كـ dialog فوق الـ activity. ليه lifecycle خاص بيه، فمش بيضيع لما تلف الموبايل.', 'الـ notification: من <code>NotificationCompat.Builder</code> و <code>NotificationManager</code> و <code>notify()</code>. ولما تضغط عليها بتبعت <b>PendingIntent</b>، وده غالبًا بيفتح التطبيق.'] : ['Options menu: inflated in <code>onCreateOptionsMenu( )</code>. The choice arrives in <code>onOptionsItemSelected( )</code>, usually a switch on <code>item.getItemId( )</code>; it returns true when handled.', 'Dialog: <code>AlertDialog.Builder</code> with setTitle, setMessage, setPositiveButton, create, show.', '<b>DialogFragment</b>: a fragment that displays as a modal dialog above the activity. It has its own lifecycle, so it is not lost on rotation.', 'Notification: <code>NotificationCompat.Builder</code>, <code>NotificationManager</code>, <code>notify( )</code>. A click sends a <b>PendingIntent</b>, which usually opens the app.']} />`, 9),

        page(html`
          <${H2}>${t('Which message do I use?', 'أستخدم أنهي رسالة؟')}</${H2}>
          <${UL} items=${A ? ['الـ <b>Toast (T)</b>: معلومة سريعة.', 'الـ <b>Dialog (D)</b>: لازم المستخدم يرد.', 'الـ <b>Notification (N)</b>: ممكن يكون بره التطبيق.'] : ['<b>Toast (T)</b>: quick feedback.', '<b>Dialog (D)</b>: the user must answer.', '<b>Notification (N)</b>: the user may be outside the app.']} />
          <${Sort} id="s1" bins=${[['T', 'Toast'], ['D', 'Dialog'], ['N', 'Notification']]} items=${A ? [['اتحفظ', 0], ['متأكد إنك عايز تمسح الحساب؟', 1], ['وصلتك رسالة والموبايل في جيبك', 2], ['اتنسخ', 0], ['موافق على الشروط؟', 1]] : [['"Saved"', 0], ['"Delete your account?"', 1], ['A new message, phone in your pocket', 2], ['"Copied"', 0], ['"Do you accept the terms?"', 1]]} />`, 9),

        page(html`
          <${H2}>${t('Meet the mini activity', 'اتعرف على الـ mini activity')}</${H2}>
          <${Def}>${X('A <b>fragment</b>, also known as <b>mini activity</b>, represents a <b>reusable portion of your app\'s UI</b>.', 'الـ <b>fragment</b>، واسمه كمان <b>mini activity</b>، هو <b>جزء من الواجهة ينفع تستخدمه أكتر من مرة</b>.')}</${Def}>
          <${Interview} title=${t('The fragment, live', 'لقاء مع الـ fragment')} sub=${t('Our interview, the slide\'s facts', 'اللقاء من عندنا، والمعلومات من السلايد')} lines=${A ? [['إحنا', 'عندك إيه بتاعك إنت؟'], ['هو', '<b>layout</b> خاص بيا، و <b>lifecycle</b> خاص بيا، وبتعامل مع الـ <b>input events</b> بتاعتي.'], ['إحنا', 'يعني مستقل؟'], ['هو', 'لأ، <b>مقدرش أعيش لوحدي</b>. لازم يستضيفني <b>activity أو fragment تاني</b>.'], ['إحنا', 'والـ views بتاعتك؟'], ['هو', 'بتبقى جزء من الـ view hierarchy بتاعة المضيف.']] : [['Us', 'What do you own?'], ['Fragment', 'My <b>own layout</b>, my <b>own lifecycle</b>, and I handle my <b>own input events</b>.'], ['Us', 'So you are independent?'], ['Fragment', 'No. I <b>can\'t live on my own</b>. I must be <b>hosted by an activity or another fragment</b>.'], ['Us', 'And your views?'], ['Fragment', 'My view hierarchy becomes part of, or attaches to, the host\'s.']]} />`, 10),

        page(html`
          <${H2}>${t('Why bother?', 'وليه أصلًا؟')}</${H2}>
          ${S('Fragments introduce <b>modularity and reusability</b> into the UI of an activity: they divide it into <b>discrete chunks</b>.', 'الـ fragments بتدي الواجهة <b>modularity و reusability</b>، عشان بتقسمها <b>حتت منفصلة</b>.')}
          <${Two} a=${['Activity', t('The place for <b>global elements</b> around the user interface, such as a navigation drawer.', 'مكان الحاجات <b>العامة</b> حوالين الواجهة، زي الـ navigation drawer.')]} b=${['Fragment', t('Defines and manages the UI of <b>a single screen or portion of a screen</b>.', 'بيعرف ويدير واجهة <b>شاشة واحدة أو جزء من شاشة</b>.')]} />
          ${S('You can use <b>multiple instances of the same fragment class</b>:', 'ينفع تستخدم <b>كذا نسخة من نفس الـ fragment class</b>:')}
          <${UL} items=${A ? ['في نفس الـ activity', 'في كذا activity', 'أو حتى جوه fragment تاني'] : ['within the same activity', 'in multiple activities', 'even as a child of another fragment']} />`, 10),

        page(html`<${Box} kind="exam">${mq('q22', /It defines and manages its own layout/)}</${Box}><${Hand}>${t('Word for word the sentence of the slide.', 'دي جملة السلايد بالحرف.')}</${Hand}>`, 10),
        page(html`<${Box} kind="exam">${mq('q20', /displays a part of an activity on the screen/)}<${Gap} h=${12} />${mq('q3', /introduces modularity and reusability/)}</${Box}>`, 10),

        page(html`
          <${H2}>${t('One app, two screen sizes', 'تطبيق واحد ومقاسين شاشة')}</${H2}>
          <${TB} cols="82px 1fr 1fr" rows=${[['', t('Tablet (larger)', 'الـ tablet (أكبر)'), t('Handset (smaller)', 'الموبايل (أصغر)')], [t('Navigation', 'التنقل'), 'static navigation drawer', 'bottom navigation bar'], [t('List', 'القايمة'), 'grid layout', 'linear layout'], [t('Selecting an item', 'اختيار عنصر'), t('Activity A holds both; <b>updates</b> Fragment B', 'الاتنين في Activity A، والاختيار <b>بيحدّث</b> Fragment B'), t('<b>starts</b> Activity B, which contains Fragment B', 'الاختيار <b>بيشغّل</b> Activity B، وجواها Fragment B')]]} />
          ${S('Managing all this in the activity is unwieldy. So separate them: <b>the activity displays the correct navigation UI, the fragment displays the list with the proper layout</b>.', 'لو الـ activity شالت كل ده هتبقى لخبطة. فبنقسم الشغل: <b>الـ activity عليها الـ navigation المناسب، والـ fragment عليه القايمة بالـ layout المناسب</b>.')}
          <${Hand}>${t('The same two fragment classes, reused.', 'نفس الاتنين classes، استخدمناهم تاني.')}</${Hand}>`, 11),

        FigP('Tablet or handset?', 'على tablet ولا موبايل؟', 'mo-4-screens', 11),

        page(html`
          <${H2}>${t('Changing while running', 'التغيير والتطبيق شغال')}</${H2}>
          <${UL} items=${A ? ['طول ما الـ activity في حالة <b>STARTED</b> أو أعلى، تقدر <b>تضيف أو تبدل أو تشيل</b> fragments.', 'وممكن تسجل التغييرات في <b>back stack بتديره الـ activity</b>، عشان تقدر ترجع فيها.'] : ['While the activity is in the <b>STARTED</b> lifecycle state or higher, fragments can be <b>added, replaced, or removed</b>.', 'A record of these changes can be kept in a <b>back stack that is managed by the activity</b>, so the changes can be reversed.']} />
          <${H3}>${t('Lifecycle: tied to the host', 'الـ lifecycle مربوط بالمضيف')}</${H3}>
          <${Box} kind="exam" title=${t('Write this sentence', 'اكتب الجملة دي')}>${Q('"when the activity is paused, all the fragments available in the activity will also be stopped"')}</${Box}>
          ${S('The book is more exact: activity <b>paused</b>, fragment paused; activity <b>destroyed</b>, fragment destroyed ‡.', 'والكتاب أدق: لو الـ activity <b>paused</b> يبقى الـ fragment paused، ولو <b>destroyed</b> يبقى destroyed ‡. في المقالي اكتب جملة السلايد.')}`, 11),

        page(html`
          <${H2}>${t('Ten callbacks, five pairs (book)', 'عشر callbacks في خمس أزواج (الكتاب)')}</${H2}>
          ${S('Down the left side to enter, up the right side to leave.', 'العمود الشمال وإنت داخل، واليمين وإنت خارج.')}
          <${Stairs} id="st" text=${A ? { onAttach: 'الـ fragment اتربط بالـ activity لأول مرة.', onCreate: 'تجهيز البيانات اللي لازم تفضل، مش الـ views.', onCreateView: 'الواجهة هتترسم دلوقتي، والـ method دي بترجع الـ view.', onStart: 'الـ fragment بقى ظاهر.', onResume: 'الـ fragment بقى active.', onPause: 'أول إشارة إن المستخدم ماشي. احفظ التغييرات هنا.', onStop: 'الـ fragment هيقف.', onDestroyView: 'الـ view بتاع الـ fragment بيتشال.', onDestroy: 'آخر تنضيف، ومش مضمون إنها تتنادى.', onDetach: 'الـ fragment اتشال من الـ activity.' } : { onAttach: 'The fragment is first associated with (added to) an activity.', onCreate: 'Initialize data that must be kept, not the views.', onCreateView: 'The user interface is about to be drawn; it returns the view.', onStart: 'The fragment gets visible.', onResume: 'The fragment becomes active.', onPause: 'First indication that the user is leaving; commit changes here.', onStop: 'The fragment is going to be stopped.', onDestroyView: 'The view of the fragment is being removed.', onDestroy: 'Final clean up; not guaranteed to be called.', onDetach: 'The fragment is removed from the activity.' }} />
          ${S('Like the activity, with four <b>additional steps</b>: onAttach, onCreateView, onDestroyView, onDetach.', 'زي الـ activity، وزايد عليها <b>أربع خطوات</b>: onAttach و onCreateView و onDestroyView و onDetach.')}`, 12),

        page(html`
          <${H2}>${t('Three types of fragments (book)', 'أنواع الـ fragments التلاتة (الكتاب)')}</${H2}>
          <${OL} items=${A ? ['الـ <b>single frame</b> fragments: للموبايلات، و fragment واحد بس ظاهر كـ view.', 'الـ <b>list</b> fragments: فيها list view خاصة.', 'الـ <b>fragments transaction</b>: تنقل من fragment للتاني.'] : ['<b>Single frame</b> fragments: hand-held devices, only one fragment is shown as a view.', '<b>List</b> fragments: have a special list view.', '<b>Fragments transaction</b>: move from one fragment to another.']} />
          <${Box} kind="brain">${S('Which four callbacks does a fragment have that an activity does not?', 'إيه الأربع callbacks اللي عند الـ fragment ومش عند الـ activity؟')}<${Reveal} id="cb4">${S('onAttach and onDetach, onCreateView and onDestroyView: two mirrored pairs.', 'هم onAttach مع onDetach، و onCreateView مع onDestroyView: زوجين عكس بعض.')}</${Reveal}></${Box}>`, 12),

        page(html`
          <${H2}>${t('Two ways to add a fragment', 'طريقتين تضيف بيهم fragment')}</${H2}>
          <${TB} cols="74px 1fr 1fr" rows=${[['', 'Static', 'Dynamic'], [t('Where', 'فين'), t('mentioned explicitly in the <b>XML</b> file of the activity', 'مكتوب في ملف الـ <b>XML</b> بتاع الـ activity'), t('in Java, with the class <b>FragmentManager</b>', 'في Java، بالـ class اللي اسمه <b>FragmentManager</b>')], [t('At run time', 'وقت التشغيل'), t('<b>cannot be replaced</b>', '<b>ماينفعش يتبدل</b>'), t('can be added, deleted or replaced', 'يتضاف ويتمسح ويتبدل')], [t('Used by', 'مين بيستخدمه'), t('fixed parts of a screen', 'الأجزاء الثابتة من الشاشة'), t('almost all Android apps: it improves the <b>user experience</b>', 'تقريبًا كل التطبيقات، عشان <b>user experience</b> أحسن')]]} />
          <${Hand} big=${true}>${t('Static = stuck.', 'الـ static يعني ثابت.')}</${Hand}>
          ${S('Our memory trick. The rule itself came in the finals of 2025/26 and 2024/25.', 'التذكرة دي من عندنا. أما القاعدة نفسها فجت في final <bdi dir="ltr">2025/26</bdi> و <bdi dir="ltr">2024/25</bdi>.')}`, 13),

        page(html`<${Box} kind="exam">${mq('q21', /this type cannot be replaced during runtime/)}<${Gap} h=${12} />${mq('q23', /When you create a static fragment, it cannot/)}</${Box}>`, 13),
        page(html`<${H2}>${t('True or False: fragments', 'صح ولا غلط: الـ fragments')}</${H2}>${tf('tf2', [/yet it must be hosted/, /two ways to create fragments/, /Multiple instances of the same fragment/])}`, 13),

        page(html`
          <${H2}>${t('Two fragments in five steps', 'اتنين fragments في خمس خطوات')}</${H2}>
          <${OL} items=${A ? ['<b>مشروع جديد</b>: من File اختار New وبعدها New Project، و Empty activity، واللغة Java، والـ minimum SDK.', '<b>ملف activity_main.xml</b>: عنوان و<b>زرارين</b> وعنصر <code>&lt;fragment&gt;</code>، وهو مساحة العرض.', '<b>اتنين classes</b> بيعملوا <code>extends Fragment</code>، وجواهم <code>onCreateView</code> بس.', '<b>ملف layout لكل fragment</b>: نص ولون خلفية مختلف (أخضر <code>#5C52CC57</code> وأزرق <code>#5C3473A6</code>).', '<b>ملف MainActivity.java</b>: الـ method <code>selectFragment</code> بتبدل بينهم.'] : ['<b>New project</b>: File, New, New Project; Empty activity; language Java; minimum SDK.', '<b>activity_main.xml</b>: a heading, <b>two buttons</b>, and the <code>&lt;fragment&gt;</code> element, the area for display.', '<b>Two classes</b> that extend <code>Fragment</code>. They contain only <code>onCreateView( )</code>.', '<b>A layout for each fragment</b>: a text and a different background color (green <code>#5C52CC57</code>, blue <code>#5C3473A6</code>).', '<b>MainActivity.java</b>: <code>selectFragment( )</code> switches between them.']} />
          <${Hand}>${t('How many? A class each, a layout each, then the logic.', 'كام واحد؟ لكل واحد class و layout، وبعدها المنطق.')}</${Hand}>`, 14),

        page(html`
          <${H3}>${t('Step 2: the area in the XML', 'الخطوة 2: المساحة في الـ XML')}</${H3}>
          <div className="hf-mob4-sm"><${N} s=${14} a=${2} b=${8} /></div>
          ${S('<code>android:name</code> is the class shown first. Each of the two buttons has <code>android:onClick="selectFragment"</code>.', 'الـ <code>android:name</code> هو الـ class اللي بيظهر الأول. وكل زرار فيه <code>android:onClick="selectFragment"</code>.')}
          ${S('In new apps the area is an empty container such as FrameLayout or FragmentContainerView, with the androidx Fragment classes ‡.', 'وفي التطبيقات الجديدة المساحة بتبقى container فاضي زي FrameLayout أو FragmentContainerView، مع androidx Fragment classes ‡.')}`, 14),

        page(html`
          <${H3}>${t('Step 3: the class', 'الخطوة 3: الـ class')}</${H3}>
          <${N} s=${14} a=${12} b=${21} />
          ${S('It <b>inflates the UI and returns the root of the fragment layout</b>. A fragment without UI returns <b>null</b>.', 'بتعمل <b>inflate للواجهة وترجع الـ root بتاع الـ layout</b>. ولو الـ fragment من غير UI ترجع <b>null</b>.')}
          ${S('FragmentTwo is the same, with <code>R.layout.fragment_two</code>.', 'والـ FragmentTwo زيه بالظبط، بس بـ <code>R.layout.fragment_two</code>.')}
          ${S('The order to remember:', 'الترتيب اللي تحفظه:')}
          <${Code} lines=${['FragmentManager', '→ beginTransaction( )', '→ replace( ) → commit( )']} />`, 14),

        page(html`
          <${H3}>${t('Step 5: the replacing logic', 'الخطوة 5: منطق التبديل')}</${H3}>
          <${N} s=${14} a=${24} b=${37} />
          <${Box} kind="watch">${S('Without <b>commit( )</b> the change is not effective.', 'من غير <b>commit</b> التغيير ملوش أي تأثير.')}</${Box}>`, 14),

        FigP('Click button2, then button1', 'اضغط button2 وبعدها button1', 'mo-4-swap', 14),

        page(html`
          <${Box} kind="watch">${S('This example writes a <code>&lt;fragment&gt;</code> in XML <b>and</b> replaces it by code, although a static fragment cannot be replaced. For the exam keep the rule: <b>static = cannot be replaced</b>.', 'المثال ده كاتب <code>&lt;fragment&gt;</code> في الـ XML <b>وكمان</b> بيبدله بالكود، مع إن الـ static ماينفعش يتبدل. في الامتحان القاعدة ثابتة: <b>الـ static مايتبدلش</b>.')}</${Box}>
          <${Box} kind="pencil">${S('Match each call to its job.', 'وصّل كل نداء بشغلته.')}
          <${Match} id="m2" left=${['getFragmentManager', 'beginTransaction', 'replace', 'commit']} right=${A ? ['ينفذ التغييرات', 'يجيب المدير', 'يفتح قايمة تغييرات', 'يحدد المساحة والـ fragment'] : ['runs the changes', 'gets the manager', 'opens the list', 'area + new fragment']} answer=${[1, 2, 3, 0]} /></${Box}>`, 14),

        page(html`
          <${Box} kind="exam" title="Final 2025/2026 (6 marks)">${Q('Compare between broadcast receivers and listeners.')}</${Box}>
          <${Fireside} sub=${t('Tonight: who really listens?', 'الليلة: مين اللي بيسمع بجد؟')} />
          <${Chat} names=${['Listener', 'Receiver']} lines=${A ? [[0, 'أنا بسمع <b>المستخدم على عنصر واحد</b>.'], [1, 'وأنا بسمع <b>السيستم والتطبيقات التانية</b>.'], [0, 'لو التطبيق اتقفل، أنا مش موجود ‡.'], [1, 'النوع الـ static مني لسه شغال!']] : [[0, 'I hear the <b>user on one view</b>.'], [1, 'I hear <b>the system and other apps</b>.'], [0, 'App closed? I do not exist ‡.'], [1, 'My static type still works!']]} />
          ${S('Common point: both wait for an event, then run a <b>callback method</b>.', 'المشترك: الاتنين مستنيين حدث، وبعدها بتشتغل <b>callback method</b>.')}`, 15),

        page(html`
          <${H3}>${t('Write it as a table', 'اكتبها جدول')}</${H3}>
          <${TB} cols="78px 1fr 1fr" rows=${[['', 'Listener', 'Receiver'], [t('What', 'ده إيه'), t('an interface attached to a view', 'الـ interface متركب على view'), t('a core component: <code>extends Broadcast<wbr>Receiver</code>', 'مكون أساسي: <code>extends Broadcast<wbr>Receiver</code>')], [t('Waits for', 'مستني إيه'), t('a user action on one widget', 'المستخدم يعمل حاجة على عنصر'), t('broadcasts (intents): low battery, boot completed', 'رسايل broadcast: البطارية ضعيفة، الموبايل فتح')], [t('Method', 'الـ method'), '<code>onClick(View v)</code>', '<code>onReceive( Context, Intent)</code>'], [t('Register', 'التسجيل'), t('in code: <code>setOnClick Listener( )</code>', 'في الكود: <code>setOnClick Listener()</code>'), t('manifest (static) or <code>register<wbr>Receiver( )</code>', 'في الـ manifest أو <code>register<wbr>Receiver()</code>')], [t('Scope', 'النطاق'), t('inside its activity ‡', 'جوه الـ activity بتاعته ‡'), t('system and other apps', 'السيستم والتطبيقات التانية')], [t('App closed', 'والتطبيق مقفول'), t('does not work ‡', 'مش شغال ‡'), t('static type works', 'الـ static شغال')], ['UI', t('belongs to a view', 'تابع لـ view'), t('has none', 'ملوش')]]} />`, 15),

        FigP('Who hears it?', 'مين هيسمع؟', 'mo-4-hear', 15),

        page(html`
          <${H2}>${t('Essay corner', 'ركن المقالي')}</${H2}>
          <${Box} kind="pencil">${Q('What is a fragment in Android? Describe the way it works.')}
          <${Reveal} id="es1"><${UL} items=${A ? ['هو <b>mini activity</b>: جزء من الواجهة reusable.', 'ليه layout و lifecycle و input events خاصين بيه.', 'لازم يستضيفه activity أو fragment تاني، والـ views بتاعته بتتركب على المضيف.', 'بيتضاف أو يتبدل أو يتشال والـ activity في STARTED أو أعلى، والتغييرات في back stack.', 'الـ lifecycle بتاعه مربوط بالـ activity.'] : ['A <b>mini activity</b>: a reusable portion of the UI.', 'Own layout, own lifecycle, own input events.', 'Must be hosted by an activity or another fragment; its views attach to the host\'s.', 'Added, replaced or removed while the activity is STARTED or higher; changes go in a back stack.', 'Its lifecycle follows the host activity.']} /></${Reveal}></${Box}>
          ${S('Practice these on paper too: static against dynamic, the five steps, TextView against EditText against Button, listener against receiver (no slide has that table: ours is built from here and Lecture 7).', 'واتدرب على دول كمان على ورقة: الـ static قصاد الـ dynamic، والخمس خطوات، والفرق بين TextView و EditText و Button، والـ listener قصاد الـ receiver (جدوله مش في السلايدات، جمعناه من هنا ومن المحاضرة 7).')}`, t('Essay corner', 'ركن المقالي')),

        page(html`
          <${Bullets} items=${A ? ['الـ View هي أب كل العناصر. الـ TextView للعرض، والـ EditText للكتابة.', 'الـ Button من TextView، والـ ImageButton من ImageView.', 'الـ setContentView الأول، وبعدها findViewById.', 'الـ setOnClickListener بتركب، و Android بينادي onClick.', 'الـ Toast: بياخد Context و Text و Duration، ومن غير show مفيش حاجة.', 'الـ fragment: ليه layout و lifecycle و input events، ولازم مضيف.', 'الـ static مايتبدلش. والـ dynamic بالـ FragmentManager: الأول beginTransaction وبعدها replace وبعدها commit.', 'الـ listener للمستخدم، والـ receiver للسيستم والتطبيقات.'] : ['View is the superclass. TextView shows, EditText takes input.', 'Button is a TextView; ImageButton is an ImageView.', 'setContentView first, then findViewById.', 'setOnClickListener attaches; Android calls onClick.', 'Toast: Context, Text, Duration. No show( ), no message.', 'Fragment: own layout, lifecycle, input events; needs a host.', 'Static cannot be replaced. Dynamic uses FragmentManager: beginTransaction, replace, commit.', 'Listener: the user. Receiver: the system and other apps.']} />`, t('Bullet points', 'الخلاصة')),

        page(html`
          <div className="hf-end">
            <${H1}>${t('Your screen answers now', 'شاشتك بقت بترد')}</${H1}>
            <${P}>${t('Close the book and write selectFragment( ) from memory.', 'اقفل الكتاب واكتب selectFragment من دماغك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`, t('The end', 'النهاية'))
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
