// Head First chapter for Software Engineering Lecture 12 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se12')) {
    const s = document.createElement('style'); s.id = 'hf-css-se12';
    s.textContent = `
.hfb .hf-se12-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se12-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se12-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se12-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se12-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se12-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se12-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se12-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se12-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se12-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se12-two p{ line-height:1.55; }
.hfb .hf-se12-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:secn; }
.hfb .hf-se12-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:secn; }
.hfb .hf-se12-ol li::before{ content:counter(secn); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se12-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se12-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se12-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se12-tabs{ display:flex; gap:4px; }
.hfb .hf-se12-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se12-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se12-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se12-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se12-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se12-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se12-pick{ display:grid; gap:3px; }
.hfb .hf-se12-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se12-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se12-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se12-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se12-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se12-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-se12-chips{ display:grid; grid-template-columns:repeat(4,1fr); gap:5px; }
.hfb .hf-se12-chips button{ font:800 15px/1 var(--mono); min-height:36px; border-radius:7px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-se12-chips button[aria-pressed="true"]{ border-color:var(--hf-k); box-shadow:0 0 0 1.5px var(--hf-k); background:color-mix(in srgb, var(--hf-k) 18%, var(--paper)); }
`;
    document.head.appendChild(s);
  }

  // pick the boundary values of a range; the answer is computed from the range
  function RangeLab() {
    const ar = useAr(), R = [{ a: 18, b: 60, chips: [0, 17, 18, 40, 45, 60, 61, 100], en: 'An age from 18 to 60', ar: 'السن من 18 لـ 60' }, { a: 1, b: 12, chips: [-5, 0, 1, 6, 9, 12, 13, 50], en: 'A month from 1 to 12', ar: 'الشهر من 1 لـ 12' }];
    const [k, setK] = H.K.useSlot('rl:k', 0), [pick, setPick] = H.K.useSlot('rl', {}), [seen, setSeen] = H.K.useSlot('rl:s', {});
    const r = R[k], mine = pick[k] || [], must = [r.a - 1, r.a, r.b, r.b + 1], inside = x => x > r.a && x < r.b;
    const miss = must.filter(x => !mine.includes(x)), mid = mine.filter(inside), extra = mine.filter(x => !must.includes(x) && !inside(x));
    const L = xs => '<bdi dir="ltr">' + xs.join(', ') + '</bdi>', put = v => setPick(Object.assign({}, pick, { [k]: v })), mark = v => setSeen(Object.assign({}, seen, { [k]: v }));
    const msg = !seen[k] ? (ar ? 'اختار خمس قيم: الحدين، واللي بره كل حد بواحد، وقيمة واحدة من النص.' : 'Choose five values: both boundaries, one step outside each, and one middle value.')
      : miss.length ? (ar ? 'ناقصك من قيم الحدود: ' : 'Boundary values still missing: ') + L(miss)
        : extra.length ? (ar ? 'بعيد عن الحد، والمجموعة دي متغطية خلاص: ' : 'Far from the edge, and that group is already covered: ') + L(extra)
          : mid.length !== 1 ? (ar ? 'محتاج قيمة <b>واحدة</b> بس من النص.' : 'You need exactly <b>one</b> middle value.')
            : (ar ? 'تمام! القيم دي بتغطي التلات مجموعات والحدود كلها.' : 'Right! These five cover the three partitions and every boundary.');
    return html`<div className="hf-se12-game hf-in">
      <div className="hf-se12-tabs">${R.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} onClick=${() => setK(j)}>${H.K.T(ar ? x.ar : x.en)}</button>`)}</div>
      <div className="hf-se12-chips" dir="ltr">${r.chips.map(x => html`<button key=${x} aria-pressed=${String(mine.includes(x))} onClick=${() => { put(mine.includes(x) ? mine.filter(y => y !== x) : mine.concat(x)); mark(false); }}>${x}</button>`)}</div>
      <p className="hf-se12-fb" style=${{ minHeight: '58px' }}>${H.K.T(msg)}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${!mine.length} onClick=${() => mark(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => { put(must.concat(r.chips.find(inside))); mark(true); }}>${ar ? 'ورّيني' : 'Show me'}</button></div></div>`;
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se12-game hf-in">
      <div className="hf-se12-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se12-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se12-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se12-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.se && window.AR.se.lectures && window.AR.se.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-se12-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se12-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se12-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-se12-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      mq2: (a, ra, b, rb) => html`<${Box} kind="exam">${ask(a, ra, true)}<${K.Gap} h=${10} />${ask(b, rb, true)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  H.chapters.se[12] = {
    title: 'Software Testing', kicker: 'Chapter 12', run: 'software testing',
    ar: { title: 'اختبار السوفتوير', kicker: 'الفصل 12', run: 'اختبار السوفتوير' },
    pages(K, kit) {
      const { A, t, small, pg, h1, h2, p, def, hand, grow, brain, watch, pencil, say, ol, ul, tb, two, fig, pre, mq, mq2, wq } = tools(K, kit, 12);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Go, P, Reveal } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('One question first', 'سؤال واحد الأول'),
          small('You wrote a program. You ran it with 70 and with 30, and both answers were right. Your friend asks: <b>"So it is correct?"</b>', 'كتبت برنامج وجربته بـ 70 وبـ 30 والإجابتين طلعوا صح. صاحبك بيسألك: <b>يبقى البرنامج سليم؟</b>'),
          brain('What do you answer? Keep it in your head; page 4 will check you.', 'هترد تقول إيه؟ خلي الرد في دماغك، وصفحة 4 هتراجعك.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['What testing is, and what debugging is', 'Verification, validation, the V-model', 'The five stages (the essay question)', 'Static and dynamic testing', 'Top-down, stubs, bottom-up', 'Test cases and partitions', 'Testing tools'],
            ['يعني إيه testing ويعني إيه debugging', 'الـ verification والـ validation والـ V-model', 'المراحل الخمسة (سؤال المقال)', 'الـ static والـ dynamic testing', 'الـ top-down والـ stubs والـ bottom-up', 'الـ test cases والمجموعات', 'أدوات الاختبار']),
          grow(), hand('"Ours" = our example. ‡ = not on the slides, or the slide has an error.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني مش في السلايدز أو السلايد فيها غلطة.')),

        pg(t('What program testing is', 'يعني إيه program testing'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">12</span><span className="t">${A ? html`الفصل 12<br/>اختبار السوفتوير` : html`Chapter twelve<br/>Software testing`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Break It Before the Customer Does', 'اكسره قبل ما العميل يكسره')}</${H1}></div>`,
          say('dev', 'My program works. I tried it myself!', 'البرنامج بتاعي شغال. أنا جربته بنفسي!'),
          say('lens', 'Good. Now let me try to make it <b>fail</b>.', 'جميل. سيبني بقى أحاول <b>أوقعه</b>.', true),
          p('Testing is a <b>destructive process</b>. It tries to make the program behave in a way its designer <b>did not intend</b>.', 'الاختبار <b>عملية هدم</b> (destructive). بيحاول يخلي البرنامج يتصرف بشكل المصمم <b>ماكانش قاصده</b>.'),
          grow(), hand('A test that finds an error is a good test.', 'الاختبار اللي يلاقي غلطة اختبار ناجح.')),

        pg(null,
          h1('The definition', 'التعريف'),
          def('<b>Program testing</b> is that part of the <b>validation process</b> which is normally carried out <b>during implementation</b> and also, in a different form, <b>when implementation is complete</b>.', 'الـ <b>program testing</b>: جزء من الـ <b>validation process</b>، بيتعمل <b>أثناء الـ implementation</b>، وكمان بشكل تاني <b>لما الـ implementation يخلص</b>.'),
          ul(['It involves <b>exercising the program using data similar to the real data</b> the program is designed to execute.', '<b>Testing</b> is the process of <b>establishing the existence of program errors</b>.', 'It is intended to cause a program to behave in a manner <b>not intended</b> by its designer or implementer.'],
            ['بنشغّل البرنامج ببيانات <b>شبه البيانات الحقيقية</b> (real data) اللي اتعمل عشانها.', 'الـ <b>testing</b> معناه <b>نثبت إن فيه أخطاء موجودة</b> في البرنامج.', 'الهدف نخلي البرنامج يتصرف بشكل المصمم أو المبرمج <b>ماكانوش قاصدينه</b>.']),
          watch('The exam changed one word: "similar to the <b>non-real</b> data". False. It is the <b>real</b> data.', 'الامتحان غيّر كلمة واحدة وكتب <b>non-real</b> data. دي غلط، الصح <b>real</b>.')),

        pg(null,
          h1('What testing can never do', 'اللي الاختبار عمره ما يعمله'),
          def('Testing can only demonstrate the <b>presence</b> of an error in a program; it <b>cannot</b> demonstrate their <b>absence</b>.', 'الاختبار بيثبت <b>وجود</b> خطأ (presence)، و<b>ميقدرش</b> يثبت <b>عدم وجود</b> أخطاء (absence).'),
          small('So testing can <b>never show that a program is correct</b>. Undetected errors may exist even after the <b>most comprehensive</b> testing. (That is the answer to page 1.)', 'يعني الاختبار <b>عمره ما يثبت إن البرنامج صح</b>. ممكن يفضل فيه أخطاء محدش شافها حتى بعد <b>أشمل اختبار</b>. ودي إجابة سؤال أول صفحة.'),
          small('<b>And yet:</b> program testing is the <b>only technique used to validate a program in most programming organizations</b>. Program <b>verification and inspection</b> are <b>not widely used</b> validation techniques.', '<b>ومع ذلك</b>: الـ testing هو <b>الطريقة الوحيدة</b> للـ validation في معظم شركات البرمجة. أما الـ <b>verification والـ inspection</b> فالسلايد بتقول إنهم <b>مش منتشرين</b>.'),
          grow(), hand('100 green tests: no error found. Not: no error.', 'مية اختبار ناجح معناهم "ملقيناش غلط"، مش "مفيش غلط".')),

        pg(null, mq('q-pt', /The part of the validation process/)),

        pg(t('Testing versus debugging', 'الـ testing والـ debugging'),
          h1('Finding is not fixing', 'إنك تلاقيها غير إنك تصلحها'),
          def('<b>Debugging</b> is the process of <b>locating where these errors occurred in the program and correcting the code</b> which is incorrect.', 'الـ <b>debugging</b>: <b>نلاقي مكان الأخطاء في البرنامج ونصلح الكود</b> الغلط.'),
          tb('72px 1fr 1fr', [['', 'Testing', 'Debugging'], [['Meaning', 'المعنى'], ['errors exist', 'فيه أخطاء'], ['locate and correct them', 'نلاقيها ونصلحها']], [['Question', 'السؤال'], ['Is there an error?', 'فيه غلطة؟'], ['Where is it, and how is it fixed?', 'فين؟ وتتصلح إزاي؟']], [['Result', 'الناتج'], ['a list of failed test cases ‡', 'قايمة test cases فشلت ‡'], ['corrected code, tested again ‡', 'كود متصلح ويتجرب تاني ‡']], [['Who', 'مين'], ['tester or programming team', 'الـ tester أو فريق البرمجة'], ['the programmer ‡', 'المبرمج ‡']]]),
          grow(), small('<b>Order:</b> test, find a failure, debug, then <b>test again</b>, because a correction can bring in a new error ‡.', '<b>الترتيب</b>: نختبر، نلاقي مشكلة، نعمل debugging، و<b>نختبر تاني</b>، لأن التصليح ممكن يعمل غلطة جديدة ‡.')),

        pg(null, fig('se-12-loop', 'One wrong character', 'حرف واحد غلط')),
        pg(null, mq('q-deb', /Software Debugging is known as/)),

        pg(null,
          h2('And the tester? What is the goal?', 'طب الـ tester هدفه إيه؟'),
          def('<b>Goal of a software tester ‡:</b> to find bugs, find them <b>as early as possible</b>, and <b>make sure they get fixed</b>.', '<b>هدف الـ tester</b> ‡: يلاقي الـ bugs، ويلاقيها <b>بدري على قد ما يقدر</b>، و<b>يتأكد إنها اتصلحت</b>.'),
          small('The tester follows the bug until it is closed. Writing the correction is the programmer\'s job.', 'الـ tester بيفضل ورا الـ bug لحد ما تتقفل. وكتابة التصليح شغل المبرمج.'),
          small('No slide we have states this sentence, but the 2025/26 exam asked it.', 'الجملة دي مش في أي سلايد معانا، بس امتحان <bdi dir="ltr">2025/26</bdi> سأل عنها.'),
          mq('q-goal', /The goal of a software tester/)),
        pg(t('Verification, validation, V-model', 'الـ verification والـ validation'),
          h1('Two words that look the same', 'كلمتين شبه بعض'),
          two(['Verification', 'The software <b>meets its specification</b>.<br/>"Are we building the product <b>right</b>?" ‡', 'السوفتوير <b>مطابق للـ specification</b>.<br/>هل بنبنيه <b>صح</b>؟ ‡'], ['Validation', 'The software <b>meets the customer\'s requirements</b>.<br/>"Are we building the <b>right product</b>?" ‡', 'السوفتوير <b>بيحقق متطلبات العميل</b>.<br/>هل بنبني <b>الحاجة الصح</b>؟ ‡']),
          pencil(t('Which word?', 'أنهي كلمة؟'), 'Our scenes. R = verification, L = validation.', 'مواقف من عندنا. R للـ verification و L للـ validation.'),
          html`<${Sort} id="s-vv" bins=${[['R', 'Verification'], ['L', 'Validation']]} items=${[[t('The report has the 5 columns written in the specification', 'التقرير فيه الخمس أعمدة المكتوبين في الـ specification'), 0], [t('The customer says: this is what I needed', 'العميل قال: هو ده اللي كنت محتاجه'), 1], [t('It does what was written, but not what the customer needs. Which one failed?', 'بيعمل المكتوب، بس مش اللي العميل محتاجه. أنهي واحدة فشلت؟'), 1]]} />`),
        pg(null, mq('q-ver', /software meets its specification/)),
        pg(null, mq('q-val', /meets the customer.s Requirement/)),

        pg(null,
          h1('The V-model', 'الـ V-model'),
          small('The V-model incorporates testing into the <b>entire development life cycle</b>. The drawbacks of other models are overcome if testing starts at the <b>beginning</b> of the project.', 'الـ V-model بيدخّل الاختبار في <b>دورة حياة المشروع كلها</b>. ومشاكل الـ models التانية بتتحل لو الاختبار بدأ من <b>أول</b> المشروع.'),
          tb('1.1fr 1fr 1fr', [['Left side', 'Plan from it', 'Right side'], ['Requirements specifications', 'Acceptance test plan', 'Acceptance test'], ['Functional specifications', 'System test plan', 'System test'], ['System design', 'Integration test plan', 'Integration test'], ['Unit design', 'Test cases', 'Unit test'], ['Code', 'bottom of the V', 'Code']], { ltr: true }),
          small('The left arm goes <b>down</b> and carries the word <b>Verification</b>. The right arm goes <b>up</b> and carries <b>Validation</b>. Dotted arrows take each plan from left to right.', 'الدراع الشمال <b>نازل</b> ومكتوب عليه <b>Verification</b>، واليمين <b>طالع</b> ومكتوب عليه <b>Validation</b>. وأسهم منقطة بتنقل كل خطة من الشمال لليمين.')),
        pg(null, fig('se-12-vmodel', 'Walk along the V', 'امشي على الـ V')),
        pg(null,
          h2('What does each test look for?', 'كل اختبار بيدور على إيه؟'),
          tb('92px 1fr', [['Unit testing', ['faults that occur when <b>writing code</b>', 'أخطاء <b>كتابة الكود</b>']], ['Integration testing', ['errors that occur in <b>interfaces</b>', 'أخطاء في <b>الـ interfaces</b>']], ['System test', ['whether the system performs adequately in a <b>production setting</b>', 'السيستم أداؤه كويس في <b>بيئة التشغيل</b> ولا لأ']], ['Acceptance tests', ['performed by the <b>customers</b>: the product meets the <b>business requirements</b>', 'بيعملها <b>العميل</b>: المنتج محقق <b>متطلبات الشغل</b>']]], { nohead: true }),
          small('<b>Your turn:</b> match each document with its test.', '<b>دورك</b>: وصّل كل مرحلة بالاختبار بتاعها.'),
          html`<${Match} id="m-v" left=${['Unit design', 'Requirements', 'System design', 'Functional specs']} right=${['System test', 'Integration test', 'Acceptance test', 'Unit test']} answer=${[3, 2, 1, 0]} />`),

        pg(t('The five stages', 'المراحل الخمسة'),
          h1('Not in one bite', 'مش لقمة واحدة'),
          small('It is <b>unrealistic to attempt to test systems as a single unit</b>. Large systems are built out of <b>sub-systems</b>, built out of <b>modules</b>, which may be built out of <b>procedures</b>.', '<b>مش منطقي نختبر السيستم حتة واحدة</b>. السيستم الكبير مبني من <b>sub-systems</b>، جواها <b>modules</b>، جواها <b>procedures</b>.'),
          small('So the testing process, like the programming process, must <b>proceed in stages</b>, each a <b>logical continuation</b> of the previous one:', 'فالاختبار زي البرمجة لازم يمشي <b>على مراحل</b>، وكل مرحلة <b>تكملة منطقية</b> للي قبلها:'),
          pre(['1. Function (unit) testing', '2. Module testing', '3. Sub-system testing', '4. System (integration) testing', '5. Acceptance testing']),
          grow(), hand('From the smallest piece to the real users.', 'من أصغر حتة لحد المستخدمين الحقيقيين.')),
        pg(null,
          h2('Stages 1 and 2', 'المرحلة الأولى والتانية'),
          def('<b>1. Function (unit) testing:</b> functions making up a module are tested to ensure that they <b>operate correctly</b>.', '<b>1. الـ function (unit) testing</b>: بنختبر الـ functions اللي بتكوّن الـ module ونتأكد إنها <b>شغالة صح</b>.'),
          ul(['Each function should have a <b>single, clearly defined specification</b>.', 'It should <b>not depend on other functions at the same level</b>.'], ['كل function لازم يكون ليها <b>specification واحدة واضحة</b>.', 'ولازم <b>متعتمدش على functions تانية في نفس المستوى</b>.']),
          def('<b>2. Module testing:</b> a module is made up of a number of functions, which <b>may cooperate</b> with each other. It should be tested as a <b>stand-alone entity</b>, <b>without the presence of other system modules</b>.', '<b>2. الـ module testing</b>: الـ module فيه كذا function <b>ممكن يتعاونوا</b> مع بعض. وبيتختبر <b>لوحده</b> (stand-alone entity) <b>من غير باقي الـ modules</b>.'),
          grow(), hand('Ours ‡: calcFees() alone, then the Payment module alone.', 'مثال من عندنا ‡: حساب المصاريف لوحده، وبعده module الدفع لوحده.')),
        pg(null,
          h2('Stages 3, 4 and 5', 'المراحل التالتة والرابعة والخامسة'),
          small('<b>3. Sub-system testing:</b> modules are put together. <b>Concentrate on testing module interfaces</b>, under the assumption that the <b>modules themselves are correct</b>.', '<b>3. الـ sub-system testing</b>: بنجمع الـ modules و<b>نركز على الـ interfaces</b> بينهم، على أساس إن <b>كل module لوحده صح</b>.'),
          small('<b>4. System testing (integration testing):</b> sub-systems are integrated into the <b>entire system</b>. It validates that the system provides the <b>functions specified in the requirements</b>, and that its <b>dynamic characteristics</b> match those in the requirements definition.', '<b>4. الـ system (integration) testing</b>: بنجمع <b>السيستم كله</b>. بنتأكد إنه بيعمل <b>الوظايف المكتوبة في المتطلبات</b>، وإن الـ <b>dynamic characteristics</b> بتاعته زي المكتوب فيها.'),
          small('<b>5. Acceptance testing:</b> testing the system with <b>real data</b>. It demonstrates errors in the <b>system requirement definition</b>, and may show that the system does not exhibit the expected <b>performance and functionality</b>.', '<b>5. الـ acceptance testing</b>: بنختبر السيستم ببيانات <b>حقيقية</b>. بيكشف أخطاء في <b>تعريف المتطلبات نفسه</b>، وممكن يبين إن <b>الأداء والوظايف</b> مش زي المتوقع.'),
          watch('In these slides <b>integration testing</b> is another name for <b>stage 4</b>. In the V-model, <b>integration test and system test are two different boxes</b>. Answer with the names of the lecture that the question follows.', 'في السلايدز دي الـ <b>integration testing</b> اسم تاني <b>للمرحلة الرابعة</b>. لكن في الـ V-model هما <b>صندوقين مختلفين</b>. جاوب بأسامي المحاضرة اللي السؤال منها.')),
        pg(null, fig('se-12-stages', 'The registration system grows', 'سيستم التسجيل بيكبر')),
        pg(null, pencil(t('Which stage is it?', 'دي أنهي مرحلة؟'), 'Our scenes on a registration system.', 'مواقف من عندنا على سيستم التسجيل.'),
          html`<${Game} id="g-st" ask=${['Pick the stage.', 'اختار المرحلة.']} choices=${['Function testing', 'Module testing', 'Sub-system testing', 'System testing', 'Acceptance testing']} scenes=${[
            { a: 2, en: 'Payment and Registration work alone. Now we check what one sends to the other.', ar: 'الـ Payment والـ Registration شغالين لوحدهم. دلوقتي بنراجع اللي رايح من واحد للتاني.', w: 'the test is about the module interface.', wa: 'الاختبار على الـ interface بين الـ modules.' },
            { a: 4, en: 'The office uses the system with this term\'s real students.', ar: 'المكتب بيستخدم السيستم بطلبة الترم الحقيقيين.', w: 'real data is the key word.', wa: 'الكلمة المهمة هي البيانات الحقيقية.' },
            { a: 0, en: 'calcFees(12) must return the fees of 12 hours.', ar: 'دالة <code>calcFees(12)</code> لازم ترجع مصاريف 12 ساعة.', w: 'one function with one clear specification.', wa: 'دي function واحدة وليها specification واضحة.' },
            { a: 3, en: 'All sub-systems are together. Does it answer as fast as the requirements say?', ar: 'كل الـ sub-systems مع بعض. بيرد بالسرعة المكتوبة في المتطلبات؟', w: 'the entire system and its dynamic characteristics.', wa: 'السيستم كله والـ dynamic characteristics بتاعته.' },
            { a: 1, en: 'Payment is run without any other module.', ar: 'شغلنا الـ Payment من غير أي module تاني.', w: 'a module as a stand-alone entity.', wa: 'الـ module متجرب لوحده.' }]} />`),
        pg(null, wq('w-st', 'Finals 2021/22, 2022/23, Spring 2023/24, 2024/25; Revision sheet', 'Explain the major stages of the testing process. <i>(5 marks)</i>', ['<b>Function (unit) testing:</b> the functions of a module operate correctly; a single, clearly defined specification; not dependent on functions at the same level.', '<b>Module testing:</b> functions which may cooperate; tested as a stand-alone entity, without other system modules.', '<b>Sub-system testing:</b> modules put together; concentrates on module interfaces, assuming the modules are correct.', '<b>System (integration) testing:</b> the entire system provides the functions specified in the requirements; dynamic characteristics match.', '<b>Acceptance testing:</b> with real data; demonstrates errors in the system requirement definition.'])),
        pg(null, mq2('q-coop', /A module is made up of a number of functions/, 'q-alone', /A module should be tested as a stand-alone/)),
        pg(null, mq2('q-acc', /Acceptance testing is the process/, 'q-real', /similar to the non-real data/)),

        pg(t('Who tests, and when to plan', 'مين بيختبر وإمتى نخطط'),
          h1('Who, when, how many at once', 'مين، وإمتى، وكام واحد مرة واحدة'),
          tb('104px 1fr', [[['Function and module', 'الـ function والـ module'], ['the <b>implementation team</b> of the function or the <b>programming team</b>, <b>without a formal test specification</b>', '<b>فريق البرمجة</b> اللي كاتبهم، <b>من غير وثيقة اختبار رسمية</b>']], [['The other stages', 'باقي المراحل'], ['the procedure is <b>formally specified</b> and set out in the <b>project plan</b>', 'الخطوات <b>مكتوبة رسمي</b> وموجودة في الـ <b>project plan</b>']]], { nohead: true }),
          ul(['<b>Start test planning at a relatively early stage</b> in the development process.', 'The five stages are the <b>classical</b> ones. With <b>strict top-down testing</b> their <b>order may be changed</b>.', '<b>Introduce modules incrementally, one at a time</b>, instead of putting all modules together at once.'],
            ['<b>ابدأ تخطيط الاختبار بدري</b> في المشروع.', 'المراحل الخمسة هي <b>الكلاسيكية</b>. ومع الـ <b>strict top-down testing</b> ممكن <b>ترتيبها يتغير</b>.', '<b>ضيف الـ modules واحد واحد</b> بدل ما تركبهم كلهم مرة واحدة.']),
          grow(), hand('A new error? The last module added is the first suspect ‡.', 'ظهرت غلطة جديدة؟ أول متهم آخر module اتضاف ‡.')),

        pg(t('Static and dynamic testing', 'الـ static والـ dynamic testing'),
          h1('Run it, or read it', 'شغّله ولا اقراه'),
          tb('74px 1fr 1fr', [['', 'Static ‡', 'Dynamic ‡'], [['Is it run?', 'بيشتغل؟'], ['<b>No</b>', '<b>لأ</b>'], ['<b>Yes</b>, it is running', '<b>أيوه</b>، شغال']], [['Examines', 'بيفحص'], ['requirements, design, code', 'المتطلبات والتصميم والكود'], ['behaviour and output', 'التصرف والناتج']], [['How', 'إزاي'], ['reviews, inspections, walkthroughs, static analysis tools', 'مراجعات و inspections و walkthroughs وأدوات static analysis'], ['run test cases, compare with the expected output', 'نشغّل test cases ونقارن بالمتوقع']], [['When', 'إمتى'], ['before there is a program, and later', 'قبل ما يبقى فيه برنامج، وبعده كمان'], ['after there is code that runs', 'لما يبقى فيه كود بيشتغل']], [['Finds', 'بيلاقي'], ['defects in the text itself', 'عيوب في النص نفسه'], ['failures while running', 'مشاكل أثناء التشغيل']]]),
          grow(), small('No slide in our files defines these two; the 2025/26 paper asks them. These are the <b>standard definitions ‡</b>.', 'التعريفين دول مش في السلايدز اللي معانا، بس امتحان <bdi dir="ltr">2025/26</bdi> سأل عنهم. ودي <b>التعريفات المعروفة</b> ‡.')),
        pg(null,
          h2('Same mistake, caught two ways', 'نفس الغلطة اتمسكت بطريقتين'),
          pre(['int x = 3;', 'if (x = 5) cout << "five";']),
          small('<b>Reading</b> it and noticing <code>=</code> where <code>==</code> is meant: <b>static</b>. <b>Running</b> it with x = 3 and seeing the wrong branch: <b>dynamic</b> ‡.', 'لو <b>قريت</b> الكود ولاحظت علامة <code>=</code> مكان <code>==</code> يبقى <b>static</b>. ولو <b>شغلته</b> بـ 3 ودخل الفرع الغلط يبقى <b>dynamic</b> ‡.'),
          pencil(t('Static or dynamic?', 'الـ static ولا الـ dynamic؟'), 'S = static, D = dynamic.', 'اختار S للـ static و D للـ dynamic.'),
          html`<${Sort} id="s-sd" bins=${[['S', 'Static'], ['D', 'Dynamic']]} items=${[[t('Formal technical review (Lecture 13)', 'الـ formal technical review (محاضرة 13)'), 0], [t('Unit testing a function', 'اختبار unit لـ function'), 1], [t('Acceptance testing with real data', 'الـ acceptance testing ببيانات حقيقية'), 1]]} />`,
          grow(), hand('All five stages run the program: dynamic ‡.', 'المراحل الخمسة كلها بتشغل البرنامج، يعني dynamic ‡.')),
        pg(null, mq('q-dyn', /refers to testing the running software/)),

        pg(t('Top-down testing and stubs', 'الـ top-down والـ stubs'),
          h1('Start at the top', 'ابدأ من فوق'),
          small('<b>Top-down testing</b> starts at the <b>sub-system level</b> with <b>modules represented by stubs</b>. Then:', 'الـ <b>top-down testing</b> بيبدأ من <b>الـ sub-system</b>، والـ <b>modules مكانها stubs</b>. وبعدين:'),
          ol(['The sub-system is tested; its modules are <b>stubs</b>.', 'Each <b>module</b> is tested in the same way; its functions are stubs.', 'The functions are <b>replaced by the actual code</b>, and this is tested.'], ['نختبر الـ sub-system والـ modules بتاعته <b>stubs</b>.', 'نختبر كل <b>module</b> بنفس الطريقة، والـ functions بتاعته stubs.', 'نحط <b>الكود الحقيقي</b> مكان الـ functions ونختبره.']),
          small('It is used <b>in conjunction with top-down program development</b>: a module is tested <b>as soon as it is coded</b>. Coding and testing become a <b>single activity</b>, with no clearly defined function-testing or module-testing phase.', 'بيمشي <b>مع الـ top-down development</b>: كل module بيتختبر <b>أول ما يتكتب</b>. والكتابة والاختبار بقوا <b>نشاط واحد</b>، ومفيش مرحلة منفصلة للـ function أو الـ module testing.')),
        pg(null,
          h2('Meet the stub', 'اتعرف على الـ stub'),
          def('<b>A stub</b> is a small program that <b>simulates a lower level</b> of the system.', 'الـ <b>stub</b>: برنامج صغير <b>بيمثل المستوى اللي تحت</b> في السيستم.'),
          small('It does one of three things:', 'وبيعمل حاجة من تلاتة:'),
          ol(['Produces a <b>very simplified version</b> of the function required.', 'Returns some <b>random value of the correct type</b>.', '<b>Interacts with the tester</b>, who inputs an appropriate value, simulating the action of the function.'], ['بيعمل <b>نسخة مبسطة جدًا</b> من الـ function المطلوبة.', 'بيرجع <b>قيمة عشوائية من النوع الصح</b>.', '<b>بيسأل الـ tester</b> يدخل قيمة مناسبة، كأنه هو الـ function.']),
          pre(['// stub: the real tax is not ready', 'double getTax(double salary) {', '  return 100;', '}', 'double netPay(double salary) {', '  return salary - getTax(salary);', '}']),
          grow(), small('Ours ‡: <code>netPay(5000)</code> gives <b>4900</b>. The upper function is tested today.', 'مثال من عندنا ‡: الـ <code>netPay(5000)</code> بترجع <b>4900</b>. اختبرنا اللي فوق من النهاردة.')),
        pg(null, fig('se-12-stub', 'Three stubs for the same function', 'تلات stubs لنفس الـ function')),
        pg(null,
          h2('Top-down: good and bad', 'الـ top-down: مميزات وعيوب'),
          small('<b>Advantages</b>', '<b>المميزات</b>'),
          ol(['Unnoticed <b>design errors are detected at an early stage</b>, so extensive redesign and reimplementation may be avoided.', 'A <b>working system is available at an early stage</b> of the development.'], ['<b>أخطاء التصميم بتبان بدري</b>، فممكن نوفر إعادة تصميم وكتابة كتير.', 'فيه <b>سيستم شغال من بدري</b>.']),
          small('<b>Disadvantages</b>', '<b>العيوب</b>'),
          ol(['Strict top-down testing can be <b>extremely difficult</b>, because <b>stubs must be produced</b>. If a function is <b>complex</b>, an accurate stub may be virtually impossible.', '<b>Test output may be difficult to observe</b>. The tester must create an <b>artificial situation</b> to generate test results.'], ['ممكن يبقى <b>صعب جدًا</b> لأن <b>لازم نكتب stubs</b>. ولو الـ function <b>معقدة</b> يبقى شبه مستحيل نقلدها بدقة.', '<b>الناتج صعب يتشاف</b>، فالـ tester لازم يعمل <b>موقف مصطنع</b> عشان يطلع نتايج.'])),
        pg(t('Bottom-up testing', 'الـ bottom-up testing'),
          h1('Now from the ground up', 'دلوقتي من تحت لفوق'),
          small('<b>Bottom-up testing reverses the process</b>:', 'الـ <b>bottom-up testing بيعكس العملية</b>:'),
          ol(['The <b>functions</b> making up a module are tested <b>individually</b>.', 'They are integrated to form a <b>module</b>, and this is tested.', 'The modules are integrated and, finally, the <b>sub-system</b> is tested.'], ['نختبر الـ <b>functions</b> <b>واحدة واحدة</b>.', 'نجمعهم في <b>module</b> ونختبره.', 'نجمع الـ modules، وفي الآخر نختبر الـ <b>sub-system</b>.']),
          small('<b>Advantage:</b> it is usually <b>easier to create test cases and observe test output</b>. (The slide prints "input" ‡.)', '<b>الميزة</b>: غالبًا <b>أسهل نعمل test cases ونشوف الناتج</b>. (السلايد كاتبة input والمقصود output ‡)'),
          small('<b>Disadvantages:</b>', '<b>العيوب:</b>'),
          ol(['<b>No demonstrable working program</b> until the <b>very last module</b> has been tested.', 'Design errors in <b>high-level modules</b> are detected <b>late</b>; correcting them may involve re-writing and <b>retesting</b> lower modules.'], ['<b>مفيش برنامج شغال نوريه</b> غير بعد <b>آخر module</b>.', 'أخطاء تصميم <b>المستويات العليا</b> بتبان <b>متأخر</b>، وتصليحها ممكن يعيد كتابة واختبار اللي تحت.'])),
        pg(null, fig('se-12-order', 'The same tree, two directions', 'نفس الشجرة في اتجاهين')),
        pg(null,
          h2('Side by side', 'جنب بعض'),
          tb('86px 1fr 1fr', [['', 'Top-down', 'Bottom-up'], [['Starts from', 'بيبدأ من'], ['the sub-system, going down', 'الـ sub-system ونازل'], ['lower functions and modules, going up', 'الـ functions والـ modules اللي تحت وطالع']], [['Needs', 'محتاج'], ['stubs for the lower levels', 'الـ stubs للمستويات اللي تحت'], ['no stubs; a <b>driver</b> calls the lower module ‡', 'مش محتاج stubs، وفيه <b>driver</b> بينادي اللي تحت ‡']], [['High-level design errors', 'أخطاء التصميم فوق'], ['detected early', 'بتبان بدري'], ['a late stage', 'بتبان متأخر']], [['Working program', 'برنامج شغال'], ['early', 'بدري'], ['after the very last module', 'بعد آخر module']], [['Test cases', 'الـ test cases'], ['output difficult to observe', 'الناتج صعب يتشاف'], ['easier to create and observe', 'أسهل في العمل والمشاهدة']], [['Late design error', 'غلطة تصميم متأخرة'], ['extensive redesign avoided', 'بنتجنب إعادة تصميم كبيرة'], ['rewriting, retesting of lower modules', 'إعادة كتابة واختبار اللي تحت']]])),
        pg(null,
          html`<${Fireside} sub=${t('Tonight: Top-Down and Bottom-Up', 'الليلة: الـ Top-Down والـ Bottom-Up')} />`,
          html`<${Chat} names=${['Top-Down', 'Bottom-Up']} lines=${A ? [[0, 'أنا عندي <b>سيستم شغال من بدري</b>.'], [1, 'شغال على <b>stubs</b> يا صاحبي!'], [0, 'مميزاتي هي عيوبك.'], [1, 'والعكس. عشان كده بيستخدمونا <b>مع بعض</b>.']] : [[0, 'I have a <b>working system early</b>.'], [1, 'Working on <b>stubs</b>, my friend!'], [0, 'My advantages are your disadvantages.'], [1, 'And vice versa. So they use <b>both of us</b>.']]} />`,
          small('There can be <b>no definitive statement about the best method</b>. <b>Some combination of top-down and bottom-up</b> is usually used.', '<b>مفيش إجابة قاطعة</b> عن أحسن طريقة. المعتاد <b>خليط من الـ top-down والـ bottom-up</b>.'),
          def('<b>Practical testing strategy:</b> a <b>controlled top-down approach</b>, carried out in conjunction with program development.', '<b>الاستراتيجية العملية</b>: <b>controlled top-down approach</b> ماشي مع تطوير البرنامج.'),
          small('The system facilities are <b>ranked</b> and developed in <b>order of importance</b>, ignoring any formal top-down / bottom-up techniques.', 'بنرتب وظايف السيستم و<b>نعملها حسب الأهمية</b>، من غير تمسك حرفي بأي طريقة منهم.')),

        pg(t('The design of test cases', 'تصميم الـ test cases'),
          h1('Three parts, always', 'تلات أجزاء دايمًا'),
          small('Testing involves formulating <b>a set of test cases</b>, akin to the <b>real data</b> the system is intended to manipulate. They should <b>fully exercise the system</b>.', 'الاختبار محتاج <b>مجموعة test cases</b> شبه <b>البيانات الحقيقية</b>، ولازم <b>تشغّل السيستم كله</b>.'),
          def('<b>A test case:</b> (1) an <b>input specification</b>; (2) a <b>description of the system function</b> exercised by that input; (3) a statement of the <b>expected output</b>.', 'الـ <b>test case</b> فيها: (1) الـ <b>input specification</b> (2) <b>وصف الوظيفة</b> اللي الـ input ده بيشغّلها (3) الـ <b>expected output</b>.'),
          two(['Test data', '<b>Simply the input</b> formulated to test the system.', '<b>الـ input بس</b> اللي هنختبر بيه.'], ['Test case', 'Input <b>and</b> output specifications <b>plus the function under test</b>.', 'الـ input <b>والـ</b> output <b>ومعاهم الوظيفة</b> اللي بنختبرها.']),
          grow(), hand('No expected output? Then it is only test data.', 'مفيش expected output؟ يبقى دي test data بس.')),
        pg(null,
          h2('Thorough testing', 'الاختبار الشامل'),
          small('Choose test cases to ensure <b>three</b> things:', 'اختار الـ test cases عشان تضمن <b>تلات</b> حاجات:'),
          ol(['The program responds as expected to both <b>valid and invalid inputs</b>.', 'The program <b>performs to specification</b>.', 'It does <b>not corrupt other programs or data</b> in the system.'], ['البرنامج بيرد زي المتوقع على الـ <b>valid والـ invalid inputs</b>.', 'البرنامج <b>ماشي على الـ specification</b>.', '<b>مش بيخرب برامج أو بيانات تانية</b> في السيستم.']),
          small('The slide announces an example, but the example is not in the file. This login set is <b>ours ‡</b>:', 'السلايد بتقول فيه مثال، بس المثال مش في الملف. الـ login ده <b>من عندنا</b> ‡:'),
          tb('1.1fr 0.9fr 1fr', [['Input', 'Function', 'Expected output'], ['user "ali", correct password', 'Login (valid)', 'the home page opens'], ['user "ali", wrong password', 'Login (invalid)', '"wrong password", no entry'], ['empty user name', 'Login (invalid)', '"enter the user name"']], { ltr: true })),
        pg(null, pencil(t('What is missing?', 'ناقص إيه؟'), 'Each card should be a full test case (ours).', 'كل كارت المفروض يبقى test case كاملة (من عندنا).'),
          html`<${Game} id="g-tc" ask=${['Which part is missing?', 'أنهي جزء ناقص؟']} choices=${['Input specification', 'Function under test', 'Expected output', 'Nothing is missing']} scenes=${[
            { a: 2, en: 'Input: 700 from an account that has 500. Function: withdraw.', ar: 'الـ input: سحب 700 من حساب فيه 500. والوظيفة: withdraw.', w: 'it does not say what must happen: a refusal, and the balance stays 500.', wa: 'مش مكتوب إيه المفروض يحصل: يرفض، والرصيد يفضل 500.' },
            { a: 0, en: 'Function: search for a book. Expected: the message "not found".', ar: 'الوظيفة: البحث عن كتاب. والمتوقع رسالة إنه مش موجود.', w: 'which title was typed?', wa: 'اتكتب اسم أنهي كتاب؟' },
            { a: 3, en: 'Input: empty user name. Function: login. Expected: "enter the user name".', ar: 'الـ input: اسم مستخدم فاضي. والوظيفة: login. والمتوقع رسالة تطلب الاسم.', w: 'input, function and expected output are all there.', wa: 'التلات أجزاء موجودين.' },
            { a: 1, en: 'Input: 5 and 0. Expected: an error message.', ar: 'الـ input: خمسة وصفر. والمتوقع رسالة خطأ.', w: 'we do not know which function is tested. Division?', wa: 'مش معروف بنختبر أنهي وظيفة. القسمة؟' }]} />`),
        pg(t('Equivalence partitioning', 'الـ equivalence partitioning'),
          h1('A few tests instead of thousands', 'كام اختبار بدل آلاف'),
          def('<b>Equivalence partitioning ‡:</b> divide the possible inputs into groups (<b>partitions</b>) whose members the program should <b>treat in the same way</b>. One value stands for the whole group.', 'الـ <b>equivalence partitioning</b> ‡: نقسم المدخلات لمجموعات (<b>partitions</b>) البرنامج <b>بيعاملها بنفس الطريقة</b>. وقيمة واحدة تكفي عن المجموعة.'),
          small('<b>Valid</b> partitions should be accepted, <b>invalid</b> ones rejected. A range normally gives <b>one valid and two invalid</b> partitions: below, inside, above ‡.', 'المجموعة الـ <b>valid</b> تتقبل، والـ <b>invalid</b> تترفض. وأي range غالبًا بيدينا <b>واحدة valid واتنين invalid</b>: تحته وجواه وفوقه ‡.'),
          def('<b>Boundary values ‡:</b> for a range from a to b, test <b>a - 1, a, a middle value, b, b + 1</b>.', 'الـ <b>boundary values</b> ‡ لأي range من a لـ b:<span class="ltr"><b>a - 1, a, middle, b, b + 1</b></span>'),
          grow(), small('Errors gather at the edges: someone writes <code>&gt;</code> instead of <code>&gt;=</code>.', 'الأخطاء بتتجمع عند الحدود، زي حد يكتب <code>&gt;</code> بدل <code>&gt;=</code>.')),
        pg(null, fig('se-12-partition', 'Below, inside, above', 'تحت وجوه وفوق')),
        pg(null, pencil(t('Pick the five values', 'اختار الخمس قيم'), 'Two small fields (ours ‡).', 'خانتين صغيرين (من عندنا ‡).'), html`<${RangeLab} />`,
          grow(), hand('Far values are not wrong, but the edge finds more errors.', 'القيم البعيدة مش غلط، بس الحد بيكشف أخطاء أكتر.')),
        pg(null,
          h2('The method in four steps ‡', 'الطريقة في أربع خطوات ‡'),
          ol(['Write <b>every condition</b> in the question.', 'Turn each condition into a <b>range</b>.', 'Write the partition <b>below, inside and above</b>.', 'Choose values at the <b>boundaries</b> and one in the <b>middle</b>.'], ['اكتب <b>كل شرط</b> في السؤال.', 'حوّل كل شرط لـ <b>range</b>.', 'اكتب المجموعة اللي <b>تحت واللي جوه واللي فوق</b>.', 'اختار قيم على <b>الحدود</b> وقيمة في <b>النص</b>.']),
          small('Now the exam question. Read it and find the <b>two</b> conditions:', 'دلوقتي سؤال الامتحان. اقراه وطلّع <b>الشرطين</b>:'),
          html`<p className="hf-p small" dir="ltr"><b>${K.T('Exam 2025/26, Q3(e): "Assume the program accepts 5 inputs, and each input is 3-digit integer greater &gt;= than 100. Find the partition inputs and values for each input to test this program?"')}</b></p>`,
          html`<${Reveal} id="r-two">${small('(1) The <b>number of inputs</b> is 5. (2) The <b>value of each input</b> is from 100 to 999: three digits and at least 100. Two things to partition.', 'الشرطين هما: (1) <b>عدد المدخلات</b> خمسة (2) <b>قيمة كل مدخل</b> من <bdi dir="ltr">100 to 999</bdi>، لأنه تلات خانات ومش أقل من 100. يعني هنقسم حاجتين.')}</${Reveal}>`),
        pg(null,
          h2('The answer: two partitionings', 'الإجابة: تقسيمتين'),
          tb('1.2fr 0.8fr 1fr', [['Number of inputs', 'Status', 'Test value'], ['less than 5', 'invalid', '4 inputs'], ['exactly 5', 'valid', '5 inputs'], ['more than 5', 'invalid', '6 inputs']], { ltr: true }),
          tb('1.2fr 0.8fr 1fr', [['Value of each', 'Status', 'Test values'], ['less than 100', 'invalid', '99 (and 50)'], ['100 to 999', 'valid', '100, 500, 999'], ['more than 999', 'invalid', '1000 (and 5000)']], { ltr: true }),
          small('Then turn the table into <b>test cases</b> (next page). One more invalid input: a <b>letter or a fraction</b>, because an integer is required.', 'بعد كده حوّل الجدول لـ <b>test cases</b> (الصفحة الجاية). وزود input غلط كمان: <b>حرف أو كسر</b>، لأن المطلوب integer.'),
          watch('Many students partition only the value and forget the <b>number of inputs</b>.', 'سهل تقسم القيمة بس وتنسى <b>عدد المدخلات</b>.')),
        pg(null, fig('se-12-cases', 'Five test cases, and one bad one', 'خمس test cases وواحدة وحشة')),
        pg(null,
          h2('Now you: a second program (ours) ‡', 'دورك: برنامج تاني (من عندنا) ‡'),
          small('A program accepts <b>3 to 8 inputs</b>, and each input is a <b>4-digit integer &gt;= 1000</b>. Write both tables on paper first.', 'برنامج بياخد <b>من 3 لـ 8 مدخلات</b>، وكل مدخل رقم من <b>أربع خانات</b> مش أقل من 1000. اكتب الجدولين في ورقة الأول.'),
          html`<${Reveal} id="r-ep2" label=${t('I wrote mine. Show the tables', 'كتبت. ورّيني الجداول')}>${tb('1.2fr 0.8fr 1fr', [['Number of inputs', 'Status', 'Values'], ['less than 3', 'invalid', '2'], ['3 to 8', 'valid', '3, 5, 8'], ['more than 8', 'invalid', '9'], ['Value of each', '', ''], ['less than 1000', 'invalid', '999'], ['1000 to 9999', 'valid', '1000, 5500, 9999'], ['more than 9999', 'invalid', '10000']], { ltr: true })}<${Gap} h=${6} />${small('Here the number is itself a <b>range</b>, so it has two boundaries and a middle: 5 values for the number, 5 for the input.', 'هنا العدد نفسه <b>range</b>، فليه حدين وقيمة في النص: خمس قيم للعدد وخمس قيم للمدخل.')}</${Reveal}>`,
          grow(), hand('One invalid thing in each test case ‡.', 'غلطة واحدة بس في كل test case ‡.')),

        pg(t('Test cases for Paint', 'الـ test cases للـ Paint'),
          h1('Test a window: Paint', 'اختبر شاشة: الـ Paint'),
          small('<b>Exam 2025/26, Q3(d)</b> shows the old Paint window: menus, a tool box with <b>16 tools</b>, a drawing area, a color palette and a status bar with the mouse position. It asks for a <b>set of test cases</b>.', '<b>امتحان <bdi dir="ltr">2025/26</bdi></b> جاب شاشة الـ Paint القديمة: قوايم، و<b>16 أداة</b>، ومساحة رسم، وألوان، وشريط فيه مكان الماوس. والمطلوب <b>مجموعة test cases</b>.'),
          small('<b>How to write it:</b>', '<b>تكتبها إزاي:</b>'),
          ol(['Go around the window <b>part by part</b>: open, tools, colors, menus, status bar, save, close.', 'For each part write the <b>three things</b>: input, function, expected output.', 'Add a <b>boundary</b> case (the edge of the page) and an <b>invalid</b> case (a file that is not a picture).'], ['لف على الشاشة <b>حتة حتة</b>: الفتح والأدوات والألوان والقوايم والشريط والحفظ والقفل.', 'مع كل حتة اكتب <b>التلات حاجات</b>: الـ input والوظيفة والناتج المتوقع.', 'زود حالة على <b>الحدود</b> (آخر الصفحة) وحالة <b>invalid</b> (ملف مش صورة).']),
          grow(), small('The slides have no such example, so the next page is <b>our model answer ‡</b>.', 'السلايدز مفيهاش مثال زي ده، فالصفحة الجاية <b>إجابة من عندنا</b> ‡.')),
        pg(null,
          h2('Our model answer ‡', 'إجابة من عندنا ‡'),
          tb('1.25fr 0.72fr 1.25fr', [['Input (action)', 'Function', 'Expected output'], ['Start the program', 'Open', 'Empty white page "untitled - Paint"'], ['Choose the pencil and drag', 'Pencil', 'A thin line follows the mouse'], ['Drag from one point to another', 'Line', 'A straight line between the two points'], ['Drag a rectangle, then an ellipse', 'Shapes', 'The right shape in the right size'], ['Click red, then draw', 'Color palette', 'The drawing is red'], ['Click inside a closed shape', 'Fill', 'Only the inside is filled'], ['Drag the eraser on a drawing', 'Eraser', 'The background color appears']], { ltr: true })),
        pg(null,
          h2('And the rest ‡', 'وباقي الإجابة ‡'),
          tb('1.25fr 0.72fr 1.25fr', [['Input (action)', 'Function', 'Expected output'], ['Write "Test 123"', 'Text', 'The text appears at the chosen place'], ['Draw, then Edit, Undo', 'Undo', 'The last drawing disappears'], ['Drag past the edge of the page', 'Boundary', 'Drawing stops at the edge, no crash'], ['Save, close, open again', 'Save and Open', 'The same picture'], ['Open a text file as a picture', 'Open (invalid)', 'An error message, no crash'], ['Close without saving', 'Exit', 'A message asks about saving the changes']], { ltr: true }),
          grow(), hand('Valid, boundary, invalid: show all three kinds.', 'خلي عندك التلات أنواع: valid وعلى الحد و invalid.')),
        pg(null,
          h2('What data does each program eat?', 'كل برنامج بياكل بيانات إيه؟'),
          small('The main test data depends on the <b>kind of program ‡</b>:', 'بيانات الاختبار الأساسية حسب <b>نوع البرنامج</b> ‡:'),
          small('Paint: <b>drawings</b>. A spreadsheet: <b>equations</b> and numbers. A word processor or text editor: <b>words</b>. A database: <b>tables</b> of records.', 'كل نوع وبياناته: (1) الـ Paint بالرسم (2) الـ spreadsheet بالمعادلات والأرقام (3) برنامج الكتابة بالكلام (4) الـ database بالجداول.'),
          small('The spreadsheet question has <b>no official key</b>. We choose <b>equations</b>: its job is to calculate ‡.', 'سؤال الـ spreadsheet <b>مالوش إجابة رسمية</b>. اخترنا <b>equations</b> لأن شغلته الحساب ‡.'),
          mq('q-sheet', /used to test spreadsheet/)),
        pg(t('Testing tools: generators', 'الأدوات: test data generators'),
          h1('Let programs do the boring part', 'سيب الشغل الممل للبرامج'),
          small('<b>System validation is the most expensive stage</b> of software development.', 'الـ <b>system validation هي أغلى مرحلة</b> في تطوير السوفتوير.'),
          small('<b>Real-time systems:</b> validation may consume up to <b>half</b> of the development costs. <b>Other classes:</b> about <b>one third</b>.', 'في الـ <b>real-time systems</b> ممكن توصل <b>لنص</b> تكلفة التطوير، وفي <b>باقي الأنواع</b> حوالي <b>التلت</b>.'),
          small('So it is cost-effective to use <b>automated software tools</b> as much as possible.', 'عشان كده بيوفر إننا نستخدم <b>أدوات أوتوماتيك</b> على قد ما نقدر.'),
          def('<b>Test data generators</b> are programs which <b>automatically generate a large number of test inputs</b> for some system.', 'الـ <b>test data generators</b>: برامج <b>بتطلّع عدد كبير من الـ test inputs أوتوماتيك</b>.'),
          grow(), hand('It makes the inputs. The expected outputs come from the specification ‡.', 'هي بتطلع الـ inputs بس، والناتج المتوقع بنعرفه من الـ specification ‡.')),
        pg(null,
          h2('When is a generator useful?', 'الـ generator بيفيد إمتى؟'),
          ul(['Given the <b>specification of a database</b>, it generates large amounts of data, so the <b>performance</b> is tested in a <b>realistic environment</b>.', 'Where the <b>syntax of the output</b> can be specified in a <b>formal way</b>: a program can be written which checks that syntax.'], ['نديله <b>مواصفات database</b> فيطلع بيانات كتير، ونختبر <b>الأداء</b> في <b>جو قريب من الواقع</b>.', 'لما الـ <b>syntax بتاع الـ output</b> يكون متعرف <b>بشكل رسمي</b>، فنكتب برنامج يراجعه.']),
          brain('A generator gives you 10,000 random students. Can it tell you that the computed fees are right?', 'الـ generator طلعلك 10,000 طالب عشوائي. يقدر يقولك إن المصاريف المحسوبة صح؟'),
          html`<${Reveal} id="r-gen">${small('No. It made <b>inputs</b>. What the fees should be is known only from the specification ‡.', 'لأ. هو عمل <b>inputs</b> بس. المصاريف المفروض تبقى كام ده من الـ specification ‡.')}</${Reveal}>`),

        pg(t('Testing tools: EFS', 'الأدوات: EFS'),
          h1('Execution flow summarizers', 'الـ execution flow summarizers'),
          def('<b>EFS</b> are programs used to analyze <b>how many times each statement</b> in some other program has been <b>executed</b>. Also called <b>dynamic analyzers</b>.', 'الـ <b>EFS</b>: برامج بتحلل <b>كل statement اتنفذت كام مرة</b> في برنامج تاني. واسمها كمان <b>dynamic analyzers</b>.'),
          small('<b>Two fundamental parts:</b>', '<b>جزئين أساسيين:</b>'),
          ol(['<b>Instrumentation part:</b> adds instrumentation statements to a program, either <b>while it is being compiled or before compilation</b>.', '<b>Display part:</b> collects the information provided by those statements and <b>prints it</b> in a form the reader can understand.'], ['الـ <b>instrumentation part</b>: بيزود جمل عد للبرنامج <b>أثناء الـ compilation أو قبلها</b>.', 'الـ <b>display part</b>: بيجمع معلومات الجمل دي و<b>يطبعها</b> بشكل مفهوم.']),
          small('<b>Why?</b> Statements <b>not executed</b> during a test run are <b>detected</b>. Subsequent tests can then be designed to exercise them.', '<b>الفايدة</b>: نعرف الجمل اللي <b>ماتنفذتش</b> في الاختبار، فنعمل اختبارات جديدة تشغّلها.')),
        pg(null,
          h2('Where do the counters go?', 'العدادات تتحط فين؟'),
          ul(['<b>Decision statements and loops:</b> at the <b>beginning</b> of these statements.', 'A <b>sequence of statements:</b> at the <b>beginning of the sequence</b>.'], ['الـ <b>decisions والـ loops</b>: في <b>أولهم</b>.', 'أي <b>sequence من الجمل</b>: في <b>أول الـ sequence</b>.']),
          pre(['void grade(int x) {', '  c[1]++;        // sequence', '  if (x >= 50) {', '    c[2]++;      // decision: yes', '    cout << "pass ";', '  } else {', '    c[3]++;      // decision: no', '    cout << "fail ";', '  }', '}']),
          small('Our program ‡. In <code>main</code>, <code>c[0]++</code> counts the loop. Tests 70, 50, 95 print:', 'برنامج من عندنا ‡. وفي <code>main</code> فيه <code>c[0]++</code> بيعد الـ loop. جربنا 70 و 50 و 95 وطبع:'),
          pre(['pass pass pass', '3 3 3 0'])),
        pg(null, fig('se-12-efs', 'Watch the counters', 'راقب العدادات')),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Before the bell', 'قبل الجرس'),
          html`<${Dumb} qa=${A ? [['لو كل الاختبارات نجحت، أكتب إن البرنامج صح؟', 'لأ. اكتب إن الاختبار <b>ملقاش أخطاء</b>. عدم وجودها مش بيتثبت بالاختبار.'], ['الـ verification نفسها الـ testing؟', 'لأ. الـ verification نتأكد من الـ <b>specification</b>، والـ testing تشغيل البرنامج عشان نثبت وجود أخطاء.'], ['الـ stub والـ driver نفس الحاجة؟', 'لأ. الـ stub بيمثل <b>اللي تحت</b> في الـ top-down، والـ driver <b>بينادي</b> اللي تحت في الـ bottom-up ‡.']] : [['All my tests passed. Do I write "the program is correct"?', 'No. Write that testing <b>found no errors</b>. Their absence cannot be demonstrated.'], ['Is verification the same as testing?', 'No. Verification confirms that the software meets its <b>specification</b>. Testing runs the program to establish that errors exist.'], ['Are a stub and a driver the same?', 'No. A stub simulates the <b>lower level</b> in top-down testing. A driver <b>calls</b> the lower module in bottom-up testing ‡.']]} />`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ testing بيثبت <b>وجود</b> أخطاء ومش بيثبت عدمها. والـ debugging بيلاقيها ويصلحها.', 'كلمة specification تبقى <b>verification</b>، وكلمة customer تبقى <b>validation</b>.', 'المراحل الخمسة: function ثم module ثم sub-system ثم system ثم acceptance.', 'البرنامج شغال يبقى <b>dynamic</b>، ومن غير تشغيل يبقى <b>static</b> ‡.', 'الـ top-down محتاج <b>stubs</b> وبيكشف التصميم بدري. والـ bottom-up ناتجه أسهل، بس مفيش برنامج شغال لحد الآخر.', 'الـ test case: الـ input والوظيفة والـ <b>expected output</b>.', 'أي range: تحت وجوه وفوق، ومعاهم قيم <b>الحدود</b> ‡.', 'الـ generators بتطلع inputs، والـ EFS بتعد كل جملة اتنفذت كام مرة.'] : ['Testing shows the <b>presence</b> of errors, never their absence. Debugging locates and corrects them.', 'Specification: <b>verification</b>. Customer: <b>validation</b>.', 'Five stages: function, module, sub-system, system, acceptance.', 'Running: <b>dynamic</b>. Not running: <b>static</b> ‡.', 'Top-down needs <b>stubs</b> and finds design errors early. Bottom-up output is easier to observe, but nothing works until the end.', 'Test case = input + function + <b>expected output</b>.', 'A range: below, inside, above, plus the <b>boundary</b> values ‡.', 'Generators make inputs; an EFS counts how many times each statement ran.']} />`),
        pg(null, html`<div className="hf-end">
            <${H1}>${t('No failure found. So far.', 'ملقيناش غلط. لحد دلوقتي.')}</${H1}>
            <${P}>${t('You know what that proves. Now let the quiz try to break you.', 'وإنت عارف ده بيثبت إيه. سيب الكويز يحاول يوقعك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [12], t: Date.now() } }}>${t('Take the Lecture 12 quiz', 'حل كويز المحاضرة 12')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 12, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 12, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
