// Head First chapter for Analysis of Algorithms Lecture 2 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Big-Oh rules, counting lines, O(1) to O(n³), √n, log and log log loops, the lab's step execution, the exam and sheet programs counted by the reader, growth orders, arrayMax and prefixAverages2.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T, useState, useEffect } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo2')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo2';
    s.textContent = `
.hfb .hf-algo2-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo2-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo2-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo2-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo2-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo2-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo2-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-algo2-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-algo2-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-algo2-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-algo2-two p{ line-height:1.52; }
.hfb .hf-algo2-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); font-variant-ligatures:none; } .hfb .hf-algo2-u b{ color:var(--hf-k); } .hfb .hf-algo2-u sup{ line-height:0; }
.hfb .hf-algo2-pr{ border:1.5px solid var(--hf-line); border-radius:8px; overflow:hidden; background:var(--paper); direction:ltr; text-align:left; }
.hfb .hf-algo2-pr > *{ display:grid; grid-template-columns:minmax(0,1fr) 92px; gap:4px; align-items:center; width:100%; box-sizing:border-box; border:0; border-top:1px solid var(--hf-grey2); background:none; color:var(--ink); padding:3px 5px 3px 8px; min-height:27px; font:500 13px/1.3 var(--mono); font-variant-ligatures:none; text-align:left; } .hfb .hf-algo2-pr > *:first-child{ border-top:0; }
.hfb .hf-algo2-pr > button{ cursor:pointer; } .hfb .hf-algo2-pr > .sel{ background:color-mix(in srgb, var(--hf-hand) 14%, var(--paper)); } .hfb .hf-algo2-pr .cd{ white-space:pre-wrap; min-width:0; }
.hfb .hf-algo2-pr .ct{ font:700 13px/1.25 var(--body); text-align:center; border-radius:5px; padding:3px 2px; background:var(--hf-grey); min-height:16px; } .hfb .hf-algo2-pr .ct sup{ line-height:0; } .hfb .hf-algo2-pr .ct.ok{ box-shadow:inset 0 0 0 1.5px var(--ok); } .hfb .hf-algo2-pr .ct.no{ box-shadow:inset 0 0 0 1.5px var(--hf-red); }
.hfb .hf-algo2-pal{ display:flex; flex-wrap:wrap; gap:5px; direction:ltr; } .hfb .hf-algo2-pal button{ font:700 13.5px/1.1 var(--body); min-height:32px; min-width:38px; padding:3px 8px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-algo2-pal button:disabled{ opacity:.4; cursor:default; } .hfb .hf-algo2-pal sup{ line-height:0; } .hfb .hf-algo2-pal button.no{ border-color:var(--hf-red); }
.hfb .hf-algo2-cells{ display:grid; gap:4px; direction:ltr; text-align:center; } .hfb .hf-algo2-cells > *{ font:700 14px/1 var(--mono); min-height:32px; display:grid; place-items:center; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); } .hfb .hf-algo2-cells > .l{ border:0; font:700 13px/1 var(--body); background:none; } .hfb .hf-algo2-cells > .on{ border-color:var(--hf-k); box-shadow:0 0 0 1.5px var(--hf-k); } .hfb .hf-algo2-cells > .off{ border-style:dashed; color:var(--graphite); }
.hfb .hf-algo2-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-algo2-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-algo2-mc pre{ margin:5px 0 0; padding:5px 9px; font-size:12.5px; line-height:1.36; }
.hfb .hf-algo2-g{ display:grid; gap:7px; }
`;
    document.head.appendChild(s);
  }

  // the price of a line: how it is written and how it is computed (m = the second size when a program has two)
  const lg = Math.log2, tri = n => n * (n + 1) / 2;
  const COST = { x: ['×', () => 0], one: ['1', () => 1], n: ['n', n => n], np1: ['n + 1', n => n + 1], np2: ['n + 2', n => n + 2], np3: ['n + 3', n => n + 3], nm1: ['n - 1', n => n - 1], nm2: ['n - 2', n => n - 2], nm3: ['n - 3', n => n - 3],
    n2: ['n<sup>2</sup>', n => n * n], nnp: ['n(n + 1)', n => n * (n + 1)], nnm: ['n(n - 1)', n => n * (n - 1)], n2p: ['n<sup>2</sup>(n + 1)', n => n * n * (n + 1)], n3: ['n<sup>3</sup>', n => n ** 3],
    lg: ['log n', n => lg(n)], nlg: ['n log n', n => n * lg(n)], nlg1: ['n(log n + 1)', n => n * (lg(n) + 1)], tr: ['n(n + 1)/2', tri], tr1: ['n(n + 1)/2 + 1', n => tri(n) + 1],
    N: ['N', n => n], N1: ['N + 1', n => n + 1], M: ['M', (n, m) => m], M1: ['M + 1', (n, m) => m + 1], NM: ['N × M', (n, m) => n * m], q: ['(n - 1)/4', n => (n - 1) / 4], q1: ['(n - 1)/4 + 1', n => (n - 1) / 4 + 1],
    b: ['b', n => n], bm: ['b - 1', n => n - 1], bp: ['b + 1', n => n + 1] };
  // write the cost beside every line: tap a line, then a cost. After the check the lines are added, and the sum is computed for one n
  function Count({ id, code, costs, pal, tot, at = [4], name = 'n' }) {
    const ar = useAr(), [pick, setPick] = H.K.useSlot(id, {}), [done, setDone] = H.K.useSlot(id + ':c', false), [sel, setSel] = useState(0);
    const right = costs.filter((x, i) => pick[i] === x).length, full = costs.every((x, i) => pick[i]), v = costs.filter(x => x !== 'x').map(x => COST[x][1](...at));
    const put = k => { setPick(Object.assign({}, pick, { [sel]: k })); let j = sel; for (let q = 1; q <= costs.length; q++) { const z = (sel + q) % costs.length; if (!pick[z] && z !== sel) { j = z; break; } } setSel(j); };
    return html`<div className="hf-algo2-g hf-in"><div className="hf-algo2-pr">${code.map((x, i) => html`<button key=${i} className=${!done && sel === i ? 'sel' : ''} aria-pressed=${String(!done && sel === i)} onClick=${() => !done && setSel(i)}><span className="cd">${x}</span><span className=${'ct' + (done ? pick[i] === costs[i] ? ' ok' : ' no' : '')}>${T(done ? COST[costs[i]][0] : pick[i] ? COST[pick[i]][0] : '?')}</span></button>`)}</div>
      ${done ? html`<p className="hf-algo2-u">${T(tot)}<br />${name} = ${at.join(', ')}: ${v.join('+')} = ${v.reduce((a, b) => a + b, 0)}</p>` : html`<div className="hf-algo2-pal">${pal.map(k => html`<button key=${k} onClick=${() => put(k)}>${T(COST[k][0])}</button>`)}</div>`}
      <div className="hf-row">${done ? html`<span className="hf-score"><bdi dir="ltr">${right} / ${costs.length}</bdi></span><button className="hf-btn" onClick=${() => { setPick({}); setDone(false); setSel(0); }}>${ar ? 'امسح' : 'Clear'}</button>` : html`<button className="hf-btn solid" disabled=${!full} onClick=${() => setDone(true)}>${ar ? 'صحّح' : 'Check'}</button><button className="hf-btn" onClick=${() => setDone(true)}>${ar ? 'ورّيني الحل' : 'Show me'}</button>`}</div></div>`;
  }
  // a program with the times written beside it
  const Prog = ({ rows }) => html`<div className="hf-algo2-pr hf-in">${rows.map((r, i) => html`<div key=${i}><span className="cd">${r[0]}</span><span className="ct">${T(r[1])}</span></div>`)}</div>`;

  // tap the orders from the slowest growth to the fastest
  const ORD = ['1', 'log n', '√n', 'n', 'n log n', 'n<sup>2</sup>', 'n<sup>3</sup>', '2<sup>n</sup>', 'n!', 'n<sup>n</sup>'], MIX = [5, 1, 8, 3, 0, 7, 4, 9, 2, 6];
  function Line10() {
    const ar = useAr(), [k, setK] = H.K.useSlot('ord', 0), [bad, setBad] = useState(-1), hit = j => { if (j === k) { setK(k + 1); setBad(-1); } else setBad(j); };
    return html`<div className="hf-algo2-g hf-in"><p className="hf-algo2-u">${k ? T(ORD.slice(0, k).join(' &lt; ')) : '...'}</p><div className="hf-algo2-pal">${MIX.map(j => html`<button key=${j} disabled=${j < k} className=${bad === j ? 'no' : ''} onClick=${() => hit(j)}>${T(ORD[j])}</button>`)}</div>
      <p className="hf-algo2-cap">${k === ORD.length ? (ar ? 'برافو! هو ده ترتيب المحاضرة بالظبط.' : 'Done. This is exactly the list of the lecture.') : bad >= 0 ? (ar ? 'لسه فيه واحد أبطأ منه في الزيادة.' : 'Something else still grows slower than that one.') : (ar ? 'دوس على أبطأ واحد في الزيادة من اللي فاضلين.' : 'Tap the slowest growth among those that are left.')}</p>
      ${k > 0 && html`<div className="hf-row"><button className="hf-btn" onClick=${() => { setK(0); setBad(-1); }}>${ar ? 'من الأول' : 'Start again'}</button></div>`}</div>`;
  }

  // prefixAverages2 on X = 4 8 3 1: one running sum
  function Prefix() {
    const ar = useAr(), X = [4, 8, 3, 1], [k, setK] = H.K.useSlot('pre', 0), S = X.map((_, i) => X.slice(0, i + 1).reduce((a, b) => a + b, 0)), i = k - 1;
    const row = (l, f, now) => html`<${React.Fragment}><span className="l">${l}</span>${X.map((_, j) => html`<span key=${j} className=${j === i ? 'on' : now && j > i ? 'off' : ''}>${now && j > i ? ' ' : f(j)}</span>`)}</${React.Fragment}>`;
    return html`<div className="hf-algo2-g hf-in"><div className="hf-algo2-cells" style=${{ gridTemplateColumns: '32px repeat(4, 1fr)' }}>${row('X', j => X[j])}${row('s', j => S[j], true)}${row('A', j => S[j] / (j + 1), true)}</div>
      <p className="hf-algo2-u">${k ? `s = ${i ? S[i - 1] : 0} + ${X[i]} = ${S[i]}` : 's = 0'}<br />${k ? `A[${i}] = ${S[i]} / ${i + 1} = ${S[i] / (i + 1)}` : ' '}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${k === 0} onClick=${() => setK(k - 1)}>${ar ? 'ارجع' : 'Back'}</button><button className="hf-btn solid" disabled=${k === 4} onClick=${() => setK(k + 1)}>${ar ? 'اللفة الجاية' : 'Next round'}</button></div></div>`;
  }

  H.chapters.algo[2] = {
    title: 'Counting Steps', kicker: 'Chapter 2', run: 'counting steps',
    ar: { title: 'عد الخطوات', kicker: 'الفصل 2', run: 'عد الخطوات' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 2), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[2]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`, B = s => `<bdi dir="ltr">${s}</bdi>`;
      const TB = ({ cols, rows, ltr }) => html`<div className="hf-algo2-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-algo2-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-algo2-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = x => html`<div className="hf-algo2-mc"><${Box} kind="exam">${x}</${Box}></div>`, tap = () => S('Tap a line, then its cost.', 'دوس على سطر، وبعدها على التكلفة بتاعته.');
      return [
        page(html`
          <${H2}>${X('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('Two programs do the same job. One takes 2 seconds on your laptop, the other 3 seconds on an old phone. Which <b>algorithm</b> is better?', 'برنامجين بيعملوا نفس الشغل. واحد خد ثانيتين على اللابتوب، والتاني 3 ثواني على موبايل قديم. أنهي <b>algorithm</b> أحسن؟')}</${Box}>
          ${S('You cannot tell: the clock also measures the machine. So we count <b>steps</b> instead of seconds. That is the whole chapter.', 'مش هتعرف، لأن الساعة بتقيس الجهاز كمان. فبدل الثواني هنعد <b>الخطوات</b>. وده الفصل كله.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Sharpen your pencil:</b> you count the exam and sheet programs yourself.', '<b>امسك القلم:</b> إنت اللي هتعد برامج الامتحان والـ sheets بنفسك.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في الـ slides، أو تصحيح ليها.')}</span></div>
          </div>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">2</span><span className="t">${A ? html`الفصل التاني<br/>الـ Big O` : html`Chapter two<br/>Big O`}</span></div>
            <${Gap} h=${8} /><${H1}>${X('How Many Steps Was That?', 'دي كانت كام خطوة؟')}</${H1}></div>
          <${Talk} who="cpu">${X('I did what you asked. I am tired.', 'عملت اللي طلبته. وتعبت.')}</${Talk}>
          <${Talk} who="dev" flip=${true}>${X('It is only one loop! How many steps can it be?', 'دي loop واحدة بس! هتبقى كام خطوة يعني؟')}</${Talk}>
          <${Talk} who="cpu">${X('For n = 1000? <b>2003</b>. I counted every one.', 'لما n بألف؟ عددهم <b>2003</b>. عديتهم واحدة واحدة.')}</${Talk}>
          <${P}>${X('At the end of this chapter you will find that number without running anything.', 'في آخر الفصل هتطلع الرقم ده من غير ما تشغّل أي حاجة.')}</${P}>`),

        page(html`
          <${H1}>${X('The Big-Oh rules', 'قواعد الـ Big O')}</${H1}>
          <${Def}>${X('If f(n) is a <b>polynomial of degree d</b>, then f(n) is <b>O(n<sup>d</sup>)</b>: drop lower-order terms, drop constant factors.', `لو ${B('f(n)')} <b>polynomial من درجة d</b> يبقى هي ${B('O(n<sup>d</sup>)')}: نشيل الـ terms الأصغر، ونشيل الثوابت المضروبة.`)}</${Def}>
          ${U('2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1', '2n<sup>3</sup>&nbsp;&nbsp;&nbsp;(lower terms gone)', '<b>O(n<sup>3</sup>)</b>&nbsp;(factor 2 gone)')}
          <${TB} cols="1fr 1fr 1fr" rows=${A ? [['القاعدة', 'اكتب', 'متكتبش'], ['أصغر class', B('2n is O(n)'), B('2n is O(n<sup>2</sup>)')], ['أبسط شكل', B('3n + 5 is O(n)'), B('3n + 5 is O(3n)')]] : [['Rule', 'Say', 'Not'], ['Smallest possible class', '2n is O(n)', '2n is O(n<sup>2</sup>)'], ['Simplest expression', '3n + 5 is O(n)', '3n + 5 is O(3n)']]} />
          <${Grow} />
          <${Hand}>${t('only the biggest term survives', 'أكبر term بس هو اللي بيعيش')}</${Hand}>`, t('Big-Oh rules', 'قواعد الـ Big O')),


        page(html`
          <${H1}>${X('The frequency count method', 'طريقة الـ frequency count')}</${H1}>
          <${P}>${X('Three moves, for any program:', 'تلات حركات مع أي برنامج:')}</${P}>
          <${UL} items=${A ? ['نكتب جنب كل سطر <b>بيتنفذ كام مرة</b>.', `نجمع السطور يطلع ${B('f(n)')}.`, 'نطبق القواعد يطلع الـ Big O.'] : ['Write beside each line <b>how many times it is executed</b>.', 'Add the lines to get f(n).', 'Apply the rules to get Big O.']} />
          ${S('The labs call the total <b>step execution (S.E)</b>. Same thing.', 'الـ labs بتسمي المجموع <b>step execution (S.E)</b>. نفس الحاجة.')}
          <${H2}>${X('The easiest one: O(1)', `أسهل واحدة: ${B('O(1)')}`)}</${H2}>
          ${U('def swap(s1, s2):', '&nbsp;&nbsp;&nbsp;&nbsp;return s2, s1')}
          ${S('Code is O(1) if it does <b>not contain a loop, recursion, or a call to any other non-constant time function</b>.', `الكود بيبقى ${B('O(1)')} لو <b>مفيهوش loop ولا recursion ولا نداء لـ function وقتها مش ثابت</b>.`)}`, t('Frequency count and O(1)', 'الـ frequency count')),

        page(html`
          <${H1}>${X('Sum of an array', 'مجموع array')}</${H1}>
          <${Prog} rows=${[['s = 0;', '1'], ['for(i=0; i<n; i=i+1)', 'n + 1'], ['   s = s + A[i];', 'n'], ['return s;', '1']]} />
          ${U('f(n) = 1 + (n+1) + n + 1', '&nbsp;&nbsp;&nbsp;&nbsp; = <b>2n + 3 = O(n)</b>')}
          <${Talk} who="lens">${X('Why <b>n + 1</b>? The condition is true n times, and <b>false one last time</b>. The body runs only when it is true.', `ليه <b>${B('n + 1')}</b>؟ الشرط بيطلع true عدد n مرة، و<b>مرة أخيرة false</b>. والـ body بيشتغل في الـ true بس.`)}</${Talk}>
          ${S('<b>Space:</b> the size of every array, and 1 for every simple variable. Here A = n, and N, s, i = 1 each:', '<b>المساحة:</b> حجم كل array، و 1 لكل متغير بسيط. هنا A بـ n، والمتغيرات N و s و i كل واحد بـ 1:')}
          ${U('S(n) = <b>n + 3 = O(n)</b>')}`, t('Sum of an array', 'مجموع array')),

        page(fig('al-2-counter', 'Run it, line by line', 'شغّلها سطر سطر')),

        page(html`
          <${H1}>${X('Loop in a loop', 'لوب جوه لوب')}</${H1}>
          ${S('Add two n × n matrices:', `نجمع مصفوفتين ${B('n × n')}:`)}
          <${Prog} rows=${[['for(i=0; i<n; i=i+1)', 'n + 1'], ['  for(j=0; j<n; j=j+1)', 'n(n + 1)'], ['    C[i,j]=A[i,j]+B[i,j];', 'n × n']]} />
          ${S('A line inside a loop is <b>multiplied by the number of rounds</b>. The j line costs n + 1, and it is started n times.', `السطر اللي جوه loop <b>بيتضرب في عدد لفاتها</b>. سطر الـ j بـ ${B('n + 1')}، وبيبدأ من الأول n مرة.`)}
          ${U('f(n) = (n+1) + (n<sup>2</sup>+n) + n<sup>2</sup>', '&nbsp;&nbsp;&nbsp;&nbsp; = <b>2n<sup>2</sup> + 2n + 1 = O(n<sup>2</sup>)</b>', 'S(n) = <b>3n<sup>2</sup> + 3 = O(n<sup>2</sup>)</b>')}
          ${S('Space: A, B, C are n<sup>2</sup> each, and n, i, j are 1 each.', `المساحة: A و B و C كل واحدة ${B('n<sup>2</sup>')}، والمتغيرات n و i و j كل واحد بـ 1.`)}`, t('Add two matrices', 'جمع مصفوفتين')),

        page(fig('al-2-nest', 'Tap a line: why does it cost that?', 'دوس على سطر: ليه بالتكلفة دي؟')),

        page(html`
          <${Box} kind="pencil" title=${t('Exam 2025/26: multiply', 'امتحان 2025/26: الضرب')}>${tap()}<${Gap} h=${6} />
          <${Count} id="c-mul" code=${['for(i=0; i<n; i=i+1)', ' for(j=0; j<n; j=j+1)', '  C[i,j]=0;', '  for(k=0; k<n; k=k+1)', '   C[i,j]=C[i,j]+A[i,k]*B[k,j];']} costs=${['np1', 'nnp', 'n2', 'n2p', 'n3']} pal=${['n', 'np1', 'n2', 'nnp', 'n3', 'n2p']} tot="<b>2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1 = O(n<sup>3</sup>)</b>" /></${Box}>
          ${S('The question (4 marks) wants <b>time and space</b>. The time is cubic, the space only quadratic: A, B, C = n<sup>2</sup> each, and n, i, j, k = 1 each:', `السؤال (4 درجات) عايز <b>الوقت والمساحة</b>. الوقت cubic بس المساحة quadratic: 3 مصفوفات و 4 متغيرات:`)}
          ${U('S(n) = <b>3n<sup>2</sup> + 4 = O(n<sup>2</sup>)</b>')}`, t('Exam: multiply two matrices', 'امتحان: ضرب مصفوفتين')),


        page(html`
          <${H1}>${X('A loop that watches the sum', 'لوب عينها على المجموع')}</${H1}>
          ${U('C=0;', 'for( i=1; C&lt;=n; i=i+1)', '&nbsp;&nbsp;&nbsp;C = C + i;')}
          ${S('Read the condition: it stops when <b>C</b> passes n, not when i passes n. After rounds 1, 2, 3, 4 the sum is 1, 3, 6, 10.', 'اقرا الشرط: بتقف لما <b>C</b> تعدي n، مش لما i تعدي n. بعد 4 لفات المجموع بيمشي 1 وبعدين 3 وبعدين 6 وبعدين 10.')}
          ${U('C = 1+2+...+k = k(k+1)/2', 'stop: k(k+1)/2 &gt; n', 'k<sup>2</sup> &gt; n&nbsp; (constants dropped)', 'k &gt; √n&nbsp;&nbsp;&nbsp;<b>O(√n)</b>')}
          ${S('Check it: for n = 100 the loop makes 14 rounds, and √200 = 14.1.', `للتأكد: مع n بـ 100 بتلف 14 لفة، و ${B('√200 = 14.1')}.`)}`, t('O(√n)', 'الـ O(√n)‎')),

        page(fig('al-2-sqrt', 'Watch C jump over n', 'اتفرج على C وهي بتعدي n')),

        page(html`
          <${H2}>${X('Same idea, dressed as a while', 'نفس الفكرة، بس بشكل while')}</${H2}>
          ${U('i=1; k=1;', 'while( k&lt;n )', '{ Stat; k=k+i; i=i+1; }')}
          <${TB} ltr=${true} cols="auto repeat(5, 1fr)" rows=${(() => { const a = [['i'], ['k']]; let i = 1, k = 1; for (let q = 0; q < 5; q++) { a[0].push(String(i)); a[1].push(String(k)); k += i; i++; } return a; })()} />
          ${S('When i reaches K, k = 1 + 1 + 2 + ... + (K - 1), about K<sup>2</sup>/2. It stops when K<sup>2</sup>/2 ≥ n, so K is about √n.', `لما i توصل K، الـ k بتبقى حوالي ${B('K<sup>2</sup>/2')}. بتقف لما ده يوصل n، يعني K حوالي √n.`)}
          ${U('<b>O(√n)</b>')}
          <${Box} kind="brain">${S('What if the line were k = k + 5 instead of k = k + i? Then the step is constant, and we are back to O(n).', `لو السطر كان ${B('k = k + 5')} بدل ${B('k = k + i')}؟ الخطوة تبقى ثابتة، ونرجع لـ ${B('O(n)')}.`)}</${Box}>`),
        page(html`
          <${H1}>${X('Doubling: O(log n)', `المضاعفة: ${B('O(log n)')}`)}</${H1}>
          ${U('for( i=1; i&lt;n; i=i*2)', '&nbsp;&nbsp;&nbsp;Stmt;')}
          ${S('i = 1, 2, 4, 8, ... = 2<sup>0</sup>, 2<sup>1</sup>, 2<sup>2</sup>, 2<sup>3</sup>. It stops when 2<sup>k</sup> = n, so <b>k = log<sub>2</sub> n</b>. For n = 16: 1, 2, 4, 8 = 4 rounds.', `الـ i بتمشي على قوى الـ 2. بتقف لما ${B('2<sup>k</sup> = n')} يعني ${B('k = log<sub>2</sub> n')}. مع 16 بتاخد 1 و 2 و 4 و 8، يعني 4 لفات.`)}
          ${S('<b>Multiplied or divided</b>, both give a log. Multiplied by c: log<sub>c</sub> n rounds. Different bases differ by a constant factor only, so we write O(log n).', `<b>الضرب والقسمة</b> الاتنين بيدوا log. لو الضرب في c يبقى ${B('log<sub>c</sub> n')} لفة. والفرق بين الأساسات ثابت، فبنكتب ${B('O(log n)')}.`)}
          ${U('a=1;', 'while( a&lt;b )', '{ Stat; a=a*2; }&nbsp;&nbsp;<b>O(log<sub>2</sub> b)</b>')}
          <${Hand}>${t('the limit is b, so the answer speaks about b', 'النهاية b، يبقى الإجابة بـ b')}</${Hand}>`, t('O(log n)', 'الـ O(log n)‎')),

        page(fig('al-2-race', 'Who reaches n first?', 'مين يوصل n الأول؟')),

        page(html`
          <${H2}>${X('A log inside a log?', 'لوغاريتم اللوغاريتم؟')}</${H2}>
          <${Prog} rows=${[['p=0;', '1'], ['for( i=1; i<n; i=i*2)', ' '], ['   p=p+1;', 'log n'], ['for( j=1; j<p; j=j*2)', ' '], ['   Stat;', 'log p']]} />
          ${S('The first loop leaves p = log<sub>2</sub> n. So the second runs log<sub>2</sub> p times:', `الـ loop الأولى بتسيب ${B('p = log<sub>2</sub> n')}. فالتانية بتلف ${B('log<sub>2</sub> p')}:`)}
          ${U('f(n) = log<sub>2</sub> n + log<sub>2</sub> log<sub>2</sub> n')}
          <${Box} kind="watch">${S('The slide answer is <b>O(log log n)</b>: choose it in an MCQ on <b>this exact code</b>. But the first loop is larger, so the whole code is really O(log n). ‡ In a written answer give the sum first, then add that line. For any other code keep the largest term.', `إجابة السلايد ${B('O(log log n)')}: اختارها في الـ MCQ لو جه <b>الكود ده بالظبط</b>. بس الأولى أكبر، فالكود كله ${B('O(log n)')}. ‡ في المقالي اكتب المجموع وزود الملحوظة. وأي كود تاني خد أكبر term.`)}</${Box}>`, t('log log n', 'الـ log log n')),

        page(html`
          <${H1}>${X('Linear outside, log inside', 'بره عادية، وجوه log')}</${H1}>
          <${Prog} rows=${[['for(i=0; i<n; i=i+1)', 'n + 1'], ['  for(j=1; j<n; j=j*2)', 'n log n'], ['     Stat;', 'n log n']]} />
          ${U('f(n) = n + 1 + 2n log<sub>2</sub> n', '&nbsp;&nbsp;&nbsp;&nbsp; = <b>O(n log n)</b>')}
          ${S('The slide prints the inner condition as i&lt;n. It means j&lt;n. ‡', 'السلايد كاتب شرط الـ loop الجوانية بالـ i، والمقصود j. ‡')}
          <${H2}>${X('Repeated subtraction: O(n)', `طرح متكرر: ${B('O(n)')}`)}</${H2}>
          ${U('m=16; n=2;', 'while( m != n )', '&nbsp;&nbsp;if( m&gt;n ) m=m-n;', '&nbsp;&nbsp;else&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;n=n-m;')}
          ${S('m goes 16, 14, 12, ... while n stays 2. How many values?', 'الـ m بتنزل 16 وبعدين 14 وبعدين 12، والـ n ثابتة على 2. كام قيمة؟')}`, t('O(n log n) and subtraction', 'الـ n log n والطرح')),

        page(html`${Q(mq('l-m', /how many values does m/))}
          ${S('With m = n the slide writes f(n) = n/2, so O(n). The body itself runs 7 times: the eighth value, 2, ends the loop.', `السلايد كاتب ${B('f(n) = n/2')} يعني ${B('O(n)')}. والـ body نفسه بيشتغل 7 مرات، لأن القيمة التامنة 2 بتقفل الـ loop.`)}`),

        page(html`
          <${H2}>${X('An if has two prices', 'الـ if ليها سعرين')}</${H2}>
          ${S('<b>Rule:</b> the best case takes the <b>cheap</b> branch, the worst case takes the <b>expensive</b> branch.', '<b>القاعدة:</b> الـ best case ياخد الفرع <b>الرخيص</b>، والـ worst case ياخد <b>الغالي</b>.')}
          ${U('if( n&gt;5 )', '&nbsp;&nbsp;printf("%d", n);&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1', 'else', '&nbsp;&nbsp;for(i=0; i&lt;n; i=i+1)', '&nbsp;&nbsp;&nbsp;&nbsp;printf("%d", i);&nbsp;&nbsp;&nbsp;&nbsp;n')}
          <${Two} a=${[t('Best case', 'الـ best case'), t('One print: <b>Ω(1)</b>', `طباعة واحدة: ${B('Ω(1)')}`)]} b=${[t('Worst case', 'الـ worst case'), t('The loop: <b>O(n)</b>', `الـ loop: ${B('O(n)')}`)]} />
          <${Grow} />
          <${Hand} red=${true}>${t('In this exact code the loop runs only when n ≤ 5, so 5 rounds at most. The slide just shows the rule ‡', 'في الكود ده الـ loop بتشتغل بس لما n تبقى 5 أو أقل. السلايد بيوضح القاعدة بس ‡')}</${Hand}>`, t('if: best and worst', 'الـ if: الأحسن والأسوأ')),
        page(Q(mq('l-if', /^What does the lecture give/))),

        page(html`
          <${H1}>${X('Selection sort, the slide way', 'الـ selection sort بطريقة السلايد')}</${H1}>
          <${Prog} rows=${[['for(j=1; j<=n-1; j=j+1)', 'n'], ['  smallest=j;', 'n - 1'], ['  for(i=j+1; i<=n; i=i+1)', '(n-1)(n-2)'], ['    if A[i]<A[smallest]', '(n-1)(n-3)'], ['      smallest=i;', '1'], ['  Exchange A[j], A[smallest]', 'n - 1']]} />
          ${U('n + (n-1) + (n<sup>2</sup>-3n+2)', '+ (n<sup>2</sup>-4n+3) + 1 + (n-1)', '= <b>2n<sup>2</sup> - 4n + 4 = O(n<sup>2</sup>)</b>')}
          ${S('Write this if you are asked for <b>the slide analysis</b>.', 'اكتب ده لو السؤال على <b>تحليل السلايد</b>.')}
          <${Hand} red=${true}>${t('the slide prints Exchange A[i]. It must be A[j], after the inner loop ‡', 'السلايد كاتب التبديل مع i، والصح j، وبعد الـ loop الجوانية ‡')}</${Hand}>`, t('Selection sort', 'الـ selection sort')),

        page(html`
          <${H2}>${X('The exact count is smaller', 'العد الدقيق أقل')}</${H2}>
          ${S('The inner loop gets <b>shorter in every round</b>. Comparisons: ‡', 'الـ loop الجوانية <b>بتقصر كل لفة</b>. عدد المقارنات: ‡')}
          ${U('(n-1) + (n-2) + ... + 1', '= <b>n(n - 1)/2</b>', `n = 5: ${[4, 3, 2, 1].join('+')} = ${5 * 4 / 2}`)}
          ${S('Still O(n<sup>2</sup>) in both counts. And it does not depend on the order of the data, so selection sort is O(n<sup>2</sup>) <b>in the best case too</b>.', `برضه ${B('O(n<sup>2</sup>)')} في الحالتين. والعدد مش بيتغير بترتيب الداتا، فهو ${B('O(n<sup>2</sup>)')} <b>حتى في الـ best case</b>.`)}
          <${Dumb} qa=${A ? [['الداتا مترتبة أصلًا، ليه بيكمل؟', 'لأنه ميعرفش إنها مترتبة. لازم يقارن الكل عشان يتأكد مين الأصغر.'], ['لو نسيت أعد سطر، الـ Big O بيتغير؟', 'غالبًا لأ لو جنبه سطر زيه، بس المجموع بيغلط، والمجموع عليه درجات.']] : [['The data is already sorted. Why does it go on?', 'It does not know that. It must compare everything to be sure which is the smallest.'], ['If I forget a line, does Big O change?', 'Usually not, when a similar line stays. But the total is wrong, and the total has marks.']]} />`),

        page(html`
          <${H2}>${X('Welcome to the lab', 'أهلًا بيك في الـ lab')}</${H2}>
          ${S('The lab: Big O gives the complexity of code in <b>algebraic terms</b>. To find it, calculate the <b>step execution</b> of any algorithm.', 'الـ lab بيقول: الـ Big O بتوصف complexity الكود <b>بشكل جبري</b>، وهي طريقة لحساب الـ <b>step execution</b> لأي algorithm.')}
          <${Box} kind="pencil" title=${t('Counted or free?', 'بيتعد ولا ببلاش؟')}><${Sort} id="free" bins=${[['1', t('costs 1', 'بخطوة')], ['×', t('not counted', 'مش بيتعد')]]} items=${[['<code>int x;</code>', 1], ['<code>int y=20;</code>', 0], ['<code>public void max(int a, int b)</code>', 1], ['<code>{ }</code>', 1], ['<code>return x;</code>', 0], ['<code>System.out.println(x);</code>', 0]]} /></${Box}>
          ${S('Simple code: <code>total = n * (n+1) / 2; return total;</code> is 1 + 1 = O(2) = <b>O(1)</b>, like any constant.', `سطرين (حساب و return) يعني ${B('1 + 1 = O(2) = O(1)')}. وأي رقم ثابت C يبقى ${B('O(C) = O(1)')}، حتى الألف.`)}`, t('Lab: step execution', 'الـ lab: الـ S.E')),

        page(html`
          <${H1}>${X('The loop line has a formula', 'سطر الـ loop ليه قانون')}</${H1}>
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['Test', 'Cost of the line'], ['i&lt;n', 'End - Start + 1'], ['i&lt;=n', 'End - Start + 1 + 1'], ['body', 'loop line - 1']]} />
          ${S('The + 1 is the test that breaks the condition. The equal sign gives one more.', `الـ ${B('+ 1')} هو الاختبار اللي بيكسر الشرط. وعلامة اليساوي بتزود واحد كمان.`)}
          ${S('From i = 1, one line inside:', `من ${B('i = 1')}، وسطر واحد جوه:`)}
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['Loop', 'S.E'], ['i=1; i&lt;n', '1 + n + (n-1) + 1 = 2n + 1'], ['i=0; i&lt;n', '1 + (n+1) + n + 1 = 2n + 3'], ['i=1; i&lt;=n', '1 + (n+1) + n + 1 = 2n + 3']]} />
          ${S('With <b>two</b> lines inside i&lt;=n: 1 + (n+1) + n + n + 1 = <b>3n + 3</b>.', `ولو <b>سطرين</b> جوه مع اليساوي:${'<span class="ltr">1 + (n+1) + n + n + 1 = 3n + 3</span>'}`)}`, t('The loop line rule', 'قانون سطر الـ loop')),

        page(fig('al-2-loopline', 'Move the start, watch the tests', 'غيّر البداية وعد الاختبارات')),

        page(html`
          <${H2}>${X('Lab exercises 1 and 2', 'تمرين 1 و 2 من الـ lab')}</${H2}>
          ${S('Start = -2, test i&lt;n: the line is n - (-2) + 1 = n + 3.', `البداية ${B('-2')} والشرط ${B('i&lt;n')}: السطر ${B('n - (-2) + 1 = n + 3')}.`)}
          <${Prog} rows=${[['x = 0;', '1'], ['for(i=-2; i<n; i++)', 'n + 3'], ['{  x = x+i;', 'n + 2'], ['   y = x+2;  }', 'n + 2'], ['S.O.P(x);', '1']]} />
          ${U('S.E = <b>3n + 9 = O(n)</b>')}
          ${S('Start = 3, test i&lt;=n: the line is n - 3 + 1 + 1 = n - 1. No braces: only the first line is inside.', `البداية 3 والشرط ${B('i&lt;=n')}: السطر ${B('n - 3 + 1 + 1 = n - 1')}. مفيش أقواس: أول سطر بس اللي جوه.`)}
          <${Prog} rows=${[['int s=0;', '1'], ['for(i=3; i<=n; i++)', 'n - 1'], ['   s = s+i-2;', 'n - 2'], ['S.O.P(s);', '1']]} />
          ${U('S.E = <b>2n - 1 = O(n)</b>')}`, t('Lab exercises 1 and 2', 'تمرين 1 و 2')),


        page(Q(mq('s-m3', /i = -3/))),

        page(html`
          <${H2}>${X('Two loops in the lab', 'اتنين loops في الـ lab')}</${H2}>
          ${S('Every inner line × n rounds. Look: i&lt;=n, but j&lt;n.', `اضرب كل سطر جوه في n لفة. وبص على الشرطين: ${B('i&lt;=n')} بس ${B('j&lt;n')}.`)}
          <${Prog} rows=${[['int x = 5;', '1'], ['for(i=1; i<=n; i++)', 'n + 1'], ['{ for(j=1; j<n; j++)', 'n × n'], ['  {  x = x+i+j;', 'n(n - 1)'], ['     S.O.P(x);  } }', 'n(n - 1)']]} />
          ${U('S.E = <b>3n<sup>2</sup> - n + 2 = O(n<sup>2</sup>)</b>')}
          ${S('Exercise 3. The current lab prints i in both loops; the inner one must be j. ‡', 'تمرين 3. الـ lab كاتب i في الاتنين، والصح إن الجوانية j. ‡')}
          <${Prog} rows=${[['for(i=1; i<=n; i=i+1)', 'n + 1'], ['{ for(j=1; j<=n; j=j*2)', 'n(log n + 1)'], ['  {  S.O.P(x);', 'n log n'], ['     S.O.P(y);  } }', 'n log n']]} />
          ${U('<b>3n log n + 2n + 1 = O(n log n)</b>')}`, t('Nested loops in the lab', 'الـ nested loops في الـ lab')),

        page(Q(mq('s-nn', /^Compute S\.E \(step/))),
        page(Q(mq('s-j3', /int j=3/))),

        page(html`
          <${H1}>${X('The special case: i = i*2', 'الحالة الخاصة: الضرب في 2')}</${H1}>
          ${S('For i = i*2 or i = i/2 the lab counts <b>log n</b> for the body and <b>log n + 1</b> for the loop line.', `مع الضرب في 2 أو القسمة على 2، الـ lab بيعد الـ body بـ <b>${B('log n')}</b> وسطر الـ loop بـ <b>${B('log n + 1')}</b>.`)}
          <${Prog} rows=${[['for(i=1; i<=n; i=i*2)', 'log n + 1'], ['   sum=sum+i;', 'log n']]} />
          ${U('S.E = <b>2 log n + 1 = O(log n)</b>', 'n = 1024 = 2<sup>10</sup>: log n = 10')}
          <${Box} kind="watch">${S('The lab form is the one to write. The exact number of rounds with i&lt;=n is floor(log<sub>2</sub> n) + 1: for n = 8, i = 1, 2, 4, 8 is 4 rounds, and log<sub>2</sub> 8 = 3. Big O does not change. ‡', `اكتب شكل الـ lab. العدد الدقيق مع اليساوي أكتر بواحد: مع 8 بتلف 4 لفات، و ${B('log<sub>2</sub> 8 = 3')}. والـ Big O مش بيتغير. ‡`)}</${Box}>
          <${Hand}>${t('log n here always means base 2', 'الـ log هنا دايمًا أساسه 2')}</${Hand}>`, t('i = i*2 in the lab', 'الضرب في 2 في الـ lab')),


        page(html`
          <${Box} kind="pencil" title=${t('Lab 2: while', 'الـ Lab 2: الـ while')}>${S('Count the line of while like the line of for.', 'سطر الـ while بيتحسب زي سطر الـ for.')}<${Gap} h=${6} />
          <${Count} id="c-while" code=${['int s = 0;', 'int i = 1;', 'while(i <= n)', '{  s = s+i;', '   i++;  }', 'return s;']} costs=${['one', 'one', 'np1', 'n', 'n', 'one']} pal=${['one', 'nm1', 'n', 'np1']} tot="<b>3n + 4 = O(n)</b>" /></${Box}>`),
        page(Q(mq('s-log', /^What is the big O of this code/))),
        page(html`${Q(mq('s-w5', /^Compute S\.E and big O/))}`),

        page(html`
          <${H1}>${X('When j depends on i', 'لما j تعتمد على i')}</${H1}>
          ${U('for(i=1; i&lt;=n; i++)', '&nbsp;&nbsp;for(j=1; j&lt;=i; j++)')}
          ${S('Now you <b>cannot</b> just multiply by n. In round 1 the body runs once, in round 2 twice, in round n it runs n times:', 'هنا <b>مينفعش</b> تضرب في n وخلاص. في اللفة الأولى الـ body بيشتغل مرة، وفي التانية مرتين، وفي الأخيرة n مرة:')}
          ${U('1 + 2 + ... + n = <b>n(n + 1)/2</b>')}
          <${TB} ltr=${true} cols="1fr auto" rows=${[['Line', 'Lab cost'], ['for j', 'n(n+1)/2 + 1'], ['each body line', 'n(n+1)/2']]} />
          <${Box} kind="watch">${S('The lab adds the failing test of the inner loop <b>once</b> (+ 1). An exact count adds it once for every i (+ n). Write the lab form in the exam. ‡', `الـ lab بيزود الاختبار الفاشل <b>مرة واحدة</b> (${B('+ 1')}). والعد الدقيق بيزوده مع كل i يعني ${B('+ n')}. في الامتحان اكتب شكل الـ lab. ‡`)}</${Box}>`, t('j up to i', 'الـ j لحد i')),

        page(fig('al-2-tri', 'Half of a box', 'نص مستطيل')),

        page(html`
          <${Box} kind="pencil" title=${t('Exam 2024/25 (5 marks)', 'امتحان 2024/25 (5 درجات)')}>${S('Calculate S.E and big O.', 'احسب الـ S.E والـ Big O.')}<${Gap} h=${6} />
          <${Count} id="c-tri" code=${['int x = 1;', 'for(i=1; i<=n; i++)', '{ sum = 1;', '  for(j=1; j<=i; j++)', '  {  x = i + j;', '     y = x + 3;  } }']} costs=${['one', 'np1', 'n', 'tr1', 'tr', 'tr']} pal=${['one', 'n', 'np1', 'n2', 'tr', 'tr1']} tot="<b>(3n<sup>2</sup> + 3n)/2 + 2n + 3</b><br>= (3n<sup>2</sup> + 7n + 6)/2 = <b>O(n<sup>2</sup>)</b>" /></${Box}>`),
        page(Q(mq('s-ji', /^By the lab method, S\.E of this code/))),

        page(html`
          <${H1}>${X('Bigger steps', 'خطوات أكبر')}</${H1}>
          ${S('If the step is more than 1, <b>divide by the step</b>. For i = i + 4:', `لو الخطوة أكبر من 1 <b>اقسم عليها</b>. مع ${B('i = i + 4')}:`)}
          ${U('line: (End - Start)/4 + 1', 'body: (End - Start)/4')}
          ${S('From 1 to n: (n - 1)/4 + 1 and (n - 1)/4. Lab example, step 3:', `من 1 لـ n يبقى ${B('(n-1)/4 + 1')} و ${B('(n-1)/4')}. ومثال الـ lab بخطوة 3:`)}
          <${Prog} rows=${[['int sum=0;', '1'], ['for(i=1; i<n; i=i+3)', 'n/3 + 1'], ['   S.O.P();', 'n/3'], ['   sum+=i;', 'n/3']]} />
          ${U('1 + n/3 + 1 + n/3 + n/3', '= <b>n + 2 = O(n)</b>')}
          <${Hand}>${t('a constant step never changes the order: only × and ÷ give a log', 'الخطوة الثابتة مش بتغير الـ order: الضرب والقسمة بس بيدوا log')}</${Hand}>`, t('Steps bigger than 1', 'خطوة أكبر من 1')),

        page(html`
          <${Box} kind="pencil" title=${t('Sheet 1, question 5', 'الـ Sheet 1، سؤال 5')}><${Count} id="c-s5" code=${['int s=0;', 'for(i=1; i<=n; i=i+4)', '{  s=s+1;', '   S.O.P(s);  }']} costs=${['one', 'q1', 'q', 'q']} pal=${['one', 'n', 'np1', 'q', 'q1', 'lg']} tot="<b>3n/4 + 5/4 = O(n)</b>" at=${[9]} /></${Box}>
          ${S('The sheet key prints 1 + 3n/4 + 2/4 = 3n/4 + 3/2. ‡ The Big O is the same.', `الـ key كاتب ${B('3n/4 + 3/2')}. ‡ والـ Big O واحد.`)}`),

        page(html`
          <${H2}>${X('if in the lab', 'الـ if في الـ lab')}</${H2}>
          <${Prog} rows=${[['int sum=0;', '1'], ['static int add(int a,int b)', '×'], ['  if (b == 0)', '1'], ['     return a;', '1'], ['  else', '1'], ['     sum = a+b;', '1'], ['  return sum;', '1']]} />
          ${U('S.E = <b>6 = O(1)</b>')}
          ${S('The lab counts the lines of <b>both</b> branches. In one real run only one branch is executed.', 'الـ lab بيعد سطور <b>الفرعين</b>. في التشغيل الحقيقي فرع واحد بس بيتنفذ.')}
          ${S('The older lab does not count else: it lists 5 ones but prints the total 4. Every version is O(1). ‡', `الـ lab القديم مش بيعد الـ else، وعنده 5 سطور ومكتوب المجموع 4. وكله ${B('O(1)')}. ‡`)}`, t('if in the lab', 'الـ if في الـ lab')),

        page(html`
          <${Box} kind="pencil" title=${t('power(a, b): Sheet 1, question 7', 'الـ power: سؤال 7 في Sheet 1')}><${Count} id="c-pow" name="b" at=${[5]} code=${['static int power(int a,int b)', '{ if (b < 0) return a;', '  if (b == 0) return 1;', '  int sum = a;', '  for(int I=0; I<b-1; I++)', '     sum *= a;', '  return sum; }']} costs=${['x', 'one', 'one', 'one', 'b', 'bm', 'one']} pal=${['x', 'one', 'bm', 'b', 'bp']} tot="<b>2b + 3 = O(b)</b>" /></${Box}>
          ${S('Linear in b; the older lab writes O(n). The sheet key prints 2b + 5: it counts each if and its return as two steps.', `هي linear على b، والـ lab القديم كاتبها ${B('O(n)')}. والـ key كاتب ${B('2b + 5')} لأنه عد كل if والـ return بتاعتها خطوتين.`)}`),

        page(html`
          <${H2}>${X('sumDigits: divide by 10', 'الـ sumDigits: القسمة على 10')}</${H2}>
          <${Prog} rows=${[['int sum = 0;', '1'], ['while (n > 0)', ' '], ['{  sum += n % 10;', 'log n'], ['   n /= 10;  }', ' '], ['return sum;', '1']]} />
          ${U('S.E = <b>log n + 2 = O(log n)</b>')}
          ${S('n loses one digit each round, so the rounds are the <b>number of digits</b>, about log<sub>10</sub> n. The older lab counts the whole loop once as log n. (It prints n &gt; e, a misprint for n &gt; 0. ‡)', `الـ n بتخسر رقم كل لفة، فعدد اللفات هو <b>عدد أرقام العدد</b>، حوالي ${B('log<sub>10</sub> n')}. والـ lab القديم عد الـ loop كلها مرة واحدة. (ومكتوب فيه ${B('n &gt; e')} والمقصود صفر. ‡)`)}
          <${Box} kind="brain">${S('n = 90210. How many rounds? Count the digits: five.', 'لو n بـ 90210، كام لفة؟ عد الأرقام: خمسة.')}</${Box}>`, t('sumDigits', 'الـ sumDigits')),

        page(html`
          <${Box} kind="pencil" title=${t('Sheet 1, question 4: two loops', 'الـ Sheet 1، سؤال 4: اتنين loops')}><${Count} id="c-s4" name="N, M" at=${[4, 3]} code=${['int a = 0, b = 0;', 'for (i=0; i<N; i++)', '   a = a + rand();', 'for (j=0; j<M; j++)', '   b = b + rand();']} costs=${['one', 'N1', 'N', 'M1', 'M']} pal=${['one', 'N', 'N1', 'M', 'M1', 'NM']} tot="<b>2N + 2M + 3 = O(N + M)</b>" /></${Box}>
          ${S('One after the other: <b>add</b>. The key prints + 4, because it counts a = 0 and b = 0 as two steps.', `ورا بعض يعني <b>بنجمع</b>. الـ key كاتب ${B('+ 4')} لأنه عد تعريف a و b خطوتين.`)}`),
        page(Q(mq('s-n4', /substitute n by 4/))),

        page(html`
          <${H2}>${X('Sheet 1: our count and the key', 'الـ Sheet 1: حسابنا والـ key')}</${H2}>
          <${TB} ltr=${true} cols="26px 1.35fr 1.1fr 74px" rows=${[['Q', 'S.E (lab)', 'Key prints', 'Big O'], ['1', '3n<sup>2</sup> + 2n + 2', 'same', 'O(n<sup>2</sup>)'], ['2', '3 log n + 2', 'log n + 2 ‡', 'O(log n)'], ['3', '3n<sup>2</sup> - 4n - 5', 'same', 'O(n<sup>2</sup>)'], ['4', '2N + 2M + 3', '2N + 2M + 4', 'O(N+M)'], ['5', '3n/4 + 5/4', '3n/4 + 3/2 ‡', 'O(n)'], ['6', '3n<sup>2</sup>/2 + 5n/2 + 3', 'same', 'O(n<sup>2</sup>)'], ['7', '2b + 3', '2b + 5', 'O(b)'], ['8', '17 ‡', '12', 'O(1)'], ['9', '3n + 11', 'same', 'O(n)'], ['10', 'n = 4: 37 ‡', '16', 'O(n<sup>2</sup>)']]} />
          <${Box} kind="relax">${S('The Big O of the key is right in all ten. The steps carry the answer, not the printed total.', 'الـ Big O في الـ key صح في العشرة. الخطوات هي الإجابة، مش المجموع المكتوب.')}</${Box}>`, t('Sheet 1 and its key', 'الـ Sheet 1 والـ key')),

        page(html`${Q(mq('t-br', /break;/))}`),
        page(html`${Q(mq('t-n2l', /j\+n\/2/))}
          ${S('The slide prints j = j++, which never changes j in Java. It means j++. ‡', `السلايد كاتب ${B('j = j++')}، ودي في Java مش بتغير j أصلًا. المقصود ${B('j++')}. ‡`)}`),
        page(html`${Q(mq('t-nl2', /j = 2\*j/))}
          <${Hand}>${t('log² n means (log n)²', 'المقصود مربع الـ log')}</${Hand}>`),

        page(html`
          <${H2}>${X('The O(n⁵) problem', 'مسألة الـ n أس 5')}</${H2}>
          ${U('for (int i=0; i&lt;n; i++)', '&nbsp;for (int j=i; j&lt;i*i; j++)', '&nbsp;&nbsp;if (j%i == 0)', '&nbsp;&nbsp;&nbsp;for (int k=0; k&lt;j; k++)', '&nbsp;&nbsp;&nbsp;&nbsp;printf("*");')}
          ${S('Slide solution: i loop n times, j loop O(n*n), k loop O(n*n):', `حل السلايد: الـ i بـ n، والـ j بـ ${B('n*n')}، والـ k بـ ${B('n*n')}:`)}
          ${U('n × n<sup>2</sup> × n<sup>2</sup> = <b>O(n<sup>5</sup>)</b>')}
          <${Box} kind="watch">${S('A safe upper bound, but it ignores the <b>if</b>: j % i == 0 is true only i - 1 times in each round. The stars are about n<sup>4</sup>/8, so the smallest class is O(n<sup>4</sup>). In the exam write <b>O(n<sup>5</sup>)</b> and add the remark if you like. ‡', `ده upper bound سليم، بس متجاهل الـ <b>if</b>: الشرط بيتحقق ${B('i - 1')} مرة بس في كل لفة. النجوم حوالي ${B('n<sup>4</sup>/8')} يعني ${B('O(n<sup>4</sup>)')}. في الامتحان اكتب <b>${B('O(n<sup>5</sup>)')}</b> ولو حبيت زود الملحوظة. ‡`)}</${Box}>`, t('Sheet 2, problems 7 and 8', 'الـ Sheet 2، مسألة 7 و 8')),

        page(fig('al-2-sheet', 'Do not trust, run it', 'متصدقش، شغّل وشوف')),

        page(html`
          <${H1}>${X('Faster than doubling', 'أسرع من المضاعفة')}</${H1}>
          ${S('The loop variable is reduced or increased <b>exponentially by a constant</b>: O(log log n).', `المتغير بيزيد أو بيقل <b>بالأس</b> مش بالضرب، يبقى ${B('O(log log n)')}.`)}
          ${U('i=2', 'while i&lt;=n:', '&nbsp;&nbsp;&nbsp;&nbsp;print(i)', '&nbsp;&nbsp;&nbsp;&nbsp;i=i**c', '', `c = 2: i = ${(() => { const a = []; for (let i = 2; i <= 256; i *= i) a.push(i); return a.join(', '); })()}, ...`)}
          ${S('The exponent of 2 doubles every time. The other face: a constant root.', 'الأس نفسه بيتضاعف كل مرة. والوش التاني: جذر ثابت.')}
          ${U('// fun is sqrt or cuberoot', 'for (int i=n; i&gt;1; i=fun(i)) {}')}
          ${S('The slide writes i &gt; 0, but a root never brings i down to 0. It should be i &gt; 1. ‡', `السلايد كاتب ${B('i &gt; 0')}، بس الجذر عمره ما بيوصل لصفر. الصح ${B('i &gt; 1')}. ‡`)}`, t('O(log log n)', 'الـ O(log log n)‎')),
        page(Q(mq('t-pow', /^What is the time complexity of this loop/))),

        page(html`
          <${H2}>${X('Nested or neighbours?', 'جوه بعض ولا جيران؟')}</${H2}>
          <${Two} a=${[t('Nested', 'جوه بعض'), t('One inside the other: <b>multiply</b>.', 'واحدة جوه التانية: <b>اضرب</b>.')]} b=${[t('Consecutive', 'ورا بعض'), t('One after the other: <b>add</b>. O(n) + O(m) = O(n + m).', `واحدة بعد التانية: <b>اجمع</b>. ${B('O(n + m)')}.`)]} />
          <${Box} kind="pencil" title=${t('What kind of loop is it?', 'دي loop نوعها إيه؟')}><${Match} id="kind" left=${['i = i + 4', 'i = i / 2', 'i = i * i', 'C = C + i', 'break;']} right=${A ? ['بتلف مرة واحدة', B('O(n)'), B('O(log log n)'), B('O(√n)'), B('O(log n)')] : ['runs once', 'O(n)', 'O(log log n)', 'O(√n)', 'O(log n)']} answer=${[1, 4, 2, 3, 0]} /></${Box}>`, t('Multiply or add', 'ضرب ولا جمع')),

        page(html`
          <${H1}>${X('The growth order line', 'طابور الـ growth orders')}</${H1}>
          ${S('From the <b>slowest growth</b> (the fastest algorithm) to the fastest growth. Build it:', 'من <b>الأبطأ في الزيادة</b> (يعني أسرع algorithm) للأسرع. ركّبه بنفسك:')}
          <${Line10} />
          ${S('On the slide graph O(1) is a flat line, log n and √n rise and then bend, n is a straight line, and n<sup>2</sup>, n<sup>3</sup>, n<sup>n</sup> shoot up.', `في رسمة السلايد: الـ ${B('O(1)')} خط أفقي، والـ log والجذر بيطلعوا ويهدوا، والـ n خط مستقيم، والباقي بيطير لفوق.`)}
          <${Grow} />
          <${Hand}>${t('small n: the curves cross. Large n: this order always wins', 'مع n الصغيرة المنحنيات بتتقاطع. مع الكبيرة الترتيب ده بيكسب دايمًا')}</${Hand}>`, t('Growth orders', 'الـ growth orders')),
        page(html`${Q(mq('g-tf', /slower than an O\(N\)/))}
          <${Hand} red=${true}>${t('slow growth = fast algorithm. Asked in three finals!', 'زيادة بطيئة يعني algorithm سريع. جت في 3 finals!')}</${Hand}>`),
        page(fig('al-2-growth', 'Pick two and compare', 'اختار اتنين وقارن')),

        page(html`
          <${H2}>${X('The same orders in numbers', 'نفس الـ orders بالأرقام')}</${H2}>
          <${TB} ltr=${true} cols="48px 40px 1fr 1fr 1fr 1.2fr" rows=${[['n', 'log n', 'n log n', 'n<sup>2</sup>', '2<sup>n</sup>', 'n!'], ['1', '0', '0 ‡', '1', '2', '1'], ['8', '3', '24', '64', '256', '40K'], ['30', '5', '150', '900', '10<sup>9</sup> ‡', '2.7× 10<sup>32</sup> ‡'], ['500', '9', '4500', '25× 10<sup>4</sup>', '3× 10<sup>150</sup>', '10<sup>1134</sup>'], ['1000', '10', '10<sup>4</sup>', '10<sup>6</sup>', '10<sup>301</sup>', '4× 10<sup>2567</sup>'], ['16K', '14', '224K', '256× 10<sup>6</sup>', '-', '-'], ['10<sup>5</sup>', '17', '17× 10<sup>5</sup>', '10<sup>10</sup>', '-', '-']]} />
          ${S('Logs are rounded. The three cells with ‡ correct the slide. It prints 1, 10x10<sup>9</sup> and 210x10<sup>32</sup>.', `الـ logs متقربة. والـ 3 خانات اللي عليها ‡ متصلحة. السلايد كاتب فيهم 1 و ${B('10x10<sup>9</sup>')} و ${B('210x10<sup>32</sup>')}.`)}`, t('Growth table', 'جدول الـ growth')),

        page(html`<${Fireside} sub=${t('Tonight: O(log n) and O(2ⁿ) meet for the first time.', 'الليلة: أول لقاء بين الـ log والـ exponential.')} />
          <${Chat} names=${['log n', '2ⁿ']} lines=${A ? [[0, 'أهلًا. زودوا الـ input الضعف، وأنا زدت خطوة واحدة.'], [1, 'وأنا زودوه <b>واحد</b> بس، واتضاعفت.'], [0, 'مع n بألف أنا بـ 10 خطوات.'], [1, 'مع 30 بس أنا بمليار.'], [0, 'مين بيشغّلك أصلًا؟'], [1, `اللي عنده n لحد 20 بالكتير. الجدول بيقول ${B('O(2<sup>N</sup> × N)')}.`], [0, 'وأنا مقبول لحد 100 مليون.']] : [[0, 'Hello. They doubled the input, and I grew by one step.'], [1, 'They added <b>one</b> to the input, and I doubled.'], [0, 'For n = 1000 I need 10 steps.'], [1, 'For n = 30 I need a billion.'], [0, 'Does anybody run you?'], [1, 'Up to N = 20, yes. The table accepts O(2<sup>N</sup> × N) there.'], [0, 'I am accepted up to 100 million.']]} />`, t('Fireside chat', 'دردشة')),

        page(fig('al-2-accept', 'The worst accepted algorithm', 'أسوأ algorithm مقبول')),

        page(html`
          <${H2}>${X('Seven functions you will always meet', 'سبع functions هتقابلهم دايمًا')}</${H2}>
          <${TB} ltr=${true} cols="1fr 1fr" rows=${[['Name', 'Function'], ['Constant', '1'], ['Logarithmic', 'log n'], ['Linear', 'n'], ['N-Log-N', 'n log n'], ['Quadratic', 'n<sup>2</sup>'], ['Cubic', 'n<sup>3</sup>'], ['Exponential', '2<sup>n</sup>']]} />
          <${Def}>${X('In a <b>log-log chart, the slope of the line corresponds to the growth rate</b> of the function.', 'في الـ <b>log-log chart، ميل الخط هو الـ growth rate</b> بتاع الـ function.')}</${Def}>
          <${TB} ltr=${true} cols="1fr 1fr 1fr" rows=${[['Line', 'Slope', 'n = 10<sup>10</sup>'], ['linear', '1', '10<sup>10</sup>'], ['quadratic', '2', '10<sup>20</sup>'], ['cubic', '3', '10<sup>30</sup>']]} />`, t('Seven functions', 'السبع functions')),

        page(html`
          <${H1}>${X('arrayMax: one line, two operations', 'الـ arrayMax: سطر بعمليتين')}</${H1}>
          ${S('By inspecting the pseudocode we find the <b>maximum number of primitive operations</b>, as a function of the input size. Reading A[0] and assigning it = 2.', `من الـ pseudocode بنعرف <b>أقصى عدد primitive operations</b> بدلالة حجم الـ input. قراءة ${B('A[0]')} وتخزينها يعني 2.`)}
          <${Prog} rows=${[['currentMax ← A[0]', '2'], ['for i ← 1 to n-1 do', '2n'], ['  if A[i]>currentMax then', '2(n - 1)'], ['     currentMax ← A[i]', '2(n - 1)'], ['  {increment counter i}', '2(n - 1)'], ['return currentMax', '1']]} />
          ${U('2 + 2n + 6(n-1) + 1 = <b>8n - 3</b>')}
          <${Box} kind="watch">${S('The slide prints the total <b>8n - 2</b>. ‡ Show the rows and finish with O(n). If the question asks for the total of the slide, it is 8n - 2.', `السلايد كاتب المجموع <b>${B('8n - 2')}</b>. ‡ اكتب السطور واختم بـ ${B('O(n)')}. ولو عايز مجموع السلايد فهو ${B('8n - 2')}.`)}</${Box}>`, t('arrayMax', 'الـ arrayMax')),

        page(html`
          <${H2}>${X('prefixAverages2: keep the sum', 'الـ prefixAverages2: احتفظ بالمجموع')}</${H2}>
          ${S('A[i] is the average of X[0] to X[i], in linear time, by keeping a running sum.', `الـ ${B('A[i]')} متوسط العناصر من ${B('X[0]')} لحد ${B('X[i]')}، في وقت linear، بمجموع ماشي معانا.`)}
          <${Prog} rows=${[['A ← new array of n integers', 'n'], ['s ← 0', '1'], ['for i ← 0 to n-1 do', 'n'], ['  s ← s + X[i]', 'n'], ['  A[i] ← s/(i+1)', 'n'], ['return A', '1']]} />
          ${U('4n + 2 = <b>O(n)</b>')}`, t('prefixAverages2', 'الـ prefixAverages2')),

        page(html`
          <${H2}>${X('Run it on X = 4 8 3 1', 'شغّله على مثال المحاضرة')}</${H2}>
          <${Prefix} />
          ${S('Each round adds <b>one</b> element to what s already has.', 'كل لفة بنزود عنصر <b>واحد</b> على اللي في s.')}
          <${Box} kind="brain">${S('And without s? We would add X[0] to X[i] again for every i: 1 + 2 + ... + n = n(n + 1)/2 additions, which is O(n<sup>2</sup>). One variable saves all that work.', `ولو مفيش s؟ هنجمع من الأول مع كل i، يعني ${B('n(n + 1)/2')} عملية جمع: ${B('O(n<sup>2</sup>)')}. متغير واحد وفر كل الشغل ده.`)}</${Box}>`, t('Trace of prefixAverages2', 'تتبع prefixAverages2')),


        page(html`
          <${H1}>${X('The math to review', 'الرياضة اللي تراجعها')}</${H1}>
          ${S('Topics on the slide: <b>summations, logarithms and exponents, proof techniques, basic probability</b> (for randomized algorithms).', 'مواضيع السلايد: <b>summations و logarithms و exponents و proof techniques و basic probability</b> (عشان الـ randomized algorithms).')}
          ${U('log(xy)&nbsp; = log x + log y', 'log(x/y) = log x - log y', 'log(x<sup>a</sup>) = a log x', 'log<sub>b</sub> a&nbsp; = log<sub>x</sub> a / log<sub>x</sub> b')}
          ${U('log<sub>2</sub>(8*4) = 3 + 2 = 5', 'log<sub>2</sub> 8<sup>4</sup>&nbsp; = 4 * 3 = 12', `log<sub>2</sub> 1000 = 3/0.301 = ${(3 / 0.301).toFixed(2)}`)}
          ${U('a<sup>(b+c)</sup> = a<sup>b</sup> a<sup>c</sup>&nbsp;&nbsp;&nbsp;a<sup>bc</sup> = (a<sup>b</sup>)<sup>c</sup>', 'a<sup>b</sup>/a<sup>c</sup> = a<sup>(b-c)</sup>', 'b = a<sup>log<sub>a</sub> b</sup>&nbsp;&nbsp;b<sup>c</sup> = a<sup>c log<sub>a</sub> b</sup>')}`, t('Logs and exponents', 'الـ logs والأسس')),

        page(html`
          <${H2}>${X('Two sums that keep coming back', 'مجموعين بيرجعوا دايمًا')}</${H2}>
          <${H3}>${X('Arithmetic: add d each time', 'الـ arithmetic: بنزود d كل مرة')}</${H3}>
          ${U('S<sub>n</sub> = n(a<sub>1</sub> + a<sub>n</sub>)/2', 'a<sub>n</sub> = a<sub>1</sub> + (n - 1)d')}
          ${S('With a<sub>1</sub> = 1 and d = 1 it is n(n + 1)/2: the dependent loop!', `لو البداية 1 و d بـ 1 يطلع ${B('n(n + 1)/2')}: دي الـ loop بتاعة j لحد i!`)}
          <${H3}>${X('Geometric: multiply by r each time', 'الـ geometric: بنضرب في r كل مرة')}</${H3}>
          ${U('S<sub>n</sub> = a(r<sup>n</sup> - 1)/(r - 1)', `1+2+4+8 = (2<sup>4</sup> - 1)/(2 - 1) = ${(2 ** 4 - 1) / (2 - 1)}`)}
          <${Dumb} qa=${A ? [['أكتب شكل الـ lab ولا السلايد؟', 'لو السؤال <b>S.E</b> اكتب الـ lab. لو السؤال <b>frequency count</b> أو time and space اكتب المحاضرة. وفي الحالتين التكلفة جنب كل سطر.']] : [['Lab form or lecture form?', 'If it says <b>S.E</b>, the lab. If it says <b>frequency count</b> or time and space, the lecture. In both, write the cost beside every line. (Our advice.)']]} />`, t('Two sums', 'مجموعين')),

        page(html`
          <${Bullets} items=${A ? [
            'سطر الـ loop أكتر من الـ body بواحد: الاختبار الأخير false.', `السطر مع ${B('i&lt;n')} بـ ${B('End - Start + 1')}، واليساوي بيزود 1.`, 'جوه بعض اضرب، وورا بعض اجمع.', `الـ j لحد i: عدد ${B('n(n+1)/2')} مرة.`, `الجمع ${B('O(n)')}، والضرب والقسمة ${B('O(log n)')}، والأس والجذر ${B('O(log log n)')}، والمجموع المتزايد ${B('O(√n)')}.`, `ضرب المصفوفات: الوقت ${B('2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1')} والمساحة ${B('3n<sup>2</sup> + 4')}.`, 'زيادة أبطأ يعني algorithm أسرع.', 'المساحة: حجم كل array و 1 لكل متغير.'
          ] : [
            'The loop line costs one more than its body: the last test is false.', 'i&lt;n: End - Start + 1. The equal sign adds 1.', 'Nested: multiply. Consecutive: add.', 'j up to i: the body runs n(n + 1)/2 times.', 'Add: O(n). Multiply or divide: O(log n). Power or root: O(log log n). Growing sum: O(√n).', 'Matrix multiply: time 2n<sup>3</sup> + 3n<sup>2</sup> + 2n + 1, space 3n<sup>2</sup> + 4.', 'Slower growth = faster algorithm.', 'Space: the size of each array, 1 for each simple variable.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${X('f(you) = done', 'خلصت العد')}</${H1}>
            <${P}>${t('You counted every line. Now let the quiz count you.', 'عديت كل السطور. دلوقتي الكويز يعد لك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [2], t: Date.now() } }}>${t('Take the Lecture 2 quiz', 'حل كويز المحاضرة 2')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 2, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 2, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
