// Head First chapter for Software Engineering Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Every fact comes from the lecture's notes (‡ = not written like this on the slides); analogies and scenes marked "ours" are ours.
(function () {
  const H = window.HF; H.chapters.se = H.chapters.se || {};
  const { html } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-se3')) {
    const s = document.createElement('style'); s.id = 'hf-css-se3';
    s.textContent = `
.hfb .hf-se3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:6px; overflow:hidden; }
.hfb .hf-se3-tb > span{ padding:4px 7px; font-size:13.5px; line-height:1.28; border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-se3-tb > span.h{ font:800 13px/1.25 var(--body); background:var(--hf-line); color:var(--paper); border-top:0; }
.hfb .hf-se3-tb > span.k{ font:800 13.5px/1.28 var(--body); color:var(--hf-k); background:var(--hf-grey); }
.hf-ar .hf-se3-tb > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-se3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-se3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); }
.hfb .hf-se3-two > div.k{ border-color:var(--hf-k); box-shadow:3px 3px 0 color-mix(in srgb, var(--hf-k) 30%, transparent); }
.hfb .hf-se3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:4px; color:var(--ink); }
.hfb .hf-se3-two p{ margin:0; font-size:13.5px; line-height:1.34; color:var(--ink); } .hf-ar .hf-se3-two p{ line-height:1.55; }
.hfb .hf-se3-ol{ display:grid; gap:5px; margin:0; padding:0; list-style:none; counter-reset:se3x; }
.hfb .hf-se3-ol li{ position:relative; padding-left:27px; font-size:14px; line-height:1.36; color:var(--ink); counter-increment:se3x; }
.hfb .hf-se3-ol li::before{ content:counter(se3x); position:absolute; left:0; top:1px; width:19px; height:19px; border-radius:50%; background:var(--hf-k); color:var(--paper); font:800 12px/19px var(--body); text-align:center; }
.hf-ar .hf-se3-ol[dir="rtl"] li{ padding-left:0; padding-right:27px; line-height:1.55; } .hf-ar .hf-se3-ol[dir="rtl"] li::before{ left:auto; right:0; top:2px; }
.hfb .hf-se3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-se3-tabs{ display:flex; gap:4px; }
.hfb .hf-se3-tabs button{ flex:1 1 0; min-width:0; font:800 13.5px/1 var(--body); min-height:32px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--graphite); cursor:pointer; }
.hfb .hf-se3-tabs button.ok{ border-color:var(--ok); color:var(--ok); } .hfb .hf-se3-tabs button.no{ border-color:var(--hf-red); color:var(--hf-red); }
.hfb .hf-se3-tabs button[aria-pressed="true"]{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-se3-scn{ margin:0; min-height:58px; font:600 14.5px/1.38 var(--body); color:var(--ink); padding:7px 10px; background:var(--hf-grey); border-left:4px solid var(--hf-k); }
.hf-ar .hf-se3-scn{ border-left:0; border-right:4px solid var(--hf-k); font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.6; }
.hfb .hf-se3-pick{ display:grid; gap:3px; }
.hfb .hf-se3-pick button{ font:600 13.5px/1.2 var(--body); min-height:30px; padding:3px 10px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; text-align:left; }
.hfb .hf-se3-pick button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); }
.hfb .hf-se3-pick button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); }
.hfb .hf-se3-fb{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-se3-fb{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; }
.hfb .hf-se3-bars{ display:grid; grid-template-columns:74px 1fr 40px; gap:5px 7px; align-items:center; font:600 13px/1.2 var(--body); color:var(--ink); }
.hfb .hf-se3-bars i{ display:flex; height:16px; } .hfb .hf-se3-bars i u{ display:block; height:16px; background:var(--hf-k); } .hfb .hf-se3-bars i u + u{ background:var(--hf-red); }
.hfb .hf-se3-dots{ display:grid; grid-template-columns:repeat(24, 1fr); gap:3px; } .hfb .hf-se3-dots i{ display:block; height:9px; border-radius:50%; background:var(--hf-grey2); } .hfb .hf-se3-dots i.k1{ background:var(--hf-k); } .hfb .hf-se3-dots i.k2{ background:var(--hf-red); } .hfb .hf-se3-dots i.k3{ background:var(--ok); }
.hfb .hf-se3-words{ display:flex; flex-wrap:wrap; gap:5px 4px; min-height:118px; align-content:flex-start; }
.hfb .hf-se3-words button{ font:600 14px/1.2 var(--body); min-height:28px; padding:3px 5px; border-radius:5px; border:1px solid var(--hf-grey2); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-se3-words button.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 16%, var(--paper)); } .hfb .hf-se3-words button.no{ border-color:var(--hf-red); }
`;
    document.head.appendChild(s);
  }

  // a short game: read a scene, pick the right name; every answer explains itself
  function Game({ id, choices, scenes, ask }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {});
    const s = scenes[k], p = pick[k], right = scenes.filter((x, j) => pick[j] === x.a).length;
    return html`<div className="hf-se3-game hf-in">
      <div className="hf-se3-tabs" dir="ltr" role="group" aria-label="Scenes">${scenes.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : pick[j] === x.a ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Scene ' + (j + 1)}>${j + 1}</button>`)}</div>
      <p className="hf-se3-scn">${H.K.T(ar ? s.ar : s.en)}</p>
      <div className="hf-se3-pick" dir="ltr">${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-se3-fb">${H.K.T(p == null ? ask[ar ? 1 : 0] : ar ? (p === s.a ? 'صح! ' : 'مش ده. بص على الأخضر: ') + s.wa : (p === s.a ? 'Right: ' : 'Not that one. The green one: ') + s.w)}</p>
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
    const OL = ({ items, ltr }) => html`<ol className="hf-se3-ol hf-in" dir=${A && !ltr ? 'rtl' : 'ltr'}>${items.map((x, i) => html`<li key=${i}>${T(x)}</li>`)}</ol>`;
    return {
      A, t, X, small,
      pg: (sec, ...el) => ({ el: React.createElement(React.Fragment, null, ...el), sec }),
      h1: (en, ar) => html`<${K.H1}>${t(en, ar)}</${K.H1}>`, h2: (en, ar) => html`<${K.H2}>${t(en, ar)}</${K.H2}>`,
      p: (en, ar) => html`<${K.P}>${X(en, ar)}</${K.P}>`, def: (en, ar) => html`<${K.Def}>${X(en, ar)}</${K.Def}>`,
      hand: (en, ar, red) => html`<${K.Hand} red=${red}>${t(en, ar)}</${K.Hand}>`, grow: () => html`<${K.Grow} />`, gap: h => html`<${K.Gap} h=${h} />`,
      brain: (en, ar) => box('brain', en, ar), watch: (en, ar) => box('watch', en, ar), relax: (en, ar) => box('relax', en, ar), pencil: (title, en, ar) => box('pencil', en, ar, title),
      say: (who, en, ar, flip) => html`<${K.Talk} who=${who} flip=${!!flip}>${X(en, ar)}</${K.Talk}>`,
      ol: (en, ar) => html`<${OL} items=${A && ar ? ar : en} ltr=${!ar} />`, ul: (en, ar) => html`<${K.UL} items=${A ? ar : en} />`,
      tb: (cols, rows, o = {}) => html`<div className="hf-se3-tb hf-in" dir=${o.ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${!o.nohead && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(Array.isArray(c) ? t(c[0], c[1]) : c)}</span>`))}</div>`,
      two: (a, b) => html`<div className="hf-se3-two hf-in"><div className="k"><b className="t">${T(a[0])}</b><p>${X(a[1], a[2])}</p></div><div><b className="t">${T(b[0])}</b><p>${X(b[1], b[2])}</p></div></div>`,
      fig: (name, en, ar) => html`<${K.Fig} name=${name} head=${t(en, ar)} />`,
      mq: (id, re) => html`<${Box} kind="exam">${ask(id, re, true)}</${Box}>`, pq: (id, re) => html`<${Box} kind="exam" title=${t('Practice question', 'سؤال تدريب')}>${ask(id, re, false)}</${Box}>`,
      mq2: (a, ra, b, rb) => html`<${Box} kind="exam">${ask(a, ra, true)}<${K.Gap} h=${9} />${ask(b, rb, true)}</${Box}>`,
      // a written exam question: papers, the question, then a model answer to compare with (English, as in the exam)
      wq: (id, src, q, ans, hintAr) => html`<${Box} kind="exam"><div className="hf-mcq"><p className="src" dir="ltr">${src}</p><p className="q" dir="ltr">${T(q)}</p></div>
        <${Reveal} id=${id} label=${t('I wrote mine. Show a model answer', 'كتبت إجابتي. ورّيني إجابة نموذجية')}><${OL} items=${ans} ltr=${true} />${A && hintAr ? html`<${K.Gap} h=${5} />` : null}${A && hintAr ? html`<${K.P} small=${true}>${T(hintAr)}</${K.P}>` : null}</${Reveal}></${Box}>`,
      check: (id, q, en, ar) => html`<div><p className="hf-p small" dir="ltr"><b>${q}</b></p><${Reveal} id=${id}>${small(en, ar)}</${Reveal}></div>`,
      D: s => '<bdi dir="ltr">' + s + '</bdi>'
    };
  }

  // cheap to build, or cheap to own? total = development + operation and maintenance (our numbers, computed)
  function Total() {
    const ar = useAr(), [y, setY] = H.K.useSlot('cost', 0), P = [['Program A', 100, 60], ['Program B', 150, 20]], tot = p => p[1] + p[2] * y, mx = 100 + 60 * 5, a = tot(P[0]), b = tot(P[1]);
    return html`<div className="hf-se3-game hf-in">
      <p className="hf-se3-fb" style=${{ minHeight: '36px' }}>${H.K.T(ar ? 'أرقام من عندنا: أول لون تكلفة التطوير، واللون التاني تشغيل وصيانة. عدّي السنين:' : 'Our numbers. First colour: development. Second: operation and maintenance. Pass the years:')}</p>
      <div className="hf-se3-bars" dir="ltr">${P.map(p => html`<${React.Fragment} key=${p[0]}><span>${p[0]}</span><i><u style=${{ width: 100 * p[1] / mx + '%' }}></u><u style=${{ width: 100 * p[2] * y / mx + '%' }}></u></i><b>${tot(p)}</b></${React.Fragment}>`)}</div>
      <p className="hf-se3-fb" style=${{ minHeight: '20px' }}><b>${ar ? (a < b ? 'لحد دلوقتي A أرخص.' : 'دلوقتي B أرخص في الإجمالي.') : a < b ? 'So far A is cheaper.' : 'Now B is cheaper in total.'}</b></p>
      <div className="hf-row"><button className="hf-btn solid" disabled=${y >= 5} onClick=${() => setY(y + 1)}>${ar ? 'سنة كمان' : 'One more year'}</button><button className="hf-btn" onClick=${() => setY(0)}>${ar ? 'من الأول' : 'Start again'}</button><span className="hf-score">${ar ? html`سنة <bdi dir="ltr">${y} / 5</bdi>` : 'year ' + y + ' / 5'}</span></div></div>`;
  }
  // the 167 projects of the SEI data: one dot each, counted from the percentages
  function Dots() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('dots', 1), N = 167, a = Math.round(N * 0.85), b = Math.round(N * 0.14), c = [a, b, N - a - b], lv = j => j < a ? 1 : j < a + b ? 2 : 3;
    return html`<div className="hf-se3-game hf-in">
      <div className="hf-se3-dots" dir="ltr" role="img" aria-label=${`${N} dots: ${c.join(', ')}`}>${Array.from({ length: N }, (_, j) => html`<i key=${j} className=${lv(j) === on ? 'k' + on : ''}></i>`)}</div>
      <div className="hf-se3-tabs" dir="ltr">${[1, 2, 3].map(k => html`<button key=${k} aria-pressed=${String(on === k)} onClick=${() => setOn(k)}>${'Level ' + k}</button>`)}</div>
      <p className="hf-se3-fb" dir="ltr" style=${{ minHeight: '20px' }}><b>${['approximately 85%', 'a relatively modest 14%', 'very few'][on - 1]}</b>${': about ' + c[on - 1] + ' of ' + N + ' projects ‡'}</p></div>`;
  }
  // the exam's own trick: one word of the slide sentence was changed. Tap it.
  function Spot({ id, items }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], w = s.s.split(' '), bad = w.findIndex(x => x[0] === '*'), p = pick[k], show = x => x.replace(/^\*/, '').replace(/_/g, ' ');
    const right = items.filter((x, j) => pick[j] != null && x.s.split(' ')[pick[j]][0] === '*').length;
    return html`<div className="hf-se3-game hf-in">
      <div className="hf-se3-tabs" dir="ltr" role="group" aria-label="Sentences">${items.map((x, j) => html`<button key=${j} aria-pressed=${String(j === k)} className=${pick[j] == null ? '' : x.s.split(' ')[pick[j]][0] === '*' ? 'ok' : 'no'} onClick=${() => setK(j)} aria-label=${'Sentence ' + (j + 1)}>${j + 1}</button>`)}</div>
      <div className="hf-se3-words" dir="ltr">${w.map((x, j) => html`<button key=${j} className=${p == null ? '' : j === bad ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${show(x)}</button>`)}</div>
      <p className="hf-se3-fb">${H.K.T(p == null ? (ar ? 'دوس على الكلمة اللي اتغيرت.' : 'Tap the changed word.') : ar ? (p === bad ? 'صح! ' : 'مش دي، بص على الأخضر. ') + 'الأصل في السلايد: <b>' + s.r + '</b>.' : (p === bad ? 'Right! ' : 'Not that one, see the green. ') + 'The slide says <b>' + s.r + '</b>.')}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعدها' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}</div></div>`;
  }

  H.chapters.se[3] = {
    title: 'The Framework, Process Maturity and Reliability', kicker: 'Chapter 3', run: 'framework, maturity, reliability',
    ar: { title: 'الـ Framework والـ Maturity والـ Reliability', kicker: 'الفصل 3', run: 'الـ framework والـ maturity والـ reliability' },
    pages(K, kit) {
      const { A, t, X, small, pg, h1, h2, p, def, hand, grow, gap, brain, watch, relax, pencil, say, ol, ul, tb, two, fig, mq, mq2, pq, wq, check, D } = tools(K, kit, 3);
      const { Gap, H1, Sort, Match, Dumb, Bullets, Fireside, Chat, Go, P } = K;
      return [
        pg(t('Before we start', 'قبل ما نبدأ'),
          h2('What this chapter is', 'الفصل ده عن إيه؟'),
          small('It all comes from the <b>older slides</b>. The newest slides do not have it, but every final from 2021/2022 to 2024/2025 asked from it.', 'الفصل كله من <b>السلايدز القديمة</b>. الجديدة مفيهاش الكلام ده، بس كل فاينال من 2021/2022 لحد 2024/2025 جاب منه.'),
          small('<b>The road:</b>', '<b>خريطة الفصل:</b>'),
          ol(['The framework: goals, activities, principles', 'The five activities, one by one', 'The four principles', 'The five maturity levels of the SEI', 'Software evolution and the name', 'Software reliability'], ['الـ framework: أهداف وأنشطة ومبادئ', 'الخمس أنشطة واحد واحد', 'الأربع مبادئ', 'مستويات الـ maturity الخمسة بتاعة الـ SEI', 'تطور الـ software وأصل الاسم', 'الـ software reliability']),
          relax('Study the newest lectures first, then this one: the 2025/26 paper had nothing from it.', 'ذاكر المحاضرات الجديدة الأول وبعدين دي: امتحان 2025/26 مفيهوش حاجة منها.'),
          grow(), hand('"Ours" = our example. ‡ = not written like this on the slides.', 'كلمة "من عندنا" يعني مثال بتاعنا، وعلامة ‡ يعني السلايد مش كاتبها كده.')),

        pg(t('Fig. 1: the framework', 'الـ framework ورسمته'),
          html`<div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>الـ framework` : html`Chapter three<br/>The framework`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('One Word Decides', 'كلمة واحدة بتفرق')}</${H1}></div>`,
          say('dev', 'I read the sentence. It looks right. True!', 'قريت الجملة وشكلها مظبوط. يبقى True!'),
          say('lens', 'I only changed "internal" to "external". Did you see it?', 'أنا غيرت كلمة internal وخليتها external بس. خدت بالك؟', true),
          p('Most questions here are slide sentences with <b>one word changed</b>. So for each sentence we ask: which word can they change, and <b>why</b> would it be wrong?', 'أغلب الأسئلة هنا جمل من السلايد <b>متغير فيها كلمة واحدة</b>. فمع كل جملة هنسأل: أنهي كلمة ممكن تتغير، و<b>ليه</b> تبقى غلط؟'),
          grow(), hand('At the end you will hunt the changed words yourself.', 'وفي الآخر إنت اللي هتصطاد الكلمات المتغيرة.')),

        pg(null,
          h1('A box with three faces', 'صندوق بتلات أوش'),
          tb('96px 1fr', [['Goals', ['<b>What we want.</b> Correctness, usability, cost effectiveness', '<b>عايزين إيه</b>: correctness و usability و cost effectiveness']], ['Activities', ['<b>What we do.</b> Requirements, design, implementation, validation, support', '<b>بنعمل إيه</b>: requirements و design و implementation و validation و support']], ['Principles', ['<b>The rules we follow.</b> System design, software design, process support, process management', '<b>بنمشي على إيه</b>: system design و software design و process support و process management']]], { nohead: true }),
          hand('3 goals, 5 activities, 4 principles.', 'الأرقام: 3 أهداف و 5 أنشطة و 4 مبادئ.'),
          watch('<b>Design</b> is an activity; <b>system design</b> and <b>software design</b> are principles. <b>Support</b> (after delivery) is an activity; <b>process support</b> is a principle.', 'كلمة <b>design</b> لوحدها activity، لكن <b>system design</b> و <b>software design</b> مبادئ. وكلمة <b>support</b> (بعد التسليم) activity، لكن <b>process support</b> مبدأ.')),

        pg(null, fig('se-3-cube', 'Turn the box of Fig. 1', 'لف صندوق Fig. 1')),

        pg(null, pencil(t('Which face?', 'أنهي وش؟'), 'G = goal, A = activity, P = principle.', 'اختار G للهدف و A للنشاط و P للمبدأ.'),
          html`<${Sort} id="s-face" bins=${[['G', 'Goal'], ['A', 'Activity'], ['P', 'Principle']]} items=${[['Usability', 0], ['Validation', 1], ['System design', 2], ['Design', 1], ['Process support', 2], ['Support', 1], ['Correctness', 0], ['Process management', 2]].map(([s, b]) => [D(s), b])} />`),

        pg(t('The goals', 'الأهداف'),
          h1('The three goals', 'التلات أهداف'),
          def('To produce <b>consistently</b> products that have three properties: <b>correctness, usability, cost effectiveness</b>.', 'إننا نطلع <b>باستمرار</b> منتجات فيها تلات صفات: <b>correctness</b> و <b>usability</b> و <b>cost effectiveness</b>.'),
          small('Whatever the project, such products will likely <b>withstand unusual stress</b> and be <b>readily adaptable to unanticipated needs</b>.', 'ومهما كان المشروع، المنتج ده غالبًا <b>بيستحمل الضغط غير العادي</b> و<b>سهل يتعدل لاحتياجات مكانتش متوقعة</b>.'),
          h2('1. Correctness', 'أولًا: الـ correctness'),
          def('The degree to which the product performs its intended function <b>properly, consistently, and predictably</b>.', 'لحد فين المنتج بيعمل وظيفته المطلوبة <b>صح وباستمرار وبشكل متوقع</b> (properly, consistently, predictably).'),
          small('Code quality and testing are part of it. (The slide prints "predictable" ‡.)', 'وجودة الكود والـ testing جزء منه. (السلايد كاتبة predictable ‡.)')),

        pg(null,
          h2('Correctness is bigger than "no bugs"', 'الـ correctness أكبر من "مفيش bugs"'),
          tb('112px 1fr', [['Recoverability', ['can it come back after a failure?', 'بيرجع يشتغل بعد العطل؟']], ['Repairability', ['can it be repaired?', 'سهل يتصلح؟']], ['Sensitivity to failure', ['how much does a failure hurt it?', 'العطل بيأثر عليه قد إيه؟']]], { nohead: true }),
          small('In larger systems these are best achieved by care <b>from the outset</b> (proper design and implementation), not by later testing and repair.', 'في الأنظمة الكبيرة بنوصلهم بالاهتمام <b>من البداية</b> في الـ design والـ implementation، مش بالـ testing والتصليح بعدين.'),
          h2('2. Usability', 'تانيًا: الـ usability'),
          def('The degree to which the <b>basic product structure, its implementation, and its documentation</b> are usable by the intended audience.', 'لحد فين <b>تركيب المنتج وتنفيذه والـ documentation بتاعته</b> سهلين على الناس المقصودة.'),
          small('The audience: <b>testers, repairers, installers, supporters, appliers</b>. Different needs, so this goal is <b>highly challenging and often poorly satisfied</b>.', 'والناس دي: <b>testers و repairers و installers و supporters و appliers</b>. احتياجاتهم مختلفة، فالهدف ده <b>صعب وغالبًا مش بيتحقق كويس</b>.')),

        pg(null,
          h2('3. Cost effectiveness', 'تالتًا: الـ cost effectiveness'),
          def('The degree to which the <b>total software development and operational costs meet users\' needs</b>.', 'لحد فين <b>إجمالي تكلفة التطوير والتشغيل بيناسب احتياج المستخدمين</b>.'),
          small('Hardware became cheaper, so performance worries became less critical. The goal grew to include <b>operation, maintenance and enhancement</b>.', 'لما الـ hardware رخص، الـ performance بقى أقل أهمية، والهدف وسع وبقى فيه <b>التشغيل والـ maintenance والتحسين</b>.'),
          html`<${Total} />`,
          small('<b>Incremental:</b> we build a <b>basic core product</b>, then enhance it. So it must be <b>readily modified</b>.', '<b>بالتدريج</b>: بنعمل <b>منتج أساسي صغير</b> وبعدين نزوده. فلازم يكون <b>سهل التعديل</b>.')),

        pg(null, mq('q-cost', /^Cost Effectiveness: this/), grow(), hand('Costs MEET needs. One small word.', 'التكلفة "بتناسب" الاحتياج. كلمة صغيرة.')),

        pg(null, wq('w-goals', 'Final Exam 2024/2025 · 5 marks', 'Clarify a Software engineering framework Goals.', ['<b>Correctness:</b> the product performs its intended function properly, consistently and predictably. Broader: recoverability, repairability, sensitivity to failure.', '<b>Usability:</b> structure, implementation and documentation are usable by the intended audience (testers, repairers, installers, supporters, appliers).', '<b>Cost effectiveness:</b> total development and operational costs meet users\' needs, with maintenance and enhancement.', 'Such products withstand unusual stress and are readily adaptable to unanticipated needs.'], 'ابدأ بجملة إن الهدف منتجات فيها التلات صفات، وارسم الصندوق لو معاك وقت.')),

        pg(t('The software process', 'الـ software process'),
          h1('The software process', 'الـ software process'),
          def('The steps needed to produce a finished software product that both <b>meets its requirements</b> and <b>satisfies the goals of software engineering</b>.', 'الخطوات اللي بتطلع منتج كامل بيعمل حاجتين مع بعض: <b>بيلبي الـ requirements</b> و<b>بيحقق أهداف الـ software engineering</b>.'),
          small('Models: such as <b>waterfall</b> and <b>spiral</b>. To choose, consider the <b>particular product</b>, and the <b>needs and capabilities of the organization</b>.', 'الموديلات زي الـ <b>waterfall</b> والـ <b>spiral</b>. وبنختار على حسب <b>المنتج نفسه</b> و<b>احتياجات وإمكانيات الشركة</b>.'),
          small('Whatever the model, the <b>five basic activities</b> are there in some arrangement.', 'ومهما كان الموديل، <b>الخمس أنشطة</b> موجودين بترتيب ما.'),
          watch('‡ The slide says the activities are "shown in Fig. 2". They are drawn in <b>Fig. 1</b>; Fig. 2 is the maturity levels.', '‡ السلايد بتقول إن الأنشطة في Fig. 2. هم مرسومين في <b>Fig. 1</b>، أما Fig. 2 فهي مستويات الـ maturity.'),
          grow(), hand('BOTH halves must be there.', 'لازم النصين مع بعض.')),

        pg(null, mq('q-proc', /finished software product that both$/)),
        pg(null, mq2('q-proc2', /both meets its requirements and satisfies/, 'q-cost2', /which don't meet users/)),

        pg(t('Requirements and design', 'الـ requirements والـ design'),
          h1('Activities 1 and 2', 'أول نشاطين'),
          h2('1. Requirements', 'أولًا: الـ requirements'),
          def('The <b>definition of the problem to be solved</b> and the <b>specification of the constraints that the resulting product must satisfy</b>.', '<b>تعريف المشكلة اللي هنحلها</b>، و<b>تحديد القيود اللي المنتج لازم يحققها</b> (must satisfy).'),
          h2('2. Design, in two or more phases', 'تانيًا: الـ design على مرحلتين أو أكتر'),
          ol(['<b>Conceptual work:</b> the overall architecture (subsystems, components, modules), until the <b>interfaces for each module are fully defined</b>.', '<b>Detailed design:</b> produces the <b>internal module designs</b> from which final implementation proceeds.'], ['شغل <b>conceptual</b>: شكل الـ architecture كله (subsystems و components و modules)، لحد ما <b>interface كل module تتحدد بالكامل</b>.', 'الـ <b>detailed design</b>: بيطلع <b>التصميم الداخلي (internal)</b> لكل module، ومنه بيبدأ الـ implementation.']),
          small('At each level we may do <b>studies, experiments, or prototype implementations</b>.', 'وفي كل مستوى ممكن نعمل <b>دراسات أو تجارب أو prototypes</b>.')),

        pg(null, fig('se-3-design', 'Watch the inside appear last', 'شوف اللي جوه بيظهر في الآخر')),
        pg(null, mq2('q-req1', /resulting product must satisfy/, 'q-req2', /resulting product don't satisfy/)),
        pg(null, mq2('q-int', /produces the internal module/, 'q-ext', /produces the external module/)),

        pg(t('Implementation and validation', 'الـ implementation والـ validation'),
          h1('Activities 3 and 4', 'التالت والرابع'),
          h2('3. Implementation', 'تالتًا: الـ implementation'),
          def('Transforms the <b>design into a working product</b>: <b>code production for modules</b> and their <b>progressive integration into larger aggregations</b>.', 'بيحول الـ <b>design لمنتج شغال</b>: <b>كتابة كود الـ modules</b>، و<b>تجميعهم واحدة واحدة في أجزاء أكبر</b> لحد ما المنتج يكمل.'),
          small('Prototype experiments or tests may be done as appropriate.', 'وممكن تجارب prototype أو tests لو محتاجين.'),
          h2('4. Validation', 'رابعًا: الـ validation'),
          p('Should be performed <b>throughout the entire development process</b>. General practice typically falls far short of this.', 'المفروض يتعمل <b>طول عملية التطوير كلها</b>. بس في الواقع الناس بتقصر فيه جدًا.'),
          grow(), hand('Not one exam at the end: a check all the way.', 'مش امتحان في الآخر، دي مراجعة طول الطريق.')),

        pg(null,
          h2('Validation has three moments', 'الـ validation في تلات أوقات'),
          ol(['<b>The requirement</b>, with both the <b>users and designers</b>: is it <b>implementable</b>, and <b>likely to produce the desired results</b>?', '<b>Throughout design, implementation, and integration</b>: identify and correct errors, and maintain conformity to likely requirements changes.', '<b>A final validation step</b> assures that the completed product <b>meets users\' needs</b>.'], ['<b>الـ requirement نفسه</b> مع <b>الـ users والـ designers</b>: ينفع يتنفذ؟ وهيجيب النتيجة المطلوبة؟', '<b>طول الـ design والـ implementation والـ integration</b>: نلاقي الأخطاء ونصلحها، ونفضل ماشيين مع تغييرات الـ requirements.', '<b>خطوة نهائية</b> بتأكد إن المنتج الكامل <b>بيلبي احتياج المستخدمين</b>.']),
          h2('Why both people?', 'ليه الاتنين مع بعض؟'),
          two(['Designers', 'can judge whether it <b>can be built</b>.', 'يعرفوا إذا كان <b>ينفع يتعمل</b>.'], ['Users', 'can judge whether it <b>gives what they want</b>.', 'يعرفوا إذا كان <b>ده اللي هم عايزينه</b>.']),
          brain('What happens to a wrong requirement if we validate only at the end? Turn the page.', 'لو عملنا validation في الآخر بس، الـ requirement الغلط هيحصل فيه إيه؟ اقلب الصفحة.')),

        pg(null, fig('se-3-validate', 'Follow one wrong number', 'امشي ورا رقم واحد غلط')),
        pg(null, mq('q-both', /requirement should be validated with both/), grow(), hand('Not programmers. Users AND designers.', 'مش الـ programmers. الـ users والـ designers.')),
        pg(null, mq2('q-impl', /^Implementation transforms design/, 'q-final', /final validation step then/)),

        pg(t('Support', 'الـ support'),
          h1('Activity 5: support', 'خامسًا: الـ support'),
          p('After development and initial use, many widely used products need extensive continuing support, for two reasons:', 'بعد ما نخلص والناس تبدأ تستخدم، منتجات كتير بتحتاج دعم مستمر لسببين:'),
          ol(['to <b>repair design and implementation defects</b>', 'to <b>incorporate subsequent improvements</b>'], ['<b>نصلح عيوب الـ design والـ implementation</b>', '<b>نضيف تحسينات</b> جديدة']),
          def('It often extends for <b>many years</b> and costs <b>substantially more than the initial development</b>.', 'ممكن يستمر <b>سنين</b> ويكلف <b>أكتر بكتير من التطوير نفسه</b>.'),
          say('mgr', 'We delivered! The expensive part is over.', 'سلمنا! الجزء الغالي خلص.'),
          say('bug', 'Hello. I am year two.', 'أهلًا، أنا السنة التانية.', true),
          grow(), hand('This is why cost effectiveness counts operation too.', 'عشان كده الـ cost effectiveness بتحسب التشغيل كمان.')),

        pg(null, pencil(t('Which activity is it?', 'ده أنهي نشاط؟'), 'The registration program (our example ‡). Tap left, then right.', 'برنامج تسجيل المواد (مثال من عندنا ‡). دوس على الشمال وبعدين اليمين.'),
          html`<${Match} id="m-act" left=${['Requirements', 'Design', 'Implementation', 'Validation', 'Support']} right=${A ? ['بنكتب كود الـ modules ونجمعهم', 'بنصلح عدد ساعات غلط ونضيف نسخة موبايل', 'الطالب يسجل أونلاين وبحد أقصى 18 ساعة', 'الطلبة والـ designers بيراجعوا', 'بنقسم Login و Courses و Payment وبعدين جوه كل واحدة'] : ['Code the modules and join them one by one', 'Repair a wrong hours count, add a mobile version', 'Students register online, at most 18 hours', 'Students and designers review it', 'Login, Courses, Payment and their interfaces, then the inside']} answer=${[2, 4, 0, 3, 1]} />`),

        pg(null, wq('w-act', 'Revision sheet', 'Explain the software engineering framework activities.', ['<b>Requirements:</b> define the problem and specify the constraints that the product must satisfy.', '<b>Design:</b> conceptual work defines the architecture and all interfaces; detailed design produces the internal module designs.', '<b>Implementation:</b> design into a working product: code for modules, progressive integration.', '<b>Validation:</b> throughout development; the requirement with users and designers; a final step on the completed product.', '<b>Support:</b> repair defects and add improvements, for many years.'], 'اكتب الخمسة بالترتيب، وجملة أو اتنين لكل نشاط.')),

        pg(t('Principle 1: system design', 'المبدأ الأول: الـ system design'),
          h1('Principle 1: system design', 'المبدأ الأول: الـ system design'),
          small('The field is young, so the slides call the four principles <b>preliminary guidelines</b> that are becoming generally accepted.', 'المجال لسه جديد، فالسلايدز بتسمي المبادئ الأربعة <b>إرشادات مبدئية</b> بقت مقبولة عند الناس.'),
          p('Software is often <b>part of a larger system</b> that must be designed and partitioned into its essential elements.', 'الـ software غالبًا <b>جزء من نظام أكبر</b> لازم يتصمم ويتقسم لأجزائه الأساسية.'),
          def('<b>The software requirements are generally produced by the system design activity.</b>', 'جملة الامتحان: <b>الـ software requirements بيطلعوا من نشاط الـ system design</b>.'),
          small('<b>Software, hardware and systems engineering</b> together often need <b>trade-offs</b> and several requirements and design iterations.', 'وهندسة <b>الـ software والـ hardware والـ systems</b> مع بعض محتاجين <b>موازنات (trade-offs)</b> وكذا لفة من الـ requirements والـ design.'),
          brain('A car park wants an automatic gate. Can you write the software requirements today?', 'جراج عايز بوابة أوتوماتيك. تقدر تكتب الـ software requirements النهارده؟')),

        pg(null, fig('se-3-sysdesign', 'Divide first, then write', 'قسّم الأول وبعدين اكتب')),

        pg(null, mq('q-sys', /generally produced by the system design activity/),
          h2('Hardware first?', 'الـ hardware الأول؟'),
          small('<b>Common practice:</b> freeze the hardware design before the software design is completed. Now it is recognized that software design must be considered <b>from the outset and not deferred</b>.', '<b>العادة</b>: يثبتوا تصميم الـ hardware قبل ما الـ software يخلص. ودلوقتي معروف إن الـ software design يتاخد في الحسبان <b>من البداية ومايتأجلش</b>.')),

        pg(null, fig('se-3-freeze', 'A late change arrives', 'وصل تغيير متأخر')),

        pg(null,
          h2('Three ways to order the work', 'تلات طرق لترتيب الشغل'),
          tb('112px 1fr', [['Hardware frozen first', ['late changes must be implemented <b>in the software</b>', 'التغييرات المتأخرة بتتعمل <b>في الـ software</b>']], ['Software-first', ['may be appropriate for <b>some</b> systems', 'تنفع <b>لبعض</b> الأنظمة']], ['Coordinated and concurrent', ['usually needed when <b>both new software and new hardware</b> are required', 'غالبًا لازمة لما <b>الـ software والـ hardware الاتنين جداد</b>']]], { nohead: true }),
          h2('Why do needs change?', 'ليه الاحتياجات بتتغير؟'),
          small('When human activities are automated for the first time, the new system <b>changes the way jobs are done</b>. That is difficult to anticipate, so the requirements effort must be <b>iterative</b>.', 'لما شغل يدوي يبقى automated لأول مرة، النظام الجديد <b>بيغير طريقة الشغل نفسها</b>. وده صعب نتوقعه، فشغل الـ requirements لازم يكون <b>iterative</b> يعني على لفات.'),
          grow(), hand('You answer their question, and it changes.', 'تجاوب على سؤالهم، فالسؤال نفسه يتغير.')),

        pg(null,
          h2('Possibly the most troublesome phase', 'يمكن أصعب مرحلة'),
          small('Why requirements are so hard:', 'ليه الـ requirements صعبة كده؟'),
          ol(['the <b>extraordinary detail</b> needed', '<b>frequent interaction</b> between developers and the ultimate users', 'the software controls the user interface, so it must <b>match the needs and tastes</b> of its users', '<b>frequent changes in the users\' needs</b>', 'developers <b>not intimately familiar</b> with the user environment, the system needs, and operational considerations'], ['محتاجة <b>تفاصيل كتير جدًا</b>', 'محتاجة <b>تواصل متكرر</b> بين المطورين والمستخدمين', 'الـ software بيتحكم في الـ user interface، فلازم <b>يناسب احتياج وذوق</b> الناس', 'احتياجات المستخدمين <b>بتتغير كتير</b>', 'المطورين ممكن <b>ميعرفوش كويس</b> بيئة المستخدم واحتياجات النظام وتشغيله']),
          def('<b>First principle:</b> recognize the <b>ill-defined and fluid nature of software requirements</b>, and insure that the products <b>faithfully meet the users\' true needs</b>.', '<b>المبدأ الأول</b>: نعترف إن الـ requirements <b>مش محددة كويس وبتتغير</b> (ill-defined and fluid)، ونضمن إن المنتج <b>يلبي الاحتياج الحقيقي</b>.')),

        pg(t('Principle 2: software design', 'المبدأ التاني: الـ software design'),
          h1('Principle 2: software design', 'المبدأ التاني: الـ software design'),
          small('<b>Ross et al.</b>: five design considerations, in the slide\'s words.', 'الباحث <b>Ross</b> ومعاه آخرين: خمس اعتبارات للتصميم.'),
          tb('104px 1fr', [['Modularity', ['defines how software systems <b>should</b> be structured', 'بتحدد الأنظمة <b>should</b> تتبني إزاي']], ['Abstraction and information hiding', ['identify <b>essential properties common</b> to superficially different entities; make unessential information <b>inaccessible</b>', 'نطلع <b>الصفات المشتركة</b> بين حاجات شكلها مختلف، ونخلي اللي مش مهم <b>inaccessible</b>']], ['Localization', ['brings <b>related things into physical proximity</b>', '<b>يقرب الحاجات المرتبطة</b> من بعض']], ['Uniformity', ['ensures <b>consistency</b>', 'بتضمن <b>الاتساق</b> (consistency)']], ['Conformability', ['information needed to <b>verify correctness</b> is stated <b>explicitly</b>', 'المعلومات اللي <b>بنتأكد بيها إن البرنامج صح</b> مكتوبة <b>بوضوح</b>']]], { nohead: true })),

        pg(null, fig('se-3-five', 'The same program, without and with', 'نفس البرنامج من غيرهم وبيهم')),
        pg(null, mq2('q-mod', /shouldn't be structured/, 'q-hide', /information hiding identify/)),
        pg(null, mq('q-code', /features of Software Code/),
          small('"Modularity" is the choice of the doctors\' key.', 'والـ modularity هي إجابة شيت الدكاترة.')),

        pg(null, h2('Name the consideration', 'سمّي الاعتبار'),
          html`<${Game} id="g-con" ask=${['Our scenes. Tap one name.', 'مواقف من عندنا. دوس على اسم.']} choices=${['Modularity', 'Abstraction and information hiding', 'Localization', 'Uniformity', 'Conformability']} scenes=${[
            { a: 2, en: 'All the tax rules are in one file.', ar: 'كل قواعد الضرايب في ملف واحد.', w: 'related things in physical proximity.', wa: 'الحاجات المرتبطة قريبة من بعض.' },
            { a: 4, en: 'The allowed input range is written beside each function.', ar: 'جنب كل function مكتوب الـ input المسموح من كام لكام.', w: 'what we need to verify correctness is explicit.', wa: 'اللي بنتأكد بيه إن البرنامج صح مكتوب بوضوح.' },
            { a: 0, en: 'A shop program is split into Cart, Payment, Stock.', ar: 'برنامج محل متقسم لـ Cart و Payment و Stock.', w: 'how the system should be structured.', wa: 'دي طريقة تركيب النظام.' },
            { a: 3, en: 'The same naming and error style everywhere.', ar: 'نفس أسلوب التسمية ورسايل الأخطاء في كل مكان.', w: 'it ensures consistency.', wa: 'بتضمن الـ consistency.' },
            { a: 1, en: 'Circle and Square are both Shape; the fields are private.', ar: 'كل من Circle و Square اسمهم Shape، والـ fields بتاعتهم private.', w: 'common essentials outside, the rest inaccessible.', wa: 'المشترك ظاهر والباقي محدش يوصله.' }]} />`),

        pg(null, 
          small('<b>Object-oriented programming</b> was introduced to foster <b>cleaner and more modifiable designs</b>. It conforms to <b>localization</b>: it focuses on the fundamental objects, and <b>localizes the effects of change</b>.', 'الـ <b>object-oriented programming</b> ظهرت عشان التصميم يبقى <b>أنضف وأسهل في التعديل</b>. وماشية مع الـ <b>localization</b>: بتركز على الـ objects الأساسية، و<b>تأثير التغيير محصور في مكان واحد</b>.'),
          def('<b>Second principle:</b> <b>sound design methods greatly facilitate</b> the development of software which meets the goals of software engineering.', '<b>المبدأ التاني</b>: <b>طرق التصميم السليمة بتسهل جدًا</b> تطوير software بيحقق أهداف الـ software engineering.'),
          pq('p-oop', /Object-oriented programming conforms/)),

        pg(null, wq('w-con', 'Revision sheet', 'Identify the important software engineering design considerations.', ['<b>Modularity:</b> defines how software systems should be structured.', '<b>Abstraction and information hiding:</b> identify essential properties common to superficially different entities and make unessential information inaccessible.', '<b>Localization:</b> methods for bringing related things into physical proximity.', '<b>Uniformity:</b> ensures consistency.', '<b>Conformability:</b> information needed to verify correctness has been stated explicitly.'], 'اكتب اسم كل اعتبار وجملته بالحرف، ومثال صغير لو معاك وقت.')),

        pg(t('Principle 3: process support', 'المبدأ التالت: الـ process support'),
          h1('Principle 3: process support', 'المبدأ التالت: الـ process support'),
          small('<b>Tools</b> both <b>increase professional capability</b> and <b>eliminate or reduce sources of error</b>. They grew from <b>small private aids</b> to <b>large-scale support environments</b> for entire teams.', 'الـ <b>tools</b> بتعمل حاجتين: <b>بتزود قدرة المتخصصين</b> و<b>بتقلل أو تمنع مصادر الأخطاء</b>. وكبرت من <b>أدوات صغيرة شخصية</b> لـ <b>بيئات دعم كبيرة</b> لفريق كامل.'),
          h2('These environments will:', 'البيئات دي هتعمل إيه؟'),
          ol(['<b>support the tasks</b> performed by individual professionals', '<b>handle the movement of work products</b> from task to task', '<b>control, measure, and manage</b> software product evolution'], ['<b>تدعم المهام</b> بتاعة كل متخصص', '<b>تنقل الشغل</b> من مهمة للتانية', '<b>تتحكم في تطور المنتج وتقيسه وتديره</b>']),
          small('<b>Such tasks:</b> documentation, change management, functional allocation and tracing among requirements, design and implementation. More sophisticated ones add <b>measurement, tracking, and data analysis</b>.', '<b>أمثلة المهام</b>: الـ documentation، وإدارة التغيير، وتوزيع الوظايف وتتبعها بين الـ requirements والـ design والـ implementation. والمتطورة أكتر فيها <b>قياس ومتابعة وتحليل بيانات</b>.')),

        pg(null, fig('se-3-tools', 'How much is covered?', 'قد إيه متغطي؟')),
        pg(null, mq('q-sup', /^Support systems will generally include the$/), grow(), hand('"Full". Not a part, not small-scale.', 'الكلمة "Full"، مش جزء ومش small-scale.')),
        pg(null, mq('q-early', /through early test and field support/),
          h2('What comes next', 'اللي جاي'),
          ul(['<b>Artificial intelligence:</b> the high volume of process data needs <b>automated collection and analysis</b>.', '<b>Unused data:</b> many organizations have tests, inspection and usage data. Used better: <b>higher-quality products, more efficient process methods</b>.', '<b>Adaptive environments</b> fit each professional\'s abilities and preferences.'], ['الـ <b>artificial intelligence</b>: بيانات العملية كتير ومحتاجة <b>جمع وتحليل أوتوماتيك</b>.', '<b>بيانات مركونة</b>: شركات كتير عندها بيانات tests و inspection واستخدام. لو استخدمتها: <b>جودة أعلى وطرق أكفأ</b>.', 'البيئات الـ <b>adaptive</b> بتتكيف مع قدرات وتفضيلات كل شخص.'])),

        pg(null,
          h2('Software reusability', 'الـ software reusability'),
          def('The <b>reuse of previously completed designs</b>. It improves <b>productivity and quality</b>, because the reused designs were <b>previously validated</b>.', '<b>إعادة استخدام تصميمات خلصانة قبل كده</b>. بتحسن <b>الإنتاجية والجودة</b> لأن التصميمات دي <b>اتراجعت قبل كده</b>.'),
          small('Old forms: <b>macro generators, subroutine libraries, standard product components</b>. The limit: available <b>standards and support systems</b>.', 'أشكالها القديمة: <b>macro generators</b> و <b>subroutine libraries</b> و <b>standard product components</b>. واللي بيحدها: توفر الـ <b>standards وأنظمة الدعم</b>.'),
          watch('‡ The slide says the benefit grows as standardized elements are "reduced". <b>Increased</b> seems to be meant: a bigger ready part saves more work.', '‡ السلايد كاتبة إن الفايدة بتزيد لما الأجزاء الجاهزة تبقى reduced. وغالبًا المقصود <b>increased</b>، لأن الجزء الأكبر بيوفر شغل أكتر.'),
          def('<b>Third principle:</b> the quality and economy of a project depend directly on the <b>quality and effectiveness of the support provided to the software engineers</b>. ‡', '<b>المبدأ التالت</b>: جودة المشروع وتكلفته بيعتمدوا مباشرة على <b>جودة وفاعلية الدعم اللي بيوصل للـ software engineers</b>. ‡'),
          small('(‡ Some words of this sentence are lost on the slide.)', '(‡ السلايد ناقصة كام كلمة في الجملة دي.)')),

        pg(t('Principle 4: process management', 'المبدأ الرابع: الـ process management'),
          h1('Principle 4: process management', 'المبدأ الرابع: الـ process management'),
          def('The <b>effective use of available resources</b> both to <b>produce properly engineered products</b> and to <b>improve the organization\'s software engineering capability</b>.', '<b>الاستخدام الفعال للموارد المتاحة</b> عشان <b>نطلع منتجات معمولة هندسيًا صح</b>، و<b>نحسن قدرة الشركة نفسها</b>.'),
          def('<b>Fourth principle:</b> effective software engineering can be done <b>only when the software process is effectively managed</b>.', '<b>المبدأ الرابع</b>: الـ software engineering الفعالة بتحصل <b>بس لما الـ process تتدار كويس</b>.'),
          say('dev', 'I will improve the whole company\'s process myself!', 'أنا هحسن الـ process بتاعة الشركة كلها لوحدي!'),
          say('mgr', 'Good heart. But only management can start that.', 'نيتك حلوة، بس الإدارة هي بس اللي تقدر تبدأ ده.', true),
          grow(), hand('Five guidelines on the next page.', 'خمس إرشادات في الصفحة الجاية.')),

        pg(null,
          h2('The five guidelines', 'الخمس إرشادات'),
          ol(['Quality depends on the <b>skill, support, training, and motivation</b> of the professionals.', 'They perform as effectively as they can <b>within the limitations of their organization\'s process</b>.', '<b>Management owns the process</b>; only management can initiate continuing process improvement.', 'Process improvement must be a <b>priority activity</b> with <b>dedicated resources</b> and management priority.', 'Design is an <b>intellectual skill</b>, but development also has many <b>routine activities</b> where <b>traditional management methods</b> can be applied.'], ['الجودة بتعتمد على <b>مهارة ودعم وتدريب وتحفيز</b> الناس.', 'الناس بتشتغل بأحسن ما تقدر <b>في حدود الـ process بتاعة شركتها</b>.', '<b>الإدارة صاحبة الـ process</b>، وهي بس اللي تبدأ التحسين المستمر.', 'تحسين الـ process لازم يبقى <b>أولوية</b> وليه <b>موارد مخصوصة</b> واهتمام من الإدارة.', 'الـ design <b>مهارة ذهنية</b>، بس التطوير فيه <b>شغل روتيني</b> كتير ينفع معاه <b>أساليب الإدارة التقليدية</b>.']),
          hand('Ours: people, limits, owner, priority, routine.', 'تفتكرهم (من عندنا): ناس، حدود، صاحب، أولوية، روتين.'),
          check('r-gl', 'Who can initiate continuing process improvement?', '<b>Only management</b> (guideline 3): management owns the process.', '<b>الإدارة بس</b> (الإرشاد التالت)، لأنها صاحبة الـ process.')),

        pg(t('The maturity levels (Fig. 2)', 'مستويات الـ maturity'),
          h1('How grown-up is your company?', 'شركتك كبرت قد إيه؟'),
          small('The <b>Software Engineering Institute (SEI)</b> at <b>Carnegie-Mellon University</b> made a framework for <b>assessing the capability of software organizations</b>.', 'معهد الـ <b>SEI</b> في جامعة <b>Carnegie-Mellon</b> عمل framework <b>لتقييم قدرة شركات الـ software</b>.'),
          small('<b>First aim:</b> let the <b>U.S. Department of Defense</b> evaluate potential software vendors. It also shows the way from <b>craft-like practice</b> to a <b>defined and structured engineering discipline</b>.', '<b>الغرض الأول</b>: <b>وزارة الدفاع الأمريكية</b> تقيّم شركات الـ software. وكمان بيبين الطريق من <b>شغل حرفي</b> لحد <b>هندسة منظمة ومحددة</b>.'),
          tb('106px 1fr', [['1 Initial', 'Unpredictable and poorly controlled'], ['2 Repeatable', 'Previously mastered tasks can be repeated'], ['3 Defined', 'Process characterized, fairly well understood'], ['4 Managed', 'Process measured and controlled'], ['5 Optimizing', 'Focus on process improvement']], { nohead: true, ltr: true }),
          grow(), hand('These are the words in the boxes of Fig. 2.', 'ده الكلام المكتوب في مربعات Fig. 2.')),

        pg(null, fig('se-3-maturity', 'Tap what the company has', 'دوس على اللي عند الشركة')),

        pg(null,
          h2('Inside each level', 'جوه كل مستوى'),
          tb('102px 1fr', [['1 Initial', ['<b>ad hoc, or possibly chaotic</b>: no formalized procedures, cost estimates, or project plans', '<b>عشوائي وممكن فوضوي</b>: من غير إجراءات مكتوبة ولا تقدير تكلفة ولا خطط']], ['2 Repeatable', ['<b>project planning, management oversight, product assurance, change control</b>. But no mechanism for <b>organizational learning</b>', 'أول انضباط: <b>project planning</b> و <b>management oversight</b> و <b>product assurance</b> و <b>change control</b>. بس <b>الشركة كلها مش بتتعلم</b>']], ['3 Defined', ['a <b>software engineering process group</b>, key process activities, a family of methods and technologies', 'فيه <b>software engineering process group</b>، وأنشطة أساسية متعرفة، ومجموعة طرق وتقنيات']], ['4 Managed', ['<b>process measurements</b> to control <b>quality and productivity</b>', '<b>قياسات</b> للتحكم في <b>الجودة والإنتاجية</b>']], ['5 Optimizing', ['data gathering <b>largely automated</b>; focus on <b>process control, analysis, and improvement</b>', 'جمع البيانات <b>أغلبه أوتوماتيك</b>، والتركيز على <b>التحكم والتحليل والتحسين</b>']]], { nohead: true }),
          small('<b>Between the steps</b> Fig. 2 writes what to add: 1 to 2 <b>basic management control</b>, 2 to 3 <b>process definitions</b>, 3 to 4 <b>process measurement</b>, 4 to 5 <b>process control</b>.', '<b>بين الدرجات</b> Fig. 2 كاتبة اللي بنضيفه بالترتيب: <b>basic management control</b> وبعدها <b>process definitions</b> وبعدها <b>process measurement</b> وبعدها <b>process control</b>.')),

        pg(null, html`<${Fireside} sub=${t('Tonight: Level 1 and Level 5 (our chat)', 'الليلة: المستوى 1 والمستوى 5 (من عندنا)')} />`,
          html`<${Chat} names=${A ? ['المستوى 1', 'المستوى 5'] : ['Level 1', 'Level 5']} lines=${A ? [[0, 'أنا زي الحرفي الشاطر. خطط إيه وكلام فاضي إيه؟'], [1, 'والمشروع هيخلص إمتى؟'], [0, 'محدش يعرف. معنديش <b>cost estimates</b>.'], [1, 'أنا بياناتي بتتجمع <b>أوتوماتيك</b>، وبحسن الـ process كل يوم.'], [0, 'طب أنط عندك على طول؟'], [1, 'لأ، السلم بيتطلع <b>درجة درجة</b>. ابدأ بالـ <b>basic management control</b>.']] : [[0, 'I am a gifted craftsman. Plans? Please.'], [1, 'When will the project end?'], [0, 'Nobody knows. I have no <b>cost estimates</b>.'], [1, 'My data is gathered <b>automatically</b>, and I improve the process every day.'], [0, 'Can I jump up to you?'], [1, 'One step at a time. Start with <b>basic management control</b>.']]} />`,
          grow(), check('r-lv', 'Project planning and change control are there, but every project develops its own methods. Which level?', '<b>Level 2, repeatable</b>: basic controls, but no mechanism for organizational learning.', '<b>المستوى التاني repeatable</b>: فيه ضوابط أساسية، بس مفيش آلية الشركة كلها تتعلم بيها.')),

        pg(t('The 167 projects', 'الـ 167 مشروع'),
          h2('Where did organizations stand?', 'الشركات كانت واقفة فين؟'),
          small('SEI data from <b>167 projects</b> (Humphrey et al., 1989). One dot = one project:', 'بيانات الـ SEI من <b>167 مشروع</b> (Humphrey سنة 1989). كل نقطة مشروع:'),
          html`<${Dots} />`,
          small('The slide itself says this is <b>not a statistically valid sample</b>; it is only an indication. (‡ It points to Fig. 2 for the distribution, but the figure has no percentages.)', 'السلايد نفسها بتقول إنها <b>مش عينة إحصائية سليمة</b>، مجرد مؤشر. (‡ وبتقول إن التوزيع في Fig. 2، بس الرسمة مفيهاش نسب.)'),
          small('Many were working to reach <b>levels 3 and 4</b>: <b>process groups</b>, and better defined <b>methods, practices, and tools</b>.', 'وشركات كتير كانت بتحاول توصل <b>للمستوى 3 و 4</b>: <b>process groups</b>، وتعريف أحسن <b>للطرق والممارسات والأدوات</b>.')),

        pg(t('Evolution and the name', 'التطور وأصل الاسم'),
          h1('Software never sits still', 'الـ software مش بيقف'),
          p('<b>Large software systems are not static objects.</b> Their environment is subject to <b>constant changes</b>, so we either <b>change the software or discard it</b>.', 'الأنظمة الكبيرة <b>مش حاجة ثابتة</b>. بيئتها <b>بتتغير باستمرار</b>، فيا إما <b>نعدل الـ software يا إما نستغنى عنه</b>.'),
          small('<b>Maintenance</b>: (1) correct existing errors, (2) reflect environmental changes. The new versions are <b>system releases</b>.', 'الـ <b>maintenance</b> لسببين: نصلح الأخطاء الموجودة، ونواكب تغيرات البيئة. والنسخ الجديدة اسمها <b>system releases</b>.'),
          h2('Where the name was born', 'الاسم اتولد فين؟'),
          def('"Software engineering" first appeared at <b>NATO-sponsored conferences in 1968 and 1969</b>: Garmisch (Germany) and Rome (Italy).', 'اسم software engineering ظهر لأول مرة في <b>مؤتمرات برعاية الـ NATO سنة 1968 و 1969</b>: في Garmisch في ألمانيا، وفي روما في إيطاليا.'),
          small('Before that: a <b>largely artistic practice by creative individuals</b>, like craftsmen before the industrial revolution. The maturity levels want to leave that behind.', 'قبلها كان <b>شغل فني بيعمله أفراد مبدعين</b>، زي الحرفيين قبل الثورة الصناعية. وده اللي مستويات الـ maturity عايزة تبعد عنه.')),

        pg(t('Software reliability', 'الـ software reliability'),
          h1('Can I count on it?', 'أقدر أعتمد عليه؟'),
          def('<b>Software reliability:</b> "the <b>measure of how well it provides the services (expected of it) by its users</b>".', 'الـ <b>software reliability</b>: <b>مقياس لحد فين الـ software بيقدم الخدمات اللي المستخدمين متوقعينها منه</b>.'),
          small('<b>Reliable</b> = it is <b>correct</b>, <b>meets its initial specifications</b>, and <b>performs as specified</b>. The slides call it the <b>most dynamic characteristic</b> of most software.', 'يبقى <b>reliable</b> لو <b>صح</b>، و<b>بيحقق الـ specifications الأولية</b>، و<b>بيشتغل زي ما اتكتب</b>. والسلايدز بتسميها <b>أكتر صفة dynamic</b> في الـ software.'),
          h2('It depends on three things', 'بتعتمد على تلات حاجات'),
          ol(['<b>correctness of the system design</b>', '<b>correctness of the mapping</b> of the design to implementation', '<b>reliability of the components</b> making up the system'], ['الـ <b>system design</b> يكون صح', '<b>تحويل</b> الـ design لـ implementation يكون صح', '<b>الأجزاء</b> اللي النظام متكون منها تكون reliable']),
          grow(), hand('Good design, good mapping, good parts.', 'تصميم صح، وتحويل صح، وأجزاء يعتمد عليها.')),

        pg(null,
          h2('Four links to reliable software', 'أربع حلقات لـ software reliable'),
          ol(['<b>Environment and specification:</b> understand the environment; the specification defines, as far as possible, the software\'s role in it.', '<b>Design:</b> implements <b>all parts of the specification</b>, and each part of the design is <b>correct</b>.', '<b>Implementation:</b> all parts of the design are actually implemented: a <b>correct mapping of the design notation into a programming language</b>.', '<b>Documentation:</b> <b>must describe system facilities correctly</b>, and point out areas where very critical results might be obtained.'], ['<b>البيئة والـ specification</b>: نفهم البيئة، ونكتب specification بتحدد دور الـ software فيها على قد ما نقدر.', 'الـ <b>design</b>: ينفذ <b>كل أجزاء الـ specification</b>، وكل جزء فيه <b>صح</b>.', 'الـ <b>implementation</b>: كل أجزاء الـ design تتنفذ فعلًا، وتتحول <b>صح للغة البرمجة</b>.', 'الـ <b>documentation</b>: <b>لازم توصف إمكانيات النظام صح</b>، وتنبه للأماكن اللي ممكن يطلع منها نتايج حرجة جدًا.']),
          watch('Papers write "<b>mustn\'t</b> describe". A manual that lies breaks the chain, so it is <b>must</b>.', 'بيكتبوا <b>mustn\'t</b> describe. والـ manual اللي بيقول كلام غلط بيكسر السلسلة، فالصح <b>must</b>.'),
          grow(), hand('Each link must match the one before it.', 'كل حلقة لازم تطابق اللي قبلها.')),

        pg(null, fig('se-3-reliable', 'Break a link', 'اكسر حلقة')),
        pg(null, mq2('q-rel', /^Software is reliable if/, 'q-dall', /software design should implement all parts/)),
        pg(null, mq('q-doc', /documentation mustn't describe/),
          brain('A new user trusts the manual more than the screen. What does a wrong manual do to him?', 'مستخدم جديد بيصدق الـ manual أكتر من الشاشة. لو الـ manual غلط، هيحصله إيه؟')),

        pg(null, wq('w-rel', 'Revision sheet', 'Discuss software reliability.', ['<b>Definition:</b> the measure of how well it provides the services expected of it by its users.', '<b>Reliable if</b> it is correct, meets its initial specifications, and performs as specified.', '<b>Depends on:</b> correct system design, correct mapping to implementation, reliable components.', '<b>To achieve it:</b> understand the environment and specify; design all parts; implement all parts; documentation that describes the facilities correctly.'], 'اكتب التعريف، وبعده بتعتمد على إيه، وبعدهم الأربع حلقات.')),

        pg(t('Exam corner', 'ركن الامتحان'),
          h2('Hunt the changed word', 'اصطاد الكلمة المتغيرة'),
          small('Every sentence here is <b>false</b>, with the change the papers made. Find it.', 'كل جملة هنا <b>False</b>، وفيها نفس التغيير اللي جه في الامتحانات. لاقيه.'),
          html`<${Spot} id="spot" items=${[
            { s: 'A detailed design phase then produces the *external module designs from which final implementation proceeds.', r: 'internal' },
            { s: 'Modularity defines how software systems *shouldn\'t be structured.', r: 'should' },
            { s: 'Abstraction and information hiding make unessential information *accessible.', r: 'inaccessible' },
            { s: 'The specification of the constraints that the resulting product *don\'t satisfy.', r: 'must' },
            { s: 'From early requirements through *early test and field support.', r: 'final' },
            { s: 'The documentation *mustn\'t describe system facilities correctly.', r: 'must' }]} />`),

        pg(null, html`<${Dumb} qa=${A ? [['ليه أحفظ الجمل بالحرف؟', 'لأن السؤال بيغير <b>كلمة واحدة</b>. لو فاهم السبب، الكلمة الغلط هتبان لوحدها.'], ['هو الـ validation نشاط رقم 4، يبقى بييجي بعد الكود؟', 'رقمه 4 في الرسمة، بس المفروض يتعمل <b>طول التطوير كله</b>.'], ['الـ support والـ process support حاجة واحدة؟', 'لأ. الـ support بعد التسليم <b>للمنتج</b>. والـ process support أدوات وبيئات <b>للـ software engineers</b>.'], ['شركة عندها قياسات بس مفيش process definitions، تبقى في المستوى 4؟', 'على سلم Fig. 2 لأ: الـ process definitions بتيجي <b>قبل</b> الـ process measurement.']] : [['Why learn the sentences word for word?', 'Because a question changes <b>one word</b>. If you know the reason, the wrong word shows itself.'], ['Validation is activity 4, so it comes after the code?', 'It is fourth in the figure, but it should run <b>throughout the entire development process</b>.'], ['Are support and process support the same?', 'No. Support is for the <b>product</b> after delivery. Process support is tools and environments for the <b>software engineers</b>.'], ['A company measures, but has no process definitions. Level 4?', 'Not on the staircase of Fig. 2: process definitions come <b>before</b> process measurement.']]} />`),

        pg(t('Bullet points', 'الخلاصة'), html`<${Bullets} items=${A ? ['الـ framework: <b>3</b> أهداف و <b>5</b> أنشطة و <b>4</b> مبادئ.', 'الـ detailed design بيطلع التصميم <b>الداخلي (internal)</b>.', 'الـ requirement بيتراجع مع <b>الـ users والـ designers</b>، والـ validation طول التطوير.', 'الـ software requirements بيطلعوا من <b>الـ system design</b>.', 'الـ information hiding بيخلي اللي مش مهم <b>inaccessible</b>.', 'أنظمة الدعم فيها الـ life cycle <b>كاملة</b> لحد الـ <b>final test</b> والـ field support.', 'المستويات: initial و repeatable و defined و managed و optimizing.', 'الـ reliable: صح، وبيحقق الـ specifications، وبيشتغل زي ما اتكتب.'] : ['The framework: <b>3</b> goals, <b>5</b> activities, <b>4</b> principles.', 'Detailed design produces the <b>internal</b> module designs.', 'The requirement is validated with <b>users and designers</b>; validation runs throughout.', 'Software requirements are generally produced by <b>system design</b>.', 'Information hiding makes unessential information <b>inaccessible</b>.', 'Support systems include the <b>full</b> life cycle, through <b>final test</b> and field support.', 'Levels: initial, repeatable, defined, managed, optimizing.', 'Reliable: correct, meets its initial specifications, performs as specified.']} />`),

        pg(null, html`<div className="hf-end">
            <${H1}>${t('You reached the top step.', 'وصلت لآخر درجة في السلم.')}</${H1}>
            <${P}>${t('Now check whether one changed word can still fool you.', 'دلوقتي شوف لو كلمة واحدة متغيرة لسه ممكن تضحك عليك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}></div>`)
      ].map((x, i, all) => i === all.length - 1 ? Object.assign(x, { center: true }) : x);
    }
  };
})();
