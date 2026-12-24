// Head First chapter for Analysis of Algorithms Lecture 4 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Linear search (steps, pseudocode, Java, counting), binary search (the middle, BSearch, traces to fill in, tree, recursion and T(n), older forms, Java), Sheet 3 and linear against binary.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo4')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo4';
    s.textContent = `
.hfb .hf-algo4-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo4-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo4-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo4-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo4-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo4-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo4-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-algo4-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-algo4-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-algo4-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-algo4-two p{ line-height:1.52; }
.hfb .hf-algo4-u{ margin:0; direction:ltr; text-align:left; font:700 13.5px/1.5 var(--mono); color:var(--ink); padding:6px 10px; background:var(--hf-grey); border-left:3px solid var(--hf-k); }
.hfb .hf-algo4-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:6px; background:var(--paper); }
.hfb .hf-algo4-ch{ display:grid; gap:4px; direction:ltr; } .hfb .hf-algo4-ch button{ min-width:0; font:700 13.5px/1.1 var(--body); min-height:33px; padding:2px; border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); cursor:pointer; }
.hfb .hf-algo4-ch button.on{ background:var(--hf-line); border-color:var(--hf-line); color:var(--paper); } .hf-ar .hf-algo4-ch button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-algo4-ch.pad button{ font-family:var(--mono); border-color:var(--hf-hand); }
.hfb .hf-algo4-arr{ display:grid; gap:2px; direction:ltr; text-align:center; } .hfb .hf-algo4-arr b{ min-width:0; font:700 13.5px/26px var(--mono); border:1.5px solid var(--hf-line); border-radius:4px; color:var(--ink); background:var(--paper); letter-spacing:-.03em; } .hfb .hf-algo4-arr b.out{ opacity:.35; border-style:dashed; } .hfb .hf-algo4-arr b.mid{ background:var(--hf-line); color:var(--paper); } .hfb .hf-algo4-arr i{ min-width:0; font:600 13px/16px var(--mono); color:var(--graphite); }
.hfb .hf-algo4-tr{ width:100%; border-collapse:collapse; table-layout:fixed; direction:ltr; font:600 13.5px/1.2 var(--mono); color:var(--ink); } .hfb .hf-algo4-tr th{ font:800 13px/1.2 var(--body); padding:3px 2px; border-bottom:2px solid var(--hf-line); text-align:center; } .hfb .hf-algo4-tr td{ padding:0 2px; height:25px; text-align:center; border-bottom:1px solid var(--hf-grey2); }
.hfb .hf-algo4-tr th:last-child, .hfb .hf-algo4-tr td:last-child{ text-align:left; padding-left:6px; } .hfb .hf-algo4-tr td.qm{ box-shadow:inset 0 0 0 2px var(--hf-hand); color:var(--hf-hand); }
.hfb .hf-algo4-cap{ margin:0; font-size:13.5px; line-height:1.35; color:var(--ink); min-height:37px; } .hfb .hf-algo4-cap.bad{ color:var(--hf-red); } .hf-ar .hf-algo4-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; direction:rtl; text-align:right; }
`;
    document.head.appendChild(s);
  }

  // binary search as the slides write it: Mid = (Low + High) / 2, integer division; base = number of the first position
  function trace(a, key, base = 0) {
    const rows = []; let L = base, Hi = a.length - 1 + base;
    while (L <= Hi) { const M = Math.floor((L + Hi) / 2), v = a[M - base], d = key === v ? 0 : key < v ? 1 : 2; rows.push({ L, H: Hi, M, v, d }); if (!d) return { rows, at: M, L, H: Hi }; if (d === 1) Hi = M - 1; else L = M + 1; }
    return { rows, at: null, L, H: Hi };
  }
  const S10 = [10, 14, 19, 26, 27, 31, 33, 35, 42, 44], LAB3 = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], A7 = [13, 15, 17, 20, 21, 32, 35], SB = [10, 17, 23, 26, 29, 31, 40, 41], SH = [20, 25, 19, 22, 15, 10, 30, 21];
  const bd = s => '<bdi dir="ltr">' + s + '</bdi>';
  const Arr = ({ a, base = 0, cls }) => html`<div className="hf-algo4-arr" style=${{ gridTemplateColumns: `repeat(${a.length}, minmax(0,1fr))` }}>${a.map((v, i) => html`<b key=${'v' + i} className=${(cls && cls(i + base)) || ''}>${v}</b>`)}${a.map((_, i) => html`<i key=${'i' + i}>${i + base}</i>`)}</div>`;
  const Chips = ({ items, on, pick, cols, pad }) => html`<div className=${'hf-algo4-ch' + (pad ? ' pad' : '')} style=${{ gridTemplateColumns: `repeat(${cols || items.length}, minmax(0,1fr))` }}>${items.map((x, j) => html`<button key=${j} className=${on === j ? 'on' : ''} aria-pressed=${String(on === j)} onClick=${() => pick(j)}>${x}</button>`)}</div>`;
  // a finished trace table, computed
  function Trace({ a, k, base = 0, names = ['Low', 'High', 'Mid', 'A[Mid]'] }) {
    const r = trace(a, k, base);
    return html`<div className="hf-in"><${Arr} a=${a} base=${base} /><table className="hf-algo4-tr" style=${{ marginTop: '6px' }}><colgroup><col style=${{ width: '12%' }} /><col style=${{ width: '12%' }} /><col style=${{ width: '12%' }} /><col style=${{ width: '17%' }} /><col /></colgroup><thead><tr>${[...names, 'Decision'].map(h => html`<th key=${h}>${h}</th>`)}</tr></thead><tbody>
      ${r.rows.map((x, j) => html`<tr key=${j}>${[x.L, x.H, x.M, x.v, x.d === 0 ? `found at ${x.M}` : x.d === 1 ? `${k} < ${x.v}, ${names[1]} = ${x.M - 1}` : `${k} > ${x.v}, ${names[0]} = ${x.M + 1}`].map((c, q) => html`<td key=${q} style=${q === 4 ? { fontSize: '13px', letterSpacing: '-.03em' } : null}>${c}</td>`)}</tr>`)}
      ${r.at == null && html`<tr><td>${r.L}</td><td>${r.H}</td><td></td><td></td><td>not found</td></tr>`}</tbody></table></div>`;
  }

  // the reader fills the table: every Low, High and Mid from the number pad, then the decision. The next cell opens only when this one is right
  function Fill({ id, sets, names = ['Low', 'High', 'Mid', 'A[Mid]'] }) {
    const ar = useAr(), [s, setS] = H.K.useSlot(id + ':s', 0), [all, setAll] = H.K.useSlot(id, {}), { a, k, base = 0 } = sets[s], r = trace(a, k, base), st = all[s] || { r: 0, c: 0, n: 0 }, put = o => setAll(Object.assign({}, all, { [s]: Object.assign({}, st, o) }));
    const row = st.r < r.rows.length ? r.rows[st.r] : null, last = r.rows.length - 1, done = r.at != null ? st.r > last : st.r > last && st.c > 1, [nl, nh, nm] = names;
    const want = st.c === 0 ? (row || r).L : st.c === 1 ? (row || r).H : row && row.M, prev = st.r ? r.rows[st.r - 1] : null, pad = Array.from({ length: a.length + 2 }, (_, i) => i - 1 + base);
    const lt = '&lt;', gt = '&gt;';
    const hint = () => {
      if (st.c === 3) return ar ? `قارن ${bd(k)} بالقيمة ${bd(row.v)}: أكبر ولا أصغر؟` : `Compare ${k} with ${row.v}: bigger or smaller?`;
      if (st.c === 2) return ar ? `احسب ${bd(`(${row.L} + ${row.H})/2`)} وشيل الكسر.` : `Work out (${row.L} + ${row.H})/2 and drop the fraction.`;
      const n = st.c ? nh : nl;
      if (!prev) return st.c ? (ar ? `في أول صف الـ ${n} هو آخر مكان في الـ array.` : `In the first row ${n} is the last place of the array.`) : (ar ? `في أول صف الـ ${n} هو أول مكان في الـ array.` : `In the first row ${n} is the first place of the array.`);
      const moved = st.c ? prev.d === 1 : prev.d === 2;
      return moved ? (ar ? `الـ ${n} هو اللي بيتحرك: ${bd(st.c ? `${nm} - 1` : `${nm} + 1`)}، والنص كان ${prev.M}.` : `${n} moves here: ${nm} ${st.c ? '- 1' : '+ 1'}, and ${nm} was ${prev.M}.`) : (ar ? `الـ ${n} مش بيتغير المرة دي.` : `${n} does not change this time.`);
    };
    const say = done ? (r.at != null ? (ar ? `خلصت: ${k} موجود عند ${base ? 'المكان' : 'index'} ${r.at}، وعدد المقارنات ${r.rows.length}.` : `Done: ${k} is at ${base ? 'position' : 'index'} ${r.at}, after ${r.rows.length} comparison${r.rows.length > 1 ? 's' : ''}.`) : (ar ? `خلصت: ${bd(`${nl} = ${r.L} ${gt} ${nh} = ${r.H}`)} يبقى ${k} مش موجود. عدد المقارنات ${r.rows.length}.` : `Done: ${nl} = ${r.L} ${gt} ${nh} = ${r.H}, so ${k} is not found. ${r.rows.length} comparisons.`))
      : st.e ? (ar ? 'مش دي. ' : 'Not that one. ') + hint() : st.c === 3 ? (ar ? `القيمة ${bd(row.v)}. نعمل إيه مع ${k}؟` : `The value there is ${row.v}. What now for ${k}?`) : (ar ? `اختار قيمة الـ ${names[st.c]}.` : `Choose the value of ${names[st.c]}.`);
    const num = j => { if (pad[j] === want) put({ c: st.c + 1, e: 0 }); else put({ e: 1, n: st.n + 1 }); }, dec = j => { if (j === row.d) put({ r: st.r + 1, c: 0, e: 0 }); else put({ e: 1, n: st.n + 1 }); };
    const shown = r.rows.slice(0, st.r).map(x => [x.L, x.H, x.M, x.v, x.d === 0 ? 'found' : x.d === 1 ? `${nh} = ${nm}-1` : `${nl} = ${nm}+1`]);
    if (!done) shown.push([0, 1, 2, 3, 4].map(q => q < st.c ? (q === 0 ? (row || r).L : q === 1 ? (row || r).H : row.M) : q === 3 && st.c === 3 ? row.v : (q === st.c && q < 3) || (q === 4 && st.c === 3) ? '?' : '')); else if (r.at == null) shown.push([r.L, r.H, '', '', 'not found']);
    return html`<div className="hf-algo4-game hf-in"><${Chips} items=${sets.map(x => x.t || String(x.k))} on=${s} pick=${setS} />
      <${Arr} a=${a} base=${base} cls=${q => row && st.c >= 2 ? (q < row.L || q > row.H ? 'out' : st.c === 3 && q === row.M ? 'mid' : '') : done && q === r.at ? 'mid' : ''} />
      <table className="hf-algo4-tr"><colgroup><col style=${{ width: '13%' }} /><col style=${{ width: '13%' }} /><col style=${{ width: '13%' }} /><col style=${{ width: '20%' }} /><col /></colgroup><thead><tr>${[...names, 'Decision'].map(h => html`<th key=${h}>${h}</th>`)}</tr></thead>
        <tbody>${shown.map((c, j) => html`<tr key=${j}>${c.map((x, q) => html`<td key=${q} className=${x === '?' ? 'qm' : ''}>${x}</td>`)}</tr>`)}</tbody></table>
      <p className=${'hf-algo4-cap' + (st.e && !done ? ' bad' : '')} aria-live="polite">${T(say)}</p>
      ${done ? html`<div className="hf-row"><button className="hf-btn" onClick=${() => put({ r: 0, c: 0, e: 0, n: 0 })}>${ar ? 'من الأول' : 'Again'}</button><span className="hf-score">${st.n ? (ar ? html`غلطاتك: <bdi>${st.n}</bdi>` : `${st.n} slip${st.n > 1 ? 's' : ''}`) : (ar ? 'من غير ولا غلطة!' : 'No slips!')}</span></div>`
        : st.c === 3 ? html`<${Chips} items=${ar ? ['لقيناه', 'النص الشمال', 'النص اليمين'] : ['Found', 'Left half', 'Right half']} pick=${dec} />` : html`<${Chips} pad=${true} items=${pad.map(String)} cols=${pad.length > 10 ? 6 : pad.length} pick=${num} />`}</div>`;
  }

  // Sheet 3, question 1 A: say how many comparisons linear search makes, then see their order
  function Count() {
    const ar = useAr(), [k, setK] = H.K.useSlot('cnt:k', 0), [pick, setPick] = H.K.useSlot('cnt', {}), keys = [20, 15, 21, 31], need = x => SH.indexOf(x) < 0 ? SH.length : SH.indexOf(x) + 1, key = keys[k], p = pick[k], n = need(key), at = SH.indexOf(key);
    const say = p == null ? (ar ? `كام مقارنة عشان ندور على ${key}؟` : `How many comparisons for the key ${key}?`) : (p === n ? (ar ? 'صح! ' : 'Right. ') : (ar ? `لأ، العدد ${n}. ` : `No, it is ${n}. `)) + (at < 0 ? (ar ? 'مش موجود، فقارنّا بالـ array كله.' : 'It is not there, so all the array was compared.') : (ar ? `موجود عند index ${at}، والمقارنات أكتر منه بواحد.` : `It is at index ${at}, and the count is one more.`));
    return html`<div className="hf-algo4-game hf-in"><${Chips} items=${keys.map((x, j) => x + (pick[j] == null ? '' : pick[j] === need(x) ? ' ✓' : ' ✗'))} on=${k} pick=${setK} />
      <${Arr} a=${SH} cls=${q => p != null ? (q === at ? 'mid' : q < n ? '' : 'out') : ''} />
      <p className="hf-algo4-cap" aria-live="polite">${T(say)}</p>
      <${Chips} pad=${true} items=${Array.from({ length: 9 }, (_, i) => String(i + 1))} on=${p == null ? null : p - 1} pick=${j => p == null && setPick(Object.assign({}, pick, { [k]: j + 1 }))} />
      <table className="hf-algo4-tr"><colgroup><col style=${{ width: '13%' }} /><col style=${{ width: '15%' }} /><col /></colgroup><thead><tr><th>Key</th><th>Count</th><th>Compared with, in order</th></tr></thead><tbody>${keys.map((x, j) => html`<tr key=${x}><td>${x}</td><td>${pick[j] == null ? '?' : need(x)}</td><td style=${{ fontSize: '13px', letterSpacing: '-.04em' }}>${pick[j] == null ? '' : SH.slice(0, need(x)).join(' ')}</td></tr>`)}</tbody></table>
      ${Object.keys(pick).length > 0 && html`<div className="hf-row"><button className="hf-btn" onClick=${() => { setPick({}); setK(0); }}>${ar ? 'امسح' : 'Clear'}</button></div>`}</div>`;
  }

  H.chapters.algo[4] = {
    title: 'Searching: Linear and Binary Search', kicker: 'Chapter 4', run: 'linear and binary search',
    ar: { title: 'البحث: الـ Linear والـ Binary Search', kicker: 'الفصل 4', run: 'البحث الخطي والثنائي' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code, T } = K;
      const A = kit.lang === 'ar';
      const t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 4), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[4]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src), found by a piece of their text
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => re.test(strip(x.q)) && !!x.src); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const page = (el, sec) => ({ el, sec });
      const S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const TB = ({ cols, rows, head, ltr }) => html`<div className="hf-algo4-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: String(cols).replace(/(^| )(\d+)px(?= |$)/g, '$1minmax(min-content, $2px)') }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-algo4-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-algo4-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You look up a word in a paper dictionary. Do you read every word from page 1? Now somebody tears the pages out and mixes them. What do you do now?', 'بتدور على كلمة في قاموس ورق. هتقرا كل الكلمات من أول صفحة؟ طب لو حد قطّع الورق ولخبطه، هتعمل إيه؟')}</${Box}>
          ${S('Those are the two algorithms of this chapter. Which one you may use depends on one word: <b>sorted</b>.', 'دول هم الخوارزمين بتوع الفصل ده. وإنت مسموحلك بأنهي فيهم؟ ده متوقف على كلمة واحدة: <b>مترتب</b>.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>Fill the tables.</b> The exam wants Low, High and Mid row by row, so you will write them here.', '<b>املا الجداول.</b> الامتحان عايز Low و High و Mid صف صف، فهتكتبهم هنا بإيدك.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدات، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} />
          <${Hand}>${t('the dictionary is our picture, not the slides\'', 'مثال القاموس من عندنا مش من السلايدات')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">4</span><span className="t">${A ? html`الفصل الرابع<br/>البحث` : html`Chapter four<br/>Searching`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Where Is My Number?', 'رقمي راح فين؟')}</${H1}></div>
          <${Talk} who="cust">${X('I lost a number in an array of a million elements. How long will it take?', 'ضاع مني رقم في array فيه مليون عنصر. هتاخدوا وقت قد إيه؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Is the array sorted? If yes, at most <b>20</b> comparisons. If not, maybe a <b>million</b>.', 'الـ array مترتب؟ لو آه، بالكتير <b>20</b> مقارنة. لو لأ، ممكن <b>مليون</b>.')}</${Talk}>
          <${P}>${X('First the patient one, linear search. Then the clever one, binary search: with a loop, with recursion, in Java, and in the tables of Sheet 3.', 'الأول الصبور: linear search. وبعده الذكي: binary search، بالـ loop وبالـ recursion وبالـ Java وفي جداول Sheet 3.')}</${P}>`),

        page(html`
          <${H1}>${t('Linear search: check them all', 'الـ linear search: عدّي عليهم كلهم')}</${H1}>
          <${Def}>${X('<b>Linear search</b> is a very simple search algorithm. A <b>sequential</b> search is made over all items one by one. Every item is checked: if a match is found, that item is returned, otherwise the search continues till the end of the data collection.', 'الـ <b>linear search</b> أبسط بحث: بنعدي على العناصر <b>واحد واحد</b> بالترتيب. كل عنصر بنقارنه: لو هو المطلوب نرجعه، ولو لأ نكمل لحد آخر البيانات.')}</${Def}>
          <${Code} lines=${['procedure linear_search(list, value)', '  for each item in the list', '    if match item == value', '      return the item\'s location', '    end if', '  end for', 'end procedure']} />
          <${UL} items=${A ? ['مش لازم الـ array يكون <b>مترتب</b>.', 'اسمه التاني <b>sequential search</b>.', 'جوه الـ loop <b>مقارنة واحدة</b>، ولو طابقت نرجع على طول.'] : ['The array does <b>not have to be sorted</b>.', 'Its other name: <b>sequential search</b>.', '<b>One comparison</b> inside the loop, and a return at the first match.']} />`, t('Linear search', 'البحث الخطي')),

        page(html`
          <${H2}>${t('The same thing in 8 steps', 'نفس الكلام في 8 خطوات')}</${H2}>
          ${S('Linear Search (Array A, Value x). The older slides print it like this, and "explain linear search" came in the exam twice:', 'السلايدات القديمة كاتباه كده، وسؤال اشرح الـ linear search جه مرتين:')}
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['Step 1', 'Set i to 1'], ['Step 2', 'if i &gt; n then go to step 7'], ['Step 3', 'if A[i] = x then go to step 6'], ['Step 4', 'Set i to i + 1'], ['Step 5', 'Go to step 2'], ['Step 6', 'Print element x found at index i and go to step 8'], ['Step 7', 'Print element not found'], ['Step 8', 'Exit']]} />
          <${Grow} />
          <${Hand} red=${true}>${t('2, 3, 4, 5 are the loop. 6 = found, 7 = not found.', 'الخطوات من 2 لـ 5 هي الـ loop. و 6 لقيناه و 7 ملقيناهوش.')}</${Hand}>`, t('The 8 steps', 'الخطوات الـ 8')),

        page(html`
          ${S('Lab 2 looks for 20 and needs 7 comparisons. The slide\'s sorted list needs 7 for 33 too: linear search <b>does not use the order</b>. Tap a number to search for it.', 'في Lab 2 بندور على 20 وبناخد 7 مقارنات. وقايمة السلايد المترتبة برضه 7 عشان 33: الـ linear search <b>مش بيستفيد من الترتيب</b>. دوس على رقم وندور عليه.')}
          ${fig('al-4-linear', 'Walk the array', 'امشي على الـ array')}`, t('Step through it', 'جرّبه خطوة خطوة')),

        page(html`
          <${H2}>${t('Lab 2: linear search in Java', 'معمل 2: الـ linear search بالـ Java')}</${H2}>
          ${S('The array is {10,50,30,70,80,60,20,90,40}. A Scanner reads key. Then:', 'الـ array هو <span class="ltr">{10,50,30,70,80,60,20,90,40}</span> والـ Scanner بيقرا key. وبعدين:')}
          <${Code} lines=${['boolean flag = false;', 'for (int i=0; i<arr.length; i++)', '{', '  if (key == arr[i])', '  {', '    System.out.println(', '     "Item found at index "+ i);', '    flag = true;', '    break;', '  }', '}', 'if (flag == false)', '  System.out.println(', '     "Item not found ");']} />
          ${S('Key 20 prints <b>Item found at index 6</b>. Key 25 prints <b>Item not found</b>.', 'لو كتبت 20 هيطبع <b>Item found at index 6</b>. ولو 25 هيطبع <b>Item not found</b>.')}`, t('Linear search in Java', 'الـ linear search بالـ Java')),

        page(html`
          <${H2}>${t('As a method: index or -1', 'كـ method: ترجع index أو سالب 1')}</${H2}>
          <${Code} lines=${['public static int linearSearch(', '    int[] arr, int key) {', '  for (int i=0; i<arr.length; i++) {', '    if (arr[i] == key)', '      return i;', '  }', '  return -1;', '}']} />
          ${S('With {10,20,30,50,70,90} and key 60 the main of the older slides prints <b>60 is found at index: not found</b>.', 'السلايدات القديمة جربت 60 مع <bdi dir="ltr">{10,20,30,50,70,90}</bdi> وطبعت:<span class="ltr"><b>60 is found at index: not found</b></span>')}
          <${Dumb} qa=${A ? [['ليه -1 بالذات؟', 'مفيش index سالب، فمش هيتلخبط مع مكان حقيقي.'], ['وليه flag في المعمل؟', 'بيبدأ false وبيبقى true لما نلاقيه. لو فضل false بعد الـ loop يبقى مفيش عنصر طابق.']] : [['Why -1?', 'No array index is negative, so it can never be mistaken for a real place.'], ['And why flag, in the lab?', 'It starts false and becomes true on a match. Still false after the loop: no element matched.']]} />`),

        page(html`
          <${H1}>${t('Count the comparisons', 'عِد المقارنات')}</${H1}>
          ${S('Indexes start at 0, comparisons start at 1. So:', 'الـ index بيبدأ من 0 والمقارنات بتبدأ من 1. يبقى:')}
          <${TB} cols="auto 1fr" rows=${A ? [['عند index i', 'محتاج <b><bdi dir="ltr">i + 1</bdi></b> مقارنة'], ['مش موجود', 'محتاج <b>n</b> مقارنة دايمًا'], ['أحسن حالة', '<b><bdi dir="ltr">O(1)</bdi></b>: الرقم أول عنصر'], ['أسوأ حالة', '<b><bdi dir="ltr">O(n)</bdi></b>: آخر عنصر أو مش موجود'], ['المتوسط', '<b><bdi dir="ltr">(n + 1)/2</bdi></b> مقارنة لو موجود، يعني برضه <bdi dir="ltr">O(n)</bdi>']] : [['Key at index i', 'needs <b>i + 1</b> comparisons'], ['Key missing', 'always needs <b>n</b> comparisons'], ['Best case', '<b>O(1)</b>: the key is the first element'], ['Worst case', '<b>O(n)</b>: the key is the last element or not there'], ['Average', '<b>(n + 1)/2</b> comparisons when the key is there, so also O(n)']]} />
          ${U('(1 + 2 + … + n)/n = (n + 1)/2', 'n = 8:  (8 + 1)/2 = 4.5')}
          <${Grow} />
          <${Talk} who="dev">${X('So index 4 means FIVE comparisons. That is the wrong option they offer me every time.', 'يعني index 4 معناه خمس مقارنات. وده الاختيار الغلط اللي بيحطوه كل مرة.')}</${Talk}>`, t('Counting comparisons', 'عدد المقارنات')),

        page(html`
          <${H2}>${t('Sheet 3, question 1 A', 'شيت 3: سؤال 1 A')}</${H2}>
          ${S('Use sequential search for 20, 15, 21 and 31. Show the comparison order and the number of comparisons.', 'دوّر بالـ sequential search على 20 و 15 و 21 و 31، واكتب ترتيب المقارنات وعددها.')}
          <${Count} />`, t('Sheet 3, question 1 A', 'شيت 3: سؤال 1 A')),

        page(Q(mq('s15', /key 15 in the list/), mq('lb1', /^The best case for linear search O \( n log n/)), t('Questions on linear search', 'أسئلة على البحث الخطي')),
        page(Q(mq('s31', /sequential search for the key 31/), mq('lb2', /^The best case for linear search algorithm/))),

        page(html`
          <${Box} kind="exam" title=${t('Written, Final 2023/2024 (both papers), 5 marks', 'سؤال مقالي، فاينل 2023/2024 (الورقتين)، 5 درجات')}>${S('"Explain Linear search Pseudocode." and "Explain Linear search algorithm."', 'اشرح الـ pseudocode، وفي الورقة التانية اشرح الـ algorithm.')}</${Box}>
          ${S('Try it on paper first. Then compare:', 'جرّب على ورقة الأول، وبعدين قارن:')}
          <${Reveal} id="ess-lin" label=${t('What a full answer has', 'الإجابة الكاملة فيها إيه')}><${UL} items=${A ? ['<b>التعريف</b>: بحث بسيط بيعدي على العناصر واحد واحد، ولو لقى المطلوب يرجعه، وإلا يكمل للآخر.', '<b>الـ pseudocode</b> أو الـ 8 خطوات، حسب المطلوب.', '<b>الشرح</b>: بياخد list وقيمة، الـ loop بتاخد العناصر من الأول للآخر، لو طابق نرجع المكان ونقف، ولو خلصت يبقى مش موجود.', '<b>الـ complexity</b>: أحسن حالة <bdi dir="ltr">O(1)</bdi> أول عنصر، وأسوأ حالة <bdi dir="ltr">O(n)</bdi> آخر عنصر أو مش موجود. ومش لازم ترتيب.', '<b>مثال</b>: ندور على 20 في <bdi dir="ltr">10 50 30 70 80 60 20 90 40</bdi> ونلاقيه عند index 6 بعد 7 مقارنات.'] : ['<b>Definition</b>: a very simple search; a sequential search over all items one by one; a match is returned, otherwise it continues till the end.', '<b>The pseudocode</b>, or the 8 steps, as asked.', '<b>Explanation</b>: it takes a list and a value; the loop takes the items from first to last; on a match return the location and stop; if the loop ends, the value is not there.', '<b>Complexity</b>: best O(1), the first item; worst O(n), the last or missing. No sorting needed.', '<b>Example</b>: 20 in 10 50 30 70 80 60 20 90 40 is found at index 6 after 7 comparisons.']} /></${Reveal}>`, t('Written question', 'سؤال مقالي')),

        page(html`
          <${H1}>${t('Binary search: throw half away', 'الـ binary search: ارمي النص')}</${H1}>
          <${Def}>${X('<b>2026 slides:</b> a searching algorithm that operates on a <b>sorted</b> or monotonic search space, repeatedly dividing it into <b>halves</b> to find a target value or optimal answer in logarithmic time <b>O(log N)</b>.', '<b>سلايدات 2026:</b> خوارزم بحث بيشتغل على بيانات <b>مترتبة</b> (sorted أو monotonic)، وبيقسمها <b>نصين</b> كل مرة لحد ما يلاقي القيمة، في وقت <b><bdi dir="ltr">O(log N)</bdi></b>.')}</${Def}>
          <${Def}>${X('<b>Older slides and Lab 3:</b> a <b>fast search algorithm</b> with run-time complexity of <b>O(log n)</b>. It works on the principle of <b>divide and conquer</b>. For it to work properly, the data collection should be in the <b>sorted form</b>.', '<b>السلايدات القديمة و Lab 3:</b> بحث <b>سريع</b> وقته <b><bdi dir="ltr">O(log n)</bdi></b>، ماشي بمبدأ <b>divide and conquer</b>، ولازم البيانات تكون <b>مترتبة</b>.')}</${Def}>
          <${Grow} />
          <${Hand} red=${true}>${t('three words for the exam: sorted, halves, O(log n)', 'تلات كلمات للامتحان: مترتب، نصين، لوغاريتم')}</${Hand}>`, t('Binary search', 'البحث الثنائي')),

        page(html`
          <${H2}>${t('The middle, then one question', 'هات النص واسأل سؤال واحد')}</${H2}>
          ${U('mid = low + (high - low) / 2')}
          ${S('Integer division: 4.5 becomes <b>4</b>. It equals (low + high) / 2, but it cannot overflow for very big indexes ‡.', 'القسمة صحيحة: يعني <bdi dir="ltr">4.5</bdi> تبقى <b>4</b>. وهي نفسها <bdi dir="ltr">(low + high) / 2</bdi> بس أأمن مع الأرقام الكبيرة جدًا ‡.')}
          <${TB} cols="auto 1fr" rows=${A ? [['المطلوب = النص', '<b>لقيناه</b>، نقف'], ['المطلوب أصغر', 'نكمل في النص <b>الشمال</b>: <bdi dir="ltr">high = mid - 1</bdi>'], ['المطلوب أكبر', 'نكمل في النص <b>اليمين</b>: <bdi dir="ltr">low = mid + 1</bdi>'], ['لما <bdi dir="ltr">low &gt; high</bdi>', 'مفيش حاجة فاضلة: <b>مش موجود</b>']] : [['key = middle', '<b>found</b>, stop'], ['key smaller', 'continue in the <b>left</b> half: high = mid - 1'], ['key larger', 'continue in the <b>right</b> half: low = mid + 1'], ['low &gt; high', 'nothing is left: <b>not found</b>']]} />
          <${Box} kind="watch">${S('mid itself is already checked, so it leaves too: <b>- 1</b> or <b>+ 1</b>. With low = mid the loop can run for ever.', 'النص نفسه اتقارن خلاص، فبيخرج هو كمان: <bdi dir="ltr"><b>- 1</b></bdi> أو <bdi dir="ltr"><b>+ 1</b></bdi>. لو كتبت <bdi dir="ltr">low = mid</bdi> ممكن الـ loop متخلصش أبدًا.')}</${Box}>`, t('The middle', 'حساب النص')),

        page(html`
          ${S('The slide searches for <b>7</b>: the middles are 2, 6, 7, so three comparisons. If mid is smaller, take the right half, else the left half.', 'السلايد بتدور على <b>7</b>: عناصر النص 2 و 6 و 7، يعني 3 مقارنات. لو النص أصغر خد اليمين، وإلا خد الشمال.')}
          ${fig('al-4-bin', 'Low, High, Mid, one row at a time', 'املا الجدول صف صف')}`, t('The stepper', 'خطوة خطوة')),

        page(html`
          ${S('<b>Why sorted?</b> Only then does one comparison prove that a <b>whole half</b> cannot hold the key. Search the unsorted list for 21 and watch it fail.', '<b>ليه لازم ترتيب؟</b> عشان ساعتها بس المقارنة الواحدة بتأكد إن <b>نص كامل</b> مفيهوش الرقم. دوّر على 21 في القايمة اللي مش مترتبة وشوف.')}
          ${fig('al-4-sorted', 'Unsorted against sorted', 'مش مترتب قصاد مترتب')}`, t('Why sorted?', 'ليه لازم ترتيب؟')),

        page(Q(mq('basic', /^The basic operation of the/)), t('Questions on the idea', 'أسئلة على الفكرة')),
        page(html`
          <${H1}>${t('BSearch: with a loop', 'خوارزم BSearch بالـ loop')}</${H1}>
          <${Code} lines=${['Algorithm BSearch (A, n, key)', '{ Low=1, High = n;', '  while Low<=High do', '  { Mid = (Low+High)/2;', '    If key = A[Mid] then', '      return Mid;', '    If key < A[Mid] then', '      High = Mid-1;', '    else', '      Low = Mid+1;', '  } // end while', '} // end alg.']} />
          ${S('It counts positions from <b>1 to n</b>; in Java use 0 and n - 1. The slide has no line after the loop: add <b>return 0</b> for "not found" ‡.', 'بيعد الأماكن من <b>1 لـ n</b>، وفي الـ Java من 0 لـ <bdi dir="ltr">n - 1</bdi>. السلايد مكتبتش سطر بعد الـ loop: زود <b><bdi dir="ltr">return 0</bdi></b> يعني مش موجود ‡.')}
          <${Two} a=${[t('Iterative', 'بالـ loop'), t('O(log n) time and <b>O(1)</b> space.', 'وقت <bdi dir="ltr">O(log n)</bdi> ومساحة <b><bdi dir="ltr">O(1)</bdi></b>.')]} b=${[t('Recursive', 'بالـ recursion'), t('O(log n) time and <b>O(log n)</b> space.', 'وقت <bdi dir="ltr">O(log n)</bdi> ومساحة <b><bdi dir="ltr">O(log n)</bdi></b>.')]} />`, t('Iterative: BSearch', 'خوارزم BSearch')),

        page(html`
          ${S('The slide\'s example, key 21: M = 4, then 6, then 5. Found at <b>position 5</b>.', 'مثال السلايد، بندور على 21: الـ M بقت 4 وبعدين 6 وبعدين 5. لقيناه في <b>المكان 5</b>.')}
          ${fig('al-4-code', 'Be the computer: run BSearch', 'خليك إنت الكمبيوتر وشغّل BSearch')}`, t('BSearch, line by line', 'كود BSearch سطر سطر')),

        page(Q(mq('m21', /^Iterative binary search for key = 21/)), t('Lecture questions on tracing', 'أسئلة المحاضرة على التتبع')),
        page(Q(mq('e31', /^To find 31 in 10 14/), mq('fast', /^Binary search is a fast search algorithm/))),

        page(html`
          ${S('Draw the middles as a <b>tree</b>. The level of a position is the number of comparisons it needs. Min = <b>O(1)</b>, the key is in the middle. Max = <b>O(log n)</b>, the last level.', 'ارسم عناصر النص كـ <b>شجرة</b>. مستوى المكان هو عدد المقارنات بتاعته. أقل حاجة <b><bdi dir="ltr">O(1)</bdi></b> لما الرقم في النص، وأقصى حاجة <b><bdi dir="ltr">O(log n)</bdi></b> في آخر مستوى.')}
          ${fig('al-4-tree', 'The analysis tree', 'شجرة التحليل')}`, t('The analysis tree', 'شجرة التحليل')),
        page(html`
          ${S('For 7 positions the levels hold 1, 2 and 4. So 3 levels cover 7, 4 levels cover up to 15, and <b>doubling n adds only one comparison</b>.', 'مع 7 أماكن المستويات فيها 1 و 2 و 4. يعني 3 مستويات يكفوا 7، و 4 يكفوا لحد 15. <b>لو ضاعفت n بتزود مقارنة واحدة بس</b>.')}
          ${fig('al-4-grow', 'The greatest number of comparisons', 'أقصى عدد مقارنات')}`, t('At most how many?', 'بالكتير كام؟')),

        page(html`
          <${H2}>${t('Two traces to know by heart', 'اتنين traces لازم تعرفهم')}</${H2}>
          ${S('<b>Slide: find 31.</b> The first middle is 0 + (9 - 0)/2 = 4, then 7, then 5.', '<b>السلايد، بندور على 31.</b> أول نص <bdi dir="ltr">0 + (9 - 0)/2 = 4</bdi> وبعده 7 وبعده 5.')}
          <${Trace} a=${S10} k=${31} />
          ${S('<b>Lab 3: find 23.</b>', '<b>معمل 3، بندور على 23.</b>')}
          <${Trace} a=${LAB3} k=${23} names=${['L', 'H', 'M', 'A[M]']} />
          ${S('One older picture prints 23 &gt; 56. It is 23 &lt; 56 ‡.', 'فيه صورة قديمة كاتبة <bdi dir="ltr">23 &gt; 56</bdi>، والصح <bdi dir="ltr">23 &lt; 56</bdi> ‡.')}`, t('Traces: 31 and 23', 'تتبع 31 و 23')),

        page(html`
          <${H2}>${t('And when it is not there?', 'طب ولو مش موجود؟')}</${H2}>
          ${S('Lab 3, key <b>7</b>: L and H cross.', 'معمل 3 والمطلوب <b>7</b>: الـ L والـ H بيعدوا بعض.')}
          <${Trace} a=${LAB3} k=${7} names=${['L', 'H', 'M', 'A[M]']} />
          ${S('L = 2 &gt; H = 1, so the search ends: <b>Item not found</b>. Write this last line too.', 'دلوقتي <bdi dir="ltr">L = 2 &gt; H = 1</bdi> فالبحث خلص: <b>Item not found</b>. اكتب السطر الأخير ده كمان.')}
          <${Box} kind="pencil" title=${t('In the exam write', 'في الامتحان اكتب')}><${UL} items=${A ? ['الـ array ومعاه الـ indexes', 'صف لكل iteration فيه L و H و M و <bdi dir="ltr">A[M]</bdi> والقرار', 'جملة النتيجة في الآخر'] : ['the array with its indexes', 'one row for every iteration: L, H, M, A[M], decision', 'the final sentence']} /></${Box}>`, t('Not found', 'مش موجود')),

        page(html`
          <${H2}>${t('Your turn: fill the table', 'دورك: املا الجدول')}</${H2}>
          <${Fill} id="fillA" sets=${[{ t: 'Slide 31', a: S10, k: 31 }, { t: 'Lab 23', a: LAB3, k: 23 }, { t: 'Lab 7', a: LAB3, k: 7 }, { t: '1..7: 21', a: A7, k: 21, base: 1 }]} />`, t('Fill the table', 'املا الجدول')),

        page(html`
          <${H1}>${t('RBSearch: it calls itself', 'خوارزم RBSearch: بينادي نفسه')}</${H1}>
          <${Code} lines=${['Algorithm RBSearch (Low,High,key)', '{ If Low = High then', '  { If A[Low] = key then', '      return Low;', '    else return 0; }', '  else', '  { Mid = (Low+High)/2;', '    If key = A[Mid] then', '      return Mid;', '    If key < A[Mid] then', '      return RBSearch(', '            Low, Mid-1, key);', '    else return RBSearch(', '            Mid+1, High, key); }', '} // end alg.']} />
          ${S('One element left: compare it. Otherwise find mid, and return it or call the function <b>once</b>, on the left <b>or</b> on the right half.', 'لو فاضل عنصر واحد نقارنه. وإلا نجيب النص، ونرجعه أو ننادي <b>مرة واحدة</b> على الشمال <b>أو</b> اليمين.')}`, t('Recursive: RBSearch', 'خوارزم RBSearch')),

        page(html`
          <${H2}>${t('Its cost: T(n) = T(n/2) + 1', 'تكلفته بالمعادلة')}</${H2}>
          ${S('Two calls are written but only <b>one</b> runs, with half of the elements. The comparisons cost 1.', 'مكتوب نداءين بس <b>واحد</b> بس اللي بيشتغل، وعلى نص العناصر. والمقارنات بـ 1.')}
          ${U('T(n) = 1            if n = 1', 'T(n) = T(n/2) + 1   if n &gt; 1')}
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['Master', 'a = 1, b = 2, log<sub>2</sub> 1 = 0'], ['f(n) = 1', 'k = 0, p = 0'], ['Equal', 'case 2: O(n<sup>0</sup> log<sup>1</sup> n) = <b>O(log n)</b>']]} />
          ${S('That is the <b>worst</b> and the <b>average</b> case. The best case is O(1).', 'ده للـ <b>worst</b> والـ <b>average</b>. أما أحسن حالة فـ <bdi dir="ltr">O(1)</bdi>.')}
          <${Box} kind="brain" title=${t('Space', 'المساحة')}>${S('Every open call keeps its own frame on the stack, about log n deep: <b>O(log n)</b>. The loop keeps only Low, High and Mid: <b>O(1)</b>.', 'كل نداء مفتوح ليه frame على الـ stack، والعمق حوالي log n: يبقى <b><bdi dir="ltr">O(log n)</bdi></b>. أما الـ loop فمعاها 3 متغيرات بس: <b><bdi dir="ltr">O(1)</bdi></b>.')}</${Box}>`, t('T(n) and the master theorem', 'المعادلة والـ master theorem')),

        page(html`
          ${S('Key 21: RBSearch(1, 7), then (5, 7), then (5, 5). One element is left, it is 21, return <b>5</b>.', 'المطلوب 21: ننادي على <bdi dir="ltr">(1, 7)</bdi> وبعدين <bdi dir="ltr">(5, 7)</bdi> وبعدين <bdi dir="ltr">(5, 5)</bdi>. فاضل عنصر واحد وهو 21، نرجع <b>5</b>.')}
          ${fig('al-4-rec', 'The stack of calls', 'النداءات فوق بعض')}`, t('The calls on the stack', 'النداءات على الـ stack')),

        page(html`
          <${H2}>${t('A hole in the slide\'s code ‡', 'ثغرة في كود السلايد ‡')}</${H2}>
          ${S('It stops only at Low = High. Take 2 elements and a key smaller than both:', 'بيقف بس لما الحدين يتساووا. خد عنصرين ورقم أصغر من الاتنين:')}
          ${U('RBSearch(1, 2): Mid = 1, left', 'RBSearch(1, 0): Low &gt; High !')}
          ${S('1 is not equal to 0, so the function never stops correctly. A safe first line:', 'الـ 1 مش بتساوي 0، فالـ function مش هتقف صح. سطر الأمان في الأول:')}
          <${Code} lines=${['if Low > High then return 0;']} />
          <${Dumb} qa=${A ? [['ليه بيرجع 0 مش سالب 1؟', 'عشان الأماكن هنا بتبدأ من 1، فالـ 0 مش مكان حقيقي. في الـ Java الـ 0 مكان، فبنرجع سالب 1.'], ['أكتب كود السلايد ولا المتصلح؟', 'كود السلايد زي ما هو، وزود سطر الأمان. مش هيضرك.']] : [['Why 0 and not -1?', 'Positions start at 1 here, so 0 is no real place. In Java 0 is a real index, so we return -1.'], ['Which version do I write?', 'The slide\'s code, with the safe line added. It cannot hurt.']]} />`, t('A gap in the code', 'ثغرة في الكود')),

        page(Q(mq('wr', /^The worst case complexity of binary search using recursion/), mq('av', /^the average case time complexity of binary/)), t('Questions on recursion', 'أسئلة على الـ recursion')),
        page(Q(mq('rec', /^Which recurrence describes/))),
        page(html`
          <${H2}>${t('Lab 3 says it in six steps', 'معمل 3 كاتبها في 6 خطوات')}</${H2}>
          ${S('Given a sorted array A<sub>0</sub> to A<sub>n-1</sub> and a target K. The best skeleton for "explain binary search":', 'عندنا array مترتب من <bdi dir="ltr">A<sub>0</sub></bdi> لـ <bdi dir="ltr">A<sub>n-1</sub></bdi> والمطلوب K. وده أحسن هيكل لسؤال اشرح:')}
          <${TB} ltr=${true} cols="auto 1fr" rows=${[['1', 'Set L to 0 and H to n - 1.'], ['2', 'If L &gt; H, the search terminates as unsuccessful.'], ['3', 'Set m (the position of the middle element) to (L + H)/2.'], ['4', 'If K &gt; A<sub>m</sub>, set L to m + 1 and go to step 2.'], ['5', 'If K &lt; A<sub>m</sub>, set H to m - 1 and go to step 2.'], ['6', 'If K = A<sub>m</sub>, the search is done; return m.']]} />
          <${Grow} />
          <${Talk} who="lens">${X('Steps 4 and 5 go back to step <b>2</b>, not 3. That is where "not found" is noticed.', 'الخطوتين 4 و 5 بيرجعوا للخطوة <b>2</b> مش 3. هناك بنكتشف إنه مش موجود.')}</${Talk}>`, t('The lab\'s six steps', 'خطوات المعمل الستة')),

        page(html`
          <${H2}>${t('Older slides: five steps', 'السلايدات القديمة: 5 خطوات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'هات النص: <span class="ltr">middle = (initial_value + end_value) / 2</span>'], ['2', 'لو النص هو العنصر، ارجع element found والـ index'], ['3', 'لو النص <b>أكبر</b> من العنصر، نادي الـ function بـ <span class="ltr">end_value = middle - 1</span>'], ['4', 'لو النص <b>أصغر</b> من العنصر، نادي الـ function بـ <span class="ltr">start_value = middle + 1</span>'], ['5', 'خروج']] : [['1', 'Find the middle element: middle = (initial_value + end_value) / 2'], ['2', 'If middle = element, return \'element found\' and index'], ['3', 'If middle &gt; element, call the function with end_value = middle - 1'], ['4', 'If middle &lt; element, call the function with start_value = middle + 1'], ['5', 'Exit']]} />
          <${Box} kind="watch">${S('The slide prints initial_value + end_value / 2, <b>without brackets</b>. With 5 and 9 that is 5 + 4 = <b>9</b>. The middle is (5 + 9)/2 = <b>7</b>. Write the brackets ‡.', 'السلايد كاتباها <b>من غير أقواس</b>. مع 5 و 9 هتطلع <bdi dir="ltr">5 + 4 = <b>9</b></bdi>، والنص الصح <bdi dir="ltr">(5 + 9)/2 = <b>7</b></bdi>. اكتب الأقواس ‡.')}</${Box}>`, t('Older slides: 5 steps', 'القديمة: 5 خطوات')),

        page(html`
          <${H2}>${t('The recursive form, repaired ‡', 'شكل الـ recursion بعد التصليح ‡')}</${H2}>
          <${Code} lines=${['Binary Search(array,start,end,key)', 'Begin', '  if start <= end then', '    mid := start+(end-start)/2', '    if array[mid] = key then', '      return mid location', '    if array[mid] > key then', '      call binarySearch(array,', '               start, mid-1, key)', '    else when array[mid] < key then', '      call binarySearch(array,', '               mid+1, end, key)', '  else', '    return invalid location', 'End']} />
          <${Box} kind="watch">${S('The older slide <b>swaps the two calls</b>, and the handout says the same in words. If the middle is greater than the key, the key is on the <b>left</b>.', 'السلايد القديمة <b>بدلت النداءين</b>، والورقة قالت نفس الغلطة بالكلام. لو النص أكبر من المطلوب يبقى المطلوب على <b>الشمال</b>.')}</${Box}>`, t('Older slides: recursive form', 'القديمة: شكل الـ recursion')),

        page(html`
          <${H2}>${t('The older pseudocode', 'الـ pseudocode القديم')}</${H2}>
          <${Code} lines=${['Procedure binary_search', '  A = sorted array, n = its size', '  x = value to be searched', '  Set lowerBound = 1', '  Set upperBound = n', '  while x not found', '    if upperBound < lowerBound', '      EXIT: x does not exist.', '    set midPoint = lowerBound +', '     (upperBound - lowerBound) / 2', '    if A[midPoint] < x', '      set lowerBound = midPoint + 1', '    if A[midPoint] > x', '      set upperBound = midPoint - 1', '    if A[midPoint] = x', '      EXIT: x found at midPoint', '  end while    end procedure']} />
          ${S('The crossing test comes <b>first</b> inside the loop.', 'اختبار إن الحدين عدّوا بعض هو <b>أول</b> حاجة في الـ loop.')}`, t('Older slides: pseudocode', 'القديمة: الـ pseudocode')),

        page(html`
          <${H2}>${t('And once more, in words', 'ومرة كمان بالكلام')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['1', 'قارن عنصر النص بالمطلوب، ولو طابق رجّع مكانه.'], ['2', 'لو مطابقش، شوف المطلوب أكبر ولا أصغر من النص.'], ['3', 'الأكبر: كمّل يمين. الأصغر: كمّل شمال.'], ['4', 'كرر 1 و 2 و 3 لحد ما حجم الـ sub-array يبقى 1.'], ['5', 'لو المطلوب مش موجود، رجّع unsuccessful search.']] : [['1', 'Select the middle item and compare it with the key. If it matches, return its position.'], ['2', 'If not, check if the key is greater or less than the middle value.'], ['3', 'Greater: search in the right sub-array. Lower: in the left sub-array.'], ['4', 'Repeat 1, 2 and 3 until the size of the sub-array becomes 1.'], ['5', 'If the key does not exist, return an unsuccessful search.']]} />
          <${Box} kind="pencil" title=${t('Left or right?', 'شمال ولا يمين؟')}><${Sort} id="lr" bins=${A ? [['ش', 'الشمال'], ['ي', 'اليمين']] : [['L', 'left half'], ['R', 'right half']]} items=${A ? [['المطلوب أصغر من النص', 0], ['عنصر النص أصغر من المطلوب', 1], ['بنغيّر <bdi dir="ltr">high = mid - 1</bdi>', 0]] : [['key &lt; A[mid]', 0], ['A[mid] &lt; key', 1], ['high = mid - 1', 0]]} /></${Box}>`, t('Older slides: in words', 'القديمة: بالكلام')),

        page(html`
          <${Box} kind="exam" title=${t('Written, Final 2024/2025, 10 marks', 'سؤال مقالي، فاينل 2024/2025، 10 درجات')}>${S('"Explain Binary search algorithm."', 'اشرح الـ binary search algorithm.')}</${Box}>
          <${Reveal} id="ess-bin" label=${t('What 10 marks look like', 'شكل إجابة الـ 10 درجات')}><${UL} items=${A ? ['<b>التعريف</b>: بحث سريع وقته <bdi dir="ltr">O(log n)</bdi>، بمبدأ divide and conquer، والبيانات مترتبة، وبيقسم المدى نصين كل مرة.', '<b>الخطوات</b> الستة بتاعة المعمل.', '<b>الـ pseudocode</b>: خوارزم BSearch.', '<b>مثال بجدول</b>: البحث عن 31 تحت.', '<b>الـ complexity</b>: أحسن حالة <bdi dir="ltr">O(1)</bdi> في النص. أسوأ حالة <bdi dir="ltr">O(log n)</bdi>. المساحة <bdi dir="ltr">O(1)</bdi> للـ loop و <bdi dir="ltr">O(log n)</bdi> للـ recursion.'] : ['<b>Definition</b>: a fast search, O(log n), divide and conquer, sorted data, the interval is halved each time.', '<b>Steps</b>: the lab\'s six.', '<b>Pseudocode</b>: BSearch.', '<b>Example with a table</b>: 31, below.', '<b>Complexity</b>: best O(1), the key is in the middle; worst O(log n), from T(n) = T(n/2) + 1. Space O(1) with a loop, O(log n) with recursion.']} /><${Trace} a=${S10} k=${31} /></${Reveal}>`, t('Written question, 10 marks', 'سؤال مقالي بـ 10 درجات')),

        page(html`
          <${H2}>${t('Lab 3: binary search in Java', 'معمل 3: الـ binary search بالـ Java')}</${H2}>
          <${Code} lines=${['int beg=0, end= arr.length-1;', 'int mid= (beg+end)/2;', 'while (beg <= end) {', '  if (key == arr[mid]) {', '    System.out.println(', '      "Item found at index "+ mid);', '    break; }', '  if (key < arr[mid])', '    end=mid -1;', '  else', '    beg=mid +1;', '  mid= (beg+end)/2; }', 'if (beg > end)', '  System.out.println(', '      "Item not found ");']} />
          ${S('mid is computed <b>before</b> the loop and again at the <b>end</b> of every iteration.', 'الـ mid بيتحسب <b>قبل</b> الـ loop، ومرة تانية في <b>آخر</b> كل لفة.')}
          ${S('arr = {2,5,8,12,16,23,38,56,72,91}: key 23 gives index 5, 91 gives index 9, 7 gives <b>Item not found</b>.', 'مع array المعمل: 23 عند index 5، و 91 عند index 9، و 7 بيطبع <b>Item not found</b>.')}`, t('Binary search in Java', 'الـ binary search بالـ Java')),

        page(html`
          <${H2}>${t('The method version', 'نسخة الـ method')}</${H2}>
          <${Code} lines=${['int binarySearch(int arr[], int x)', '{', '  int l = 0, r = arr.length - 1;', '  while (l <= r) {', '    int m = l + (r - l) / 2;', '    if (arr[m] == x)', '      return m;', '    if (arr[m] < x)', '      l = m + 1; // ignore left', '    else', '      r = m - 1; // ignore right', '  }', '  return -1;   // not present', '}']} />
          ${S('It returns the index or -1. With {2, 3, 4, 10, 40} and x = 10: <b>Element found at index 3</b>.', 'بترجع الـ index أو سالب 1. مع <bdi dir="ltr">{2, 3, 4, 10, 40}</bdi> و <bdi dir="ltr">x = 10</bdi> بيطبع:<span class="ltr"><b>Element found at index 3</b></span>')}
          <${Grow} />
          <${Hand}>${t('m is computed once, at the top of the loop', 'هنا m بتتحسب مرة واحدة في أول الـ loop')}</${Hand}>`),

        page(html`
          <${H2}>${t('Or let Java do it', 'أو سيب الـ Java تعملها')}</${H2}>
          <${Code} lines=${['import java.util.Arrays;', 'Arrays.sort(intArr);', 'Arrays.binarySearch(intArr, 22);']} />
          <${TB} ltr=${true} cols="1fr 1fr auto" head=${true} rows=${[['Given', 'After sort', 'Search'], ["{'g','p','q','c','i'}", '{c, g, i, p, q}', 'g: index 1'], ['{10,20,15,22,35}', '{10, 15, 20, 22, 35}', '22: index 3']]} />
          <${Box} kind="watch">${S('Sort first. The index belongs to the <b>sorted</b> array.', 'رتّب الأول. والـ index بتاع الـ array <b>بعد الترتيب</b>.')}</${Box}>
          <${Dumb} qa=${A ? [['ولو الرقم مش موجود؟', 'رقم <b>سالب</b>، ومش شرط سالب 1. هنا الـ 21 بترجع <bdi dir="ltr">-4</bdi> ‡.']] : [['And if the key is missing?', 'It returns a <b>negative</b> number, not always -1. For 21 here it returns -4 ‡.']]} />`, t('Arrays.binarySearch', 'الـ method الجاهزة')),

        page(html`
          <${H2}>${t('Sheet 3, question 1 B: six keys', 'شيت 3: سؤال 1 B، ست أرقام')}</${H2}>
          <${Fill} id="fillB" names=${['First', 'Last', 'mid', 'List[mid]']} sets=${[26, 41, 23, 30, 5, 50].map(k => ({ a: SB, k }))} />`, t('Sheet 3, question 1 B', 'شيت 3: سؤال 1 B')),

        page(html`
          <${H2}>${t('Check yourself', 'راجع نفسك')}</${H2}>
          ${S('The solved sheet shows only 41. All six (n = 8, so at most 4 iterations):', 'حل الشيت فيه 41 بس. دي الستة كلهم، بالكتير 4 لفات:')}
          <${TB} ltr=${true} head=${true} cols="auto 1fr auto" rows=${[['Key', 'List[mid] values', 'Result'], ...[26, 41, 23, 30, 5, 50].map(k => { const r = trace(SB, k); return [String(k), r.rows.map(x => x.v).join(', '), r.at != null ? 'index ' + r.at : `First ${r.L} &gt; Last ${r.H}`]; })]} />
          ${S('26 is the <b>best case, O(1)</b>: one iteration. 41 and 50 take 4, the <b>worst case, O(log n)</b>.', 'الـ 26 <b>أحسن حالة <bdi dir="ltr">O(1)</bdi></b>: لفة واحدة. و 41 و 50 خدوا 4، وده <b>أسوأ حالة <bdi dir="ltr">O(log n)</bdi></b>.')}
          ${S('"Not found" always looks like this: First has <b>passed</b> Last. For key 5, Last even becomes -1.', 'شكل مش موجود دايمًا كده: الـ First <b>عدّت</b> الـ Last. ومع 5 الـ Last بقت <bdi dir="ltr">-1</bdi>.')}`, t('All six results', 'نتايج الست أرقام')),

        page(Q(mq('s23', /for the key 23 in 10 17/)), t('Sheet questions', 'أسئلة الشيت')),
        page(Q(mq('s30', /^Binary search for the key 30/))),

        page(html`
          <${Fireside} sub=${t("Tonight's talk: Linear and Binary. Who is really faster?", 'كلام الليلة: مين أسرع بجد؟')} />
          <${Chat} names=${['Linear', 'Binary']} lines=${A ? [
            [0, 'بتقول إنك دايمًا أسرع؟'], [1, 'مع ألف عنصر: إنت <bdi dir="ltr">1000</bdi> مقارنة وأنا 10.'], [0, 'وريني القايمة دي، مش مترتبة.'], [1, 'آه... مش هعرف أشتغل عليها.'], [0, 'ولو الرقم أول عنصر؟ أنا بمقارنة واحدة.'], [1, 'وأنا بـ 3. ماشي، مش دايمًا.'], [0, 'المترتب الكبير ليك، والباقي ليا.']
          ] : [
            [0, 'I hear you call yourself "always faster".'], [1, '1000 elements: up to 1000 comparisons for you, 10 for me.'], [0, 'Here is a list. It is not sorted.'], [1, 'Oh. Then I cannot work.'], [0, 'And if the key is the first element? One comparison for me.'], [1, 'Three for me on the slide. Fine: not always.'], [0, 'Big and sorted: you. Unsorted: me.']
          ]} />`, t('Linear against binary', 'الـ linear قصاد الـ binary')),

        page(html`
          <${H2}>${t('Side by side', 'جنب بعض')}</${H2}>
          <${TB} head=${true} cols="auto 1fr 1fr" rows=${A ? [['', 'Linear', 'Binary'], ['البيانات', 'مترتبة أو لأ', '<b>لازم مترتبة</b>'], ['الفكرة', 'واحد واحد من الأول', 'قارن بالنص وارمي نص'], ['الأسلوب', 'sequential', 'divide and conquer'], ['الأحسن', '<bdi dir="ltr">O(1)</bdi> أول عنصر', '<bdi dir="ltr">O(1)</bdi> عنصر النص'], ['المتوسط', 'O(n)', 'O(log n)'], ['الأسوأ', '<bdi dir="ltr">O(n)</bdi> آخر عنصر أو مش موجود', 'O(log n)'], ['المساحة', 'O(1)', 'الـ loop <bdi dir="ltr">O(1)</bdi> والـ recursion <bdi dir="ltr">O(log n)</bdi>'], ['أقصى عدد مع ألف', '1000', '10']] : [['', 'Linear', 'Binary'], ['Data', 'sorted or not', '<b>must be sorted</b>'], ['Idea', 'one by one from the start', 'compare with the middle, drop one half'], ['Strategy', 'sequential', 'divide and conquer'], ['Best', 'O(1), first element', 'O(1), middle element'], ['Average', 'O(n)', 'O(log n)'], ['Worst', 'O(n), last or missing', 'O(log n)'], ['Space', 'O(1)', 'loop O(1), recursive O(log n)'], ['Most, n = 1000', '1000', '10']]} />
          ${S('On the older slides\' graph O(1) is flat, O(log n) grows very slowly, O(n) is a straight line and O(n<sup>2</sup>) rises sharply.', 'في رسمة السلايدات القديمة: الـ <bdi dir="ltr">O(1)</bdi> خط ثابت، والـ <bdi dir="ltr">O(log n)</bdi> بيطلع ببطء شديد، والـ <bdi dir="ltr">O(n)</bdi> خط مستقيم، والـ <bdi dir="ltr">O(n<sup>2</sup>)</bdi> بيطلع بسرعة.')}`, t('The comparison table', 'جدول المقارنة')),

        page(html`
          ${S('Linear wins when the data is <b>unsorted</b>, the key is at the <b>start</b>, or the array is very small.', 'الـ linear بيكسب لو البيانات <b>مش مترتبة</b>، أو الرقم في <b>الأول</b>، أو الـ array صغير جدًا.')}
          ${fig('al-4-race', 'Who wins for each key?', 'مين يكسب مع كل رقم؟')}`, t('Who wins?', 'مين يكسب؟')),

        page(html`
          <${H2}>${t('Facts the papers ask', 'معلومات بتيجي في الامتحانات')}</${H2}>
          <${TB} cols="auto 1fr" rows=${A ? [['بحث مرة واحدة', 'مش مترتبة: <b>sequential</b>. الترتيب لوحده أغلى.'], ['بحث كتير', 'رتّب مرة واحدة واستخدم binary.'], ['الـ basic operation', 'مقارنة المطلوب بعنصر النص.'], ['بنستخدمه في ‡', 'قيمة في بيانات مترتبة، lower أو upper bound، والـ debugging، واتحاد الفترات.'], ['نوع jump ‡', 'بينط بلوكات √n ووقته <bdi dir="ltr">O(√n)</bdi>. محتاج ترتيب.'], ['الـ interpolation ‡', 'بيخمن المكان من القيمة، للقيم الموزعة بانتظام. محتاج ترتيب.'], ['طريقة Horspool ‡', 'بتدور على pattern جوه نص، مش عنصر في قايمة.'], ['شجرة BST ‡', 'الأكبر في أقصى اليمين والأصغر في أقصى الشمال.']] : [['One search', 'unsorted list: <b>sequential</b>, O(n). Sorting first costs more.'], ['Many searches', 'sort once, then use binary.'], ['Basic operation', 'comparing the key with the middle element.'], ['Applications ‡', 'a value in an ordered sequence, lower or upper bound, debugging, union of intervals. Not an unordered list.'], ['Jump ‡', 'jumps in blocks of √n, O(√n). Needs sorted data.'], ['Interpolation ‡', 'guesses the place from the value; good for uniform values. Needs sorted data.'], ['Horspool ‡', 'finds a pattern in a text, not an element in a list.'], ['BST ‡', 'largest value: rightmost node. Smallest: leftmost.']]} />`, t('Other search facts', 'معلومات تانية')),

        page(Q(mq('one', /^Which method is practical/)), t('Exam corner', 'ركن الامتحان')),
        page(Q(mq('fst', /searching algorithm is fastest\s*$/), mq('bst', /^The largest value in a binary/))),
        page(Q(mq('uni', /fastest when the input array/))),
        page(Q(mq('app', /is not an application of binary/))),
        page(Q(mq('adv', /^What is the main advantage of binary/), mq('alw', /^Binary search is always faster/))),

        page(html`
          <${Bullets} items=${A ? ['الـ linear: واحد واحد، من غير ترتيب. عند index i محتاج <bdi dir="ltr">i + 1</bdi> مقارنة، ولو مش موجود n.', 'الـ linear: أحسن <bdi dir="ltr">O(1)</bdi> ومتوسط <bdi dir="ltr">(n + 1)/2</bdi> وأسوأ <bdi dir="ltr">O(n)</bdi>.', 'الـ binary: بيانات <b>مترتبة</b>، قارن بالنص، وارمي نص.', 'الأصغر شمال: <bdi dir="ltr">high = mid - 1</bdi>. والأكبر يمين: <bdi dir="ltr">low = mid + 1</bdi>.', 'مش موجود لما <bdi dir="ltr">low &gt; high</bdi>. اكتب السطر ده.', 'المعادلة <bdi dir="ltr">T(n) = T(n/2) + 1</bdi> وناتجها <bdi dir="ltr">O(log n)</bdi>.', 'المساحة: الـ loop <bdi dir="ltr">O(1)</bdi> والـ recursion <bdi dir="ltr">O(log n)</bdi>.', 'أقصى عدد مقارنات <bdi dir="ltr">floor(log<sub>2</sub> n) + 1</bdi> ‡.', 'كلمة <b>always faster</b> غلط.'] : ['Linear: one by one, no sorting needed. Index i needs i + 1 comparisons, a missing key n.', 'Linear: best O(1), average (n + 1)/2, worst O(n).', 'Binary: <b>sorted</b> data, compare with the middle, drop a half.', 'Smaller goes left: high = mid - 1. Larger goes right: low = mid + 1.', 'Not found when low &gt; high. Write that line.', 'T(n) = T(n/2) + 1 = O(log n).', 'Space: loop O(1), recursion O(log n).', 'At most floor(log<sub>2</sub> n) + 1 comparisons ‡.', '"Always faster" is false.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Found at index: you', 'لقيناك!')}</${H1}>
            <${P}>${t('You filled the tables by hand. Now test it.', 'مليت الجداول بإيدك. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [4], t: Date.now() } }}>${t('Take the Lecture 4 quiz', 'حل كويز المحاضرة 4')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 4, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 4, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
