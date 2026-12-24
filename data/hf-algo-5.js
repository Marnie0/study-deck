// Head First chapter for Analysis of Algorithms Lecture 5 (built on hf.js), English + Egyptian Arabic, same pages in both.
// Merge sort (algorithm, trees, the merge step with infinity, analysis, older programs) and quick sort (pivot right, Hoare, pp L H, median of three, performance, the moving pivot).
// The reader does real merges and real passes: every step is checked against the lecture's algorithms, which run in this file.
(function () {
  const H = window.HF; H.chapters.algo = H.chapters.algo || {};
  const { html, T } = H.K;
  const useAr = () => H.K.useKit().lang === 'ar';

  if (!document.getElementById('hf-css-algo5')) {
    const s = document.createElement('style'); s.id = 'hf-css-algo5';
    s.textContent = `
.hfb .hf-algo5-tb{ display:grid; border:1.5px solid var(--hf-line); border-radius:7px; overflow:hidden; }
.hfb .hf-algo5-tb > span{ padding:4px 7px; font:500 13.5px/1.3 var(--body); border-top:1px solid var(--hf-grey2); color:var(--ink); overflow-wrap:break-word; }
.hfb .hf-algo5-tb > span.h{ font-weight:800; background:var(--hf-line); color:var(--paper); border-top:0; } .hfb .hf-algo5-tb > span.k{ font-weight:700; background:var(--hf-grey); }
.hf-ar .hf-algo5-tb:not([dir="ltr"]) > span{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; }
.hfb .hf-algo5-two{ display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.hfb .hf-algo5-two > div{ border:1.6px solid var(--hf-line); border-radius:8px; padding:7px 8px; background:var(--paper); min-width:0; } .hfb .hf-algo5-two > div:first-child{ border-color:var(--hf-k); }
.hfb .hf-algo5-two b.t{ display:block; font:800 15px/1.2 var(--body); margin-bottom:3px; color:var(--ink); } .hfb .hf-algo5-two p{ margin:0; font-size:13.5px; line-height:1.32; color:var(--ink); } .hf-ar .hf-algo5-two p{ line-height:1.52; }
.hfb .hf-algo5-u{ margin:0; direction:ltr; text-align:left; white-space:pre-wrap; font:700 13.5px/1.55 var(--mono); color:var(--ink); padding:6px 9px; background:var(--hf-grey); border-left:3px solid var(--hf-k); } .hfb .hf-algo5-u b{ color:var(--hf-k); }
.hfb .hf-algo5-game{ border:2px solid var(--hf-line); border-radius:8px; padding:8px; display:grid; gap:7px; background:var(--paper); }
.hfb .hf-algo5-c{ display:grid; gap:2px 3px; direction:ltr; text-align:center; } .hfb .hf-algo5-c i{ font:600 13px/1.1 var(--mono); font-style:normal; color:var(--graphite); } .hfb .hf-algo5-c u{ font:800 13px/16px var(--mono); min-height:16px; text-decoration:none; color:var(--hf-k); white-space:nowrap; }
.hfb .hf-algo5-c button, .hfb .hf-algo5-c b{ min-width:0; height:36px; padding:0; display:grid; place-items:center; font:700 15px/1 var(--mono); border-radius:6px; border:1.5px solid var(--faint); background:var(--paper); color:var(--ink); }
.hfb .hf-algo5-c button{ cursor:pointer; border-color:var(--hf-line); } .hfb .hf-algo5-c button:disabled{ cursor:default; opacity:.45; border-color:var(--faint); } .hfb .hf-algo5-c .pv{ background:var(--hf-line); color:var(--paper); opacity:1 !important; } .hfb .hf-algo5-c .fin{ border-color:var(--ok); box-shadow:0 0 0 1px var(--ok); opacity:1 !important; } .hfb .hf-algo5-c .bad{ border-color:var(--hf-red); box-shadow:0 0 0 1.5px var(--hf-red); } .hfb .hf-algo5-c .mk{ border-color:var(--hf-k); box-shadow:0 0 0 1.5px var(--hf-k); opacity:1 !important; } .hfb .hf-algo5-c b.em{ border-style:dashed; }
.hfb .hf-algo5-cap{ margin:0; font-size:14px; line-height:1.35; color:var(--ink); min-height:38px; } .hf-ar .hf-algo5-cap{ font-family:"IBM Plex Sans Arabic", var(--body); line-height:1.5; min-height:42px; direction:rtl; text-align:right; }
.hfb .hf-algo5-r{ margin:0; font:600 13px/1.5 var(--mono); direction:ltr; text-align:left; color:var(--ink); white-space:nowrap; } .hfb .hf-algo5-r b{ color:var(--hf-k); }
.hfb .hf-algo5-ch{ display:grid; grid-template-columns:1fr 1fr; gap:6px; } .hfb .hf-algo5-ch button{ min-width:0; font:700 13.5px/1.2 var(--body); min-height:36px; padding:3px 5px; border-radius:6px; border:1.5px solid var(--hf-line); background:var(--paper); color:var(--ink); cursor:pointer; } .hfb .hf-algo5-ch button:disabled{ opacity:.35; cursor:default; } .hf-ar .hf-algo5-ch button{ font-family:"IBM Plex Sans Arabic", var(--body); }
.hfb .hf-algo5-lr{ display:grid; grid-template-columns:20px minmax(0,1fr); gap:6px; align-items:center; direction:ltr; font:800 15px/1 var(--mono); }
`;
    document.head.appendChild(s);
  }

  /* the lecture's algorithms, run for real: every row on the screen comes from here */
  const fl = Math.floor;
  // one pass (one partition). Each step: a = the array after it, L and H = the pointers, pp = place of the pivot, t = what happened, sw = the two places that changed
  const PART = {
    // Sheet 3: pp = first, L looks for > pivot, H looks for <= pivot, at the end swap pp with H
    first(a, l, h) { const S = [], p = a[l]; let L = l + 1, H = h; const add = (t, sw) => S.push({ t, a: a.slice(), L, H, pp: l, sw }); add('start');
      for (;;) { while (L <= h && a[L] <= p) L++; while (a[H] > p) H--; if (L < H) { add('stop'); [a[L], a[H]] = [a[H], a[L]]; add('swap', [L, H]); } else { add('cross'); [a[l], a[H]] = [a[H], a[l]]; S.push({ t: 'put', a: a.slice(), pp: H, sw: [l, H] }); return [H, S]; } } },
    // the slide's partitionFunc with the corrected start (left - 1 and right)
    last(a, l, h) { return fromRight(a, l, h, l - 1, h); },
    // the same function as the slide prints it (left and right - 1)
    printed(a, l, h) { return fromRight(a, l, h, l, h - 1); },
    // Hoare as on the slide: swap first, test after, then undo the last swap; i stops at the end of the range
    hoare(a, l, h) { const S = [], p = a[l]; let L = l, H = h + 1; const add = (t, sw) => S.push({ t, a: a.slice(), L, H, pp: l, sw }); add('start');
      do { do L++; while (L < h && a[L] < p); do H--; while (a[H] > p); add('stop'); [a[L], a[H]] = [a[H], a[L]]; add('swap', [L, H]); } while (L < H);
      [a[L], a[H]] = [a[H], a[L]]; add('undo', [L, H]); [a[l], a[H]] = [a[H], a[l]]; S.push({ t: 'put', a: a.slice(), pp: H, sw: [l, H] }); return [H, S]; },
    // the older slides' Java code: the pivot (loc) itself moves
    moving(a, l, h) { const S = []; let L = l, H = h, loc = l; const add = (t, sw) => S.push({ t, a: a.slice(), L, H, pp: loc, sw }); add('start');
      for (;;) { while (a[loc] <= a[H] && loc !== H) H--; if (loc === H) break; add('stopR'); [a[loc], a[H]] = [a[H], a[loc]]; loc = H; add('swap', [L, H]);
        while (a[loc] >= a[L] && loc !== L) L++; if (loc === L) break; add('stopL'); [a[loc], a[L]] = [a[L], a[loc]]; loc = L; add('swap', [L, H]); }
      S.push({ t: 'put', a: a.slice(), L, H, pp: loc, sw: [loc, loc] }); return [loc, S]; }
  };
  function fromRight(a, l, h, L, H) { const S = [], p = a[h], add = (t, sw) => S.push({ t, a: a.slice(), L, H, pp: h, sw }); add('start');
    for (;;) { while (a[++L] < p); while (H > 0 && a[--H] > p); if (L >= H) break; add('stop'); [a[L], a[H]] = [a[H], a[L]]; add('swap', [L, H]); }
    add('cross'); [a[L], a[h]] = [a[h], a[L]]; S.push({ t: 'put', a: a.slice(), pp: L, sw: [L, h] }); return [L, S]; }
  // the whole quick sort: one pass per range of two or more, the left part first
  function quick(arr, v) { const a = arr.slice(), P = []; (function go(l, h) { if (l >= h) return; const p = a[v === 'last' || v === 'printed' ? h : l], [m, S] = PART[v](a, l, h); P.push({ l, h, p, m, S, out: a.slice() }); go(l, m - 1); go(m + 1, h); })(0, a.length - 1); return P; }
  // merge of two sorted lists: what was compared, what was taken; the rest is copied without comparing
  function mergeSteps(B, C) { const S = [], A = []; let i = 0, j = 0; while (i < B.length && j < C.length) { const x = B[i], y = C[j], left = x <= y; A.push(left ? x : y); left ? i++ : j++; S.push({ x, y, left, i, j, A: A.slice() }); } const rest = i < B.length ? B.slice(i) : C.slice(j); return { S, rest, side: i < B.length ? 0 : 1, out: A.concat(rest) }; }
  // the tree of merge sort. big = 0: floor(n/2) to the left (slide), 1: the extra one to the left (Sheet 3)
  function msTree(arr, big, l = 0, d = 0) { const n = arr.length; if (n === 1) return { a: arr, l, d, n, out: arr, cmp: 0, depth: d }; const m = fl((n + (big ? 1 : 0)) / 2), x = msTree(arr.slice(0, m), big, l, d + 1), y = msTree(arr.slice(m), big, l + m, d + 1), g = mergeSteps(x.out, y.out); return { a: arr, l, d, n, x, y, out: g.out, cmp: g.S.length, g, depth: Math.max(x.depth, y.depth) }; }

  const cols = n => ({ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }), L2 = s => `<bdi dir="ltr">${s}</bdi>`;
  // do the passes yourself: tap where L stops, where H stops, then say what happens. v = first (pp, L, H) or last
  function DoPass({ id, arr, v, passes }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { i: 0, miss: 0 }), P = quick(arr, v).slice(0, passes), first = v === 'first';
    const K1 = P.flatMap((p, k) => p.S.filter(s => s.t === 'stop' || s.t === 'cross').flatMap(s => [{ k, s, q: 'L', at: s.L }, { k, s, q: 'H', at: s.H }, { k, s, q: 'do', at: s.t === 'stop' ? 0 : 1 }]));
    const end = st.i >= K1.length, t = K1[Math.min(st.i, K1.length - 1)], p = P[t.k], s = t.s, a = end ? p.out : s.a, past = p.h + 1, sorted = arr.slice().sort((x, y) => x - y);
    const go = x => setSt(x === t.at ? { i: st.i + 1, miss: st.miss } : { i: st.i, miss: st.miss + 1, bad: x });
    const sg = first ? ['&gt;', '&lt;='] : ['&gt;=', '&lt;='], ask = t.q === 'L' ? [`Pass ${t.k + 1}, pivot ${p.p}. Tap the place where <b>L</b> stops (first value ${sg[0]} ${p.p}).`, `الـ pass ${t.k + 1} والـ pivot بـ ${p.p}. دوس على المكان اللي <b>L</b> هتقف عنده: أول قيمة ${L2(sg[0] + ' ' + p.p)}.`]
      : t.q === 'H' ? [`Now <b>H</b>, from the right: first value ${sg[1]} ${p.p}.`, `دلوقتي <b>H</b> من اليمين: أول قيمة ${L2(sg[1] + ' ' + p.p)}.`] : [`L = ${s.L}, H = ${s.H}. What now?`, `عندنا ${L2(`L = ${s.L}, H = ${s.H}`)}. نعمل إيه؟`];
    const no = st.bad == null ? null : t.q === 'do' ? (t.at ? ['Look at the two places: L is not before H any more.', 'بص على المكانين: الـ L مبقتش قبل H.'] : ['L is still before H, so the pass is not finished.', 'الـ L لسه قبل H، يعني الـ pass لسه ما خلصتش.']) : st.bad === past ? ['No, there is a value in the range that stops L.', 'لأ، فيه قيمة جوه الجزء هتوقف L.'] : t.at === past && t.q === 'L' ? ['Nothing in the range stops L.', 'مفيش حاجة في الجزء هتوقف L.'] : [`Not place ${st.bad} (value ${a[st.bad]}). Walk one step at a time.`, `مش مكان ${st.bad} وقيمته ${a[st.bad]}. امشي خطوة خطوة.`];
    const okd = new Set(P.slice(0, end ? passes : t.k).map(q => q.m)), pos = first ? p.l : p.h;
    return html`<div className="hf-algo5-game hf-in"><div className="hf-algo5-c" style=${cols(a.length)}>${a.map((_, j) => html`<i key=${'i' + j}>${j}</i>`)}
        ${a.map((x, j) => { const inR = j >= p.l && j <= p.h, can = !end && t.q !== 'do' && (inR || j === t.at); return html`<button key=${j} disabled=${!can} aria-label=${'Place ' + j + ', value ' + x} onClick=${() => go(j)} className=${okd.has(j) ? 'fin' : !end && j === pos ? 'pv' : st.bad === j && t.q !== 'do' ? 'bad' : !end && ((t.q !== 'L' && j === s.L) || (t.q === 'do' && j === s.H)) ? 'mk' : ''}>${x}</button>`; })}
        ${a.map((_, j) => html`<u key=${'u' + j}>${end ? '' : [j === pos && 'pp', t.q !== 'L' && j === s.L && 'L', t.q === 'do' && j === s.H && 'H'].filter(Boolean).join('')}</u>`)}</div>
      <p className="hf-algo5-cap">${T(end ? (ar ? `خلصت! عدد الغلطات: ${st.miss}.` : `Done. Wrong taps: ${st.miss}.`) : no ? no[ar ? 1 : 0] : ask[ar ? 1 : 0])}</p>
      <div className="hf-algo5-ch"><button disabled=${end || t.q === 'H'} onClick=${() => go(t.q === 'L' ? past : 0)}>${!end && t.q === 'do' ? (ar ? 'بدّل L مع H' : 'Swap L and H') : (ar ? 'الـ L عدت الآخر' : 'L ran past the end')}</button>
        <button disabled=${end || t.q !== 'do'} onClick=${() => go(1)}>${first ? (ar ? 'عدوا بعض: pp مع H' : 'Crossed: swap pp, H') : (ar ? 'عدوا بعض: pp مع L' : 'Crossed: swap pp, L')}</button></div>
      <div>${P.map((q, k) => html`<p key=${k} className="hf-algo5-r">${T(`${k + 1}: ` + (end || k < t.k ? q.out.map((x, j) => j === q.m ? `<b>${x}</b>` : x).join(' ') : '. . .'))}</p>`)}</div>
      <div className="hf-row"><button className="hf-btn" onClick=${() => setSt({ i: 0, miss: 0 })}>${ar ? 'من الأول' : 'Start again'}</button>${!end && html`<button className="hf-btn" onClick=${() => setSt({ i: st.i + 1, miss: st.miss })}>${ar ? 'ورّيني الخطوة دي' : 'Show this step'}</button>`}</div></div>`;
  }
  // do one merge yourself: tap the element that is copied next
  function DoMerge({ id, B, C }) {
    const ar = useAr(), [st, setSt] = H.K.useSlot(id, { i: 0, miss: 0 }), m = mergeSteps(B, C), N = m.S.length, end = st.i >= N, last = st.i ? m.S[Math.min(st.i, N) - 1] : { i: 0, j: 0, A: [] }, A = end ? m.out : last.A, n = B.length + C.length, w = Math.max(B.length, C.length);
    const tap = left => setSt(left === m.S[st.i].left ? { i: st.i + 1, miss: st.miss } : { i: st.i, miss: st.miss + 1, bad: left ? 0 : 1 });
    const x = end ? null : m.S[st.i], cap = end ? (ar ? `واحدة خلصت، فالباقي ${L2(m.rest.join(' '))} اتنسخ من غير مقارنة. المجموع <b>${N}</b> مقارنات، وغلطاتك ${st.miss}.` : `One part is finished, so ${m.rest.join(' ')} was copied without comparing. <b>${N}</b> comparisons. Wrong taps: ${st.miss}.`) : st.bad != null ? (ar ? `لأ: قارن ${x.x} مع ${x.y} وخد الأصغر.` : `No: compare ${x.x} with ${x.y} and take the smaller.`) : (ar ? 'دوس على العنصر اللي هيتنسخ في A دلوقتي.' : 'Tap the element that is copied to A now.');
    const Row = ({ t, a, p, left }) => html`<div className="hf-algo5-lr"><span>${t}</span><div className="hf-algo5-c" style=${cols(w)}>${a.map((v, j) => html`<button key=${j} disabled=${end || j !== p} className=${j === p && st.bad === (left ? 0 : 1) && !end ? 'bad' : ''} aria-label=${t + ' ' + v} onClick=${() => tap(left)}>${v}</button>`)}</div></div>`;
    return html`<div className="hf-algo5-game hf-in"><${Row} t="B" a=${B} p=${last.i} left=${true} /><${Row} t="C" a=${C} p=${last.j} left=${false} />
      <div className="hf-algo5-lr"><span>A</span><div className="hf-algo5-c" style=${cols(n)}>${Array.from({ length: n }, (_, j) => html`<b key=${j} className=${j < A.length ? 'fin' : 'em'}>${j < A.length ? A[j] : ''}</b>`)}</div></div>
      <p className="hf-algo5-cap">${T(cap)}</p><div className="hf-row"><button className="hf-btn" onClick=${() => setSt({ i: 0, miss: 0 })}>${ar ? 'من الأول' : 'Start again'}</button></div></div>`;
  }
  // one partition was made: who can the pivot be?
  function WhoPivot({ id, arr }) {
    const ar = useAr(), [p, setP] = H.K.useSlot(id, null), ok = j => arr.every((x, i) => i < j ? x <= arr[j] : i > j ? x >= arr[j] : true), wl = j => arr.filter((x, i) => i < j && x > arr[j]), wr = j => arr.filter((x, i) => i > j && x < arr[j]);
    const cap = p == null ? (ar ? 'دوس على العنصر اللي ينفع يكون الـ pivot.' : 'Tap the element that can be the pivot.') : ok(p) ? (ar ? `صح! كل اللي على شمال ${arr[p]} أصغر، وكل اللي على يمينه أكبر.` : `Right. Everything left of ${arr[p]} is smaller, everything right of it is larger.`) : (ar ? `لأ. ${wl(p).length ? `فيه أكبر من ${arr[p]} على شماله: ${wl(p).join(' و ')}. ` : ''}${wr(p).length ? `فيه أصغر من ${arr[p]} على يمينه: ${wr(p).join(' و ')}.` : ''}` : `No. ${wl(p).length ? `Larger values on its left: ${wl(p).join(', ')}. ` : ''}${wr(p).length ? `Smaller values on its right: ${wr(p).join(', ')}.` : ''}`);
    return html`<div className="hf-algo5-game hf-in"><div className="hf-algo5-c" style=${cols(arr.length)}>${arr.map((x, j) => html`<button key=${j} aria-pressed=${String(p === j)} className=${p === j ? (ok(j) ? 'fin' : 'bad') : ''} onClick=${() => setP(j)}>${x}</button>`)}</div><p className="hf-algo5-cap">${T(cap)}</p></div>`;
  }
  const S3 = [21, 50, 14, 19, 30, 17, 40, 27, 12, 13], HOW = [35, 33, 42, 10, 14, 19, 27, 44, 26, 31], EX = [38, 27, 43, 3, 9, 82, 10], LAB = [7, 3, 2, 16, 24, 4, 11, 9];
  // the rows of the drawing: start, divide 1.., merge 1..; computed
  function treeRows(arr, big) { const t = msTree(arr, big), D = t.depth, R = []; const lv = (x, d, up) => x.d === d || !x.x ? [(up ? x.out : x.a).join(' ')] : [...lv(x.x, d, up), ...lv(x.y, d, up)]; for (let d = 0; d <= D; d++) R.push(lv(t, d, false).join(' | ')); for (let d = D - 1; d >= 0; d--) R.push(lv(t, d, true).join(' | ')); return R; }

  H.chapters.algo[5] = {
    title: 'Merge Sort and Quick Sort', kicker: 'Chapter 5', run: 'merge sort and quick sort',
    ar: { title: 'الـ Merge Sort والـ Quick Sort', kicker: 'الفصل 5', run: 'الـ merge sort والـ quick sort' },
    pages(K, kit) {
      const { H1, H2, H3, P, Hand, Def, Box, Dumb, Bullets, Talk, Fireside, Chat, Fig, Sort, Match, MCQ, Reveal, Grow, Gap, UL, Go, Code } = K;
      const A = kit.lang === 'ar', t = (en, ar) => A ? ar : en, X = (en, ar) => T(t(en, ar));
      const lec = kit.course.lectures.find(l => l.n === 5), arQ = ((window.AR && window.AR.algo && window.AR.algo.lectures && window.AR.algo.lectures[5]) || {}).quiz || [];
      const strip = s => String(s).replace(/<[^>]+>/g, '');
      // the doctors' questions (with src), found by a piece of their text
      const mq = (id, re) => { const i = lec.quiz.findIndex(x => x.src && re.test(strip(x.q))); return html`<${MCQ} id=${id} q=${lec.quiz[i]} why=${arQ[i]} />`; };
      const Q = (...m) => m.map((x, i) => html`<${Box} key=${i} kind="exam">${x}</${Box}>`);
      const page = (el, sec) => ({ el, sec }), S = (en, ar) => html`<p className="hf-p small hf-in">${X(en, ar)}</p>`;
      const TB = ({ w, rows, head, ltr }) => html`<div className="hf-algo5-tb hf-in" dir=${ltr ? 'ltr' : null} style=${{ gridTemplateColumns: w }}>${rows.map((r, i) => r.map((c, j) => html`<span key=${i + '-' + j} className=${head && i === 0 ? 'h' : j === 0 ? 'k' : ''}>${T(c)}</span>`))}</div>`;
      const Two = ({ a, b }) => html`<div className="hf-algo5-two hf-in">${[a, b].map((x, i) => html`<div key=${i}><b className="t">${T(x[0])}</b><p>${T(x[1])}</p></div>`)}</div>`;
      const U = (...s) => html`<p className="hf-algo5-u hf-in">${T(s.join('<br>'))}</p>`;
      const fig = (name, en, ar) => html`<${Fig} name=${name} head=${t(en, ar)} />`;
      const passRows = (arr, v, from, to) => quick(arr, v).slice(from, to).map((p, i) => [`${from + i + 1}`, `${p.p}`, p.out.map((x, j) => j === p.m ? `<b>${x}</b>` : x).join(' ')]);
      return [
        page(html`
          <${H2}>${t('Before we start', 'قبل ما نبدأ')}</${H2}>
          <${Box} kind="brain">${S('You have two piles of exam papers. Each pile is already in order. How do you make one ordered pile, and how many papers do you look at each time?', 'قدامك كومتين ورق امتحانات، وكل كومة مترتبة لوحدها. إزاي تعمل منهم كومة واحدة مترتبة؟ وبتبص على كام ورقة كل مرة؟')}</${Box}>
          ${S('You look only at the two top papers and take the smaller. Remember this move: it is half of this chapter.', 'بتبص على الورقتين اللي فوق بس وتاخد الأصغر. افتكر الحركة دي، لأنها نص الفصل ده.')}
          <div className="hf-howto hf-in">
            <div className="row"><span>${K.ICON.pencil}</span><span>${X('<b>You do the passes.</b> Tap the cells; the page checks every step.', '<b>إنت اللي هتعمل الـ passes.</b> دوس على الخانات والصفحة هتراجع وراك.')}</span></div>
            <div className="row"><span style=${{ color: 'var(--hf-red)' }}>${K.ICON.watch}</span><span>${X('<b>Watch it!</b> boxes are exam traps.', '<b>خلّي بالك!</b> دي فخاخ الامتحان.')}</span></div>
            <div className="row"><span className="mk">‡</span><span>${X('is not on the slides, or corrects them.', 'معناها إن الكلام مش في السلايدات، أو تصحيح ليها.')}</span></div>
          </div>
          <${Grow} /><${Hand}>${t('places count from 0', 'الأماكن بتتعد من صفر')}</${Hand}>`, t('Before we start', 'قبل ما نبدأ')),

        page(html`
          <div className="hf-open hf-in"><div className="hf-chap"><span className="n">5</span><span className="t">${A ? html`الفصل الخامس<br/>الـ Merge والـ Quick` : html`Chapter five<br/>Merge and quick sort`}</span></div>
            <${Gap} h=${8} /><${H1}>${t('Cut First, Sort Later', 'قسّم الأول ورتّب بعدين')}</${H1}></div>
          <${Talk} who="dev">${X('Bubble sort took all night. Is there a faster way?', 'الـ bubble sort قعد طول الليل. مفيش أسرع؟')}</${Talk}>
          <${Talk} who="cpu" flip=${true}>${X('Yes: <b>divide and conquer</b>. Two sorts do it, each in its own way.', 'فيه: <b>divide and conquer</b>. اتنين بيعملوها، وكل واحد بطريقته.')}</${Talk}>
          <${Two} a=${[t('Merge sort', 'الـ merge sort'), t('Cuts without thinking, works hard when it <b>combines</b>.', 'بيقسم من غير تفكير، ويتعب وهو <b>بيجمع</b>.')]} b=${[t('Quick sort', 'الـ quick sort'), t('Works hard when it <b>cuts</b>, combining is free.', 'بيتعب وهو <b>بيقسم</b>، والتجميع ببلاش.')]} />`),

        page(html`
          <${H1}>${t('Merge sort', 'الـ Merge sort')}</${H1}>
          <${Def}>${X('Merge sort is a sorting technique based on the <b>divide and conquer</b> technique. With worst case time complexity being <b>O(n log n)</b>, it is one of the most respected algorithms.', 'الـ merge sort طريقة ترتيب مبنية على <b>divide and conquer</b>. أسوأ حالة فيها <bdi dir="ltr"><b>O(n log n)</b></bdi>، وعشان كده من أكتر الـ algorithms المحترمة.')}</${Def}>
          <${TB} w="auto 1fr" rows=${A ? [['Divide', 'نقسم الـ n عنصر <b>نصين</b> متساويين'], ['Conquer', 'نرتب كل نص: ننادي merge sort تاني'], ['Combine', '<b>ندمج</b> النصين المترتبين في array واحدة']] : [['Divide', 'the n elements into two equal halves'], ['Conquer', 'sort each half by calling merge sort again'], ['Combine', '<b>merge</b> the two sorted halves into one sorted array']]} />
          <${Grow} /><${Hand} arrow="up">${t('three words, in this order', 'تلات كلمات بالترتيب ده')}</${Hand}>`, t('Merge sort: the idea', 'فكرة الـ merge sort')),

        page(html`
          <${H2}>${t('Where does the cutting stop?', 'التقسيم بيقف فين؟')}</${H2}>
          <${P}>${X('At <b>one element</b>. An array of one element is already sorted, so it is returned as it is: the <b>base case</b>.', 'عند <b>عنصر واحد</b>. العنصر الواحد مترتب لوحده، فبنرجعه زي ما هو: ده الـ <b>base case</b>.')}</${P}>
          <${H3}>${t('In three steps (handout, older material)', 'بـ 3 خطوات من الـ handout القديم')}</${H3}>
          <${UL} items=${A ? ['الخطوة 1: لو القايمة فيها عنصر واحد يبقى هي مترتبة، ارجع.', 'الخطوة 2: قسم القايمة نصين بالـ recursion لحد ما مينفعش تقسم تاني.', 'الخطوة 3: ادمج القوايم الصغيرة في قايمة جديدة مترتبة.'] : ['Step 1: if it is only one element in the list it is already sorted, return.', 'Step 2: divide the list recursively into two halves until it can no more be divided.', 'Step 3: merge the smaller lists into a new list in sorted order.']} />
          <${Box} kind="watch">${S('Dividing changes <b>nothing</b> in the order of the elements. All the real work is in the <b>merge</b>.', 'التقسيم <b>مش بيغير</b> ترتيب العناصر خالص. الشغل الحقيقي كله في الـ <b>merge</b>.')}</${Box}>`, t('The base case', 'الـ base case')),

        page(html`
          <${H2}>${t('Algorithm 1: Mergesort', 'الكود الأول: Mergesort')}</${H2}>
          <${Code} lines=${['ALGORITHM Mergesort(A[0..n-1])', '// sorts A in nondecreasing order', 'if n > 1', '  copy A[0 .. floor(n/2)-1] to B', '  copy A[floor(n/2) .. n-1] to C', '  Mergesort(B)', '  Mergesort(C)', '  Merge(B, C, A)']} />
          ${S('Copy the first half to B and the second half to C, sort each one <b>by calling itself</b>, then call Merge.', 'انسخ النص الأول في B والتاني في C، ورتب كل واحد <b>بإنها تنادي نفسها</b>، وبعدين نادي Merge.')}
          <${Box} kind="exam" title=${t('Final 2025/26, 4 marks', 'فاينال 25/26، عليه 4 درجات')}>${S('"Write a Merge sort algorithm to show how the list is divided then how parts are merged." The answer is this page <b>and</b> the next one.', 'السؤال طلب كتابة الـ algorithm اللي بتقسم وبعدين تدمج. الإجابة هي الصفحة دي <b>و</b>اللي بعدها.')}</${Box}>`, t('The algorithm', 'الكود')),

        page(html`
          <${H2}>${t('Algorithm 2: Merge', 'الكود التاني: Merge')}</${H2}>
          <${Code} lines=${['ALGORITHM Merge(B, C, A)', '// B: p items, C: q, both sorted', 'i = 0;  j = 0;  k = 0', 'while i < p and j < q do', '  if B[i] <= C[j]', '    A[k] = B[i];  i = i + 1', '  else', '    A[k] = C[j];  j = j + 1', '  k = k + 1', 'if i = p', '  copy C[j..q-1] to A[k..p+q-1]', 'else', '  copy B[i..p-1] to A[k..p+q-1]']} />
          <${Hand} arrow="up">${t('i = p means: B is finished', 'لما i توصل p يبقى B خلصت')}</${Hand}>`),

        page(html`
          <${H2}>${t('Three fingers: i, j, k', 'تلات صوابع: i و j و k')}</${H2}>
          <${UL} items=${A ? ['الـ <b>i</b> ماشي في B، والـ <b>j</b> ماشي في C، والـ <b>k</b> على المكان الفاضي في A.', '<b>الأصغر</b> بيروح A، وعداده هو بس اللي بيتحرك. أما k فبيتحرك كل مرة.', 'لما واحدة تخلص <b>انسخ باقي</b> التانية من غير مقارنات، لأنه مترتب أصلاً.'] : ['<b>i</b> walks in B, <b>j</b> walks in C, <b>k</b> is the next free place in A.', 'The <b>smaller</b> one goes to A[k], and only its own index moves. k moves every time.', 'When one array is finished, <b>copy the rest</b> of the other: it is already sorted, so no comparison is needed.']} />
          <${Box} kind="watch">${S('The test is <b>&lt;=</b>. For equal elements the one from B (left) goes first, so equal elements keep their order: merge sort is <b>stable</b> ‡.', 'العلامة هي <b><bdi dir="ltr">&lt;=</bdi></b>. عند التساوي بناخد من B (الشمال)، فالمتساويين بيفضلوا بترتيبهم: الـ merge sort <b>stable</b> ‡.')}</${Box}>
          ${S('<b>Odd n?</b> floor(n/2) go to B, the rest to C. For n = 7 the slide algorithm splits <b>3 + 4</b>; the Sheet 3 solution splits <b>4 + 3</b>. Both are right.', '<b>العدد فردي؟</b> مع 7 عناصر كود السلايد بيقسم <bdi dir="ltr">3 + 4</bdi>، وحل Sheet 3 بيقسم <bdi dir="ltr">4 + 3</bdi>. الاتنين صح والناتج واحد.')}`),

        page(fig('al-5-tree', 'The slide example, down and up', 'مثال السلايد: نازل وطالع'), t('Example 1: 8 3 2 9 7 1 5 4', 'المثال الأول')),

        page(html`
          <${H2}>${t('Your turn: the last merge', 'دورك: آخر دمجة')}</${H2}>
          ${S('8 elements need <b>3 levels</b> of dividing and 3 of merging, because log<sub>2</sub> 8 = 3. This is the last merge of the slide.', 'الـ 8 عناصر محتاجين <b>3 مستويات</b> تقسيم و 3 دمج، لأن الـ log للأساس 2 من 8 بـ 3. ودي آخر دمجة في السلايد.')}
          <${DoMerge} id="mg1" B=${[2, 3, 8, 9]} C=${[1, 4, 5, 7]} />
          <${Grow} /><${Hand}>${t('6 comparisons, then 8 9 come free', 'ست مقارنات، وبعدها 8 و 9 ببلاش')}</${Hand}>`),

        page(html`
          <${H2}>${t('Two more arrays from older material', 'مثالين من المادة القديمة')}</${H2}>
          <${H3}>${t('Older slides', 'السلايدات القديمة')}</${H3}>
          ${U(...treeRows([14, 33, 27, 10, 35, 19, 42, 44], 0).slice(-4).filter((_, i) => i > 0))}
          <${Box} kind="watch">${S('The handout prints 10 14 <b>33 27</b> in the middle row: a slip ‡. A merged part always comes out sorted: 10 14 27 33.', 'الـ handout كاتب في صف النص 33 قبل 27، ودي غلطة ‡. أي جزء اتدمج لازم يطلع مترتب: <bdi dir="ltr">10 14 27 33</bdi>.')}</${Box}>
          <${H3}>${t('Older lab', 'الـ lab القديم')}</${H3}>
          <${Reveal} id="lab" label=${X('Solve 7 3 2 16 24 4 11 9, then tap', 'حلها الأول: <bdi dir="ltr">7 3 2 16 24 4 11 9</bdi>')}>${U(...treeRows(LAB, 0).slice(-3))}</${Reveal}>
          <${Hand} arrow="up">${t('write only the merge rows first', 'اكتب صفوف الدمج الأول')}</${Hand}>`, t('Older examples', 'أمثلة قديمة')),

        page(fig('al-5-merge', 'The second figure: L, R and infinity', 'الرسمة التانية: L و R والـ ∞'), t('The merge step', 'خطوة الـ merge')),

        page(html`
          <${H2}>${t('Why put infinity at the end?', 'ليه نحط ∞ في الآخر؟')}</${H2}>
          ${S('It is a guard (<b>sentinel</b>). When a part is finished its next value is ∞, which is never smaller, so the other part is taken. No test "is this array finished?" is needed.', 'ده حارس (<b>sentinel</b>). لما جزء يخلص بيقف على ∞ ودي عمرها ما تبقى الأصغر، فبناخد من التاني من غير ما نسأل خلصت ولا لأ.')}
          <${H3}>${t('The figure, bottom to top', 'الرسمة من تحت لفوق')}</${H3}>
          ${U(...treeRows([5, 2, 4, 7, 1, 3, 2, 6], 0).slice(-3), '')}
          <${UL} items=${A ? ['الجزء ده هو <bdi dir="ltr">A[9..16]</bdi>، فالـ k بيمشي من 9 لحد 17.', 'الخانات <b>الغامقة</b> في L و R اتنسخت خلاص، وفي A قيم قديمة هنكتب فوقها.', 'لما القيمتين 2 و 2، خدنا اللي في <b>L</b> الأول بسبب <bdi dir="ltr">&lt;=</bdi>.'] : ['This part of A is A[9..16], so k goes from 9 to 17.', '<b>Dark cells</b> in L and R are already copied. Dark cells in A are old values that will be overwritten.', 'When both values are 2, the one from <b>L</b> goes first, because of &lt;=.']} />`),

        page(html`<${H2}>${t('Be the merge step', 'خليك إنت خطوة الـ merge')}</${H2}>${Q(mq('q-next', /which value is copied next/))}`),
        page(html`
          <${H1}>${t('The exam question', 'سؤال الامتحان')}</${H1}>
          <${Box} kind="exam" title=${t('Final 2025/26, 6 marks (= Sheet 3, Q6)', 'فاينال 25/26، عليه 6 درجات (سؤال 6 في Sheet 3)')}>${S('Apply the Merge sort algorithm to sort the data in ascending order: <b>38, 27, 43, 3, 9, 82, 10</b>', 'رتب بالـ merge sort تصاعدي:<span class="ltr"><b>38, 27, 43, 3, 9, 82, 10</b></span>')}</${Box}>
          ${S('Show how the list is <b>divided</b>, then how the parts are <b>merged</b>. Do it on paper, then check.', 'بيّن <b>التقسيم</b> وبعدين <b>الدمج</b>. حلها على ورقة وبعدين راجع.')}
          <${Reveal} id="ex38" label=${t('Show the 7 rows', 'ورّيني الـ 7 صفوف')}>${U(...treeRows(EX, 1))}${S('4 on the left, 3 on the right; 10 has nobody to merge with in the first merge row. Last merge: take 3, 9, 10, 27, 38, 43 (6 comparisons), then copy 82.', 'أربعة شمال وتلاتة يمين، والـ 10 مالوش زوج في أول صف دمج. آخر دمجة: 3 وبعدها 9 وبعدها 10 وبعدها 27 وبعدها 38 وبعدها 43، يعني 6 مقارنات، وبعدين ننسخ 82.')}</${Reveal}>`, t('The exam question', 'سؤال الامتحان')),

        page(fig('al-5-order', 'We draw row by row; the program finishes the left half first', 'إحنا بنرسم صف بصف، والبرنامج بيخلص الشمال كله الأول')),

        page(html`
          ${Q(mq('q-before', /just before the last merge/))}
          <${H3}>${t('If you split 3 + 4, like the slide code', 'لو قسمت زي كود السلايد')}</${H3}>
          ${U(treeRows(EX, 0)[1], treeRows(EX, 0).slice(-2)[0])}
          ${S('Other middle rows, the same answer.', 'صفوف النص بتختلف، والناتج واحد.')}`),


        page(html`
          <${H1}>${t('How fast is it?', 'سرعتها كام؟')}</${H1}>
          <${TB} w="auto 1fr" rows=${A ? [['Divide', 'بنحسب النص بس: <bdi dir="ltr">D(n) = Θ(1)</bdi>'], ['Conquer', 'مسألتين حجم كل واحدة نص: <bdi dir="ltr">2T(n/2)</bdi>'], ['Combine', 'الـ MERGE بتعدي على n عنصر: <bdi dir="ltr">C(n) = Θ(n)</bdi>']] : [['Divide', 'just computes the middle of the subarray: D(n) = Θ(1)'], ['Conquer', 'recursively solves two subproblems, each of size n/2: 2T(n/2)'], ['Combine', 'MERGE on an n-element subarray: C(n) = Θ(n)']]} />
          ${U('T(n) = Θ(1)            if n = 1', '<b>T(n) = 2T(n/2) + Θ(n)</b> if n > 1'.replace('> 1', '&gt; 1'))}
          ${S('<b>Master theorem:</b> a = 2 subproblems, b = 2 (divided by 2), f(n) = n. Then n<sup>log<sub>b</sub> a</sup> = n<sup>1</sup> = n, equal to f(n). The equal case (case 2):', 'بالـ <b>master theorem</b>: عندنا <bdi dir="ltr">a = 2</bdi> و <bdi dir="ltr">b = 2</bdi> و <bdi dir="ltr">f(n) = n</bdi>. الطرفين متساويين (الاتنين n)، ودي الحالة التانية:')}
          ${U('<b>T(n) = Θ(n log n)</b>')}`, t('Merge sort analysis', 'تحليل الـ merge sort')),

        page(fig('al-5-rec', 'Where n lg n comes from', 'الـ n lg n جاية منين')),

        page(html`
          <${H2}>${t('Counting to the last comparison', 'نعد المقارنات بالظبط')}</${H2}>
          ${S('Merging into n elements needs <b>at most n - 1</b> comparisons:', 'الدمج في n عنصر بياخد <b>بالكتير</b> <bdi dir="ltr">n - 1</bdi> مقارنة:')}
          ${U('T(n) = 2T(n/2) + n - 1,  T(1) = 0', 'worst = n log<sub>2</sub> n - n + 1 ‡', 'n = 8: 24 - 8 + 1 = <b>17</b>')}
          ${S('The slide leaves "= ???" and goes straight to n log n.', 'السلايد سابت العلامة <bdi dir="ltr">???</bdi> وكتبت n log n على طول.')}
          <${Two} a=${[t('Good news', 'الخبر الحلو'), t('<b>Best, average and worst are all O(n log n)</b> ‡: the splitting never looks at the values.', 'أحسن ومتوسط وأسوأ حالة كلهم <bdi dir="ltr"><b>O(n log n)</b></bdi> ‡، لأن التقسيم مش بيبص على القيم.')]} b=${[t('Bad news', 'الخبر الوحش'), t('It does <b>not sort in place</b>: Merge needs temporary space, <b>Θ(n)</b>. Its main disadvantage.', 'مش بترتب <b>in place</b>: محتاجة مساحة إضافية <bdi dir="ltr"><b>Θ(n)</b></bdi>، وده عيبها الأساسي.')]} />`),

        page(html`
          <${H2}>${t('In the lab: merge sort with indexes', 'في الـ lab: الـ merge sort بالـ index')}</${H2}>
          ${S('Recursively divide the input array into smaller subarrays, sort them, then merge them back together (older lab).', 'بنقسم الـ array لأجزاء أصغر بالـ recursion، ونرتبهم، وندمجهم تاني (الـ lab القديم).')}
          <${Code} lines=${['MergeSort(arr, left, right):', '  if left >= right', '    return', '  mid = (left + right) / 2', '  mergeSort(arr, left, mid)', '  mergeSort(arr, mid + 1, right)', '  merge(arr, left, mid, right)', 'end']} />
          ${S('left = 0 and right = n - 1 are the extreme indexes at the start.', 'في الأول الشمال بصفر، واليمين بآخر مكان وهو <bdi dir="ltr">n - 1</bdi>.')}
          <${Box} kind="watch">${S('The lab prints <b>left &gt; right</b> ‡. For one element left = right, so it would call itself for ever.', 'الـ lab كاتب <code>left &gt; right</code> ‡. مع عنصر واحد الاتنين متساويين، فهتفضل تنادي نفسها للأبد.')}</${Box}>`, t('Older merge sort programs', 'برامج الـ merge sort القديمة')),

        page(html`
          <${H2}>${t('First lab program: the merging loop', 'أول برنامج في الـ lab: لوب الدمج')}</${H2}>
          <${Code} lines=${['while (counter < out.length) {', '  if (L < left.length', '      && R < right.length) {', '    if (left[L] < right[R])', '      out[counter] = left[L++];', '    else', '      out[counter] = right[R++];', '  } else if (L == left.length)', '    out[counter] = right[R++];', '  else', '    out[counter] = left[L++];', '  counter++;', '}']} />
          ${S('We shortened its names: L = Lcounter, R = Rcounter, out = sortedArr.', 'قصّرنا الأسامي: L هي Lcounter و R هي Rcounter و out هي sortedArr.')}
          ${S('<code>divide</code> makes the new left and right arrays; <code>mergeSort</code> does the merging. The test is <code>&lt;</code>, so equal values come from the right first: <b>not stable</b> ‡.', 'الـ <code>divide</code> بتقسم، والـ <code>mergeSort</code> هي اللي بتدمج. العلامة <code>&lt;</code>، فعند التساوي بياخد من اليمين: <b>مش stable</b> ‡.')}`),

        page(html`
          <${H2}>${t('Two more programs', 'برنامجين كمان')}</${H2}>
          <${TB} w="108px 1fr" rows=${A ? [['أول برنامج', 'مع <bdi dir="ltr">8 3 2 9 7 1 5 4</bdi> بيطلع مترتب. وفي السلايدات القديمة مع <bdi dir="ltr">2 15 8 6 1</bdi> بيطلع <bdi dir="ltr"><b>1 2 6 8 15</b></bdi>'], ['تاني برنامج', 'فيه array واحدة اسمها <code>helper</code> لكل النداءات. في الآخر بننسخ باقي <b>الشمال</b> بس، لأن باقي اليمين في مكانه أصلاً'], ['كلاس MyMergeSort', 'لو <code>beg &lt; end</code> احسب mid وناد مرتين وادمج. الشمال فيه <bdi dir="ltr">mid - beg + 1</bdi> عنصر واليمين <bdi dir="ltr">end - mid</bdi>، والعلامة <code>&lt;=</code>']] : [['Lab, first', '8 3 2 9 7 1 5 4 comes out sorted. In the older slides 2 15 8 6 1 gives <b>1 2 6 8 15</b>'], ['Lab, second', 'one <code>helper</code> array for all calls. At the end only the rest of the <b>left</b> side is copied: the rest of the right side is already in place'], ['Class MyMergeSort', 'if beg &lt; end: mid, sort twice, merge. LeftArray has mid - beg + 1 elements, RightArray end - mid, and the test is &lt;=']]} />
          ${S('Outputs we ran: lab 2 with 12 11 13 5 6 7, and MyMergeSort with 90 23 101 45 65 23 67 89 34 23:', 'النواتج: البرنامج التاني مع <bdi dir="ltr">12 11 13 5 6 7</bdi>، والكلاس مع <bdi dir="ltr">90 23 101 45 65 23 67 89 34 23</bdi>:')}
          ${U(msTree([12, 11, 13, 5, 6, 7], 0).out.join(' '), msTree([90, 23, 101, 45, 65, 23, 67, 89, 34, 23], 0).out.join(' '))}`),

        page(html`
          <${H2}>${t('Lists, and letters', 'قوايم وحروف')}</${H2}>
          ${S('<b>Older pseudocode with lists:</b> while a and b have elements, if a[0] &gt; b[0] add b[0] to the end of c and remove it from b, else the same with a[0]. Then empty a into c, then b.', '<b>الـ pseudocode القديم بالقوايم:</b> طول ما a و b فيهم عناصر، شيل الأصغر من أول القايمتين وحطه في آخر c. وبعدين فضّي a في c، وبعدها b.')}
          <${Box} kind="watch">${S('Its split a[0]..a[n/2] and a[n/2+1]..a[n] does not fit indexes from 0 ‡: with two elements the first list is everything. Use a[0..n/2 - 1] and a[n/2..n - 1].', 'التقسيم بتاعه مش مظبوط لو العد من صفر ‡: مع عنصرين القايمة الأولى بتاخد كله. استخدم <bdi dir="ltr">a[0..n/2 - 1]</bdi> و <bdi dir="ltr">a[n/2..n - 1]</bdi>.')}</${Box}>
          ${S('<b>Lab assignment 1:</b> sort b o t z a. Use char[] instead of int[].', '<b>واجب الـ lab:</b> رتب الحروف b o t z a. استخدم <code>char[]</code> بدل <code>int[]</code>.')}
          <${Reveal} id="botza">${U('divide: b o | t z a   then  t | z a', 'merge:  b o     a z     a t z', '<b>' + msTree(['b', 'o', 't', 'z', 'a'], 0).out.join(' ') + '</b>')}</${Reveal}>`),
        page(html`
          <${H1}>${t('Quick sort: hire a pivot', 'الـ Quick sort: عيّن pivot')}</${H1}>
          <${Def}>${X('Quicksort <b>partitions</b> an array and then <b>calls itself recursively twice</b> to sort the two resulting subarrays. It is quite efficient for large-sized data sets.', 'الـ quicksort بتعمل <b>partition</b> للـ array، وبعدين <b>تنادي نفسها مرتين</b> على الجزئين اللي طلعوا. وكفاءتها عالية مع البيانات الكبيرة.')}</${Def}>
          ${S('<b>Pivot</b> = the partitioning element. After one partition:', 'الـ <b>pivot</b> هو العنصر اللي بنقسم حواليه. بعد partition واحدة:')}
          ${U('smaller or equal | <b>pivot</b> | larger or equal')}
          <${TB} w="auto 1fr" rows=${A ? [['Divide', 'الـ partition حوالين الـ pivot'], ['Conquer', 'رتب الجزئين بالـ recursion'], ['Combine', '<b>ولا حاجة</b>: الأجزاء في مكانها أصلاً']] : [['Divide', 'partition around the pivot'], ['Conquer', 'sort the two subarrays recursively'], ['Combine', '<b>nothing to do</b>: the parts are already in place']]} />
          ${S('Recursion stops when a part has 0 or 1 element (right - left &lt;= 0).', 'بنقف لما الجزء يبقى فاضي أو فيه عنصر واحد.')}`, t('Quick sort: the idea', 'فكرة الـ quick sort')),

        page(html`
          <${H2}>${t('The pivot is finished', 'الـ pivot خلص')}</${H2}>
          <${P}>${X('After one partition <b>the pivot is in its final position</b>. It never moves again.', 'بعد partition واحدة <b>الـ pivot في مكانه النهائي</b> ومش هيتحرك تاني.')}</${P}>
          ${S('One partition was made here. Who was the pivot?', 'هنا اتعملت partition واحدة. مين كان الـ pivot؟')}
          <${WhoPivot} id="who" arr=${[12, 7, 5, 20, 31, 25, 28]} />
          <${Box} kind="watch">${S('<b>Two subarrays, not three.</b> The pivot stands between them, but it is one finished element, not a subarray to sort.', '<b>جزئين مش تلاتة.</b> الـ pivot واقف بينهم، بس هو عنصر واحد خلص، مش جزء محتاج ترتيب.')}</${Box}>`),

        page(html`${Q(mq('q-three', /divides the entire array/), mq('q-three2', /algorithm divide the entire/))}`),

        page(html`
          <${Box} kind="watch">${S('A slide says the "average and worst-case complexity are O(n<sup>2</sup>)". Slip ‡: only the <b>worst</b> is O(n<sup>2</sup>); the <b>average is O(n log n)</b>. (The handout slips the other way: n log n for both.)', 'فيه سلايد كاتبة إن المتوسط والأسوأ الاتنين n تربيع. دي غلطة ‡: <b>الأسوأ بس</b> هو n تربيع، والمتوسط <bdi dir="ltr"><b>O(n log n)</b></bdi>. والـ handout غلطته بالعكس: n log n للاتنين.')}</${Box}>
          ${Q(mq('q-strat', /based on which strategy/))}`),

        page(html`
          <${Fireside} sub=${t('Tonight: who does the hard work?', 'الليلة: مين اللي بيتعب؟')} />
          <${Chat} names=${['Merge', 'Quick']} lines=${A ? [
            [0, 'أنا بقسم في لحظة، وأتعب وأنا بدمج.'], [1, 'وأنا بتعب في الـ partition، وبعدها مفيش دمج.'],
            [0, 'أنا <b>n log n</b> دايمًا، مهما كانت البيانات.'], [1, 'وأنا كده في المتوسط. بس لو مترتبة والـ pivot أول عنصر، ببقى n تربيع.'],
            [0, 'وعشان كده الناس بتثق فيا!'], [1, 'بس إنت محتاج array زيادة. أنا بشتغل جوه نفس الـ array.'],
            [0, 'وأنا stable ‡.'], [1, 'وأنا لأ ‡. بس الامتحان بيسميني <b>الأسرع</b>.']
          ] : [
            [0, 'I cut in a second. My work is the <b>merge</b>.'], [1, 'My work is the <b>partition</b>. Then nothing is left to combine.'],
            [0, 'I am O(n log n), <b>always</b>.'], [1, 'So am I, on average. On a sorted array with the first item as pivot I am O(n²).'],
            [0, 'That is why people trust me!'], [1, 'You need a second array, Θ(n). I sort inside the array.'],
            [0, 'I am stable ‡.'], [1, 'I am not ‡. But the exam calls me <b>the fastest</b>.']
          ]} />`, t('Merge against quick', 'الـ merge ضد الـ quick')),

        page(html`
          <${H1}>${t('Pivot is right', 'الـ pivot على اليمين')}</${H1}>
          ${S('The slide\'s first version: the pivot is the <b>last</b> element.', 'أول نسخة في السلايدات: الـ pivot هو <b>آخر</b> عنصر.')}
          <${Code} lines=${['procedure quickSort(left, right)', '  if right - left <= 0', '    return', '  else', '   pivot = A[right]', '   partition =', '    partitionFunc(left, right,', '                  pivot)', '   quickSort(left, partition - 1)', '   quickSort(partition + 1, right)', '  end if', 'end procedure']} />
          ${S('partitionFunc returns the final place of the pivot. Then sort the part <b>before</b> it and the part <b>after</b> it. The left call comes first, so the left part is finished first.', 'الـ partitionFunc بترجع المكان النهائي للـ pivot. بعدها نرتب اللي <b>قبله</b> واللي <b>بعده</b>. نداء الشمال مكتوب الأول، فالشمال بيخلص الأول.')}`, t('Pivot is right', 'الـ pivot على اليمين')),

        page(html`
          <${H2}>${t('partitionFunc, corrected', 'الـ partitionFunc بعد التصليح')}</${H2}>
          <${Code} lines=${['partitionFunc(left, right, pivot)', ' leftPointer  = left - 1', ' rightPointer = right', ' while True do', '  while A[++leftPointer] < pivot', '   // do-nothing', '  while rightPointer > 0 &&', '        A[--rightPointer] > pivot', '   // do-nothing', '  if leftPointer >= rightPointer', '   break', '  else', '   swap leftPointer, rightPointer', ' end while', ' swap leftPointer, right', ' return leftPointer']} />
          ${S('Both stop → swap and go on. Met or crossed → swap <b>leftPointer</b> with the pivot.', 'لو الاتنين وقفوا: بدّل وكمّل. ولو اتقابلوا أو عدوا بعض: بدّل اللي عند <b>leftPointer</b> مع الـ pivot.')}`),

        page(html`
          <${H2}>${t('Two repairs to the slide', 'تصليحين في السلايد')}</${H2}>
          <${Box} kind="watch">${S('The slide starts with <b>left</b> and <b>right - 1</b> ‡. But ++ and -- move <b>before</b> reading, so the first element and the one before the pivot are skipped. Write <b>left - 1</b> and <b>right</b> (as in the handout).', 'السلايد بتبدأ بـ <code>left</code> و <code>right - 1</code> ‡. بس العدادات بتتحرك <b>قبل</b> القراية، فأول عنصر واللي قبل الـ pivot بيتنطوا. اكتب <code>left - 1</code> و <code>right</code> زي الـ handout.')}</${Box}>
          ${S('We ran the printed version on the slide\'s own array. Pass 1 leaves 35 on the left of 31 and 26 on its right:', 'شغلنا النسخة المطبوعة على أرقام السلايد. أول pass سابت 35 شمال الـ 31 و 26 يمينها:')}
          ${U(quick(HOW, 'printed')[0].out.map(x => x === 31 ? '<b>31</b>' : x).join(' '))}
          ${S('<b>Cut on the new slide:</b> the last two lines (swap leftPointer, right and return leftPointer). They are in the older slides and the handout. <b>Write them.</b>', '<b>ناقص في السلايد الجديدة:</b> آخر سطرين، تبديل الـ pivot والـ return. موجودين في القديمة والـ handout، <b>فاكتبهم</b>.')}`),

        page(fig('al-5-last', 'Run both versions', 'شغّل النسختين')),

        page(html`
          <${H2}>${t('Pass 1 in detail, pivot 31', 'أول pass بالتفصيل، والـ pivot بـ 31')}</${H2}>
          ${U(HOW.join(' '), ...quick(HOW, 'last')[0].S.filter(s => s.t === 'swap').map((s, i) => `(${i + 1}) ${s.a[s.sw[1]]} and ${s.a[s.sw[0]]}<br>${s.a.join(' ')}`), `(4) crossed: 42 and 31<br>${quick(HOW, 'last')[0].out.map(x => x === 31 ? '<b>31</b>' : x).join(' ')}`)}
          ${S('Now 31 is at index 5 forever. Left part: 26 27 19 10 14. Right part: 33 44 35 42.', 'الـ 31 ثبتت في مكان 5 خلاص. الشمال <bdi dir="ltr">26 27 19 10 14</bdi> واليمين <bdi dir="ltr">33 44 35 42</bdi>.')}
          <${Grow} /><${Hand}>${t('the slide shows only the numbers; these rows come from the corrected code ‡', 'السلايد فيها الأرقام بس، والصفوف دي من الكود الصح ‡')}</${Hand}>`),

        page(html`
          <${H2}>${t('All six passes', 'الـ 6 passes كلهم')}</${H2}>
          <${TB} ltr=${true} head=${true} w="auto auto 1fr" rows=${[['Pass', 'Pivot', 'Array after the pass'], ...passRows(HOW, 'last', 0)]} />
          ${S('Passes 2 to 4 finish the left part, 5 and 6 the right part.', 'الـ passes من 2 لـ 4 للشمال، و 5 و 6 لليمين.')}`),

        page(html`
          <${H2}>${t('The handout says it in 8 steps', 'الـ handout قالها في 8 خطوات')}</${H2}>
          <${TB} w="26px 1fr" rows=${A ? [['1', 'اختار آخر مكان (أعلى index) يبقى pivot'], ['2', 'خد متغيرين يشاوروا على شمال ويمين القايمة من غير الـ pivot'], ['3', 'الشمال على أول مكان'], ['4', 'اليمين على آخر مكان'], ['5', 'طول ما قيمة الشمال أصغر من الـ pivot امشي يمين'], ['6', 'طول ما قيمة اليمين أكبر من الـ pivot امشي شمال'], ['7', 'لو 5 و 6 الاتنين وقفوا، بدّل الشمال مع اليمين'], ['8', 'لو <bdi dir="ltr">left ≥ right</bdi> يبقى مكان المقابلة هو مكان الـ pivot الجديد']] : [['1', 'choose the highest index value as pivot'], ['2', 'take two variables to point left and right of the list excluding the pivot'], ['3', 'left points to the low index'], ['4', 'right points to the high'], ['5', 'while the value at left is less than the pivot move right'], ['6', 'while the value at right is greater than the pivot move left'], ['7', 'if both step 5 and step 6 do not match, swap left and right'], ['8', 'if left ≥ right, the point where they met is the new pivot place']]} />`),
        page(html`
          <${H1}>${t('Pivot is left: Hoare', 'الـ pivot على الشمال: Hoare')}</${H1}>
          <${UL} items=${A ? ['الأولى: اختار الـ pivot: هنا <b>أول عنصر</b>.', 'التانية: رتب القايمة بحيث أول s مكان فيهم <b>أصغر من أو يساوي</b> الـ pivot، والباقي وعدده <bdi dir="ltr">n - s</bdi> <b>أكبر من أو يساوي</b>.', 'التالتة: بدّل الـ pivot مع <b>آخر عنصر في الجزء الأول</b>: كده وصل مكانه النهائي.', 'الرابعة: رتب الجزئين بالـ recursion.'] : ['(1) Select a pivot (partitioning element): here, the <b>first element</b>.', '(2) Rearrange the list so that all the elements in the first s positions are <b>smaller than or equal</b> to the pivot and all in the remaining n - s positions are <b>larger than or equal</b> to it.', '(3) <b>Exchange the pivot with the last element in the first subarray</b>: the pivot is now in its final position.', '(4) Sort the two subarrays recursively.']} />
          ${S('<b>i</b> goes right and stops at the first value &gt;= p. <b>j</b> goes left and stops at the first value &lt;= p.', 'الـ <b>i</b> بتمشي يمين وتقف عند أول قيمة <bdi dir="ltr">&gt;= p</bdi>، والـ <b>j</b> بتمشي شمال وتقف عند أول قيمة <bdi dir="ltr">&lt;= p</bdi>.')}`, t('Hoare\'s partitioning', 'تقسيم Hoare')),

        page(html`
          <${H2}>${t('Hoare\'s Partition', 'الـ Partition بتاعة Hoare')}</${H2}>
          <${Code} lines=${['Algorithm Partition(A[l..r])', '// pivot = the first element', 'p = A[l]', 'i = l;  j = r + 1', 'repeat', '  repeat i = i + 1 until A[i] >= p', '  repeat j = j - 1 until A[j] <= p', '  swap(A[i], A[j])', 'until i >= j', 'swap(A[i], A[j])   // undo last', 'swap(A[l], A[j])', 'return j']} />
          <${Hand} arrow="up">${t('swap first, ask later: so the last swap is one too many', 'بيبدل الأول ويسأل بعدين، فآخر تبديلة زيادة')}</${Hand}>
          ${S('The line after the loop swaps A[i] and A[j] again to <b>undo the last swap</b>. Then the pivot goes to j.', 'السطر اللي بعد الـ loop بيبدلهم تاني عشان <b>يلغي آخر تبديلة</b>. وبعدها الـ pivot يروح مكان j.')}`),

        page(html`
          <${H2}>${t('Swap with whom?', 'نبدل مع مين؟')}</${H2}>
          <${Two} a=${[t('Pivot left', 'الـ pivot شمال'), t('swap with <b>j</b> (or H): a <b>small</b> element must go to the front.', 'بدّل مع <b>j</b> (أو H): اللي هيروح الأول لازم يكون <b>صغير</b>.')]} b=${[t('Pivot right', 'الـ pivot يمين'), t('swap with the <b>left pointer</b> (L): a <b>large</b> element must go to the end.', 'بدّل مع <b>المؤشر الشمال</b> (L): اللي هيروح الآخر لازم يكون <b>كبير</b>.')]} />
          <${Box} kind="watch">${S('On the slide the sign in the j line is changed by hand to <b>&lt;</b> ‡. If the pivot is the smallest element, j then runs past the start of the array: on the Sheet 3 array it fails at pivot 12. Use <b>&lt;=</b>, as the sheet does.', 'علامة سطر الـ j في السلايد متعدلة بالإيد لـ <b><bdi dir="ltr">&lt;</bdi></b> ‡. لو الـ pivot أصغر عنصر، الـ j هتخرج بره الـ array، وده بيحصل مع أرقام Sheet 3 عند الـ pivot 12. استخدم <b><bdi dir="ltr">&lt;=</bdi></b> زي الشيت.')}</${Box}>
          ${S('And if the pivot is the <b>largest</b> element, i needs a limit: a sentinel, or a test i ≤ r.', 'ولو الـ pivot <b>أكبر</b> عنصر، الـ i محتاجة حد تقف عنده: sentinel، أو شرط <bdi dir="ltr">i ≤ r</bdi>.')}`),

        page(html`
          <${H1}>${t('Sheet 3: pp, L, H', 'طريقة Sheet 3: الـ pp و L و H')}</${H1}>
          <${TB} w="42px 1fr" rows=${A ? [['pp', 'مكان الـ pivot، ويبدأ عند أول index'], ['L', 'الـ index الواطي، ويبدأ بعد الـ pivot على طول'], ['H', 'الـ index العالي، ويبدأ عند آخر مكان']] : [['pp', 'pivot point = first index'], ['L', 'low index, starts at pp + 1'], ['H', 'high index, starts at the last index']]} />
          <${H3}>${t('The rules', 'القواعد')}</${H3}>
          <${UL} items=${A ? ['حرك <b>L</b> يمين لحد <bdi dir="ltr"><b>A[L] &gt; A[pp]</b></bdi> أو لحد ما الجزء يخلص.', 'حرك <b>H</b> شمال لحد <bdi dir="ltr"><b>A[H] ≤ A[pp]</b></bdi>.', 'لو L لسه قبل H، بدّلهم وكمّل.', 'لو <bdi dir="ltr"><b>H &lt; L</b></bdi>، بدّل <b>pp مع H</b> والـ pass خلصت.'] : ['Move <b>L</b> right until <b>A[L] &gt; A[pp]</b>, or until it passes the end of the range.', 'Move <b>H</b> left until <b>A[H] ≤ A[pp]</b>.', 'If L is still before H, swap them and go on.', 'If <b>H &lt; L</b>, swap <b>pp with H</b>: the pass is finished.']} />
          <${Grow} /><${Hand}>${t('a pass = one recursive call = one pivot', 'الـ pass يعني نداء واحد و pivot واحد')}</${Hand}>`, t('Sheet 3: pp, L, H', 'طريقة الشيت')),

        page(html`
          <${H2}>${t('You run Sheet 3, questions 2.a and 3', 'إنت اللي هتحل سؤال 2.a و 3')}</${H2}>
          ${S('Pivot = first element of the range. Three passes.', 'الـ pivot أول عنصر في الجزء. تلات passes.')}
          <${DoPass} id="dp1" arr=${S3} v="first" passes=${3} />`),

        page(html`
          <${H2}>${t('Every row of the sheet\'s array', 'كل صفوف أرقام الشيت')}</${H2}>
          <${TB} ltr=${true} head=${true} w="auto auto 1fr" rows=${[['Pass', 'Pivot', 'Array after the pass'], ...passRows(S3, 'first', 0)]} />
          ${S('Pass 1: swap 50 with 13, swap 30 with 12, then L = 6 and H = 5: swap 21 with 17.', 'أول pass: بدّل 50 مع 13، وبعدها 30 مع 12، وبعدها <bdi dir="ltr">L = 6, H = 5</bdi> فبدّل 21 مع 17.')}
          ${S('Pass 3: H goes down to pp itself, so the swap changes nothing. The sheet asks for 3 passes; 4 to 6 are practice.', 'الـ pass التالتة: H نزلت لحد pp نفسه، فالتبديل ملوش أثر. الشيت طالب 3 بس، والباقي تدريب.')}`),

        page(html`<${H2}>${t('Sheet 3, question 2.a', 'سؤال 2.a في Sheet 3')}</${H2}>${Q(mq('q-2a', /only if the pivot is the first/))}`),
        page(html`<${H2}>${t('Sheet 3, question 3', 'سؤال 3 في Sheet 3')}</${H2}>${Q(mq('q-3', /What is it after pass 2/))}`),

        page(html`
          <${H2}>${t('2.b: now the pivot is last', 'سؤال 2.b: الـ pivot بقى آخر عنصر')}</${H2}>
          ${S('The sheet leaves it: "try to solve as part (a)". pp = 9, L = 0, H = 8. At the end swap pp with <b>L</b>.', 'الشيت سايبه ليك. البداية <bdi dir="ltr">pp = 9, L = 0, H = 8</bdi>، وفي الآخر بدّل pp مع <b>L</b>.')}
          <${DoPass} id="dp2" arr=${S3} v="last" passes=${1} />
          ${S('Check: 13 is at index 1, only 12 is smaller, everything on its right is larger.', 'للتأكد: الـ 13 في مكان 1، وقبلها 12 بس، وكل اللي بعدها أكبر.')}`),
        page(html`<${H2}>${t('Sheet 3, question 2.b', 'سؤال 2.b في Sheet 3')}</${H2}>${Q(mq('q-2b', /pivot is the last element \(solve/))}`),

        page(html`
          <${H2}>${t('Question 4: an already sorted array', 'سؤال 4: array مترتبة أصلاً')}</${H2}>
          ${S('Pass 1: L stops at 5, H runs down to pp, 2 stays. Pass 2: L stops at 14, H runs down to 5, it stays. Each pass gives parts of size <b>0</b> and <b>n - 1</b>.', 'أول pass: الـ L وقفت عند 5 والـ H نزلت لحد pp، فالـ 2 ثابتة. والتانية نفس الكلام مع الـ 5. كل pass بتدي جزء <b>فاضي</b> وجزء فيه <bdi dir="ltr">n - 1</bdi>.')}
          ${Q(mq('q-4', /first two passes/))}`),

        page(fig('al-5-part', 'The partition machine', 'ماكينة الـ partition'), t('The partition machine', 'ماكينة الـ partition')),
        page(html`
          <${H1}>${t('A better pivot: median of three', 'اختيار أحسن: median of three')}</${H1}>
          ${S('<b>Figure 12-15</b> has the pivot 62 at the front. But the array starts with 78! Where does 62 come from?', '<b>رسمة ⁦12-15⁩</b> فيها الـ pivot بـ 62 في الأول. بس الـ array بتبدأ بـ 78! الـ 62 جت منين؟')}
          ${U('78 21 14 97 87 62 74 85 76 45 84 22', 'first 78, middle 62, last 22', 'in order: 22  <b>62</b>  78')}
          ${S('Take the middle <b>value</b> of the three ‡ and put it at the front. Then:', 'خد <b>القيمة</b> اللي في النص بين التلاتة ‡ وحطها في الأول. وبعدها:')}
          <${UL} items=${A ? ['الـ <b>sortLeft</b> وقفت عند 97 والـ <b>sortRight</b> عند 45: <b>exchange</b>.', 'بعدها 87 مع 22.', 'المؤشرين عدوا بعض: 62 مع 22.'] : ['<b>sortLeft</b> stops at 97, <b>sortRight</b> stops at 45: <b>exchanged</b>.', 'Next exchange: 87 with 22.', 'The pointers cross: 62 is exchanged with 22.']} />
          ${U('22 21 14 45 <b>62</b> 87 74 85 76 97 84 78')}
          ${S('This is the first row of the tree in <b>Figure 12-16</b>: each box is a range, the number under it is its pivot, the two boxes below are its parts.', 'ده أول سطر في شجرة <b>رسمة ⁦12-16⁩</b>: كل صندوق جزء، والرقم اللي تحته الـ pivot بتاعه، وتحته الجزئين.')}`, t('Median of three', 'الـ median of three')),

        page(fig('al-5-median', 'Figure 12-16, range by range', 'رسمة ⁦12-16⁩ جزء بعد جزء')),

        page(html`
          <${H1}>${t('Best, worst, average', 'أحسن وأسوأ ومتوسط')}</${H1}>
          <${TB} w="auto 1fr" rows=${A ? [['Best', 'التقسيم <b>في النص</b>: <bdi dir="ltr">Θ(n log n)</bdi>، نفس معادلة الـ merge sort'], ['Worst', '<b>array مترتبة!</b> والـ pivot أول أو آخر عنصر: <bdi dir="ltr">Θ(n²)</bdi>'], ['Average', 'أرقام <b>عشوائية</b>: <bdi dir="ltr">Θ(n log n)</bdi>']] : [['Best', '<b>split in the middle</b>: Θ(n log n), the same recurrence as merge sort'], ['Worst', '<b>sorted array!</b> and the first or last item is the pivot: Θ(n<sup>2</sup>)'], ['Average', '<b>random arrays</b>: Θ(n log n)']]} />
          ${U('Worst: T(n) = T(n-1) + T(0) + Θ(n)', '            = T(n-1) + Θ(n) = <b>Θ(n²)</b>', 'Best:  T(n) = 2T(n/2) + Θ(n)', '            = <b>Θ(n lg n)</b>')}
          ${S('Worst case costs add up like n + (n-1) + ... + 1.', 'في أسوأ حالة المجموع بيبقى:<span class="ltr">n + (n-1) + ... + 1</span>')}`, t('Performance', 'الأداء')),

        page(html`<${H2}>${t('Sheet 3, question 5', 'سؤال 5 في Sheet 3')}</${H2}>${Q(mq('q-5', /worst and best case/))}`),
        page(fig('al-5-shape', '31 elements, three ways to split', 'تقسيم 31 عنصر بـ 3 طرق')),

        page(html`
          <${H2}>${t('Even 9 to 1 is fine', 'حتى 9 لـ 1 كويس')}</${H2}>
          ${U('T(n) = T(9n/10) + T(n/10) + cn', '     = <b>O(n lg n)</b>')}
          ${S('Every level costs at most cn. The shortest path has log<sub>10</sub> n levels, the longest log<sub>10/9</sub> n. Both are Θ(lg n).', 'كل مستوى بيكلف cn بالكتير. أقصر طريق عمقه لوغاريتم للأساس 10، وأطول طريق للأساس <bdi dir="ltr">10/9</bdi>. والاتنين <bdi dir="ltr">Θ(lg n)</bdi>.')}
          <${H3}>${t('Improvements (slide): 20-25% together', 'التحسينات في السلايد: 20 لـ 25 في المية')}</${H3}>
          <${UL} items=${A ? ['اختيار pivot أحسن بالـ <b>median of three</b> partitioning.', 'لما الجزء يصغر <b>نحول على insertion sort</b>.'] : ['Better pivot selection: <b>median of three</b> partitioning.', '<b>Switch to insertion sort</b> on small sub files.']} />
          <${Box} kind="relax">${S('Quick sort sorts inside the same array ‡. It only needs the recursion stack, O(log n) on average. It is <b>not stable</b>: far swaps can change the order of equal elements.', 'الـ quick sort بتشتغل جوه نفس الـ array ‡، ومحتاجة الـ stack بتاع الـ recursion بس. و<b>مش stable</b>، لأن التبديل البعيد ممكن يقلب المتساويين.')}</${Box}>`),

        page(html`
          <${H1}>${t('The pivot that walks', 'الـ pivot اللي بيتمشى')}</${H1}>
          ${S('<b>Older slides:</b> the pivot starts at the left and moves itself. Pivot at the left → compare from the <b>right</b>. Pivot at the right → compare from the <b>left</b>. Every wrong pair is a swap with the pivot.', '<b>السلايدات القديمة:</b> الـ pivot بيبدأ من الشمال وبيتنقل بنفسه. لو هو شمال نقارن من <b>اليمين</b>، ولو يمين نقارن من <b>الشمال</b>. وأي قيمة غلط بتتبدل معاه.')}
          ${U('24 9 29 14 19 27     pivot 24', ...quick([24, 9, 29, 14, 19, 27], 'moving')[0].S.filter(s => s.t === 'swap').map(s => { const o = s.pp === s.sw[0] ? s.a[s.sw[1]] : s.a[s.sw[0]]; return s.a.map(x => x === 24 ? '<b>24</b>' : x).join(' ') + '     swap ' + o; }))}
          ${S('Stop when left, right and pivot point to the same element. 24 is at its exact position; repeat on 19 9 14 and 29 27:', 'نقف لما الشمال واليمين والـ pivot يبقوا على نفس العنصر. الـ 24 في مكانها، ونكرر على <bdi dir="ltr">19 9 14</bdi> و <bdi dir="ltr">29 27</bdi>:')}
          ${U('9 14 19 24 27 29')}`, t('The moving pivot', 'الـ pivot المتحرك')),

        page(fig('al-5-move', 'Watch the pivot move', 'اتفرج على الـ pivot وهو بيتنقل')),
        page(html`<${H2}>${t('Older slides: check yourself', 'السلايدات القديمة: اختبر نفسك')}</${H2}>${Q(mq('q-move', /moving pivot/))}
          ${S('The Java main sorts {90,23,101,45,65,23,67,89,34,23} and prints, one per line:', 'الـ main بترتب الأرقام دي وبتطبع كل رقم في سطر:')}
          ${U(quick([90, 23, 101, 45, 65, 23, 67, 89, 34, 23], 'moving').slice(-1)[0].out.join(' '))}`),

        page(html`
          <${H2}>${t('The same idea in Java', 'نفس الفكرة بالـ Java')}</${H2}>
          <${Code} lines=${['loc = left = beg;', 'right = end;  flag = 0;', 'while (flag != 1) {', ' while (a[loc] <= a[right]', '        && loc != right)', '  right--;', ' if (loc == right)  flag = 1;', ' else { // a[loc] > a[right]', '  swap a[loc], a[right];', '  loc = right; }', ' if (flag != 1) {', '  // the mirror: left++, and', '  // swap a[loc], a[left]', ' }', '}', 'return loc;']} />
          ${S('<b>loc</b> = place of the pivot, <b>flag = 1</b> = finished. quickSort(a, beg, end) sorts beg..loc-1 and loc+1..end while beg &lt; end.', 'الـ <b>loc</b> مكان الـ pivot، والـ <b>flag</b> لما تبقى 1 يبقى خلصنا. وبعدها quickSort على اللي قبل loc واللي بعده.')}`),

        page(html`
          <${H1}>${t('Which version in the exam?', 'أنهي نسخة في الامتحان؟')}</${H1}>
          <${TB} head=${true} w="1fr 1.1fr 1fr" rows=${A ? [['السؤال قال', 'استخدم', 'آخر الـ pass'], ['الـ pivot أول عنصر', 'طريقة pp و L و H', 'بدّل pp مع H'], ['الـ pivot آخر عنصر', 'الـ partitionFunc بـ <code>left - 1</code> و <code>right</code>', 'بدّل الـ pivot مع L'], ['مش محدد', 'طريقة pp و L و H بأول عنصر', 'بدّل pp مع H'], ['الـ merge sort وعدد فردي', 'تقسيم <bdi dir="ltr">4 + 3</bdi> زي الشيت', 'ادمج لحد فوق']] : [['The question says', 'Use', 'End of the pass'], ['pivot is the first', 'pp, L, H (Sheet 3)', 'swap pp with H'], ['pivot is the last', 'partitionFunc with left - 1 and right', 'swap the pivot with L'], ['no pivot is named', 'pp, L, H, first element', 'swap pp with H'], ['merge sort, odd n', '4 + 3 split (Sheet 3)', 'merge back up']]} />
          ${S('Not named? Write one line first: "pivot = first element of the range, one pivot per pass".', 'لو مش محدد اكتب سطر في الأول إن الـ pivot أول عنصر في الجزء، و pivot واحد في كل pass.')}
          ${S('The <b>moving pivot</b> gives other middle rows, but the pivot ends in the same place. Use it only if the question asks for it.', 'الـ <b>pivot المتحرك</b> صفوف النص بتاعته مختلفة، بس الـ pivot بيقعد في نفس المكان. استخدمه بس لو السؤال طالبه.')}`, t('Which version to write', 'أكتب أنهي نسخة')),

        page(html`
          <${Dumb} qa=${A ? [['لو حليت بـ Hoare بدل pp و L و H؟', 'لو الأرقام كلها مختلفة، نفس الـ array بعد كل pass ‡. الاتنين أمان.'], ['والـ pivot آخر عنصر بـ L من صفر و H من اللي قبله؟', 'نفس نواتج الكود المتصلح لما الأرقام تكون مختلفة ‡.'], ['رسمت <bdi dir="ltr">4 + 3</bdi> وكتبت كود بيقسم <bdi dir="ltr">3 + 4</bdi>؟', 'اكتب جنب الشجرة إن العنصر الزيادة عندك في الشمال.'], ['هو الـ quick sort أسرع فعلاً؟', 'في المتوسط والتطبيق آه، وده جواب المنهج. بس أسوأ حالة n تربيع.']] : [['What if I use Hoare instead of pp, L, H?', 'If the values are all different, the array after every pass is the same ‡. Both are safe.'], ['Pivot last, with L = 0 and H = the element before the pivot?', 'The same arrays as the corrected code when the values are all different ‡.'], ['My tree is 4 + 3 but my algorithm copies 3 first?', 'Write that your tree puts the extra element on the left.'], ['Is quick sort really the fastest?', 'On average and in practice, yes: that is the course\'s answer. Its worst case is still O(n²).']]} />`),

        page(html`<${H2}>${t('Exam corner', 'ركن الامتحان')}</${H2}>${Q(mq('q-fast', /sorting algorithms is the fastest/))}`, t('Exam corner', 'ركن الامتحان')),
        page(html`${Q(mq('q-fast2', /fastest sorting algorithms/), mq('q-merge', /Merge sort uses the divide/))}`),
        page(html`${Q(mq('q-dc', /follows Divide/), mq('q-greedy', /greedy algorithm/))}`),

        page(html`
          <${Bullets} items=${A ? ['الـ merge sort: قسم نصين، رتب، ادمج. وتقف عند عنصر واحد.', 'الدمج بياخد الأصغر من أول الجزئين، والباقي بيتنسخ من غير مقارنة.', 'المعادلة <bdi dir="ltr">T(n) = 2T(n/2) + n</bdi> والناتج <bdi dir="ltr"><b>O(n log n)</b></bdi> دايمًا، ومساحة <bdi dir="ltr">Θ(n)</bdi>.', 'الـ quick sort: partition، وبعدها نداءين. والـ pivot بيثبت بعد كل pass.', 'لو الـ pivot أول عنصر بدّله مع <b>H</b>، ولو آخر عنصر بدّله مع <b>L</b>.', 'الكود الصح بيبدأ بـ <code>left - 1</code> و <code>right</code> ‡.', 'أحسن حالة ومتوسط <b>n log n</b>، وأسوأ حالة <b>n²</b>: array مترتبة.', 'التحسين: median of three، و insertion sort للأجزاء الصغيرة.'] : ['Merge sort: two halves, sort each, merge. Stop at one element.', 'Merge takes the smaller front element. The rest is copied without comparing.', 'T(n) = 2T(n/2) + n = <b>O(n log n)</b> always. Extra space Θ(n), not in place.', 'Quick sort: partition, then two calls. After a pass the pivot is final.', 'Pivot first: swap it with <b>H</b>. Pivot last: swap it with <b>L</b>.', 'Corrected start: left - 1 and right ‡.', 'Best and average <b>n log n</b>, worst <b>n²</b>: a sorted array with the first or last item as pivot.', 'Improve: median of three, insertion sort on small sub files.']} />`, t('Bullet points', 'الخلاصة')),
        page(html`
          <div className="hf-end">
            <${H1}>${t('Sorted. Final position.', 'اترتبت، وكل حاجة في مكانها')}</${H1}>
            <${P}>${t('You merged and partitioned by hand. Now test it.', 'دمجت وقسمت بإيدك. جرّب نفسك بقى.')}</${P}>
            <${Go} solid=${true} to=${{ mode: 'quiz', quizPreset: { lecs: [5], t: Date.now() } }}>${t('Take the Lecture 5 quiz', 'حل كويز المحاضرة 5')}</${Go}>
            <${Go} to=${{ mode: 'cards', cardLec: 5, cardFocus: null }}>${t('Review the cards', 'راجع الكروت')}</${Go}>
            <${Go} to=${{ mode: 'read', lec: 5, anchor: null }}>${t('Back to the notes', 'ارجع للشرح')}</${Go}>
          </div>`)
      ].map((p, i, all) => i === all.length - 1 ? Object.assign(p, { center: true }) : p);
    }
  };
})();
