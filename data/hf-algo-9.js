// Head First chapter for Analysis of Algorithms Lecture 9 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Exam topics without slides (‡): dynamic programming with Fibonacci and the slides' graph, brute force matching, Rabin-Karp and the rolling hash, P/NP, 3-CNF SAT and its clique graph.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo9')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo9';
    s.textContent = `
.hfb .hf-algo9-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo9-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo9-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo9-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo9-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo9-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo9-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-algo9-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-algo9-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-algo9-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-algo9-two p{ line-height:1.52; }
.hfb .hf-algo9-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-algo9-u b{ color:var(--hf-k); }
.hfb .hf-algo9-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-algo9-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-algo9-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-algo9-ask{ margin:0; text-align:center; direction:ltr; font:700 15px/1.35 var(--mono); color:var(--ink); padding:7px 4px; background:var(--hf-grey); border-radius:6px; }
.hfb .hf-algo9-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algo9-ch button{ min-width:0; font:700 13.5px/1.15 var(--body); min-height:34px; padding:3px 4px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algo9-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algo9-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-algo9-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algo9-al{ display:grid; grid-template-columns:repeat(7, 1fr); gap:4px; direction:ltr; text-align:center; } .hfb .hf-algo9-al span{ font:700 16px/1 var(--mono); height:30px; display:grid; place-items:center; border-radius:6px; border:1.5px solid var(--faint); color:var(--ink); background:var(--paper); }
.hfb .hf-algo9-al span.e{ border-color:transparent; background:transparent; } .hfb .hf-algo9-al span.y{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); } .hfb .hf-algo9-al span.n{ border-color:var(--hf-red); box-shadow:0 0 0 1px var(--hf-red); } .hfb .hf-algo9-al span.q{ opacity:.45; }
`;
    document.head.appendChild(s);
  }

  /* the arithmetic of this chapter: every number on the pages comes from here */
  const val = (s, base) => [...s].reduce((h, c) => h * 26 + c.charCodeAt(0) - 97 + base, 0), hash = (s, base) => val(s, base) % 100;
  const wins = (x, m) => Array.from({ length: x.length - m + 1 }, (_, s) => x.slice(s, s + m));
  const calls = n => n < 2 ? 1 : 1 + calls(n - 1) + calls(n - 2), fib = n => { let a = 0, b = 1; while (n--) [a, b] = [b, a + b]; return a; };

  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-algo9-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a small quiz with numbered items: a line, choices, and the reason
  function Game({ id, items, choices, cols }) {
    const ar = useAr(), [k, setK] = H.K.useSlot(id + ':k', 0), [pick, setPick] = H.K.useSlot(id, {}), s = items[k], p = pick[k], right = items.filter((x, j) => pick[j] === x.a).length, any = Object.keys(pick).length > 0;
    return html`<div className="hf-algo9-game hf-in"><${Chips} items=${items.map((x, j) => (j + 1) + (pick[j] == null ? '' : pick[j] === x.a ? ' ✓' : ' ✗'))} on=${k} pick=${setK} />
      <p className="hf-algo9-ask">${T(s.q)}</p>
      <div className="hf-algo9-ch" style=${{ gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))` }}>${choices.map((f, j) => html`<button key=${j} className=${p == null ? '' : j === s.a ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>${f}</button>`)}</div>
      <p className="hf-algo9-cap" style=${{ minHeight: '56px' }}>${p == null ? (ar ? 'اختار إجابة.' : 'Pick an answer.') : T((p === s.a ? (ar ? 'صح! ' : 'Right. ') : (ar ? 'مش دي. ' : 'Not that one. ')) + (ar ? s.wa : s.w))}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % items.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${any && html`<span className="hf-score"><bdi dir="ltr">${right} / ${items.length}</bdi></span>`}${any && html`<button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // brute force: put the pattern under each window; stop at the first letter that differs
  const BT = 'ababbac', BP = 'bba', cmpAt = s => { let j = 0; while (j < BP.length && BT[s + j] === BP[j]) j++; return { same: j, used: Math.min(j + 1, BP.length) }; };
  function Brute() {
    const ar = useAr(), [s, setS] = H.K.useSlot('brute', 0), N = BT.length - BP.length + 1, r = cmpAt(s), ok = r.same === BP.length;
    return html`<div className="hf-algo9-game hf-in"><${Chips} items=${Array.from({ length: N }, (_, j) => (ar ? '' : 'shift ') + j)} on=${s} pick=${setS} />
      <div className="hf-algo9-al">${[...BT].map((c, j) => html`<span key=${'t' + j}>${c}</span>`)}${[...BT].map((c, j) => { const q = j - s, inn = q >= 0 && q < BP.length; return html`<span key=${'p' + j} className=${!inn ? 'e' : q < r.same ? 'y' : q === r.same ? 'n' : 'q'}>${inn ? BP[q] : ''}</span>`; })}</div>
      <p className="hf-algo9-cap">${T(ok ? (ar ? `الـ ${r.used} حروف زي بعض: <b>لقيناها عند shift ${s}</b>. ‡` : `All ${r.used} letters are equal: <b>found at shift ${s}</b>. ‡`) : (ar ? `عدد المقارنات ${r.used}، وبعدها حرف مختلف. اتحرك خانة. ‡` : `${r.used} comparison${r.used > 1 ? 's' : ''}, then a different letter. Move one place. ‡`))}</p></div>`;
  }

  // polynomial against exponential
  function Growth() {
    const ar = useAr(), [k, setK] = H.K.useSlot('growth', 2), L = [5, 10, 20, 30], n = L[k], f = x => x.toLocaleString('en-US');
    return html`<div className="hf-algo9-game hf-in"><${Chips} items=${L.map(x => 'n = ' + x)} on=${k} pick=${setK} />
      <div className="hf-algo9-tb" dir="ltr" style=${{ gridTemplateColumns: 'auto 1fr' }}>${[['n²', n ** 2], ['n³', n ** 3], ['2ⁿ', 2 ** n]].map(([a, v]) => [html`<span key=${a} className="k">${a}</span>`, html`<span key=${a + 'v'}>${f(v)}</span>`])}</div>
      <p className="hf-algo9-cap">${T(n === 10 ? (ar ? 'هنا الـ 2 أس n عدّت n تكعيب. ومن هنا ورايح محدش هيلحقها. ‡' : 'Here 2ⁿ passes n³. From now on nobody catches it. ‡') : 2 ** n > n ** 3 ? (ar ? `الـ 2 أس n بقت أكبر من n تكعيب بـ <b>${f(Math.round(2 ** n / n ** 3))}</b> مرة. ‡` : `2ⁿ is already about <b>${f(Math.round(2 ** n / n ** 3))}</b> times as big as n³. ‡`) : (ar ? 'لسه n صغيرة، فالـ 2 أس n شكلها بريء. كبّر n. ‡' : 'For a small n, 2ⁿ looks harmless. Make n bigger. ‡'))}</p></div>`;
  }

  H.chapters.algo[9] = {
    title: 'Exam Topics Without Slides', kicker: 'Chapter 9', run: 'dp, rabin-karp and np',
    ar: { title: 'مواضيع الامتحان اللي من غير سلايدات', kicker: 'الفصل 9', run: 'الـ DP والـ Rabin-Karp والـ NP' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Interview, Fig, Match, MCQ, Reveal, Grow, UL, Go, Code } = K;
      const A = kit.lang === 'ar';
      const lr = s => s.replace(/<[^>]*>|(?<![\w.\u200e&#:-])\d+(?=(?:[-'’]|:1 )[A-Za-z])/g, m => m[0] === '<' ? m : '\u200e' + m);
      const t = (en, ar) => A ? lr(ar) : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 9), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[9]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-algo9-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-algo9-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-algo9-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      const PQ = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam" title=${t('Practice questions', 'أسئلة تدريب')}>${x}</${Box}>`);
      const B = s => `<bdi dir="ltr">${s}</bdi>`;
      const EX = '(¬x ∨ ¬y ∨ z) ∧<br>(x ∨ ¬y ∨ ¬z) ∧<br>(¬x ∨ y ∨ z)';
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You open the May 2026 final. Four questions are about things you never saw on a slide. What do you do: panic, or learn four small ideas now?', 'فتحت فاينال مايو 2026 ولقيت 4 أسئلة على حاجات عمرك ما شفتها في سلايد. تعمل إيه: تتخض، ولا تتعلم 4 أفكار صغيرة دلوقتي؟')}</${Box}>
          <div className="hf-howto hf-in">
            <div className="row"><span className="mk">‡</span><span>${X('means: <b>true, but not from the doctors\' slides</b>. Nearly this whole chapter is ‡, from standard textbook facts.', 'معناها: <b>صح، بس مش من سلايدات الدكاترة</b>. والفصل ده كله تقريبًا كده، من حقايق ثابتة في الكتب.')}</span></div>
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Keep a calculator and paper near.</b> Two of the four topics are worked problems.', '<b>خلي جنبك آلة حاسبة وورقة.</b> اتنين من الأربعة مسائل بتتحل.')}</span></div>
          </div>
          <${Box} kind="watch">${S('If your doctors give slides on these topics, <b>follow their wording and their steps</b>.', 'لو الدكاترة نزلوا سلايدات للمواضيع دي، <b>امشي على كلامهم وخطواتهم هما</b>.')}</${Box}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">9</span><span className="t">${A ? html`الفصل التاسع<br/>من غير سلايدات` : html`Chapter nine<br/>No slides, still examined`}</span></div></div>
          <${H1}>${t('The Four Uninvited Guests', 'أربع ضيوف محدش عزمهم')}</${H1}>
          <${TB} head=${true} cols="1fr auto" rows=${A ? [['الموضوع في فاينال مايو 2026', 'الدرجة'], ['الـ dynamic programming', '1'], ['الـ NP', '1'], ['الـ Rabin-Karp', '5'], ['الـ 3-CNF SAT مع clique', '5']] : [['Topic in the May 2026 final', 'Marks'], ['Dynamic programming', '1'], ['NP', '1'], ['Rabin-Karp', '5'], ['3-CNF SAT with clique', '5']]} />
          <${Talk} who="dev">${X('12 marks! And our slides only define dynamic programming in a few lines?', 'دول 12 درجة! والسلايدات عندنا فيها كام سطر عن الـ dynamic programming وبس؟')}</${Talk}>
          <${Talk} who="lens" flip=${true}>${X('Yes. So we start from zero, and only with what that paper needs.', 'أيوه. فهنبدأ من الصفر، وباللي الورقة دي محتاجاه بس.')}</${Talk}>`),

        page(html`
          <${H1}>${t('Never solve it twice', 'متحلهاش مرتين')}</${H1}>
          <${Def}>${X('"Dynamic Programming (DP) solves problems by <b>combining the solutions of sub problems</b>. Moreover, a Dynamic Programming algorithm <b>solves each sub-problem just once and then saves its answer in a table</b>, thereby avoiding the work of re-computing the answer every time."', 'الـ <b>Dynamic Programming (DP)</b> بيحل المشكلة من <b>حلول أجزائها</b>، وكل جزء <b>بيتحل مرة واحدة بس وإجابته بتتحفظ في جدول</b>، فمش بنعيد الحساب كل مرة.')}</${Def}>
          <${Hand} arrow="up">${t('from the older slides: learn it', 'من السلايدات القديمة: احفظه')}</${Hand}>
          <${Talk} who="table">${X('Ask me first. If I already have the answer, you do no work at all.', 'اسألني أنا الأول. لو الإجابة عندي، مش هتتعب خالص.')}</${Talk}>
          ${S('Our analogy: you ask a friend for 17 x 23. He works it out and writes it on his hand. When you ask again, he just reads his hand.', 'تشبيه من عندنا: سألت صاحبك <bdi dir="ltr">17 x 23</bdi> بكام. حسبها وكتبها على إيده. لما تسأله تاني هيبص على إيده بس.')}`, t('Dynamic programming', 'الـ dynamic programming')),

        page(html`
          <${H2}>${t('Is it not divide and conquer?', 'مش ده الـ divide and conquer؟')}</${H2}>
          ${S('Similar: both divide into smaller problems. The newest greedy slides give the difference:', 'شبهه: الاتنين بيقسموا المشكلة. والفرق من سلايدات الـ greedy الجديدة:')}
          <${Two} a=${A ? ['الـ divide and conquer', 'الأجزاء في الغالب <b>مستقلة</b> (independent).'] : ['Divide and conquer', 'typically generates <b>independent</b> subproblems.']} b=${A ? ['الـ DP', 'الأجزاء في الغالب <b>متداخلة</b> (overlapping).'] : ['DP', 'the subproblems are typically <b>overlapping</b>.']} />
          <${P}>${X('DP is more suited for <b>optimization problems</b> and achieves optimal solutions for them.', 'والـ DP مناسب أكتر لمشاكل الـ <b>optimization</b> وبيوصل فيها للحل الأمثل.')}</${P}>
          <${TB} cols="auto 1fr" rows=${A ? [['Divide & conquer', 'حل كل جزء واجمعهم. غالبًا مش عن optimization ‡. مثال: merge sort'], ['DP', 'حل كل جزء مرة واحفظه في جدول. بيطلع الأمثل. مثال: فيبوناتشي بجدول ‡'], ['Greedy', 'خد أحسن اختيار قدامك، وبعده بيفضل جزء واحد ‡. مش دايمًا الأمثل. مثال: Huffman و MST']] : [['Divide & conquer', 'Solve each part, combine. Usually not about optimization ‡. Example: merge sort'], ['DP', 'Solve each part once, save it in a table. Optimal: yes. Example: Fibonacci with a table ‡'], ['Greedy', 'Take the locally best choice; one subproblem is left after it ‡. Optimal: not always. Example: Huffman, MST']]} />`),

        page(html`
          <${H1}>${t('The two properties', 'الخاصيتين')}</${H1}>
          ${S('A problem is a DP problem only if it has <b>both</b>:', 'المشكلة تبقى بتاعة DP لو فيها <b>الاتنين مع بعض</b>:')}
          <${Def}>${X('<b>1. Overlapping subproblems</b> ‡: the same small problem is needed many times. So it is worth saving its answer.', 'الأولى <b>overlapping subproblems</b> ‡: نفس المشكلة الصغيرة بتتكرر كذا مرة، فمفيد نحفظ إجابتها.')}</${Def}>
          <${Def}>${X('<b>2. Optimal substructure</b> ‡: the best solution of the big problem is built from the best solutions of its smaller problems.', 'التانية <b>optimal substructure</b> ‡: أحسن حل للكبيرة بيتبني من أحسن حلول للصغيرة.')}</${Def}>
          <${Box} kind="watch">${S('"Greedy approach" is <b>not</b> one of the properties. Greedy is another method.', 'الـ <b>Greedy approach</b> <b>مش</b> خاصية من دول. دي طريقة تانية خالص.')}</${Box}>
          <${Grow} /><${Hand}>${t('overlap = why save. structure = why combine.', 'التداخل: ليه نحفظ. والـ structure: ليه ينفع نجمّع.')}</${Hand}>`, t('The two properties', 'الخاصيتين')),

        page(Q(mq('e-dp', /property\/properties of a dynamic programming/))),
        page(html`${Q(mq('e-dptf', /^When dynamic programming is applied/))}
          <${Grow} /><${Hand}>${t('far less time, because nothing is computed twice', 'أسرع بكتير، لأن مفيش حاجة بتتحسب مرتين')}</${Hand}>`),

        page(html`
          <${H1}>${t('Fibonacci, the forgetful way', 'فيبوناتشي بالطريقة النسّاية')}</${H1}>
          ${S('Every number is the sum of the two before it ‡:', 'كل رقم هو مجموع الرقمين اللي قبله ‡:')}
          ${U('F(0) = 0,  F(1) = 1', 'F(n) = F(n - 1) + F(n - 2)')}
          <${Code} lines=${['// plain recursion: repeats work', 'int fib(int n) {', '  if (n < 2) return n;', '  return fib(n - 1) + fib(n - 2);', '}']} />
          <${Box} kind="brain">${S(`F(5) is only ${fib(5)}. How many times does this method run to find it, counting the first call? Guess, then turn the page.`, `قيمة ${B('F(5)')} هي ${fib(5)} بس. الـ method دي هتشتغل كام مرة عشان تجيبها، مع أول نداء؟ خمّن واقلب الصفحة.`)}</${Box}>
          ${S('It is only a number, not an optimization problem. So it shows property 1 only: overlapping subproblems ‡.', 'ده مجرد رقم مش مشكلة optimization، فبيوضح الخاصية الأولى بس: التداخل ‡.')}`, t('Fibonacci with a table', 'فيبوناتشي بجدول')),

        page(fig('al-9-fib', 'Tap a number: how often is it called?', 'دوس على رقم: اتنادى كام مرة؟')),

        page(html`
          <${H2}>${t('Count the waste', 'عدّ الشغل الضايع')}</${H2}>
          ${S(`For F(5) plain recursion computes F(3) <b>twice</b>, F(2) <b>three</b> times and F(1) <b>five</b> times.`, `عشان ${B('F(5)')} الـ recursion العادية بتحسب ${B('F(3)')} <b>مرتين</b>، و ${B('F(2)')} <b>3 مرات</b>، و ${B('F(1)')} <b>5 مرات</b>.`)}
          <${TB} head=${true} ltr=${true} cols="1fr 1fr 1fr" rows=${[['n', 'calls ‡', 'additions with a table ‡'], ...[5, 6, 8].map(n => [`F(${n})`, String(calls(n)), String(n - 1)])]} />
          <${P}>${X('The calls grow <b>exponentially</b> ‡. The table needs n - 1 additions, so it is <b>O(n)</b> ‡.', 'النداءات بتزيد <b>بشكل أسي</b> ‡. والجدول محتاج <bdi dir="ltr">n - 1</bdi> جمعة، يعني <b><bdi dir="ltr">O(n)</bdi></b> ‡.')}</${P}>
          <${Grow} />
          <${Talk} who="cpu">${X('You asked me for F(1) five times. It was 1 every single time.', 'سألتني على <bdi dir="ltr">F(1)</bdi> خمس مرات. وكل مرة كانت بـ 1.')}</${Talk}>`),

        page(html`
          <${H2}>${t('Fibonacci with a memory', 'فيبوناتشي اللي بيفتكر')}</${H2}>
          <${TB} ltr=${true} cols="auto repeat(6, 1fr)" rows=${[['i', ...[0, 1, 2, 3, 4, 5].map(String)], ['F(i)', ...[0, 1, 2, 3, 4, 5].map(i => `<b>${fib(i)}</b>`)]]} />
          ${S('F(0) and F(1) are given. Then, from left to right: 1 + 0, 1 + 1, 2 + 1, 3 + 2. Only <b>4 additions</b> ‡.', 'أول اتنين معانا. وبعدين من الشمال لليمين: <span class="ltr">1 + 0, &nbsp;1 + 1, &nbsp;2 + 1, &nbsp;3 + 2</span>يعني <b>4 جمعات</b> بس ‡.')}
          <${Code} lines=${['// dynamic programming: a table', 'int fibDP(int n) {', '  int[] t = new int[n + 2];', '  t[0] = 0;', '  t[1] = 1;', '  for (int i = 2; i <= n; i++)', '    t[i] = t[i - 1] + t[i - 2];', '  return t[n];', '}']} />
          <${Grow} /><${Hand}>${t('n + 2 places, so t[1] exists even for n = 0', 'المقاس n + 2 عشان t[1] تبقى موجودة حتى لو n بصفر')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two ways to remember', 'طريقتين نفتكر بيهم')}</${H2}>
          <${Two} a=${A ? ['من تحت لفوق', 'اسمها <b>bottom-up</b>: املا الجدول من أصغر مشكلة، زي الكود اللي فات ‡.'] : ['Bottom-up', 'Fill the table from the smallest problem, as in the code ‡.']} b=${A ? ['بالـ recursion', 'اسمها <b>memoization</b>: سيب الـ recursion، بس بص في الجدول قبل ما تحسب ‡.'] : ['Memoization', 'Keep the recursion, but look in the table before computing ‡.']} />
          <${Dumb} qa=${A ? [['كلمة memoization فيها حرف ناقص؟', 'لأ، مكتوبة صح. جاية من memo يعني ورقة ملاحظات ‡.'], ['يعني أي recursion هي DP؟', 'لأ. لازم الأجزاء تتكرر وتحفظ إجاباتها. الـ merge sort أجزاؤه مش بتتكرر، فمفيش حاجة تتحفظ ‡.']] : [['Is a letter missing in "memoization"?', 'No, it is spelled right. It comes from memo, a note you keep ‡.'], ['Is every recursion DP?', 'No. The subproblems must repeat, and you must save the answers. In merge sort they do not repeat, so there is nothing to save ‡.']]} />
          <${Grow} />`),


        page(html`
          <${H1}>${t('One graph, two characters', 'رسمة واحدة وشخصيتين')}</${H1}>
          ${S('The older slides draw states 1 to 9 and 0, and look for a solution path that starts from 1. The arrows:', 'السلايدات القديمة رسمت حالات من 1 لـ 9 و 0، وعايزة طريق يبدأ من 1. الأسهم:')}
          ${U('1 → 2, 5, 8', '2 → 3, 6 &nbsp; 5 → 3, 6 &nbsp; 8 → 6, 9', '3 → 4, 7 &nbsp; 6 → 4, 7, 0 &nbsp; 9 → 0')}
          ${S('The optimal solutions are <b>assumed</b> to be:', 'والحلول المثالية السلايد <b>فرضتها</b>:')}
          ${U('{1,2,3,7} &nbsp; {1,5,6,7}', '{1,5,3,7} &nbsp; {1,2,6,0}')}
          <${UL} items=${A ? ['الـ <b>DP</b> بيمشي في كل طريق ممكن ويراجع كله، <b>بس مش بيعيد حسابات</b>. ولو عاد يبقى اسمه backtrack.', 'الـ <b>greedy</b> بياخد <b>اختيار محلي واحد بس</b> في كل خطوة.'] : ['<b>DP</b> goes in every possible path and checks all, <b>but does not repeat calculations</b> ("otherwise, it is backtrack").', '<b>Greedy</b> makes <b>1 local choice only</b> per step.']} />`, t('DP against greedy', 'الـ DP قصاد الـ greedy')),

        page(fig('al-9-path', 'Watch for the word COMPUTED', 'استنى كلمة COMPUTED')),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: DP and Greedy. Who finds the way?", 'كلام الليلة: الـ DP والـ greedy. مين يعرف الطريق؟')} />
          <${Chat} names=${['DP', 'Greedy']} lines=${A ? [
            [1, 'أنا متأكد إنها 2. وبعدها 6. وبعدها 0. خلصت.'], [0, 'وعرفت منين؟ إنت مبصتش على 5 ولا 8.'], [1, 'كل خطوة subproblem جديدة وباخد فيها أحسن حاجة قدامي.'], [0, 'أنا بجرب كله. ولما وصلت لـ 3 تاني من عند 5 قريت الإجابة من الجدول.'], [1, 'وأنا وصلت لواحد من الحلول المثالية من غير جدول.'], [0, 'المرة دي. بس مشاكل قليلة ينفع معاها أسلوبك.']
          ] : [
            [1, 'I am sure it is 2. Then 6. Then 0. Done.'], [0, 'How do you know? You never looked at 5 or 8.'], [1, 'Each step is a new subproblem, and I take the best thing in front of me.'], [0, 'I try everything. When I met 3 again, after 5, I read its answer from my table.'], [1, 'I still reached one of the optimal solutions, with no table.'], [0, 'This time. Few problems can be solved your way.']
          ]} />
          <${Box} kind="watch">${S('The slide ends: "Greedy is very efficient, but few problems can be greedy." So "greedy can solve every DP problem" is <b>False</b>. It came in <b>three finals</b>.', 'آخر السلايد: الـ greedy سريع جدًا بس مشاكل قليلة ينفع معاها. فجملة إنه بيحل كل مشاكل الـ DP إجابتها <b>False</b>، وجت في <b>3 فاينالات</b>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Finding a word in a text', 'ندوّر على كلمة جوه نص')}</${H1}>
          ${S('You press Ctrl+F. What happens inside? We have a long text <b>T</b> of n letters and a short pattern <b>p</b> of m letters. Find the place, the <b>shift</b>, where p appears in T ‡.', 'دوست Ctrl+F. إيه اللي بيحصل جوه؟ عندنا نص طويل <b>T</b> فيه n حرف، وكلمة قصيرة <b>p</b> فيها m حرف. عايزين المكان اللي الكلمة فيه، واسمه <b>shift</b> ‡.')}
          <${Def}>${X('A <b>window</b> is a piece of the text with the same length as the pattern. There are <b>n - m + 1</b> windows ‡.', 'الـ <b>window</b> حتة من النص بنفس طول الكلمة. وعددهم <b><bdi dir="ltr">n - m + 1</bdi></b> ‡.')}</${Def}>
          ${U('T = "ababbac"  (n = 7)', 'p = "bba"      (m = 3)', `7 - 3 + 1 = <b>${wins('ababbac', 3).length}</b> windows:`, wins('ababbac', 3).join('  '))}
          <${Box} kind="watch">${S('<b>Shifts are counted from 0</b> ‡, like array indexes. Index 3 is the <b>4th</b> letter. Write both in the exam, so your meaning is clear.', '<b>بنعد من صفر</b> ‡ زي الـ array. يعني index 3 هو الحرف <b>الرابع</b>. اكتب الاتنين في الامتحان عشان قصدك يبقى واضح.')}</${Box}>`, t('String matching', 'البحث عن كلمة في نص')),

        page(html`
          <${H2}>${t('The brute force way', 'الطريقة المباشرة')}</${H2}>
          ${S('Put the pattern on each window and compare <b>letter by letter</b> ‡. Tap the shifts.', 'حط الكلمة على كل window وقارن <b>حرف حرف</b> ‡. دوس على الـ shifts.')}
          <${Brute} />
          <${P}>${X('Worst case: <b>O((n - m + 1) x m)</b>, because every window may need m comparisons ‡.', 'أسوأ حالة إن كل window تحتاج m مقارنة ‡: <span class="ltr"><b>O((n - m + 1) x m)</b></span>')}</${P}>
          <${Grow} />
          <${Talk} who="cpu">${X('Letter by letter, window by window... Is there a way to reject a window in <b>one</b> look?', 'حرف حرف، و window بعد window... مفيش طريقة أرفض بيها الـ window من <b>بصة واحدة</b>؟')}</${Talk}>`),


        page(html`
          <${H1}>${t('Rabin-Karp: compare numbers, not letters', 'الـ Rabin-Karp: قارن أرقام مش حروف')}</${H1}>
          <${Def}>${X('Turn the pattern into one number, its <b>hash</b>. Turn every window into a number with the same function. Comparing two numbers is <b>one step</b> ‡.', 'حوّل الكلمة لرقم واحد اسمه <b>hash</b>. وحوّل كل window لرقم بنفس الدالة. ومقارنة رقمين <b>خطوة واحدة</b> ‡.')}</${Def}>
          <${Two} a=${A ? ['الرقمين مختلفين', 'الكلمتين مختلفين <b>أكيد</b>. اتحرك على طول ‡.'] : ['Hashes different', 'The strings are <b>certainly</b> different: move on ‡.']} b=${A ? ['الرقمين متساويين', 'الكلمتين <b>ممكن</b> يبقوا زي بعض. <b>قارن الحروف</b> ‡.'] : ['Hashes equal', 'The strings <b>may</b> be equal: <b>compare the letters</b> ‡.']} />
          ${S('Our analogy: a guest list by shoe size. Wrong size? Surely not your man. Right size? Still check his face.', 'تشبيه من عندنا: بتدور على واحد بمقاس جزمته. المقاس غلط؟ أكيد مش هو. المقاس صح؟ برضه بص على وشه.')}`, t('Rabin-Karp: the idea', 'فكرة الـ Rabin-Karp')),

        page(html`
          <${H2}>${t('The hash function of the exam', 'دالة الـ hash بتاعة الامتحان')}</${H2}>
          ${U('H(s) = [ int(s0) x 26^(n-1)', '  + int(s1) x 26^(n-2) + ...', '  + int(s[n-1]) x 26^0 ] mod 100')}
          ${S('Here n is the length of the <b>pattern</b>. The string is read as a number in <b>base 26</b>.', 'هنا n هي طول <b>الكلمة</b>. وبنقرا الحروف كأنها رقم في نظام <b>base 26</b>.')}
          <${UL} items=${A ? ['لـ 3 حروف القوى هي: <span class="ltr">676, &nbsp;26, &nbsp;1</span>', 'الـ <b>mod 100</b> باقي القسمة على 100، يعني آخر رقمين: <span class="ltr">68893 mod 100 = 93 ‡</span>', 'الـ <b>int(s)‎</b> رقم الحرف، والورقة <b>مقالتش</b> بكام. إحنا بنستخدم الـ ASCII: <span class="ltr">a = 97, &nbsp;b = 98, &nbsp;c = 99 ‡</span>'] : ['For 3 letters the powers are 26<sup>2</sup> = 676, 26<sup>1</sup> = 26 and 26<sup>0</sup> = 1.', '<b>mod 100</b> is the remainder after dividing by 100, so the last two digits: 68893 mod 100 = 93 ‡.', '<b>int(s)</b> is the number of the letter. The paper does <b>not</b> define it. We use ASCII: a = 97, b = 98, c = 99 ‡.']} />
          <${Box} kind="watch">${S('With a = 1, b = 2, c = 3 the hashes change but the match is at the same place. <b>State your choice in the answer</b>, or follow your doctors if they give a value.', 'لو استخدمت a بـ 1 الأرقام هتتغير والمكان هيفضل هو هو. <b>اكتب اختيارك في الإجابة</b>، ولو الدكاترة قالوا قيمة امشي عليها.')}</${Box}>`),

        page(fig('al-9-hash', 'Tap the letters and read the sum', 'دوس على الحروف واقرا المجموع')),

        page(html`
          <${H1}>${t('The 5-mark question', 'سؤال الـ 5 درجات')}</${H1}>
          <${Box} kind="exam" title=${t('Final 2025/26, written, 5 marks', 'فاينال 2025/26، مقالي، 5 درجات')}><p className="hf-p small" dir="ltr">${T('Use the Rabin-Karp algorithm to look for the pattern <b>p = "bba"</b> in the text <b>T = "ababbac"</b>. Hash function: H(s[0...n-1]) = [int(s[0]).26<sup>n-1</sup> + int(s[1]).26<sup>n-2</sup> + ... + int(s[n-1]).26<sup>0</sup>] mod 100.')}</p></${Box}>
          <${Box} kind="pencil">${S('Do the first two hashes on paper: the pattern "bba", then the first window "aba".', 'احسب على ورقة أول رقمين: الكلمة bba، وبعدها أول window وهي aba.')}
            <${Reveal} id="r-two">${U('H(bba) = 98 x 676 + 98 x 26 + 97', `= ${98 * 676} + ${98 * 26} + 97 = ${val('bba', 97)}`, `mod 100 = <b>${hash('bba', 97)}</b> ‡`)}<div style=${{ height: '6px' }}></div>${U('H(aba) = 97 x 676 + 98 x 26 + 97', `= ${97 * 676} + ${98 * 26} + 97 = ${val('aba', 97)}`, `mod 100 = <b>${hash('aba', 97)}</b> ‡`)}</${Reveal}></${Box}>`, t('Rabin-Karp: the exam question', 'سؤال الـ Rabin-Karp')),

        page(fig('al-9-karp', 'The whole search, step by step', 'البحث كله خطوة خطوة')),

        page(html`
          <${H2}>${t('What you write in the exam', 'اللي تكتبه في الامتحان')}</${H2}>
          <${TB} head=${true} ltr=${true} cols="auto auto 1fr auto auto" rows=${[['Shift', 'Window', 'Value', 'mod 100', '= 93?'], ...wins('ababbac', 3).map((w, s) => { const h = hash(w, 97), y = h === hash('bba', 97); return [String(s), y ? `<b>${w}</b>` : w, String(val(w, 97)), y ? `<b>${h}</b>` : String(h), y ? '<b>yes</b>' : 'no']; })]} />
          ${S('At shift 3 the hashes are equal, so <b>compare the letters</b>: b = b, b = b, a = a. A real match ‡.', 'عند shift 3 الرقمين اتساووا، فـ <b>قارن الحروف</b>: <span class="ltr">b = b, &nbsp;b = b, &nbsp;a = a</span>يبقى تطابق حقيقي ‡.')}
          <${Def}>${X('<b>Answer:</b> the pattern is found at <b>index 3</b> (the 4th letter). There was no spurious hit ‡.', '<b>الإجابة:</b> الكلمة موجودة عند <b>index 3</b> (الحرف الرابع)، ومفيش ولا تطابق كداب ‡.')}</${Def}>
          ${S(`With a = 1, b = 2, c = 3: H(bba) = 1352 + 52 + 1 = ${val('bba', 1)}, so ${hash('bba', 1)}. The windows give ${wins('ababbac', 3).map(w => hash(w, 1)).join(', ')}: again index 3 ‡.`, `ولو a بـ 1: <span class="ltr">H(bba) = ${val('bba', 1)}, so ${hash('bba', 1)}</span><span class="ltr">windows: ${wins('ababbac', 3).map(w => hash(w, 1)).join(', ')}</span>ونفس المكان index 3 ‡.`)}`),

        page(html`
          <${H1}>${t('Do not start from zero', 'متبدأش من الصفر')}</${H1}>
          ${S('Two neighbour windows share almost all their letters. The <b>rolling hash</b> uses that ‡: take the old value, <b>remove</b> the first letter, <b>multiply</b> by 26, <b>add</b> the new letter.', 'كل window واللي بعدها فيهم تقريبًا نفس الحروف. الـ <b>rolling hash</b> بيستغل ده ‡: خد الرقم القديم، <b>شيل</b> الحرف الأول، <b>اضرب</b> في 26، <b>زود</b> الحرف الجديد.')}
          ${U('new = (old - first x 26^(m-1)) x 26', '      + next letter    (mod 100)', 'm = length of the pattern')}
          <${P}>${X('From "aba" to "bab":', 'من aba لـ bab:')}</${P}>
          ${U('(68217 - 97 x 676) x 26 + 98', `= ${68217 - 97 * 676} x 26 + 98 = <b>${(68217 - 97 * 676) * 26 + 98}</b> ‡`)}
          <${Box} kind="brain">${S('Why multiply by 26? Look at the powers: the letter that had 26 must now have 676.', 'ليه بنضرب في 26؟ بص على القوى: الحرف اللي كان مضروب في 26 لازم يبقى مضروب في 676.')}</${Box}>`, t('Rolling hash', 'الـ rolling hash')),

        page(fig('al-9-roll', 'Remove, multiply, add', 'شيل، اضرب، زود')),

        page(html`
          <${H2}>${t('The same with small numbers', 'نفس الحكاية بأرقام صغيرة')}</${H2}>
          ${S('We can keep only the last two digits all the way. First 676 mod 100 = 76. Then, from "aba" (17) to "bab":', 'ينفع نمشي بآخر رقمين بس من الأول. الأول <bdi dir="ltr">676 mod 100 = 76</bdi>. وبعدها من aba (رقمها 17) لـ bab:')}
          ${U('17 - 97 x 76 = 17 - 7372 = -7355', '-7355 mod 100 = <b>45</b>', `45 x 26 + 98 = ${45 * 26 + 98}`, `${45 * 26 + 98} mod 100 = <b>${(45 * 26 + 98) % 100}</b> ‡`)}
          <${Box} kind="watch">${S('Is the subtraction negative? <b>Add 100 until it is positive</b>: -7355 + 7400 = 45. Do not just drop the minus: 55 is wrong ‡.', 'الطرح طلع بالسالب؟ <b>زود 100 لحد ما يبقى موجب</b>: <span class="ltr">-7355 + 7400 = 45</span>ومتشيلش السالب وخلاص: 55 غلط ‡.')}</${Box}>
          <${Box} kind="pencil">${S('Now you, with 2 letters and a = 1, b = 2: H(ab) = 28. Roll from "ab" to "bb".', 'دورك، بحرفين و <bdi dir="ltr">a = 1, b = 2</bdi> والقديم <bdi dir="ltr">H(ab) = 28</bdi>. انقل من ab لـ bb.')}
            <${Reveal} id="r-roll">${U('(28 - 1 x 26) x 26 + 2', `= 2 x 26 + 2 = <b>${val('bb', 1)}</b> ‡`)}</${Reveal}></${Box}>`),

        page(html`
          <${H1}>${t('The false alarm', 'الإنذار الكداب')}</${H1}>
          <${Def}>${X('<b>Spurious hit</b> ‡: the hashes are <b>equal</b> but the letters are <b>different</b>.', 'الـ <b>spurious hit</b> ‡: الرقمين <b>متساويين</b> بس الحروف <b>مختلفة</b>.')}</${Def}>
          ${S('Example with a = 1 and the same function on 2 letters:', 'مثال بحرفين و a بـ 1 وبنفس الدالة:')}
          ${U(`H(ea) = 5 x 26 + 1 = ${val('ea', 1)}, so <b>${hash('ea', 1)}</b>`, `H(ae) = 1 x 26 + 5 = ${val('ae', 1)}, so <b>${hash('ae', 1)}</b>`)}
          <${Talk} who="lens">${X('Same number, different strings. There are only 100 possible hashes, and many more strings.', 'نفس الرقم وكلمتين مختلفتين. عندنا 100 رقم بس، والكلمات أكتر من كده بكتير.')}</${Talk}>
          <${Grow} />
          <${Hand} red=${true}>${t('This is why we compare the letters after EVERY hit', 'عشان كده بنقارن الحروف بعد كل تساوي')}</${Hand}>`, t('Spurious hit', 'التطابق الكداب')),


        page(html`
          <${H2}>${t('In Java, part 1: get ready', 'بالـ Java، الجزء الأول: التجهيز')}</${H2}>
          <${Code} lines=${['int rabinKarp(String t,', '              String p) {', '  int n = t.length();', '  int m = p.length();', '  int hp = 0, ht = 0, h = 1;', '  for (int i = 1; i < m; i++)', '    h = h * 26 % 100;', '  for (int i = 0; i < m; i++) {', '    hp = (hp * 26', '          + p.charAt(i)) % 100;', '    ht = (ht * 26', '          + t.charAt(i)) % 100;', '  }']} />
          <${UL} items=${A ? ['المتغير <code>h</code> هو قوة الحرف الأول: <bdi dir="ltr">26^(m-1) mod 100</bdi>، ولـ 3 حروف 76.', 'المتغير <code>hp</code> رقم الكلمة، و <code>ht</code> رقم أول window.'] : ['<code>h</code> is the power of the first letter, 26<sup>m-1</sup> mod 100: for 3 letters 76.', '<code>hp</code> is the hash of the pattern, <code>ht</code> the hash of the first window.']} />
          <${Grow} /><${Hand}>${t('charAt gives the ASCII code by itself', 'الـ charAt لوحدها بتدي كود الـ ASCII')}</${Hand}>`, t('The code and its time', 'الكود والوقت')),

        page(html`
          <${H2}>${t('Part 2: slide the window', 'الجزء التاني: حرّك الـ window')}</${H2}>
          <${Code} lines=${['  for (int s = 0; s <= n-m; s++) {', '    if (hp == ht', '        && t.startsWith(p, s))', '      return s;    // real match', '    if (s < n - m) {      // roll', '      ht -= t.charAt(s) * h % 100;', '      if (ht < 0) ht += 100;', '      ht = (ht * 26', '         + t.charAt(s + m)) % 100;', '    }', '  }', '  return -1;       // not found', '}']} />
          ${S('<code>startsWith(p, s)</code> compares the letters, and only runs when the hashes are equal. The code stops at the <b>first</b> match.', 'الـ <code>startsWith(p, s)</code> بتقارن الحروف، ومش بتشتغل غير لما الرقمين يتساووا. والكود بيقف عند <b>أول</b> تطابق.')}`),

        page(html`
          <${H2}>${t('How fast is it?', 'سريع قد إيه؟')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['في المتوسط', '<b><bdi dir="ltr">O(n + m)</bdi></b> ‡ لأن كل نقلة خطوات ثابتة، والتطابق الكداب نادر لو الدالة كويسة'], ['أسوأ حالة', '<b><bdi dir="ltr">O(n x m)</bdi></b> ‡ لو كل window طلعت hit، فنقارن كل الحروف']] : [['Average', '<b>O(n + m)</b> ‡: each roll is a constant number of steps and, with a good hash function, spurious hits are rare'], ['Worst case', '<b>O(n x m)</b> ‡: every window is a hit and all letters must be compared']]} />
          <${Interview} title=${t('Interview: Rabin-Karp', 'لقاء مع الـ Rabin-Karp')} sub=${t('Head First asks, the algorithm answers', 'إحنا بنسأل وهو بيجاوب')} lines=${A ? [['إحنا', 'أسوأ حالة عندك زي الـ brute force. فايدتك إيه؟'], ['هو', 'أسوأ حالة نادرة. في الغالب برفض الـ window من مقارنة رقمين.'], ['إحنا', 'وإيه أكتر حاجة بتخسّر الطلبة درجات؟'], ['هو', 'ينسوا يقارنوا الحروف بعد التساوي، أو ميكتبوش قيمة الحرف بكام.']] : [['HF', 'Your worst case is like brute force. What is the point?'], ['RK', 'It is rare. Usually I reject a window by comparing two numbers.'], ['HF', 'What costs students marks?'], ['RK', 'They forget to compare the letters after a hit, or never say what value a letter has.']]} />`),

        page(html`
          <${Box} kind="pencil">${S('A full one for you. Pattern "cab", text "bcabca", the same function (3 letters, mod 100), a = 1, b = 2, c = 3. Fill the table on paper first.', 'مسألة كاملة ليك. الكلمة cab والنص bcabca وبنفس الدالة (3 حروف و mod 100) و <bdi dir="ltr">a = 1, b = 2, c = 3</bdi>. اعمل الجدول على ورقة الأول.')}
            <${Reveal} id="r-cab">${U(`H(cab) = 2028 + 26 + 2 = ${val('cab', 1)}, so <b>${hash('cab', 1)}</b>`)}<div style=${{ height: '6px' }}></div>
              <${TB} head=${true} ltr=${true} cols="auto auto 1fr auto" rows=${[['Shift', 'Window', 'Value', 'mod 100'], ...wins('bcabca', 3).map((w, s) => [String(s), w, String(val(w, 1)), hash(w, 1) === hash('cab', 1) ? `<b>${hash(w, 1)} ✓</b>` : String(hash(w, 1))])]} />
              <div style=${{ height: '6px' }}></div>${S('Shift 1: c = c, a = a, b = b. <b>Found at index 1</b> (the 2nd letter), no spurious hit ‡.', 'عند shift 1 الحروف التلاتة زي بعض. <b>موجودة عند index 1</b> (الحرف التاني) ومفيش تطابق كداب ‡.')}</${Reveal}></${Box}>
          <${Grow} />`),

        page(html`
          <${H1}>${t('Easy to solve, easy to check', 'سهل يتحل ولا سهل يتراجع؟')}</${H1}>
          ${S('A <b>decision problem</b> has the answer yes or no ‡: "Is there a tour of all cities with length at most 50?"', 'الـ <b>decision problem</b> إجابته آه أو لأ ‡. زي: هل فيه جولة على كل المدن طولها 50 أو أقل؟')}
          <${Def}>${X('<b>Polynomial time</b> means O(n<sup>k</sup>) for a fixed number k: O(n), O(n<sup>2</sup>), O(n<sup>3</sup>). <b>O(2<sup>n</sup>) and O(n!) are not polynomial</b> ‡.', 'الـ <b>polynomial time</b> يعني n أس رقم ثابت: <span class="ltr">O(n), O(n<sup>2</sup>), O(n<sup>3</sup>)</span>إنما دول <b>مش polynomial</b> ‡: <span class="ltr">O(2<sup>n</sup>), O(n!)</span>')}</${Def}>
          <${Growth} />
          <${Grow} />`, t('P and NP', 'يعني إيه P و NP')),

        page(html`
          <${H2}>${t('P and NP', 'الـ P والـ NP')}</${H2}>
          <${Def}>${X('<b>P</b> ‡: decision problems that a <b>deterministic</b> algorithm (a normal one) solves in polynomial time.', 'الـ <b>P</b> ‡: مشاكل آه أو لأ اللي algorithm <b>deterministic</b> (العادي) بيحلها في وقت polynomial.')}</${Def}>
          <${Def}>${X('<b>NP</b> ‡: decision problems solved by a <b>non-deterministic polynomial</b> algorithm. In other words: if someone gives you a solution, you can <b>check</b> it in polynomial time.', 'الـ <b>NP</b> ‡: مشاكل آه أو لأ اللي بتتحل بـ algorithm <b>non-deterministic</b> في وقت polynomial. يعني لو حد اداك الحل، تقدر <b>تراجعه</b> في وقت polynomial.')}</${Def}>
          <${Box} kind="watch">${S('NP means <b>N</b>ondeterministic <b>P</b>olynomial. It does <b>not</b> mean "not polynomial" ‡.', 'اختصار NP هو <b>Nondeterministic Polynomial</b>. <b>مش</b> معناه not polynomial ‡.')}</${Box}>
          ${S('<b>Every problem in P is also in NP</b> ‡: if you can solve it fast, you can check it fast. Is P = NP? Still an open question.', '<b>كل مشكلة في P هي كمان في NP</b> ‡: اللي بيتحل بسرعة بيتراجع بسرعة. وهل الاتنين متساويين؟ لسه محدش يعرف.')}`),

        page(Q(mq('e-np', /is the class of decision problems that can be solved by non-deterministic/))),

        page(html`
          <${H2}>${t('The hard ones', 'الصعبين')}</${H2}>
          <${Def}>${X('<b>NP-hard</b> ‡: <b>at least as hard as every problem in NP</b>. Every NP problem can be changed into it in polynomial time (a <b>reduction</b>). It need not be in NP.', 'الـ <b>NP-hard</b> ‡: <b>على الأقل بصعوبة أي مشكلة في NP</b>. وأي مشكلة NP ينفع تتحول لها في وقت polynomial، والتحويل ده اسمه <b>reduction</b>. ومش شرط تكون هي نفسها في NP.')}</${Def}>
          <${Def}>${X('<b>NP-complete</b> ‡: in NP <b>and</b> NP-hard, so the hardest problems of NP.', 'الـ <b>NP-complete</b> ‡: في NP <b>وكمان</b> NP-hard. يعني أصعب مشاكل جوه NP.')}</${Def}>
          <${UL} items=${A ? ['أمثلة: 3-CNF SAT، والـ clique (هل فيه clique حجمها k؟)، ونسخة آه أو لأ من الـ travelling salesman ‡.', 'لو واحدة منهم اتحلت بـ algorithm polynomial، يبقى <bdi dir="ltr">P = NP</bdi> ‡.'] : ['Examples: 3-CNF SAT, clique (is there a clique of size k?) and the yes/no form of the travelling salesman ‡.', 'If one of them had a polynomial algorithm, then P = NP ‡.']} />
          <${Grow} />
          <${Talk} who="dev">${X('So if I solve 3-CNF SAT fast, I solve all of NP fast?', 'يعني لو حليت الـ 3-CNF SAT بسرعة، أبقى حليت كل NP بسرعة؟')}</${Talk}>`, t('NP-hard and NP-complete', 'الـ NP-hard والـ NP-complete')),

        page(fig('al-9-classes', 'Put each problem on the map', 'حط كل مشكلة على الخريطة')),

        page(html`
          <${Box} kind="pencil">${S('Match each class with its short meaning ‡.', 'وصّل كل class بمعناه القصير ‡.')}
          <${Match} id="m-np" left=${['P', 'NP', 'NP-hard', 'NP-complete']} right=${A ? ['بيتراجع في وقت polynomial', 'في NP وكمان NP-hard', 'بيتحل في وقت polynomial', 'على الأقل بصعوبة كل NP'] : ['checked in polynomial time', 'in NP and NP-hard', 'solved in polynomial time', 'at least as hard as all of NP']} answer=${[2, 0, 3, 1]} /></${Box}>
          <${TB} head=${true} cols="auto 1fr" rows=${A ? [['Class', 'مثال ‡'], ['P', 'هل x موجود في array مترتب؟'], ['NP', 'كل اللي في P، وكمان SAT'], ['NP-hard', 'أحسن جولة للـ salesman'], ['NP-complete', 'الـ 3-CNF SAT والـ clique']] : [['Class', 'Example ‡'], ['P', 'is x in a sorted array?'], ['NP', 'all of P, and SAT'], ['NP-hard', 'best tour of the salesman'], ['NP-complete', '3-CNF SAT, clique']]} />`),


        page(html`
          <${H1}>${t('3-CNF SAT: learn the words', 'الـ 3-CNF SAT: اتعلم الكلام')}</${H1}>
          ${S('Variables x, y, z are 0 (false) or 1 (true). <b>¬</b> is NOT, <b>∨</b> is OR, <b>∧</b> is AND ‡.', 'المتغيرات x و y و z يا 0 يا 1. والعلامات ‡: <span class="ltr">¬ NOT &nbsp;&nbsp; ∨ OR &nbsp;&nbsp; ∧ AND</span>')}
          <${TB} cols="auto 1fr" rows=${A ? [['Literal', 'متغير أو عكسه: <bdi dir="ltr">x</bdi> أو <bdi dir="ltr">¬x</bdi>'], ['Clause', 'مجموعة literals بينهم OR: <bdi dir="ltr">(¬x ∨ ¬y ∨ z)</bdi>'], ['CNF', 'مجموعة clauses بينهم AND. والاسم conjunctive normal form'], ['3-CNF', 'كل clause فيها <b>3 literals بالظبط</b>'], ['SAT', 'هل فيه قيم 0 أو 1 تخلي المعادلة كلها 1؟ لو آه تبقى <b>satisfiable</b>']] : [['Literal', 'a variable or its opposite: x or ¬x'], ['Clause', 'literals joined by OR: (¬x ∨ ¬y ∨ z)'], ['CNF', 'conjunctive normal form: clauses joined by AND'], ['3-CNF', 'every clause has <b>exactly 3 literals</b>'], ['SAT', 'satisfiability: can we choose 0 or 1 for every variable so that the whole formula is 1? If yes, it is <b>satisfiable</b>']]} />
          ${U('3-CNF: clause ∧ clause ∧ clause')}
          <${Grow} /><${Hand}>${t('all of this page is ‡', 'الصفحة دي كلها ‡')}</${Hand}>`, t('3-CNF SAT: the words', 'كلمات الـ 3-CNF SAT')),

        page(html`
          <${H2}>${t('When is it 1?', 'إمتى تبقى 1؟')}</${H2}>
          <${UL} items=${A ? ['المعادلة بـ 1 لو <b>كل clause</b> بـ 1، لأن بينهم AND ‡.', 'الـ clause بـ 1 لو <b>literal واحدة على الأقل</b> بـ 1، لأن بينهم OR ‡.', 'يعني محتاجين <b>literal صح من كل clause، ومن غير تناقض</b>.'] : ['The formula is 1 only if <b>every clause</b> is 1, because AND joins them ‡.', 'A clause is 1 if <b>at least one</b> literal is 1, because OR joins them ‡.', 'So we need <b>one true literal from each clause, and they must not contradict each other</b>.']} />
          <${Hand} big=${true}>${t('Remember that last line. It becomes a picture soon.', 'افتكر آخر سطر. كمان شوية هيبقى رسمة.')}</${Hand}>
          <${P}>${X('With n variables there are <b>2<sup>n</sup></b> choices, so trying them all is exponential ‡. For 3 variables it is only 8. Try them on the next page.', 'لو n متغير يبقى فيه <b><bdi dir="ltr">2<sup>n</sup></bdi></b> احتمال، وتجربتهم كلهم وقت أسي ‡. لـ 3 متغيرات 8 بس. جربهم في الصفحة الجاية.')}</${P}>
          <${Grow} />
          <${Talk} who="bulb">${X('One 0 among the clauses and I stay off.', 'لو clause واحدة بصفر، أنا مش هنور.')}</${Talk}>`),

        page(fig('al-9-cnf', 'The exam formula with real switches', 'معادلة الامتحان بمفاتيح شغالة')),

        page(html`
          <${H1}>${t('A party where everybody knows everybody', 'عزومة كل اللي فيها يعرفوا بعض')}</${H1}>
          <${Def}>${X('A <b>clique</b> is a set of nodes in an undirected graph where <b>every two nodes are joined</b> by an edge ‡. The three nodes of a triangle are a clique of size 3.', 'الـ <b>clique</b> مجموعة نقط في undirected graph، <b>كل اتنين فيهم متوصلين ببعض</b> ‡. نقط المثلث التلاتة clique حجمها 3.')}</${Def}>
          <${Two} a=${A ? ['Maximal', 'مينفعش تزود عليها أي نقطة تانية ‡.'] : ['Maximal', 'No other node can be added to it ‡.']} b=${A ? ['Maximum', 'أكبر واحدة في الـ graph كله ‡.'] : ['Maximum', 'The largest one in the whole graph ‡.']} />
          ${S('The exam says "maximal" and wants the largest one. In the exam graph every maximal clique has size 3, so both words give the same answer.', 'الامتحان كاتب maximal وعايز أكبر واحدة. وفي graph الامتحان كل maximal clique حجمها 3، فالكلمتين بيوصلوا لنفس الإجابة.')}
          <${Grow} />
          <${Talk} who="dev">${X('Nice, but what do parties have to do with x, y and z?', 'حلو، بس إيه علاقة العزايم بـ x و y و z؟')}</${Talk}>`, t('Clique', 'الـ clique')),

        page(html`
          <${H1}>${t('Three rules, one graph', '3 قواعد و graph واحد')}</${H1}>
          <${Def}>${X('<b>Rule 1, nodes</b> ‡: one node for each literal of each clause. k clauses give <b>3k nodes</b>. The same literal in two clauses gives two nodes.', '<b>القاعدة الأولى، النقط</b> ‡: نقطة لكل literal في كل clause. يعني k clauses بـ <b><bdi dir="ltr">3k</bdi> نقطة</b>. والـ literal المتكررة في clause تانية ليها نقطة تانية.')}</${Def}>
          <${Def}>${X('<b>Rule 2, edges</b> ‡: join two nodes only if (a) they are in <b>different clauses</b> and (b) they are <b>not opposites</b> (x and ¬x are never joined).', '<b>القاعدة التانية، الخطوط</b> ‡: وصّل نقطتين لو هما من <b>clauses مختلفة</b>، و<b>مش عكس بعض</b> (يعني <bdi dir="ltr">x</bdi> و <bdi dir="ltr">¬x</bdi> عمرهم ما يتوصلوا).')}</${Def}>
          <${Def}>${X('<b>Rule 3, answer</b> ‡: the formula with k clauses is satisfiable <b>if and only if</b> the graph has a <b>clique of size k</b>.', '<b>القاعدة التالتة، الإجابة</b> ‡: معادلة فيها k clauses ليها حل <b>لو وبس لو</b> الـ graph فيه <b>clique حجمها k</b>.')}</${Def}>
          <${Grow} />`, t('From SAT to clique', 'من SAT لـ clique')),

        page(fig('al-9-build', 'Build the exam graph', 'ابني graph الامتحان')),

        page(html`
          <${H2}>${t('Edge or no edge?', 'فيه خط ولا لأ؟')}</${H2}>
          <${Game} id="g-edge" cols=${2} choices=${A ? ['نوصلهم', 'منوصلهمش'] : ['Join them', 'Do not join']} items=${[
            { q: '¬x of C1 &nbsp; and &nbsp; ¬x of C3', a: 0, w: 'Different clauses and the same sign: no contradiction ‡.', wa: 'من clauses مختلفة وبنفس الإشارة: مفيش تناقض ‡.' },
            { q: '¬x of C1 &nbsp; and &nbsp; z of C1', a: 1, w: 'The same clause. Never joined ‡.', wa: 'من نفس الـ clause، فعمرهم ما يتوصلوا ‡.' },
            { q: 'z of C1 &nbsp; and &nbsp; ¬z of C2', a: 1, w: 'Opposites: z and ¬z cannot both be 1 ‡.', wa: 'عكس بعض: مستحيل الاتنين يبقوا بـ 1 ‡.' },
            { q: 'x of C2 &nbsp; and &nbsp; y of C3', a: 0, w: 'Different clauses and different variables: fine together ‡.', wa: 'من clauses مختلفة ومتغيرين مختلفين: ينفعوا مع بعض ‡.' },
            { q: '¬y of C2 &nbsp; and &nbsp; y of C3', a: 1, w: 'Different clauses, but they are opposites ‡.', wa: 'صحيح من clauses مختلفة، بس هما عكس بعض ‡.' }]} />
          <${Grow} />
          <${Hand}>${t('two questions: same clause? opposites?', 'اسأل سؤالين: نفس الـ clause؟ عكس بعض؟')}</${Hand}>`),

        page(html`
          <${H2}>${t('Why does it work?', 'ليه ده بيشتغل؟')}</${H2}>
          <${UL} items=${A ? ['نقطتين من نفس الـ clause مش بيتوصلوا، يبقى الـ clique بتاخد <b>نقطة واحدة على الأكتر</b> من كل clause. فمستحيل تبقى <b>أكبر من k</b> ‡.', 'لو حجمها k بالظبط، يبقى خدت <b>literal من كل clause</b>.', 'والعكسين مش بيتوصلوا، يبقى <b>مفيش تناقض</b>، فنقدر نخليهم كلهم 1.', 'كده كل clause فيها 1، والمعادلة كلها 1 ‡.'] : ['Nodes of one clause are never joined, so a clique has <b>at most one node from each clause</b>. It cannot be <b>larger than k</b> ‡.', 'If its size is exactly k, it has <b>one literal from every clause</b>.', 'Opposites are never joined, so there is <b>no contradiction</b>: we can make all of them 1.', 'Then every clause has a 1, and the whole formula is 1 ‡.']} />
          <${Box} kind="relax">${S('It is the line from before, drawn: one true literal from each clause, no contradiction.', 'هو نفس السطر بتاع من شوية بس مرسوم: literal صح من كل clause ومن غير تناقض.')}</${Box}>
          <${Box} kind="watch">${S('<b>No clique of size k</b> means the formula is <b>not satisfiable</b>: no choice of values makes it 1 ‡.', 'لو <b>مفيش clique حجمها k</b> يبقى المعادلة <b>ملهاش حل</b>: مفيش قيم تخليها 1 ‡.')}</${Box}>`),

        page(PQ(pq('p-5c', /^A 3-CNF formula has 5 clauses/))),

        page(html`
          <${H1}>${t('The other 5-mark question', 'سؤال الـ 5 درجات التاني')}</${H1}>
          <${Box} kind="exam" title=${t('Final 2025/26, written, 5 marks', 'فاينال 2025/26، مقالي، 5 درجات')}><p className="hf-p small" dir="ltr">${T('For the following 3-CNF SAT problem:<br><b>' + EX + '</b><br>1. What is the maximal clique? (3 marks)<br>2. Verify the solution from part (1) in the original 3-CNF SAT problem. (2 marks)')}</p></${Box}>
          ${S('<b>Step 1, nodes:</b> 3 clauses x 3 literals = 9 nodes ‡.', '<b>الخطوة الأولى، النقط:</b> عندنا <bdi dir="ltr">3 x 3 = 9</bdi> نقط ‡.')}
          ${U('C1: ¬x, ¬y, z', 'C2: x, ¬y, ¬z', 'C3: ¬x, y, z')}
          <${Grow} />
          <${Hand}>${t('draw each clause on its own side', 'ارسم كل clause في ناحية لوحدها')}</${Hand}>`, t('3-CNF SAT: the exam question', 'سؤال الـ 3-CNF SAT')),

        page(html`
          <${H2}>${t('Step 2: the edges', 'الخطوة التانية: الخطوط')}</${H2}>
          ${S('27 pairs from different clauses. <b>6 are opposites</b> and are not joined, so 27 - 6 = <b>21 edges</b> ‡.', 'فيه 27 زوج من clauses مختلفة، منهم <b>6 عكس بعض</b> مش بنوصلهم: <span class="ltr">27 - 6 = <b>21</b> edges ‡</span>')}
          <${TB} head=${true} ltr=${true} cols="auto 1fr 1fr" rows=${(() => { const F = [['¬x', '¬y', 'z'], ['x', '¬y', '¬z'], ['¬x', 'y', 'z']], op = (a, b) => a !== b && a.slice(-1) === b.slice(-1); return [['Node ‡', 'Joined in C2', 'Joined in C3'], ...[0, 1].flatMap(c => F[c].map(a => [`C${c + 1} ${a}`, c ? '' : F[1].filter(b => !op(a, b)).join(', '), F[2].filter(b => !op(a, b)).join(', ')]))]; })()} />
          ${S('Not joined:', 'اللي مش متوصلين:')}
          ${U('C1 ¬x, C2 x &nbsp;&nbsp; C1 ¬y, C3 y', 'C1 z, C2 ¬z &nbsp;&nbsp; C2 x, C3 ¬x', 'C2 ¬y, C3 y &nbsp;&nbsp; C2 ¬z, C3 z')}`),

        page(fig('al-9-clique', 'Step 3: find the clique yourself', 'الخطوة التالتة: طلّع الـ clique بإيدك')),

        page(html`
          <${H2}>${t('Steps 3 to 5, written', 'الخطوات 3 و 4 و 5 مكتوبة')}</${H2}>
          <${Def}>${X('<b>Clique: { ¬y from C1, ¬y from C2, ¬x from C3 }</b>. All three are joined. Size 3 = number of clauses, so it is the largest possible and the formula is satisfiable ‡.', 'الـ <b>clique</b> هي: <span class="ltr"><b>{ ¬y (C1), ¬y (C2), ¬x (C3) }</b></span>التلاتة متوصلين. والحجم 3 بعدد الـ clauses، يبقى دي أكبر حاجة ممكنة والمعادلة ليها حل ‡.')}</${Def}>
          ${S('<b>Read the values:</b> ¬y = 1 gives <b>y = 0</b>, ¬x = 1 gives <b>x = 0</b>. z is free: take z = 0 ‡.', '<b>طلّع القيم</b> ‡: <span class="ltr">¬y = 1, so <b>y = 0</b></span><span class="ltr">¬x = 1, so <b>x = 0</b></span>والـ z حرة: خدها 0.')}
          <${P}>${X('<b>Verify</b> (these are 2 marks):', '<b>اتأكد</b> (دي عليها درجتين):')}</${P}>
          ${U('C1 = ¬0 ∨ ¬0 ∨ 0 = 1 ∨ 1 ∨ 0 = 1', 'C2 = 0 ∨ ¬0 ∨ ¬0 = 0 ∨ 1 ∨ 1 = 1', 'C3 = ¬0 ∨ 0 ∨ 0 = 1 ∨ 0 ∨ 0 = 1', 'result = 1 ∧ 1 ∧ 1 = <b>1</b> ‡')}`),

        page(html`
          <${H2}>${t('My friend has another answer!', 'صاحبي إجابته غير إجابتي!')}</${H2}>
          ${S('Relax. This graph has <b>12 cliques of size 3</b>, and each one is a right answer ‡. For example { z, x, z } gives x = 1, z = 1 with y free.', 'ولا يهمك. الـ graph ده فيه <b>12 clique حجمها 3</b> وأي واحدة فيهم صح ‡. مثلًا <bdi dir="ltr">{ z, x, z }</bdi> بتدي <bdi dir="ltr">x = 1, z = 1</bdi> والـ y حرة.')}
          <${TB} head=${true} ltr=${true} cols="1fr 1fr 1fr 1fr 1.2fr" rows=${[['x y z', 'C1', 'C2', 'C3', 'result ‡'], ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const x = k >> 2, y = k >> 1 & 1, z = k & 1, c = [+(!x || !y || z), +(x || !y || !z), +(!x || y || z)].map(Number), r = c[0] & c[1] & c[2]; return [`${x} ${y} ${z}`, ...c.map(String), r ? '<b>1</b>' : '0']; })]} />
          <${P}>${X('<b>Five</b> of the 8 choices satisfy the formula. The three that fail: 011, 100 and 110 ‡.', '<b>خمسة</b> من الـ 8 بيحققوا المعادلة. والتلاتة اللي بيقعوا: <span class="ltr">011, &nbsp;100, &nbsp;110 ‡</span>')}</${P}>`),


        page(html`
          <${Box} kind="pencil">${S('Our example. Find a clique, read the values, verify:', 'مثال من عندنا. طلّع clique، وبعدها القيم، واتأكد:')}
            ${U('(x ∨ y ∨ ¬z) ∧', '(¬x ∨ y ∨ z) ∧', '(¬x ∨ ¬y ∨ ¬z)')}
            <div style=${{ height: '6px' }}></div>
            <${Reveal} id="r-second">${S('9 nodes, 27 pairs, 6 opposites, <b>21 edges</b>. Clique of size 3 ‡:', 'عندنا 9 نقط و 27 زوج، منهم 6 عكس بعض، يبقى <b>21 خط</b>. والـ clique ‡:')}
              ${U('{ y (C1), y (C2), ¬x (C3) }', 'y = 1, x = 0, z free: take 0', 'C1 = 0 ∨ 1 ∨ 1 = 1', 'C2 = 1 ∨ 1 ∨ 0 = 1', 'C3 = 1 ∨ 0 ∨ 1 = 1')}</${Reveal}></${Box}>
          <${Grow} />
          <${Hand}>${t('the last figure has it too: press "Our example"', 'موجود كمان في آخر رسمة: دوس Our example')}</${Hand}>`, t('A second example and mistakes', 'مثال تاني والغلطات')),

        page(html`
          <${H2}>${t('Three ways to lose the marks', '3 طرق تضيّع بيها الدرجات')}</${H2}>
          <${Box} kind="watch"><${UL} items=${A ? ['<b>توصل نقطتين من نفس الـ clause.</b> ممنوع ‡.', '<b>توصل y بـ <bdi dir="ltr">¬y</bdi>.</b> دول عكس بعض ‡.', '<b>تكتب <bdi dir="ltr">¬y = 1</bdi> وبعدين تعوض بـ y بواحد.</b> معناها إن y بـ <b>صفر</b> ‡.'] : ['<b>Joining two literals of the same clause.</b> Not allowed ‡.', '<b>Joining y with ¬y.</b> They are opposites ‡.', '<b>Writing ¬y = 1 and then using y = 1 in the check.</b> It means <b>y = 0</b> ‡.']} /></${Box}>
          <${Dumb} qa=${A ? [['ممكن آخد نفس الـ literal من اتنين clauses؟', 'آه. إحنا خدنا <bdi dir="ltr">¬y</bdi> من الأولى والتانية. دول نقطتين مختلفتين وبينهم خط ‡.'], ['والمتغير الحر أحط له كام؟', 'أي قيمة. اكتب إنك اخترت 0 وكمّل ‡.']] : [['May I take the same literal from two clauses?', 'Yes. We took ¬y from C1 and from C2. They are two different nodes, and they are joined ‡.'], ['What value does a free variable get?', 'Any value. Write that you take 0, and go on ‡.']]} />
          <${Grow} />`),

        page(html`
          <${Bullets} items=${A ? [
            'الـ DP: كل جزء بيتحل مرة وبيتحفظ في جدول.', 'الخاصيتين: overlapping subproblems و optimal substructure ‡.', 'مثال <bdi dir="ltr">F(5)</bdi>: 15 نداء من غير جدول، و 4 جمعات بيه ‡.', 'الـ Rabin-Karp: قارن الأرقام، ولو اتساووا قارن الحروف ‡.', 'مثال الامتحان: الكلمة 93 ومكانها index 3 ‡.', 'الـ rolling hash: شيل، اضرب في 26، زود ‡.', 'الوقت: المتوسط <bdi dir="ltr">O(n + m)</bdi> والأسوأ <bdi dir="ltr">O(n x m)</bdi> ‡.', 'الـ P بيتحل بسرعة، والـ NP بيتراجع بسرعة ‡.', 'الـ NP-complete: في NP وكمان NP-hard ‡.', 'الـ SAT لـ clique: وصّل اللي من clauses مختلفة ومش عكس بعض، ودوّر على حجم k ‡.'
          ] : [
            'DP solves each subproblem once and saves the answer in a table.', 'Two properties: overlapping subproblems and optimal substructure ‡.', 'F(5): 15 calls without a table, 4 additions with it ‡.', 'Rabin-Karp: compare hashes; if equal, compare the letters ‡.', 'Exam example: the pattern is 93, found at index 3 ‡.', 'Rolling hash: remove, multiply by 26, add ‡.', 'Time: average O(n + m), worst case O(n x m) ‡.', 'P: solved in polynomial time. NP: checked in polynomial time ‡.', 'NP-complete: in NP and NP-hard ‡.', 'SAT to clique: join nodes of different clauses that are not opposites; look for size k ‡.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Four guests, now friends', 'الضيوف الأربعة بقوا صحابك')}</${H1}>
            <${P}>${t('No slides, and still 12 marks you can take. Now test yourself.', 'من غير سلايدات، وبرضه 12 درجة تقدر تاخدهم. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [9], t: Date.now() } }}>${t('Take the Lecture 9 quiz', 'حل كويز المحاضرة 9')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 9, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 9, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
