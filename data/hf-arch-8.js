// Head First chapter for Computer Architecture Lecture 8 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.arch = H.chapters.arch || {};
  const { html } = H.K; const { useState } = React;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-arch8')) {
    const s = document.createElement('style'); s.id = 'hf-css-arch8';
    s.textContent = `
.hfb .hf-arch8-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-arch8-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-arch8-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-arch8-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-arch8-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-arch8-tn{ font:800 13.5px/1.1 var(--body); color:var(--ink); margin:0 0 3px; text-align:left; }
.hfb .hf-arch8-data{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-arch8-data > span{ padding:2px 6px; font:500 13px/1.4 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); min-width:0; }
.hfb .hf-arch8-data > span.h{ font-weight:800; background:var(--hf-grey); border-top:0; }
.hfb .hf-arch8-data > span.m{ background:color-mix(in srgb, var(--hf-k) 22%, var(--paper)); font-weight:700; }
.hfb .hf-arch8-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-arch8-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-arch8-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-arch8-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-arch8-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-arch8-two p{ line-height:1.55; }
.hfb .hf-arch8-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:ac8x; }
.hfb .hf-arch8-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:ac8x; }
.hfb .hf-arch8-ol li::before{ content:counter(ac8x); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-arch8-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-arch8-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-arch8-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-arch8-tabs{ display:flex; gap:4px; }
.hfb .hf-arch8-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-arch8-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-arch8-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-arch8-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-arch8-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-arch8-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-arch8-pick{ display:grid; gap:3px; }
.hfb .hf-arch8-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-arch8-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-arch8-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-arch8-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-arch8-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-arch8-pre{ margin:0; font:600 13px/1.45 var(--mono); white-space:pre; color:var(--ink); background:var(--hf-grey); padding:7px 9px; border-radius:6px; overflow:hidden; text-align:left; direction:ltr; }
.hfb .hf-arch8-seq{ display:grid; gap:4px; }
.hfb .hf-arch8-seq button{ display:grid; grid-template-columns:26px 1fr; gap:7px; align-items:center; font:600 13.5px/1.2 var(--body); min-height:32px; padding:3px 8px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-arch8-seq button b{ width:22px; height:22px; border-radius:50%; display:grid; place-items:center; font:800 12.5px/1 var(--body); background:var(--hf-grey); color:var(--ink); }
.hfb .hf-arch8-seq button.ok{ border-color:var(--ok); } .hfb .hf-arch8-seq button.ok b{ background:var(--ok); color:var(--paper); } .hfb .hf-arch8-seq button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); }
.hfb .hf-arch8-flow{ display:grid; grid-template-columns:1fr 1fr 1fr; gap:6px; }
.hfb .hf-arch8-flow > div{ border:1.6px solid var(--hf-line); border-radius:7px; padding:6px 4px; text-align:center; font:600 13px/1.25 var(--body); color:var(--ink); min-width:0; }
.hfb .hf-arch8-flow > div.on{ border-color:var(--hf-k); background:color-mix(in srgb, var(--hf-k) 14%, var(--paper)); }
.hfb .hf-arch8-flow b{ display:block; font:800 19px/1.2 var(--body); } .hfb .hf-arch8-flow i{ display:block; font-style:normal; letter-spacing:2px; min-height:18px; color:var(--hf-k); }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-arch8-game hf-in">
      <div className="hf-arch8-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-arch8-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-arch8-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-arch8-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % scenes.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>
        <button className="hf-btn" onClick=${() => { const n = {}; scenes.forEach((x, j) => { n[j] = x.a; }); setPick(n); }}>${ar ? 'ورّيني الحل' : 'Show answers'}</button>
        ${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${scenes.length}</bdi></span>`}</div></div>`;
  }

  // the page helpers: every text is a pair, English then Egyptian Arabic
  function tools(K, kit, N) {
    const { Box, Reveal, MCQ, T } = K, A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(A ? ar : en);
    const lec = kit.course.lectures.find(l => l.n === N), arL = (window.AR && window.AR.arch && window.AR.arch.lectures && window.AR.arch.lectures[N]) || {}, arQ = arL.quiz || [];
    const strip = s => String(s).replace(/<[^>]+>/g, '');
    const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
    const small = (en, ar) => html`<${K.P} small=${true}>${X(en, ar)}</${K.P}>`;
    const box = (kind, en, ar, title) => html`<${Box} kind=${kind} title=${title}>${small(en, ar)}</${Box}>`;
    const OL = ({ items, ltr }) => html`<ol className="hf-arch8-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-arch8-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      data: (name, cols, rows, mark) => html`<div dir="ltr" className="hf-in">${name && html`<p className="hf-arch8-tn">${name}</p>`}<div className="hf-arch8-data" style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : mark && mark(r, j, i) ? 'm' : ''}>${c}</span>`))}</div></div>`,
      two: (a, b) => html`<div className="hf-arch8-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`, pre: lines => html`<pre className="hf-arch8-pre hf-in" dir="ltr">${lines.join('\n')}</pre>`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // tap the boxes of a flowchart in the right order; items are listed in drawing order, show = the mixed order on the page
  function Order({ id, items, show }) {
    const ar = useAr(), [n, setN] = H.K.useSlot(id, 0), [bad, setBad] = useState(null), end = n >= items.length;
    return html`<div className="hf-arch8-game hf-in">
      <div className="hf-arch8-seq" dir="ltr">${show.map(j => html`<button key=${j} className=${j < n ? 'ok' : bad === j ? 'no' : ''} onClick=${() => { if (j === n) { setN(n + 1); setBad(null); } else if (j > n) setBad(j); }}><b>${j < n ? j + 1 : '?'}</b><span>${items[j]}</span></button>`)}</div>
      <p className="hf-arch8-fb" style=${{ minHeight: '22px' }}>${end ? (ar ? 'تمام. دي الرسمة كلها بالترتيب.' : 'Complete. That is the whole chart in order.') : bad != null ? (ar ? 'لسه بدري على ده. إيه اللي قبله؟' : 'Too early for that one. What comes before it?') : ar ? 'دوس على اللي عليه الدور.' : 'Tap the next one.'}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => { setN(0); setBad(null); }}>${ar ? 'من الأول' : 'Start again'}</button><button className="hf-btn" onClick=${() => { setN(items.length); setBad(null); }}>${ar ? 'ورّيني الترتيب' : 'Show the order'}</button><span className="hf-score"><bdi dir="ltr">${n} / ${items.length}</bdi></span></div></div>`;
  }

  // data buffering: a rapid burst into the module, then one word a tick to the device (our numbers)
  function Burst() {
    const ar = useAr(), N = 4, [k, setK] = H.K.useSlot('burst', 0), out = Math.max(0, k - 1), buf = k ? N - out : 0, mem = k ? 0 : N, dots = n => '■'.repeat(n);
    const say = k === 0 ? (ar ? 'الـ memory عندها 4 كلمات للـ printer.' : 'Memory has 4 words for the printer.') : k === 1 ? (ar ? 'نقلة واحدة سريعة. <b>الـ memory بقت فاضية</b> وتقدر تشتغل.' : 'One rapid burst. <b>The memory is free</b> already.') : k <= N ? (ar ? 'الـ module بيدّي الـ printer كلمة كلمة، <b>على سرعته</b>.' : 'The module feeds the printer word by word, <b>at its data rate</b>.') : (ar ? 'خلصنا، والـ memory اتشغلت أول خطوة بس.' : 'Done. The memory was busy in the first tick only.');
    return html`<div className="hf-arch8-game hf-in"><div className="hf-arch8-flow" dir="ltr">${[['Memory', mem, k === 0], ['I/O module buffer', buf, k > 0 && buf > 0], ['Printer', out, k > 1]].map(([t, n, on]) => html`<div key=${t} className=${on ? 'on' : ''}>${t}<b>${n}</b><i>${dots(n)}</i></div>`)}</div>
      <p className="hf-arch8-fb" style=${{ minHeight: '40px' }}>${H.K.T(say)}</p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${k > N} onClick=${() => setK(k + 1)}>${ar ? 'خطوة كمان' : 'Next tick'}</button><button className="hf-btn" onClick=${() => setK(0)}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }

  // DMA numbers worked out from the count: last address, or the uses of the system bus in the three configurations
  function DmaCalc({ id, bus }) {
    const ar = useAr(), NS = bus ? [1, 40, 100, 250] : [4, 256, 300, 512], [n, setN] = H.K.useSlot(id, NS[2]), S = 2000;
    const rows = bus ? [['1. Detached', 2], ['2. Integrated', 1], ['3. Separate I/O bus', 1]].map(([t, u]) => [t, n + ' × ' + u + ' = ' + n * u]) : [['Command', 'read'], ['Device address', '5'], ['Starting address', S], ['Amount', n], ['Last address', S + ' + ' + n + ' - 1 = ' + (S + n - 1)]];
    return html`<div className="hf-arch8-game hf-in"><p className="hf-arch8-fb" style=${{ minHeight: 0 }}><b>${ar ? (bus ? 'اختار عدد الكلمات:' : 'مثال من عندنا ‡، اختار عدد الكلمات:') : bus ? 'Choose the number of words:' : 'Our example ‡, choose the number of words:'}</b></p>
      <div className="hf-arch8-tabs" dir="ltr">${NS.map(x => html`<button key=${x} aria-pressed=${String(x === n)} onClick=${() => setN(x)}>${x}</button>`)}</div>
      <div className="hf-arch8-tb" dir="ltr" style=${{ gridTemplateColumns: '140px 1fr' }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${j ? '' : 'k'}>${c}</span>`))}</div></div>`;
  }

  H.chapters.arch[8] = {
    title: 'Input / Output', kicker: 'Chapter 8', run: 'input / output',
    ar: { title: 'الـ Input / Output', kicker: 'الفصل 8', run: 'الـ input / output' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, mq, pq, wq, check, D } = tools(K, kit, 8);
      const { Gap, H1, P, Sort, Match, Dumb, Bullets, Fireside, Chat, Interview, Go } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('Where we stopped', 'وقفنا فين؟'),
          small('We built the CPU and filled the memories: internal, cache, external. But the computer is still <b>alone in a dark room</b>: nobody can type to it and it can print nothing.', 'عملنا الـ CPU وملينا الـ memories: الـ internal والـ cache والـ external. بس الكمبيوتر لسه <b>لوحده في أوضة ضلمة</b>: محدش يعرف يكتبله ولا يطبع منه حاجة.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['Why peripherals need an I/O module', 'What the module does, and what is inside it', 'External devices and their structure', 'Programmed I/O: flowchart (a)', 'Interrupt-driven I/O: flowchart (b)', 'DMA: flowchart (c) and three configurations'], ['ليه الأجهزة محتاجة I/O module', 'الـ module بيعمل إيه وجواه إيه', 'الـ external devices وتركيبها', 'الـ programmed I/O: رسمة (a)', 'الـ interrupt-driven I/O: رسمة (b)', 'الـ DMA: رسمة (c) والتلات أشكال']),
          grow(), hand('"Ours" = our example. ‡ = not written like this on the slides.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني مش مكتوب كده في السلايدز.')),

        pg(t('Input / Output', 'الـ input / output'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">8</span><span className="t">${A ? html`الفصل التامن<br/>الإدخال والإخراج` : html`Chapter eight<br/>Input / Output`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Who Waits for the Printer?', 'مين هيستنى الـ printer؟')}</${H1}></div>`,
          say('cpu', 'Printer, are you ready? ... Are you ready? ... ARE YOU READY?', 'يا printer، جاهزة؟ ... جاهزة؟ ... جاهزة ولا لأ؟!'),
          say('mgr', 'You asked a million times. You could have done some work!', 'سألت مليون مرة. كان زمانك خلصت شغل!', true),
          p('This chapter is about one question: <b>who waits, and who moves the data?</b> Three answers, three flowcharts.', 'الفصل كله عن سؤال واحد: <b>مين بيستنى ومين بينقل البيانات؟</b> ليه تلات إجابات وتلات رسومات.'),
          grow(), hand('Every final we have asked something from this lecture. Keep a pencil near you.', 'كل فاينال عندنا فيه سؤال من المحاضرة دي. خلي القلم جنبك.')),

        pg(t('Why I/O modules?', 'ليه الـ I/O modules؟'),
          h1('Why not plug it straight in?', 'ليه مش بنوصّل على طول؟'),
          small('Why not connect peripherals <b>directly to the system bus</b>?', 'ليه مش بنوصّل الأجهزة <b>على الـ system bus مباشرة</b>؟'),
          ol(['<b>Wide variety</b> of peripherals, with various <b>operating methods</b>.', 'They deliver <b>different amounts of data</b>.', 'Their data transfer rate is <b>slower than memory or CPU</b>.', 'They use <b>different data formats and word lengths</b> than the computer.'], ['الأجهزة <b>كتير ومختلفة</b>، وكل واحد ليه <b>طريقة تشغيل</b>.', 'كل واحد بينقل <b>كمية بيانات مختلفة</b>.', 'سرعة نقلها <b>أبطأ من الـ memory والـ CPU</b>.', 'الـ <b>data format والـ word length</b> بتوعها غير بتوع الكمبيوتر.']),
          def('So we need <b>I/O modules</b>.', 'عشان كده محتاجين <b>I/O modules</b>.'),
          hand('Four words to remember (ours): method, amount, speed, format.', 'أربع كلمات تحفظهم (من عندنا): الطريقة، الكمية، السرعة، الشكل.')),

        pg(null, mq('q-why', /^Why not connect peripherals/)),

        pg(null, wq('w-why', 'Final Exam Summer 2024/2025, 5 marks', 'Why not connect peripherals directly to system bus?', ['There is a wide variety of peripherals, with various operating methods.', 'They deliver different amounts of data.', 'The data transfer rate of peripherals is slower than memory or CPU.', 'They use different data formats and word lengths than the computer.', 'So we need <b>I/O modules</b>: the interface to the CPU and memory via the system bus or central switch, and to one or more peripheral devices by tailored data links.'], 'اكتب الأربع أسباب، واختم بجملة إن الحل هو الـ I/O module وتعريفه.')),

        pg(null,
          h1('The one in the middle', 'اللي واقف في النص'),
          def('<b>I/O module:</b><br>• interface to the CPU and memory via the <b>system bus or central switch</b>;<br>• interface to one or more peripheral devices by <b>tailored data links</b>.', 'الـ <b>I/O module</b> ليه ناحيتين:<br>• ناحية الـ CPU والـ memory عن طريق الـ <b>system bus أو الـ central switch</b>.<br>• ناحية جهاز أو أكتر عن طريق <b>data links متفصّلة</b>.'),
          small('<b>Example</b> ‡: a keyboard sends a few characters a second, a disk sends millions of bytes a second. The CPU talks to the module in <b>one standard way</b> in both cases.', 'مثال ‡: الـ keyboard بيبعت كام حرف في الثانية، والـ disk بيبعت ملايين الـ bytes. والـ CPU بيكلم الـ module <b>بنفس الطريقة</b> في الحالتين.'),
          say('cpu', 'So I learn one language, and the module learns all the strange ones?', 'يعني أنا أتعلم لغة واحدة، والـ module هو اللي يتعلم اللغات الغريبة؟'),
          hand('Our analogy, not the slides\': a hotel reception. You ask reception, not the cook.', 'تشبيه من عندنا: استقبال الفندق. بتطلب من الاستقبال، مش من الطباخ.')),

        pg(t('Functions of the module', 'وظايف الـ module'),
          h1('Five jobs', 'خمس وظايف'),
          small('Major functions of an I/O module, in the slide\'s order:', 'وظايف الـ I/O module بترتيب السلايد:'),
          tb('132px 1fr', [['Control and timing', ['the steps of a transfer', 'خطوات النقل بالترتيب']], ['Processor communication', ['commands, data, status with the CPU', 'أوامر وبيانات وحالة مع الـ CPU']], ['Device communication', ['commands, status information, and data', 'أوامر وحالة وبيانات مع الجهاز']], ['Data buffering', ['hide the difference in speed', 'يخبي فرق السرعة']], ['Error detection', ['report errors to the processor', 'يبلّغ الـ processor بالأخطاء']]], { nohead: true }),
          brain('The CPU wants one word from a device. Which question must come <b>before</b> "give me the data"?', 'الـ CPU عايز كلمة من جهاز. إيه السؤال اللي لازم ييجي <b>قبل</b> "هات البيانات"؟')),

        pg(null,
          h2('Control and timing', 'الـ control and timing'),
          small('A transfer from a device to the CPU:', 'نقل البيانات من الجهاز للـ CPU:'),
          ol(['CPU <b>checks</b> I/O module device status.', 'I/O module <b>returns</b> status.', '<b>If ready</b>, CPU requests data transfer.', 'I/O module <b>gets data from device</b>.', 'I/O module <b>transfers data to CPU</b>.'], ['الـ CPU <b>يسأل</b> عن الـ status.', 'الـ I/O module <b>يرد</b> بالـ status.', '<b>لو جاهز</b>، الـ CPU يطلب النقل.', 'الـ I/O module <b>يجيب البيانات من الجهاز</b>.', 'الـ I/O module <b>يبعتها للـ CPU</b>.']),
          watch('The data does not go from the device straight to the CPU. It stops at the module: step 4, then step 5.', 'البيانات مش بتروح من الجهاز للـ CPU على طول. بتقف عند الـ module: خطوة 4 وبعدها خطوة 5.')),

        pg(null, fig('ac-8-timing', 'Five messages', 'خمس رسايل')),

        pg(null,
          h2('Talking to both sides', 'الكلام مع الناحيتين'),
          small('<b>Processor communication</b> has three parts:', 'الـ <b>processor communication</b> تلات حاجات:'),
          tb('112px 1fr', [['Command decoding', ['the module <b>accepts commands</b> from the processor', 'الـ module <b>بيستقبل الأوامر</b> من الـ processor ويفهمها']], ['Data', ['exchanged with the processor over the <b>data bus</b>', 'بتتبادل مع الـ processor على الـ <b>data bus</b>']], ['Status reporting', ['common status signals: <b>BUSY</b> and <b>READY</b>', 'أشهر إشارتين <b>BUSY</b> و <b>READY</b>']]], { nohead: true }),
          small('<b>Device communication</b>: commands, status information, and data.', 'الـ <b>device communication</b>: أوامر ومعلومات عن الحالة وبيانات.'),
          say('mgr', 'Same three things on both sides?', 'يعني نفس التلات حاجات على الناحيتين؟'),
          say('proc', 'Yes. With the CPU over the bus, with the device over its own link.', 'أيوه. مع الـ CPU على الـ bus، ومع الجهاز على الـ link بتاعه.', true)),

        pg(null,
          h2('Data buffering', 'الـ data buffering'),
          small('Data from main memory come in a <b>rapid burst</b>. The module <b>buffers</b> them, then sends them to the device <b>at its data rate</b>.', 'البيانات بتيجي من الـ main memory <b>دفعة سريعة</b>. الـ module <b>يخزنها عنده</b> ويبعتها للجهاز <b>على سرعته</b>.'),
          html`<${Burst} />`,
          small('The other way round, data are buffered <b>so as not to tie up the memory</b> in a slow transfer operation.', 'في الاتجاه العكسي بيجمّع البيانات الأول <b>عشان الـ memory ماتتعطلش</b> في نقل بطيء.'),
          grow(), hand('4 words and the ticks are ours.', 'الـ 4 كلمات والخطوات أرقام من عندنا.')),

        pg(null,
          def('<b>Error detection:</b> reporting errors to the processor, e.g. <b>paper jam, bad disk track</b>.', 'الـ <b>error detection</b>: يبلّغ الـ processor بالأخطاء، زي <b>ورقة محشورة أو disk track بايظ</b>.'),
          pencil(t('Which job is it?', 'أنهي وظيفة؟'), 'Match each scene with the function.', 'وصّل كل موقف بالوظيفة.'),
          html`<${Match} id="m-fn" left=${A ? ['الورق اتحشر في الـ printer', 'دفعة سريعة بتستنى جهاز بطيء', 'إشارة BUSY راحت للـ CPU', 'لو جاهز، اطلب النقل'] : ['Paper is stuck in the printer', 'A rapid burst waits for a slow device', 'BUSY goes to the CPU', 'If ready, request the transfer']} right=${['Processor communication', 'Error detection', 'Control and timing', 'Data buffering']} answer=${[1, 3, 0, 2]} />`),

        pg(null, mq('q-fn', /^What are the major functions of an I\/O module/)),

        pg(t('Inside the I/O module', 'جوه الـ I/O module'),
          h1('Open the module', 'نفتح الـ module'),
          small('<b>Generic model:</b> on one side the three groups of the system bus: <b>address lines, data lines, control lines</b>. On the other side, <b>links to peripheral devices</b>.', 'الـ <b>generic model</b>: ناحية متوصلة بالتلات أنواع بتوع الـ system bus، وهم الـ <b>address والـ data والـ control lines</b>. والناحية التانية <b>links للأجهزة</b>.'),
          small('<b>I/O module diagram:</b> who connects to whom?', 'الـ <b>I/O module diagram</b>: مين متوصل بمين؟'),
          tb('104px 1fr', [['Data lines', ['<b>data registers</b> and <b>status/control registers</b>', 'بالـ <b>data registers</b> والـ <b>status/control registers</b>']], ['Address lines', ['<b>I/O logic</b>', 'بالـ <b>I/O logic</b>']], ['Control lines', ['<b>I/O logic</b>', 'بالـ <b>I/O logic</b>']], ['Each device', ['its own <b>external device interface logic</b>', 'بالـ <b>external device interface logic</b> بتاعه']]], { nohead: true }),
          small('The I/O logic joins the registers to every device block. The data registers do the buffering; the status/control registers hold what the CPU reads or commands ‡.', 'الـ I/O logic بيوصّل الـ registers بكل الأجهزة. الـ data registers بتعمل الـ buffering، والـ status/control registers فيها الحالة والأوامر ‡.')),

        pg(null, fig('ac-8-module', 'I/O module diagram', 'رسمة الـ I/O module')),

        pg(null,
          h2('Three links for each device', 'تلات خطوط لكل جهاز'),
          tb('70px 1fr', [['Data', ['<b>both directions</b>', '<b>رايح جاي</b>']], ['Status', ['from the <b>device to the module</b>', 'من <b>الجهاز للـ module</b>']], ['Control', ['from the <b>module to the device</b>', 'من الـ <b>module للجهاز</b>']]], { nohead: true }),
          hand('Control goes out, status comes back. The boss orders, the worker reports. (ours)', 'الـ control خارج والـ status راجع. المدير يأمر والعامل يرد. (من عندنا)'),
          check('c-md1', 'Two devices: how many interface logic blocks?', 'Two: <b>one external device interface logic block for each device</b>.', 'اتنين، لأن <b>كل جهاز ليه block لوحده</b>.'),
          check('c-md2', 'The CPU reads "READY". Over which bus lines?', 'The <b>data lines</b>: they connect to the status/control registers too, not only to the data registers.', 'على الـ <b>data lines</b>، لأنها متوصلة بالـ status/control registers كمان مش بالـ data registers بس.')),

        pg(t('External devices', 'الـ external devices'),
          h1('Three kinds of neighbours', 'تلات أنواع جيران'),
          small('<b>External devices</b>, often called <b>peripheral devices</b> or just <b>peripherals</b>, make computer systems useful.', 'الـ <b>external devices</b> اسمها كمان <b>peripheral devices</b> أو <b>peripherals</b>، وهي اللي بتخلي الكمبيوتر مفيد.'),
          tb('96px 1fr', [['Human readable', ['with <b>the computer user</b>: screen, printer, keyboard', 'مع <b>المستخدم</b>: screen و printer و keyboard']], ['Machine readable', ['with <b>equipment</b>: monitoring and control', 'مع <b>المعدات</b>: monitoring and control']], ['Communi-<br>cation', ['with <b>remote devices</b>: modem and Network Interface Card (NIC)', 'مع <b>أجهزة بعيدة</b>: الـ modem والـ Network Interface Card أو NIC']]], { nohead: true }),
          relax('Ask one question: <b>who is on the other side?</b> A person, equipment, or a remote device.', 'اسأل سؤال واحد: <b>مين على الناحية التانية؟</b> إنسان ولا معدات ولا جهاز بعيد.')),

        pg(null, pencil(t('Who is on the other side?', 'مين على الناحية التانية؟'), 'H = human readable, M = machine readable, C = communication.', 'اختار H للـ human readable و M للـ machine readable و C للـ communication.'),
          html`<${Sort} id="s-dev" bins=${[['H', 'Human readable'], ['M', 'Machine readable'], ['C', 'Communication']]} items=${[[D('Keyboard'), 0], [D('Modem'), 2], [t('Monitoring a machine', 'مراقبة ماكينة'), 1], [D('Printer'), 0], [D('NIC'), 2], [t('Controlling equipment', 'التحكم في معدات'), 1], [D('Screen'), 0]]} />`),

        pg(null, mq('q-dev', /three broad categories of external/)),

        pg(t('Structure of a device', 'تركيب الجهاز'),
          h1('Three signals, three blocks', 'تلات إشارات وتلات blocks'),
          small('Basic structure of an external device:', 'التركيب الأساسي للـ external device:'),
          tb('92px 1fr', [['Data', ['bits <b>sent to or received from</b> the I/O module', 'الـ bits <b>الرايحة والجاية</b> من الـ I/O module']], ['Control signals', ['determine the <b>function that the device will perform</b>', 'بتحدد <b>الجهاز يعمل إيه</b>']], ['Status signals', ['indicate the <b>state of the device</b> (ready/not-ready)', 'بتقول <b>حالة الجهاز</b> (جاهز ولا لأ)']], ['Control logic', ['<b>interprets commands</b> from the I/O module to operate the device', '<b>بيفهم أوامر</b> الـ I/O module ويشغّل الجهاز']], ['Transducer (converter)', ['converts data from computer-suitable <b>electrical signals</b> to the <b>form of energy</b> used by the device', 'بيحوّل <b>الإشارات الكهربية</b> لشكل <b>الطاقة</b> بتاع الجهاز']], ['Buffer', ['<b>temporarily holds data</b> between the module and the device', '<b>بيمسك البيانات مؤقتًا</b> بين الـ module والجهاز']]], { nohead: true })),

        pg(null, fig('ac-8-device', 'External device block diagram', 'رسمة الـ external device')),

        pg(null, pencil(t('Who am I?', 'أنا مين؟'), 'Read what I do, then pick my name.', 'اقرا أنا بعمل إيه واختار اسمي.'),
          html`<${Game} id="g-dev" ask=${['Tap a name.', 'دوس على الاسم.']} choices=${['Control signals', 'Status signals', 'Control logic', 'Transducer', 'Buffer']} scenes=${[
            { en: 'In a keyboard, I change a key press into electrical signals. ‡', ar: 'في الـ keyboard، أنا اللي بحوّل الضغطة لإشارة كهربية. ‡', a: 3, w: 'the transducer converts between energy forms.', wa: 'الـ transducer بيحوّل بين الكهربا وشكل الطاقة بتاع الجهاز.' },
            { en: 'In a printer, I start the paper when a print command arrives. ‡', ar: 'في الـ printer، أنا اللي بشغّل الورق لما ييجي أمر الطباعة. ‡', a: 2, w: 'the control logic interprets commands and operates the device.', wa: 'الـ control logic بيفهم الأوامر ويشغّل الجهاز.' },
            { en: 'I go from the device to the module and say: not-ready.', ar: 'أنا رايح من الجهاز للـ module وبقول: مش جاهز.', a: 1, w: 'status signals indicate the state of the device.', wa: 'الـ status signals بتقول حالة الجهاز.' },
            { en: 'I hold the bits for a while, between module and device.', ar: 'أنا بمسك الـ bits شوية بين الـ module والجهاز.', a: 4, w: 'the buffer temporarily holds data.', wa: 'الـ buffer بيمسك البيانات مؤقتًا.' },
            { en: 'I come from the module and determine the function to perform.', ar: 'أنا جاي من الـ module وبحدد الجهاز هيعمل إيه.', a: 0, w: 'control signals determine the function.', wa: 'الـ control signals بتحدد الوظيفة.' }]} />`),

        pg(null, wq('w-dev', 'Lecture review questions 3 and 6', 'What are the basic structure of an external device', ['<b>Data:</b> bits sent to or received from the I/O module.', '<b>Control signals:</b> determine the function that the device will perform.', '<b>Status signals:</b> indicate the state of the device (e.g. ready/not-ready).', '<b>Control logic:</b> interprets commands from the I/O module to operate the device.', '<b>Transducer:</b> converts data from electrical signals to the form of energy used by the device.', '<b>Buffer:</b> temporarily holds data being transferred.'], 'ارسم معاها الـ block diagram اللي فات.')),

        pg(t('Three techniques', 'التلات طرق'),
          h1('Three ways to boil water', 'تلات طرق تغلي بيهم مية'),
          small('Our analogy, not the slides\'. You want tea:', 'تشبيه من عندنا، مش من السلايدز. عايز تشرب شاي:'),
          tb('104px 1fr', [['Programmed I/O', ['you <b>stand and look</b> at the kettle: boiled? boiled?', '<b>واقف قدام البراد</b>: غلى؟ غلى؟']], ['Interrupt-driven I/O', ['you study; the kettle <b>whistles</b>; you come and pour <b>every cup</b>', 'بتذاكر، والبراد <b>يصفّر</b>، فتقوم تصب <b>كل كوباية بنفسك</b>']], ['Direct Memory Access (DMA)', ['a <b>helper</b> makes the whole tray and calls you <b>once</b>', '<b>واحد بيساعدك</b> بيعمل الصينية كلها وينادي عليك <b>مرة واحدة</b>']]], { nohead: true }),
          def('<b>What really changes: who waits, and who moves the data.</b>', '<b>اللي بيتغير حاجتين: مين بيستنى ومين بينقل البيانات.</b>'),
          hand('Learn the three names in this order. The exam says "list".', 'احفظ التلات أسامي بالترتيب ده. الامتحان بيقول "list".')),

        pg(t('Programmed I/O', 'الـ programmed I/O'),
          h1('Programmed I/O', 'الـ programmed I/O'),
          def('CPU has <b>direct control over I/O</b>: sensing status, read/write commands, transferring data. It <b>waits</b> for the I/O module to complete the operation: this <b>wastes CPU time</b>.', 'الـ CPU <b>بيتحكم في الـ I/O بنفسه</b>: يشوف الـ status، ويبعت أوامر القراية والكتابة، وينقل البيانات. و<b>بيستنى</b> الـ module يخلص، <b>فوقته بيضيع</b>.'),
          small('<b>In detail:</b>', '<b>بالتفصيل:</b>'),
          ol(['CPU requests I/O operation.', 'I/O module performs operation.', 'I/O module sets <b>status bits</b>.', 'CPU checks status bits <b>periodically</b>.', 'I/O module does <b>not inform</b> the CPU directly.', 'I/O module does <b>not interrupt</b> the CPU.', 'CPU may wait or come back later.'], ['الـ CPU يطلب العملية.', 'الـ I/O module ينفذها.', 'الـ I/O module يظبط الـ <b>status bits</b>.', 'الـ CPU يبص على الـ status bits <b>كل شوية</b>.', 'الـ module <b>مش بيبلّغ</b> الـ CPU.', 'الـ module <b>مش بيبعت interrupt</b>.', 'الـ CPU ممكن يستنى أو يرجع بعدين.'])),

        pg(null,
          h2('Before you draw', 'قبل ما ترسم'),
          small('Slide title: <b>Three Techniques for Input of a Block of Data</b>. The rules of the drawing:', 'عنوان السلايد: <span class="ltr">Three Techniques for Input of a Block of Data</span>قواعد الرسمة:'),
          ul(['<b>Rectangle</b> = an action. <b>Diamond</b> = a question.', 'Beside each action write the <b>direction</b>: CPU → I/O, I/O → CPU, or CPU → memory.', '<b>Dashed</b> arrows are used only in (b) and (c): leaving for other work, and the interrupt.'], ['الـ <b>مستطيل</b> يعني خطوة، والـ <b>معيّن</b> يعني سؤال.', 'جنب كل خطوة اكتب <b>الاتجاه</b>، يعني البيانات ماشية من مين لمين.', 'الأسهم <b>المتقطعة</b> في (b) و (c) بس: الـ CPU رايح لشغل تاني، والـ interrupt جاي.']),
          def('<b>Chart (a) has two loops.</b><br>Small, "Not ready": back to <b>read status</b>. It wastes the time.<br>Big, "Done? No": back to <b>issue read command</b> for the next word.', '<b>رسمة (a) فيها two loops.</b><br>الصغيرة Not ready: بترجع لـ <b>read status</b>، وهي اللي بتضيع الوقت.<br>الكبيرة No: بترجع لـ <b>issue read command</b> عشان الكلمة اللي بعدها.')),

        pg(null, fig('ac-8-programmed', 'Flowchart (a): programmed I/O', 'رسمة (a): الـ programmed I/O')),

        pg(null, pencil(t('Rebuild chart (a)', 'ركّب رسمة (a)'), 'Close the last page in your mind. Tap the boxes in order.', 'انسى الصفحة اللي فاتت ودوس على المربعات بالترتيب.'),
          html`<${Order} id="o-a" show=${[3, 0, 5, 2, 6, 1, 4]} items=${['Issue Read command to I/O module', 'Read status of I/O module', 'Check status: not ready? read it again', 'Ready: read word from I/O module', 'Write word into memory', 'Done? No: issue Read command again', 'Done? Yes: next instruction']} />`),

        pg(null, wq('w-prog', 'Final Exam 2023/2024 (second term), 10 marks', 'List the three techniques for performing I/O and describe the Programmed I/O technique.', ['<b>List:</b> programmed I/O, interrupt-driven I/O, direct memory access (DMA).', 'The CPU has direct control over I/O: sensing status, read/write commands, transferring data.', 'The CPU requests; the module performs it and sets the status bits.', 'The CPU checks these bits periodically. The module does not inform or interrupt it.', 'The CPU waits until the operation is complete: wasted CPU time.', 'Draw <b>flowchart (a)</b> with both loops.'], 'السؤال نصين: اذكر التلاتة، واشرح الـ programmed بس.')),

        pg(t('I/O commands (older slides)', 'أوامر الـ I/O (سلايدز قديمة)'),
          h1('Four I/O commands', 'أربع أوامر'),
          small('<b>Older slides:</b> to execute an I/O-related instruction, the processor issues an <b>address</b> (which I/O module and external device) and an <b>I/O command</b>.', 'من <b>السلايدز القديمة</b>: عشان الـ processor ينفذ تعليمة I/O بيبعت <b>address</b> (أنهي module وأنهي جهاز) و <b>I/O command</b>.'),
          tb('72px 1fr', [['Control', ['told <b>what to do</b>: spin up disk', 'بيتقاله <b>يعمل إيه</b>، زي spin up disk']], ['Test', ['checks <b>status</b>: power? error?', 'بيسأل عن <b>الحالة</b>: فيه كهربا؟ فيه error؟']], ['Read', ['gets an item <b>from the peripheral</b> into an internal buffer; the processor then requests that it is placed on the data bus', 'بيجيب بيانات <b>من الجهاز</b> لـ buffer جواه، وبعدين الـ processor يطلب تتحط على الـ data bus']], ['Write', ['takes an item <b>from the data bus</b> and transmits it to the peripheral', 'بياخد بيانات <b>من الـ data bus</b> ويبعتها للجهاز']]], { nohead: true }),
          watch('The names are seen <b>from the computer</b>: read = input, write = output.', 'الأسامي <b>من ناحية الكمبيوتر</b>: الـ read إدخال والـ write إخراج.')),

        pg(t('Interrupt-driven I/O', 'الـ interrupt-driven I/O'),
          h1('Call me when you are ready', 'ناديني لما تجهز'),
          def('<b>Interrupt-driven I/O:</b> overcomes CPU waiting. <b>No repeated CPU checking</b> of the device. The I/O module <b>interrupts when ready</b>.', 'الـ <b>interrupt-driven I/O</b>: الـ CPU مش بيستنى، و<b>مش بيفضل يسأل</b> الجهاز. الـ I/O module <b>بيبعت interrupt لما يجهز</b>.'),
          small('<b>Basic operation:</b>', '<b>خطوات الشغل:</b>'),
          ol(['CPU issues <b>read command</b>.', 'I/O module gets data from the peripheral <b>whilst the CPU does other work</b>.', 'I/O module <b>interrupts</b> CPU.', 'CPU <b>requests data</b>.', 'I/O module <b>transfers data</b>.'], ['الـ CPU يبعت <b>أمر القراية</b>.', 'الـ module يجيب البيانات من الجهاز، <b>والـ CPU بيشتغل في حاجة تانية</b>.', 'الـ module يبعت <b>interrupt</b>.', 'الـ CPU <b>يطلب البيانات</b>.', 'الـ module <b>ينقلها</b>.']),
          hand('The kettle whistles.', 'البراد صفّر.')),

        pg(null,
          h2('From the CPU\'s chair', 'من ناحية الـ CPU'),
          ol(['Issue read command.', 'Do other work.', 'Check for interrupt at the <b>end of each instruction cycle</b>.', 'If interrupted: <b>save context (registers)</b>, then <b>process the interrupt</b>: fetch data and store.'], ['يبعت أمر القراية.', 'يشتغل في حاجة تانية.', 'يبص على الـ interrupt في <b>آخر كل instruction cycle</b>.', 'لو فيه interrupt: <b>يحفظ الـ context (الـ registers)</b>، وبعدين <b>يعالجه</b>: يجيب البيانات ويخزنها.']),
          html`<${Dumb} qa=${A ? [['مش بيبص في نص التعليمة ليه؟', 'السلايد بتقول <b>في آخر كل instruction cycle</b>. يعني التعليمة اللي شغالة بتكمّل الأول.'], ['بيحفظ الـ registers ليه؟', 'عشان البرنامج اللي اتقاطع يرجع يكمّل <b>بنفس القيم</b>.']] : [['Why not check in the middle of an instruction?', 'The slide says <b>at the end of each instruction cycle</b>. So the current instruction is finished first.'], ['Why save the registers?', 'So the interrupted program can continue later <b>with the same values</b>.']]} />`),

        pg(null,
          h2('Chart (b) = chart (a) minus one loop', 'رسمة (b) هي (a) ناقص loop'),
          tb('1fr 1fr', [['(a) Programmed', '(b) Interrupt-driven'], [['solid arrow from the command to read status', 'سهم من الأمر لـ read status على طول'], ['<b>no</b> such arrow: dashed "Do something else" goes out', '<b>مفيش</b> السهم ده: سهم متقطع خارج لشغل تاني']], [['read status again and again', 'بيقرا الـ status كذا مرة'], ['read status after a dashed <b>Interrupt</b> comes in', 'بيقراه بعد <b>interrupt</b> داخل بسهم متقطع']], [['Check status: error, <b>not ready</b>, ready', 'المخارج: error و <b>not ready</b> و ready'], ['Check status: error, ready', 'المخارج: error و ready بس']], [['read word, write word, Done?', 'نفس مربعات read word و write word و Done?'], ['<b>exactly the same</b>', '<b>زيها بالظبط</b>']]]),
          watch('The big loop stays. "Done? No" returns to the read command, so there is <b>one interrupt for each word</b>.', 'الـ loop الكبيرة لسه موجودة، بترجع لأمر القراية. يعني <b>interrupt مع كل كلمة</b>.')),

        pg(null, fig('ac-8-interrupt', 'Flowchart (b): interrupt-driven I/O', 'رسمة (b): الـ interrupt-driven I/O')),

        pg(null, pencil(t('Rebuild chart (b)', 'ركّب رسمة (b)'), 'This one came in the final. Tap in order.', 'دي اللي جت في الفاينال. دوس بالترتيب.'),
          html`<${Order} id="o-b" show=${[4, 2, 7, 0, 5, 1, 6, 3]} items=${['Issue Read command to I/O module', 'CPU: do something else (dashed arrow)', 'Interrupt (dashed arrow)', 'Read status of I/O module, check it', 'Ready: read word from I/O module', 'Write word into memory', 'Done? No: issue Read command again', 'Done? Yes: next instruction']} />`),

        pg(null, wq('w-int', 'Final Exam 2024/2025 (first term), 10 marks', 'Draw and describe the interrupt driven technique for input a block of data.', ['Draw <b>flowchart (b)</b>: 4 boxes, 2 diamonds, 2 dashed arrows, and the direction beside each box.', 'No CPU waiting and no repeated checking of the device.', 'The CPU issues a read command. The module gets the data while the CPU does other work.', 'The module interrupts when ready. The CPU checks at the end of each instruction cycle.', 'It saves the context (registers), reads the word, stores it in memory, and repeats until done.'], 'ارسم الأول. ولو فيه وقت زوّد الـ priorities.')),

        pg(t('Multiple interrupts', 'كذا interrupt'),
          h1('Two whistles at once', 'اتنين بيصفّروا'),
          def('<b>Each interrupt line has a priority.</b> Higher priority lines <b>can interrupt</b> lower priority lines.', '<b>كل interrupt line ليه priority.</b> الأعلى <b>يقدر يقاطع</b> الأقل.'),
          small('<b>Example</b> ‡: the CPU is serving a printer (low) when a disk (high) interrupts:', 'مثال ‡: الـ CPU بيخدم الـ printer (priority قليلة) وجه الـ disk (priority عالية):'),
          ol(['Save the context of the printer routine.', 'Serve the disk.', 'Return to the printer routine.', 'Return to the program.'], ['يحفظ الـ context بتاع الـ printer routine.', 'يخدم الـ disk.', 'يرجع للـ printer routine.', 'يرجع للبرنامج.']),
          brain('Now the other order: the disk is being served and the printer interrupts. Who waits? Turn the page and run it.', 'والعكس؟ الـ CPU بيخدم الـ disk والـ printer بعتت interrupt. مين يستنى؟ اقلب الصفحة وشغّلها.')),

        pg(null, fig('ac-8-priority', 'Who goes first?', 'مين الأول؟')),

        pg(null,
          html`<${Fireside} sub=${t('Tonight: Programmed and Interrupt-Driven', 'الليلة: الـ programmed والـ interrupt-driven')} />`,
          html`<${Chat} names=${['Programmed', 'Interrupt-driven']} lines=${A ? [[0, 'أنا بسيط: أسأل وأستنى.'], [1, 'وتضيّع وقت الـ CPU.'], [0, 'بس إنت بتقاطع الـ CPU مع <b>كل كلمة</b>.'], [1, 'صح. وبيحفظ الـ context كل مرة.'], [0, 'يعني إحنا الاتنين بنعدّي الكلام على الـ CPU.'], [1, 'أيوه. وده <b>العيب المشترك</b>.']] : [[0, 'I am simple: I ask, and I wait.'], [1, 'And you waste the CPU\'s time.'], [0, 'But you interrupt for <b>every word</b>.'], [1, 'True. And the context is saved each time.'], [0, 'So with both of us, each word goes through the CPU.'], [1, 'Yes. That is our <b>shared weakness</b>.']]} />`,
          grow(), hand('Block of 8 words: (a) 8 commands, 0 interrupts. (b) 8 and 8.', 'لو الـ block فيه 8 كلمات: (a) فيها 8 أوامر من غير interrupts، و (b) فيها 8 و 8.')),

        pg(t('Direct Memory Access', 'الـ DMA'),
          h1('Hire a helper', 'هات حد يساعدك'),
          small('<b>Drawbacks</b> of programmed and interrupt-driven I/O:', '<b>عيوب</b> الـ programmed والـ interrupt-driven:'),
          ol(['The I/O <b>transfer rate is limited</b>.', 'The CPU is <b>tied up in managing</b> an I/O transfer.'], ['سرعة <b>النقل محدودة</b>.', 'الـ CPU <b>مشغول بإدارة النقل</b>.']),
          hand('DMA is the answer.', 'الحل هو الـ DMA.'),
          def('<b>DMA function:</b> an <b>additional module (hardware) on the bus</b>. The DMA controller <b>takes over from the CPU for I/O</b>.', 'وظيفة الـ <b>DMA</b>: وحدة <b>hardware زيادة على الـ bus</b>. والـ DMA controller <b>بياخد شغل الـ I/O مكان الـ CPU</b>.'),
          say('cpu', 'So I give one order and go?', 'يعني أدّي أمر واحد وأمشي؟'),
          say('proc', 'One order, four details. I ring once when I finish.', 'أمر واحد فيه أربع تفاصيل. وهرن عليك مرة لما أخلص.', true)),

        pg(null,
          h2('Four things to tell it', 'أربع حاجات تقولهاله'),
          ol(['<b>Read/Write</b>', '<b>Device address</b>', '<b>Starting address</b> of the memory block for data', '<b>Amount</b> of data to be transferred'], ['قراية ولا كتابة، يعني <b>Read/Write</b>.', 'عنوان الجهاز، الـ <b>device address</b>.', 'عنوان <b>بداية</b> الـ memory block.', '<b>كمية</b> البيانات.']),
          small('<b>Then:</b> the CPU carries on with other work, the controller deals with the transfer, and it <b>sends an interrupt when finished</b>.', '<b>وبعدين:</b> الـ CPU يكمّل شغله، والـ controller ينقل، و<b>يبعت interrupt لما يخلص</b>.'),
          html`<${DmaCalc} id="dc1" />`),

        pg(null, fig('ac-8-dma', 'Flowchart (c): DMA', 'رسمة (c): الـ DMA')),

        pg(null,
          h2('The shortest chart', 'أقصر رسمة'),
          small('Chart (c) has <b>two boxes</b>, no diamond and no loop:', 'رسمة (c) فيها <b>مربعين بس</b>، من غير معيّن ولا loop:'),
          tb('1fr 96px', [['Box', 'Direction'], ['Issue Read <b>block</b> command', 'CPU → DMA'], ['Read status of <b>DMA module</b>', 'DMA → CPU']], { ltr: true }),
          small('Between them: a dashed arrow out ("Do something else") and a dashed arrow in ("Interrupt"). After them: "Next instruction".', 'وبينهم سهم متقطع خارج (Do something else) وسهم متقطع داخل (Interrupt). وبعدهم Next instruction.'),
          watch('The slide writes "Issue Read block command to <b>I/O module</b>", but its arrow label is <b>CPU → DMA</b>: the command goes to the DMA module ‡.', 'السلايد كاتبة إن الأمر رايح للـ <b>I/O module</b>، بس السهم مكتوب عليه <bdi dir="ltr">CPU → DMA</bdi>، يعني رايح للـ DMA module ‡.')),

        pg(null, pencil(t('Which way does it go?', 'ماشية من مين لمين؟'), 'Match each box with its direction label.', 'وصّل كل مربع بالاتجاه المكتوب جنبه.'),
          html`<${Match} id="m-dir" left=${['Issue Read command', 'Read word from I/O module', 'Write word into memory', 'Issue Read block command', 'Read status of DMA module'].map(D)} right=${['CPU → memory', 'DMA → CPU', 'CPU → I/O', 'CPU → DMA', 'I/O → CPU'].map(D)} answer=${[2, 4, 0, 3, 1]} />`),

        pg(t('The three side by side', 'التلاتة جنب بعض'),
          h1('Compare them', 'قارن بينهم'),
          tb('74px 1fr 1fr 1fr', [['', 'Prog.', 'Interrupt', 'DMA'], [['Device ready?', 'مين يعرف إنه جاهز؟'], ['CPU checks again and again', 'الـ CPU بيسأل كل شوية'], ['module interrupts', 'الـ module بيقاطع'], ['DMA controller deals with it', 'الـ controller بيتصرف']], [['Who moves data?', 'مين بينقل؟'], ['CPU, word by word', 'الـ CPU كلمة كلمة'], ['CPU, word by word', 'الـ CPU كلمة كلمة'], ['controller, whole block', 'الـ controller، الـ block كله']], [['CPU in the wait', 'الـ CPU وقت الانتظار'], ['waits: wasted', 'مستني ووقته ضايع'], ['other work', 'في شغل تاني'], ['other work', 'في شغل تاني']], [['Interrupts', 'الـ interrupts'], ['none', 'مفيش'], ['one a word', 'واحد لكل كلمة'], ['one at the end', 'واحد في الآخر']], [['Extra hardware', 'زيادة hardware'], ['none', 'مفيش'], ['interrupt lines', 'الـ interrupt lines'], ['DMA module', 'الـ DMA module']]])),

        pg(null, fig('ac-8-compare', 'Where the CPU\'s time goes', 'وقت الـ CPU بيروح فين؟')),

        pg(null, wq('w-3', 'Final Exam 2023/2024 (first term), 10 marks', 'Describe the techniques of performing I/O (Programmed I/O, Interrupt-driven I/O, and Direct memory access', ['<b>Programmed I/O:</b> the CPU has direct control: sensing status, read/write commands, transferring data. It waits: wasted CPU time.', '<b>Interrupt-driven I/O:</b> the CPU issues the command and does other work. The module interrupts when ready. No repeated checking, but the CPU still moves every word.', '<b>DMA:</b> an additional module on the bus takes over from the CPU. The CPU gives read/write, device address, starting address, amount. The controller moves the block and interrupts when finished.'], 'لكل طريقة قول: مين بيستنى، ومين بينقل، وكام interrupt.')),

        pg(t('DMA configurations', 'أشكال الـ DMA'),
          h1('Three ways to wire it', 'تلات طرق توصيل'),
          tb('1.25fr 1.2fr .8fr', [[['Configuration', 'الشكل'], ['Bus per transfer', 'الـ bus في كل نقلة'], ['CPU suspended', 'الـ CPU بيقف']], ['1. Single bus, detached DMA', ['<b>twice</b>: I/O to DMA, then DMA to memory', '<b>مرتين</b>: من الـ I/O للـ DMA، وبعدين للـ memory'], ['<b>twice</b>', '<b>مرتين</b>']], ['2. Single bus, integrated DMA', ['<b>once</b>: DMA to memory', '<b>مرة</b>: من الـ DMA للـ memory'], ['once', 'مرة']], ['3. Separate I/O bus', ['<b>once</b>: DMA to memory', '<b>مرة</b>: من الـ DMA للـ memory'], ['once', 'مرة']]]),
          ul(['<b>1:</b> processor, DMA, I/O modules and memory all share one bus.', '<b>2:</b> I/O modules are attached to the DMA module itself; the controller <b>may support more than one device</b>.', '<b>3:</b> the DMA also connects to an I/O bus that carries all the I/O modules and <b>supports all DMA enabled devices</b>.'], ['الشكل 1: الـ processor والـ DMA والـ I/O والـ memory على bus واحد.', 'الشكل 2: الـ I/O متوصل بالـ DMA نفسه، والـ controller <b>ممكن يخدم أكتر من جهاز</b>.', 'الشكل 3: الـ DMA متوصل كمان بـ I/O bus عليه كل الأجهزة، و<b>بيخدم كل اللي بيدعم الـ DMA</b>.'])),

        pg(null, fig('ac-8-buses', 'Follow one word', 'امشي ورا كلمة واحدة')),

        pg(null,
          h2('Count the bus', 'عدّ مرات الـ bus'),
          html`<${DmaCalc} id="dc2" bus=${true} />`,
          small('Uses of the <b>system bus</b>, one word at a time.', 'مرات استخدام الـ <b>system bus</b>، كلمة كلمة.'),
          watch('<b>Suspended is not interrupted.</b> The CPU only waits while the DMA module uses the bus. It does not save its context ‡.', 'كلمة <b>suspended غير interrupted</b>. الـ CPU بيستنى بس لحد ما الـ DMA يسيب الـ bus، ومش بيحفظ الـ context ‡.'),
          hand('Shorter road, fewer trips: that is why 2 and 3 win.', 'مشاوير أقل على الـ bus، وده سبب إن 2 و 3 أحسن.')),

        pg(null, wq('w-dma', 'Lecture review question 7', 'Describe in details the Direct Memory Access (DMA) function, operation, and the using of bus.', ['<b>Function:</b> an additional module (hardware) on the bus; the controller takes over from the CPU for I/O.', '<b>Operation:</b> the CPU gives read/write, device address, starting address, amount, and carries on. The controller moves the data and interrupts when finished.', '<b>Bus, detached:</b> used twice, CPU suspended twice.', '<b>Bus, integrated or separate I/O bus:</b> used once, CPU suspended once.'], 'السؤال تلات أجزاء: الوظيفة والتشغيل والـ bus.')),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Quick checks', 'أسئلة سريعة'),
          check('y1', 'Which technique has a "Not ready" loop?', 'Only <b>programmed I/O</b>, chart (a).', '<b>الـ programmed I/O بس</b>، رسمة (a).'),
          check('y2', '50 words: commands and interrupts in each technique?', 'Programmed <b>50 and 0</b>. Interrupt-driven <b>50 and 50</b>. DMA <b>1 and 1</b>.', 'الـ programmed فيه 50 أمر من غير interrupts، والـ interrupt-driven فيه 50 و 50، والـ DMA واحد وواحد.'),
          check('y3', 'Transducer or buffer: which one converts?', 'The <b>transducer</b>. The buffer only holds data.', 'اللي بيحوّل هو الـ <b>transducer</b>. الـ buffer بيمسك البيانات بس.'),
          check('y4', 'What do charts (a) and (b) share?', 'Every word goes <b>I/O → CPU, then CPU → memory</b>.', 'كل كلمة بتعدّي على الـ CPU الأول وبعدين تروح للـ memory.')),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ <b>I/O module</b> بين الـ bus والأجهزة، عشان الأجهزة مختلفة وأبطأ.', 'وظايفه <b>خمسة</b>: control and timing، والـ processor، والجهاز، والـ buffering، والأخطاء.', 'الأجهزة <b>تلات أنواع</b>، وتركيب الجهاز <b>ست أجزاء</b>.', 'الـ <b>programmed</b>: الـ CPU بيستنى وبينقل.', 'الـ <b>interrupt-driven</b>: مش بيستنى بس بينقل، و interrupt مع كل كلمة.', 'الـ <b>DMA</b>: لا بيستنى ولا بينقل، و interrupt واحد.', 'الـ <b>detached</b> بيستخدم الـ bus مرتين، والاتنين التانيين مرة.', 'ارسم التلات رسومات من غير ما تبص.'] : ['An <b>I/O module</b> stands between the bus and the devices, which are different and slower.', '<b>Five functions</b>: control and timing, processor communication, device communication, data buffering, error detection.', '<b>Three categories</b> of devices; <b>six parts</b> in a device.', '<b>Programmed</b>: the CPU waits and moves the data.', '<b>Interrupt-driven</b>: it does not wait, but moves every word; one interrupt a word.', '<b>DMA</b>: neither; one interrupt at the end.', '<b>Detached</b> DMA uses the bus twice a transfer, the other two once.', 'Draw the three charts without looking.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('Interrupt received. Well done.', 'الـ interrupt وصل. برافو عليك.')}</${H1}>
            <${P}>${t('Save your context, then try the quiz.', 'احفظ الـ context بتاعك وادخل على الكويز.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [8], t: Date.now() } }}>${t('Take the Lecture 8 quiz', 'حل كويز المحاضرة 8')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 8, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 8, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
