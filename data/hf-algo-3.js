// Head First chapter for Analysis of Algorithms Lecture 3 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Divide and conquer, recurrences from code, recursion trees, backward substitution, both master theorems with the 17 examples, Sheet 3 and the May 2026 final, factorial, and the Sheet 1 recursion problems.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo3')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo3';
    s.textContent = `
.hfb .hf-algo3-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo3-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo3-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo3-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo3-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo3-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo3-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-algo3-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-algo3-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-algo3-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-algo3-two p{ line-height:1.52; }
.hfb .hf-algo3-u{ margin:0; direction:ltr; text-align:left; font:700 14px/1.55 var(--body); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-algo3-u b{ color:var(--hf-k); } .hfb .hf-algo3-u sup, .hfb .hf-algo3-u sub{ line-height:0; }
.hfb .hf-algo3-en{ margin:0 0 5px; font-size:14px; line-height:1.36; color:var(--ink); direction:ltr; text-align:left; }
.hfb .hf-algo3-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:36px; } .hf-ar .hf-algo3-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.55; direction:rtl; text-align:right; }
.hfb .hf-algo3-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-algo3-ch{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algo3-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:32px; padding:3px 2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algo3-ch button.ok{ border-color:var(--ok); box-shadow:0 0 0 1.5px var(--ok); } .hfb .hf-algo3-ch button.no{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-algo3-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); }
.hfb .hf-algo3-big{ margin:0; text-align:center; direction:ltr; font:800 18px/1.4 var(--body); color:var(--ink); }
.hfb .hf-algo3-mm{ display:grid; gap:5px; direction:ltr; } .hfb .hf-algo3-mm > div{ display:grid; gap:4px; }
.hfb .hf-algo3-mm span{ min-width:0; height:36px; display:grid; place-items:center; text-align:center; font:700 13px/1.15 var(--body); border:1.5px solid var(--faint); border-radius:6px; color:var(--ink); background:var(--paper); } .hfb .hf-algo3-mm span.ok{ border-color:var(--ok); background:color-mix(in srgb, var(--ok) 12%, var(--paper)); } .hfb .hf-algo3-mm span.off{ opacity:.18; }
.hfb .hf-algo3-ways{ direction:ltr; display:flex; flex-wrap:wrap; gap:4px; height:108px; align-content:flex-start; } .hfb .hf-algo3-ways span{ font:600 13px/1 var(--mono); padding:4px 5px; border:1.5px solid var(--faint); border-radius:5px; color:var(--ink); }
`;
    document.head.appendChild(s);
  }
  const L2 = s => `<bdi dir="ltr">${s}</bdi>`;
  const Chips = ({ items, on, pick, cols }) => html`<div className="hf-algo3-ch" style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;

  // the slides' master theorem for T(n) = aT(n/b) + n^k log^p n
  const pw = e => e === 0 ? '' : e === 1 ? 'n' : `n<sup>${e}</sup>`, lgp = p => p === 1 ? 'log n' : `log<sup>${p}</sup> n`;
  const fn = (k, p) => { const N = pw(k); return !p ? N || '1' : p > 0 ? (N ? N + ' ' : '') + lgp(p) : (N || '1') + '/' + lgp(-p); };
  function master(a, b, k, p) { const x = Math.log(a) / Math.log(b), L = Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : x, c = L > k ? 1 : L === k ? 2 : 3;
    return { L, c, O: `O(${c === 1 ? pw(L) : c === 2 ? (p > -1 ? fn(k, p + 1) : p === -1 ? (pw(k) + ' log log n').trim() : pw(k) || '1') : p >= 0 ? fn(k, p) : pw(k)})` }; }
  // the 17 examples of the slides: [a, b, k, p, own way of writing f(n)]
  const EX = [[2, 2, 0, 0], [4, 2, 0, 0], [4, 2, 1, 0], [8, 2, 2, 0], [16, 2, 2, 0], [1, 2, 0, 0], [2, 2, 1, 0], [2, 2, 1, 1], [4, 2, 2, 0], [4, 2, 2, 2, '(n log n)<sup>2</sup>'], [2, 2, 1, -1], [2, 2, 1, -2], [1, 2, 1, 0], [2, 2, 2, 0], [2, 2, 2, 1], [4, 2, 3, 2], [2, 2, 2, -1]];
  const rec = ([a, b, k, p, own]) => `${a > 1 ? a : ''}T(n/${b}) + ${own || fn(k, p)}`;

  // name the case of all 17 examples, in mixed order
  const ORD = [6, 0, 12, 9, 3, 16, 10, 1, 14, 5, 2, 11, 13, 7, 4, 15, 8];
  function Cases() {
    const ar = useAr(), [k, setK] = H.K.useSlot('cases:k', 0), [pick, setPick] = H.K.useSlot('cases', {}), x = EX[ORD[k]], m = master(...x), p = pick[k], right = ORD.filter((e, j) => pick[j] === master(...EX[e]).c - 1).length;
    const sg = m.c === 1 ? '&gt;' : m.c === 2 ? '=' : '&lt;', line = L2(`log<sub>${x[1]}</sub> ${x[0]} = ${m.L} ${sg} k = ${x[2]}, p = ${x[3]}`);
    return html`<div className="hf-algo3-game hf-in"><${Chips} cols=${9} items=${ORD.map((e, j) => pick[j] == null ? j + 1 : pick[j] === master(...EX[e]).c - 1 ? '✓' : '✗')} on=${k} pick=${setK} />
      <p className="hf-algo3-big">${T('T(n) = ' + rec(x))}</p>
      <div className="hf-algo3-ch" style=${{ gridTemplateColumns: 'repeat(3, minmax(0,1fr))' }}>${[0, 1, 2].map(j => html`<button key=${j} className=${p == null ? '' : j === m.c - 1 ? 'ok' : j === p ? 'no' : ''} aria-pressed=${String(p === j)} onClick=${() => p == null && setPick(Object.assign({}, pick, { [k]: j }))}>Case ${j + 1}</button>`)}</div>
      <p className="hf-algo3-cap" style=${{ minHeight: '62px' }}>${T(p == null ? (ar ? 'اختار الحالة، وقول الـ Big O قبل ما تدوس.' : 'Pick the case, and say the Big O before you tap.') : ar ? `${p === m.c - 1 ? 'صح!' : 'مش دي.'} الحسبة: ${line}، يبقى ${L2(`<b>${m.O}</b>`)}.` : `${p === m.c - 1 ? 'Right.' : 'Not that one.'} ${line}, so <b>${m.O}</b>.`)}</p>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setK((k + 1) % ORD.length)}>${ar ? 'اللي بعده' : 'Next one'}</button>${Object.keys(pick).length > 0 && html`<span className="hf-score"><bdi dir="ltr">${right} / ${ORD.length}</bdi></span><button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button>`}</div></div>`;
  }

  // max and min by divide and conquer: 3 levels down, 3 levels of combining back
  const MM = [7, 3, 9, 1, 8, 2, 6, 4];
  function MaxMin() {
    const ar = useAr(), [i, setI] = H.K.useSlot('maxmin', 0), rows = [1, 2, 4, 8].map(c => Array.from({ length: c }, (_, j) => MM.slice(j * 8 / c, (j + 1) * 8 / c))), up = i - 3;
    const cmp = up <= 0 ? 0 : [4, 6, 7][up - 1] * 2;
    const cap = i === 0 ? ['Eight numbers. Find the biggest and the smallest.', 'عندنا 8 أرقام. عايزين أكبر واحد وأصغر واحد.'] : i < 3 ? ['<b>Divide:</b> cut every piece in two halves.', 'خطوة <b>Divide</b>: اقسم كل جزء نصين.'] : i === 3 ? ['One number left: the <b>base case</b>. It is its own max and its own min.', 'فضل رقم واحد: ده الـ <b>base case</b>. هو نفسه الأكبر والأصغر.'] : i < 6 ? [`<b>Combine:</b> compare the two maxima and the two minima (max | min). Comparisons so far: ${cmp}.`, `خطوة <b>Combine</b>: قارن الأكبرين ببعض والأصغرين ببعض ${L2('(max | min)')}. عدد المقارنات لحد هنا ${cmp}.`] : [`Done: max ${Math.max(...MM)}, min ${Math.min(...MM)}, with ${cmp} comparisons.`, `خلصنا: الأكبر ${Math.max(...MM)} والأصغر ${Math.min(...MM)}، بـ ${cmp} مقارنة.`];
    return html`<div className="hf-algo3-game hf-in"><div className="hf-algo3-mm">${rows.map((r, d) => html`<div key=${d} style=${{ gridTemplateColumns: `repeat(${r.length}, minmax(0,1fr))` }}>${r.map((q, j) => { const done = i >= 3 && 3 - d <= up; return html`<span key=${j} className=${d > i ? 'off' : done ? 'ok' : ''}>${d === 3 ? q[0] : done ? html`<span style=${{ all: 'unset' }}>${d === 2 ? html`${Math.max(...q)} | ${Math.min(...q)}` : `max ${Math.max(...q)}, min ${Math.min(...q)}`}</span>` : q.join(' ')}</span>`; })}</div>`)}</div>
      <p className="hf-algo3-cap" style=${{ minHeight: '56px' }}>${T(ar ? cap[1] : cap[0])}</p>
      <div className="hf-row"><button className="hf-btn" disabled=${i === 0} onClick=${() => setI(i - 1)}>${ar ? 'ارجع' : 'Back'}</button><button className="hf-btn solid" disabled=${i === 6} onClick=${() => setI(i + 1)}>${ar ? 'كمّل' : 'Next'}</button></div></div>`;
  }

  // calls of the radix k strings function: 1 + k + ... + k^n
  function Radix() {
    const ar = useAr(), [k, setK] = H.K.useSlot('radix:k', 3), [n, setN] = H.K.useSlot('radix:n', 3), t = Array.from({ length: n + 1 }, (_, j) => k ** j), sum = t.reduce((a, b) => a + b, 0);
    return html`<div className="hf-algo3-game hf-in"><${Chips} items=${['k = 2', 'k = 3', 'k = 4']} on=${k - 2} pick=${j => setK(j + 2)} /><${Chips} items=${['n = 2', 'n = 3', 'n = 4']} on=${n - 2} pick=${j => setN(j + 2)} />
      <p className="hf-algo3-big">${t.join(' + ')} = ${sum}</p>
      <p className="hf-algo3-cap">${T(ar ? `عدد النداءات ${sum}، منهم ${t[n]} بيطبعوا، من ${L2('0'.repeat(n))} لحد ${L2(String(k - 1).repeat(n))}.` : `${sum} calls, and ${t[n]} of them print: from ${'0'.repeat(n)} to ${String(k - 1).repeat(n)}.`)}</p></div>`;
  }

  // take or skip: build an increasing subsequence with your finger
  const LA = [12, 24, 9, 35, 21, 50, 41, 62, 82];
  const lis = (a, i, last) => i === a.length ? 0 : Math.max(lis(a, i + 1, last), last === -1 || a[i] > a[last] ? 1 + lis(a, i + 1, i) : 0);
  function Lis() {
    const ar = useAr(), [on, setOn] = H.K.useSlot('lis', []), q = LA.filter((_, i) => on.includes(i)), inc = q.every((x, i) => !i || x > q[i - 1]), best = lis(LA, 0, -1);
    const cap = !q.length ? ['Tap a number to <b>take</b> it. The others are skipped.', 'دوس على رقم عشان <b>تاخده</b>. الباقي بيتساب.'] : !inc ? [`${q.join(', ')} is <b>not increasing</b>. Drop one.`, `الترتيب ${L2(q.join(', '))} <b>مش تصاعدي</b>. شيل واحد.`] : q.length === best ? [`${q.join(', ')}: length <b>${best}</b>, the longest possible.`, `عندك ${L2(q.join(', '))} بطول <b>${best}</b>، وده أطول حاجة ممكنة.`] : [`${q.join(', ')}: increasing, length ${q.length}. A longer one exists.`, `عندك ${L2(q.join(', '))} تصاعدي بطول ${q.length}. وفيه أطول.`];
    return html`<div className="hf-algo3-game hf-in"><div className="hf-algo3-ch" style=${{ gridTemplateColumns: 'repeat(9, minmax(0,1fr))' }}>${LA.map((x, i) => html`<button key=${i} className=${on.includes(i) ? 'on' : ''} aria-pressed=${String(on.includes(i))} onClick=${() => setOn(on.includes(i) ? on.filter(j => j !== i) : on.concat(i))}>${x}</button>`)}</div>
      <p className="hf-algo3-cap" style=${{ minHeight: '44px' }}>${T(ar ? cap[1] : cap[0])}</p></div>`;
  }

  // the staircase: every way is listed by the recursion itself
  const hops = n => n < 0 ? [] : n === 0 ? [[]] : [1, 2, 3].flatMap(h => hops(n - h).map(w => [h, ...w]));
  function Stairs() {
    const ar = useAr(), [n, setN] = H.K.useSlot('stairs', 3), W = hops(n), c = m => hops(m).length;
    return html`<div className="hf-algo3-game hf-in"><${Chips} items=${['1', '2', '3', '4', '5']} on=${n - 1} pick=${j => setN(j + 1)} />
      <div className="hf-algo3-ways">${W.map((w, j) => html`<span key=${j}>${w.join('+')}</span>`)}</div>
      <p className="hf-algo3-cap">${T(ar ? `عدد الطرق لـ ${n}:<span class="ltr">${c(n - 1)} + ${c(n - 2)} + ${c(n - 3)} = <b>${W.length}</b></span>` : `ways(${n}) = ways(${n - 1}) + ways(${n - 2}) + ways(${n - 3}) = ${c(n - 1)} + ${c(n - 2)} + ${c(n - 3)} = <b>${W.length}</b>`)}</p></div>`;
  }

  H.chapters.algo[3] = {
    title: 'Recursion, Divide and Conquer, Master Theorem', kicker: 'Chapter 3', run: 'divide, conquer, recur',
    ar: { title: 'الـ Recursion والـ Divide and Conquer والـ Master Theorem', kicker: 'الفصل 3', run: 'اقسم وحل واجمع' },
    pages(K, kit) {
      const { H1, H2, P, Hand, Def, Box, Dumb, Bullets, Talk, Interview, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      // the costs beside a code line are formulas: keep them left to right on the Arabic page
      const Code = ({ lines }) => html`<${K.Code} lines=${lines.map(l => Array.isArray(l) ? [l[0], html`<bdi dir="ltr">${l[1]}</bdi>`] : l)} />`;
      const lec = kit.course.lectures.find(l => l.n === 3), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[3]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src) and our practice questions (without), found by a piece of their text
      const ask = (id, re, src) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src === src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const mq = (id, re) => ask(id, re, true), pq = (id, re) => ask(id, re, false);
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const PT = t('Practice questions', 'أسئلة تدريب');
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-algo3-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-algo3-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-algo3-u hf-in">${T(s.join('<br>'))}</p>`;
      const En = s => html`<p className="hf-algo3-en">${T(s)}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`), PQ = m => html`<${Box} kind="exam" title=${PT}>${m}</${Box}>`;
      const exTable = (from, to) => html`<${TB} ltr=${true} head=${true} cols="1.75fr .5fr .4fr .4fr 1.35fr" rows=${[['T(n)', 'log', 'k', 'p', 'Big O'], ...EX.slice(from, to).map(x => { const m = master(...x); return [rec(x), String(m.L), String(x[2]), String(x[3]), '<b>' + m.O + '</b>']; })]} />`;
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You must count the people in a full stadium. You are allowed to ask only two friends. Each friend may ask two friends. How fast can it go?', 'مطلوب منك تعد الناس في استاد مليان. مسموحلك تكلم اتنين صحابك بس، وكل واحد فيهم يكلم اتنين. هتخلصوا بسرعة قد إيه؟')}</${Box}>
          ${S('That is this chapter: give a smaller copy of the problem to a copy of yourself, then add up the bill.', 'هو ده الفصل كله: ادي نسخة أصغر من المشكلة لنسخة منك، وفي الآخر احسب الفاتورة.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Keep paper near you.</b> The substitutions must pass through your hand.', '<b>خلي ورقة جنبك.</b> التعويض لازم يتكتب بإيدك.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدات، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('log n here means log base 2', 'كل log هنا أساسها 2')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">3</span><span className="t">${A ? html`الفصل التالت<br/>الـ Recursion` : html`Chapter three<br/>Recursion`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Call Yourself Later', 'نادي على نفسك')}</${H1}></div>
          <${Talk} who="dev">${X('This function calls itself. How do I count its steps? There is no loop!', 'الـ function دي بتنادي نفسها. أعد خطواتها إزاي؟ مفيش loop أصلا!')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Write its time by means of its own time on a smaller input. That equation is a <b>recurrence</b>.', 'اكتب وقتها بدلالة وقتها هي نفسها على حجم أصغر. المعادلة دي اسمها <b>recurrence</b>.')}</${Talk}>
          <${P}>${X('You will write recurrences from code and from words, solve them in three ways, and meet one theorem that answers most of them in four lines.', 'هتكتب المعادلة من الكود ومن الكلام، وتحلها بتلات طرق، وتقابل نظرية بتجاوب أغلبها في 4 سطور.')}</${P}>`),

        page(html`
          <${H1}>${t('Divide and conquer', 'فرّق تسد')}</${H1}>
          <${Def}>${X('<b>Divide and conquer</b> is a <b>general algorithm design paradigm</b>.', 'الـ <b>divide and conquer</b> طريقة عامة لتصميم الـ algorithms (<b>general algorithm design paradigm</b>).')}</${Def}>
          <${TB} cols="auto 1fr" rows=${A ? [['Divide', 'نقسم البيانات S لجزئين أو أكتر <b>منفصلين</b> (disjoint): S1 و S2 وهكذا'], ['Conquer', 'نحل الأجزاء الصغيرة <b>بالـ recursion</b>'], ['Combine', 'نجمع حلول الأجزاء في حل واحد لـ S']] : [['Divide', 'divide the input data S in two or more <b>disjoint subsets</b> S1, S2, …'], ['Conquer', 'solve the subproblems <b>recursively</b>'], ['Combine', 'combine the solutions for S1, S2, … into a solution for S']]} />
          <${UL} items=${A ? ['نقطة الوقوف (الـ <b>base case</b>) هي مشاكل <b>حجمها ثابت</b>، بتتحل على طول من غير نداء جديد.', 'التحليل بيتعمل بـ <b>recurrence equations</b>: بتدينا <bdi dir="ltr">T(n)</bdi> عن طريق T بحجم أصغر.'] : ['The <b>base case</b> for the recursion are subproblems of <b>constant size</b>, solved directly without another call.', 'Analysis can be done using <b>recurrence equations</b>: they give T(n) by means of T of a smaller size.']} />
          <${Grow} />
          <${Hand}>${t('no base case = it never stops', 'من غير base case مش هتقف أبدا')}</${Hand}>`, t('Divide and conquer', 'الـ divide and conquer')),

        page(html`
          <${H2}>${t('Five famous customers', 'خمس تطبيقات مشهورين')}</${H2}>
          <${UL} items=${A ? ['البحث: <b>Binary Search</b>', 'الترتيب: <b>Merge Sort</b>', 'الترتيب برضه: <b>Quick Sort</b>', 'أكبر وأصغر رقم: <b>Finding Max. and Min.</b>', 'ضرب المصفوفات: <b>Strassen\'s Matrix Multiplication</b>'] : ['<b>Binary Search</b>', '<b>Merge Sort</b>', '<b>Quick Sort</b>', '<b>Finding Max. and Min.</b>', "<b>Strassen's Matrix Multiplication</b>"]} />
          <${Two} a=${[t('Ordinary', 'العادية'), t('Three nested loops: O(n<sup>3</sup>).', 'تلاتة loops جوه بعض: ' + L2('O(n<sup>3</sup>)') + '.')]} b=${['Strassen', t('Four blocks a matrix, 7 half-size multiplications ‡.', 'كل matrix أربع أجزاء، و 7 عمليات ضرب بنص الحجم ‡.')]} />
          ${U('T(n) = 7T(n/2) + n<sup>2</sup>', 'log<sub>2</sub> 7 ≈ 2.81 &gt; 2: <b>O(n<sup>2.81</sup>)</b> ‡')}
          <${Grow} />
          <${Hand}>${t('7 instead of 8: that is the whole trick', 'السر كله إنها 7 بدل 8')}</${Hand}>`, t('Applications', 'التطبيقات')),
        page(html`${Q(mq('strassen', /^Strassen's matrix/))}${PQ(pq('combine', /^In divide and conquer, the step Combine/))}`),

        page(html`
          <${H2}>${t('Max and min, by halves', 'الأكبر والأصغر بالتقسيم')}</${H2}>
          <${MaxMin} />
          ${S('Two halves, and 2 comparisons to combine ‡:', 'نصين، ومقارنتين عشان نجمع ‡:')}
          ${U('T(n) = 2T(n/2) + 2 = <b>O(n)</b>')}`, t('Finding max and min', 'أكبر وأصغر رقم')),

        page(html`
          <${H1}>${t('Four reasons to love it', 'أربع مميزات')}</${H1}>
          <${TB} cols="122px 1fr" rows=${A ? [['مشاكل صعبة', 'أداة لحل المشاكل الصعبة زي لغز <b>Tower of Hanoi</b>: نكسر المشكلة، نحل كل جزء لوحده، ونجمع'], ['الكفاءة', 'بتساعد نكتشف algorithms سريعة، وهي أساس الـ <b>Quick Sort</b> والـ <b>Merge Sort</b>'], ['التوازي', 'على أجهزة <b>multi-processor</b> بذاكرة مشتركة: كل جزء على processor، ومش لازم نخطط لنقل البيانات من الأول'], ['الذاكرة', 'الأجزاء الصغيرة بتتحل جوه الـ <b>cache</b> من غير الـ main memory الأبطأ']] : [['Solving difficult problems', 'a tool for conceptually difficult problems, e.g. the <b>Tower of Hanoi</b>: break it, solve the parts, combine'], ['Algorithm efficiency', 'helps discover efficient algorithms: the key to <b>Quick Sort</b> and <b>Merge Sort</b>'], ['Parallelism', '<b>multi-processor</b> machines with shared memory: distinct sub-problems run on different processors, no communication planned in advance'], ['Memory access', 'small subproblems are solved in the <b>cache</b>, without the slower main memory']]} />
          ${S('The slide calls any algorithm that uses cache efficiently <b>cache oblivious</b>. Precisely: it does so <b>without knowing the cache size</b> ‡.', 'السلايد بتسمي أي algorithm بيستغل الـ cache كويس <b>cache oblivious</b>. والأدق: بيستغلها <b>من غير ما يعرف حجمها</b> ‡.')}`, t('Advantages', 'المميزات')),

        page(html`
          <${H1}>${t('Four reasons to worry', 'أربع عيوب')}</${H1}>
          <${TB} cols="122px 1fr" rows=${A ? [['Overhead', 'التقسيم والتجميع بياخدوا وقت وموارد زيادة. بيبان مع المشاكل الصغيرة أو السهلة أصلا'], ['Complexity', 'الحل كله ممكن يتعقد، خصوصا لو الأجزاء <b>معتمدة على بعض</b> ولازم ترتيب معين'], ['صعوبة التنفيذ', 'فيه مشاكل صعب تتقسم، أو محتاجة algorithm معقد عشان تتقسم'], ['حدود الذاكرة', 'مع البيانات الكبيرة، تخزين <b>النتايج المؤقتة</b> بتاعة الأجزاء ممكن يبقى هو المشكلة']] : [['Overhead', 'dividing and combining need additional time and resources; significant for small or simple problems'], ['Complexity', 'the overall solution can get more complex, particularly when subproblems are <b>interdependent</b> and need a specific order'], ['Difficulty of implementation', 'some problems are difficult to divide, or need a complex algorithm to do so'], ['Memory limitations', 'with large data sets, storing the <b>intermediate results</b> can become a limiting factor']]} />
          <${Grow} />
          <${Talk} who="mem">${X('Every waiting call sits on me. Remember that when you recurse.', 'كل نداء مستني قاعد عليا أنا. افتكر ده وانت بتعمل recursion.')}</${Talk}>`, t('Disadvantages', 'العيوب')),

        page(html`
          <${H2}>${t('Love it or worry?', 'ميزة ولا عيب؟')}</${H2}>
          <${Sort} id="advdis" bins=${A ? [['+', 'ميزة'], ['-', 'عيب']] : [['+', 'Advantage'], ['-', 'Disadvantage']]} items=${A ? [['كل جزء ممكن يشتغل على processor لوحده', 0], ['التجميع بياخد وقت زيادة', 1], ['الأجزاء الصغيرة بتدخل في الـ cache', 0], ['الأجزاء معتمدة على بعض', 1], ['لغز Tower of Hanoi بقى مفهوم', 0], ['تخزين النتايج المؤقتة', 1], ['هي أساس الـ Quick Sort', 0]] : [['Sub-problems run on different processors', 0], ['Combining needs additional time', 1], ['Small subproblems fit in the cache', 0], ['Subproblems are interdependent', 1], ['Tower of Hanoi becomes manageable', 0], ['Storing intermediate results', 1], ['It is the key to Quick Sort', 0]]} />
          <${Grow} />
          <${Hand} arrow="up">${t('"give the advantages": write all four', 'لو قال اذكر المميزات اكتب الأربعة')}</${Hand}>`),
        page(html`
          <${H1}>${t('From code to equation', 'من الكود للمعادلة')}</${H1}>
          ${S('Put the cost beside every line. A simple statement is 1, a loop is its count, a call Test(n-1) is T(n-1). Add them.', 'اكتب التكلفة جنب كل سطر. الأمر العادي بواحد، والـ loop بعدد لفاتها، والنداء <code>Test(n-1)</code> بـ <bdi dir="ltr">T(n-1)</bdi>. واجمعهم.')}
          <${Code} lines=${[['Algorithm Test(n)', 'T(n)'], '{', '  if n > 0 then', '  {', ['    Print n;', '1'], ['    Test(n-1);', 'T(n-1)'], '  }', '}']} />
          ${U('T(n) = 1, when n = 0', '<b>T(n) = T(n-1) + 1</b>, when n &gt; 0')}
          ${S('The case with no call gives the <b>initial condition</b>.', 'الحالة اللي مفيهاش نداء هي <b>الشرط الابتدائي</b>.')}
          <${Grow} />
          <${Hand}>${t('this is Example 1', 'ده المثال الأول')}</${Hand}>`, t('Example 1', 'المثال الأول')),

        page(html`
          <${H2}>${t('Three ways to solve it', 'تلات طرق للحل')}</${H2}>
          <${UL} items=${A ? ['نرسم: الـ <b>recursion tree</b>', 'نعوض لورا: الـ <b>backward substitution</b>', 'نستخدم القاعدة: الـ <b>master theorem</b>'] : ['<b>Recursion tree</b>', '<b>Backward substitution</b>', '<b>Master theorem</b>']} />
          <${H2}>${t('Way 1: the tree, n = 3', 'الطريقة الأولى: الشجرة')}</${H2}>
          ${U('Test(3) prints 3, calls Test(2)', 'Test(2) prints 2, calls Test(1)', 'Test(1) prints 1, calls Test(0)', 'Test(0) stops ✗')}
          ${S('Number of calls = 4 = <b>n + 1</b>, so f(n) = <b>O(n)</b>.', 'مع <bdi dir="ltr">n = 3</bdi> عدد النداءات 4 يعني <bdi dir="ltr"><b>n + 1</b></bdi>، يبقى <bdi dir="ltr"><b>O(n)</b></bdi>.')}
          <${Grow} />
          <${Talk} who="dev">${X('Test(0) prints nothing, but it is still a call. I count it.', 'النداء الأخير مبيطبعش حاجة، بس هو برضه نداء. هعده.')}</${Talk}>`, t('Three methods', 'التلات طرق')),

        page(html`
          <${H2}>${t('Way 2: backward substitution', 'الطريقة التانية: التعويض لورا')}</${H2}>
          ${S('Replace T by its own equation, until you see a pattern.', 'شيل T وحط مكانها معادلتها، لحد ما النمط يظهر.')}
          ${U('T(n) = T(n-1) + 1', 'T(n) = [T(n-2) + 1] + 1 = T(n-2) + 2', 'T(n) = [T(n-3) + 1] + 2 = T(n-3) + 3', '… continue for k times', '<b>T(n) = T(n-k) + k</b> &nbsp; (1)', 'Assume n - k = 0, so k = n', 'T(n) = T(0) + n, with T(0) = 0', '<b>T(n) = n, O(n)</b>')}
          <${Box} kind="watch">${S('The slides use T(0) = 1 in the definition and T(0) = 0 here. With 1 you get n + 1, the number of calls. The Big O is O(n) in both ‡.', 'السلايد كتبت <bdi dir="ltr">T(0) = 1</bdi> في التعريف و <bdi dir="ltr">T(0) = 0</bdi> هنا. مع الواحد الناتج <bdi dir="ltr">n + 1</bdi> وهو عدد النداءات. والـ Big O واحدة ‡.')}</${Box}>`, t('Backward substitution', 'التعويض لورا')),
        page(fig('al-3-subst', 'All four examples, one replacement at a time', 'الأمثلة الأربعة، تعويضة تعويضة')),

        page(html`
          <${H1}>${t('Example 2: a loop inside', 'المثال التاني: جواه loop')}</${H1}>
          <${Code} lines=${[['Algorithm Test(n)', 'T(n)'], '{', ['  if n > 0 then', '1'], '  {', ['    for (i=1; i<n; i=i+1)', 'n+1'], ['      print n;', 'n'], ['    Test(n-1);', 'T(n-1)'], '  }', '}']} />
          ${U('T(n) = 1, when n = 0', '<b>T(n) = T(n-1) + 2n + 2</b>, when n &gt; 0')}
          <${Box} kind="watch">${S('The counts n+1 and n fit <code>i &lt;= n</code>. With <code>i &lt; n</code> as printed they are n and n-1, and the sum is T(n-1) + 2n. Same Big O ‡.', 'الأعداد دي تمشي مع <code>i &lt;= n</code>. بالشرط المكتوب <code>i &lt; n</code> تبقى n و <bdi dir="ltr">n-1</bdi>، والمجموع <bdi dir="ltr">T(n-1) + 2n</bdi>. ونفس الـ Big O ‡.')}</${Box}>`, t('Example 2', 'المثال التاني')),
        page(html`
          <${H2}>${t('Tree and substitution', 'الشجرة والتعويض')}</${H2}>
          ${S('<b>Tree:</b> n work, then n-1, … down to 1, then T(0) stops.', '<b>الشجرة:</b> شغل n وبعده <bdi dir="ltr">n-1</bdi> لحد 1، وبعدين <bdi dir="ltr">T(0)</bdi> بتقف.')}
          ${U('1 + 2 + … + n = n(n+1)/2 = <b>O(n<sup>2</sup>)</b>')}
          ${S('<b>Substitution:</b>', '<b>التعويض:</b>')}
          ${U('T(n) = [T(n-2) + 2(n-1) + 2] + 2n + 2', '&nbsp; = T(n-2) + 4n + 2', 'T(n) = [T(n-3) + 2(n-2) + 2] + 4n + 2', '&nbsp; = T(n-3) + 6n', '<b>T(n) = T(n-k) + 2kn + C</b> &nbsp; (1)', 'k = n, T(0) = 1: 2n<sup>2</sup> + C + 1', '<b>O(n<sup>2</sup>)</b>')}
          ${S(`<b>Exactly</b> ‡: C is not a constant, it is k(3-k), so T(n) = <b>n<sup>2</sup> + 3n + 1</b>. ${[1, 2, 3].map(n => `T(${n}) = ${n * n + 3 * n + 1}`).join(', ')}.`, `<b>القيمة المضبوطة</b> ‡: الـ C مش ثابت، دي <bdi dir="ltr">k(3-k)</bdi>، يبقى <bdi dir="ltr"><b>T(n) = n<sup>2</sup> + 3n + 1</b></bdi>. جرب:<span class="ltr">${[1, 2, 3].map(n => `T(${n}) = ${n * n + 3 * n + 1}`).join(', ')}</span>`)}
          ${S('The slide calls the tree sum "number of calls". It is the <b>work</b>; the calls are n + 1 ‡.', 'السلايد سمت المجموع ده عدد النداءات. هو <b>الشغل</b>، أما النداءات فهي <bdi dir="ltr">n + 1</bdi> ‡.')}`),
        page(html`
          <${H1}>${t('Example 3: i doubles', 'المثال التالت: i بتتضاعف')}</${H1}>
          <${Code} lines=${['Algorithm Test(n)', '{', ['  if n > 0 then', '1'], '  {', ['    for (i=1; i<n; i=i*2)', 'log n'], ['      print n;', 'log n'], ['    Test(n-1);', 'T(n-1)'], '  }', '}']} />
          ${U('T(n) = 1, when n = 0', '<b>T(n) = T(n-1) + log<sub>2</sub> n + 1</b>, n &gt; 0')}
          ${S('Counting both loop lines gives 2 log n + 1: the same Big O ‡.', 'لو حسبت سطرين الـ loop تبقى <bdi dir="ltr">2 log n + 1</bdi>، ونفس الـ Big O ‡.')}
          ${S('<b>Tree:</b> the levels cost log n, log(n-1), …, log 2, log 1:', '<b>الشجرة:</b> كل مستوى شغله log حجمه، واجمعهم:')}
          ${U('log 1 + log 2 + … + log n = <b>log(n!)</b>', '<b>O(n log n)</b>')}`, t('Example 3', 'المثال التالت')),
        page(html`
          <${H2}>${t('Example 3 by substitution', 'المثال التالت بالتعويض')}</${H2}>
          ${U('T(n) = [T(n-2) + log(n-1) + 1] + log n + 1', '&nbsp; = T(n-2) + log n + log(n-1) + 2', '&nbsp; = T(n-3) + log n + log(n-1)', '&nbsp; &nbsp; &nbsp; + log(n-2) + 3', '… k times, then k = n', 'T(n) = T(0) + log(n!) + n', '<b>O(n log n)</b>')}
          ${S('<b>Why?</b> n terms, each at most log n ‡. For n = 8 the sum is 15.3 and 8 · log<sub>2</sub> 8 = 24.', '<b>ليه؟</b> عندنا n حد، وكل واحد أقصاه <bdi dir="ltr">log n</bdi> ‡. مع 8 المجموع <bdi dir="ltr">15.3</bdi> والحد الأقصى <bdi dir="ltr">8 · 3 = 24</bdi>.')}
          <${Box} kind="watch">${S('Slips on the slide ‡: it writes log(n-3) for log(n-2), and log(n!) = log(n log n). The right fact: log(n!) <b>is O(n log n)</b>.', 'غلطات في السلايد ‡: كتبت <bdi dir="ltr">log(n-3)</bdi> بدل <bdi dir="ltr">log(n-2)</bdi>، وكتبت <bdi dir="ltr">log(n!) = log(n log n)</bdi>. والصح إن <bdi dir="ltr">log(n!)</bdi> هي <bdi dir="ltr"><b>O(n log n)</b></bdi>.')}</${Box}>`),

        page(html`
          <${H1}>${t('Example 4: two calls', 'المثال الرابع: نداءين')}</${H1}>
          <${Code} lines=${['Algorithm Test(n)', '{', '  if n > 0 then', '  {', ['    print n;', '1'], ['    test(n-1);', 'T(n-1)'], ['    test(n-1);', 'T(n-1)'], '  }', '}']} />
          ${U('T(n) = 1, when n = 0', '<b>T(n) = 2T(n-1) + 1</b>, when n &gt; 0')}
          ${S('<b>Tree:</b> each level has twice the calls of the one above.', '<b>الشجرة:</b> كل مستوى فيه ضعف نداءات اللي فوقه.')}
          ${U('2<sup>0</sup> + 2<sup>1</sup> + 2<sup>2</sup> + … + 2<sup>k</sup> = 2<sup>k+1</sup> - 1', 'k = n: <b>2<sup>n+1</sup> - 1 = O(2<sup>n</sup>)</b>')}
          <${Grow} />
          <${Hand} red=${true}>${t('one extra line, and the time explodes', 'سطر واحد زيادة والوقت انفجر')}</${Hand}>`, t('Example 4', 'المثال الرابع')),
        page(html`
          <${H2}>${t('Powers of two, by hand', 'قوى الاتنين بإيدك')}</${H2}>
          ${S('The slide\'s hint, the geometric series:', 'مساعدة السلايد، المتوالية الهندسية:')}
          ${U("<span class=\"mw mw-d\"><math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mi>a</mi><mo>+</mo><mi>a</mi><mi>r</mi><mo>+</mo><mi>a</mi><msup><mi>r</mi><mn class=\"tml-sml-pad\">2</mn></msup><mo>+</mo><mi>⋯</mi><mo>+</mo><mi>a</mi><msup><mi>r</mi><mi class=\"tml-sml-pad\">k</mi></msup></mstyle></math> <math><mstyle scriptlevel=\"0\" displaystyle=\"true\"><mrow></mrow><mo>=</mo><mfrac><mrow><mi>a</mi><mrow><mo fence=\"true\" form=\"prefix\" stretchy=\"false\">(</mo><msup><mi>r</mi><mrow class=\"tml-sml-pad\"><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msup><mo>−</mo><mn>1</mn><mo fence=\"true\" form=\"postfix\" stretchy=\"false\">)</mo></mrow></mrow><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></mfrac></mstyle></math></span>")}
          ${U('T(n) = 2[2T(n-2) + 1] + 1 = 2<sup>2</sup>T(n-2) + 2 + 1', '&nbsp; = 2<sup>3</sup>T(n-3) + 2<sup>2</sup> + 2 + 1', '… k times', '<b>T(n) = 2<sup>k</sup>T(n-k) + 2<sup>k</sup> - 1</b> &nbsp; (1)', 'k = n, T(0) = 1: 2<sup>n</sup> + 2<sup>n</sup> - 1', '<b>T(n) = 2<sup>n+1</sup> - 1, O(2<sup>n</sup>)</b>')}
          ${S(`<b>Check:</b> T(1) to T(4) = ${[1, 2, 3, 4].map(n => 2 ** (n + 1) - 1).join(', ')}.`, `<b>جرب:</b> من <bdi dir="ltr">T(1)</bdi> لحد <bdi dir="ltr">T(4)</bdi> القيم <bdi dir="ltr">${[1, 2, 3, 4].map(n => 2 ** (n + 1) - 1).join(', ')}</bdi>.`)}
          ${S('Slips on the slides ‡: the tree labels the second child T(n-2) (both are T(n-1)), and step 3 prints 2<sup>3</sup>T(n-2) (it is T(n-3)).', 'غلطات في السلايد ‡: الابن التاني مكتوب <bdi dir="ltr">T(n-2)</bdi> والاتنين <bdi dir="ltr">T(n-1)</bdi>، والخطوة التالتة المفروض فيها <bdi dir="ltr">T(n-3)</bdi>.')}`),
        page(fig('al-3-tree', 'Grow the four trees', 'كبّر الشجرات الأربعة')),
        page(html`${Q(mq('logn', /^What is the Big O of T\(n\) = T\(n-1\) \+ log n/))}
          <${Grow} /><${Talk} who="lens">${X('Two ways to be sure: the tree gives log(n!), and the rule for a = 1 gives n times f(n).', 'فيه طريقتين تتأكد بيهم: الشجرة بتدي <bdi dir="ltr">log(n!)</bdi>، وقاعدة النداء الواحد بتقول اضرب الشغل في n.')}</${Talk}>`, t('Questions on the four examples', 'أسئلة على الأمثلة')),
        page(html`${Q(mq('two1', /^With T\(0\) = 1/))}
          <${Grow} /><${Talk} who="dev">${X('I test every choice with n = 1 and n = 2. The recurrence itself is my answer key.', 'بجرب كل اختيار مع <bdi dir="ltr">n = 1</bdi> و <bdi dir="ltr">n = 2</bdi>. المعادلة نفسها هي نموذج الإجابة.')}</${Talk}>`),
        page(html`
          <${H1}>${t('When size shrinks by minus', 'لما الحجم ينقص بالطرح')}</${H1}>
          <${TB} ltr=${true} head=${true} cols="1.5fr 1fr .7fr" rows=${[['T(n) =', 'Big O', 'a'], ['T(n-1) + 1', 'O(n)', '1'], ['T(n-1) + n', 'O(n<sup>2</sup>)', '1'], ['T(n-1) + log n', 'O(n log n)', '1'], ['T(n-1) + n<sup>2</sup>', 'O(n<sup>3</sup>)', '1'], ['T(n-2) + 1', 'O(n)', '1'], ['2T(n-1) + 1', 'O(2<sup>n</sup>)', '2'], ['3T(n-1) + 1', 'O(3<sup>n</sup>)', '3'], ['2T(n-1) + n', 'O(n 2<sup>n</sup>)', '2'], ['2T(n-2) + n', 'O(n 2<sup>n/2</sup>)', '2']]} />
          ${S('The slides\' <b>conclusions</b>. Look only at a: with a = 1 the f(n) is multiplied by n. With more calls it becomes exponential.', 'دي <b>خلاصة السلايدات</b>. بص على a بس: لو 1 بنضرب الشغل في n. ولو أكتر من نداء بيبقى exponential.')}`, t('Conclusions', 'الخلاصة')),
        page(html`
          <${H2}>${t('Master theorem, decreasing functions', 'الـ master theorem لما بنطرح')}</${H2}>
          ${U('<b>T(n) = aT(n-b) + f(n)</b>', 'a &gt; 0, &nbsp; b &gt; 0, &nbsp; f(n) = n<sup>k</sup>')}
          <${TB} ltr=${true} head=${true} cols="auto 1fr 1.2fr" rows=${[['a', 'Big O', 'the same as'], ['a &lt; 1', 'O(n<sup>k</sup>)', 'O(f(n))'], ['a = 1', 'O(n<sup>k+1</sup>)', 'O(n · f(n))'], ['a &gt; 1', 'O(n<sup>k</sup> a<sup>n/b</sup>)', 'O(f(n) · a<sup>n/b</sup>)']]} />
          ${U('T(n-1) + n<sup>2</sup>: a = 1, <b>O(n · n<sup>2</sup>) = O(n<sup>3</sup>)</b>', '2T(n-2) + n: a = 2, b = 2, <b>O(n 2<sup>n/2</sup>)</b>')}
          ${S('T(n-2) + 1 has n/2 calls of O(1) work, so O(n). (The slide writes O(n) inside the product; it means O(1) ‡.)', 'في <bdi dir="ltr">T(n-2) + 1</bdi> عندنا <bdi dir="ltr">n/2</bdi> نداء شغلهم <bdi dir="ltr">O(1)</bdi>، يبقى <bdi dir="ltr">O(n)</bdi>. (السلايد كتبت <bdi dir="ltr">O(n)</bdi> جوه الضرب والمقصود <bdi dir="ltr">O(1)</bdi> ‡.)')}
          ${S('The slide says k &gt;= 1, but its examples use k = 0: read <b>k &gt;= 0</b> ‡.', 'السلايد كاتبة <bdi dir="ltr">k &gt;= 1</bdi> وأمثلتها فيها صفر: اقراها <bdi dir="ltr"><b>k &gt;= 0</b></bdi> ‡.')}`, t('Decreasing functions', 'لما الحجم ينقص بالطرح')),
        page(fig('al-3-dec', 'Pick a, b and f(n)', 'اختار a و b والشغل')),
        page(html`
          <${Dumb} qa=${A ? [['ليه الأس مقسوم على b؟', 'عشان لما بنطرح 2 كل مرة بنوصل للصفر بعد <bdi dir="ltr">n/2</bdi> مستوى بس، والضرب في a بيحصل مرة في كل مستوى.'], ['هو <bdi dir="ltr">2T(n-1) + n</bdi> فعلا بيوصل <bdi dir="ltr">n 2<sup>n</sup></bdi>؟', 'ده حد أعلى صحيح وهو الإجابة المطلوبة. لكن النمو الحقيقي أقل: القيمة بتفضل تحت <bdi dir="ltr">3 · 2<sup>n</sup></bdi> لما <bdi dir="ltr">T(0) = 1</bdi> ‡.'], ['ولو a أقل من 1؟', 'النداءات بتدوب، فالإجابة هي الشغل نفسه <bdi dir="ltr">O(f(n))</bdi>.']] : [['Why is the power n/b and not n?', 'Subtracting b each time reaches 0 after n/b levels, and the calls multiply by a once a level.'], ['Does 2T(n-1) + n really reach n 2<sup>n</sup>?', 'It is a correct upper bound and the expected answer. The exact growth is smaller: T(n) stays below 3 · 2<sup>n</sup> when T(0) = 1 ‡.'], ['And a less than 1?', 'The calls fade away, so the answer is the work itself, O(f(n)).']]} />
          <${Grow} />
          <${Hand}>${t('minus: look at a. divide: look at the log.', 'طرح: بص على a. قسمة: بص على الـ log.')}</${Hand}>`),

        page(html`
          <${H1}>${t('The Master Theorem', 'الـ Master Theorem')}</${H1}>
          ${U('<b>T(n) = aT(n/b) + f(n)</b>', 'a &gt;= 1, &nbsp; b &gt; 1, &nbsp; <b>f(n) = n<sup>k</sup> log<sup>p</sup> n</b>')}
          ${S('a = number of subproblems. n/b = size of each one. f(n) = the extra work (divide and combine).', 'حرف a عدد المشاكل الصغيرة، و <bdi dir="ltr">n/b</bdi> حجم كل واحدة، و <bdi dir="ltr">f(n)</bdi> الشغل الزيادة (تقسيم وتجميع).')}
          <${H2}>${t('Four steps, always', 'أربع خطوات كل مرة')}</${H2}>
          <${TB} cols="28px 1fr" rows=${A ? [['1', 'طلع a و b'], ['2', 'اكتب الشغل الزيادة ' + L2('n<sup>k</sup> log<sup>p</sup> n') + ' وطلع k و p'], ['3', 'احسب ' + L2('log<sub>b</sub> a')], ['4', 'قارنه بـ <b>k</b> واختار الحالة']] : [['1', 'Read a and b'], ['2', 'Write f(n) as n<sup>k</sup> log<sup>p</sup> n and read k and p'], ['3', 'Find log<sub>b</sub> a'], ['4', 'Compare it with <b>k</b> and use the case']]} />
          ${S('The slide writes k &gt;= 1 here too; read k &gt;= 0 ‡.', 'السلايد كاتبة هنا كمان <bdi dir="ltr">k &gt;= 1</bdi>، والصح <bdi dir="ltr">k &gt;= 0</bdi> ‡.')}
          <${Grow} />
          <${Hand}>${t('compare with k, never with p', 'قارن بـ k، عمرها ما تكون p')}</${Hand}>`, t('Dividing functions', 'لما الحجم بيتقسم')),
        page(html`
          <${H2}>${t('Three cases, six lines', 'تلات حالات في 6 سطور')}</${H2}>
          <${TB} ltr=${true} head=${true} cols="1.35fr .8fr 1.3fr" rows=${[['Case', 'p', 'Big O'], ['1: log<sub>b</sub> a &gt; k', 'any', 'O(n<sup>log<sub>b</sub> a</sup>)'], ['2: log<sub>b</sub> a = k', 'p &gt; -1', 'O(n<sup>k</sup> log<sup>p+1</sup> n)'], ['2: log<sub>b</sub> a = k', 'p = -1', 'O(n<sup>k</sup> log log n)'], ['2: log<sub>b</sub> a = k', 'p &lt; -1', 'O(n<sup>k</sup>)'], ['3: log<sub>b</sub> a &lt; k', 'p &gt;= 0', 'O(n<sup>k</sup> log<sup>p</sup> n)'], ['3: log<sub>b</sub> a &lt; k', 'p &lt; 0', 'O(n<sup>k</sup>)']]} />
          <${UL} items=${A ? ['الحالة 1: المشاكل الصغيرة هي الغالبة ‡.', 'الحالة 2: تعادل، فبنزود log ‡.', 'الحالة 3: الشغل الزيادة هو الغالب ‡.'] : ['Case 1: the subproblems win ‡.', 'Case 2: a tie, so a log factor is added ‡.', 'Case 3: the extra work f(n) wins ‡.']} />
          ${S('Case 3 with p &lt; 0: write O(n<sup>k</sup>), the slides\' answer. It is a true upper bound; the exact growth is n<sup>k</sup> log<sup>p</sup> n ‡.', 'الحالة 3 لما p سالبة: اكتب <bdi dir="ltr">O(n<sup>k</sup>)</bdi> إجابة السلايد. حد أعلى صحيح، والنمو الدقيق <bdi dir="ltr">n<sup>k</sup> log<sup>p</sup> n</bdi> ‡.')}`, t('The three cases', 'التلات حالات')),
        page(fig('al-3-cases', 'Which level wins?', 'أنهي مستوى الغالب؟')),
        page(html`
          <${H2}>${t('Reading k and p', 'إزاي تقرا k و p')}</${H2}>
          ${S('No log: p = 0. A log on top: p is its power. Under the fraction line: p is <b>negative</b>.', 'مفيش log يبقى p صفر. لو log فوق يبقى p هو أسها. ولو تحت خط الكسر يبقى p <b>سالب</b>.')}
          <${Match} id="kp" left=${['n', 'n log n', '(n log n)<sup>2</sup>', 'n / log n', 'n / log<sup>2</sup> n']} right=${['k = 1, p = -1', 'k = 2, p = 2', 'k = 1, p = 0', 'k = 1, p = -2', 'k = 1, p = 1']} answer=${[2, 4, 1, 0, 3]} />
          ${S('The slide\'s hint:', 'مساعدة السلايد:')}
          ${U('log<sub>2</sub>(2) = 1, &nbsp; log<sub>2</sub>(2<sup>k</sup>) = k, &nbsp; log<sub>2</sub>(1) = 0')}
          <${Grow} />
          <${Hand}>${t('so a = 1 always gives 0', 'يعني لو a بواحد اللوجاريتم صفر')}</${Hand}>`, t('Reading k and p', 'قراءة k و p')),
        page(html`
          <${Interview} title=${t('An interview with p', 'لقاء مع p')} sub=${t('the smallest letter in the theorem', 'أصغر حرف في النظرية')} lines=${A ? [
            ['المذيع', 'الناس بتنساك خالص.'], ['الـ p', 'لحد ما يحصل <b>تعادل</b>. ساعتها أنا اللي بقرر.'], ['المذيع', 'إزاي يعني؟'], ['الـ p', 'لو أنا أكبر من <bdi dir="ltr">-1</bdi> زود عليا واحد: <bdi dir="ltr">log<sup>p+1</sup> n</bdi>.'], ['المذيع', 'ولو انت <bdi dir="ltr">-1</bdi> بالظبط؟'], ['الـ p', 'الواحد الزيادة يخليني صفر، فليا سطر خاص: <bdi dir="ltr">log log n</bdi>.'], ['المذيع', 'وأقل من كده؟'], ['الـ p', 'بختفي. الإجابة <bdi dir="ltr">O(n<sup>k</sup>)</bdi> وخلاص.'], ['المذيع', 'وفي الحالة التالتة؟'], ['الـ p', 'محدش يلمسني لو أنا موجب أو صفر. ولو سالب شيلوني.']
          ] : [
            ['Host', 'People forget you exist.'], ['p', 'Until there is a <b>tie</b>. Then I decide everything.'], ['Host', 'How?'], ['p', 'If I am bigger than -1, add one to me: log<sup>p+1</sup> n.'], ['Host', 'And exactly -1?'], ['p', 'Adding one would make me 0, so I have a special line: log log n.'], ['Host', 'Less than -1?'], ['p', 'I vanish. The answer is O(n<sup>k</sup>).'], ['Host', 'And in case 3?'], ['p', 'Zero or positive: copy me as I am, add nothing. Negative: drop me.'], ['Host', 'Case 1?'], ['p', 'Nobody even looks at me there.']
          ]} />`),
        page(html`
          <${H1}>${t('Case 1: the calls win', 'الحالة 1: النداءات تكسب')}</${H1}>
          ${exTable(0, 5)}
          <${H2}>${t('One in full', 'واحد كامل')}</${H2}>
          ${U('T(n) = 8T(n/2) + n<sup>2</sup>', 'a = 8, b = 2, log<sub>2</sub> 8 = 3', 'f(n) = n<sup>2</sup>: k = 2, p = 0', '3 &gt; 2, case 1: <b>O(n<sup>3</sup>)</b>')}
          ${S('The slide prints "n = n^2" here; f(n) is n<sup>2</sup> ‡.', 'السلايد كاتبة <bdi dir="ltr">n = n^2</bdi> والمقصود إن <bdi dir="ltr">f(n)</bdi> هي <bdi dir="ltr">n<sup>2</sup></bdi> ‡.')}
          <${Grow} />
          <${Hand}>${t('write these four lines in the exam', 'اكتب الأربع سطور دول في الامتحان')}</${Hand}>`, t('The 17 examples', 'الـ 17 مثال')),
        page(html`
          <${H2}>${t('Case 2: a tie', 'الحالة 2: تعادل')}</${H2}>
          ${exTable(5, 12)}
          ${U('4T(n/2) + (n log n)<sup>2</sup>: log<sub>2</sub> 4 = 2, k = 2, p = 2', 'equal, p &gt; -1: log<sup>2+1</sup>, <b>O(n<sup>2</sup> log<sup>3</sup> n)</b>')}
          <${Box} kind="watch">${S('The square goes on n <b>and</b> the log. No p + 1 when p is -1 or less.', 'التربيع على n <b>وعلى</b> الـ log. ومفيش <bdi dir="ltr">p + 1</bdi> لو p بـ <bdi dir="ltr">-1</bdi> أو أقل.')}</${Box}>`),
        page(html`
          <${H1}>${t('Case 3: f(n) wins', 'الحالة 3: الشغل يكسب')}</${H1}>
          ${exTable(12, 17)}
          <${H2}>${t('One in full', 'واحد كامل')}</${H2}>
          ${U('T(n) = 2T(n/2) + n<sup>2</sup> log n', 'log<sub>2</sub> 2 = 1, k = 2, p = 1', '1 &lt; 2 and p &gt;= 0, case 3: <b>O(n<sup>2</sup> log n)</b>')}
          <${Grow} />
          <${Hand} red=${true}>${t('p stays: log² here means you used case 2', 'الـ p زي ما هي، متزودش واحد')}</${Hand}>`),
        page(fig('al-3-master', 'The solver: hide the answer and try', 'الحلّال: اخفي الإجابة وجرب')),
        page(html`
          <${H2}>${t('Be the theorem: all 17', 'انت النظرية: الـ 17 كلهم')}</${H2}>
          <${Cases} />
          <${Grow} />
          <${Hand}>${t('16/17 is not enough for you', 'متقبلش بأقل من 17')}</${Hand}>`, t('Name the case', 'قول الحالة')),
        page(html`${Q(mq('nlogn2', /4T\(n\/2\) \+ \(n log n\)/))}
          <${Grow} /><${Hand}>${t('open the bracket first: n² log² n', 'فك القوس الأول')}</${Hand}>`, t('Questions on the theorem', 'أسئلة على النظرية')),
        page(html`${Q(mq('nlog2', /2T\(n\/2\) \+ n \/ log2 n/))}
          <${Grow} /><${Hand}>${t('which of the three case 2 lines?', 'أنهي سطر من سطور الحالة 2؟')}</${Hand}>`),

        page(html`
          <${H1}>${t('From words to numbers', 'من الكلام للأرقام')}</${H1}>
          ${S('Sheet 3, question 9 describes an algorithm in words. Write the recurrence, then the big oh. The May 2026 final asked the same kind.', 'سؤال 9 في Sheet 3 بيوصف algorithm بالكلام. اكتب المعادلة وبعدين الـ big oh. ونفس النوع جه في فاينل مايو 2026.')}
          <${TB} head=${true} cols="1.5fr 1fr" rows=${A ? [['الكلام', 'معناه'], [L2('solving two sub-problems'), L2('a = 2')], [L2('of size N/2'), L2('b = 2')], [L2('constant time c'), L2('k = 0')], [L2('a linear amount (cN)'), L2('k = 1')], [L2('a quadratic amount (cN<sup>2</sup>)'), L2('k = 2')]] : [['The words', 'mean'], ['solving two sub-problems', 'a = 2'], ['of size N/2', 'b = 2'], ['constant time c', 'k = 0'], ['a linear amount (cN)', 'k = 1'], ['a quadratic amount (cN<sup>2</sup>)', 'k = 2']]} />
          ${S('A constant factor c does not change the Big O.', 'الثابت c مش بيغير الـ Big O.')}
          <${Grow} />
          <${Hand} arrow="down">${t('three from the sheet, your turn', 'تلاتة من الشيت، دورك')}</${Hand}>`, t('From words to a recurrence', 'من الكلام للمعادلة')),
        page(html`${Q(mq('alg1', /^Algorithm 1 solves/))}<${Reveal} id="r1" label=${t('Show the lines to write', 'ورّيني السطور اللي تتكتب')}>${U('T(n) = 2T(n/2) + c', 'log<sub>2</sub> 2 = 1, k = 0, p = 0', '1 &gt; 0, case 1: <b>O(n)</b>')}</${Reveal}>`),
        page(html`${Q(mq('alg2', /^Algorithm 2 solves/))}<${Reveal} id="r2" label=${t('Show the lines to write', 'ورّيني السطور اللي تتكتب')}>${U('T(n) = T(n/2) + n/log<sup>2</sup> n', 'log<sub>2</sub> 1 = 0, k = 1, p = -2', '0 &lt; 1, p &lt; 0, case 3: <b>O(n)</b>')}</${Reveal}>`),
        page(html`${Q(mq('alg3', /^Algorithm 3 solves/))}<${Reveal} id="r3" label=${t('Show the lines to write', 'ورّيني السطور اللي تتكتب')}>${U('T(n) = 2T(n/2) + n &nbsp; (merge sort)', 'log<sub>2</sub> 2 = 1 = k, p = 0', 'equal, case 2: <b>O(n log n)</b>')}</${Reveal}>`),
        page(html`
          <${Dumb} qa=${A ? [['في السؤال التاني، ممكن الـ 2 تكون أساس اللوجاريتم؟', 'ساعتها <bdi dir="ltr">p = -1</bdi> والإجابة لسه <bdi dir="ltr">O(n)</bdi>. اكتب <bdi dir="ltr">O(n)</bdi> بقاعدة السلايد. والنمو الدقيق <bdi dir="ltr">n/log<sup>2</sup> n</bdi> أقل شوية ‡.'], ['الشيت المحلول كاتب إيه؟', 'كاتب التلات معادلات وسايب الـ big oh علامات <b>????</b>. الإجابات هنا بقاعدة السلايدات، واتراجعت بالحساب على n كبيرة.'], ['لو الكلام والرمز مختلفين في الورقة؟', 'اكتب بوضوح المعادلة اللي مشيت عليها وحلها، وزود سطر بحل القراءة التانية.']] : [['In algorithm 2, could the 2 be the base of the log?', 'Then p = -1 and the answer is still O(n). Write O(n), by the slides\' rule. The exact growth n/log<sup>2</sup> n is a little smaller ‡.'], ['What does the solved sheet say?', 'It gives the three recurrences and leaves the big oh as <b>????</b>. The answers here use the slides\' rule, and were checked by computing T(n) for large n.'], ['And if the words and the symbol disagree?', 'Write the recurrence you used in a clear line, solve it, and add one line for the other reading.']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('it really happened: next page', 'وده حصل فعلا: الصفحة الجاية')}</${Hand}>`),
        page(html`
          <${Box} kind="exam" title=${t('Final, May 2026 (6 marks)', 'فاينل مايو 2026 (6 درجات)')}>
            ${En('For each of the following algorithms, write a recurrence relation … additionally, determine the big oh using Master theorem:')}
            ${En('<b>Algorithm 1:</b> solves problems of size N by solving two sub-problems of size N/2 and performing a <b>quadratic</b> amount (i.e, <b>cN</b> where c is some constant) of extra work.')}
            ${En('<b>Algorithm 2:</b> solves problems of size N by solving four sub-problem of size N/2 and performing some processing taking some n<sup>2</sup>/log<sub>2</sub>(n) time of Extra work.')}</${Box}>
          <${Box} kind="pencil">${S('Solve both on paper before you turn the page. Something is wrong in Algorithm 1. Can you see it?', 'حل الاتنين على ورقة قبل ما تقلب. فيه حاجة غلط في الأول. شايفها؟')}</${Box}>`, t('The May 2026 final', 'فاينل مايو 2026')),
        page(html`
          <${H2}>${t('The answer to write', 'الإجابة اللي تتكتب')}</${H2}>
          ${U('<b>1.</b> T(N) = 2T(N/2) + cN<sup>2</sup>', 'log<sub>2</sub> 2 = 1, k = 2, p = 0', '1 &lt; 2, p &gt;= 0, case 3: <b>O(N<sup>2</sup>)</b>')}
          <${Box} kind="watch">${S('The paper says <b>quadratic</b> but prints <b>cN</b>. We followed the word. Say so, and add the other reading: 2T(N/2) + cN, k = 1, case 2: O(N log N).', 'الورقة كاتبة <b>quadratic</b> وبين القوسين <b>cN</b>. إحنا مشينا على الكلمة. اكتب كده بوضوح وزود القراءة التانية:<span class="ltr">2T(N/2) + cN, k = 1: O(N log N)</span>')}</${Box}>
          ${U('<b>2.</b> T(N) = 4T(N/2) + N<sup>2</sup>/log<sub>2</sub> N', 'log<sub>2</sub> 4 = 2, k = 2, p = -1', 'equal, p = -1, case 2: <b>O(N<sup>2</sup> log log N)</b>')}
          ${S('There is no official key for this paper. These answers follow the slides\' theorem.', 'مفيش إجابة رسمية للورقة دي. الحل ده بنظرية السلايدات.')}`),
        page(html`
          <${H1}>${t('Factorial, the classic', 'المضروب، المثال الأشهر')}</${H1}>
          <${Code} lines=${['ALGORITHM F(n)', '//Computes n! recursively', '//Input: A nonnegative integer n', '//Output: The value of n!', '  if n = 0 return 1', '  else return F(n-1) * n']} />
          ${U('f(n) = f(n-1) · n for n &gt;= 1, &nbsp; f(0) = 1')}
          <${TB} cols="1fr 1.1fr" rows=${A ? [['حجم المدخل', 'n'], ['العملية الأساسية', 'الضرب (multiplication)'], ['الشرط الابتدائي', L2('T(0) = 0') + '، مفيش ضرب عند الصفر'], ['المعادلة', L2('<b>T(n) = T(n-1) + 1</b>')]] : [['Input size', 'n'], ['Basic operation', 'multiplication'], ['Initial condition', 'T(0) = 0: no multiplication when n = 0'], ['Recurrence', '<b>T(n) = T(n-1) + 1</b>']]} />
          ${S('The slide adds "for n = 1" beside f(0) = 1. The base case is n = 0 ‡.', 'السلايد كاتبة جنب <bdi dir="ltr">f(0) = 1</bdi> كلمة <bdi dir="ltr">n = 1</bdi>، والصح <bdi dir="ltr">n = 0</bdi> ‡.')}`, t('Factorial', 'المضروب')),
        page(fig('al-3-fact', 'Down first, multiply on the way back', 'ننزل الأول، ونضرب وإحنا راجعين')),
        page(html`
          ${U('T(n) = T(n-1) + 1', '&nbsp; = (T(n-2) + 1) + 1 = T(n-2) + 2', '&nbsp; = (T(n-3) + 1) + 2 = T(n-3) + 3', '&nbsp; … = T(n-i) + i = T(0) + n = <b>n</b>, <b>O(n)</b>')}
          <${Box} kind="watch">${S('Do not mix the <b>value</b> with the <b>time</b>. The value of n! grows like O(n!), but computing it takes only n multiplications.', 'متخلطش بين <b>القيمة</b> و<b>الوقت</b>. القيمة بتكبر جدا زي <bdi dir="ltr">O(n!)</bdi>، لكن حسابها محتاج n عملية ضرب بس.')}</${Box}>
          ${PQ(pq('six', /^Computing 6!/))}`),

        page(html`
          <${H1}>${t('Sheet 1: print all the bits', 'شيت 1: اطبع كل الاحتمالات')}</${H1}>
          ${S('Print all 2<sup>n</sup> values. For n = 3: 000, 001, 010, … 111. The sheet has no solution; this one is ours, compiled and run.', 'اطبع كل الـ <bdi dir="ltr">2<sup>n</sup></bdi> قيمة. مع <bdi dir="ltr">n = 3</bdi>: من <bdi dir="ltr">000</bdi> لحد <bdi dir="ltr">111</bdi>. الشيت من غير حل، وده حلنا واتجرب.')}
          <${Code} lines=${['static void gen(char[] a, int i) {', '  if (i == a.length) {', '    System.out.println(', '      new String(a));', '    return;', '  }', "  a[i] = '0';", '  gen(a, i + 1);', "  a[i] = '1';", '  gen(a, i + 1);', '}']} />
          ${S('gen(a, i) decides position i: put 0, solve the rest, put 1, solve the rest again. <b>Base case:</b> i = n, print. Start: gen(new char[3], 0).', 'كل نداء مسؤول عن خانة i: حط 0 وكمل الباقي، وبعدين حط 1 وكمل الباقي تاني. والـ <b>base case</b>: لما <bdi dir="ltr">i = n</bdi> اطبع. البداية <code>gen(new char[3], 0)</code>.')}`, t('Binary strings', 'الـ binary strings')),
        page(fig('al-3-bin', 'Tree, stack and heap, call by call', 'الشجرة والـ stack والـ heap نداء نداء')),
        page(html`
          <${H2}>${t('What to draw for (a) and (b)', 'ترسم إيه في (a) و (b)')}</${H2}>
          ${S('<b>(a)</b> 1 + 2 + 4 + 8 = <b>15 = 2<sup>n+1</sup> - 1</b> nodes. In each one write i and the content of a up to i. T(n) = 2T(n-1) + 1 = O(2<sup>n</sup>) calls; with the n characters of each line, O(n 2<sup>n</sup>) ‡.', '<b>الشجرة:</b> عدد الـ nodes <bdi dir="ltr"><b>15 = 2<sup>n+1</sup> - 1</b></bdi>، واكتب في كل واحدة i ومحتوى a لحد i. الوقت <bdi dir="ltr">O(2<sup>n</sup>)</bdi> نداء، ومع طباعة الـ n حرف <bdi dir="ltr">O(n 2<sup>n</sup>)</bdi> ‡.')}
          <${TB} ltr=${true} head=${true} cols="auto 1fr 1fr" rows=${[['(b)', 'printing 000', 'printing 001'], ['top', 'gen: i = 3, a', 'gen: i = 3, a (new)'], ['', 'gen: i = 2, a', 'gen: i = 2, a'], ['', 'gen: i = 1, a', 'gen: i = 1, a'], ['', 'gen: i = 0, a', 'gen: i = 0, a'], ['bottom', 'main: n = 3, a', 'main: n = 3, a'], ['Heap', "{'0','0','0'}", "same array {'0','0','1'}"]]} />
          ${S('Between them: gen(i=3) is popped, gen(i=2) writes a[2] = \'1\' and calls again. <b>One</b> array, shared by all frames. Deepest stack: n + 1 = 4 gen frames above main.', 'بين الطباعتين: آخر frame اتشال، و <code>i = 2</code> كتب 1 في آخر خانة ونادى تاني. الـ array <b>واحد</b> والكل بيشاور عليه. وأقصى عمق <bdi dir="ltr">n + 1 = 4</bdi> فوق الـ main.')}`),
        page(html`${Q(mq('nodes', /^The recursive function that prints/))}`),
        page(html`
          <${H2}>${t('Not only 0 and 1: radix k', 'مش 0 و 1 بس: أي أساس k')}</${H2}>
          ${S('Two calls become a loop over the digits 0 to k-1.', 'بدل نداءين نعمل loop على الأرقام من 0 لحد <bdi dir="ltr">k-1</bdi>.')}
          <${Code} lines=${['for (int d = 0; d < k; d++) {', '  a[i] = d;', '  gen(a, i + 1, k);', '}']} />
          <${Radix} />
          ${U('calls = (k<sup>n+1</sup> - 1)/(k - 1) = <b>O(k<sup>n</sup>)</b>')}`, t('Radix k strings', 'أي أساس k')),

        page(html`
          <${H1}>${t('Take it or skip it', 'خده أو سيبه')}</${H1}>
          <${Def}>${X('<b>Longest Increasing Subsequence (LIS):</b> a subsequence keeps the <b>order</b> of the array but may skip items. It need not be connected.', 'الـ <b>LIS</b> أطول subsequence تصاعدي: بيحافظ على <b>ترتيب</b> الـ array بس ممكن ينط عناصر، مش لازم ورا بعض.')}</${Def}>
          <${Lis} />
          ${S('Brute force: every item is taken or skipped, like 1 or 0 before, so all 2<sup>n</sup> subsets are tried: 2<sup>9</sup> = 512 here, <b>O(2<sup>n</sup>)</b>. An item is taken only if it is bigger than the last taken one.', 'بالـ brute force: كل عنصر يا ناخده يا نسيبه، زي 1 و 0. يعني <bdi dir="ltr">2<sup>9</sup> = 512</bdi> محاولة هنا، والوقت <bdi dir="ltr"><b>O(2<sup>n</sup>)</b></bdi>. وبناخده بس لو أكبر من آخر واحد خدناه.')}
          <${Grow} />
          <${Hand}>${t('there are two answers of length 6', 'فيه إجابتين بطول 6')}</${Hand}>`, t('Longest increasing subsequence', 'الـ LIS')),
        page(html`
          <${H2}>${t('LIS in code', 'الـ LIS بالكود')}</${H2}>
          <${Code} lines=${['// last: index of the last chosen', '// item (-1 = none)', 'static int lis(int[] a, int i,', '               int last) {', '  if (i == a.length) return 0;', '  int skip = lis(a, i+1, last);', '  int take = 0;', '  if (last == -1', '      || a[i] > a[last])', '    take = 1 + lis(a, i+1, i);', '  return Math.max(skip, take);', '}']} />
          ${S(`lis(a, 0, -1) returns <b>${lis(LA, 0, -1)}</b>: the sheet's {12, 24, 35, 50, 62, 82}. {12, 24, 35, 41, 62, 82} is just as long.`, `النداء <code>lis(a, 0, -1)</code> بيرجع <b>${lis(LA, 0, -1)}</b>: إجابة الشيت <span class="ltr">{12, 24, 35, 50, 62, 82}</span>وفيه واحد تاني بنفس الطول فيه 41 بدل 50.`)}
          <${Grow} />
          <${Hand}>${t('two calls again: 2 to the n', 'نداءين تاني: يبقى 2 أس n')}</${Hand}>`),
        page(html`
          <${H2}>${t('The child on the stairs', 'الطفل على السلم')}</${H2}>
          ${S('Hops of 1, 2 or 3. The last one came from n-1, n-2 or n-3:', 'النطة 1 أو 2 أو 3. وآخر نطة جت من <bdi dir="ltr">n-1</bdi> أو <bdi dir="ltr">n-2</bdi> أو <bdi dir="ltr">n-3</bdi>:')}
          <${Code} lines=${['static int ways(int n) {', '  if (n < 0) return 0;', '  if (n == 0) return 1;', '  return ways(n-1) + ways(n-2)', '       + ways(n-3);', '}']} />
          <${Stairs} />
          ${S(`n = 1 to 6: <b>${[1, 2, 3, 4, 5, 6].map(n => hops(n).length).join(' ')}</b>. Three calls: <b>O(3<sup>n</sup>)</b>.`, `من 1 لحد 6: <bdi dir="ltr"><b>${[1, 2, 3, 4, 5, 6].map(n => hops(n).length).join(' ')}</b></bdi>. والوقت: <bdi dir="ltr"><b>O(3<sup>n</sup>)</b></bdi>.`)}`, t('The staircase', 'السلم')),

        page(html`
          <${H1}>${t('Brute force colouring', 'التلوين بالـ brute force')}</${H1}>
          ${S('<b>Brute force</b> = try all the possibilities, keep the right or the best one. Simple, always correct, usually exponential. Here: no two adjacent nodes with the same colour, and the <b>minimum</b> number of colours.', 'الـ <b>brute force</b>: جرب كل الاحتمالات وخد الصح أو الأحسن. سهل ومضمون بس غالبا exponential. هنا: مفيش اتنين جنب بعض بنفس اللون، <b>وبأقل</b> عدد ألوان.')}
          <${Code} lines=${['// colour 0..m-1 for node i', 'static boolean go(int[][] g,', '    int[] c, int i, int m) {', '  if (i == c.length)', '    return ok(g, c);', '  for (int k = 0; k < m; k++) {', '    c[i] = k;', '    if (go(g, c, i+1, m))', '      return true;', '  }', '  return false;', '}']} />
          ${S('main tries m = 1, 2, 3, … and stops at the first that works. ok() checks every edge. Worst case O(m<sup>n</sup>) colourings, each O(n<sup>2</sup>).', 'الـ main بيجرب 1 وبعدين 2 وبعدين 3 ويقف عند أول رقم ينفع، و <code>ok()</code> بتراجع كل edge. أسوأ حالة <bdi dir="ltr">O(m<sup>n</sup>)</bdi> تلوين، وكل واحد <bdi dir="ltr">O(n<sup>2</sup>)</bdi>.')}`, t('Graph colouring', 'تلوين الـ graph')),
        page(fig('al-3-colour', 'A triangle needs 3: try it (our example)', 'المثلث محتاج 3 ألوان: جرب (مثالنا)')),
        page(html`
          <${H1}>${t('The cheapest path', 'أرخص طريق')}</${H1}>
          ${S('Top left to bottom right, four directions, no cell twice. Mark the cell, try the four neighbours, <b>unmark</b> it so other paths can use it.', 'من فوق شمال لتحت يمين، في 4 اتجاهات، ومن غير تكرار خانة. علّم الخانة، جرب الأربع جيران، وبعدين <b>شيل العلامة</b> عشان طريق تاني يستخدمها.')}
          <${Code} lines=${['if (r < 0 || c < 0 || r == n', '    || c == n || seen[r][c])', '  return;', 'cost += m[r][c];', 'if (r == n-1 && c == n-1) {', '  if (cost < best) best = cost;', '  return;', '}', 'seen[r][c] = true;', 'go(r, c+1, cost);', 'go(r+1, c, cost);', 'go(r, c-1, cost);', 'go(r-1, c, cost);', 'seen[r][c] = false;']} />
          <${Grow} />
          <${Hand}>${t('the body of go(r, c, cost)', 'ده جسم go بس')}</${Hand}>`, t('The cheapest path', 'أرخص طريق')),
        page(fig('al-3-path', 'All 12 paths of the sheet\'s matrix', 'الـ 12 طريق بتوع الشيت')),
        page(html`${Q(mq('cheap', /^In the matrix below/))}`),

        page(html`
          <${Bullets} items=${A ? [
            'التلات خطوات: Divide وبعدها Conquer وبعدها Combine، والـ base case حجمه ثابت.', 'المعادلة من الكود: تكلفة كل سطر، والنداء بـ T.', 'الحل بالشجرة، أو التعويض لورا، أو الـ master theorem.', 'بالطرح: a بواحد اضرب في n، وأكبر اضرب في <bdi dir="ltr">a<sup>n/b</sup></bdi>.', 'بالقسمة: قارن <bdi dir="ltr">log<sub>b</sub> a</bdi> بـ k.', 'أكبر: اللوجاريتم هو الأس. متساويين: زود log. أصغر: الشغل نفسه.', 'التعادل مع <bdi dir="ltr">p = -1</bdi> يدي <bdi dir="ltr">log log n</bdi>، وأقل من كده من غير log.', 'المضروب: n عملية ضرب، <bdi dir="ltr">O(n)</bdi>.', 'نداءين كل مرة: <bdi dir="ltr">2<sup>n+1</sup> - 1</bdi> نداء. والـ stack فيه frames والـ heap فيه array واحد.'
          ] : [
            'Divide, conquer, combine. The base case has constant size.', 'Code to recurrence: cost beside each line, a call is a T.', 'Solve by tree, backward substitution or master theorem.', 'Subtracting: a = 1, multiply by n. a &gt; 1, multiply by a<sup>n/b</sup>.', 'Dividing: compare log<sub>b</sub> a with k.', 'Bigger: it is the power of n. Equal: add a log. Smaller: f(n) itself.', 'A tie with p = -1 gives log log n; below -1, no log.', 'Factorial: n multiplications, O(n).', 'Two calls each time: 2<sup>n+1</sup> - 1 calls. Frames on the stack, one array in the heap.'
          ]} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Base case reached', 'وصلنا الـ base case')}</${H1}>
            <${P}>${t('Now return, one level at a time, and test yourself.', 'دلوقتي ارجع مستوى مستوى، وجرّب نفسك.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [3], t: Date.now() } }}>${t('Take the Lecture 3 quiz', 'حل كويز المحاضرة 3')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 3, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 3, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
